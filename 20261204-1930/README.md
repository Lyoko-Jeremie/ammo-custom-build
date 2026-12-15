# ammo.js 自定义构建（2026-12-04 19:30）

本目录是 kripken/ammo.js 在 emsdk 3.1.35 下的自定义构建，包含三部分改动：

1. **A**：暴露 `btRigidBody.getInvMass()` / `getInvInertiaDiagLocal()` / `getInvInertiaTensorWorld()`。
2. **B/C**：补充数学类、collision world、constraint 的常用方法；导出 `LocalRayResult`、`ConcreteRayResultCallback`、`ConcreteContactResultCallback`，并支持 `setInternalTickCallback`。
3. **DNA**：新增 `ammo_dna_api.cpp`，通过 `extern "C"` 导出 Bullet DNA / BVH 序列化接口（不经过 WebIDL）。

## 目录内容

| 文件 | 说明 |
| --- | --- |
| `ammo.js` | asm.js 构建（2,940,201 bytes） |
| `ammo.wasm.js` | wasm 加载器（1,098,370 bytes） |
| `ammo.wasm.wasm` | wasm 二进制（896,270 bytes） |
| `AmmoDna.ts` | DNA / BVH 的 TypeScript 薄封装（writer/reader/bvh） |
| `ammo.d.ts` | 由 `ammo.idl` 经 webidl2ts 生成的 Ammo 类型 |
| `ammo-dna-native.d.ts` | 手写的 DNA C API 声明 |
| `tsconfig.json` | 校验以上 TS 的最小配置 |
| `test-ammo.js` | A/B 绑定测试（asm.js + wasm） |
| `test-callbacks.js` | C 回调测试（ray/convex/contact/tick） |
| `test-dna.js` | DNA/BVH 测试（shape/body/compound/scene/BVH） |
| `info.json` | 构建元数据、哈希、测试结论 |

## 环境

- emsdk 3.1.35（`e:\Code\emsdk`），`emcc 3.1.35 (a90c5abb...)`
- CMake 4.3.1-msvc1、Ninja 1.13.2（VS 18 自带）
- Python 3.9.2（emsdk 自带）
- CLOSURE=0（未启用 Closure Compiler）

## 重现

```powershell
# 1) 应用补丁到 ammo.js-kripken
cd p:\ammo.js-kripken
git apply p:\ammo-custom-build\patches\0003-dna-api.patch
# （如果从原始 HEAD 开始，先应用 0002-a-b-c-complete.patch）

# 2) 配置
. 'e:\Code\emsdk\emsdk_env.ps1'
& 'C:\Program Files\Microsoft Visual Studio\18\Community\Common7\IDE\CommonExtensions\Microsoft\CMake\CMake\bin\cmake.exe' `
  -S p:\ammo.js-kripken -B p:\ammo-custom-build\<date>\build -G Ninja `
  -DCMAKE_BUILD_TYPE=Release -DCLOSURE=0 `
  "-DCMAKE_POLICY_VERSION_MINIMUM=3.5" `
  -DPython3_EXECUTABLE=e:\Code\emsdk\python\3.9.2-nuget_64bit\python.exe `
  -DBUILD_EXTRAS=ON -DBUILD_MULTITHREADING=OFF -DBUILD_DEMOS=OFF `
  -DBUILD_BULLET2_DEMOS=OFF -DBUILD_OPENGL3_DEMOS=OFF -DBUILD_UNIT_TESTS=OFF `
  -DBUILD_CPU_DEMOS=OFF -DUSE_GRAPHICAL_BENCHMARK=OFF -DUSE_GLUT=OFF

# 3) 构建
& 'C:\Program Files\Microsoft Visual Studio\18\Community\Common7\IDE\CommonExtensions\Microsoft\CMake\CMake\bin\cmake.exe' --build p:\ammo-custom-build\<date>\build
```

> `cmake --build` 只重建 glue；改了 IDL 或 `ammo_dna_api.cpp` 后必须删除 `ammo.js` / `ammo.wasm.js` / `ammo.wasm.wasm` 强制重链。

## DNA C API

```
writer: ammo_dna_writer_create/start/write_shape/write_body/write_compound/write_scene/finish/buffer/size/destroy
reader: ammo_dna_reader_create/load/num_shapes/shape/num_bodies/body/destroy
bvh:    ammo_bvh_size/serialize/deserialize/from_shape/to_shape
util:   ammo_dna_alloc/free/version
```

语义要点：

- `write_body` 会先自动写 shape；单独写 shape 用 `write_shape`。
- `write_compound` 会用 `serializeSingleShape`，children 自动递归包含。
- `write_scene` 自己遍历 `getCollisionObjectArray()`，不调用 `btDiscreteDynamicsWorld::serialize`（后者会重复 start/finish 且不含 constraints）。
- `reader.load` 返回 0 表示解析失败；`deleteAllData()` 在 destroy 时调用。
- BVH buffer 必须 16 字节对齐；`ammo_bvh_to_shape` 后 buffer 必须比 shape 活得更久；shape 必须是 `buildBvh=false` 构造的 `btBvhTriangleMeshShape`。

## 已知限制

- `btHeightfieldTerrainShape` 没有 serialize，DNA 不支持；项目中的 heightfield 仍需重建。
- `SOFTBODY` chunk 读回返回 0。
- constraints 暂未导出（首版只覆盖 shape/body/scene）。
- `btConvexHullShape` 读回只 `addPoint`，SAT 缓存需手动 `initializePolyhedralFeatures()`。
- `btCollisionShape.getAabb` 未绑定（webidl_binder 三参数 `[Ref]` 生成 bug，aabbMax 不转 ptr）。

## 集成到 PhantasyIsland

把三个产物复制到 `frontView/projects/view-v2/src/assets/ammo-20261204/`，然后把
`PhantasyEngine/src/AmmoBootstrap.ts` 的 `PhysicsLoader('assets/ammo', ...)` 改为
`PhysicsLoader('assets/ammo-20261204', ...)`。车辆物理手感后续再校正。
