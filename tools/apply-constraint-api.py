import re

g6 = r"p:\ammo.js-kripken\bullet\src\BulletDynamics\ConstraintSolver\btGeneric6DofConstraint.h"
spring = r"p:\ammo.js-kripken\bullet\src\BulletDynamics\ConstraintSolver\btGeneric6DofSpringConstraint.h"

s = open(g6, "r", encoding="utf-8", newline="").read()
m = re.search(r"btTransform & getFrameOffsetB\(\)\s*\{\s*return m_frameInB;\s*\}", s)
assert m, "getFrameOffsetB anchor not found"
nl = "\r\n" if "\r\n" in s else "\n"
add = (
    nl + nl
    + "    ///set frame offset for body A and refresh cached transforms immediately" + nl
    + "    void setFrameOffsetA(const btTransform & frameOffset)" + nl
    + "    {" + nl + "        m_frameInA = frameOffset;" + nl + "        calculateTransforms();" + nl + "    }" + nl + nl
    + "    ///set frame offset for body B and refresh cached transforms immediately" + nl
    + "    void setFrameOffsetB(const btTransform & frameOffset)" + nl
    + "    {" + nl + "        m_frameInB = frameOffset;" + nl + "        calculateTransforms();" + nl + "    }"
)
s = s.replace(m.group(0), m.group(0) + add, 1)
open(g6, "w", encoding="utf-8", newline="").write(s)
print("patched", g6)

s = open(spring, "r", encoding="utf-8", newline="").read()
m = re.search(r"void setDamping\(int index, btScalar damping\);", s)
assert m, "setDamping anchor not found"
nl = "\r\n" if "\r\n" in s else "\n"
add = (
    nl + "    btScalar getStiffness(int index) const { return m_springStiffness[index]; }" + nl
    + "    btScalar getDamping(int index) const { return m_springDamping[index]; }"
)
s = s.replace(m.group(0), m.group(0) + add, 1)
open(spring, "w", encoding="utf-8", newline="").write(s)
print("patched", spring)
