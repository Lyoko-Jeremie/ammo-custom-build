# ammo-custom-build / 20261208-1052

> 本目录是 2026-12-08 在全新目录中的完整重建：同一提交 `1a1bbe4`、同一 CMake 配置，三个产物与 `20261205-0439` 字节一致。全量测试（TS 编译版，`tsbuild/`）292 项通过。

在 `20261204-1930`（A+B+C+DNA）基础上，依次补齐：

1. **constraints（约束）序列化**（`0004-constraints.patch`）
2. **恢复 `btCollisionShape.getAabb`**（`0005-restore-getaabb.patch`）
3. **P0 批次查询/工具方法**（`0006-p0-batch.patch`）
4. **约束补充接口**（`0007-constraint-extra.patch`）

## P0 批次新增绑定

- `btTransform`：`invXform`
- `btQuaternion`：`setEuler`、`getW`、`farthest`、`nearest`
- `btCollisionShape`：`getName`、`isPolyhedral`、`getContactBreakingThreshold`
- `btCompoundShape`：`getChildTransform`、`recalculateLocalAabb`、`getUpdateRevision`
- `btConvexHullShape`：`getVertex`、`getEdge`、`getNumEdges`、`getNumPlanes`、`getNumPoints`、`getScaledPoint`、`isInside`
- `btBvhTriangleMeshShape`：`getOwnsBvh`、`usesQuantizedAabbCompression`、`buildOptimizedBvh`、`refitTree`、`partialRefitTree`
- `btDiscreteDynamicsWorld`：`getCollisionWorld`、`applyGravity`、`clearForces`、`setNumTasks`、`synchronizeMotionStates`、`setSynchronizeAllMotionStates`、`getSynchronizeAllMotionStates`、`getLatencyMotionStateInterpolation`、`addVehicle`、`removeVehicle`、`updateVehicles`
- `btRigidBody`：`proceedToTransform`、`computeImpulseDenominator`、`getConstraintRef`

注意：`btConvexHullShape.getNumPlanes()` 在 Bullet 2.82 恒返回 0，`isInside()` 是 `btAssert(0)+return false`（未实现），绑定保留但与 C++ 行为一致。

## 约束补充（0007-constraint-extra.patch）

- `btGeneric6DofConstraint`：新增 `setFrameOffsetA`、`setFrameOffsetB`（内部立即调用 `calculateTransforms()`，运行时改挂点即时生效）、`getFrameOffsetB`。
- `btGeneric6DofSpringConstraint`：新增 `getStiffness(index)`、`getDamping(index)`，与已有 setter 对应。
- `btPoint2PointConstraint.m_setting`：实测 `[Value] attribute` 生成的是 `wrapPointer` 引用，`p.m_setting.m_tau = 0.9` 直接写回原结构体，无需新增 `getSetting()`。
- `getAppliedLinearImpulse` / `getAppliedAngularImpulse`：Bullet 2.82（以及 3.25）只有注释、没有实现，未暴露；需要分向冲量时用刚体速度变化近似。

## constraints 序列化

- `ammo_dna_writer_write_scene(handle, world, flags)`：`flags & 1` 时，在写完所有 body 后遍历 `getNumConstraints()`，用
  `allocate → btTypedConstraint::serialize → finalizeChunk(BT_CONSTRAINT_CODE)` 写入约束。
- 新增 `ammo_dna_reader_create_with_world(world)`：读回时把 body / constraint 直接加入该 world。
- 新增 `ammo_dna_reader_num_constraints()` / `ammo_dna_reader_constraint(index)`。

## 两种读回用法

```ts
// 1) 手动挂载：reader 不传 world
const r = new AmmoDnaReader(ammo);
r.load(bytes);
const c = ammo.wrapPointer(r.constraint(0), ammo.btPoint2PointConstraint);
world.addConstraint(c, true);

// 2) 自动挂载：reader 传 world
const r2 = new AmmoDnaReader(ammo, world);
r2.load(bytes); // body/constraint 自动 addRigidBody / addConstraint
```

注意：reader 拥有反序列化出来的对象，`dispose()` 会 `deleteAllData()`；如果用了用法 2，reader 的生命周期必须早于（或同时于）world 的销毁。

## 构建

```powershell
. 'e:\Code\emsdk\emsdk_env.ps1'
$cmake = 'C:\Program Files\Microsoft Visual Studio\18\Community\Common7\IDE\CommonExtensions\Microsoft\CMake\CMake\bin\cmake.exe'
$ninja = 'C:\Program Files\Microsoft Visual Studio\18\Community\Common7\IDE\CommonExtensions\Microsoft\CMake\Ninja\ninja.exe'
$dir = 'p:\ammo-custom-build\20261208-1052'
& $cmake -S 'p:\ammo.js-kripken' -B "$dir\build" -G Ninja -DCLOSURE=0 -DCMAKE_BUILD_TYPE=Release "-DCMAKE_POLICY_VERSION_MINIMUM=3.5" -DPython3_EXECUTABLE='e:\Code\emsdk\python\3.9.2-nuget_64bit\python.exe' -DBUILD_EXTRAS=ON -DBUILD_MULTITHREADING=OFF -DBUILD_DEMOS=OFF -DUSE_GRAPHICAL_BENCHMARK=OFF -DUSE_GLUT=OFF -DCMAKE_MAKE_PROGRAM="$ninja"
& $ninja -C "$dir\build"
```

注意：`ammo.js` / `ammo.wasm.js` / `ammo.wasm.wasm` 的 custom command 没有把 `glue.o` 列为普通依赖（`CMakeLists.txt` 中 `OUTPUT ammo.js` 的 `DEPENDS` 只有 order-only 的 `ammo-bindings`），改 IDL 后直接构建只会重建 `glue.o`，不会重链。必须先删除旧产物：

```powershell
Remove-Item -Force "$dir\build\ammo.js", "$dir\build\ammo.wasm.js", "$dir\build\ammo.wasm.wasm"
& $ninja -C "$dir\build"
```

## TypeScript 类型

`types/` 与仓库 `p:\ammo.js-kripken\types\` 一致：

- `ammo.d.ts`：由 `ammo.idl` 生成的完整 Ammo 模块声明（含本套扩展绑定）。
- `ammo-dna-native.d.ts`：DNA/BVH C API 的底层声明。
- `AmmoDna.ts`：`AmmoDnaWriter` / `AmmoDnaReader` / `AmmoBvh` 封装。

`tsc -p types/tsconfig.json` 做 noEmit 校验（当前 exit 0）。

## 测试

```powershell
node run-all.js               # JS 副本，免编译
tsc -p tsconfig.tests.json   # TypeScript 源码（tests 目录为权威）
node tsbuild/run-all.js
```

| 脚本 | 内容 | 结果 |
| --- | --- | --- |
| `test-dna.js` | DNA shape/body/compound/scene/BVH、constraints、两种 reader 用法 | `ALL DNA TESTS PASS (50)` |
| `..\tools\test-refargs.js` | 三参数 `[Ref]` 输出（getAabb/getChildAabb/addTriangle） | `ALL REFARGS PASS (6)` |
| `test-new-api.js` | P0 批次 shape/transform/quaternion/compound/hull/BVH/world/body | `ALL NEW API TESTS PASS (48)` |
| `test-full.js` | 数学、全部形状、刚体、世界、约束、车辆、GImpact | `ALL FULL TESTS PASS (130)` |
| `test-softbody.js` | 软体 world/helpers/rope/patch/ellipsoid/convex hull | `ALL SOFTBODY TESTS PASS (18)` |
| `test-misc.js` | JSImplementation、接触回调、manifold、broadphase、wrapper、GImpact 算法 | `ALL MISC TESTS PASS (18)` |
| `test-constraint-extra.js` | 6Dof setFrameOffsetA/B、Spring getStiffness/getDamping、P2P m_setting | `ALL CONSTRAINT EXTRA TESTS PASS (22)` |

每个脚本都对 asm.js 与 wasm 两套产物各跑一遍。仓库 `p:\ammo.js-kripken\tests\` 下是 TypeScript 源码（`*.ts`，编译到 `tests/build/`），可用 `AMMO_DIR` 指向本目录：

```powershell
$env:AMMO_DIR = 'p:\ammo-custom-build\20261208-1052'
tsc -p p:\ammo.js-kripken\tests\tsconfig.json
node p:\ammo.js-kripken\tests\build\run-all.js
```

## 产物

| 文件 | bytes | sha256 |
| --- | --- | --- |
| ammo.js | 3048280 | `138C4191F6951CC1527A2EF2711F4B8943C193799C49E9A6430D81728046CE7D` |
| ammo.wasm.js | 1188661 | `4824C56B59B8E3D984CCF32872997090CD1C5E435C658D38AB627212D2FDE161` |
| ammo.wasm.wasm | 904669 | `82AD56B99C2A004EEC15E4DD308E60450286509672CCD1E756BDC4CFE4655991` |

完整哈希见 `info.json`。
