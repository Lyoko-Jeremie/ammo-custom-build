import re
text = open(r"p:\ammo.js-kripken\ammo.idl", encoding="utf-8").read()
for m in re.finditer(r"(?m)^interface\s+(\w+)\s*\{(.*?)^\};", text, re.S):
    iname, body = m.group(1), m.group(2)
    for line in body.splitlines():
        s = line.strip()
        mm = re.match(r"^(?:\[[^\]]*\]\s*)?[\w:<>,~\[\]\s\*&]+?\s+(\w+)\s*\((.*)\)\s*;$", s)
        if not mm:
            continue
        fname, args = mm.group(1), mm.group(2).strip()
        if not args:
            continue
        # split top-level commas (brackets are the only nesting that matters here)
        parts, depth, cur = [], 0, ""
        for ch in args:
            if ch == "[":
                depth += 1
            elif ch == "]":
                depth -= 1
            if ch == "," and depth == 0:
                parts.append(cur.strip()); cur = ""
            else:
                cur += ch
        if cur.strip():
            parts.append(cur.strip())
        if len(parts) >= 3:
            print(f"{iname}.{fname}({len(parts)}): {args}")
