// 验证 20261218-1711 新产物中的 btLiftClosestNotMeConvexResultCallback。
// 用法：node verify-ccd-callback.js
'use strict';
const path = require('path');
const AMMO_DIR = process.env.AMMO_DIR || __dirname;
const OLD_DIR = 'P:/ammo-custom-build/20261215-1646';

let pass = 0;
let fail = 0;
function check(name, cond, detail) {
    if (cond) {
        pass++;
        console.log(`  [PASS] ${name}`);
    } else {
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

function vec(a, arr) {
    return new a.btVector3(arr[0], arr[1], arr[2]);
}

function makeWorld(a) {
    const config = new a.btDefaultCollisionConfiguration();
    const dispatcher = new a.btCollisionDispatcher(config);
    const broadphase = new a.btDbvtBroadphase();
    const solver = new a.btSequentialImpulseConstraintSolver();
    const world = new a.btDiscreteDynamicsWorld(dispatcher, broadphase, solver, config);
    world.setGravity(new a.btVector3(0, -10, 0));
    return {config, dispatcher, broadphase, solver, world};
}

function addBoxBody(a, w, opts) {
    const half = opts.half || [0.5, 0.5, 0.5];
    const pos = opts.pos || [0, 0, 0];
    const mass = opts.mass === undefined ? 0 : opts.mass;
    const flags = opts.flags === undefined ? 1 : opts.flags;
    const group = opts.group === undefined ? 1 : opts.group;
    const mask = opts.mask === undefined ? -1 : opts.mask;
    const shape = new a.btBoxShape(new a.btVector3(half[0], half[1], half[2]));
    const inertia = new a.btVector3(0, 0, 0);
    if (mass > 0) {
        shape.calculateLocalInertia(mass, inertia);
    }
    const t = new a.btTransform();
    t.setIdentity();
    t.setOrigin(new a.btVector3(pos[0], pos[1], pos[2]));
    const ms = new a.btDefaultMotionState(t);
    const info = new a.btRigidBodyConstructionInfo(mass, ms, shape, inertia);
    const body = new a.btRigidBody(info);
    body.setCollisionFlags(flags);
    body.setActivationState(4);
    w.world.addRigidBody(body, group, mask);
    return {body, shape, ms, info};
}

function addShapeBody(a, w, shape, opts) {
    const pos = opts.pos || [0, 0, 0];
    const mass = opts.mass === undefined ? 1 : opts.mass;
    const flags = opts.flags === undefined ? 0 : opts.flags;
    const group = opts.group === undefined ? 8 : opts.group;
    const mask = opts.mask === undefined ? 3 : opts.mask;
    const inertia = new a.btVector3(0, 0, 0);
    if (mass > 0) {
        shape.calculateLocalInertia(mass, inertia);
    }
    const t = new a.btTransform();
    t.setIdentity();
    t.setOrigin(new a.btVector3(pos[0], pos[1], pos[2]));
    const ms = new a.btDefaultMotionState(t);
    const info = new a.btRigidBodyConstructionInfo(mass, ms, shape, inertia);
    const body = new a.btRigidBody(info);
    body.setCollisionFlags(flags);
    body.setActivationState(4);
    w.world.addRigidBody(body, group, mask);
    return {body, shape, ms, info};
}

function makeTriMeshBox(a, half) {
    const tri = new a.btTriangleMesh(true, false);
    const h = half;
    const p = [
        [-h, -h, -h], [h, -h, -h], [h, h, -h], [-h, h, -h],
        [-h, -h, h], [h, -h, h], [h, h, h], [-h, h, h],
    ].map(v => new a.btVector3(v[0], v[1], v[2]));
    const idx = [
        0, 1, 2, 0, 2, 3, // -z
        4, 6, 5, 4, 7, 6, // +z
        0, 4, 5, 0, 5, 1, // -y
        3, 2, 6, 3, 6, 7, // +y
        0, 3, 7, 0, 7, 4, // -x
        1, 5, 6, 1, 6, 2, // +x
    ];
    for (let i = 0; i < idx.length; i += 3) {
        tri.addTriangle(p[idx[i]], p[idx[i + 1]], p[idx[i + 2]], false);
    }
    return tri;
}

function readCb(a, cb) {
    const hit = cb.hasHit();
    const frac = cb.m_closestHitFraction;
    let flags = -1;
    let hitPtr = 0;
    let normal = [0, 0, 0];
    let point = [0, 0, 0];
    if (hit) {
        const obj = cb.m_hitCollisionObject;
        flags = obj.getCollisionFlags();
        hitPtr = obj.ptr;
        const n = cb.m_hitNormalWorld;
        const p = cb.m_hitPointWorld;
        normal = [n.x(), n.y(), n.z()];
        point = [p.x(), p.y(), p.z()];
    }
    return {hit, frac, flags, hitPtr, normal, point};
}

function sweepNew(a, w, me, fromArr, toArr, group, mask, allowedPenetration) {
    const fromV = vec(a, fromArr);
    const toV = vec(a, toArr);
    const cb = new a.btLiftClosestNotMeConvexResultCallback(me.body, fromV, toV, w.dispatcher);
    cb.m_collisionFilterGroup = group;
    cb.m_collisionFilterMask = mask;
    cb.m_allowedPenetration = allowedPenetration || 0;
    const from = new a.btTransform();
    from.setIdentity();
    from.setOrigin(vec(a, fromArr));
    const to = new a.btTransform();
    to.setIdentity();
    to.setOrigin(vec(a, toArr));
    const sphere = new a.btSphereShape(0.5);
    w.world.convexSweepTest(sphere, from, to, cb, 0);
    const result = readCb(a, cb);
    a.destroy(sphere);
    a.destroy(from);
    a.destroy(to);
    a.destroy(cb);
    return result;
}

function sweepOld(a, w, fromArr, toArr, group, mask) {
    const fromV = vec(a, fromArr);
    const toV = vec(a, toArr);
    const cb = new a.ClosestConvexResultCallback(fromV, toV);
    cb.m_collisionFilterGroup = group;
    cb.m_collisionFilterMask = mask;
    const from = new a.btTransform();
    from.setIdentity();
    from.setOrigin(vec(a, fromArr));
    const to = new a.btTransform();
    to.setIdentity();
    to.setOrigin(vec(a, toArr));
    const sphere = new a.btSphereShape(0.5);
    w.world.convexSweepTest(sphere, from, to, cb, 0);
    const result = readCb(a, cb);
    a.destroy(sphere);
    a.destroy(from);
    a.destroy(to);
    a.destroy(cb);
    return result;
}

function buildScene(a) {
    const w = makeWorld(a);
    const ground = addBoxBody(a, w, {mass: 0, half: [20, 0.5, 20], pos: [0, -0.5, 0], flags: 1, group: 1, mask: -1});
    const me = addBoxBody(a, w, {mass: 1, half: [0.5, 0.5, 0.5], pos: [0, 0.9, 0], flags: 0, group: 8, mask: 3});
    const sensors = [0.05, 0.15, 0.25, 0.35].map(y => addBoxBody(a, w, {
        mass: 0, half: [2, 0.005, 2], pos: [0, y, 0], flags: 5, group: 16, mask: 12,
    }));
    return {w, ground, me, sensors};
}

async function testAmmo(label, factory) {
    console.log(`\n===== ${label} =====`);
    const a = await factory();

    check('class btLiftClosestNotMeConvexResultCallback exported', typeof a.btLiftClosestNotMeConvexResultCallback === 'function');
    check('btGImpactCollisionAlgorithm still exported', typeof a.btGImpactCollisionAlgorithm === 'function');
    if (typeof a.btLiftClosestNotMeConvexResultCallback !== 'function') {
        return;
    }

    const w0 = makeWorld(a);
    const me0 = addBoxBody(a, w0, {mass: 1, half: [0.5, 0.5, 0.5], pos: [0, 0.9, 0], flags: 0, group: 8, mask: 3});
    const fv = vec(a, [0, 0.9, 0]);
    const tv = vec(a, [0, -0.1, 0]);
    const probeCb = new a.btLiftClosestNotMeConvexResultCallback(me0.body, fv, tv, w0.dispatcher);
    check('default m_collisionFilterGroup = 1', probeCb.m_collisionFilterGroup === 1, String(probeCb.m_collisionFilterGroup));
    check('default m_collisionFilterMask = -1', probeCb.m_collisionFilterMask === -1, String(probeCb.m_collisionFilterMask));
    check('default m_closestHitFraction = 1', near(probeCb.m_closestHitFraction, 1), String(probeCb.m_closestHitFraction));
    check('default hasHit() = false', probeCb.hasHit() === false);
    check('default m_allowedPenetration = 0', near(probeCb.m_allowedPenetration, 0), String(probeCb.m_allowedPenetration));
    probeCb.m_allowedPenetration = 0.25;
    check('set m_allowedPenetration = 0.25', near(probeCb.m_allowedPenetration, 0.25), String(probeCb.m_allowedPenetration));
    a.destroy(probeCb);
    a.destroy(fv);
    a.destroy(tv);

    // 场景：ground + 4 个 flags5 sensor + 1 个 flags4 无响应物体
    const s = buildScene(a);
    const from = [0, 0.9, 0];
    const to = [0, -0.1, 0];

    // 1) 新回调 mask=3（不含 sensor 组）：命中 ground
    const r1 = sweepNew(a, s.w, s.me, from, to, 8, 3, 0);
    check('new cb mask=3: hasHit', r1.hit);
    check('new cb mask=3: hit ground (flags 1)', r1.flags === 1 && r1.hitPtr === s.ground.body.ptr, `flags=${r1.flags}`);
    check('new cb mask=3: fraction ≈ 0.4', near(r1.frac, 0.4, 1e-3), fmt(r1.frac));
    check('new cb mask=3: normal ≈ (0,1,0)', near(r1.normal[0], 0, 1e-3) && near(r1.normal[1], 1, 1e-3) && near(r1.normal[2], 0, 1e-3), JSON.stringify(r1.normal));
    check('new cb mask=3: point ≈ (0,0,0)', near(r1.point[0], 0, 2e-2) && near(r1.point[1], 0, 2e-2) && near(r1.point[2], 0, 2e-2), JSON.stringify(r1.point));

    // 2) 新回调 mask=19（含 group16 sensor + group2 flags4）：needsResponse 过滤后仍命中 ground
    const r2 = sweepNew(a, s.w, s.me, from, to, 8, 19, 0);
    check('new cb mask=19: skips sensor via needsResponse and hits ground', r2.hit && r2.flags === 1 && r2.hitPtr === s.ground.body.ptr && near(r2.frac, 0.4, 1e-3), `flags=${r2.flags} frac=${fmt(r2.frac)}`);

    // 3) 旧回调 mask=3：命中 ground；旧回调 mask=19：命中最近的 flags5 sensor
    const ro1 = sweepOld(a, s.w, from, to, 8, 3);
    check('old cb mask=3: hits ground fraction 0.4', ro1.hit && ro1.flags === 1 && near(ro1.frac, 0.4, 1e-3), `flags=${ro1.flags} frac=${fmt(ro1.frac)}`);
    const ro2 = sweepOld(a, s.w, from, to, 8, 19);
    check('old cb mask=19: hits nearest sensor (flags 5, frac < 0.2)', ro2.hit && ro2.flags === 5 && ro2.frac < 0.2, `flags=${ro2.flags} frac=${fmt(ro2.frac)}`);

    // 4) 新回调 mask=16（只含 sensor 组）：sensor 被 needsResponse 排除，ground 不配对 -> no hit
    const r3 = sweepNew(a, s.w, s.me, from, to, 8, 16, 0);
    check('new cb mask=16: no hit (sensor filtered, ground excluded by group)', r3.hit === false, `flags=${r3.flags} frac=${fmt(r3.frac)}`);

    // 5) flags=4 无响应物体：新回调忽略（即使掩码包含 group2），旧回调会命中它
    //    去掉 sensor 干扰：临时移走 sensors 不可能，直接用新回调 mask=2? 但那会排除 ground。
    //    用新世界只含 ground + flags4 body
    const w2 = makeWorld(a);
    const g2 = addBoxBody(a, w2, {mass: 0, half: [20, 0.5, 20], pos: [0, -0.5, 0], flags: 1, group: 1, mask: -1});
    const me2 = addBoxBody(a, w2, {mass: 1, half: [0.5, 0.5, 0.5], pos: [0, 0.9, 0], flags: 0, group: 8, mask: 3});
    const noResp = addBoxBody(a, w2, {mass: 0, half: [2, 0.005, 2], pos: [0, 0.3, 0], flags: 4, group: 2, mask: 12});
    const r4 = sweepNew(a, w2, me2, from, to, 8, 3, 0);
    check('new cb: flags=4 (NO_CONTACT_RESPONSE only) object skipped, hits ground', r4.hit && r4.flags === 1 && r4.hitPtr === g2.body.ptr && near(r4.frac, 0.4, 1e-3), `flags=${r4.flags} frac=${fmt(r4.frac)}`);
    const ro3 = sweepOld(a, w2, from, to, 8, 3);
    check('old cb: flags=4 object is hit by plain ClosestConvexResultCallback', ro3.hit && ro3.flags === 4 && ro3.hitPtr === noResp.body.ptr, `flags=${ro3.flags} frac=${fmt(ro3.frac)}`);

    // 6) 排除自身：mask=19 覆盖自身 group8/mask3；新回调不应报告 me 自身
    check('new cb excludes me itself (hit is not me)', r2.hit && r2.hitPtr !== s.me.body.ptr, `hitPtr=${r2.hitPtr} mePtr=${s.me.body.ptr}`);
    const ro4 = sweepOld(a, s.w, from, to, 8, 19);
    console.log(`  [info] old cb mask=19 hitPtr=${ro4.hitPtr} flags=${ro4.flags} frac=${fmt(ro4.frac)} (mePtr=${s.me.body.ptr})`);

    // 7) 代理球 sweep 对三种吊物形状（box / compound / GImpact）结果一致
    const w3 = makeWorld(a);
    const g3 = addBoxBody(a, w3, {mass: 0, half: [20, 0.5, 20], pos: [0, -0.5, 0], flags: 1, group: 1, mask: -1});
    const meSimple = addBoxBody(a, w3, {mass: 1, half: [0.5, 0.5, 0.5], pos: [0, 0.9, 0], flags: 0, group: 8, mask: 3});

    const compShape = new a.btCompoundShape();
    const cbox1 = new a.btBoxShape(new a.btVector3(0.25, 0.25, 0.25));
    const cbox2 = new a.btBoxShape(new a.btVector3(0.25, 0.25, 0.25));
    const ctf = new a.btTransform();
    ctf.setIdentity();
    ctf.setOrigin(new a.btVector3(0.3, 0, 0));
    const ctf2 = new a.btTransform();
    ctf2.setIdentity();
    compShape.addChildShape(ctf, cbox1);
    compShape.addChildShape(ctf2, cbox2);
    const meComp = addShapeBody(a, w3, compShape, {pos: [0, 0.9, 0], mass: 1, flags: 0, group: 8, mask: 3});

    a.btGImpactCollisionAlgorithm.prototype.registerAlgorithm(w3.dispatcher);
    const gtri = makeTriMeshBox(a, 0.5);
    const gShape = new a.btGImpactMeshShape(gtri);
    gShape.updateBound();
    const meGimp = addShapeBody(a, w3, gShape, {pos: [0, 0.9, 0], mass: 1, flags: 0, group: 8, mask: 3});

    const rBox = sweepNew(a, w3, meSimple, from, to, 8, 3, 0);
    const rComp = sweepNew(a, w3, meComp, from, to, 8, 3, 0);
    const rGimp = sweepNew(a, w3, meGimp, from, to, 8, 3, 0);
    check('proxy sweep: simple box hits ground fraction 0.4', rBox.hit && rBox.flags === 1 && rBox.hitPtr === g3.body.ptr && near(rBox.frac, 0.4, 1e-3), `frac=${fmt(rBox.frac)}`);
    check('proxy sweep: compound body hits ground fraction 0.4', rComp.hit && rComp.flags === 1 && rComp.hitPtr === g3.body.ptr && near(rComp.frac, 0.4, 1e-3), `frac=${fmt(rComp.frac)}`);
    check('proxy sweep: GImpact body hits ground fraction 0.4', rGimp.hit && rGimp.flags === 1 && rGimp.hitPtr === g3.body.ptr && near(rGimp.frac, 0.4, 1e-3), `frac=${fmt(rGimp.frac)}`);

    // 8) 内置 CCD 未被破坏：高速 box 仍被夹紧在地面上方
    const w4 = makeWorld(a);
    addBoxBody(a, w4, {mass: 0, half: [20, 0.5, 20], pos: [0, -0.5, 0], flags: 1, group: 1, mask: -1});
    const fast = addBoxBody(a, w4, {mass: 1, half: [0.5, 0.5, 0.5], pos: [0, 0.9, 0], flags: 0, group: 8, mask: 3});
    fast.body.setCcdMotionThreshold(0.01);
    fast.body.setCcdSweptSphereRadius(0.5);
    fast.body.setLinearVelocity(new a.btVector3(0, -60, 0));
    w4.world.stepSimulation(1 / 60, 1, 1 / 60);
    const p = fast.body.getWorldTransform().getOrigin();
    check('builtin CCD still clamps high-speed convex box (y ≈ 0.5)', near(p.y(), 0.5, 0.06), `y=${fmt(p.y())}`);

    // 9) 旧产物对照：新类不存在
    const oldA = await require(path.join(OLD_DIR, 'ammo.wasm.js'))();
    check('old build (20261215-1646) has no btLiftClosestNotMeConvexResultCallback', typeof oldA.btLiftClosestNotMeConvexResultCallback === 'undefined');
}

(async () => {
    try {
        await testAmmo('ammo.js (asm.js)', require(path.join(AMMO_DIR, 'ammo.js')));
        await testAmmo('ammo.wasm.js (wasm)', require(path.join(AMMO_DIR, 'ammo.wasm.js')));
    } catch (e) {
        console.error('ERROR', e);
        process.exit(2);
    }
    console.log(`\n===== SUMMARY =====\npass=${pass} fail=${fail}`);
    if (fail > 0) {
        process.exit(1);
    }
    console.log('ALL CCD CALLBACK VERIFY TESTS PASSED');
})();
