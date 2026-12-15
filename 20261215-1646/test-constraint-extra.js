'use strict';
Object.defineProperty(exports, "__esModule", { value: true });
// 约束补充接口测试：6Dof setFrameOffsetA/B、Spring getStiffness/getDamping、
// P2P m_setting 引用写回
// 用法：node test-constraint-extra.js
const path = require('path');
const ammoDir = process.env.AMMO_DIR || __dirname;
let pass = 0;
let fail = 0;
function check(name, cond, detail) {
    if (cond) {
        pass++;
        console.log(`  [PASS] ${name}`);
    }
    else {
        fail++;
        console.log(`  [FAIL] ${name}${detail ? ' — ' + detail : ''}`);
    }
}
function near(a, b, eps = 1e-3) {
    return Math.abs(a - b) <= eps;
}
function xyz(v) {
    return [v.x(), v.y(), v.z()];
}
function originOf(t) {
    return xyz(t.getOrigin());
}
function makeBody(a, mass, x, y, z) {
    const shape = new a.btBoxShape(new a.btVector3(0.5, 0.5, 0.5));
    const inertia = new a.btVector3(0, 0, 0);
    if (mass > 0)
        shape.calculateLocalInertia(mass, inertia);
    const t = new a.btTransform();
    t.setIdentity();
    t.setOrigin(new a.btVector3(x, y, z));
    const ms = new a.btDefaultMotionState(t);
    const ci = new a.btRigidBodyConstructionInfo(mass, ms, shape, inertia);
    return new a.btRigidBody(ci);
}
function makeTransform(a, x, y, z) {
    const t = new a.btTransform();
    t.setIdentity();
    t.setOrigin(new a.btVector3(x, y, z));
    return t;
}
async function testAmmo(label, factory) {
    console.log(`=== ${label} ===`);
    const a = await factory();
    const b1 = makeBody(a, 1, 0, 0, 0);
    const b2 = makeBody(a, 1, 2, 0, 0);
    // 6Dof: frame offset A/B 读写
    {
        const c = new a.btGeneric6DofConstraint(b1, b2, makeTransform(a, 1, 2, 3), makeTransform(a, 4, 5, 6), true);
        const oa = originOf(c.getFrameOffsetA());
        const ob = originOf(c.getFrameOffsetB());
        check('6dof: 初始 frameOffsetA = (1,2,3)', near(oa[0], 1) && near(oa[1], 2) && near(oa[2], 3), JSON.stringify(oa));
        check('6dof: 初始 frameOffsetB = (4,5,6)', near(ob[0], 4) && near(ob[1], 5) && near(ob[2], 6), JSON.stringify(ob));
        c.setFrameOffsetA(makeTransform(a, 0.5, 0.5, 0.5));
        c.setFrameOffsetB(makeTransform(a, 1.5, 1.5, 1.5));
        const na = originOf(c.getFrameOffsetA());
        const nb = originOf(c.getFrameOffsetB());
        check('6dof: setFrameOffsetA 后读回 (0.5,0.5,0.5)', near(na[0], 0.5) && near(na[1], 0.5) && near(na[2], 0.5), JSON.stringify(na));
        check('6dof: setFrameOffsetB 后读回 (1.5,1.5,1.5)', near(nb[0], 1.5) && near(nb[1], 1.5) && near(nb[2], 1.5), JSON.stringify(nb));
    }
    // Spring: stiffness / damping getter
    {
        const c = new a.btGeneric6DofSpringConstraint(b1, b2, makeTransform(a, 0, 0, 0), makeTransform(a, 0, 0, 0), true);
        c.setStiffness(0, 12.5);
        c.setDamping(0, 0.6);
        c.setStiffness(5, 3.25);
        c.setDamping(5, 0.125);
        check('spring: getStiffness(0) = 12.5', near(c.getStiffness(0), 12.5), String(c.getStiffness(0)));
        check('spring: getDamping(0) = 0.6', near(c.getDamping(0), 0.6), String(c.getDamping(0)));
        check('spring: getStiffness(5) = 3.25', near(c.getStiffness(5), 3.25), String(c.getStiffness(5)));
        check('spring: getDamping(5) = 0.125', near(c.getDamping(5), 0.125), String(c.getDamping(5)));
    }
    // P2P: m_setting 引用写回
    {
        const pivot = new a.btVector3(0, 0, 0);
        const p = new a.btPoint2PointConstraint(b1, b2, pivot, pivot);
        p.m_setting.m_tau = 0.9;
        p.m_setting.m_damping = 0.25;
        p.m_setting.m_impulseClamp = 7;
        check('p2p: m_setting.m_tau 写回 0.9', near(p.m_setting.m_tau, 0.9), String(p.m_setting.m_tau));
        check('p2p: m_setting.m_damping 写回 0.25', near(p.m_setting.m_damping, 0.25), String(p.m_setting.m_damping));
        check('p2p: m_setting.m_impulseClamp 写回 7', near(p.m_setting.m_impulseClamp, 7), String(p.m_setting.m_impulseClamp));
    }
}
(async () => {
    try {
        await testAmmo('ammo.js (asm.js)', require(path.join(ammoDir, 'ammo.js')));
        await testAmmo('ammo.wasm.js (wasm)', require(path.join(ammoDir, 'ammo.wasm.js')));
    }
    catch (e) {
        console.error(e && e.stack ? e.stack : e);
        fail++;
    }
    console.log(fail === 0 ? `ALL CONSTRAINT EXTRA TESTS PASS (${pass})` : `FAILURES: ${fail} / ${pass + fail}`);
    process.exitCode = fail === 0 ? 0 : 1;
})();
