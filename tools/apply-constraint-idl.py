import re

p = r"p:\ammo.js-kripken\ammo.idl"
s = open(p, "r", encoding="utf-8", newline="").read()

m = re.search(
    r"(  \[Const, Ref\] btTransform getFrameOffsetA\(\);\r?\n)(\};\r?\nbtGeneric6DofConstraint implements btTypedConstraint;)",
    s,
)
assert m, "6dof anchor not found"
nl = "\r\n" if "\r\n" in m.group(0) else "\n"
ins = (
    "  void setFrameOffsetA([Const, Ref] btTransform frameOffset);" + nl
    + "  void setFrameOffsetB([Const, Ref] btTransform frameOffset);" + nl
    + "  [Const, Ref] btTransform getFrameOffsetB();" + nl
)
s = s[: m.start(2)] + ins + s[m.start(2):]

m = re.search(r"(  void setDamping\(long index, float damping\);\r?\n)", s)
assert m, "spring anchor not found"
nl = "\r\n" if "\r\n" in m.group(0) else "\n"
ins = (
    "  [Const] float getStiffness(long index);" + nl
    + "  [Const] float getDamping(long index);" + nl
)
s = s[: m.end(1)] + ins + s[m.end(1):]

open(p, "w", encoding="utf-8", newline="").write(s)
print("patched", p)
