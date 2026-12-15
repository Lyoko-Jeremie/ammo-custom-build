'use strict';
Object.defineProperty(exports, "__esModule", { value: true });
// 单向 P2P 约束测试：
// 1) API 语义：默认双向(0)、A→B(1)、B→A(2)、非法值回退、非 P2P 约束忽略
// 2) A→B 数值：A（驱动端）与无约束对照逐帧一致；B（被拖端）与零质量动态体基准一致
// 3) B→A 数值：B（驱动端）与无约束对照逐帧一致；A（被拖端）与零质量动态体基准一致
// 4) 默认 mode=0 仍保持原双向行为（A 会被吊物拖动）
// 5) 断开约束与既有 setDamping 行为
// 用法：node test-oneway.js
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
function fmt(v) {
    return typeof v === 'number' ? v.toFixed(6) : JSON.stringify(v);
}
const FPS = 60;
const DT_MS = 1000 / FPS;
const FIXED = 1 / 30;
const FRAMES = 300;
function makeWorld(a, gravityY = -9.81) {
    const config = new a.btDefaultCollisionConfiguration();
    const dispatcher = new a.btCollisionDispatcher(config);
    const broadphase = new a.btDbvtBroadphase();
    const solver = new a.btSequentialImpulseConstraintSolver();
    const world = new a.btDiscreteDynamicsWorld(dispatcher, broadphase, solver, config);
    world.setGravity(new a.btVector3(0, gravityY, 0));
    return world;
}
function makeBox(a, mass, half, pos) {
    const shape = new a.btBoxShape(new a.btVector3(half, half, half));
    const inertia = new a.btVector3(0, 0, 0);
    if (mass > 0)
        shape.calculateLocalInertia(mass, inertia);
    const t = new a.btTransform();
    t.setIdentity();
    t.setOrigin(new a.btVector3(pos[0], pos[1], pos[2]));
    const ms = new a.btDefaultMotionState(t);
    const info = new a.btRigidBodyConstructionInfo(mass, ms, shape, inertia);
    const body = new a.btRigidBody(info);
    return { body, shape, ms };
}
function readBody(a, body) {
    const t = body.getWorldTransform();
    const o = t.getOrigin();
    const q = t.getRotation();
    const lv = body.getLinearVelocity();
    const av = body.getAngularVelocity();
    return {
        p: [o.x(), o.y(), o.z()],
        q: [q.x(), q.y(), q.z(), q.w()],
        lv: [lv.x(), lv.y(), lv.z()],
        av: [av.x(), av.y(), av.z()],
    };
}
function qrot(q, v) {
    const [qx, qy, qz, qw] = q;
    const [vx, vy, vz] = v;
    const ix = qw * vx + qy * vz - qz * vy;
    const iy = qw * vy + qz * vx - qx * vz;
    const iz = qw * vz + qx * vy - qy * vx;
    const iw = -qx * vx - qy * vy - qz * vz;
    return [
        ix * qw + iw * -qx + iy * -qz - iz * -qy,
        iy * qw + iw * -qy + iz * -qx - ix * -qz,
        iz * qw + iw * -qz + ix * -qy - iy * -qx,
    ];
}
function dist(u, v) {
    return Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]);
}
function worldPivot(s, local) {
    const r = qrot(s.q, local);
    return [s.p[0] + r[0], s.p[1] + r[1], s.p[2] + r[2]];
}
function maxFrameDiff(cur, ref) {
    return {
        p: dist(cur.p, ref.p),
        lv: dist(cur.lv, ref.lv),
        av: dist(cur.av, ref.av),
        q: Math.max(Math.abs(cur.q[0] - ref.q[0]), Math.abs(cur.q[1] - ref.q[1]), Math.abs(cur.q[2] - ref.q[2]), Math.abs(cur.q[3] - ref.q[3])),
    };
}
// A→B：A 初始 (0,10,0)，B 初始 (0,6.75,0)，两个挂点初始世界坐标均为 (0,9,0)，等效摆长 2m。
// variant: control=只有 A 的无约束对照；mode1=单向 A→B；mode0=默认双向；zeroA=零质量动态体基准
async function runAtoB(a, variant) {
    const world = makeWorld(a);
    const A = makeBox(a, 1, 0.5, [0, 10, 0]);
    world.addRigidBody(A.body);
    // 注意：addRigidBody(body) 会用世界重力覆盖刚体自身重力，必须在加入世界后再清零（与 createAirplane 一致）
    A.body.setGravity(new a.btVector3(0, 0, 0));
    let B = null;
    let c = null;
    const pivotA = [0, -1, 0];
    const pivotB = [0, 2.25, 0];
    if (variant !== 'control') {
        B = makeBox(a, 2, 0.25, [0, 6.75, 0]);
        world.addRigidBody(B.body);
        c = new a.btPoint2PointConstraint(A.body, B.body, new a.btVector3(pivotA[0], pivotA[1], pivotA[2]), new a.btVector3(pivotB[0], pivotB[1], pivotB[2]));
        if (variant === 'mode1')
            c.setOneWayMode(1);
        if (variant === 'zeroA') {
            A.body.setMassProps(0, new a.btVector3(0, 0, 0));
            A.body.updateInertiaTensor();
            A.body.setCollisionFlags(0);
        }
        world.addConstraint(c, true);
    }
    const out = [];
    for (let i = 0; i < FRAMES; i++) {
        A.body.setLinearVelocity(new a.btVector3(2, 0, 0));
        A.body.setAngularVelocity(new a.btVector3(0, 0, 0));
        world.stepSimulation(DT_MS / 1000, 4, FIXED);
        const ar = readBody(a, A.body);
        const br = B ? readBody(a, B.body) : null;
        out.push({
            A: ar,
            B: br,
            err: c ? dist(worldPivot(ar, pivotA), worldPivot(br, pivotB)) : 0,
        });
    }
    if (c)
        world.removeConstraint(c);
    return out;
}
// B→A：B 为驱动端初始 (0,6.75,0)，A 为被拖端初始 (0,8,0)；pivotB=(0,2.25,0)、pivotA=(0,1,0)，初始世界挂点均为 (0,9,0)。
// variant: control=只有 B 的无约束对照；mode2=单向 B→A；mode0=默认双向；zeroB=零质量动态体基准
async function runBtoA(a, variant) {
    const world = makeWorld(a);
    const B = makeBox(a, 2, 0.25, [0, 6.75, 0]);
    world.addRigidBody(B.body);
    B.body.setGravity(new a.btVector3(0, 0, 0));
    let A = null;
    let c = null;
    const pivotA = [0, 1, 0];
    const pivotB = [0, 2.25, 0];
    if (variant !== 'control') {
        A = makeBox(a, 1, 0.5, [0, 8, 0]);
        world.addRigidBody(A.body);
        c = new a.btPoint2PointConstraint(A.body, B.body, new a.btVector3(pivotA[0], pivotA[1], pivotA[2]), new a.btVector3(pivotB[0], pivotB[1], pivotB[2]));
        if (variant === 'mode2')
            c.setOneWayMode(2);
        if (variant === 'zeroB') {
            B.body.setMassProps(0, new a.btVector3(0, 0, 0));
            B.body.updateInertiaTensor();
            B.body.setCollisionFlags(0);
        }
        world.addConstraint(c, true);
    }
    const out = [];
    for (let i = 0; i < FRAMES; i++) {
        B.body.setLinearVelocity(new a.btVector3(2, 0, 0));
        B.body.setAngularVelocity(new a.btVector3(0, 0, 0));
        world.stepSimulation(DT_MS / 1000, 4, FIXED);
        const br = readBody(a, B.body);
        const ar = A ? readBody(a, A.body) : null;
        out.push({
            A: ar,
            B: br,
            err: c ? dist(worldPivot(ar, pivotA), worldPivot(br, pivotB)) : 0,
        });
    }
    if (c)
        world.removeConstraint(c);
    return out;
}
function testApi(a) {
    const b1 = makeBox(a, 1, 0.5, [0, 0, 0]).body;
    const b2 = makeBox(a, 1, 0.5, [2, 0, 0]).body;
    const z = new a.btVector3(0, 0, 0);
    const c = new a.btPoint2PointConstraint(b1, b2, z, z);
    check('API: 新建 P2P 默认单向模式为 0（双向）', c.getOneWayMode() === 0, `got ${c.getOneWayMode()}`);
    c.setOneWayMode(1);
    check('API: setOneWayMode(1) 后读回 1', c.getOneWayMode() === 1, `got ${c.getOneWayMode()}`);
    c.setOneWayMode(2);
    check('API: setOneWayMode(2) 后读回 2', c.getOneWayMode() === 2, `got ${c.getOneWayMode()}`);
    c.setOneWayMode(3);
    check('API: 非法值 3 回退为 0', c.getOneWayMode() === 0, `got ${c.getOneWayMode()}`);
    c.setOneWayMode(-1);
    check('API: 非法值 -1 回退为 0', c.getOneWayMode() === 0, `got ${c.getOneWayMode()}`);
    c.setOneWayMode(1);
    c.setOneWayMode(0);
    check('API: 可切回双向 0', c.getOneWayMode() === 0, `got ${c.getOneWayMode()}`);
    // 非 P2P 约束：setter 忽略，保持双向 0
    const t = new a.btTransform();
    t.setIdentity();
    const fixed = new a.btFixedConstraint(b1, b2, t, t);
    fixed.setOneWayMode(1);
    check('API: 非 P2P（Fixed）设置 1 被忽略，保持 0', fixed.getOneWayMode() === 0, `got ${fixed.getOneWayMode()}`);
    const hinge = new a.btHingeConstraint(b1, b2, new a.btVector3(1, 0, 0), new a.btVector3(1, 0, 0), new a.btVector3(0, 1, 0), new a.btVector3(0, 1, 0));
    hinge.setOneWayMode(2);
    check('API: 非 P2P（Hinge）设置 2 被忽略，保持 0', hinge.getOneWayMode() === 0, `got ${hinge.getOneWayMode()}`);
    // 断连：移除约束后 world 无约束且仍可步进
    const world = makeWorld(a);
    world.addRigidBody(b1);
    world.addRigidBody(b2);
    world.addConstraint(c, true);
    check('API: addConstraint 后约束数为 1', world.getNumConstraints() === 1);
    world.removeConstraint(c);
    check('API: removeConstraint 后约束数为 0', world.getNumConstraints() === 0);
    let removedOk = true;
    try {
        b1.setLinearVelocity(new a.btVector3(1, 0, 0));
        world.stepSimulation(1 / 60, 4, FIXED);
    }
    catch (e) {
        removedOk = false;
    }
    check('API: 移除约束后可正常步进', removedOk);
}
function testDamping(a) {
    const world = makeWorld(a, 0);
    const b = makeBox(a, 2, 0.25, [0, 5, 0]).body;
    world.addRigidBody(b);
    b.setGravity(new a.btVector3(0, 0, 0));
    b.setDamping(0.5, 0.25);
    check('Damping: getLinearDamping=0.5', near(b.getLinearDamping(), 0.5, 1e-6), fmt(b.getLinearDamping()));
    check('Damping: getAngularDamping=0.25', near(b.getAngularDamping(), 0.25, 1e-6), fmt(b.getAngularDamping()));
    b.setLinearVelocity(new a.btVector3(2, 0, 0));
    b.setAngularVelocity(new a.btVector3(0, 4, 0));
    // 略大于一个固定步长，确保恰好执行 1 个 fixedTimeStep=1/30 的子步
    world.stepSimulation(FIXED + 1e-5, 4, FIXED);
    const lv = b.getLinearVelocity();
    const av = b.getAngularVelocity();
    const expLv = 2 * Math.pow(1 - 0.5, FIXED);
    const expAv = 4 * Math.pow(1 - 0.25, FIXED);
    check('Damping: 线速度按 (1-d)^dt 衰减', near(lv.x(), expLv, 2e-3), `got ${lv.x()} expect ${expLv}`);
    check('Damping: 角速度按 (1-d)^dt 衰减', near(av.y(), expAv, 2e-3), `got ${av.y()} expect ${expAv}`);
    b.setDamping(2, -1);
    check('Damping: 超出 [0,1] 被钳制', near(b.getLinearDamping(), 1, 1e-6) && near(b.getAngularDamping(), 0, 1e-6));
}
async function testAmmo(label, factory) {
    console.log(`=== ${label} ===`);
    const a = await factory();
    testApi(a);
    testDamping(a);
    // A→B
    const aControl = await runAtoB(a, 'control');
    const aMode1 = await runAtoB(a, 'mode1');
    const aMode0 = await runAtoB(a, 'mode0');
    const aZero = await runAtoB(a, 'zeroA');
    let maxMasked = { p: 0, lv: 0, av: 0, q: 0 };
    let maxBBase = 0;
    for (let i = 0; i < FRAMES; i++) {
        const d = maxFrameDiff(aMode1[i].A, aControl[i].A);
        for (const k of ['p', 'lv', 'av', 'q'])
            maxMasked[k] = Math.max(maxMasked[k], d[k]);
        maxBBase = Math.max(maxBBase, dist(aMode1[i].B.p, aZero[i].B.p));
    }
    check('A→B: 屏蔽端 A 与无约束对照逐帧一致（位置/速度/角速度误差 < 1e-5）', maxMasked.p < 1e-5 && maxMasked.lv < 1e-5 && maxMasked.av < 1e-5, JSON.stringify(maxMasked));
    check('A→B: A 四元数无偏差', maxMasked.q < 1e-5, `q=${fmt(maxMasked.q)}`);
    check('A→B: 被拖端 B 与零质量动态体基准一致（< 1e-5）', maxBBase < 1e-5, `max |dp|=${fmt(maxBBase)}`);
    const aLast = aMode1[FRAMES - 1];
    const aErrMax = Math.max(...aMode1.map((s) => s.err));
    check('A→B: B 被飞机沿 +X 拖动', aLast.B.p[0] > 9, `B.x=${fmt(aLast.B.p[0])}`);
    check('A→B: A 保持高度 y=10（不被吊物下拉）', near(aLast.A.p[1], 10, 1e-3), `A.y=${fmt(aLast.A.p[1])}`);
    check('A→B: 稳定段挂点误差受控（末帧 < 0.05，全程 < 0.2）', aLast.err < 0.05 && aErrMax < 0.2, `last=${fmt(aLast.err)} max=${fmt(aErrMax)}`);
    // 默认双向仍会相互影响
    const a0Last = aMode0[FRAMES - 1];
    check('默认 mode=0: 仍为双向（A 被 B 拉低且轨迹明显偏离无约束对照）', a0Last.A.p[1] < 9.5 && dist(a0Last.A.p, aControl[FRAMES - 1].A.p) > 1, `A0=${JSON.stringify(a0Last.A.p.map((x) => +x.toFixed(4)))}`);
    // B→A
    const bControl = await runBtoA(a, 'control');
    const bMode2 = await runBtoA(a, 'mode2');
    const bMode0 = await runBtoA(a, 'mode0');
    const bZero = await runBtoA(a, 'zeroB');
    let maxMaskedB = { p: 0, lv: 0, av: 0, q: 0 };
    let maxABase = 0;
    for (let i = 0; i < FRAMES; i++) {
        const d = maxFrameDiff(bMode2[i].B, bControl[i].B);
        for (const k of ['p', 'lv', 'av', 'q'])
            maxMaskedB[k] = Math.max(maxMaskedB[k], d[k]);
        maxABase = Math.max(maxABase, dist(bMode2[i].A.p, bZero[i].A.p));
    }
    check('B→A: 屏蔽端 B 与无约束对照逐帧一致（位置/速度/角速度误差 < 1e-5）', maxMaskedB.p < 1e-5 && maxMaskedB.lv < 1e-5 && maxMaskedB.av < 1e-5, JSON.stringify(maxMaskedB));
    check('B→A: B 四元数无偏差', maxMaskedB.q < 1e-5, `q=${fmt(maxMaskedB.q)}`);
    check('B→A: 被拖端 A 与零质量动态体基准一致（< 1e-5）', maxABase < 1e-5, `max |dp|=${fmt(maxABase)}`);
    const bLast = bMode2[FRAMES - 1];
    const bErrMax = Math.max(...bMode2.map((s) => s.err));
    check('B→A: A 被 B 沿 +X 拖动', bLast.A.p[0] > 8, `A.x=${fmt(bLast.A.p[0])}`);
    check('B→A: B 保持高度 y=6.75', near(bLast.B.p[1], 6.75, 1e-3), `B.y=${fmt(bLast.B.p[1])}`);
    check('B→A: 稳定段挂点误差受控（末帧 < 0.02，全程 < 0.05）', bLast.err < 0.02 && bErrMax < 0.05, `last=${fmt(bLast.err)} max=${fmt(bErrMax)}`);
    check('默认 mode=0: B→A 方向同样双向受影响', dist(bMode0[FRAMES - 1].B.p, bControl[FRAMES - 1].B.p) > 1e-3, `B0=${JSON.stringify(bMode0[FRAMES - 1].B.p.map((x) => +x.toFixed(4)))}`);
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
    console.log(fail === 0 ? `ALL ONE-WAY TESTS PASS (${pass})` : `FAILURES: ${fail} / ${pass + fail}`);
    process.exitCode = fail === 0 ? 0 : 1;
})();
