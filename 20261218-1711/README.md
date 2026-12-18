# Ammo 构建 20261218-1711 — 凸扫过滤回调（btLiftClosestNotMeConvexResultCallback）

- 基准源码：`P:\ammo.js-kripken`（HEAD `e6544c2`，本次改动未提交）
- 基准产物：`P:\ammo-custom-build\20261215-1646`
- 补丁：`P:\ammo-custom-build\patches\0009-ccd-filter-callback.patch`（含 `ammo.h`、`ammo.idl`、`ammo_ccd_callback.h`、`docs/ammo-docs.json`、`tools/extract-docs.py`、`types/ammo.d.ts`）
- 工具链：emsdk 3.1.35，CMake 4.3.1-msvc1（Ninja 生成器），Ninja 1.13.2，`CLOSURE=0`，`Release`（`-O3 -DNDEBUG`），Python 3.9.2（emsdk）
- 构建时间：2026-12-18 17:11–17:13 (+08:00)
- 产物：`ammo.js`（asm.js）、`ammo.wasm.js` + `ammo.wasm.wasm`（wasm），均位于本目录根；构建日志 `configure.log` / `build.log`；复现脚本 `configure.cmd` / `build.cmd`；CMake 构建目录 `build/`。
- 对应设计文档：`P:\PhantasyIsland\docs\lift-hook\08-ccd-sweep-performance-and-ammo-idl-callback.md` §4、`09-collision-group-first-with-callback-fallback-analysis.md`。

## 新增 API

```ts
// ammo.idl（在 ClosestConvexResultCallback implements ConvexResultCallback; 之后）
interface btLiftClosestNotMeConvexResultCallback {
  void btLiftClosestNotMeConvexResultCallback([Const] btCollisionObject me,
      [Const, Ref] btVector3 convexFromWorld, [Const, Ref] btVector3 convexToWorld,
      btDispatcher dispatcher);
  [Const] attribute btCollisionObject m_hitCollisionObject;
  [Value] attribute btVector3 m_hitNormalWorld;
  [Value] attribute btVector3 m_hitPointWorld;
  attribute float m_allowedPenetration;
};
btLiftClosestNotMeConvexResultCallback implements ConvexResultCallback;
```

- 运行时继承 `ConvexResultCallback`（可用 `hasHit()`、`m_collisionFilterGroup`、`m_collisionFilterMask`、`m_closestHitFraction`）；`m_allowedPenetration` 默认 0、可读写。
- 典型用法：
  ```js
  const cb = new Ammo.btLiftClosestNotMeConvexResultCallback(body, fromVec, toVec, world.getDispatcher());
  cb.m_collisionFilterGroup = 8;   // liftPayload
  cb.m_collisionFilterMask = 3;    // ground | barrier；不含 sensor(16) / airplane(4) / liftPayload(8)
  world.convexSweepTest(sphereShape, fromTransform, toTransform, cb, 0);
  ```
- 语义（复制 Bullet 内置 `btClosestNotMeConvexResultCallback` 的过滤规则，不改动 `btDiscreteDynamicsWorld.cpp` 与内置 CCD）：
  - `needsCollision(proxy)`：忽略空 proxy、自身（`proxy->m_clientObject == m_me`）、基类 group/mask 不匹配的 proxy；再以 `m_dispatcher->needsResponse(m_me, otherObj)` 过滤（要求双方 `hasContactResponse()` 且至少一方非 static/kinematic；因此 `flags=5` 的 sensor、`flags=4` 的无响应物体、以及 static/kinematic 对都会被排除，sensor 不进入窄相）。
  - `addSingleResult(localConvexResult, normalInWorldSpace)`：忽略自身、忽略 `!hasContactResponse()` 的命中；把法线转到世界系，若 `hitNormalWorld.dot(m_convexToWorld - m_convexFromWorld) >= -m_allowedPenetration`（背离扫掠方向或位于穿透容差内）则忽略；否则走基类 `ClosestConvexResultCallback::addSingleResult` 记录最近命中（`m_closestHitFraction`/`m_hitCollisionObject`/`m_hitNormalWorld`/`m_hitPointWorld`）。

## 源码改动

- 新增 `P:\ammo.js-kripken\ammo_ccd_callback.h`：`btLiftClosestNotMeConvexResultCallback` 定义（继承 `btCollisionWorld::ClosestConvexResultCallback`；构造参数 `const btCollisionObject* me`、`const btVector3& fromA`、`const btVector3& toA`、`btDispatcher* dispatcher`；成员 `m_me`、`m_allowedPenetration`、`m_dispatcher`）。`const` 构造参数是为匹配 IDL `[Const] btCollisionObject me` 生成的 `const btCollisionObject*` 实参。
- `P:\ammo.js-kripken\ammo.h`：末尾追加 `#include "ammo_ccd_callback.h"`。
- `P:\ammo.js-kripken\ammo.idl`：新增上述接口声明。
- `P:\ammo.js-kripken\tools\extract-docs.py`：将 `ammo_ccd_callback.h` 加入 `EXTRA_HEADER_FILES` 类索引；运行 `py -3 P:\ammo.js-kripken\tools\extract-docs.py` 刷新 `docs/ammo-docs.json`（新类 `@remarks` 为 `ammo_ccd_callback.h:18`，`m_allowedPenetration` 为 `ammo_ccd_callback.h:67`）。
- `P:\ammo.js-kripken\types\ammo.d.ts`：运行 `node P:\ammo.js-kripken\types\gen-ammo-dts.js` 重新生成（含新类的英文 JSDoc 类型声明，`class btLiftClosestNotMeConvexResultCallback extends ConvexResultCallback`；271429 字节 / SHA256 `2A2DDDE54715DAFC2B258A3211DDBDD4F2C9EC96636E813ED0AFFAC14B6E0347`）；同步复制到本目录 `types/ammo.d.ts` 与前端资产目录的 `types/`。
- 补丁 `0009-ccd-filter-callback.patch` 由 `git diff`（HEAD e6544c2 → 工作区）生成，包含上述 6 个文件（10989 字节 / SHA256 `8E19BFB66D617B923D4D19B4F1D1BCB95CD58FAF076F7CF08796A93EEF6D97C2`）。

## 构建方式（本机可复现）

```bat
:: configure.cmd
set EMSDK=E:\Code\emsdk
call E:\Code\emsdk\emsdk_env.bat
cd /d P:\ammo-custom-build\20261218-1711\build
"C:\Program Files\Microsoft Visual Studio\18\Community\Common7\IDE\CommonExtensions\Microsoft\CMake\CMake\bin\cmake.exe" -G Ninja -DCMAKE_BUILD_TYPE=Release -DBUILD_EXTRAS=ON -DBUILD_CPU_DEMOS=ON -DBUILD_DEMOS=OFF -DBUILD_MULTITHREADING=OFF -DBUILD_UNIT_TESTS=OFF -DCLOSURE=0 -DCMAKE_POLICY_VERSION_MINIMUM=3.5 "-DPython3_EXECUTABLE=E:/Code/emsdk/python/3.9.2-nuget_64bit/python.exe" "-DPYTHON=E:/Code/emsdk/python/3.9.2-nuget_64bit/python.exe" -DCMAKE_MAKE_PROGRAM="C:/Program Files/Microsoft Visual Studio/18/Community/Common7/IDE/CommonExtensions/Microsoft/CMake/Ninja/ninja.exe" -DCMAKE_TOOLCHAIN_FILE=E:/Code/emsdk/upstream/emscripten/cmake/Modules/Platform/Emscripten.cmake P:/ammo.js-kripken

:: build.cmd
call E:\Code\emsdk\emsdk_env.bat
cd /d P:\ammo-custom-build\20261218-1711\build
"C:\Program Files\Microsoft Visual Studio\18\Community\Common7\IDE\CommonExtensions\Microsoft\CMake\Ninja\ninja.exe"
```

- 说明：当前 VS 所带 CMake 4.3.1-msvc1 移除了对 `cmake_minimum_required(<3.5)` 的隐式兼容（`bullet/CMakeLists.txt` 首行声明过低），因此配置命令额外传入 `-DCMAKE_POLICY_VERSION_MINIMUM=3.5`；并显式指定 emsdk 自带 Python 3.9.2 与 `CMAKE_MAKE_PROGRAM`。
- 增量重编坑仍适用：修改 IDL 后，需手动删除 `build/ammo.js`、`build/ammo.wasm.js`、`build/ammo.wasm.wasm` 再跑 Ninja（链接命令对 `glue.o` 的依赖未列入 `DEPENDS`）。

## 测试

### 1) 全量回归（旧测试套件在新产物上运行）

`node run-all.js`（本目录，复制自 20261215-1646）→ **ALL TEST SCRIPTS PASSED**（`test-all.log`）

| 脚本 | 结果 |
|---|---|
| test-dna.js | ALL DNA TESTS PASS (54) |
| test-refargs.js | ALL REFARGS PASS |
| test-new-api.js | ALL NEW API TESTS PASS (48) |
| test-full.js | ALL FULL TESTS PASS (130) |
| test-softbody.js | ALL SOFTBODY TESTS PASS (18) |
| test-misc.js | ALL MISC TESTS PASS (18) |
| test-constraint-extra.js | ALL CONSTRAINT EXTRA TESTS PASS (22) |
| test-oneway.js | ALL ONE-WAY TESTS PASS (60) |

### 2) 新回调专项验证

`node verify-ccd-callback.js` → **pass=50 fail=0**（`test-ccd-callback.log`；asm.js 与 wasm 各 25 项）。覆盖：

- 新类在 `ammo.js` / `ammo.wasm.js` 均导出，且旧产物 `20261215-1646` 不含该类；GImpact 类仍导出。
- 默认属性：`m_collisionFilterGroup=1`、`m_collisionFilterMask=-1`、`m_closestHitFraction=1`、`hasHit()=false`、`m_allowedPenetration=0`（可读写）。
- 场景（ground flags1 group1 mask-1；动态 box me flags0 group8 mask3；4 个薄 sensor flags5 group16 mask12；另一个场景含 flags4 group2 mask12 的无响应物体）：球代理 r=0.5 从 y=0.9 扫到 y=-0.1：
  - 新回调 mask=3 / mask=19（19 含 sensor 组）均命中 ground：`frac≈0.4`、`flags=1`、normal≈(0,1,0)、point≈(0,0,0)——证明 sensor 与 flags4 在 C++ `needsResponse` 层被跳过（即使碰撞掩码包含它们）。
  - 旧 `ClosestConvexResultCallback`：mask=19 命中最近 sensor（flags=5、frac≈0.045）；mask=3 命中 ground（frac≈0.4）——对照证明过滤差异。
  - 新回调 mask=16（只含 sensor 组）：无命中（sensor 被 `needsResponse` 排除，ground 不满足 group/mask）。
  - 新回调不命中自身（mask=19）；旧回调会命中最近 sensor。
  - 同一代理球 sweep 对 box、compound（两个 box 子形状）、GImpact（三角网格）三种吊物 body 均命中 ground frac=0.4——验证代理球 CCD sweep 可统一用于非凸/复合/凹网格吊物。
  - 内置 CCD 未破坏：box + `setCcdMotionThreshold(0.01)` / `setCcdSweptSphereRadius(0.5)`、初速 -60 m/s 单步后位置 y≈0.5（被夹紧）。

## 产物校验

| 文件 | 字节 | SHA256 |
|---|---|---|
| ammo.js | 3080619 | 9677F25524D6309673E086D8ED9D67D1195D0D2F99BC65E58D8FB918C8434644 |
| ammo.wasm.js | 1216363 | B937DD831B99C092B50FAF5504DE9881116002B7EAC9AEA5CF4C03376CCE42F1 |
| ammo.wasm.wasm | 906882 | 9134D5C94F92D11DB73F0E2078C0890F6B15798ACA573F6350174B23B564D4E1 |

## 类型定义

- 本目录 `types/ammo.d.ts`（271429 字节，SHA256 `2A2DDDE54715DAFC2B258A3211DDBDD4F2C9EC96636E813ED0AFFAC14B6E0347`）：由 `py -3 tools/extract-docs.py` 刷新文档后经 `node P:\ammo.js-kripken\types\gen-ammo-dts.js` 生成，含新类声明与 `@remarks` 行号；另附 `ammo-dna-native.d.ts`、`AmmoDna.ts`、`tsconfig.json`（同 20261215-1646）。同一份 ammo.d.ts 已复制到 `frontView/projects/view-v2/src/assets/ammo-20261218-1711/types/ammo.d.ts`。
- `P:\PhantasyIsland\ThreePhysics\src\ammo-custom-build\ammo.d.ts`（中文手工修订版，保留既有中文注释与手工修正）：已同步增补 `btLiftClosestNotMeConvexResultCallback` 声明（含 `@remarks C++` 指向 `ammo_ccd_callback.h:18` 与 `:67`），274127 字节 / SHA256 `A42B90CDCA26ACF3439321CB128B32DB472C87401075818465933E87C4AD8AA4`；`PhantasyEngine/src/ammo-custom-build/` 目录不存在（类型只由 ThreePhysics 提供）。

## 后续 / 尚未完成

- 已把新产物复制到 `frontView/projects/view-v2/src/assets/ammo-20261218-1711/`（根三个产物 + `types/` 四个文件，旧目录 `ammo-20261215-1646` 未动），并把 `PhantasyEngine/src/AmmoBootstrap.ts` 的 basePath 切到 `assets/ammo-20261218-1711`；`testLiftHook.ts`、`testFlyStableMoves.ts`、`testFlyUnStable.ts` 以及 `docs/lift-hook/06-probes/load-ammo.js`、`08-probes/test-gimpact-integration.ts` 中硬编码的旧资产目录已同步到新目录。
- 尚未重新生成/同步 Electron 打包加密资产（XGF）。
- 尚未在 ThreePhysics 中实现 `sweepConvexSphere` 封装、吊物 CCD 夹紧（`LiftableObject`/`updatePhysics`）与 `liftCcdRadius` / `liftCcdThreshold` 参数的落地（见 08 §4.4、§6）。
- 新类必须在 JS 端把 `m_collisionFilterGroup/Mask` 设置为 CCD 过滤组（推荐 8 / 3，见 09），`m_allowedPenetration` 可按需设为 `world.getDispatchInfo().m_allowedCcdPenetration`（默认 0）。

## 备注

- `btLiftClosestNotMeConvexResultCallback` 的构造参数为 `const btCollisionObject* me`（08 草案为 `btCollisionObject*`），以便与 Web IDL 的 `[Const]` 生成代码一致；行为不变。
- 本次改动仅新增公开类，不改动 Bullet/既有 IDL 接口签名，不影响旧产物与既有测试（已由全量回归验证）。
