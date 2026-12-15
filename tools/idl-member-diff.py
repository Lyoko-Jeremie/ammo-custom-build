#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""对比 ammo.idl 中已导出的接口与 Bullet C++ 头文件中的 public 成员，列出未绑定到 IDL 的函数。

用法：py -3 idl-member-diff.py
输出：idl-member-diff.md / idl-member-diff.json（与本脚本同目录）
"""

import json
import os
import re
from collections import Counter

ROOT = r"p:\ammo.js-kripken"
IDL_PATH = os.path.join(ROOT, "ammo.idl")
BULLET_DIRS = [
    os.path.join(ROOT, "bullet", "src"),
    os.path.join(ROOT, "bullet", "Extras"),
]
OUT_MD = os.path.join(os.path.dirname(os.path.abspath(__file__)), "idl-member-diff.md")
OUT_JSON = os.path.join(os.path.dirname(os.path.abspath(__file__)), "idl-member-diff.json")

# 这些接口是 JS 侧辅助类型 / 回调实现，没有一一对应的 C++ 类
NO_CPP_CLASS = {
    "VoidPtr", "btScalarArray", "btStringArray", "btVector3Array",
    "btCollisionObjectArray", "ConcreteRayResultCallback",
    "ConcreteContactResultCallback", "btConstraintSetting",
}

# 明显属于内部实现 / 绑定层不需要的方法名前缀或全名
SKIP_FUNCS = {
    "setUserPointer", "getUserPointer", "getUserIndex", "setUserIndex",
    "getUserIndex2", "setUserIndex2", "getUserIndex3", "setUserIndex3",
    "getAllocation", "setAllocation", "getInternalType", "internalGetAppliedImpulse",
    "getBroadphaseHandle", "setBroadphaseHandle",
}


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


NOISE = {
    "if", "return", "for", "while", "switch", "sizeof", "btAssert",
    "btAcos", "btSin", "btCos", "btSqrt", "btVector3", "btScalar",
    "int", "float", "void", "bool", "double", "char", "long", "short",
    "x", "y", "z", "w", "get128", "set128", "memcpy", "memset",
    "operator", "static_cast", "reinterpret_cast", "const_cast", "dynamic_cast",
}


def _strip_braced_blocks(text):
    """反复删除最内层 {...}，去掉内联函数体与嵌套类体。"""
    prev = None
    while prev != text:
        prev = text
        text = re.sub(r"\{[^{}]*\}", "", text)
    return text


def build_class_index():
    index = {}
    # Bullet 的多数类写作 ATTRIBUTE_ALIGNED16(class) btXXX；
    # 名字后只允许空白或 ": 基类列表"，避免把注释/模板里的 "class xxx" 吞进来
    pattern = re.compile(
        r"(?:\(\s*(?:class|struct)\s*\)\s+|(?:class|struct)\s+)(\w+)\s*(?::[^{;]*)?\{"
    )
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
                for m in pattern.finditer(source):
                    name = m.group(1)
                    if name not in index:
                        index[name] = (path, source, m.start())
    return index


def extract_public_methods(source, start, clsname):
    brace = source.find("{", start)
    if brace < 0:
        return []
    depth = 0
    end = None
    for i in range(brace, len(source)):
        ch = source[i]
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                end = i
                break
    if end is None:
        return []

    body = source[brace + 1:end]
    body = re.sub(r"/\*.*?\*/", "", body, flags=re.S)
    body = re.sub(r"//[^\n]*", "", body)

    default_state = "public" if "struct" in source[start:brace + 1] else "private"
    parts = re.split(r"\b(public|protected|private)\s*:", body)
    chunks = [(default_state, parts[0])]
    for i in range(1, len(parts), 2):
        chunks.append((parts[i], parts[i + 1]))

    funcs = set()
    for state, chunk in chunks:
        if state != "public":
            continue
        chunk = _strip_braced_blocks(chunk)
        for decl in chunk.split(";"):
            d = " ".join(decl.split())
            if not d:
                continue
            if d.startswith((
                "class ", "struct ", "enum ", "friend ", "typedef ",
                "using ", "template", "#", "public", "protected", "private",
            )):
                continue
            m = re.search(r"([A-Za-z_]\w*)\s*\(", d)
            if not m:
                continue
            fn = m.group(1)
            if fn == clsname or fn.startswith("~") or fn.isupper():
                continue
            if fn in NOISE or fn.startswith("_"):
                continue
            funcs.add(fn)
    return sorted(funcs)


def main():
    with open(IDL_PATH, encoding="utf-8") as fh:
        idl_text = fh.read()

    interfaces = parse_idl(idl_text)
    index = build_class_index()

    members_by_name = {item["name"]: set(item["members"]) for item in interfaces}
    impl_map = {}
    for m in re.finditer(r"(?m)^(\w+)\s+implements\s+([^;]+);", idl_text):
        impl_map[m.group(1)] = [part.strip() for part in m.group(2).split(",")]

    def exported_closure(name, stack=()):
        members = set(members_by_name.get(name, ()))
        for parent in impl_map.get(name, ()):
            if parent in members_by_name and parent not in stack:
                members |= exported_closure(parent, stack + (name,))
        return members

    rows = []
    no_class = []
    for iface in interfaces:
        name = iface["name"]
        if name in NO_CPP_CLASS or name not in index:
            no_class.append(name)
            continue
        path, source, start = index[name]
        cpp_funcs = extract_public_methods(source, start, name)
        exported = exported_closure(name)
        missing = [
            fn for fn in cpp_funcs
            if fn not in exported and fn not in SKIP_FUNCS
        ]
        rows.append({
            "interface": name,
            "header": os.path.relpath(path, ROOT),
            "exported_count": len(exported),
            "cpp_public_count": len(cpp_funcs),
            "missing": missing,
        })

    rows.sort(key=lambda r: (-len(r["missing"]), r["interface"]))
    counter = Counter()
    for row in rows:
        counter.update(row["missing"])

    with open(OUT_JSON, "w", encoding="utf-8") as fh:
        json.dump({
            "interfaces": len(interfaces),
            "matched": len(rows),
            "no_cpp_class": sorted(no_class),
            "rows": rows,
            "missing_frequency": counter.most_common(),
        }, fh, ensure_ascii=False, indent=2)

    lines = []
    lines.append("# IDL 已导出接口的 C++ public 成员差异")
    lines.append("")
    lines.append(f"- IDL 接口数：{len(interfaces)}")
    lines.append(f"- 能匹配到 C++ 类：{len(rows)}")
    lines.append(f"- 无对应 C++ 类（JS 辅助/回调）：{len(no_class)}")
    lines.append("")
    lines.append("## 缺失成员总数 Top 30（按出现次数）")
    lines.append("")
    lines.append("| 函数 | 出现在多少个类 |")
    lines.append("| --- | --- |")
    for fn, count in counter.most_common(30):
        lines.append(f"| `{fn}` | {count} |")
    lines.append("")
    lines.append("## 按接口")
    lines.append("")
    for row in rows:
        if not row["missing"]:
            continue
        lines.append(f"### {row['interface']} — {len(row['missing'])} 个（头文件 `{row['header']}`）")
        lines.append("")
        for fn in row["missing"]:
            lines.append(f"- `{fn}`")
        lines.append("")

    with open(OUT_MD, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines))

    print(f"interfaces={len(interfaces)} matched={len(rows)} no_cpp_class={len(no_class)}")
    print(f"written {OUT_MD}")
    print(f"written {OUT_JSON}")


if __name__ == "__main__":
    main()
