'use strict';
Object.defineProperty(exports, "__esModule", { value: true });
// Bullet DNA / BVH wasm C API 冒烟测试
// 用法：node test-dna.js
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
    const world = new a.btDiscreteDynamicsWorld(dispatcher, broadphase, solver, config);
    world.setGravity(new a.btVector3(0, -9.8, 0));
    return world;
}
function writeWith(a, fn) {
    const w = a._ammo_dna_writer_create();
    a._ammo_dna_writer_start(w);
    fn(w);
    a._ammo_dna_writer_finish(w);
    const ptr = a._ammo_dna_writer_buffer(w);
    const size = a._ammo_dna_writer_size(w);
    const bytes = a.HEAPU8.slice(ptr, ptr + size);
    a._ammo_dna_writer_destroy(w);
    return bytes;
}
function readWith(a, bytes) {
    const r = a._ammo_dna_reader_create();
    const p = a._ammo_dna_alloc(bytes.length);
    a.HEAPU8.set(bytes, p);
    const ok = a._ammo_dna_reader_load(r, p, bytes.length);
    a._ammo_dna_free(p);
    const result = {
        ok,
        handle: r,
        numShapes: a._ammo_dna_reader_num_shapes(r),
        numBodies: a._ammo_dna_reader_num_bodies(r),
        numConstraints: ok ? a._ammo_dna_reader_num_constraints(r) : 0,
        shapePtr: ok ? a._ammo_dna_reader_shape(r, 0) : 0,
        bodyPtr: ok ? a._ammo_dna_reader_body(r, 0) : 0,
        constraintPtr: (i) => (ok ? a._ammo_dna_reader_constraint(r, i) : 0),
        destroy: () => a._ammo_dna_reader_destroy(r),
    };
    return result;
}
async function testAmmo(label, factory) {
    console.log(`=== ${label} ===`);
    const a = await factory();
    // 1. 单 shape 往返
    {
        const shape = new a.btBoxShape(new a.btVector3(1, 1, 1));
        const bytes = writeWith(a, (w) => a._ammo_dna_writer_write_shape(w, shape.ptr));
        check('shape: DNA 头为 BULLET', Buffer.from(bytes.slice(0, 6)).toString('latin1') === 'BULLET');
        const r = readWith(a, bytes);
        check('shape: load', r.ok === 1);
        check('shape: 1 个 shape', r.numShapes === 1, `got ${r.numShapes}`);
        const s = a.wrapPointer(r.shapePtr, a.btBoxShape);
        const inertia = new a.btVector3(0, 0, 0);
        s.calculateLocalInertia(2, inertia);
        check('shape: box 惯量还原', Math.abs(inertia.x() - 4 / 3) < 1e-3, `x=${inertia.x()}`);
        r.destroy();
    }
    // 2. 单 body 往返（shape 必须先写）
    {
        const shape = new a.btSphereShape(0.5);
        const info = new a.btRigidBodyConstructionInfo(2, new a.btDefaultMotionState(), shape, new a.btVector3(0, 0, 0));
        const body = new a.btRigidBody(info);
        const bytes = writeWith(a, (w) => a._ammo_dna_writer_write_body(w, body.ptr));
        const r = readWith(a, bytes);
        check('body: load', r.ok === 1);
        check('body: 1 个 body', r.numBodies === 1, `got ${r.numBodies}`);
        const rb = a.wrapPointer(r.bodyPtr, a.btRigidBody);
        check('body: invMass 还原', Math.abs(rb.getInvMass() - 0.5) < 1e-5, `invMass=${rb.getInvMass()}`);
        r.destroy();
    }
    // 3. compound 往返（children 自动递归）
    {
        const compound = new a.btCompoundShape();
        const child = new a.btBoxShape(new a.btVector3(0.5, 0.5, 0.5));
        const tr = new a.btTransform();
        tr.setIdentity();
        tr.setOrigin(new a.btVector3(1, 0, 0));
        compound.addChildShape(tr, child);
        const bytes = writeWith(a, (w) => a._ammo_dna_writer_write_compound(w, compound.ptr));
        const r = readWith(a, bytes);
        check('compound: load', r.ok === 1);
        const c = a.wrapPointer(r.shapePtr, a.btCompoundShape);
        check('compound: 1 个 child', c.getNumChildShapes() === 1, `got ${c.getNumChildShapes()}`);
        r.destroy();
    }
    // 4. scene 往返
    {
        const world = createWorld(a);
        const shape = new a.btBoxShape(new a.btVector3(0.5, 0.5, 0.5));
        const info = new a.btRigidBodyConstructionInfo(1, new a.btDefaultMotionState(), shape, new a.btVector3(0, 0, 0));
        const body = new a.btRigidBody(info);
        world.addRigidBody(body);
        const bytes = writeWith(a, (w) => a._ammo_dna_writer_write_scene(w, world.ptr, 0));
        const r = readWith(a, bytes);
        check('scene: load', r.ok === 1);
        check('scene: body 数 >= 1', r.numBodies >= 1, `got ${r.numBodies}`);
        r.destroy();
    }
    // 5. BVH 原地序列化
    {
        const v = (x, y, z) => new a.btVector3(x, y, z);
        const mesh = new a.btTriangleMesh();
        mesh.addTriangle(v(0, 0, 0), v(1, 0, 0), v(0, 1, 0), false);
        mesh.addTriangle(v(1, 0, 0), v(1, 1, 0), v(0, 1, 0), false);
        const shape = new a.btBvhTriangleMeshShape(mesh, true, true);
        const size = a._ammo_bvh_size(shape.ptr);
        check('bvh: size > 0', size > 0, `size=${size}`);
        const buf = a._ammo_dna_alloc(size);
        const ok = a._ammo_bvh_serialize(shape.ptr, buf, size);
        check('bvh: serialize', ok === 1);
        const bvhPtr = a._ammo_bvh_deserialize(buf, size);
        check('bvh: deserialize 返回 buffer 内指针', bvhPtr === buf, `buf=${buf} bvh=${bvhPtr}`);
        const mesh2 = new a.btTriangleMesh();
        mesh2.addTriangle(v(0, 0, 0), v(1, 0, 0), v(0, 1, 0), false);
        mesh2.addTriangle(v(1, 0, 0), v(1, 1, 0), v(0, 1, 0), false);
        const shape2 = new a.btBvhTriangleMeshShape(mesh2, true, false);
        const attached = a._ammo_bvh_to_shape(shape2.ptr, bvhPtr);
        check('bvh: attach 到 buildBvh=false 的 shape', attached === 1);
        check('bvh: shape 可读回 bvh', a._ammo_bvh_from_shape(shape2.ptr) === bvhPtr);
        a._ammo_dna_free(buf);
    }
    // 6. scene + P2P constraint 往返（flags bit0）
    {
        const world = createWorld(a);
        const mkBody = () => {
            const shape = new a.btBoxShape(new a.btVector3(0.5, 0.5, 0.5));
            const info = new a.btRigidBodyConstructionInfo(1, new a.btDefaultMotionState(), shape, new a.btVector3(0, 0, 0));
            const body = new a.btRigidBody(info);
            world.addRigidBody(body);
            return body;
        };
        const bodyA = mkBody();
        const bodyB = mkBody();
        const p2p = new a.btPoint2PointConstraint(bodyA, bodyB, new a.btVector3(0, 1, 0), new a.btVector3(0, -1, 0));
        p2p.setOneWayMode(1);
        check('constraint: 序列化前单向模式为 1', p2p.getOneWayMode() === 1, `got ${p2p.getOneWayMode()}`);
        world.addConstraint(p2p, true);
        const bytes = writeWith(a, (w) => a._ammo_dna_writer_write_scene(w, world.ptr, 1));
        const r = readWith(a, bytes);
        check('constraint: load', r.ok === 1);
        check('constraint: 1 个 constraint', r.numConstraints === 1, `got ${r.numConstraints}`);
        const cPtr = r.constraintPtr(0);
        check('constraint: 指针非空', cPtr !== 0);
        if (cPtr) {
            const c = a.wrapPointer(cPtr, a.btPoint2PointConstraint);
            const pA = c.getPivotInA();
            const pB = c.getPivotInB();
            check('constraint: pivotInA 还原', Math.abs(pA.y() - 1) < 1e-5, `y=${pA.y()}`);
            check('constraint: pivotInB 还原', Math.abs(pB.y() + 1) < 1e-5, `y=${pB.y()}`);
            check('constraint: 反序列化后单向模式默认 0（DNA 不持久化）', c.getOneWayMode() === 0, `got ${c.getOneWayMode()}`);
            // 用法 1：不传 world，读回后手动加进另一个 world
            const world2 = createWorld(a);
            world2.addConstraint(c, true);
            check('constraint: 手动 addConstraint 成功', world2.getNumConstraints() === 1);
        }
        r.destroy();
        // 用法 2：reader_create_with_world，load 时自动挂到 world
        const world3 = createWorld(a);
        const r2 = a._ammo_dna_reader_create_with_world(world3.ptr);
        const p = a._ammo_dna_alloc(bytes.length);
        a.HEAPU8.set(bytes, p);
        const ok2 = a._ammo_dna_reader_load(r2, p, bytes.length);
        a._ammo_dna_free(p);
        check('constraint: with_world load', ok2 === 1);
        check('constraint: with_world 自动入 world', world3.getNumConstraints() === 1, `got ${world3.getNumConstraints()}`);
        check('constraint: with_world body 自动入 world', world3.getNumCollisionObjects() === 2, `got ${world3.getNumCollisionObjects()}`);
        a._ammo_dna_reader_destroy(r2);
    }
    // 模块本身不需要手动销毁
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
    console.log(fail === 0 ? `ALL DNA TESTS PASS (${pass})` : `FAILURES: ${fail} / ${pass + fail}`);
    process.exitCode = fail === 0 ? 0 : 1;
})();
