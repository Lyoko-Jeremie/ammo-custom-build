'use strict';
Object.defineProperty(exports, "__esModule", { value: true });
// 软体（btSoftBody / btSoftRigidDynamicsWorld / btSoftBodyHelpers）测试
// 用法：node test-softbody.js
const path = require('path');
const ammoDir = process.env.AMMO_DIR || __dirname;
let pass = 0;
let fail = 0;
function check(name, fn) {
    try {
        const ok = fn();
        if (ok === false)
            throw new Error('assertion returned false');
        pass++;
        console.log(`  [PASS] ${name}`);
    }
    catch (e) {
        fail++;
        console.log(`  [FAIL] ${name} — ${e && e.message ? e.message : e}`);
    }
}
function identity(a) {
    const t = new a.btTransform();
    t.setIdentity();
    return t;
}
function softWorld(a) {
    const config = new a.btSoftBodyRigidBodyCollisionConfiguration();
    const dispatcher = new a.btCollisionDispatcher(config);
    const broadphase = new a.btDbvtBroadphase();
    const solver = new a.btSequentialImpulseConstraintSolver();
    const world = new a.btSoftRigidDynamicsWorld(dispatcher, broadphase, solver, config, new a.btDefaultSoftBodySolver());
    world.setGravity(new a.btVector3(0, -10, 0));
    return { world, config, dispatcher, broadphase, solver };
}
function softTests(a) {
    const { world, dispatcher, broadphase } = softWorld(a);
    const info = world.getWorldInfo();
    check('btSoftRigidDynamicsWorld 构造与 worldInfo', () => {
        if (info === null)
            throw new Error('worldInfo');
        info.set_m_broadphase(broadphase);
        info.set_m_dispatcher(dispatcher);
        info.set_m_gravity(new a.btVector3(0, -10, 0));
        info.set_air_density(1.2);
        info.set_water_density(1000);
        info.set_water_offset(0);
        info.set_m_maxDisplacement(0.1);
        info.set_water_normal(new a.btVector3(0, 1, 0));
        if (Math.abs(info.get_air_density() - 1.2) > 1e-4)
            throw new Error('air_density');
        if (!(info.get_m_gravity().y() < 0))
            throw new Error('gravity');
        if (info.get_m_broadphase() === null)
            throw new Error('broadphase');
        if (info.get_m_dispatcher() === null)
            throw new Error('dispatcher');
        if (world.getSoftBodyArray().size() !== 0)
            throw new Error('empty array');
        return true;
    });
    const helpers = new a.btSoftBodyHelpers();
    check('btSoftBodyHelpers.CreateRope', () => {
        const rope = helpers.CreateRope(info, new a.btVector3(0, 10, 0), new a.btVector3(0, 0, 0), 10, 2);
        if (rope === null || rope.ptr === 0)
            throw new Error('rope null');
        if (!(rope.m_nodes.size() >= 10))
            throw new Error(`nodes ${rope.m_nodes.size()}`);
        const n0 = rope.m_nodes.at(0);
        if (typeof n0.get_m_x().x() !== 'number')
            throw new Error('node x');
        world.addSoftBody(rope, 1, -1);
        if (world.getSoftBodyArray().size() !== 1)
            throw new Error('soft array size');
        for (let i = 0; i < 3; i++)
            world.stepSimulation(1 / 60, 2);
        world.removeSoftBody(rope);
        if (world.getSoftBodyArray().size() !== 0)
            throw new Error('removeSoftBody');
        return true;
    });
    check('btSoftBodyHelpers.CreatePatch', () => {
        const patch = helpers.CreatePatch(info, new a.btVector3(-1, 5, -1), new a.btVector3(1, 5, -1), new a.btVector3(-1, 5, 1), new a.btVector3(1, 5, 1), 3, 3, 1, true);
        if (patch === null || patch.ptr === 0)
            throw new Error('patch null');
        if (!(patch.m_faces.size() > 0))
            throw new Error('faces');
        const f0 = patch.m_faces.at(0);
        if (typeof f0.get_m_normal().y() !== 'number')
            throw new Error('face normal');
        return true;
    });
    check('btSoftBodyHelpers.CreateEllipsoid', () => {
        const ell = helpers.CreateEllipsoid(info, new a.btVector3(0, 5, 0), new a.btVector3(1, 1, 1), 5);
        if (ell === null || ell.ptr === 0)
            throw new Error('ellipsoid null');
        if (!(ell.m_nodes.size() > 0))
            throw new Error('nodes');
        return true;
    });
    check('btSoftBodyHelpers.CreateFromConvexHull', () => {
        // 只传一个顶点的指针 + nvertices=1，验证接口可调用
        const hull = helpers.CreateFromConvexHull(info, new a.btVector3(0, 0, 0), 1, true);
        if (hull === null || hull.ptr === 0)
            throw new Error('hull null');
        return true;
    });
    check('btSoftBody 材质/节点/链接/面/四面体', () => {
        const rope = helpers.CreateRope(info, new a.btVector3(0, 10, 0), new a.btVector3(0, 0, 0), 5, 0);
        const mat = rope.appendMaterial();
        if (mat === null)
            throw new Error('material');
        if (!(rope.m_materials.size() >= 1))
            throw new Error('materials');
        rope.appendNode(new a.btVector3(0, 10, 0), 1);
        if (!(rope.m_nodes.size() >= 6))
            throw new Error('appendNode');
        rope.appendLink(0, 1, mat, true);
        if (!rope.checkLink(0, 1))
            throw new Error('checkLink');
        rope.appendFace(0, 1, 2, mat);
        if (!rope.checkFace(0, 1, 2))
            throw new Error('checkFace');
        rope.appendTetra(0, 1, 2, 3, mat);
        const cfg = rope.m_cfg;
        cfg.set_kVCF(0.5);
        cfg.set_kDP(0.1);
        cfg.set_timescale(1);
        cfg.set_viterations(1);
        if (typeof cfg.get_kVCF() !== 'number')
            throw new Error('cfg');
        return true;
    });
    check('btSoftBody 质量/变换/力/簇', () => {
        const rope = helpers.CreateRope(info, new a.btVector3(0, 10, 0), new a.btVector3(0, 0, 0), 5, 0);
        if (!(rope.getTotalMass() > 0))
            throw new Error('totalMass');
        rope.setTotalMass(2);
        if (Math.abs(rope.getTotalMass() - 2) > 1e-3)
            throw new Error(`setTotalMass ${rope.getTotalMass()}`);
        rope.setMass(0, 0.5);
        rope.addForce(new a.btVector3(0, 1, 0));
        rope.addAeroForceToNode(new a.btVector3(0, 1, 0), 0);
        rope.translate(new a.btVector3(0, 1, 0));
        const q = new a.btQuaternion(0, 0, 0, 1);
        rope.rotate(q);
        rope.scale(new a.btVector3(2, 2, 2));
        const t = identity(a);
        t.setOrigin(new a.btVector3(1, 2, 3));
        rope.transform(t);
        rope.generateBendingConstraints(2);
        rope.generateClusters(4);
        rope.setRestLengthScale(1.1);
        if (typeof rope.getRestLengthScale() !== 'number')
            throw new Error('restLengthScale');
        const up = rope.upcast();
        if (up === null)
            throw new Error('upcast');
        return true;
    });
    check('btSoftBody.appendAnchor 与刚体锚定', () => {
        const rope = helpers.CreateRope(info, new a.btVector3(0, 10, 0), new a.btVector3(0, 0, 0), 5, 0);
        const shape = new a.btBoxShape(new a.btVector3(1, 1, 1));
        const inertia = new a.btVector3(0, 0, 0);
        const motion = new a.btDefaultMotionState(identity(a));
        const ci = new a.btRigidBodyConstructionInfo(0, motion, shape, inertia);
        const body = new a.btRigidBody(ci);
        world.addRigidBody(body);
        rope.appendAnchor(0, body, true, 1);
        if (!(rope.m_anchors.size() >= 1))
            throw new Error('anchors');
        const anchor = rope.m_anchors.at(0);
        if (anchor.get_m_body() === null)
            throw new Error('anchor body');
        if (typeof anchor.get_m_influence() !== 'number')
            throw new Error('influence');
        rope.m_anchors.clear();
        if (rope.m_anchors.size() !== 0)
            throw new Error('anchors clear');
        return true;
    });
    check('btSoftBody 作为碰撞对象', () => {
        const rope = helpers.CreateRope(info, new a.btVector3(0, 10, 0), new a.btVector3(0, 0, 0), 5, 0);
        if (rope.getCollisionShape() === null)
            throw new Error('shape');
        rope.setFriction(0.5);
        if (Math.abs(rope.getFriction() - 0.5) > 1e-4)
            throw new Error('friction');
        rope.setRestitution(0.1);
        if (Math.abs(rope.getRestitution() - 0.1) > 1e-4)
            throw new Error('restitution');
        return true;
    });
}
(async () => {
    try {
        const asmFactory = require(path.join(ammoDir, 'ammo.js'));
        console.log('\n== ammo.js (asm.js) ==');
        softTests(await asmFactory());
        const wasmFactory = require(path.join(ammoDir, 'ammo.wasm.js'));
        console.log('\n== ammo.wasm.js (wasm) ==');
        softTests(await wasmFactory());
    }
    catch (e) {
        console.error(e && e.stack ? e.stack : e);
        fail++;
    }
    console.log(fail === 0 ? `ALL SOFTBODY TESTS PASS (${pass})` : `FAILURES: ${fail} / ${pass + fail}`);
    process.exitCode = fail === 0 ? 0 : 1;
})();
