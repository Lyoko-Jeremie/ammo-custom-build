# ammo.js 自定义构建（A+B+C）

本目录保存基于 [kripken/ammo.js](https://github.com/kripken/ammo.js)（本地克隆 `p:\ammo.js-kripken`，commit `c8779e6`）重新编译的 ammo.js 产物与验证脚本。

## 目录

```
20261204-1813/
  ammo.js            # asm.js 单文件（SINGLE_FILE=1, WASM=0）
  ammo.wasm.js       # wasm 加载器
  ammo.wasm.wasm     # wasm 二进制
  test-ammo.js       # A/B 阶段接口断言（asm.js + wasm）
  test-callbacks.js  # C 阶段回调断言（ray/convex/contact/tick）
  info.json          # 产物尺寸、SHA256、环境、补丁列表
  build/             # CMake/Ninja 构建目录（可删除，体积大）
patches/
  0001-rigidbody-inv-mass.patch   # A 阶段最小补丁（历史参考）
  0002-a-b-c-complete.patch       # 完整补丁（相对原始 HEAD，含 A+B+C）
  ammo.idl.orig                   # 修改前 IDL 备份
logs/                             # 构建日志（可选）
```

## 构建环境

| 组件 | 版本/路径 |
| --- | --- |
| emsdk | 3.1.35（`e:\Code\emsdk`，`emcc 3.1.35 a90c5abb...`） |
| CMake | 4.3.1-msvc1（VS 18 自带 `...\Common7\IDE\CommonExtensions\Microsoft\CMake\CMake\bin\cmake.exe`） |
| Ninja | 1.13.2（同上 `...\CMake\Ninja\ninja.exe`） |
| Python | `e:\Code\emsdk\python\3.9.2-nuget_64bit\python.exe` |
| CLOSURE | 0（未下载 closure-compiler.jar） |

## 重现构建

```powershell
# 1) 应用补丁（或直接用 p:\ammo.js-kripken 当前工作区）
git -C p:\ammo.js-kripken checkout -- ammo.idl CMakeLists.txt
git -C p:\ammo.js-kripken apply p:\ammo-custom-build\patches\0002-a-b-c-complete.patch

# 2) 配置（注意 -DCMAKE_POLICY_VERSION_MINIMUM=3.5 必须整体加引号）
. 'e:\Code\emsdk\emsdk_env.ps1'
cmake -S p:\ammo.js-kripken -B p:\ammo-custom-build\20261204-1813\build -G Ninja `
  -DCLOSURE=0 -DCMAKE_BUILD_TYPE=Release "-DCMAKE_POLICY_VERSION_MINIMUM=3.5" `
  -DPython3_EXECUTABLE=e:\Code\emsdk\python\3.9.2-nuget_64bit\python.exe `
  -DBUILD_BULLET2_DEMOS=OFF -DBUILD_OPENGL3_DEMOS=OFF -DBUILD_UNIT_TESTS=OFF `
  -DBUILD_CPU_DEMOS=OFF -DBUILD_EXTRAS=OFF -DUSE_GRAPHICAL_BENCHMARK=OFF -DUSE_GLUT=OFF

# 3) 构建（修改 IDL 后必须删除旧产物强制重链）
Set-Location p:\ammo-custom-build\20261204-1813\build
Remove-Item ammo.js,ammo.wasm.js,ammo.wasm.wasm -Force -ErrorAction SilentlyContinue
cmake --build .

# 4) 复制产物到 20261204-1813\ 并测试
```

## 扩展内容（A+B+C）

### A：`btRigidBody` 惯量读取
```webidl
[Const] float getInvMass();
[Const, Ref] btVector3 getInvInertiaDiagLocal();
[Const, Ref] btMatrix3x3 getInvInertiaTensorWorld();
```
`MecanumLadrcRaycastVehicle.refreshBodyInertia()` 原本因缺少这两个方法恒走 fallback，现在可直接读取 Bullet 刚体质量/惯量。

### B：数学类、刚体、形状/世界/约束
- `btVector3`：length2/distance/distance2/normalized/absolute/cross/lerp/setMin/setMax/isZero/fuzzyZero/triple/closestAxis
- `btQuaternion`：slerp
- `btMatrix3x3`：getColumn/setRotation/determinant/transpose/inverse
- `btTransform`：getOpenGLMatrix/setBasis/mult/inverseTimes
- `btRigidBody`：getCenterOfMassPosition/getOrientation/getTotalForce/getTotalTorque/setInvInertiaDiagLocal/getVelocityInLocalPoint/translate/getNumConstraintRefs/addConstraintRef/removeConstraintRef/computeGyroscopicForce/isInWorld/getLinearSleepingThreshold/getAngularSleepingThreshold
- `btCollisionShape`：getAngularMotionDisc/isConvex/isConcave/isCompound/isInfinite/getShapeType
- `btCollisionWorld`：getNumCollisionObjects/getCollisionObjectArray/updateAabbs/computeOverlappingPairs/setBroadphase
- `btTypedConstraint`：getConstraintType/getAppliedImpulse/getUserConstraintType/set/getUserConstraintId/set/isEnabled/setEnabled
- 新增 `btCollisionObjectArray`（size/at）

### C：回调工具
- 新增 `btCollisionWorld::LocalRayResult`（m_collisionObject/m_hitNormalLocal/m_hitFraction）
- 新增 `[JSImplementation="RayResultCallback"] ConcreteRayResultCallback`，可自定义 rayTest 回调
- `ConcreteContactResultCallback`（已有）验证 contactTest
- `setInternalTickCallback` 验证，并在 `CMakeLists.txt` 的 `EXTRA_EXPORTED_RUNTIME_METHODS` 增加 `removeFunction`，用于释放 tick 回调函数指针

## 测试

```powershell
Set-Location p:\ammo-custom-build\20261204-1813
node test-ammo.js        # A/B：invMass、invInertiaDiag、数学类、世界、约束 -> ALL PASS
node test-callbacks.js   # C：ray/convex/contact/tick + 自定义 RayResultCallback -> ALL CALLBACKS PASS
```

## 已知限制

- `btCollisionShape.getAabb` 未导出：webidl_binder 对第三个 `[Ref]` 参数不生成 `.ptr` 转换（binder bug），会导致输出全 0。
- `btTypedConstraint.getRigidBodyA/B` 未导出：返回 `btRigidBody&` 与 `[Const]` 生成的 `const btRigidBody*` 签名冲突。
- `btBoxShape.getShapeType()` 实测返回 0（基类 `m_shapeType` 读取问题），不要用它判断形状类型。
- 未包含 HACD/VHACD 绑定；项目的 VHACD 使用独立的 `PhantasyEngine/src/worker/vhacd-wasm/index.js`。
- CLOSURE=0，未做闭包压缩；产物比官方 CLOSURE 版大约 2 倍。

## 集成到项目（待确认）

```powershell
# 1) 复制三件套
Copy-Item p:\ammo-custom-build\20261204-1813\ammo.js,ammo.wasm.js,ammo.wasm.wasm `
  P:\PhantasyIsland\frontView\projects\view-v2\src\assets\ammo-20261204\ -Force

# 2) 修改 PhantasyEngine/src/AmmoBootstrap.ts 的 PhysicsLoader 路径
#    PhysicsLoader('assets/ammo-20261204', callback)
```
