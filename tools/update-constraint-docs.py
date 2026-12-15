import json, re

# 1) info.json
p = r"p:\ammo-custom-build\20261205-0439\info.json"
d = json.load(open(p, "r", encoding="utf-8"))
d["stage"] = "A+B+C+DNA+constraints+getAabb-restore+P0-batch+constraint-extra"
d["builtAt"] = "2026-12-07T19:23:00+08:00"
d["worktreeDirty"] = True
d["note"] += " 约束补充：btGeneric6DofConstraint.setFrameOffsetA/B + getFrameOffsetB；btGeneric6DofSpringConstraint.getStiffness/getDamping；btPoint2PointConstraint.m_setting 已确认为引用包装（无需 getSetting）。"
d["patches"].append("0007-constraint-extra.patch")
d["artifacts"] = {
    "ammo.js": {"bytes": 3054186, "sha256": "1FCC676F875B353FC3AC1BBDFDD84D3125FDF2BCCFF793031AC723436A42E35A"},
    "ammo.wasm.js": {"bytes": 1193563, "sha256": "4F66FA7BAB7F2935DF0CC4C68C65DEA06F29C24CBF7AAA2E34C7BF5B40203DCC"},
    "ammo.wasm.wasm": {"bytes": 905155, "sha256": "AF483276CAD72D4BA59EAAA325A43EB26288D6E575908501755C885E8D446B36"},
}
d["tests"]["test-constraint-extra.js"] = "ALL CONSTRAINT EXTRA TESTS PASS (22)"
d["limitations"].append("btTypedConstraint.getAppliedLinearImpulse/getAppliedAngularImpulse 在 Bullet 2.82（及 3.25）只有注释、无实现；需要分向冲量时请用刚体速度变化近似")
d["limitations"].append("setFrameOffsetA/B 会立即调用 calculateTransforms()，运行时改挂点即可生效")
d["limitations"].append("btPoint2PointConstraint.m_setting 的 [Value] attribute 实际生成 wrapPointer 引用，可直接改 m_tau/m_damping/m_impulseClamp")
json.dump(d, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print("updated info.json")

# 2) ammo-custom-build README
p = r"p:\ammo-custom-build\20261205-0439\README.md"
s = open(p, "r", encoding="utf-8", newline="").read()
nl = "\r\n" if "\r\n" in s else "\n"

s = s.replace(
    "3. **P0 批次查询/工具方法**（`0006-p0-batch.patch`）",
    "3. **P0 批次查询/工具方法**（`0006-p0-batch.patch`）" + nl + "4. **约束补充接口**（`0007-constraint-extra.patch`）",
    1,
)

extra = (
    "## 约束补充（0007-constraint-extra.patch）" + nl + nl
    + "- `btGeneric6DofConstraint`：新增 `setFrameOffsetA`、`setFrameOffsetB`（内部立即调用 `calculateTransforms()`，运行时改挂点即时生效）、`getFrameOffsetB`。" + nl
    + "- `btGeneric6DofSpringConstraint`：新增 `getStiffness(index)`、`getDamping(index)`，与已有 setter 对应。" + nl
    + "- `btPoint2PointConstraint.m_setting`：实测 `[Value] attribute` 生成的是 `wrapPointer` 引用，`p.m_setting.m_tau = 0.9` 直接写回原结构体，无需新增 `getSetting()`。" + nl
    + "- `getAppliedLinearImpulse` / `getAppliedAngularImpulse`：Bullet 2.82（以及 3.25）只有注释、没有实现，未暴露；需要分向冲量时用刚体速度变化近似。" + nl + nl
)
s = s.replace("## constraints 序列化", extra + "## constraints 序列化", 1)

s = s.replace(
    "| `test-misc.js` | JSImplementation、接触回调、manifold、broadphase、wrapper、GImpact 算法 | `ALL MISC TESTS PASS (18)` |",
    "| `test-misc.js` | JSImplementation、接触回调、manifold、broadphase、wrapper、GImpact 算法 | `ALL MISC TESTS PASS (18)` |" + nl
    + "| `test-constraint-extra.js` | 6Dof setFrameOffsetA/B、Spring getStiffness/getDamping、P2P m_setting | `ALL CONSTRAINT EXTRA TESTS PASS (22)` |",
    1,
)

s = re.sub(
    r"\| ammo\.js \| 3048280 \| `[0-9A-F]+` \|" + nl
    + r"\| ammo\.wasm\.js \| 1188661 \| `[0-9A-F]+` \|" + nl
    + r"\| ammo\.wasm\.wasm \| 904669 \| `[0-9A-F]+` \|",
    "| ammo.js | 3054186 | `1FCC676F875B353FC3AC1BBDFDD84D3125FDF2BCCFF793031AC723436A42E35A` |" + nl
    + "| ammo.wasm.js | 1193563 | `4F66FA7BAB7F2935DF0CC4C68C65DEA06F29C24CBF7AAA2E34C7BF5B40203DCC` |" + nl
    + "| ammo.wasm.wasm | 905155 | `AF483276CAD72D4BA59EAAA325A43EB26288D6E575908501755C885E8D446B36` |",
    s,
    count=1,
)
open(p, "w", encoding="utf-8", newline="").write(s)
print("updated", p)

# 3) repo README test table
p = r"p:\ammo.js-kripken\README.md"
s = open(p, "r", encoding="utf-8", newline="").read()
nl = "\r\n" if "\r\n" in s else "\n"
s = s.replace(
    "| `tests/test-misc.ts` | JSImplementation (DebugDrawer/MotionState), contact callbacks, manifold, broadphase, wrapper, GImpact algorithm |",
    "| `tests/test-misc.ts` | JSImplementation (DebugDrawer/MotionState), contact callbacks, manifold, broadphase, wrapper, GImpact algorithm |" + nl
    + "| `tests/test-constraint-extra.ts` | 6Dof frame-offset setters, spring stiffness/damping getters, P2P m_setting write-back |",
    1,
)
open(p, "w", encoding="utf-8", newline="").write(s)
print("updated", p)
