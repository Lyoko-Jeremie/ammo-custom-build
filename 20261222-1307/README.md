# Ammo 构建 20261222-1307 — 球面圆锥定长杆约束增加摆动阻尼与双侧归中

- 日期：2026-12-22
- 基准源码：`P:\ammo.js-kripken`（HEAD `13d88c3` 已含 `btSphericalConeRodConstraint`；本次改动在工作区完成）
- 基准产物：`P:\ammo-custom-build\20261222-1230`
- 对应设计/实施文档：`P:\PhantasyIsland\docs\lift-hook\26-sphericalcone-swing-damping-centering-design.md`
- 工具链：emsdk 3.1.35，CMake 4.3.1-msvc1（Ninja），`CLOSURE=0`，`Release`（`-O3 -DNDEBUG`），Python 3.9.2（emsdk）
- 产物：`ammo.js`（asm.js）、`ammo.wasm.js` + `ammo.wasm.wasm`（wasm），位于本目录根；构建日志 `configure.log` / `build.log`；复现脚本 `configure.cmd` / `build.cmd`；CMake 构建目录 `build/`（gitignore）。

## 新增 API：btSphericalConeRodConstraint 摆动阻尼 / 双侧归中

在原有定长杆等式行（1 行）+ 每侧球面圆锥单边硬限位行（coneA/coneB 各 1 行）之外，新增两类双边软行：

- **摆动/自转阻尼（`swingDamping > 0` 时 3 行）**：
  - 2 行球心线切向相对速度阻尼（`firstRow+0/1`）：`J·v = t·(vA_p - vB_p) = -t·vrel_t`，目标 `vt_new = vt / (1 + c_d·dt)`（隐式后向欧拉，任意 `c_d>=0` 稳定）；仅在**所有已启用圆锥内部**才写入，任一侧越界时这两行为零（让位给单边硬限位）。
  - 1 行绕杆轴扭转阻尼（`firstRow+2`）：`J·v = (ωB - ωA)·u`，目标 `wrelU_new = wrelU / (1 + c_d·dt)`；对刚体姿态自转同样生效（解决球铰不传扭矩导致的吊物自转/打转/绕圈）。
- **每侧圆锥软归中（`swingCentering > 0` 时每个启用的圆锥各 1 行）**：以该侧圆锥角 `theta = angle(u_side, axisS_world)` 为对象，`J·v = +d(theta)/dt`（含球心线方向与刚体姿态相对圆锥轴的偏转项），隐式弹簧-阻尼目标 `theta -> 0`：`constraintError = (thetaDot - k_eff·dt·theta) / (1 + c_d·dt + k_eff·dt²)`。A 侧与 B 侧各写一行、彼此独立叠加，因此归中**同时在两侧圆锥上施加**。
- 切向/扭转阻尼速度按求解器同一口径计算（含 `getTotalForce()*invMass*dt` / `getTotalTorque()*getInvInertiaTensorWorld()*dt` 的外力/外力矩冲量，split impulse 下重力尚未写回刚体速度）；`oneWay` 由求解器 `m_oneWayMode` 对所有行生效（`aToB=1` 时只对 B 端施加冲量）。
- `getInfo1` 行数：`1 + (swingDamping>0 ? 3 : 0) + (swingCentering>0 ? coneAEnabled+coneBEnabled : 0) + coneAEnabled + coneBEnabled`；`nub = bilateralRows`。
- 数值稳定：阻尼隐式化；归中每步有效刚度满足 `dt²·Σk_eff <= 1`（按启用圆锥数均分上限）；setter 对 `<=0`、NaN/Inf/`>=1e30` 归一为 0。
IDL 新增接口：
- `setSwingDamping(float damping)` / `getSwingDamping(): float`（默认 **16.0**，`<=0` 或 NaN 归一为 0）
- `setSwingCentering(float centering)` / `getSwingCentering(): float`（默认 **64.0**，`<=0` 或 NaN 归一为 0）

C++ 内部踩坑记录（已在源码注释中说明）：
1) `getInfo2` 阶段刚体 `getLinearVelocity()` 尚未含重力/外力冲量（外力在 solver body 的 `m_externalForceImpulse`，solve 结束才写回），必须以 `v + getTotalForce()*invMass*dt`、`ω + getTotalTorque()*getInvInertiaTensorWorld()*dt` 计算速度，否则摆动阻尼行会把重力在切向动力学中抹掉（实测吊物爬到 90° 停住）。
2) 双边切向速度行与单边硬限位行作用于同一组切向自由度，必须按上面“锥内才生效”的规则做门控；否则限位被突破（30° 限位实测 max 40°~60°）。

## 产物校验

| 文件 | 字节 | SHA256 |
|---|---|---|
| ammo.js | 3130569 | E087B71D4A2CFECE13023F04F542BE8E371A4DA48EC19AEB6BDCF6AF45FC8BDE |
| ammo.wasm.js | 1244655 | 03A7899B373ECA0E782207FDCF362538A0C743E5A115ADB286EB6741C467E4C9 |
| ammo.wasm.wasm | 917050 | 871BC24BD85804DB7BD0E8047B6D58E7F9D775E9A539DCFA33BA6D82F05B3DAE |
| types/ammo.d.ts | 279803 | 5B467CD2E4FD5C839CF6538DBE445C74659A8DD812955C046F355D73F03552FA |

## 类型与前端同步

- 本目录 `types/`：`ammo.d.ts`（自动生成，含 4 个新方法）+ 随附 `ammo-dna-native.d.ts`、`AmmoDna.ts`、`tsconfig.json`；`docs/ammo-docs.json` 已更新。
- 中文手工版 `P:\PhantasyIsland\ThreePhysics\src\ammo-custom-build\ammo.d.ts` 已同步 4 个方法声明（`setSwingDamping/getSwingDamping/setSwingCentering/getSwingCentering`）。
- 产物与类型复制到 `P:\PhantasyIsland\frontView\projects\view-v2\src\assets\ammo-20261222-1307\`；全仓各测试/探针与 `PhantasyEngine/src/AmmoBootstrap.ts` 的 `basePath` 已引用 `ammo-20261222-1307`。
- 补丁：`patches/0011-spherical-cone-swing-damping-centering.patch`（`git diff` 13d88c3 → 工作区）。
- Electron XGF 打包加密资产未同步（当前环境不做）。

## 验证

> 注：本节的旧数值是“软行重构”前的历史数据（且旧版探针存在零转动惯量缺陷，旋转相关结论已失效）；最新实现与验证以文末“软行重构”一节为准。

- `docs/lift-hook/26-probes/probe-swing-external-force.js`（TS 外力快速试验）：阻尼 2/3/4 稳定时间 2.52/1.85/1.32s，基线不收敛；双侧归中与阻尼联合可减小加速稳态滞后。
- `docs/lift-hook/26-probes/probe-swing-constraint.js`（C++ 约束实测）：默认 16/64；默认限位 30° 下 max **8.57°、0.517s 收敛**（0/0 旧行为 31.52° 不收敛）；mass 1 与 2000 轨迹一致；含重力双侧归中平衡 both 8.96° / onlyB 16.31° / onlyA 0°（归中刚度越大越贴近各侧圆锥轴目标；无重力两者中分 10°）；无重力下 both 10° / onlyB 20° / onlyA 0° / noCentering 0°（叠加证明）。d16 下归中扫描：c16 max 10.35°/0.667s；c32 9.57°/0.517s；c48 9°/0.517s；**c64 8.57°/0.517s**；c96 7.85°/0.517s；c128 7.43°/0.517s；c192 6.63°/0.517s。默认取 d=16、c=64。
- TS 侧（ThreePhysics）：`SphericalConeRodConfig.swingDamping/swingCentering` 创建时透传；运行期使用 `physics.constraints.setSphericalConeRodSwing(constraint, {swingDamping?, swingCentering?})` / `getSphericalConeRodSwing(constraint)`，负数或非有限数抛 RangeError；导出默认值常量 `DEFAULT_SPHERICAL_CONE_ROD_SWING_DAMPING`（=16）/ `DEFAULT_SPHERICAL_CONE_ROD_SWING_CENTERING`（=64）。
- PhantasyIsland 回归：`test-sphericalcone.ts` 8/8（新增默认值与 setter 断言）、phase1 12/12、phase2 11/11、phase3 16/16、helper 3/3、ThreePhysics typecheck exit 0。


## 稳定性修复（大参数挂载瞬间飞掉）

- 现象：将摆动参数设为 1024 后挂载瞬间吊物飞出。根因：旧实现为显式阻尼 `v_new = v_t + (-c_d*v_t + d*springVec)*dt = v_t*(1 - c_d*dt) + ...`，当 `c_d*dt > 2`（1024/60≈17.07）时系数为 **-16.07**，每一步速度符号反转并放大，立即发散。
- 修复：改为隐式（后向欧拉）阻尼 `v_new = (v_t + dt*springAccel)/(1 + c_d*dt)`，等效于把加速度项除以 `1 + c_d*dt`；对任意 `c_d >= 0` 单调稳定（c_d→∞ 时新切向速度→由弹簧主导的有限值）。
- 归中刚度稳定限幅：每步有效刚度满足 `dt^2 * Σk_eff <= 1`（`ω*dt <= 1`，按启用圆锥数量均分上限），极大归中值也不会显式积分振荡；getter 仍返回原始设定值。
- setter 对 NaN/Inf/超大值（>=1e30）归一为 0 关闭。
- 重测（30° 圆锥限位、初始 vx=2.5、240 步）：默认 16/64 max **10.9°**、settle 0.517s；`damp1024_only` max 0.28°、`center1024_only` max 6.77°、`both1024` max 0.27°、`both1e6` max 0°（均无发散）；`test-sphericalcone` 9/9。


## 软行重构：扭转阻尼 + 双侧软圆锥归中（2026-12-22，修复飞机静止后仍摇摆打转/绕圈）

- 用户反馈（m07652）：飞机停原地后挂载物仍不断摇摆打转绕圈。根因：旧版只在球心线切向拉阻尼/归中，吊物绕杆轴自转只靠 Bullet angular damping 0.3，B 侧圆锥轴随刚体自转使归中不断追轴。
- 修复：`swingDamping>0` 追加 3 行（2 切线阻尼 + 1 绕杆轴扭转阻尼 `(ωB-ωA)·u`，隐式）；`swingCentering>0` 对每个启用的圆锥各追加 1 行软归中（`J·v=+θ̇`，含姿态项，目标 θ→0）；默认值保持 16/64；IDL 未变（无需重生成 d.ts）。
- **探针惯量修正**：Ammo 的 `btRigidBodyConstructionInfo.m_localInertia` getter 返回拷贝，旧探针 `shape.calculateLocalInertia(m, info.m_localInertia)` 实际未写入刚体惯量（转动惯量为 0），导致旋转相关探针结果失真。已改为独立 `const inertia=vec(0,0,0); shape.calculateLocalInertia(m,inertia); new btRigidBodyConstructionInfo(m,motion,shape,inertia)`；生产 `AmmoBackend` 与 `LiftTeleport` 本就是正确写法。26-probes 下全部探针已修复。
- 修正后验证（`docs/lift-hook/26-probes/results-swing-constraint.json`、`results-spin-tilt.txt`）：
  * `probe-swing-constraint.js`：default 16/64 max **11.92°**，settle **0.517s**，final 0°；mass 1 与 2000 一致；damp1024_only max 0.28°；center1024_only max 7.75°；both1024 max 0.27°；old_0_0 31.52° 不收敛。双侧归中（B 轴相对世界/吊物倾斜 20°）：bothCones 的 `curB` 由 20° 在 0.5s 内降到 2.34°、2.5s 归零（B 刚体姿态被软归中扭转对齐），而 bothNoCentering 的 `curB` 保持 20°；证明归中含姿态项且两侧同时生效。
  * `probe-spin-tilt.js`（初始倾斜 20°、绕竖直自转 ωY=1.5、angular damping 0.3）：maxA 14.7°、maxB 34.7°、maxDist 0.042m、maxOm 0.94；ωY 在 0.5s 降到 ≈ -0.05 rad/s（扭转阻尼生效），A/B 圆锥角 5s/10s 衰减到 0.0°/0.4°；关闭摆动参数（noSwing）10s 仍有 ωY 0.032、maxA≈6° 持续摆动。u 接近竖直时 `atan2(dir.x, dir.z)` 方位角/yaw 累计是数值噪声，不代表真实绕圈。
- 最终产物（本目录根与前端 `assets/ammo-20261222-1307/`）：ammo.js 3130569B `E087B71D4A2CFECE13023F04F542BE8E371A4DA48EC19AEB6BDCF6AF45FC8BDE`；ammo.wasm.js 1244655B `03A7899B373ECA0E782207FDCF362538A0C743E5A115ADB286EB6741C467E4C9`；ammo.wasm.wasm 917050B `871BC24BD85804DB7BD0E8047B6D58E7F9D775E9A539DCFA33BA6D82F05B3DAE`；types/ammo.d.ts 未变（279803B）。`patches/0011-spherical-cone-swing-damping-centering.patch` 已按最终源码重生成。
