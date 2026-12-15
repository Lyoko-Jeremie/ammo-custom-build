'use strict';

// 探测 btPoint2PointConstraint.m_setting 的 [Value] attribute 是否写回原结构体
const path = require('path');

async function probe(label, factory) {
  const a = await factory();
  const shape = new a.btBoxShape(new a.btVector3(1, 1, 1));
  const inertia = new a.btVector3(0, 0, 0);
  shape.calculateLocalInertia(1, inertia);
  const tr = new a.btTransform();
  tr.setIdentity();
  const ms = new a.btDefaultMotionState(tr);
  const ci = new a.btRigidBodyConstructionInfo(1, ms, shape, inertia);
  const b1 = new a.btRigidBody(ci);
  const b2 = new a.btRigidBody(ci);
  const p = new a.btPoint2PointConstraint(b1, b2, new a.btVector3(0, 0, 0), new a.btVector3(0, 0, 0));

  console.log(`=== ${label} ===`);
  console.log('  initial m_tau =', p.m_setting.m_tau);

  p.m_setting.m_tau = 0.9;
  console.log('  after p.m_setting.m_tau = 0.9 ->', p.m_setting.m_tau);

  const s = p.m_setting;
  s.m_tau = 0.7;
  s.m_impulseClamp = 42;
  console.log('  after s.m_tau = 0.7 ->', p.m_setting.m_tau, 'impulseClamp =', p.m_setting.m_impulseClamp);

  const copy = new a.btConstraintSetting();
  copy.m_tau = 0.5;
  p.m_setting = copy;
  console.log('  after p.m_setting = copy(0.5) ->', p.m_setting.m_tau);
}

(async () => {
  await probe('asm.js', require(path.join(__dirname, 'ammo.js')));
  await probe('wasm', require(path.join(__dirname, 'ammo.wasm.js')));
})();
