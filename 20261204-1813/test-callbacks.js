// C 阶段回调验证：rayTest / convexSweepTest / contactTest / setInternalTickCallback
// 用法：node test-callbacks.js
'use strict';

const path = require('path');
const assert = require('assert');

async function verify(label, factory) {
  const Ammo = await factory();

  // ---- 世界 ----
  const cfg = new Ammo.btDefaultCollisionConfiguration();
  const dispatcher = new Ammo.btCollisionDispatcher(cfg);
  const bp = new Ammo.btDbvtBroadphase();
  const solver = new Ammo.btSequentialImpulseConstraintSolver();
  const world = new Ammo.btDiscreteDynamicsWorld(dispatcher, bp, solver, cfg);
  world.setGravity(new Ammo.btVector3(0, -10, 0));

  // 地面：静态 box，顶面 y=0
  const groundShape = new Ammo.btBoxShape(new Ammo.btVector3(10, 0.5, 10));
  const groundTrans = new Ammo.btTransform();
  groundTrans.setIdentity();
  groundTrans.setOrigin(new Ammo.btVector3(0, -0.5, 0));
  const groundMotion = new Ammo.btDefaultMotionState(groundTrans);
  const groundInertia = new Ammo.btVector3(0, 0, 0);
  const groundInfo = new Ammo.btRigidBodyConstructionInfo(0, groundMotion, groundShape, groundInertia);
  const ground = new Ammo.btRigidBody(groundInfo);
  world.addRigidBody(ground);

  // 动态 box，y=3，半边长 1
  const boxShape = new Ammo.btBoxShape(new Ammo.btVector3(1, 1, 1));
  const boxTrans = new Ammo.btTransform();
  boxTrans.setIdentity();
  boxTrans.setOrigin(new Ammo.btVector3(0, 3, 0));
  const boxMotion = new Ammo.btDefaultMotionState(boxTrans);
  const boxInertia = new Ammo.btVector3(0, 0, 0);
  boxShape.calculateLocalInertia(1, boxInertia);
  const boxInfo = new Ammo.btRigidBodyConstructionInfo(1, boxMotion, boxShape, boxInertia);
  const box = new Ammo.btRigidBody(boxInfo);
  world.addRigidBody(box);

  // 让 box 落到地面
  for (let i = 0; i < 120; i++) world.stepSimulation(1 / 60, 1);

  // ---- 1. rayTest + ClosestRayResultCallback ----
  const rayFrom = new Ammo.btVector3(0, 10, 0);
  const rayTo = new Ammo.btVector3(0, -10, 0);
  const rayCb = new Ammo.ClosestRayResultCallback(rayFrom, rayTo);
  world.rayTest(rayFrom, rayTo, rayCb);
  assert.strictEqual(rayCb.hasHit(), true, `${label}: rayTest 命中`);
  assert.ok(rayCb.get_m_collisionObject() !== null, `${label}: rayTest.m_collisionObject`);
  assert.ok(rayCb.get_m_hitPointWorld().y() > -10, `${label}: rayTest.m_hitPointWorld`);
  assert.ok(rayCb.get_m_closestHitFraction() >= 0 && rayCb.get_m_closestHitFraction() <= 1, `${label}: rayTest.m_closestHitFraction`);
  Ammo.destroy(rayCb);

  // ---- 1b. 自定义 RayResultCallback（ConcreteRayResultCallback + LocalRayResult）----
  let rayHits = 0;
  const customRayCb = new Ammo.ConcreteRayResultCallback();
  customRayCb.addSingleResult = function (rayResult, normalInWorldSpace) {
    const rr = typeof rayResult === 'object' ? rayResult : Ammo.wrapPointer(rayResult, Ammo.LocalRayResult);
    rayHits++;
    assert.ok(rr.get_m_collisionObject() !== null, `${label}: LocalRayResult.m_collisionObject`);
    assert.ok(Number.isFinite(rr.get_m_hitFraction()), `${label}: LocalRayResult.m_hitFraction`);
    return rr.get_m_hitFraction();
  };
  world.rayTest(rayFrom, rayTo, customRayCb);
  assert.ok(rayHits > 0, `${label}: 自定义 RayResultCallback 触发（实际 ${rayHits} 次）`);
  Ammo.destroy(customRayCb);

  // ---- 2. convexSweepTest + ClosestConvexResultCallback ----
  const sphere = new Ammo.btSphereShape(0.5);
  const sweepFrom = new Ammo.btTransform();
  sweepFrom.setIdentity();
  sweepFrom.setOrigin(new Ammo.btVector3(0, 10, 0));
  const sweepTo = new Ammo.btTransform();
  sweepTo.setIdentity();
  sweepTo.setOrigin(new Ammo.btVector3(0, -10, 0));
  const sweepCb = new Ammo.ClosestConvexResultCallback(sweepFrom.getOrigin(), sweepTo.getOrigin());
  sweepCb.set_m_collisionFilterGroup(1);
  sweepCb.set_m_collisionFilterMask(-1);
  world.convexSweepTest(sphere, sweepFrom, sweepTo, sweepCb, 0.001);
  assert.strictEqual(sweepCb.hasHit(), true, `${label}: convexSweepTest 命中`);
  assert.ok(sweepCb.get_m_hitPointWorld().y() > -10, `${label}: convexSweepTest.m_hitPointWorld`);
  Ammo.destroy(sweepCb);

  // ---- 3. contactTest + ConcreteContactResultCallback（JSImplementation）----
  let contacts = 0;
  const contactCb = new Ammo.ConcreteContactResultCallback();
  contactCb.addSingleResult = function (cp, colObj0Wrap, partId0, index0, colObj1Wrap, partId1, index1) {
    contacts++;
    const point = typeof cp === 'object' ? cp : Ammo.wrapPointer(cp, Ammo.btManifoldPoint);
    assert.ok(Number.isFinite(point.getDistance()), `${label}: contactTest.cp.getDistance`);
    return 0;
  };
  world.contactTest(box, contactCb);
  assert.ok(contacts > 0, `${label}: contactTest 触发 addSingleResult（实际 ${contacts} 次）`);
  Ammo.destroy(contactCb);

  // ---- 4. setInternalTickCallback ----
  let ticks = 0;
  const tickFn = Ammo.addFunction(function (worldPtr, timeStep) {
    ticks++;
  }, 'vif');
  world.setInternalTickCallback(tickFn, null, false);
  world.stepSimulation(1 / 60, 3);
  world.setInternalTickCallback(null, null, false);
  Ammo.removeFunction(tickFn);
  assert.ok(ticks > 0, `${label}: setInternalTickCallback 触发（实际 ${ticks} 次）`);

  console.log(`[PASS] ${label}: ray/convex/contact/tick 回调，contacts=${contacts}, ticks=${ticks}`);

  Ammo.destroy(box);
  Ammo.destroy(boxInfo);
  Ammo.destroy(boxInertia);
  Ammo.destroy(boxMotion);
  Ammo.destroy(boxShape);
  Ammo.destroy(ground);
  Ammo.destroy(groundInfo);
  Ammo.destroy(groundInertia);
  Ammo.destroy(groundMotion);
  Ammo.destroy(groundShape);
  Ammo.destroy(sphere);
  Ammo.destroy(rayFrom);
  Ammo.destroy(rayTo);
  Ammo.destroy(sweepFrom);
  Ammo.destroy(sweepTo);
  Ammo.destroy(world);
  Ammo.destroy(solver);
  Ammo.destroy(bp);
  Ammo.destroy(dispatcher);
  Ammo.destroy(cfg);
  return true;
}

(async () => {
  const dir = __dirname;

  await verify('asm.js', async () => {
    const factory = require(path.join(dir, 'ammo.js'));
    return factory();
  });

  await verify('wasm', async () => {
    const factory = require(path.join(dir, 'ammo.wasm.js'));
    return factory({ locateFile: (f) => path.join(dir, f) });
  });

  console.log('ALL CALLBACKS PASS');
})().catch((err) => {
  console.error('[FAIL]', err && err.stack ? err.stack : err);
  process.exit(1);
});
