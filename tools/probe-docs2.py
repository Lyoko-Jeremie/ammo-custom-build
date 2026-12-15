import json
d = json.load(open(r"p:\ammo.js-kripken\docs\ammo-docs.json", encoding="utf-8"))
m = d["classes"]["btVector3"]["members"]
for k in list(m)[:8]:
    print(repr(k), "->", repr(m[k])[:120])
print("has constructor:", "constructor" in m)
