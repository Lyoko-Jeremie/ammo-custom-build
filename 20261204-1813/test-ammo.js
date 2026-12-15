// A 阶段验证脚本：检查 btRigidBody 新增的质量/惯量接口在 asm.js 与 wasm 产物中都可用。
// 用法：node test-ammo.js
'use strict';
const assert = require('assert');
const path = require('path');

async function verify(label, factory, opts) {
  const Ammo = await factory(opts);

  for (const name of ['getInvMass', 'getInvInertiaDiagLocal', 'getInvInertiaTensorWorld']) {
    assert.strictEqual(typeof Ammo.btRigidBody.prototype[name], 'function', `${label}: btRigidBody.${name} 缺失`);
  }

  const shape = new Ammo.btBoxShape(new Ammo.btVector3(1, 1, 1));
  const motion = new Ammo.btDefaultMotionState();
  const inertia = new Ammo.btVector3(0, 0, 0);
  shape.calculateLocalInertia(2, inertia);
  const ci = new Ammo.btRigidBodyConstructionInfo(2, motion, shape, inertia);
  const body = new Ammo.btRigidBody(ci);

  const invMass = body.getInvMass();
  const mass = invMass > 0 ? 1 / invMass : Infinity;
  assert.ok(Math.abs(invMass - 0.5) < 1e-6, `${label}: getInvMass()=${invMass}, 期望 0.5`);
  assert.ok(Math.abs(mass - 2) < 1e-6, `${label}: 1/getInvMass()=${mass}, 期望 2`);

  const diag = body.getInvInertiaDiagLocal();
  assert.strictEqual(typeof diag.x, 'function', `${label}: getInvInertiaDiagLocal 返回值缺少 x()`);
  const d = [diag.x(), diag.y(), diag.z()];
  assert.ok(d.every((v) => Number.isFinite(v) && v >= 0), `${label}: 惯量倒数非法 ${d}`);

  const world = body.getInvInertiaTensorWorld();
  assert.strictEqual(typeof world.getRow, 'function', `${label}: getInvInertiaTensorWorld 返回值缺少 getRow()`);
  const row0 = world.getRow(0);
  assert.strictEqual(typeof row0.x, 'function', `${label}: btMatrix3x3.getRow(0) 返回异常`);

  // B 第 1 批：数学类与 btRigidBody 扩展
  const v = new Ammo.btVector3(1, 2, 3);
  const w = new Ammo.btVector3(4, 5, 6);
  assert.ok(Math.abs(v.length2() - 14) < 1e-6, `${label}: btVector3.length2`);
  assert.ok(Math.abs(v.distance(w) - Math.sqrt(27)) < 1e-5, `${label}: btVector3.distance`);
  assert.ok(Math.abs(v.distance2(w) - 27) < 1e-5, `${label}: btVector3.distance2`);
  assert.ok(Math.abs(v.dot(w) - 32) < 1e-6, `${label}: btVector3.dot`);
  const cr = v.cross(w);
  assert.ok(Math.abs(cr.x() + 3) < 1e-6 && Math.abs(cr.y() - 6) < 1e-6 && Math.abs(cr.z() + 3) < 1e-6, `${label}: btVector3.cross`);
  assert.ok(Math.abs(v.normalized().length() - 1) < 1e-5, `${label}: btVector3.normalized`);
  assert.ok(v.absolute().x() === 1, `${label}: btVector3.absolute`);
  assert.ok(Math.abs(v.lerp(w, 0.5).x() - 2.5) < 1e-6, `${label}: btVector3.lerp`);
  const zero = new Ammo.btVector3(0, 0, 0);
  assert.ok(zero.isZero() && zero.fuzzyZero(), `${label}: btVector3.isZero/fuzzyZero`);
  assert.strictEqual(v.closestAxis(), 2, `${label}: btVector3.closestAxis`);
  const mn = new Ammo.btVector3(0, 0, 0);
  mn.setMin(v);
  assert.strictEqual(mn.x(), 0, `${label}: btVector3.setMin`);
  mn.setMax(v);
  assert.strictEqual(mn.x(), 1, `${label}: btVector3.setMax`);
  assert.ok(Math.abs(new Ammo.btVector3(1, 0, 0).triple(new Ammo.btVector3(0, 1, 0), new Ammo.btVector3(0, 0, 1)) - 1) < 1e-6, `${label}: btVector3.triple`);

  const q1 = new Ammo.btQuaternion(0, 0, 0, 1);
  const q2 = new Ammo.btQuaternion(0, 0, Math.SQRT1_2, Math.SQRT1_2);
  const qs = q1.slerp(q2, 0.5);
  assert.ok(Number.isFinite(qs.w()) && Number.isFinite(qs.z()), `${label}: btQuaternion.slerp`);

  const basis = body.getInvInertiaTensorWorld();
  assert.ok(Number.isFinite(basis.determinant()), `${label}: btMatrix3x3.determinant`);
  assert.strictEqual(typeof basis.getColumn(0).x, 'function', `${label}: btMatrix3x3.getColumn`);
  assert.strictEqual(typeof basis.transpose().getRow, 'function', `${label}: btMatrix3x3.transpose`);
  assert.strictEqual(typeof basis.inverse().getRow, 'function', `${label}: btMatrix3x3.inverse`);

  const t1 = new Ammo.btTransform();
  const t2 = new Ammo.btTransform();
  t1.setIdentity();
  t2.setIdentity();
  const t3 = new Ammo.btTransform();
  t3.mult(t1, t2);
  assert.strictEqual(typeof t3.getOrigin().x, 'function', `${label}: btTransform.mult`);
  assert.strictEqual(typeof t1.inverseTimes(t2).getOrigin, 'function', `${label}: btTransform.inverseTimes`);
  t3.setBasis(basis);
  assert.strictEqual(typeof t3.getBasis().getRow, 'function', `${label}: btTransform.setBasis`);

  assert.ok(Math.abs(body.getCenterOfMassPosition().x()) < 1e-6, `${label}: btRigidBody.getCenterOfMassPosition`);
  assert.ok(Number.isFinite(body.getOrientation().w()), `${label}: btRigidBody.getOrientation`);
  assert.ok(Number.isFinite(body.getTotalForce().x()), `${label}: btRigidBody.getTotalForce`);
  assert.ok(Number.isFinite(body.getTotalTorque().x()), `${label}: btRigidBody.getTotalTorque`);
  assert.strictEqual(body.isInWorld(), false, `${label}: btRigidBody.isInWorld`);
  assert.ok(body.getLinearSleepingThreshold() > 0, `${label}: btRigidBody.getLinearSleepingThreshold`);
  assert.ok(body.getAngularSleepingThreshold() > 0, `${label}: btRigidBody.getAngularSleepingThreshold`);
  assert.strictEqual(body.getNumConstraintRefs(), 0, `${label}: btRigidBody.getNumConstraintRefs`);
  assert.ok(Number.isFinite(body.getVelocityInLocalPoint(new Ammo.btVector3(0, 0, 0)).x()), `${label}: btRigidBody.getVelocityInLocalPoint`);
  assert.ok(Number.isFinite(body.computeGyroscopicForce(1).x()), `${label}: btRigidBody.computeGyroscopicForce`);
  body.setInvInertiaDiagLocal(new Ammo.btVector3(1, 1, 1));
  assert.ok(Math.abs(body.getInvInertiaDiagLocal().x() - 1) < 1e-6, `${label}: btRigidBody.setInvInertiaDiagLocal`);
  body.translate(new Ammo.btVector3(0, 1, 0));
  assert.ok(Math.abs(body.getCenterOfMassPosition().y() - 1) < 1e-5, `${label}: btRigidBody.translate`);

  // B 第 2 批：碰撞形状、碰撞世界、约束
  assert.ok(shape.getAngularMotionDisc() > 0, `${label}: btCollisionShape.getAngularMotionDisc`);
  assert.strictEqual(shape.isConvex(), true, `${label}: btCollisionShape.isConvex`);
  assert.strictEqual(shape.isCompound(), false, `${label}: btCollisionShape.isCompound`);
  assert.ok(Number.isFinite(shape.getShapeType()), `${label}: btCollisionShape.getShapeType`);

  const cfg = new Ammo.btDefaultCollisionConfiguration();
  const dispatcher = new Ammo.btCollisionDispatcher(cfg);
  const bp = new Ammo.btDbvtBroadphase();
  const solver = new Ammo.btSequentialImpulseConstraintSolver();
  const physicsWorld = new Ammo.btDiscreteDynamicsWorld(dispatcher, bp, solver, cfg);
  assert.strictEqual(physicsWorld.getNumCollisionObjects(), 0, `${label}: btCollisionWorld.getNumCollisionObjects`);
  physicsWorld.addRigidBody(body);
  assert.strictEqual(physicsWorld.getNumCollisionObjects(), 1, `${label}: btCollisionWorld.addRigidBody`);
  const objs = physicsWorld.getCollisionObjectArray();
  assert.strictEqual(objs.size(), 1, `${label}: btCollisionObjectArray.size`);
  assert.strictEqual(typeof objs.at(0).getWorldTransform, 'function', `${label}: btCollisionObjectArray.at`);
  physicsWorld.updateAabbs();
  physicsWorld.computeOverlappingPairs();
  assert.ok(physicsWorld.getBroadphase() !== null, `${label}: btCollisionWorld.getBroadphase`);

  const p2p = new Ammo.btPoint2PointConstraint(body, new Ammo.btVector3(0, 0, 0));
  assert.ok(p2p.getConstraintType() >= 0, `${label}: btTypedConstraint.getConstraintType`);
  assert.ok(Number.isFinite(p2p.getAppliedImpulse()), `${label}: btTypedConstraint.getAppliedImpulse`);
  assert.strictEqual(p2p.isEnabled(), true, `${label}: btTypedConstraint.isEnabled`);
  p2p.setUserConstraintId(42);
  assert.strictEqual(p2p.getUserConstraintId(), 42, `${label}: btTypedConstraint.getUserConstraintId`);
  p2p.setEnabled(false);
  assert.strictEqual(p2p.isEnabled(), false, `${label}: btTypedConstraint.setEnabled`);
  p2p.setBreakingImpulseThreshold(100);
  assert.ok(Math.abs(p2p.getBreakingImpulseThreshold() - 100) < 1e-6, `${label}: btTypedConstraint.setBreakingImpulseThreshold`);

  console.log(`[PASS] ${label}: invMass=${invMass}, mass=${mass}, invInertiaDiag=[${d.map((v) => v.toFixed(4)).join(', ')}]`);

  Ammo.destroy(body);
  Ammo.destroy(ci);
  Ammo.destroy(inertia);
  Ammo.destroy(motion);
  Ammo.destroy(shape);
  return true;
}

(async () => {
  const dir = __dirname;

  // asm.js：单文件产物
  await verify('asm.js', async () => {
    const factory = require(path.join(dir, 'ammo.js'));
    return factory();
  });

  // wasm：ammo.wasm.js + 同目录 ammo.wasm.wasm
  await verify('wasm', async (opts) => {
    const factory = require(path.join(dir, 'ammo.wasm.js'));
    return factory({ locateFile: (f) => path.join(dir, f) });
  });

  console.log('ALL PASS');
})().catch((e) => {
  console.error('[FAIL]', e && e.stack || e);
  process.exit(1);
});
