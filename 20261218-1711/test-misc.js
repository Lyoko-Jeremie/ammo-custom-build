'use strict';
Object.defineProperty(exports, "__esModule", { value: true });
// 杂项测试：角色控制器 / DebugDrawer / MotionState / 接触回调 /
// broadphase / manifold / indexed mesh / 碰撞算法
// 用法：node test-misc.js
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
function makeWorld(a) {
    const config = new a.btDefaultCollisionConfiguration();
    const dispatcher = new a.btCollisionDispatcher(config);
    const broadphase = new a.btDbvtBroadphase();
    const solver = new a.btSequentialImpulseConstraintSolver();
    const world = new a.btDiscreteDynamicsWorld(dispatcher, broadphase, solver, config);
    world.setGravity(new a.btVector3(0, -9.8, 0));
    return { world, config, dispatcher, broadphase, solver };
}
function addBox(a, world, pos, half = [1, 1, 1], mass = 0) {
    const shape = new a.btBoxShape(new a.btVector3(half[0], half[1], half[2]));
    const inertia = new a.btVector3(0, 0, 0);
    if (mass > 0)
        shape.calculateLocalInertia(mass, inertia);
    const t = identity(a);
    t.setOrigin(new a.btVector3(pos[0], pos[1], pos[2]));
    const motion = new a.btDefaultMotionState(t);
    const body = new a.btRigidBody(new a.btRigidBodyConstructionInfo(mass, motion, shape, inertia));
    world.addRigidBody(body);
    return body;
}
function miscTests(a) {
    console.log('  -- 杂项 --');
    const { world, dispatcher, broadphase, config } = makeWorld(a);
    check('btDebugDrawer（JSImplementation）', () => {
        addBox(a, world, [0, 0, 0], [1, 1, 1], 0);
        const dd = new a.DebugDrawer();
        let lines = 0;
        let points = 0;
        let warnings = 0;
        let mode = 1;
        dd.drawLine = function () { lines++; };
        dd.drawContactPoint = function () { points++; };
        dd.reportErrorWarning = function () { warnings++; };
        dd.draw3dText = function () { };
        dd.setDebugMode = function (m) { mode = m; };
        dd.getDebugMode = function () { return mode; };
        dd.setDebugMode(1);
        if (dd.getDebugMode() !== 1)
            throw new Error('debugMode');
        world.setDebugDrawer(dd);
        world.debugDrawWorld();
        if (world.getDebugDrawer() === null)
            throw new Error('getDebugDrawer');
        if (lines === 0)
            throw new Error('drawLine not called');
        return true;
    });
    check('btMotionState（JSImplementation）', () => {
        const ms = new a.MotionState();
        let sets = 0;
        ms.setWorldTransform = function (wt) {
            sets++;
            const t = a.wrapPointer(wt, a.btTransform);
            t.setIdentity();
        };
        ms.getWorldTransform = function () { };
        const shape = new a.btSphereShape(1);
        const inertia = new a.btVector3(0, 0, 0);
        const body = new a.btRigidBody(new a.btRigidBodyConstructionInfo(1, ms, shape, inertia));
        body.setWorldTransform(identity(a));
        world.addRigidBody(body);
        world.stepSimulation(1 / 60, 2);
        if (sets === 0)
            throw new Error('setWorldTransform not called');
        if (body.getMotionState() === null)
            throw new Error('motionState');
        return true;
    });
    check('btKinematicCharacterController', () => {
        const ghost = new a.btPairCachingGhostObject();
        ghost.setCollisionShape(new a.btCapsuleShape(0.5, 1));
        const gt = identity(a);
        gt.setOrigin(new a.btVector3(0, 2, 0));
        ghost.setWorldTransform(gt);
        world.addCollisionObject(ghost);
        const mesh = new a.btTriangleMesh();
        mesh.addTriangle(new a.btVector3(-0.5, 0, -0.5), new a.btVector3(0.5, 0, -0.5), new a.btVector3(0, 1, 0.5));
        const convex = new a.btConvexTriangleMeshShape(mesh);
        const ch = new a.btKinematicCharacterController(ghost, convex, 0.5, 1);
        ch.setUpAxis(1);
        ch.setWalkDirection(new a.btVector3(1, 0, 0));
        ch.setVelocityForTimeInterval(new a.btVector3(1, 0, 0), 0.5);
        ch.setFallSpeed(10);
        ch.setJumpSpeed(5);
        ch.setMaxJumpHeight(1.5);
        ch.setGravity(9.8);
        ch.setMaxSlope(0.7);
        ch.setUpInterpolate(true);
        ch.setUseGhostSweepTest(true);
        ch.warp(new a.btVector3(0, 3, 0));
        if (Math.abs(ch.getGravity() - 9.8) > 1e-4)
            throw new Error('gravity');
        if (Math.abs(ch.getMaxSlope() - 0.7) > 1e-4)
            throw new Error('maxSlope');
        if (ch.getGhostObject() === null)
            throw new Error('ghost');
        if (typeof ch.canJump() !== 'boolean')
            throw new Error('canJump');
        if (typeof ch.onGround() !== 'boolean')
            throw new Error('onGround');
        ch.jump();
        ch.preStep(world);
        ch.playerStep(world, 1 / 60);
        world.addAction(ch);
        world.stepSimulation(1 / 60, 2);
        world.removeAction(ch);
        world.removeCollisionObject(ghost);
        return true;
    });
    check('接触回调 setContactAddedCallback/Processed/Destroyed', () => {
        const b1 = addBox(a, world, [0, 0, 0], [1, 1, 1], 1);
        const b2 = addBox(a, world, [1.5, 0, 0], [1, 1, 1], 1);
        // gContactAddedCallback 只在 body 设置了 CF_CUSTOM_MATERIAL_CALLBACK(8) 时触发
        b1.setCollisionFlags(b1.getCollisionFlags() | 8);
        let added = 0;
        let processed = 0;
        let destroyed = 0;
        const fnAdded = a.addFunction(function () { added++; return 0; }, 'iiiiiiii');
        const fnProcessed = a.addFunction(function () { processed++; return 0; }, 'iiii');
        const fnDestroyed = a.addFunction(function () { destroyed++; return 0; }, 'ii');
        world.setContactAddedCallback(fnAdded);
        world.setContactProcessedCallback(fnProcessed);
        world.setContactDestroyedCallback(fnDestroyed);
        for (let i = 0; i < 5; i++)
            world.stepSimulation(1 / 60, 2);
        world.setContactAddedCallback(0);
        world.setContactProcessedCallback(0);
        world.setContactDestroyedCallback(0);
        a.removeFunction(fnAdded);
        a.removeFunction(fnProcessed);
        a.removeFunction(fnDestroyed);
        if (added === 0)
            throw new Error('contact added not called');
        if (processed === 0)
            throw new Error('contact processed not called');
        // destroyed 只在 manifold 被移除时触发，不强制要求
        world.removeRigidBody(b1);
        world.removeRigidBody(b2);
        return true;
    });
    check('btPersistentManifold / btManifoldPoint', () => {
        const b1 = addBox(a, world, [0, 0, 0], [1, 1, 1], 1);
        const b2 = addBox(a, world, [1.2, 0, 0], [1, 1, 1], 1);
        for (let i = 0; i < 5; i++)
            world.stepSimulation(1 / 60, 2);
        if (dispatcher.getNumManifolds() === 0)
            throw new Error('no manifolds');
        const m = dispatcher.getManifoldByIndexInternal(0);
        if (m.getBody0() === null || m.getBody1() === null)
            throw new Error('bodies');
        if (m.getNumContacts() === 0)
            throw new Error('no contacts');
        const cp = m.getContactPoint(0);
        if (typeof cp.getDistance() !== 'number')
            throw new Error('distance');
        if (typeof cp.getAppliedImpulse() !== 'number')
            throw new Error('appliedImpulse');
        if (cp.getPositionWorldOnA() === null || cp.getPositionWorldOnB() === null)
            throw new Error('positions');
        if (cp.get_m_normalWorldOnB() === null)
            throw new Error('normal');
        if (cp.get_m_localPointA() === null || cp.get_m_localPointB() === null)
            throw new Error('localPoints');
        world.removeRigidBody(b1);
        world.removeRigidBody(b2);
        return true;
    });
    check('btBroadphaseInterface / btOverlappingPairCache', () => {
        const pc = world.getBroadphase().getOverlappingPairCache();
        if (pc === null)
            throw new Error('pairCache');
        if (typeof pc.getNumOverlappingPairs() !== 'number')
            throw new Error('numPairs');
        const ghostCb = new a.btGhostPairCallback();
        pc.setInternalGhostPairCallback(ghostCb);
        return true;
    });
    check('btCollisionObjectWrapper（contact 回调参数）', () => {
        let wrapperOk = false;
        const cb = new a.ConcreteContactResultCallback();
        cb.addSingleResult = function (cp, w0, p0, i0, w1, p1, i1) {
            const wrap = typeof w0 === 'object' ? w0 : a.wrapPointer(w0, a.btCollisionObjectWrapper);
            if (wrap.getWorldTransform() !== null && wrap.getCollisionObject() !== null && wrap.getCollisionShape() !== null) {
                wrapperOk = true;
            }
            return 0;
        };
        const b1 = addBox(a, world, [0, 0, 0], [1, 1, 1], 1);
        const b2 = addBox(a, world, [1.5, 0, 0], [1, 1, 1], 1);
        world.contactPairTest(b1, b2, cb);
        if (!wrapperOk)
            throw new Error('wrapper methods');
        world.removeRigidBody(b1);
        world.removeRigidBody(b2);
        return true;
    });
    check('btIndexedMesh / btIndexedMeshArray', () => {
        const mesh = new a.btTriangleMesh();
        mesh.addTriangle(new a.btVector3(0, 0, 0), new a.btVector3(1, 0, 0), new a.btVector3(0, 1, 0));
        const arr = mesh.getIndexedMeshArray();
        if (arr.size() === 0)
            throw new Error('size');
        const im = arr.at(0);
        if (typeof im.get_m_numTriangles() !== 'number')
            throw new Error('numTriangles');
        mesh.setScaling(new a.btVector3(2, 2, 2));
        return true;
    });
    check('btCollisionAlgorithmConstructionInfo / btGImpactCollisionAlgorithm', () => {
        const ci = new a.btCollisionAlgorithmConstructionInfo();
        if (ci.get_m_dispatcher1() === null)
            throw new Error('dispatcher1');
        new a.btCollisionAlgorithmConstructionInfo(dispatcher, 0);
        // static 方法在 binder 中挂到原型上，且保留原始导出符号
        if (typeof a.btGImpactCollisionAlgorithm.prototype.registerAlgorithm !== 'function') {
            throw new Error('registerAlgorithm missing');
        }
        if (typeof a._emscripten_bind_btGImpactCollisionAlgorithm_registerAlgorithm_1 !== 'function') {
            throw new Error('registerAlgorithm symbol missing');
        }
        if (dispatcher.getNumManifolds() < 0)
            throw new Error('dispatcher');
        if (config === null)
            throw new Error('config');
        return true;
    });
}
(async () => {
    try {
        const asmFactory = require(path.join(ammoDir, 'ammo.js'));
        console.log('\n== ammo.js (asm.js) ==');
        miscTests(await asmFactory());
        const wasmFactory = require(path.join(ammoDir, 'ammo.wasm.js'));
        console.log('\n== ammo.wasm.js (wasm) ==');
        miscTests(await wasmFactory());
    }
    catch (e) {
        console.error(e && e.stack ? e.stack : e);
        fail++;
    }
    console.log(fail === 0 ? `ALL MISC TESTS PASS (${pass})` : `FAILURES: ${fail} / ${pass + fail}`);
    process.exitCode = fail === 0 ? 0 : 1;
})();
