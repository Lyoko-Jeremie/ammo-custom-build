import clang.cindex as ci
ci.Config.set_library_file(r"C:\Program Files\LLVM\bin\libclang.dll")
idx = ci.Index.create()
args = ["-x", "c++", "-std=c++17", "-I", r"p:/ammo.js-kripken/bullet/src"]
tu = idx.parse(r"p:/ammo.js-kripken/bullet/src/BulletDynamics/Dynamics/btRigidBody.h", args=args)
print("diagnostics:", len(list(tu.diagnostics)))
for c in tu.cursor.get_children():
    if c.kind == ci.CursorKind.CLASS_DECL and c.spelling == "btRigidBody":
        methods = [m.spelling for m in c.get_children() if m.kind == ci.CursorKind.CXX_METHOD and m.access_specifier == ci.AccessSpecifier.PUBLIC]
        print("btRigidBody public:", len(methods), methods[:8])
        break
