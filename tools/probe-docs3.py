import json
d = json.load(open(r"p:\ammo.js-kripken\docs\ammo-docs.json", encoding="utf-8"))
t = d["classes"]["btSoftBody"]["members"].get("generateClusters")
print(repr(t))
