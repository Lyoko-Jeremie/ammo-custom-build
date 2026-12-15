import json
d = json.load(open(r"p:\ammo-custom-build\tools\idl-ast-diff.json", encoding="utf-8"))
by = {r["interface"]: r for r in d["rows"]}
for n in ["btRigidBody","btCollisionObject","btCollisionShape","btRaycastVehicle","btWheelInfo","btPoint2PointConstraint","btTransform","btQuaternion","btCompoundShape","btConvexHullShape","btBvhTriangleMeshShape","btDiscreteDynamicsWorld"]:
    r = by.get(n)
    print(f"{n}: {len(r['missing']) if r else 'n/a'}")
    if r: print("  ", ", ".join(r["missing"]))
