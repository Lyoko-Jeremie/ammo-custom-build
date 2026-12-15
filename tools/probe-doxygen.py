import clang.cindex as ci
ci.Config.set_library_file(r"C:\Program Files\LLVM\bin\libclang.dll")
idx = ci.Index.create()
args = ["-x","c++","-std=c++17","-fparse-all-comments","-I","p:/ammo.js-kripken/bullet/src"]
tu = idx.parse(r"p:\ammo.js-kripken\bullet\src\LinearMath\btVector3.h", args=args,
               options=ci.TranslationUnit.PARSE_SKIP_FUNCTION_BODIES)
print("diagnostics:", len(list(tu.diagnostics)))
want = {"length2","length","normalize","dot","cross","setValue"}
n = 0
for c in tu.cursor.walk_preorder():
    if c.kind in (ci.CursorKind.CXX_METHOD, ci.CursorKind.FUNCTION_TEMPLATE) and c.spelling in want:
        rc = c.raw_comment
        print("---", c.spelling, "| raw:", (rc or "")[:160].replace("\n"," "))
        n += 1
print("methods found:", n)
