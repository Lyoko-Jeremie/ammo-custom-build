'use strict';
Object.defineProperty(exports, "__esModule", { value: true });
// 新增 IDL 绑定冒烟测试（P0 批次：形状/数学/世界/刚体）
// 用法：node test-new-api.js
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
function createWorld(a) {
    const config = new a.btDefaultCollisionConfiguration();
    const dispatcher = new a.btCollisionDispatcher(config);
    const broadphase = new a.btDbvtBroadphase();
    const solver = new a.btSequentialImpulseConstraintSolver();
    return new a.btDiscreteDynamicsWorld(dispatcher, broadphase, solver, config);
}
function testModule(label, a) {
    console.log(`\n== ${label} ==`);
    // --- btCollisionShape 新增 ---
    const box = new a.btBoxShape(new a.btVector3(1, 2, 3));
    check('shape.getName 返回字符串', typeof box.getName() === 'string', `got ${typeof box.getName()}`);
    check('shape.isPolyhedral', box.isPolyhedral() === true);
    check('shape.getContactBreakingThreshold', box.getContactBreakingThreshold(0.02) > 0);
    // --- btTransform.invXform ---
    const tf = new a.btTransform();
    tf.setIdentity();
    const vin = new a.btVector3(1, 2, 3);
    const vout = tf.invXform(vin);
    check('transform.invXform identity', Math.abs(vout.x() - 1) < 1e-5 && Math.abs(vout.z() - 3) < 1e-5, `got ${vout.x()},${vout.y()},${vout.z()}`);
    // --- btQuaternion 新增 ---
    const q = new a.btQuaternion(0, 0, 0, 1);
    q.setEuler(0, 0, 0);
    check('quaternion.setEuler + getW', Math.abs(q.getW() - 1) < 1e-5, `w=${q.getW()}`);
    const q2 = new a.btQuaternion(0, 0, 0, 1);
    const far = q.farthest(q2);
    const near = q.nearest(q2);
    check('quaternion.farthest', far instanceof a.btQuaternion);
    check('quaternion.nearest', near instanceof a.btQuaternion);
    // --- btCompoundShape 新增 ---
    const comp = new a.btCompoundShape();
    const child = new a.btBoxShape(new a.btVector3(1, 1, 1));
    const tr = new a.btTransform();
    tr.setIdentity();
    tr.setOrigin(new a.btVector3(2, 0, 0));
    comp.addChildShape(tr, child);
    const ct = comp.getChildTransform(0);
    check('compound.getChildTransform', Math.abs(ct.getOrigin().x() - 2) < 1e-5, `x=${ct.getOrigin().x()}`);
    comp.recalculateLocalAabb();
    check('compound.getUpdateRevision', typeof comp.getUpdateRevision() === 'number');
    // --- btConvexHullShape 新增 ---
    const hull = new a.btConvexHullShape();
    [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((p) => hull.addPoint(new a.btVector3(p[0], p[1], p[2]), true));
    hull.initializePolyhedralFeatures(0);
    check('hull.getNumPoints', hull.getNumPoints() === 4, `got ${hull.getNumPoints()}`);
    check('hull.getNumEdges', hull.getNumEdges() > 0, `got ${hull.getNumEdges()}`);
    // Bullet 2.82 的 btConvexHullShape::getNumPlanes() 恒为 0、isInside() 是 btAssert(0)+false
    check('hull.getNumPlanes', typeof hull.getNumPlanes() === 'number', `got ${hull.getNumPlanes()}`);
    const vtx = new a.btVector3();
    hull.getVertex(0, vtx);
    check('hull.getVertex', typeof vtx.x() === 'number');
    const pa = new a.btVector3();
    const pb = new a.btVector3();
    hull.getEdge(0, pa, pb);
    check('hull.getEdge', typeof pa.x() === 'number' && typeof pb.x() === 'number');
    const sp = hull.getScaledPoint(0);
    check('hull.getScaledPoint', sp instanceof a.btVector3);
    check('hull.isInside', typeof hull.isInside(new a.btVector3(0.25, 0.25, 0.25), 0.01) === 'boolean');
    // --- btBvhTriangleMeshShape 新增 ---
    const mesh = new a.btTriangleMesh();
    mesh.addTriangle(new a.btVector3(0, 0, 0), new a.btVector3(1, 0, 0), new a.btVector3(0, 1, 0));
    mesh.addTriangle(new a.btVector3(0, 0, 0), new a.btVector3(0, 1, 0), new a.btVector3(0, 0, 1));
    const bvh = new a.btBvhTriangleMeshShape(mesh, true, true);
    check('bvh.usesQuantizedAabbCompression', bvh.usesQuantizedAabbCompression() === true);
    check('bvh.getOwnsBvh', typeof bvh.getOwnsBvh() === 'boolean');
    bvh.buildOptimizedBvh();
    bvh.refitTree(new a.btVector3(-1, -1, -1), new a.btVector3(1, 1, 1));
    bvh.partialRefitTree(new a.btVector3(-1, -1, -1), new a.btVector3(1, 1, 1));
    check('bvh.build/refit/partialRefit 未抛异常', true);
    // --- btDiscreteDynamicsWorld 新增 ---
    const world = createWorld(a);
    check('world.getCollisionWorld', world.getCollisionWorld() !== null);
    world.applyGravity();
    world.clearForces();
    world.setNumTasks(1);
    world.synchronizeMotionStates();
    world.setSynchronizeAllMotionStates(true);
    check('world.getSynchronizeAllMotionStates', world.getSynchronizeAllMotionStates() === true);
    check('world.getLatencyMotionStateInterpolation', typeof world.getLatencyMotionStateInterpolation() === 'boolean');
    // --- btRigidBody 新增 ---
    const shape = new a.btBoxShape(new a.btVector3(1, 1, 1));
    const inertia = new a.btVector3(0, 0, 0);
    shape.calculateLocalInertia(1, inertia);
    const motion = new a.btDefaultMotionState();
    const ci = new a.btRigidBodyConstructionInfo(1, motion, shape, inertia);
    const body = new a.btRigidBody(ci);
    const newT = new a.btTransform();
    newT.setIdentity();
    newT.setOrigin(new a.btVector3(3, 4, 5));
    body.proceedToTransform(newT);
    check('body.proceedToTransform', Math.abs(body.getCenterOfMassTransform().getOrigin().x() - 3) < 1e-5, `x=${body.getCenterOfMassTransform().getOrigin().x()}`);
    check('body.computeImpulseDenominator', body.computeImpulseDenominator(new a.btVector3(0, 0, 0), new a.btVector3(0, 1, 0)) > 0);
}
(async () => {
    try {
        const asmFactory = require(path.join(ammoDir, 'ammo.js'));
        await testModule('ammo.js (asm.js)', await asmFactory());
        const wasmFactory = require(path.join(ammoDir, 'ammo.wasm.js'));
        await testModule('ammo.wasm.js (wasm)', await wasmFactory());
    }
    catch (e) {
        console.error(e && e.stack ? e.stack : e);
        fail++;
    }
    console.log(fail === 0 ? `ALL NEW API TESTS PASS (${pass})` : `FAILURES: ${fail} / ${pass + fail}`);
    process.exitCode = fail === 0 ? 0 : 1;
})();
