# IDL 已导出接口的 C++ public 成员差异（libclang AST）

- IDL 接口数：136
- 能匹配到 C++ 类：115
- 无对应 C++ 类：21
- AST 解析失败：0

## 缺失成员 Top 30

| 函数 | 类数 |
| --- | --- |
| `serialize` | 27 |
| `getName` | 22 |
| `calculateSerializeBufferSize` | 20 |
| `localGetSupportingVertexWithoutMargin` | 12 |
| `batchedUnitVectorGetSupportingVertexWithoutMargin` | 11 |
| `processAllTriangles` | 10 |
| `getInfo2` | 8 |
| `localGetSupportingVertex` | 8 |
| `getInfo1` | 7 |
| `rayTest` | 6 |
| `getAnisotropicRollingFrictionDirection` | 6 |
| `getInfo1NonVirtual` | 5 |
| `getInfo2NonVirtual` | 5 |
| `buildJacobian` | 5 |
| `getRadius` | 5 |
| `getFrameOffsetB` | 4 |
| `getRigidBodyA` | 4 |
| `getRigidBodyB` | 4 |
| `setFrames` | 4 |
| `updateRHS` | 4 |
| `processCollision` | 4 |
| `getSolverType` | 4 |
| `needsCollision` | 4 |
| `getFrameOffsetA` | 3 |
| `getUseFrameOffset` | 3 |
| `setUseFrameOffset` | 3 |
| `getAabb` | 3 |
| `predictMotion` | 3 |
| `solveConstraints` | 3 |
| `setAxis` | 3 |

## 按接口

### btSliderConstraint — 74 个（`bullet\src\BulletDynamics\ConstraintSolver\btSliderConstraint.h`）

- `calculateSerializeBufferSize`
- `calculateTransforms`
- `getAncorInA`
- `getAncorInB`
- `getAngDepth`
- `getCalculatedTransformA`
- `getCalculatedTransformB`
- `getDampingDirAng`
- `getDampingDirLin`
- `getDampingLimAng`
- `getDampingLimLin`
- `getDampingOrthoAng`
- `getDampingOrthoLin`
- `getFrameOffsetA`
- `getFrameOffsetB`
- `getInfo1`
- `getInfo1NonVirtual`
- `getInfo2`
- `getInfo2NonVirtual`
- `getLinDepth`
- `getLowerAngLimit`
- `getLowerLinLimit`
- `getMaxAngMotorForce`
- `getMaxLinMotorForce`
- `getPoweredAngMotor`
- `getPoweredLinMotor`
- `getRestitutionDirAng`
- `getRestitutionDirLin`
- `getRestitutionLimAng`
- `getRestitutionLimLin`
- `getRestitutionOrthoAng`
- `getRestitutionOrthoLin`
- `getRigidBodyA`
- `getRigidBodyB`
- `getSoftnessDirAng`
- `getSoftnessDirLin`
- `getSoftnessLimAng`
- `getSoftnessLimLin`
- `getSoftnessOrthoAng`
- `getSoftnessOrthoLin`
- `getSolveAngLimit`
- `getSolveLinLimit`
- `getTargetAngMotorVelocity`
- `getTargetLinMotorVelocity`
- `getUpperAngLimit`
- `getUpperLinLimit`
- `getUseFrameOffset`
- `getUseLinearReferenceFrameA`
- `serialize`
- `setDampingDirAng`
- `setDampingDirLin`
- `setDampingLimAng`
- `setDampingLimLin`
- `setDampingOrthoAng`
- `setDampingOrthoLin`
- `setFrames`
- `setMaxAngMotorForce`
- `setPoweredAngMotor`
- `setRestitutionDirAng`
- `setRestitutionDirLin`
- `setRestitutionLimAng`
- `setRestitutionLimLin`
- `setRestitutionOrthoAng`
- `setRestitutionOrthoLin`
- `setSoftnessDirAng`
- `setSoftnessDirLin`
- `setSoftnessLimAng`
- `setSoftnessLimLin`
- `setSoftnessOrthoAng`
- `setSoftnessOrthoLin`
- `setTargetAngMotorVelocity`
- `setUseFrameOffset`
- `testAngLimits`
- `testLinLimits`

### btSoftBody — 70 个（`bullet\src\BulletSoftBody\btSoftBody.h`）

- `PSolve_Anchors`（static）
- `PSolve_Links`（static）
- `PSolve_RContacts`（static）
- `PSolve_SContacts`（static）
- `VSolve_Links`（static）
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
- `clusterAImpulse`（static）
- `clusterCom`（static）
- `clusterCount`
- `clusterDAImpulse`（static）
- `clusterDCImpulse`（static）
- `clusterDImpulse`（static）
- `clusterImpulse`（static）
- `clusterVAImpulse`（static）
- `clusterVImpulse`（static）
- `clusterVelocity`（static）
- `cutLink`
- `dampClusters`
- `defaultCollisionHandler`
- `evaluateCom`
- `getAabb`
- `getMass`
- `getSoftBodySolver`
- `getSolver`（static）
- `getVolume`
- `getWindVelocity`
- `getWorldInfo`
- `indicesToPointers`
- `initDefaults`
- `initializeClusters`
- `initializeFaceTree`
- `integrateMotion`
- `pointersToIndices`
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
- `solveClusters`（static）
- `solveCommonConstraints`（static）
- `solveConstraints`
- `staticSolve`
- `updateArea`
- `updateBounds`
- `updateClusters`
- `updateConstants`
- `updateLinkConstants`
- `updateNormals`
- `updatePose`

### btGeneric6DofConstraint — 30 个（`bullet\src\BulletDynamics\ConstraintSolver\btGeneric6DofConstraint.h`）

- `buildJacobian`
- `calcAnchorPos`
- `calculateSerializeBufferSize`
- `calculateTransforms`
- `getAngle`
- `getAngularLowerLimit`
- `getAngularUpperLimit`
- `getAxis`
- `getCalculatedTransformA`
- `getCalculatedTransformB`
- `getFrameOffsetB`
- `getInfo1`
- `getInfo1NonVirtual`
- `getInfo2`
- `getInfo2NonVirtual`
- `getLinearLowerLimit`
- `getLinearUpperLimit`
- `getRelativePivotPosition`
- `getRotationalLimitMotor`
- `getTranslationalLimitMotor`
- `getUseFrameOffset`
- `get_limit_motor_info2`
- `isLimited`
- `serialize`
- `setAxis`
- `setFrames`
- `setLimit`
- `setUseFrameOffset`
- `testAngularLimitMotor`
- `updateRHS`

### btConeTwistConstraint — 29 个（`bullet\src\BulletDynamics\ConstraintSolver\btConeTwistConstraint.h`）

- `GetPointForAngle`
- `buildJacobian`
- `calcAngleInfo`
- `calcAngleInfo2`
- `calculateSerializeBufferSize`
- `getAFrame`
- `getBFrame`
- `getFixThresh`
- `getFrameOffsetA`
- `getFrameOffsetB`
- `getInfo1`
- `getInfo1NonVirtual`
- `getInfo2`
- `getInfo2NonVirtual`
- `getRigidBodyA`
- `getRigidBodyB`
- `getSolveSwingLimit`
- `getSolveTwistLimit`
- `getSwingSpan1`
- `getSwingSpan2`
- `getTwistAngle`
- `getTwistLimitSign`
- `getTwistSpan`
- `isPastSwingLimit`
- `serialize`
- `setFixThresh`
- `setFrames`
- `solveConstraintObsolete`
- `updateRHS`

### btHingeConstraint — 29 个（`bullet\src\BulletDynamics\ConstraintSolver\btHingeConstraint.h`）

- `buildJacobian`
- `calculateSerializeBufferSize`
- `getAFrame`
- `getAngularOnly`
- `getBFrame`
- `getEnableAngularMotor`
- `getFrameOffsetA`
- `getFrameOffsetB`
- `getInfo1`
- `getInfo1NonVirtual`
- `getInfo2`
- `getInfo2Internal`
- `getInfo2InternalUsingFrameOffset`
- `getInfo2NonVirtual`
- `getLimitSign`
- `getLowerLimit`
- `getMaxMotorImpulse`
- `getMotorTargetVelosity`
- `getRigidBodyA`
- `getRigidBodyB`
- `getSolveLimit`
- `getUpperLimit`
- `getUseFrameOffset`
- `serialize`
- `setAxis`
- `setFrames`
- `setUseFrameOffset`
- `testLimit`
- `updateRHS`

### btVector3 — 25 个（`bullet\src\LinearMath\btVector3.h`）

- `angle`
- `deSerialize`
- `deSerializeDouble`
- `deSerializeFloat`
- `dot3`
- `furthestAxis`
- `get128`
- `getSkewSymmetricMatrix`
- `getX`
- `getY`
- `getZ`
- `maxAxis`
- `maxDot`
- `minAxis`
- `minDot`
- `norm`
- `safeNormalize`
- `serialize`
- `serializeDouble`
- `serializeFloat`
- `set128`
- `setInterpolate3`
- `setW`
- `setZero`
- `w`

### btDiscreteDynamicsWorld — 23 个（`bullet\src\BulletDynamics\Dynamics\btDiscreteDynamicsWorld.h`）

- `addCharacter`
- `addVehicle`
- `applyGravity`
- `clearForces`
- `debugDrawConstraint`
- `getApplySpeculativeContactRestitution`
- `getCollisionWorld`
- `getConstraintSolver`
- `getLatencyMotionStateInterpolation`
- `getSimulationIslandManager`
- `getSynchronizeAllMotionStates`
- `getWorldType`
- `removeCharacter`
- `removeVehicle`
- `serialize`
- `setApplySpeculativeContactRestitution`
- `setConstraintSolver`
- `setLatencyMotionStateInterpolation`
- `setNumTasks`
- `setSynchronizeAllMotionStates`
- `synchronizeMotionStates`
- `synchronizeSingleMotionState`
- `updateVehicles`

### btMatrix3x3 — 23 个（`bullet\src\LinearMath\btMatrix3x3.h`）

- `absolute`
- `adjoint`
- `cofac`
- `deSerialize`
- `deSerializeDouble`
- `deSerializeFloat`
- `diagonalize`
- `getEulerYPR`
- `getEulerZYX`
- `getIdentity`（static）
- `getOpenGLSubMatrix`
- `scaled`
- `serialize`
- `serializeFloat`
- `setEulerYPR`
- `setFromOpenGLSubMatrix`
- `setIdentity`
- `setValue`
- `tdotx`
- `tdoty`
- `tdotz`
- `timesTranspose`
- `transposeTimes`

### btTypedConstraint — 21 个（`bullet\src\BulletDynamics\ConstraintSolver\btTypedConstraint.h`）

- `buildJacobian`
- `calculateSerializeBufferSize`
- `getDbgDrawSize`
- `getFixedBody`（static）
- `getInfo1`
- `getInfo2`
- `getJointFeedback`
- `getOverrideNumSolverIterations`
- `getRigidBodyA`
- `getRigidBodyB`
- `getUid`
- `getUserConstraintPtr`
- `internalSetAppliedImpulse`
- `needsFeedback`
- `serialize`
- `setDbgDrawSize`
- `setJointFeedback`
- `setOverrideNumSolverIterations`
- `setUserConstraintPtr`
- `setupSolverConstraint`
- `solveConstraintObsolete`

### btDbvtBroadphase — 18 个（`bullet\src\BulletCollision\BroadphaseCollision\btDbvtBroadphase.h`）

- `aabbTest`
- `benchmark`（static）
- `calculateOverlappingPairs`
- `collide`
- `createProxy`
- `destroyProxy`
- `getAabb`
- `getBroadphaseAabb`
- `getOverlappingPairCache`
- `getVelocityPrediction`
- `optimize`
- `performDeferredRemoval`
- `printStats`
- `rayTest`
- `resetPool`
- `setAabb`
- `setAabbForceUpdate`
- `setVelocityPrediction`

### btAABB — 17 个（`bullet\src\BulletCollision\Gimpact\btBoxCollision.h`）

- `appy_transform`
- `appy_transform_trans_cache`
- `calc_from_triangle`
- `calc_from_triangle_margin`
- `collide_plane`
- `collide_ray`
- `collide_triangle_exact`
- `find_intersection`
- `get_center_extend`
- `has_collision`
- `merge`
- `merge_point`
- `overlapping_trans_cache`
- `overlapping_trans_conservative`
- `overlapping_trans_conservative2`
- `plane_classify`
- `projection_interval`

### btBvhTriangleMeshShape — 17 个（`bullet\src\BulletCollision\CollisionShapes\btBvhTriangleMeshShape.h`）

- `buildOptimizedBvh`
- `calculateSerializeBufferSize`
- `getName`
- `getOptimizedBvh`
- `getOwnsBvh`
- `getTriangleInfoMap`
- `partialRefitTree`
- `performConvexcast`
- `performRaycast`
- `processAllTriangles`
- `refitTree`
- `serialize`
- `serializeSingleBvh`
- `serializeSingleTriangleInfoMap`
- `setOptimizedBvh`
- `setTriangleInfoMap`
- `usesQuantizedAabbCompression`

### btConvexHullShape — 17 个（`bullet\src\BulletCollision\CollisionShapes\btConvexHullShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `calculateSerializeBufferSize`
- `getEdge`
- `getName`
- `getNumEdges`
- `getNumPlanes`
- `getNumPoints`
- `getPlane`
- `getPoints`
- `getScaledPoint`
- `getUnscaledPoints`
- `getVertex`
- `isInside`
- `localGetSupportingVertex`
- `localGetSupportingVertexWithoutMargin`
- `project`
- `serialize`

### btBoxShape — 16 个（`bullet\src\BulletCollision\CollisionShapes\btBoxShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `getEdge`
- `getHalfExtentsWithMargin`
- `getHalfExtentsWithoutMargin`
- `getName`
- `getNumEdges`
- `getNumPlanes`
- `getNumPreferredPenetrationDirections`
- `getNumVertices`
- `getPlane`
- `getPlaneEquation`
- `getPreferredPenetrationDirection`
- `getVertex`
- `isInside`
- `localGetSupportingVertex`
- `localGetSupportingVertexWithoutMargin`

### btGImpactCollisionAlgorithm — 16 个（`bullet\src\BulletCollision\Gimpact\btGImpactCollisionAlgorithm.h`）

- `calculateTimeOfImpact`
- `getAllContactManifolds`
- `getFace0`
- `getFace1`
- `getPart0`
- `getPart1`
- `gimpact_vs_compoundshape`
- `gimpact_vs_concave`
- `gimpact_vs_gimpact`
- `gimpact_vs_shape`
- `internalGetResultOut`
- `processCollision`
- `setFace0`
- `setFace1`
- `setPart0`
- `setPart1`

### btRigidBody — 15 个（`bullet\src\BulletDynamics\Dynamics\btRigidBody.h`）

- `applyDamping`
- `calculateSerializeBufferSize`
- `checkCollideWithOverride`
- `computeAngularImpulseDenominator`
- `computeImpulseDenominator`
- `getConstraintRef`
- `integrateVelocities`
- `predictIntegratedTransform`
- `proceedToTransform`
- `saveKinematicState`
- `serialize`
- `serializeSingleObject`
- `setNewBroadphaseProxy`
- `updateDeactivation`
- `wantsSleeping`

### btStridingMeshInterface — 15 个（`bullet\src\BulletCollision\CollisionShapes\btStridingMeshInterface.h`）

- `InternalProcessAllTriangles`
- `calculateAabbBruteForce`
- `calculateSerializeBufferSize`
- `getLockedReadOnlyVertexIndexBase`
- `getLockedVertexIndexBase`
- `getNumSubParts`
- `getPremadeAabb`
- `getScaling`
- `hasPremadeAabb`
- `preallocateIndices`
- `preallocateVertices`
- `serialize`
- `setPremadeAabb`
- `unLockReadOnlyVertexBase`
- `unLockVertexBase`

### btPersistentManifold — 14 个（`bullet\src\BulletCollision\NarrowPhaseCollision\btPersistentManifold.h`）

- `addManifoldPoint`
- `clearManifold`
- `clearUserCache`
- `getCacheEntry`
- `getContactBreakingThreshold`
- `getContactProcessingThreshold`
- `refreshContactPoints`
- `removeContactPoint`
- `replaceContactPoint`
- `setBodies`
- `setContactBreakingThreshold`
- `setContactProcessingThreshold`
- `setNumContacts`
- `validContactDistance`

### btConvexTriangleMeshShape — 13 个（`bullet\src\BulletCollision\CollisionShapes\btConvexTriangleMeshShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `calculatePrincipalAxisTransform`
- `getEdge`
- `getMeshInterface`
- `getName`
- `getNumEdges`
- `getNumPlanes`
- `getNumVertices`
- `getPlane`
- `getVertex`
- `isInside`
- `localGetSupportingVertex`
- `localGetSupportingVertexWithoutMargin`

### btSoftBodySolver — 13 个（`bullet\src\BulletSoftBody\btSoftBodySolvers.h`）

- `checkInitialized`
- `copyBackToSoftBodies`
- `getNumberOfPositionIterations`
- `getNumberOfVelocityIterations`
- `getSolverType`
- `getTimeScale`
- `optimize`
- `predictMotion`
- `processCollision`
- `setNumberOfPositionIterations`
- `setNumberOfVelocityIterations`
- `solveConstraints`
- `updateSoftBodies`

### btCollisionShape — 12 个（`bullet\src\BulletCollision\CollisionShapes\btCollisionShape.h`）

- `calculateSerializeBufferSize`
- `calculateTemporalAabb`
- `getAnisotropicRollingFrictionDirection`
- `getBoundingSphere`
- `getContactBreakingThreshold`
- `getName`
- `isConvex2d`
- `isNonMoving`
- `isPolyhedral`
- `isSoftBody`
- `serialize`
- `serializeSingleShape`

### btConeShape — 11 个（`bullet\src\BulletCollision\CollisionShapes\btConeShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `calculateSerializeBufferSize`
- `getAnisotropicRollingFrictionDirection`
- `getConeUpIndex`
- `getHeight`
- `getName`
- `getRadius`
- `localGetSupportingVertex`
- `localGetSupportingVertexWithoutMargin`
- `serialize`
- `setConeUpIndex`

### btConvexShape — 11 个（`bullet\src\BulletCollision\CollisionShapes\btConvexShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `getAabbNonVirtual`
- `getAabbSlow`
- `getMarginNonVirtual`
- `getNumPreferredPenetrationDirections`
- `getPreferredPenetrationDirection`
- `localGetSupportVertexNonVirtual`
- `localGetSupportVertexWithoutMarginNonVirtual`
- `localGetSupportingVertex`
- `localGetSupportingVertexWithoutMargin`
- `project`

### btCylinderShape — 11 个（`bullet\src\BulletCollision\CollisionShapes\btCylinderShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `calculateSerializeBufferSize`
- `getAnisotropicRollingFrictionDirection`
- `getHalfExtentsWithMargin`
- `getHalfExtentsWithoutMargin`
- `getName`
- `getRadius`
- `getUpAxis`
- `localGetSupportingVertex`
- `localGetSupportingVertexWithoutMargin`
- `serialize`

### btDispatcher — 11 个（`bullet\src\BulletCollision\BroadphaseCollision\btDispatcher.h`）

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

### btIDebugDraw — 11 个（`bullet\src\LinearMath\btIDebugDraw.h`）

- `drawAabb`
- `drawArc`
- `drawBox`
- `drawCapsule`
- `drawCone`
- `drawCylinder`
- `drawPlane`
- `drawSphere`
- `drawSpherePatch`
- `drawTransform`
- `drawTriangle`

### btBroadphaseInterface — 10 个（`bullet\src\BulletCollision\BroadphaseCollision\btBroadphaseInterface.h`）

- `aabbTest`
- `calculateOverlappingPairs`
- `createProxy`
- `destroyProxy`
- `getAabb`
- `getBroadphaseAabb`
- `printStats`
- `rayTest`
- `resetPool`
- `setAabb`

### btCompoundShape — 10 个（`bullet\src\BulletCollision\CollisionShapes\btCompoundShape.h`）

- `calculatePrincipalAxisTransform`
- `calculateSerializeBufferSize`
- `createAabbTreeFromChildren`
- `getChildList`
- `getChildTransform`
- `getDynamicAabbTree`
- `getName`
- `getUpdateRevision`
- `recalculateLocalAabb`
- `serialize`

### btGImpactShapeInterface — 10 个（`bullet\src\BulletCollision\Gimpact\btGImpactShape.h`）

- `getBoxSet`
- `getChildAabb`
- `getLocalBox`
- `getPrimitiveTriangle`
- `hasBoxSet`
- `lockChildShapes`
- `processAllTriangles`
- `processAllTrianglesRay`
- `rayTest`
- `unlockChildShapes`

### btDefaultSoftBodySolver — 9 个（`bullet\src\BulletSoftBody\btDefaultSoftBodySolver.h`）

- `checkInitialized`
- `copyBackToSoftBodies`
- `copySoftBodyToVertexBuffer`
- `getSolverType`
- `optimize`
- `predictMotion`
- `processCollision`
- `solveConstraints`
- `updateSoftBodies`

### btOverlappingPairCache — 9 个（`bullet\src\BulletCollision\BroadphaseCollision\btOverlappingPairCache.h`）

- `cleanOverlappingPair`
- `cleanProxyFromPairs`
- `findPair`
- `getOverlappingPairArray`
- `getOverlappingPairArrayPtr`
- `hasDeferredRemoval`
- `processAllOverlappingPairs`
- `setOverlapFilterCallback`
- `sortOverlappingPairs`

### btCollisionWorld — 8 个（`bullet\src\BulletCollision\CollisionDispatch\btCollisionWorld.h`）

- `getForceUpdateAllAabbs`
- `objectQuerySingle`（static）
- `objectQuerySingleInternal`（static）
- `performDiscreteCollisionDetection`
- `rayTestSingle`（static）
- `rayTestSingleInternal`（static）
- `serialize`
- `setForceUpdateAllAabbs`

### btMultiSphereShape — 8 个（`bullet\src\BulletCollision\CollisionShapes\btMultiSphereShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `calculateSerializeBufferSize`
- `getName`
- `getSphereCount`
- `getSpherePosition`
- `getSphereRadius`
- `localGetSupportingVertexWithoutMargin`
- `serialize`

### btPoint2PointConstraint — 8 个（`bullet\src\BulletDynamics\ConstraintSolver\btPoint2PointConstraint.h`）

- `buildJacobian`
- `calculateSerializeBufferSize`
- `getInfo1`
- `getInfo1NonVirtual`
- `getInfo2`
- `getInfo2NonVirtual`
- `serialize`
- `updateRHS`

### btSoftBodyHelpers — 8 个（`bullet\src\BulletSoftBody\btSoftBodyHelpers.h`）

- `CalculateUV`（static）
- `CreateFromTetGenData`（static）
- `Draw`（static）
- `DrawClusterTree`（static）
- `DrawFaceTree`（static）
- `DrawFrame`（static）
- `DrawInfos`（static）
- `DrawNodeTree`（static）

### btTriangleMeshShape — 8 个（`bullet\src\BulletCollision\CollisionShapes\btTriangleMeshShape.h`）

- `getLocalAabbMax`
- `getLocalAabbMin`
- `getMeshInterface`
- `getName`
- `localGetSupportingVertex`
- `localGetSupportingVertexWithoutMargin`
- `processAllTriangles`
- `recalcLocalAabb`

### btGImpactMeshShape — 7 个（`bullet\src\BulletCollision\Gimpact\btGImpactShape.h`）

- `getChildAabb`
- `lockChildShapes`
- `processAllTriangles`
- `processAllTrianglesRay`
- `rayTest`
- `serialize`
- `unlockChildShapes`

### btSequentialImpulseConstraintSolver — 7 个（`bullet\src\BulletDynamics\ConstraintSolver\btSequentialImpulseConstraintSolver.h`）

- `btRand2`
- `btRandInt2`
- `getRandSeed`
- `getSolverType`
- `reset`
- `setRandSeed`
- `solveGroup`

### btTransform — 7 个（`bullet\src\LinearMath\btTransform.h`）

- `deSerialize`
- `deSerializeDouble`
- `deSerializeFloat`
- `getIdentity`（static）
- `invXform`
- `serialize`
- `serializeFloat`

### btCapsuleShape — 6 个（`bullet\src\BulletCollision\CollisionShapes\btCapsuleShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `calculateSerializeBufferSize`
- `getAnisotropicRollingFrictionDirection`
- `getName`
- `localGetSupportingVertexWithoutMargin`
- `serialize`

### btDefaultCollisionConfiguration — 6 个（`bullet\src\BulletCollision\CollisionDispatch\btDefaultCollisionConfiguration.h`）

- `getCollisionAlgorithmCreateFunc`
- `getCollisionAlgorithmPool`
- `getPersistentManifoldPool`
- `getSimplexSolver`
- `setConvexConvexMultipointIterations`
- `setPlaneConvexMultipointIterations`

### btGhostObject — 6 个（`bullet\src\BulletCollision\CollisionDispatch\btGhostObject.h`）

- `addOverlappingObjectInternal`
- `convexSweepTest`
- `getOverlappingPairs`
- `rayTest`
- `removeOverlappingObjectInternal`
- `upcast`（static）

### btPrimitiveTriangle — 6 个（`bullet\src\BulletCollision\Gimpact\btTriangleShapeEx.h`）

- `applyTransform`
- `buildTriPlane`
- `clip_triangle`
- `find_triangle_collision_clip_method`
- `get_edge_plane`
- `overlap_test_conservative`

### btSphereShape — 6 个（`bullet\src\BulletCollision\CollisionShapes\btSphereShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `getName`
- `getRadius`
- `localGetSupportingVertex`
- `localGetSupportingVertexWithoutMargin`
- `setUnscaledRadius`

### btStaticPlaneShape — 6 个（`bullet\src\BulletCollision\CollisionShapes\btStaticPlaneShape.h`）

- `calculateSerializeBufferSize`
- `getName`
- `getPlaneConstant`
- `getPlaneNormal`
- `processAllTriangles`
- `serialize`

### btConstraintSolver — 5 个（`bullet\src\BulletDynamics\ConstraintSolver\btConstraintSolver.h`）

- `allSolved`
- `getSolverType`
- `prepareSolve`
- `reset`
- `solveGroup`

### btQuaternion — 5 个（`bullet\src\LinearMath\btQuaternion.h`）

- `farthest`
- `getIdentity`（static）
- `getW`
- `nearest`
- `setEuler`

### btSoftRigidDynamicsWorld — 5 个（`bullet\src\BulletSoftBody\btSoftRigidDynamicsWorld.h`）

- `getDrawFlags`
- `getWorldType`
- `rayTestSingle`（static）
- `serialize`
- `setDrawFlags`

### btTriangleMesh — 5 个（`bullet\src\BulletCollision\CollisionShapes\btTriangleMesh.h`）

- `getNumTriangles`
- `getUse32bitIndices`
- `getUse4componentVertices`
- `preallocateIndices`
- `preallocateVertices`

### btVector4 — 5 个（`bullet\src\LinearMath\btVector3.h`）

- `absolute4`
- `closestAxis4`
- `getW`
- `maxAxis4`
- `minAxis4`

### btCylinderShapeX — 4 个（`bullet\src\BulletCollision\CollisionShapes\btCylinderShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `getName`
- `getRadius`
- `localGetSupportingVertexWithoutMargin`

### btCylinderShapeZ — 4 个（`bullet\src\BulletCollision\CollisionShapes\btCylinderShape.h`）

- `batchedUnitVectorGetSupportingVertexWithoutMargin`
- `getName`
- `getRadius`
- `localGetSupportingVertexWithoutMargin`

### btGImpactMeshShapePart — 4 个（`bullet\src\BulletCollision\Gimpact\btGImpactShape.h`）

- `lockChildShapes`
- `processAllTriangles`
- `processAllTrianglesRay`
- `unlockChildShapes`

### btGeneric6DofSpringConstraint — 4 个（`bullet\src\BulletDynamics\ConstraintSolver\btGeneric6DofSpringConstraint.h`）

- `calculateSerializeBufferSize`
- `getInfo2`
- `serialize`
- `setAxis`

### btHeightfieldTerrainShape — 4 个（`bullet\src\BulletCollision\CollisionShapes\btHeightfieldTerrainShape.h`）

- `getName`
- `processAllTriangles`
- `setUseDiamondSubdivision`
- `setUseZigzagSubdivision`

### btScaledBvhTriangleMeshShape — 4 个（`bullet\src\BulletCollision\CollisionShapes\btScaledBvhTriangleMeshShape.h`）

- `calculateSerializeBufferSize`
- `getName`
- `processAllTriangles`
- `serialize`

### btCollisionAlgorithm — 3 个（`bullet\src\BulletCollision\BroadphaseCollision\btCollisionAlgorithm.h`）

- `calculateTimeOfImpact`
- `getAllContactManifolds`
- `processCollision`

### btCollisionConfiguration — 3 个（`bullet\src\BulletCollision\CollisionDispatch\btCollisionConfiguration.h`）

- `getCollisionAlgorithmCreateFunc`
- `getCollisionAlgorithmPool`
- `getPersistentManifoldPool`

### btConvexPolyhedron — 3 个（`bullet\src\BulletCollision\CollisionShapes\btConvexPolyhedron.h`）

- `initialize`
- `project`
- `testContainment`

### btGhostPairCallback — 3 个（`bullet\src\BulletCollision\CollisionDispatch\btGhostObject.h`）

- `addOverlappingPair`
- `removeOverlappingPair`
- `removeOverlappingPairsContainingProxy`

### btOverlappingPairCallback — 3 个（`bullet\src\BulletCollision\BroadphaseCollision\btOverlappingPairCallback.h`）

- `addOverlappingPair`
- `removeOverlappingPair`
- `removeOverlappingPairsContainingProxy`

### btPairCachingGhostObject — 3 个（`bullet\src\BulletCollision\CollisionDispatch\btGhostObject.h`）

- `addOverlappingObjectInternal`
- `getOverlappingPairCache`
- `removeOverlappingObjectInternal`

### btShapeHull — 3 个（`bullet\src\BulletCollision\CollisionShapes\btShapeHull.h`）

- `getIndexPointer`
- `numIndices`
- `numTriangles`

### ConvexResultCallback — 2 个（`bullet\src\BulletCollision\CollisionDispatch\btCollisionWorld.h`）

- `addSingleResult`
- `needsCollision`

### btConeShapeX — 2 个（`bullet\src\BulletCollision\CollisionShapes\btConeShape.h`）

- `getAnisotropicRollingFrictionDirection`
- `getName`

### btConeShapeZ — 2 个（`bullet\src\BulletCollision\CollisionShapes\btConeShape.h`）

- `getAnisotropicRollingFrictionDirection`
- `getName`

### btEmptyShape — 2 个（`bullet\src\BulletCollision\CollisionShapes\btEmptyShape.h`）

- `getName`
- `processAllTriangles`

### btFixedConstraint — 2 个（`bullet\src\BulletDynamics\ConstraintSolver\btFixedConstraint.h`）

- `getInfo1`
- `getInfo2`

### btKinematicCharacterController — 2 个（`bullet\src\BulletDynamics\Character\btKinematicCharacterController.h`）

- `debugDraw`
- `reset`

### btManifoldPoint — 2 个（`bullet\src\BulletCollision\NarrowPhaseCollision\btManifoldPoint.h`）

- `getLifeTime`
- `setDistance`

### ClosestConvexResultCallback — 1 个（`bullet\src\BulletCollision\CollisionDispatch\btCollisionWorld.h`）

- `addSingleResult`

### ContactResultCallback — 1 个（`bullet\src\BulletCollision\CollisionDispatch\btCollisionWorld.h`）

- `needsCollision`

### RayResultCallback — 1 个（`bullet\src\BulletCollision\CollisionDispatch\btCollisionWorld.h`）

- `needsCollision`

### btActionInterface — 1 个（`bullet\src\BulletDynamics\Dynamics\btActionInterface.h`）

- `debugDraw`

### btCapsuleShapeX — 1 个（`bullet\src\BulletCollision\CollisionShapes\btCapsuleShape.h`）

- `getName`

### btCapsuleShapeZ — 1 个（`bullet\src\BulletCollision\CollisionShapes\btCapsuleShape.h`）

- `getName`

### btConcaveShape — 1 个（`bullet\src\BulletCollision\CollisionShapes\btConcaveShape.h`）

- `processAllTriangles`

### btRaycastVehicle — 1 个（`bullet\src\BulletDynamics\Vehicle\btRaycastVehicle.h`）

- `debugDraw`

### btSoftBodyRigidBodyCollisionConfiguration — 1 个（`bullet\src\BulletSoftBody\btSoftBodyRigidBodyCollisionConfiguration.h`）

- `getCollisionAlgorithmCreateFunc`

### btTriangleShapeEx — 1 个（`bullet\src\BulletCollision\Gimpact\btTriangleShapeEx.h`）

- `overlap_test_conservative`
