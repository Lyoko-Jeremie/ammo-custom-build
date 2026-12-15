#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""基于 libclang AST 的 IDL 成员差异检测。

对比 ammo.idl 中每个已导出接口与其对应 C++ 类的 public 成员函数，
输出缺失清单（AST 版，比正则版更准确）。

依赖：
  py -3 -m pip install clang
  LLVM 安装后 libclang.dll 位于 C:\\Program Files\\LLVM\\bin\\libclang.dll

用法：py -3 idl-ast-diff.py
输出：idl-ast-diff.md / idl-ast-diff.json
"""

import json
import os
import re
from collections import Counter

import clang.cindex as ci

ROOT = r"p:\ammo.js-kripken"
IDL_PATH = os.path.join(ROOT, "ammo.idl")
BULLET_DIRS = [
    os.path.join(ROOT, "bullet", "src"),
    os.path.join(ROOT, "bullet", "Extras"),
]
OUT_DIR = os.path.dirname(os.path.abspath(__file__))
OUT_MD = os.path.join(OUT_DIR, "idl-ast-diff.md")
OUT_JSON = os.path.join(OUT_DIR, "idl-ast-diff.json")

LIBCLANG = r"C:\Program Files\LLVM\bin\libclang.dll"
ci.Config.set_library_file(LIBCLANG)

PARSE_ARGS = [
    "-x", "c++",
    "-std=c++17",
    "-I", os.path.join(ROOT, "bullet", "src"),
    "-I", os.path.join(ROOT, "bullet", "Extras"),
    "-I", os.path.join(ROOT, "bullet", "Extras", "Serialize"),
]

NO_CPP_CLASS = {
    "VoidPtr", "btScalarArray", "btStringArray", "btVector3Array",
    "btCollisionObjectArray", "ConcreteRayResultCallback",
    "ConcreteContactResultCallback", "btConstraintSetting",
}

SKIP_FUNCS = {
    "setUserPointer", "getUserPointer", "getUserIndex", "setUserIndex",
    "getUserIndex2", "setUserIndex2", "getUserIndex3", "setUserIndex3",
    "getAllocation", "setAllocation", "getInternalType", "internalGetAppliedImpulse",
    "getBroadphaseHandle", "setBroadphaseHandle",
}

CLASS_RE = re.compile(
    r"(?:ATTRIBUTE_ALIGNED16\s*\(\s*class\s*\)\s*|\b(?:class|struct)\s+)(\w+)\s*(?::[^{;]*)?\{"
)


def parse_idl(text):
    interfaces = []
    pattern = re.compile(r"(?m)^interface\s+(\w+)\s*\{(.*?)^\};", re.S)
    for m in pattern.finditer(text):
        name, body = m.group(1), m.group(2)
        pre = text[max(0, m.start() - 400):m.start()]
        pm = re.search(r'Prefix\s*=\s*"([^"]*)"', pre)
        prefix = pm.group(1) if pm else ""

        members = set()
        for raw in body.splitlines():
            line = raw.strip()
            if not line or line.startswith("//"):
                continue
            line = re.sub(r"^\[[^\]]*\]\s*", "", line)
            am = re.search(r"attribute\s+[^;]+?\s+(\w+)\s*;", line)
            if am:
                members.add(am.group(1))
                continue
            if re.match(r"const\s", line):
                continue
            mm = re.search(r"\b(\w+)\s*\(", line)
            if mm:
                members.add(mm.group(1))

        interfaces.append({
            "name": name,
            "prefix": prefix,
            "members": sorted(members),
        })
    return interfaces


def parse_implements(text):
    impl = {}
    for m in re.finditer(r"(?m)^(\w+)\s+implements\s+([^;]+);", text):
        impl[m.group(1)] = [part.strip() for part in m.group(2).split(",") if part.strip()]
    return impl


def inherited_members(name, iface_map, implements, memo, stack):
    if name in memo:
        return memo[name]
    if name in stack:
        return set()
    stack.add(name)
    result = set()
    for parent in implements.get(name, []):
        parent_iface = iface_map.get(parent)
        if parent_iface is not None:
            result.update(parent_iface["members"])
        result.update(inherited_members(parent, iface_map, implements, memo, stack))
    stack.discard(name)
    memo[name] = result
    return result


def build_class_index():
    index = {}
    for base in BULLET_DIRS:
        for dirpath, _, filenames in os.walk(base):
            for filename in filenames:
                if not filename.endswith((".h", ".hpp")):
                    continue
                path = os.path.join(dirpath, filename)
                try:
                    with open(path, encoding="utf-8", errors="ignore") as fh:
                        source = fh.read()
                except OSError:
                    continue
                for m in CLASS_RE.finditer(source):
                    name = m.group(1)
                    if name not in index:
                        index[name] = path
    return index


_tu_cache = {}


def get_tu(path):
    if path not in _tu_cache:
        idx = ci.Index.create()
        _tu_cache[path] = idx.parse(
            path,
            args=PARSE_ARGS,
            options=ci.TranslationUnit.PARSE_SKIP_FUNCTION_BODIES,
        )
    return _tu_cache[path]


def find_class(cursor, name, path):
    for child in cursor.get_children():
        if child.kind in (ci.CursorKind.CLASS_DECL, ci.CursorKind.STRUCT_DECL):
            if child.spelling == name:
                loc = child.location.file
                if loc is not None and os.path.normcase(os.path.abspath(loc.name)) == os.path.normcase(os.path.abspath(path)):
                    return child
        found = find_class(child, name, path)
        if found is not None:
            return found
    return None


def public_methods(cls):
    funcs = set()
    statics = set()
    for child in cls.get_children():
        if child.kind == ci.CursorKind.CXX_METHOD:
            if child.access_specifier != ci.AccessSpecifier.PUBLIC:
                continue
            name = child.spelling
            if not name or name.startswith("~") or name.startswith("operator"):
                continue
            funcs.add(name)
            if child.is_static_method():
                statics.add(name)
        elif child.kind == ci.CursorKind.FUNCTION_TEMPLATE:
            if child.access_specifier != ci.AccessSpecifier.PUBLIC:
                continue
            name = child.spelling
            if name:
                funcs.add(name)
    return funcs, statics


def main():
    with open(IDL_PATH, encoding="utf-8") as fh:
        idl_text = fh.read()

    interfaces = parse_idl(idl_text)
    class_index = build_class_index()
    implements = parse_implements(idl_text)
    iface_map = {iface["name"]: iface for iface in interfaces}
    inherited_memo = {}

    rows = []
    no_class = []
    parse_fail = []

    for iface in interfaces:
        name = iface["name"]
        if name in NO_CPP_CLASS or name not in class_index:
            no_class.append(name)
            continue

        path = class_index[name]
        try:
            tu = get_tu(path)
        except Exception as exc:  # noqa: BLE001
            parse_fail.append({"interface": name, "header": path, "error": str(exc)})
            continue

        cls = find_class(tu.cursor, name, path)
        if cls is None:
            parse_fail.append({"interface": name, "header": path, "error": "class not found in AST"})
            continue

        cpp_funcs, statics = public_methods(cls)
        exported = set(iface["members"])
        inherited = inherited_members(name, iface_map, implements, inherited_memo, set())
        missing = sorted(
            fn for fn in cpp_funcs
            if fn not in exported and fn not in inherited and fn not in SKIP_FUNCS
        )
        rows.append({
            "interface": name,
            "header": os.path.relpath(path, ROOT),
            "exported_count": len(exported),
            "inherited_count": len(inherited),
            "cpp_public_count": len(cpp_funcs),
            "missing": missing,
            "static_missing": sorted(fn for fn in missing if fn in statics),
        })

    rows.sort(key=lambda r: (-len(r["missing"]), r["interface"]))
    counter = Counter()
    for row in rows:
        counter.update(row["missing"])

    payload = {
        "generator": "libclang AST",
        "libclang": LIBCLANG,
        "interfaces": len(interfaces),
        "matched": len(rows),
        "no_cpp_class": sorted(no_class),
        "parse_fail": parse_fail,
        "rows": rows,
        "missing_frequency": counter.most_common(),
    }
    with open(OUT_JSON, "w", encoding="utf-8") as fh:
        json.dump(payload, fh, ensure_ascii=False, indent=2)

    lines = []
    lines.append("# IDL 已导出接口的 C++ public 成员差异（libclang AST）")
    lines.append("")
    lines.append(f"- IDL 接口数：{len(interfaces)}")
    lines.append(f"- 能匹配到 C++ 类：{len(rows)}")
    lines.append(f"- 无对应 C++ 类：{len(no_class)}")
    lines.append(f"- AST 解析失败：{len(parse_fail)}")
    lines.append("")
    lines.append("## 缺失成员 Top 30")
    lines.append("")
    lines.append("| 函数 | 类数 |")
    lines.append("| --- | --- |")
    for fn, count in counter.most_common(30):
        lines.append(f"| `{fn}` | {count} |")
    lines.append("")
    lines.append("## 按接口")
    lines.append("")
    for row in rows:
        if not row["missing"]:
            continue
        lines.append(f"### {row['interface']} — {len(row['missing'])} 个（`{row['header']}`）")
        lines.append("")
        for fn in row["missing"]:
            mark = "（static）" if fn in row["static_missing"] else ""
            lines.append(f"- `{fn}`{mark}")
        lines.append("")
    if parse_fail:
        lines.append("## 解析失败")
        lines.append("")
        for item in parse_fail:
            lines.append(f"- `{item['interface']}` ({item['header']}): {item['error']}")
        lines.append("")

    with open(OUT_MD, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines))

    print(f"interfaces={len(interfaces)} matched={len(rows)} no_cpp_class={len(no_class)} parse_fail={len(parse_fail)}")
    print(f"written {OUT_MD}")
    print(f"written {OUT_JSON}")


if __name__ == "__main__":
    main()
