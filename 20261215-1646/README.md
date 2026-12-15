# Ammo 构建 20261215-1646 — P2P 单向约束模式

- 基准源码：`P:\ammo.js-kripken`（HEAD `5c20a19b6590880b27956db06bf696bf2c88d304`，工作区含本次未提交改动）
- 基准产物：`P:\ammo-custom-build\20261208-1052`
- 工具链：emsdk 3.1.35，CMake 4.3.1-msvc1（Ninja 生成器），`CLOSURE=0`，`Release`（`-O3 -DNDEBUG`）
- 构建时间：2026-12-15 16:46 (+08:00)
- 产物：`ammo.js`（asm.js）、`ammo.wasm.js` + `ammo.wasm.wasm`（wasm），均位于本目录根；构建日志 `configure.log` / `build.log`。

## 新增 API（`btTypedConstraint`）

```ts
setOneWayMode(mode: number): void;
getOneWayMode(): number;
```

- `mode = 0`：双向（默认，与旧行为一致）。
- `mode = 1`（A→B）：约束/驱动只作用于 `bodyB`；`bodyA` 不受约束反力，且求解时跳过 `bodyA` 的惯量项与累积速度增量。
- `mode = 2`（B→A）：对称，只作用于 `bodyA`。
- 仅允许在 `btPoint2PointConstraint` 上启用；其他约束类型调用 `setOneWayMode` 会被置回 0。
- 非法值（非 0/1/2）归一为 0。
- 接触约束行恒为 0；DNA 序列化不持久化该标志，反序列化后默认 0。

## 源码改动

- `bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h/.cpp`：新增 `m_oneWayMode`、`setOneWayMode`、`getOneWayMode`，构造函数初始化为 0。
- `bullet/src/BulletDynamics/ConstraintSolver/btSolverConstraint.h`：新增 `m_oneWayMode` 字段。
- `bullet/src/BulletDynamics/ConstraintSolver/btSequentialImpulseConstraintSolver.cpp`：
  - setup 时把约束的 `oneWayMode` 写入 `btSolverConstraint`；
  - `jacDiagABInv` 求和跳过被屏蔽端的惯量项；
  - `resolveSingleConstraintRowGeneric` 忽略被屏蔽端的 `deltaVel` 增量，并在末尾跳过对被屏蔽端施加冲量；
  - `resolveSingleConstraintRowGenericSIMD` 遇非零 `oneWayMode` 回退到标量实现；
  - finish 时 `jointFeedback` 按模式屏蔽被屏蔽端。
- `ammo.idl`：`btTypedConstraint` 增加 `void setOneWayMode(long mode);` 与 `[Const] long getOneWayMode();`。
- `tests/test-oneway.ts`（新增）、`tests/run-all.ts`、`tests/test-dna.ts`。

## 测试

全部通过（`test-all.log`）：`node run-all.js` → **ALL TEST SCRIPTS PASSED**

| 脚本 | 结果 |
|---|---|
| test-dna.js | 54（原 50 + 新增 4 项） |
| test-refargs.js | 6 |
| test-new-api.js | 48 |
| test-full.js | 130 |
| test-softbody.js | 18 |
| test-misc.js | 18 |
| test-constraint-extra.js | 22 |
| test-oneway.js | 60（asm/wasm 各 30） |

`test-oneway` 覆盖：API 默认/合法/非法值/非 P2P 忽略/切回 0/约束增删后步进；线/角阻尼衰减与钳制；A→B 时 A 与无约束对照逐帧误差 < 1e-5、B 与零质量动态体基准逐帧误差 < 1e-5；B→A 对称；默认 mode=0 仍双向。

## 类型定义

- 英文生成版：本目录 `types/ammo.d.ts`（由 `P:\ammo.js-kripken\types\gen-ammo-dts.js` 生成，含新增方法），连同 `ammo-dna-native.d.ts`、`AmmoDna.ts`、`tsconfig.json`。
- 引擎同步版：`P:\PhantasyIsland\PhantasyEngine\src\ammo-custom-build\ammo.d.ts` 以原有中文注释版为基底，仅在 `btTypedConstraint` 类中增补两个方法（附中文 JSDoc），其余不动；去注释后与生成版逐行一致。
- 前端资产：`P:\PhantasyIsland\frontView\projects\view-v2\src\assets\ammo-20261215-1646\`，布局与 `ammo-20261208-1052` 一致（根三个产物 + `types/` 四个文件）。

## 产物校验

| 文件 | 字节 | SHA256 |
|---|---|---|
| ammo.js | 3063885 | E3243F56B75B7B14142ACEBCFACBD401FE7580DA0DDAAA052B3FD662E1EB6B1E |
| ammo.wasm.js | 1201889 | 9A459C5D5A4B14029C27C292081F4D52F8722BE3DD75D72AE595F5D7FD6A645D |
| ammo.wasm.wasm | 905824 | 67059833455F58F551817AA24A441FC5A8D392FF633B81082BEBB93A2AF1A254 |
