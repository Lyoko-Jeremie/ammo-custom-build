# Ammo 自定义构建 20261224-1120

在 20261223-1745 基础上为 Bullet 2.82 SoftBody 增加固定链长投影与弹性总长上限钳制，并在 `ammo.idl` 暴露原生接口：

- `btSoftBody`（`bullet/src/BulletSoftBody/btSoftBody.h/.cpp`）：
  - 新增字段 `m_fixedRopeChainEnabled`、`m_fixedRopeChainRestSegmentLength`、`m_fixedRopeChainIterations`（默认 128）、`m_fixedRopeChainStretchCapEnabled`、`m_fixedRopeChainMaxLength`；默认全部关闭，不影响其他软体。
  - `solveConstraints()` 每个位置迭代 `m_psequence` 之后调用 `solveFixedRopeChain()`：当固定链长启用时对顺序节点 `i`、`i+1` 做 Gauss-Seidel 距离投影到 `m_fixedRopeChainRestSegmentLength`，按逆质量 `m_im` 分配修正；姿态速度仍由 Bullet 在位置迭代后根据 `(m_x - m_q)` 推导，刚性锚点仍由原锚点求解器处理。
  - 弹性模式（固定链长关闭且 stretch cap 启用）仅在总链长超过 `m_fixedRopeChainMaxLength = ropeLengthM * stretchLimit` 时按上限投影拉回；否则保持 Bullet 原生 kLST/kAST 软链行为。
  - 新增 IDL/TS 方法（10 个）：`set/getFixedRopeChainEnabled`、`set/getFixedRopeChainRestSegmentLength`、`set/getFixedRopeChainIterations`、`set/getFixedRopeChainStretchCapEnabled`、`set/getFixedRopeChainMaxLength`。
- 类型定义：`types/ammo.d.ts` 已同步 10 个方法；`PhantasyPhysics/src/ammo-custom-build/ammo.d.ts` 保持一致。
- 产物：`ammo.js`（纯 JS 回退，3145923 B）、`ammo.wasm.js`（加载器胶水，1255755 B）、`ammo.wasm.wasm`（WASM 二进制，919091 B），均已复制到前端 `frontView/projects/view-v2/src/assets/ammo-20261224-1120/`。
- 构建配置见同目录 `configure.cmd` / `build.cmd` 及日志；编译使用 emsdk、CMake、Ninja（Release）。
