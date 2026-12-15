# IDL 已导出接口的 C++ public 成员差异

- IDL 接口数：136
- 能匹配到 C++ 类：118
- 无对应 C++ 类（JS 辅助/回调）：18

## 缺失成员总数 Top 30（按出现次数）

| 函数 | 出现在多少个类 |
| --- | --- |
| `serialize` | 23 |
| `calculateSerializeBufferSize` | 11 |
| `batchedUnitVectorGetSupportingVertexWithoutMargin` | 10 |
| `getName` | 10 |
| `localGetSupportingVertexWithoutMargin` | 10 |
| `getAabb` | 9 |
| `getInfo2` | 8 |
| `processAllTriangles` | 7 |
| `getInfo1` | 6 |
| `rayTest` | 5 |
| `getInfo1NonVirtual` | 5 |
| `getInfo2NonVirtual` | 5 |
| `getRigidBodyA` | 4 |
| `updateRHS` | 4 |
| `predictMotion` | 3 |
| `solveConstraints` | 3 |
| `buildJacobian` | 3 |
| `optimize` | 3 |
| `getPlane` | 3 |
| `project` | 3 |
| `clearManifold` | 3 |
| `deSerialize` | 3 |
| `deSerializeDouble` | 3 |
| `deSerializeFloat` | 3 |
| `serializeFloat` | 3 |
| `localGetSupportingVertex` | 3 |
| `processCollision` | 3 |
| `getBFrame` | 2 |
| `setFrames` | 2 |
| `getUseFrameOffset` | 2 |

## 按接口

### btSoftBody — 67 个（头文件 `bullet\src\BulletSoftBody\btSoftBody.h`）

- `PSolve_Anchors`
- `PSolve_Links`
- `PSolve_RContacts`
- `PSolve_SContacts`
- `VSolve_Links`
- `addAeroForceToFace`
- `addVelocity`
- `appendAngularJoint`
- `appendLinearJoint`
- `appendNote`
- `applyClusters`
- `applyForces`
- `calculateSerializeBufferSize`
- `checkContact`
- `cleanupClusters`
- `clusterAImpulse`
- `clusterCom`
- `clusterCount`
- `clusterDAImpulse`
- `clusterDCImpulse`
- `clusterDImpulse`
- `clusterImpulse`
- `clusterVAImpulse`
- `clusterVImpulse`
- `clusterVelocity`
- `cutLink`
- `dampClusters`
- `defaultCollisionHandler`
- `evaluateCom`
- `getMass`
- `getSolver`
- `getVolume`
- `getWindVelocity`
- `getWorldInfo`
- `indicesToPointers`
- `initDefaults`
- `initializeClusters`
- `initializeFaceTree`
- `integrateMotion`
- `predictMotion`
- `prepareClusters`
- `randomizeConstraints`
- `rayTest`
- `refine`
- `releaseCluster`
- `releaseClusters`
- `resetLinkRestLengths`
- `serialize`
- `setPose`
- `setSoftBodySolver`
- `setSolver`
- `setTotalDensity`
- `setVelocity`
- `setVolumeDensity`
- `setVolumeMass`
- `setWindVelocity`
- `solveClusters`
- `solveCommonConstraints`
- `solveConstraints`
- `staticSolve`
- `updateArea`
- `updateBounds`
- `updateClusters`
- `updateConstants`
- `updateLinkConstants`
- `updateNormals`
- `updatePose`

### btConeTwistConstraint — 17 个（头文件 `bullet\src\BulletDynamics\ConstraintSolver\btConeTwistConstraint.h`）

- `GetPointForAngle`
- `buildJacobian`
- `calcAngleInfo2`
- `calculateSerializeBufferSize`
- `getBFrame`
- `getFrameOffsetA`
- `getInfo1`
- `getInfo1NonVirtual`
- `getInfo2`
- `getInfo2NonVirtual`
- `getRigidBodyA`
- `getSolveTwistLimit`
- `getSwingSpan1`
- `serialize`
- `setFrames`
- `solveConstraintObsolete`
- `updateRHS`

### btGeneric6DofConstraint — 17 个（头文件 `bullet\src\BulletDynamics\ConstraintSolver\btGeneric6DofConstraint.h`）

- `calculateSerializeBufferSize`
- `calculateTransforms`
- `getAngle`
- `getAxis`
- `getCalculatedTransformA`
- `getInfo1`
- `getInfo1NonVirtual`
- `getInfo2`
- `getInfo2NonVirtual`
- `getRelativePivotPosition`
- `getUseFrameOffset`
- `get_limit_motor_info2`
- `serialize`
- `setAxis`
- `setFrames`
- `testAngularLimitMotor`
- `updateRHS`

### btDbvtBroadphase — 16 个（头文件 `bullet\src\BulletCollision\BroadphaseCollision\btDbvtBroadphase.h`）

- `aabbTest`
- `benchmark`
- `calculateOverlappingPairs`
- `collide`
- `createProxy`
- `destroyProxy`
- `getAabb`
- `getBroadphaseAabb`
- `getOverlappingPairCache`
- `optimize`
- `performDeferredRemoval`
- `printStats`
- `rayTest`
- `resetPool`
- `setAabb`
- `setVelocityPrediction`

### btHingeConstraint — 15 个（头文件 `bullet\src\BulletDynamics\ConstraintSolver\btHingeConstraint.h`）

- `buildJacobian`
- `calculateSerializeBufferSize`
- `getAFrame`
- `getBFrame`
- `getInfo1`
- `getInfo1NonVirtual`
- `getInfo2`
- `getInfo2Internal`
- `getInfo2InternalUsingFrameOffset`
- `getInfo2NonVirtual`
- `getRigidBodyA`
- `getSolveLimit`
- `serialize`
- `testLimit`
- `updateRHS`

### btDiscreteDynamicsWorld — 14 个（头文件 `bullet\src\BulletDynamics\Dynamics\btDiscreteDynamicsWorld.h`）

- `addCharacter`
- `applyGravity`
- `debugDrawConstraint`
- `getConstraintSolver`
- `getSimulationIslandManager`
- `getWorldType`
- `removeCharacter`
- `removeVehicle`
- `setConstraintSolver`
- `setLatencyMotionStateInterpolation`
- `setNumTasks`
- `setSynchronizeAllMotionStates`
- `synchronizeMotionStates`
- `synchronizeSingleMotionState`

### btConvexHullShape — 13 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btConvexHullShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `calculateSerializeBufferSize`
- `getEdge`
- `getName`
- `getNumEdges`
- `getNumPlanes`
- `getPlane`
- `getUnscaledPoints`
- `getVertex`
- `isInside`
- `localGetSupportingVertexWithoutMargin`
- `project`
- `serialize`

### btBvhTriangleMeshShape — 12 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btBvhTriangleMeshShape.h`）

- `buildOptimizedBvh`
- `getName`
- `getOptimizedBvh`
- `getOwnsBvh`
- `partialRefitTree`
- `performConvexcast`
- `processAllTriangles`
- `refitTree`
- `serialize`
- `serializeSingleBvh`
- `serializeSingleTriangleInfoMap`
- `usesQuantizedAabbCompression`

### btCollisionDispatcher — 12 个（头文件 `bullet\src\BulletCollision\CollisionDispatch\btCollisionDispatcher.h`）

- `allocateCollisionAlgorithm`
- `clearManifold`
- `dispatchAllCollisionPairs`
- `findAlgorithm`
- `freeCollisionAlgorithm`
- `getCollisionConfiguration`
- `getDispatcherFlags`
- `getNewManifold`
- `needsCollision`
- `needsResponse`
- `releaseManifold`
- `setNearCallback`

### btSliderConstraint — 12 个（头文件 `bullet\src\BulletDynamics\ConstraintSolver\btSliderConstraint.h`）

- `calculateSerializeBufferSize`
- `getAncorInA`
- `getAncorInB`
- `getInfo1`
- `getInfo1NonVirtual`
- `getInfo2`
- `getInfo2NonVirtual`
- `getRigidBodyA`
- `getUseFrameOffset`
- `serialize`
- `testAngLimits`
- `testLinLimits`

### btDispatcher — 11 个（头文件 `bullet\src\BulletCollision\BroadphaseCollision\btDispatcher.h`）

- `allocateCollisionAlgorithm`
- `clearManifold`
- `dispatchAllCollisionPairs`
- `findAlgorithm`
- `freeCollisionAlgorithm`
- `getInternalManifoldPointer`
- `getInternalManifoldPool`
- `getNewManifold`
- `needsCollision`
- `needsResponse`
- `releaseManifold`

### btMatrix3x3 — 11 个（头文件 `bullet\src\LinearMath\btMatrix3x3.h`）

- `absolute`
- `adjoint`
- `deSerialize`
- `deSerializeDouble`
- `deSerializeFloat`
- `getEulerZYX`
- `serializeFloat`
- `setFromOpenGLSubMatrix`
- `tdotx`
- `timesTranspose`
- `transposeTimes`

### btStridingMeshInterface — 11 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btStridingMeshInterface.h`）

- `InternalProcessAllTriangles`
- `calculateAabbBruteForce`
- `getLockedReadOnlyVertexIndexBase`
- `getLockedVertexIndexBase`
- `getNumSubParts`
- `hasPremadeAabb`
- `preallocateIndices`
- `preallocateVertices`
- `serialize`
- `unLockReadOnlyVertexBase`
- `unLockVertexBase`

### btVector3 — 11 个（头文件 `bullet\src\LinearMath\btVector3.h`）

- `angle`
- `deSerialize`
- `deSerializeDouble`
- `deSerializeFloat`
- `dot3`
- `maxDot`
- `minDot`
- `safeNormalize`
- `serializeDouble`
- `serializeFloat`
- `setW`

### btConvexShape — 10 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btConvexShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `getAabb`
- `getAabbNonVirtual`
- `getAabbSlow`
- `getMarginNonVirtual`
- `getNumPreferredPenetrationDirections`
- `getPreferredPenetrationDirection`
- `localGetSupportVertexNonVirtual`
- `localGetSupportingVertex`
- `project`

### btConvexTriangleMeshShape — 10 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btConvexTriangleMeshShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `calculatePrincipalAxisTransform`
- `getEdge`
- `getName`
- `getNumEdges`
- `getNumPlanes`
- `getPlane`
- `getVertex`
- `isInside`
- `localGetSupportingVertexWithoutMargin`

### btDynamicsWorld — 10 个（头文件 `bullet\src\BulletDynamics\Dynamics\btDynamicsWorld.h`）

- `addConstraint`
- `addRigidBody`
- `clearForces`
- `getConstraintSolver`
- `getGravity`
- `getNumConstraints`
- `removeRigidBody`
- `setConstraintSolver`
- `setGravity`
- `synchronizeMotionStates`

### btBroadphaseInterface — 9 个（头文件 `bullet\src\BulletCollision\BroadphaseCollision\btBroadphaseInterface.h`）

- `aabbTest`
- `calculateOverlappingPairs`
- `destroyProxy`
- `getAabb`
- `getBroadphaseAabb`
- `printStats`
- `rayTest`
- `resetPool`
- `setAabb`

### btOverlappingPairCache — 9 个（头文件 `bullet\src\BulletCollision\BroadphaseCollision\btOverlappingPairCache.h`）

- `cleanOverlappingPair`
- `cleanProxyFromPairs`
- `findPair`
- `getOverlappingPairArray`
- `getOverlappingPairArrayPtr`
- `hasDeferredRemoval`
- `processAllOverlappingPairs`
- `setOverlapFilterCallback`
- `sortOverlappingPairs`

### btDefaultSoftBodySolver — 8 个（头文件 `bullet\src\BulletSoftBody\btDefaultSoftBodySolver.h`）

- `copyBackToSoftBodies`
- `copySoftBodyToVertexBuffer`
- `getSolverType`
- `optimize`
- `predictMotion`
- `processCollision`
- `solveConstraints`
- `updateSoftBodies`

### btPoint2PointConstraint — 8 个（头文件 `bullet\src\BulletDynamics\ConstraintSolver\btPoint2PointConstraint.h`）

- `buildJacobian`
- `calculateSerializeBufferSize`
- `getInfo1`
- `getInfo1NonVirtual`
- `getInfo2`
- `getInfo2NonVirtual`
- `serialize`
- `updateRHS`

### btSoftBodyHelpers — 8 个（头文件 `bullet\src\BulletSoftBody\btSoftBodyHelpers.h`）

- `CalculateUV`
- `CreateFromTetGenData`
- `Draw`
- `DrawClusterTree`
- `DrawFaceTree`
- `DrawFrame`
- `DrawInfos`
- `DrawNodeTree`

### btSoftBodySolver — 8 个（头文件 `bullet\src\BulletSoftBody\btSoftBodySolvers.h`）

- `checkInitialized`
- `copyBackToSoftBodies`
- `optimize`
- `predictMotion`
- `processCollision`
- `setNumberOfPositionIterations`
- `solveConstraints`
- `updateSoftBodies`

### btTypedConstraint — 8 个（头文件 `bullet\src\BulletDynamics\ConstraintSolver\btTypedConstraint.h`）

- `calculateSerializeBufferSize`
- `getFixedBody`
- `getInfo2`
- `getOverrideNumSolverIterations`
- `getRigidBodyA`
- `internalSetAppliedImpulse`
- `serialize`
- `setupSolverConstraint`

### btCollisionShape — 7 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btCollisionShape.h`）

- `calculateTemporalAabb`
- `getBoundingSphere`
- `getContactBreakingThreshold`
- `getName`
- `isPolyhedral`
- `serialize`
- `serializeSingleShape`

### btConeShape — 7 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btConeShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `calculateSerializeBufferSize`
- `getConeUpIndex`
- `getRadius`
- `localGetSupportingVertex`
- `localGetSupportingVertexWithoutMargin`
- `serialize`

### btRigidBody — 7 个（头文件 `bullet\src\BulletDynamics\Dynamics\btRigidBody.h`）

- `calculateSerializeBufferSize`
- `computeImpulseDenominator`
- `getConstraintRef`
- `proceedToTransform`
- `saveKinematicState`
- `serialize`
- `serializeSingleObject`

### btCollisionWorld — 5 个（头文件 `bullet\src\BulletCollision\CollisionDispatch\btCollisionWorld.h`）

- `objectQuerySingle`
- `objectQuerySingleInternal`
- `performDiscreteCollisionDetection`
- `rayTestSingle`
- `rayTestSingleInternal`

### btCompoundShape — 5 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btCompoundShape.h`）

- `calculatePrincipalAxisTransform`
- `getChildList`
- `getUpdateRevision`
- `recalculateLocalAabb`
- `serialize`

### btCylinderShape — 5 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btCylinderShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `getAabb`
- `getHalfExtentsWithMargin`
- `localGetSupportingVertexWithoutMargin`
- `serialize`

### btSequentialImpulseConstraintSolver — 5 个（头文件 `bullet\src\BulletDynamics\ConstraintSolver\btSequentialImpulseConstraintSolver.h`）

- `btRand2`
- `btRandInt2`
- `reset`
- `setRandSeed`
- `solveGroup`

### btTransform — 5 个（头文件 `bullet\src\LinearMath\btTransform.h`）

- `deSerialize`
- `deSerializeDouble`
- `deSerializeFloat`
- `getIdentity`
- `serializeFloat`

### btTriangleMeshShape — 5 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btTriangleMeshShape.h`）

- `getAabb`
- `getMeshInterface`
- `localGetSupportingVertex`
- `localGetSupportingVertexWithoutMargin`
- `processAllTriangles`

### btCollisionObject — 4 个（头文件 `bullet\src\BulletCollision\CollisionDispatch\btCollisionObject.h`）

- `mergesSimulationIslands`
- `serialize`
- `serializeSingleObject`
- `setDeactivationTime`

### btGeneric6DofSpringConstraint — 4 个（头文件 `bullet\src\BulletDynamics\ConstraintSolver\btGeneric6DofSpringConstraint.h`）

- `calculateSerializeBufferSize`
- `getInfo2`
- `serialize`
- `setAxis`

### btGhostObject — 4 个（头文件 `bullet\src\BulletCollision\CollisionDispatch\btGhostObject.h`）

- `addOverlappingObjectInternal`
- `convexSweepTest`
- `rayTest`
- `removeOverlappingObjectInternal`

### btMultiSphereShape — 4 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btMultiSphereShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `getSphereCount`
- `localGetSupportingVertexWithoutMargin`
- `serialize`

### btPersistentManifold — 4 个（头文件 `bullet\src\BulletCollision\NarrowPhaseCollision\btPersistentManifold.h`）

- `addManifoldPoint`
- `clearManifold`
- `getContactProcessingThreshold`
- `removeContactPoint`

### btSphereShape — 4 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btSphereShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `getAabb`
- `getRadius`
- `localGetSupportingVertexWithoutMargin`

### btStaticPlaneShape — 4 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btStaticPlaneShape.h`）

- `getAabb`
- `getPlaneNormal`
- `processAllTriangles`
- `serialize`

### btTriangleMesh — 4 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btTriangleMesh.h`）

- `getNumTriangles`
- `getUse32bitIndices`
- `preallocateIndices`
- `preallocateVertices`

### btCapsuleShape — 3 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btCapsuleShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `localGetSupportingVertexWithoutMargin`
- `serialize`

### btCollisionAlgorithm — 3 个（头文件 `bullet\src\BulletCollision\BroadphaseCollision\btCollisionAlgorithm.h`）

- `calculateTimeOfImpact`
- `getAllContactManifolds`
- `processCollision`

### btConvexPolyhedron — 3 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btConvexPolyhedron.h`）

- `initialize`
- `project`
- `testContainment`

### btCylinderShapeX — 3 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btCylinderShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `getName`
- `localGetSupportingVertexWithoutMargin`

### btCylinderShapeZ — 3 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btCylinderShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `getName`
- `localGetSupportingVertexWithoutMargin`

### btDefaultCollisionConfiguration — 3 个（头文件 `bullet\src\BulletCollision\CollisionDispatch\btDefaultCollisionConfiguration.h`）

- `getPersistentManifoldPool`
- `setConvexConvexMultipointIterations`
- `setPlaneConvexMultipointIterations`

### btGImpactMeshShape — 3 个（头文件 `bullet\src\BulletCollision\Gimpact\btGImpactShape.h`）

- `processAllTriangles`
- `processAllTrianglesRay`
- `serialize`

### btGImpactShapeInterface — 3 个（头文件 `bullet\src\BulletCollision\Gimpact\btGImpactShape.h`）

- `getBoxSet`
- `lockChildShapes`
- `rayTest`

### btHeightfieldTerrainShape — 3 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btHeightfieldTerrainShape.h`）

- `getName`
- `processAllTriangles`
- `setUseDiamondSubdivision`

### btPairCachingGhostObject — 3 个（头文件 `bullet\src\BulletCollision\CollisionDispatch\btGhostObject.h`）

- `addOverlappingObjectInternal`
- `getOverlappingPairCache`
- `removeOverlappingObjectInternal`

### btScaledBvhTriangleMeshShape — 3 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btScaledBvhTriangleMeshShape.h`）

- `getAabb`
- `processAllTriangles`
- `serialize`

### btSoftRigidDynamicsWorld — 3 个（头文件 `bullet\src\BulletSoftBody\btSoftRigidDynamicsWorld.h`）

- `getDrawFlags`
- `rayTestSingle`
- `serialize`

### btBoxShape — 2 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btBoxShape.h`）

- `getHalfExtentsWithMargin`
- `getPlane`

### btCollisionConfiguration — 2 个（头文件 `bullet\src\BulletCollision\CollisionDispatch\btCollisionConfiguration.h`）

- `getCollisionAlgorithmCreateFunc`
- `getCollisionAlgorithmPool`

### btConstraintSolver — 2 个（头文件 `bullet\src\BulletDynamics\ConstraintSolver\btConstraintSolver.h`）

- `allSolved`
- `getSolverType`

### btEmptyShape — 2 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btEmptyShape.h`）

- `getAabb`
- `getName`

### btFixedConstraint — 2 个（头文件 `bullet\src\BulletDynamics\ConstraintSolver\btFixedConstraint.h`）

- `getInfo1`
- `getInfo2`

### btGImpactMeshShapePart — 2 个（头文件 `bullet\src\BulletCollision\Gimpact\btGImpactShape.h`）

- `TrimeshPrimitiveManager`
- `processAllTrianglesRay`

### btOverlappingPairCallback — 2 个（头文件 `bullet\src\BulletCollision\BroadphaseCollision\btOverlappingPairCallback.h`）

- `removeOverlappingPair`
- `removeOverlappingPairsContainingProxy`

### btPrimitiveTriangle — 2 个（头文件 `bullet\src\BulletCollision\Gimpact\btTriangleShapeEx.h`）

- `find_triangle_collision_clip_method`
- `get_edge_plane`

### btShapeHull — 2 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btShapeHull.h`）

- `numIndices`
- `numTriangles`

### ClosestConvexResultCallback — 1 个（头文件 `bullet\src\BulletCollision\CollisionDispatch\btCollisionWorld.h`）

- `addSingleResult`

### btActionInterface — 1 个（头文件 `bullet\src\BulletDynamics\Dynamics\btActionInterface.h`）

- `debugDraw`

### btBroadphaseProxy — 1 个（头文件 `bullet\src\BulletCollision\BroadphaseCollision\btBroadphaseProxy.h`）

- `getUid`

### btCapsuleShapeX — 1 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btCapsuleShape.h`）

- `getName`

### btCapsuleShapeZ — 1 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btCapsuleShape.h`）

- `getName`

### btConcaveShape — 1 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btConcaveShape.h`）

- `processAllTriangles`

### btConeShapeX — 1 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btConeShape.h`）

- `getAnisotropicRollingFrictionDirection`

### btConeShapeZ — 1 个（头文件 `bullet\src\BulletCollision\CollisionShapes\btConeShape.h`）

- `getAnisotropicRollingFrictionDirection`

### btGImpactCompoundShape — 1 个（头文件 `bullet\src\BulletCollision\Gimpact\btGImpactShape.h`）

- `CompoundPrimitiveManager`

### btIDebugDraw — 1 个（头文件 `bullet\src\LinearMath\btIDebugDraw.h`）

- `drawAabb`

### btKinematicCharacterController — 1 个（头文件 `bullet\src\BulletDynamics\Character\btKinematicCharacterController.h`）

- `reset`

### btRaycastVehicle — 1 个（头文件 `bullet\src\BulletDynamics\Vehicle\btRaycastVehicle.h`）

- `btVehicleTuning`

### btSoftBodyRigidBodyCollisionConfiguration — 1 个（头文件 `bullet\src\BulletSoftBody\btSoftBodyRigidBodyCollisionConfiguration.h`）

- `getCollisionAlgorithmCreateFunc`
