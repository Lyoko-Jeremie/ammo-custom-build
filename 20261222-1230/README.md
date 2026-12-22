# Ammo 构建 20261222-1230 — 球面圆锥定长杆约束（btSphericalConeRodConstraint）

- 日期：2026-12-22
- 基准源码：`P:\ammo.js-kripken`（HEAD `2a53edf`，本次改动在工作区完成并随同提交）
- 基准产物：`P:\ammo-custom-build\20261218-1711`
- 对应设计/实施文档：`P:\PhantasyIsland\docs\lift-hook\23-spherical-cone-implementation-plan.md`、`24-spherical-cone-implementation-record.md`
- 工具链：emsdk 3.1.35，CMake 4.3.1-msvc1（Ninja），`CLOSURE=0`，`Release`（`-O3 -DNDEBUG`），Python 3.9.2（emsdk）
- 产物：`ammo.js`（asm.js）、`ammo.wasm.js` + `ammo.wasm.wasm`（wasm），位于本目录根；构建日志 `configure.log` / `build.log`；复现脚本 `configure.cmd` / `build.cmd`；CMake 构建目录 `build/`（gitignore）。

## 新增 API：btSphericalConeRodConstraint（约束类型 type=12）

物理语义：两个球铰分别在两挂点球心（pivotInA / pivotInB），中间为双边刚性定长杆（length）；每侧可选球面圆锥硬限位（axisLocal，半角 halfAngle，弧度）。

- `getInfo1`：`m_numConstraintRows = 1 + coneAEnabled + coneBEnabled; nub = 1`。
  - 第 0 行：距离等式 `|C_B - C_A| = length`（上下限 ±INF）。
  - 后续行（每侧球面圆锥）：角度不等式 `angle(uS, axisS) <= halfAngleS`（越界时生效；limits `[0, +INF]`，即单边纠正冲量）。
  - 半角 `>= π - 1e-5` 或轴非法时该侧自动关闭（180° 球面圆锥退化为整球、无限位）。
- `setOneWayMode(1|2)`：`btTypedConstraint::setOneWayMode` 白名单已放宽支持新类型；求解器既有的通用 `m_oneWayMode` 机制对全部行生效（`aToB=1` 时跳过 A 端惯量/反力）。
- 实时查询：`getCurrentDistance()`、`getCurrentAngleA()`、`getCurrentAngleB()`、`getLength()`、`setLength()`、`getPivotInA/B`、`setPivotInA/B`。

IDL（`ammo.idl`）暴露的全部接口：
- 构造：`btSphericalConeRodConstraint(btRigidBody rbA, btRigidBody rbB, const btVector3& pivotInA, const btVector3& pivotInB, float length)`
- `setConeLimitA/B(bool enabled, const btVector3& axisLocal, float halfAngle)`
- `getConeLimitAEnabled()/getConeLimitBEnabled()`、`getConeAxisA/B()`、`getConeHalfAngleA/B()`
- `getLength()/setLength(float)`、`getPivotInA/B()`、`setPivotInA/B(const btVector3&)`
- `set/getLengthErpFactor(float)`、`set/getLengthCfm(float)`、`set/getConeErpFactor(float)`、`set/getConeCfm(float)`
- `getCurrentAngleA()/getCurrentAngleB()/getCurrentDistance()`
- `implements btTypedConstraint`（继承 `setOneWayMode/getOneWayMode` 等）

## 源码改动（`P:\ammo.js-kripken`）

- 新增 `bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h/.cpp`：自定义约束类（继承 `btTypedConstraint`），实现 `getInfo1/getInfo2`、`setParam/getParam`、ERP/CFM 与限位 getter/setter。
- `btTypedConstraint.h`：枚举新增 `SPHERICAL_CONE_ROD_CONSTRAINT_TYPE`（type=12）；`setOneWayMode` 允许 `POINT2POINT_CONSTRAINT_TYPE` 与 `SPHERICAL_CONE_ROD_CONSTRAINT_TYPE`。
- `bullet/src/BulletDynamics/CMakeLists.txt`：加入新 cpp。
- `ammo.h`：include 新头文件。
- `ammo.idl`：新增 `interface btSphericalConeRodConstraint`。
- `docs/ammo-docs.json`、`types/ammo.d.ts`：由 `py -3 tools/extract-docs.py` 与 `node types/gen-ammo-dts.js` 重新生成。
- 补丁文件：`P:\ammo-custom-build\patches\0010-spherical-cone-rod-constraint.patch`（`git diff` 由基准 HEAD 2a53edf 到工作区）。

## 构建

- 复现命令见同目录 `configure.cmd` / `build.cmd`（与 20261218-1711 相同：emsdk 3.1.35、`CMAKE_POLICY_VERSION_MINIMUM=3.5`、显式 emsdk Python 3.9.2 与 Ninja、Emscripten toolchain）。
- 踩坑：`btSphericalConeRodConstraint` 初版未实现纯虚 `setParam/getParam` 导致 `glue.cpp` 报 `allocating an object of abstract class type 'btSphericalConeRodConstraint'`；补齐后删除 `build/glue.o` 与旧 `ammo.js/ammo.wasm.js/ammo.wasm.wasm` 重新链接成功。
- 修改 IDL 后需删除 `build/ammo.js`、`build/ammo.wasm.js`、`build/ammo.wasm.wasm` 再跑 Ninja（链接命令未把 `glue.o` 列入依赖）。

## 产物校验

| 文件 | 字节 | SHA256 |
|---|---|---|
| ammo.js | 3117516 | 2C38269E8ED14EF9C8AEB0D79C7B01CDA410EFB0384B8E66688D6B0E15B88994 |
| ammo.wasm.js | 1242235 | 2738772991CD04C10F8436AEBDDE62222FA3F9243B116BD6C2D9C39F25F52B15 |
| ammo.wasm.wasm | 911973 | 9E2CC31C0C717D6BA14D0F3C53F655043C852E53CFDD82BF5FBDA9563FADD238 |
| types/ammo.d.ts | 278670 | 194270A527B730FD4FF869DBFEEA491B88B090FBC90D584D0C192CE802ED9294 |

## 类型与前端同步

- 本目录 `types/`：`ammo.d.ts`（自动生成）+ 同旧版随附的 `ammo-dna-native.d.ts`、`AmmoDna.ts`、`tsconfig.json`。
- 中文手工版 `P:\PhantasyIsland\ThreePhysics\src\ammo-custom-build\ammo.d.ts` 已同步新增 `btSphericalConeRodConstraint` 声明与 `setOneWayMode` 注释（`docs/lift-hook/sync-ammo-dts.js`）。
- 产物复制到 `P:\PhantasyIsland\frontView\projects\view-v2\src\assets\ammo-20261222-1230\`（根 3 产物 + `types/` 4 文件）；`PhantasyEngine/src/AmmoBootstrap.ts` 的 `basePath` 及各测试/探针路径由 `ammo-20261218-1711` 切换为 `ammo-20261222-1230`（旧目录保留）。
- Electron 打包加密资产（XGF）未同步（当前环境不做）。

## 测试

- ThreePhysics 类型检查（`tsc --noEmit -p ThreePhysics/tsconfig.json`）exit 0。
- 原始 Ammo 探针 `P:\PhantasyIsland\docs\lift-hook\25-probes\probe-constraint-raw.js`：`type=12`、`oneWay=1`；`setConeLimitA(true,(0,-1,0),20°)` 生效、B 侧 π 退化为关闭；运动学 A + 动态 B（mass 5、杆长 0.5、vx=3、g=-10、dt=1/60）下 20° 限位实测最大夹角 22.277°（约 2.3° 动态超调），关闭限位自由摆动 82.37°，最大距离误差 0.00697 m。
- 既有 Ammo 全量测试（`run-all.js`）与 `verify-ccd-callback.js` 未在本目录复制执行；相关回归在本轮 PhantasyIsland 测试（custom ccd、GImpact、LiftHook、phase1–3、sphericalcone、helper、编辑器 mock 14/14 等）全部通过。
