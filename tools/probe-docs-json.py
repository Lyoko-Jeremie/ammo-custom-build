import json
p = r"p:\ammo.js-kripken\docs\ammo-docs.json"
d = json.load(open(p, encoding="utf-8"))
print("coverage:", d["coverage"])
for cls in ["btVector3", "btBoxShape", "btRaycastVehicle", "btRigidBody"]:
    e = d["classes"].get(cls)
    if not e:
        print(cls, "MISSING"); continue
    print("\n==", cls, "doc:", repr(e["doc"])[:100])
    for k, v in list(e["members"].items())[:6]:
        print("  ", k, "->", repr(v)[:120])
