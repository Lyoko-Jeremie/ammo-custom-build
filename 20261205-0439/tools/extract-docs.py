#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""从 Bullet C++ 头文件提取 Doxygen 注释，按 ammo.idl 的导出选择生成文档表。

输出：p:\\ammo.js-kripken\\docs\\ammo-docs.json
  {
    "coverage": {...},
    "classes": {
      "btVector3": {
        "doc": "类注释",
        "members": { "length2": "方法注释", ... }
      }
    }
  }

只处理 ammo.idl 中出现的接口与成员；C++ 里存在但 IDL 未导出的成员不会进入结果。

依赖：
  py -3 -m pip install clang
  LLVM 的 libclang.dll（C:\\Program Files\\LLVM\\bin\\libclang.dll）

用法：
  py -3 extract-docs.py
"""

import json
import os
import re
from collections import Counter

import clang.cindex as ci

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDL_PATH = os.path.join(ROOT, "ammo.idl")
OUT_JSON = os.path.join(ROOT, "docs", "ammo-docs.json")
BULLET_DIRS = [
    os.path.join(ROOT, "bullet", "src"),
    os.path.join(ROOT, "bullet", "Extras"),
]
LIBCLANG = r"C:\Program Files\LLVM\bin\libclang.dll"
ci.Config.set_library_file(LIBCLANG)

PARSE_ARGS = [
    "-x", "c++",
    "-std=c++17",
    "-fparse-all-comments",
    "-I", os.path.join(ROOT, "bullet", "src"),
    "-I", os.path.join(ROOT, "bullet", "Extras"),
    "-I", os.path.join(ROOT, "bullet", "Extras", "Serialize"),
]

# IDL 里为了 JS 友好做的重命名，映射回 C++ 成员名
ALIASES = {
    "x": ["getX"],
    "y": ["getY"],
    "z": ["getZ"],
    "op_mul": ["operator*"],
    "op_add": ["operator+"],
    "op_sub": ["operator-"],
    "op_div": ["operator/"],
    "op_equals": ["operator=="],
}

NO_CPP_CLASS = {
    "VoidPtr", "btScalarArray", "btStringArray", "btVector3Array",
    "btCollisionObjectArray", "ConcreteRayResultCallback",
    "ConcreteContactResultCallback", "btConstraintSetting",
}

CLASS_RE = re.compile(
    r"(?:ATTRIBUTE_ALIGNED16\s*\(\s*class\s*\)\s*|\b(?:class|struct)\s+)(\w+)\s*(?::[^{;]*)?\{"
)
IFACE_RE = re.compile(r"(?m)^interface\s+(\w+)\s*\{(.*?)^\};", re.S)
IMPL_RE = re.compile(r"(?m)^(\w+)\s+implements\s+([^;]+);")


def count_args(arg_text):
    """数顶层逗号：IDL 参数类型里没有嵌套逗号，空串为 0。"""
    arg_text = arg_text.strip()
    if not arg_text:
        return 0
    depth = 0
    n = 1
    for ch in arg_text:
        if ch in "([":
            depth += 1
        elif ch in ")]":
            depth -= 1
        elif ch == "," and depth == 0:
            n += 1
    return n


def parse_idl_members(text):
    interfaces = {}
    for m in IFACE_RE.finditer(text):
        name, body = m.group(1), m.group(2)
        members = []
        for raw in body.splitlines():
            line = raw.strip()
            if not line or line.startswith("//"):
                continue
            line = re.sub(r"^\[[^\]]*\]\s*", "", line)
            am = re.match(r"attribute\s+.+?\s+(\w+)\s*;", line)
            if am:
                members.append({
                    "name": am.group(1), "argc": None,
                    "kind": "attribute", "decl": line,
                })
                continue
            if line.startswith("const "):
                continue
            mm = re.match(r"[\w<>\[\]]+\s+(\w+)\s*\((.*)\)\s*;", line)
            if mm:
                member_name, arg_text = mm.group(1), mm.group(2)
                if member_name == name:
                    continue  # 构造函数，交给类注释
                members.append({
                    "name": member_name,
                    "argc": count_args(arg_text),
                    "kind": "method",
                    "decl": line,
                })
        interfaces[name] = {"name": name, "members": members}
    return interfaces


def parse_implements(text):
    impl = {}
    for m in IMPL_RE.finditer(text):
        impl[m.group(1)] = [p.strip() for p in m.group(2).split(",") if p.strip()]
    return impl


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
            path, args=PARSE_ARGS,
            options=ci.TranslationUnit.PARSE_SKIP_FUNCTION_BODIES,
        )
    return _tu_cache[path]


def find_class(cursor, name, path):
    for child in cursor.get_children():
        if child.kind in (ci.CursorKind.CLASS_DECL, ci.CursorKind.STRUCT_DECL,
                          ci.CursorKind.CLASS_TEMPLATE):
            if child.spelling == name:
                loc = child.location.file
                if loc is not None and os.path.normcase(os.path.abspath(loc.name)) == \
                        os.path.normcase(os.path.abspath(path)):
                    return child
        found = find_class(child, name, path)
        if found is not None:
            return found
    return None


def source_location(cursor):
    loc = cursor.location
    if loc is None or loc.file is None:
        return ""
    try:
        rel = os.path.relpath(loc.file.name, ROOT)
    except ValueError:
        rel = loc.file.name
    return f"{rel.replace(os.sep, '/')}:{loc.line}"


def cpp_signature(cursor):
    if cursor.kind == ci.CursorKind.FIELD_DECL:
        return f"{cursor.type.spelling} {cursor.spelling};".strip()
    args = ", ".join(arg.type.spelling for arg in cursor.get_arguments())
    const = ""
    try:
        if cursor.is_const_method():
            const = " const"
    except Exception:  # noqa: BLE001
        pass
    try:
        result = cursor.result_type.spelling
    except Exception:  # noqa: BLE001
        result = ""
    return f"{result} {cursor.spelling}({args}){const};".strip()


def class_members(cls):
    """收集 public 成员及其 raw_comment / C++ 签名 / 位置（含 operator 与构造）。"""
    items = []
    for child in cls.get_children():
        kind = child.kind
        if kind not in (ci.CursorKind.CXX_METHOD, ci.CursorKind.FUNCTION_TEMPLATE,
                        ci.CursorKind.FIELD_DECL, ci.CursorKind.CONSTRUCTOR):
            continue
        if kind != ci.CursorKind.FIELD_DECL and child.access_specifier != ci.AccessSpecifier.PUBLIC:
            continue
        name = child.spelling
        if kind == ci.CursorKind.CONSTRUCTOR:
            name = "constructor"
        if not name or name.startswith("~"):
            continue
        argc = None
        if kind in (ci.CursorKind.CXX_METHOD, ci.CursorKind.FUNCTION_TEMPLATE,
                    ci.CursorKind.CONSTRUCTOR):
            argc = len(list(child.get_arguments()))
        items.append({
            "name": name,
            "argc": argc,
            "raw": child.raw_comment or "",
            "kind": "field" if kind == ci.CursorKind.FIELD_DECL else "method",
            "cpp": cpp_signature(child),
            "header": source_location(child),
        })
    return items


def base_class_names(cls):
    names = []
    for child in cls.get_children():
        if child.kind == ci.CursorKind.CXX_BASE_SPECIFIER:
            spelling = child.type.spelling
            spelling = spelling.split("<", 1)[0]
            spelling = spelling.split("::")[-1].strip()
            if spelling:
                names.append(spelling)
    return names


def looks_like_commented_code(s):
    """排除 /* ... */ 或 // 里注释掉的旧代码，只保留说明性注释。"""
    if s.startswith("/**"):
        return False
    body = re.sub(r"^\s*(?://[/!]?|/\*+!?|\*+/?)\s?", "", s, flags=re.M)
    body = re.sub(r"\*+/$", "", body)
    marks = body.count(";") + body.count("{") + body.count("}")
    if marks >= 2:
        return True
    if marks >= 1 and re.search(r"\b(return|void|int|float|bool|const|class|struct)\b", body):
        return True
    return False


def clean_comment(raw):
    if not raw:
        return ""
    s = raw.strip()
    if looks_like_commented_code(s):
        return ""
    s = re.sub(r"/\*+!?", "", s)
    s = s.replace("*/", "")
    lines = []
    for line in s.splitlines():
        line = re.sub(r"^\s*(?:\*+|///?|//!)\s?", "", line.rstrip())
        lines.append(line)
    text = "\n".join(lines).strip()
    text = re.sub(r"^@brief\s*", "", text)
    text = text.replace("\\code", "").replace("\\endcode", "")
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def match_member(items, member):
    """按 IDL 成员找 C++ 成员：精确名 → 别名 → 忽略大小写；优先参数个数一致。"""
    member_name = member["name"]
    argc = member["argc"]
    names = [member_name] + ALIASES.get(member_name, [])
    candidates = []
    for nm in names:
        candidates.extend([it for it in items if it["name"] == nm])
    if not candidates:
        lowered = {nm.lower() for nm in names}
        candidates = [it for it in items if it["name"].lower() in lowered]
    if not candidates:
        return None
    exact = [it for it in candidates if it["argc"] == argc]
    if exact:
        documented = [it for it in exact if it["raw"].strip()]
        return (documented or exact)[0]
    return candidates[0]


def class_doc(cls):
    return clean_comment(cls.raw_comment or "")


def main():
    with open(IDL_PATH, encoding="utf-8") as fh:
        idl_text = fh.read()

    interfaces = parse_idl_members(idl_text)
    implements = parse_implements(idl_text)
    class_index = build_class_index()

    docs = {}
    skipped = []
    parse_fail = []
    total_members = 0
    documented_members = 0

    for iface_name, iface in interfaces.items():
        if iface_name in NO_CPP_CLASS or iface_name not in class_index:
            skipped.append(iface_name)
            continue
        path = class_index[iface_name]
        try:
            tu = get_tu(path)
        except Exception as exc:  # noqa: BLE001
            parse_fail.append({"interface": iface_name, "error": str(exc)})
            continue
        cls = find_class(tu.cursor, iface_name, path)
        if cls is None:
            parse_fail.append({"interface": iface_name, "error": "class not found in AST"})
            continue

        # 自身成员 + 沿 C++ 基类向上找（最多 5 层，避免环）
        items = class_members(cls)
        inherited_items = []
        seen = {iface_name}
        queue = list(base_class_names(cls))
        depth = 0
        while queue and depth < 5:
            base = queue.pop(0)
            if base in seen or base not in class_index:
                continue
            seen.add(base)
            base_path = class_index[base]
            try:
                base_tu = get_tu(base_path)
            except Exception:  # noqa: BLE001
                continue
            base_cls = find_class(base_tu.cursor, base, base_path)
            if base_cls is None:
                continue
            inherited_items.extend(class_members(base_cls))
            queue.extend(base_class_names(base_cls))
            depth += 1
        all_items = items + inherited_items

        entry = {
            "doc": class_doc(cls),
            "idl": f"interface {iface_name}",
            "cpp": f"class {iface_name}",
            "header": source_location(cls),
            "members": {},
        }
        for member in iface["members"]:
            total_members += 1
            item = match_member(all_items, member)
            text = clean_comment(item["raw"]) if item else ""
            entry["members"][member["name"]] = {
                "doc": text,
                "idl": member.get("decl", ""),
                "cpp": item["cpp"] if item else "",
                "header": item["header"] if item else "",
            }
            if text:
                documented_members += 1
        if entry["doc"] or entry["members"]:
            docs[iface_name] = entry

    # IDL implements 关系：父接口的注释复制给子接口缺注释的成员
    for child, parents in implements.items():
        if child not in docs:
            continue
        for parent in parents:
            parent_entry = docs.get(parent)
            if not parent_entry:
                continue
            for name, value in parent_entry["members"].items():
                docs[child]["members"].setdefault(name, dict(value))
        if not docs[child]["doc"] and parents:
            docs[child]["doc"] = docs.get(parents[0], {}).get("doc", "")

    covered_classes = len(docs)
    payload = {
        "generator": "libclang raw_comment",
        "libclang": LIBCLANG,
        "coverage": {
            "interfaces": len(interfaces),
            "classes_with_docs": covered_classes,
            "classes_skipped": len(skipped),
            "members_total": total_members,
            "members_documented": documented_members,
            "member_percent": round(100.0 * documented_members / total_members, 2)
            if total_members else 0,
        },
        "skipped": sorted(skipped),
        "parse_fail": parse_fail,
        "classes": docs,
    }
    os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
    with open(OUT_JSON, "w", encoding="utf-8") as fh:
        json.dump(payload, fh, ensure_ascii=False, indent=2)

    print(f"interfaces={len(interfaces)} classes_with_docs={covered_classes} "
          f"documented={documented_members}/{total_members} "
          f"({payload['coverage']['member_percent']}%)")
    print(f"written {OUT_JSON}")


if __name__ == "__main__":
    main()
