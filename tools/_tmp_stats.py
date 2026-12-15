import json
d = json.load(open(r"p:\ammo-custom-build\tools\idl-ast-diff.json", encoding="utf-8"))
rows = d["rows"]
total = sum(len(r["missing"]) for r in rows)
print(f"matched={len(rows)} total_missing={total} classes_with_missing={sum(1 for r in rows if r['missing'])}")
print("no_class:", ", ".join(d["no_cpp_class"]))
print()
for r in rows[:12]:
    print(f"{r['interface']} ({len(r['missing'])}): {', '.join(r['missing'][:14])}")
