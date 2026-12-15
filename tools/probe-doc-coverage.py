import clang.cindex as ci
ci.Config.set_library_file(r"C:\Program Files\LLVM\bin\libclang.dll")
idx = ci.Index.create()
args = ["-x","c++","-std=c++17","-fparse-all-comments","-I","p:/ammo.js-kripken/bullet/src"]
for hdr, cls in [("BulletCollision/CollisionShapes/btBoxShape.h","btBoxShape"),
                 ("BulletDynamics/Vehicle/btRaycastVehicle.h","btRaycastVehicle"),
                 ("BulletDynamics/Dynamics/btRigidBody.h","btRigidBody")]:
    tu = idx.parse("p:/ammo.js-kripken/bullet/src/" + hdr, args=args, options=ci.TranslationUnit.PARSE_SKIP_FUNCTION_BODIES)
    total = doc = 0
    for c in tu.cursor.walk_preorder():
        if c.kind in (ci.CursorKind.CXX_METHOD, ci.CursorKind.FUNCTION_TEMPLATE):
            total += 1
            if c.raw_comment and c.raw_comment.strip(): doc += 1
    print(cls, "methods:", total, "with doc:", doc, "=", round(100*doc/total,1) if total else 0, "%")
