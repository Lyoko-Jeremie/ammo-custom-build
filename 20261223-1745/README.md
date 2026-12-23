# Ammo 自定义构建 20261223-1745

在 20261222-1307 基础上拆分球面圆锥三开关（硬限位 / 软摆动阻尼 / 软归中）：

- `btSphericalConeRodConstraint`：
  - `m_coneAEnabled/m_coneBEnabled` 仅表示该侧圆锥几何有效；
  - 新增 `m_hardLimitAEnabled/m_hardLimitBEnabled` 门控硬限位行；
  - 新增 `m_softCenteringAEnabled/m_softCenteringBEnabled` 门控软归中行；
  - `fillSwingRows` 切向阻尼仅在该侧启用硬限位时检查锥角范围；软摆动阻尼总开关由 LiftHook 以 `swingDamping = 0` 关闭；
  - 新增 IDL/TS 方法：`setConeHardLimitEnabledA/B`、`getConeHardLimitEnabledA/B`、`setConeSoftCenteringEnabledA/B`、`getConeSoftCenteringEnabledA/B`。
- 类型定义：`types/ammo.d.ts` 已同步新增 8 个方法；`PhantasyPhysics/src/ammo-custom-build/ammo.d.ts` 保持一致。
- 产物：`ammo.js`（纯 JS 回退）、`ammo.wasm.js`（加载器胶水）、`ammo.wasm.wasm`（实际 WASM 二进制），均已复制到前端 `frontView/projects/view-v2/src/assets/ammo-20261223-1745/`。
- 构建配置见同目录 `configure.cmd` / `build.cmd` 及日志；编译使用 emsdk 3.1.35、CMake、Ninja（Release -O3 -DNDEBUG）。
