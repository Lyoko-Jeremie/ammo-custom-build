import clang.cindex as ci
ci.Config.set_library_file(r"C:\Program Files\LLVM\bin\libclang.dll")
idx = ci.Index.create()
args = ["-x","c++","-std=c++17","-fparse-all-comments","-I","p:/ammo.js-kripken/bullet/src"]
for hdr, cls in [("BulletCollision/CollisionShapes/btBoxShape.h","btBoxShape"),
                 ("BulletDynamics/Vehicle/btRaycastVehicle.h","btRaycastVehicle"),
                 ("BulletDynamics/Dynamics/btRigidBody.h","btRigidBody"),
                 ("LinearMath/btVector3.h","btVector3")]:
    tu = idx.parse("p:/ammo.js-kripken/bullet/src/" + hdr, args=args, options=ci.TranslationUnit.PARSE_SKIP_FUNCTION_BODIES)
    target = None
    for c in tu.cursor.walk_preorder():
        if c.kind in (ci.CursorKind.CLASS_DECL, ci.CursorKind.STRUCT_DECL, ci.CursorKind.CLASS_TEMPLATE) and c.spelling == cls:
            target = c; break
    if not target:
        print(cls, "NOT FOUND"); continue
    total = doc = 0
    for c in target.get_children():
        if c.kind in (ci.CursorKind.CXX_METHOD, ci.CursorKind.CONSTRUCTOR, ci.CursorKind.FUNCTION_TEMPLATE, ci.CursorKind.FIELD_DECL):
            total += 1
            if c.raw_comment and c.raw_comment.strip(): doc += 1
    print(cls, "members:", total, "with doc:", doc, "=", round(100*doc/total,1) if total else 0, "%")
