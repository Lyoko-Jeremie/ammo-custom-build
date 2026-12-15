"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 验证恢复后的 btCollisionShape.getAabb（含三参数 [Ref]）与 btTriangleShapeEx.getAabb
const path = require('path');
const ammoDir = process.env.AMMO_DIR || __dirname;
const Ammo = require(path.join(ammoDir, 'ammo.js'));
Ammo().then((Ammo) => {
    let failures = 0;
    function check(name, fn) {
        try {
            fn();
            console.log(`[PASS] ${name}`);
        }
        catch (e) {
            failures++;
            console.log(`[FAIL] ${name}: ${e.message}`);
        }
    }
    function assertClose(actual, expected, eps, label) {
        if (Math.abs(actual - expected) > eps) {
            throw new Error(`${label} expected ${expected}, got ${actual}`);
        }
    }
    function makeIdentityTransform() {
        const t = new Ammo.btTransform();
        t.setIdentity();
        return t;
    }
    check('btBoxShape.getAabb (btCollisionShape binding, 3 args)', () => {
        const shape = new Ammo.btBoxShape(new Ammo.btVector3(1, 2, 3));
        const t = makeIdentityTransform();
        const mn = new Ammo.btVector3();
        const mx = new Ammo.btVector3();
        shape.getAabb(t, mn, mx);
        assertClose(mn.x(), -1, 1e-3, 'min.x');
        assertClose(mn.y(), -2, 1e-3, 'min.y');
        assertClose(mn.z(), -3, 1e-3, 'min.z');
        assertClose(mx.x(), 1, 1e-3, 'max.x');
        assertClose(mx.y(), 2, 1e-3, 'max.y');
        assertClose(mx.z(), 3, 1e-3, 'max.z');
    });
    check('btTriangleShapeEx.getAabb (3 args)', () => {
        const p1 = new Ammo.btVector3(0, 0, 0);
        const p2 = new Ammo.btVector3(1, 0, 0);
        const p3 = new Ammo.btVector3(0, 1, 0);
        const tri = new Ammo.btTriangleShapeEx(p1, p2, p3);
        const t = makeIdentityTransform();
        const mn = new Ammo.btVector3();
        const mx = new Ammo.btVector3();
        tri.getAabb(t, mn, mx);
        if (!(mx.x() > 0.9 && mx.y() > 0.9)) {
            throw new Error(`unexpected aabb ${mn.x()},${mn.y()},${mn.z()} .. ${mx.x()},${mx.y()},${mx.z()}`);
        }
    });
    check('btRigidBody.getAabb (2 args, identity body transform)', () => {
        const shape = new Ammo.btBoxShape(new Ammo.btVector3(1, 2, 3));
        const inertia = new Ammo.btVector3(0, 0, 0);
        shape.calculateLocalInertia(1, inertia);
        const motion = new Ammo.btDefaultMotionState(makeIdentityTransform());
        const info = new Ammo.btRigidBodyConstructionInfo(1, motion, shape, inertia);
        const body = new Ammo.btRigidBody(info);
        const mn = new Ammo.btVector3();
        const mx = new Ammo.btVector3();
        body.getAabb(mn, mx);
        assertClose(mn.x(), -1, 1e-3, 'body min.x');
        assertClose(mx.z(), 3, 1e-3, 'body max.z');
    });
    check('btTriangleMesh.addTriangle (3 vector args + optional bool)', () => {
        const mesh = new Ammo.btTriangleMesh();
        mesh.addTriangle(new Ammo.btVector3(0, 0, 0), new Ammo.btVector3(1, 0, 0), new Ammo.btVector3(0, 1, 0), true);
        // 用 btBvhTriangleMeshShape 验证 mesh 里确实有三角形（构造成功且 AABB 非空）
        const shape = new Ammo.btBvhTriangleMeshShape(mesh, true, false);
        const t = makeIdentityTransform();
        const mn = new Ammo.btVector3();
        const mx = new Ammo.btVector3();
        shape.getAabb(t, mn, mx);
        if (!(mx.x() > 0.5 || mx.y() > 0.5)) {
            throw new Error(`unexpected aabb ${mn.x()},${mn.y()},${mn.z()} .. ${mx.x()},${mx.y()},${mx.z()}`);
        }
    });
    check('btGImpactMeshShape.getAabb (inherited 3-arg binding)', () => {
        const mesh = new Ammo.btTriangleMesh();
        mesh.addTriangle(new Ammo.btVector3(0, 0, 0), new Ammo.btVector3(1, 0, 0), new Ammo.btVector3(0, 1, 0), true);
        const gshape = new Ammo.btGImpactMeshShape(mesh);
        gshape.updateBound();
        const t = makeIdentityTransform();
        const mn = new Ammo.btVector3();
        const mx = new Ammo.btVector3();
        gshape.getAabb(t, mn, mx);
        if (!(mx.x() > 0.5 || mx.y() > 0.5)) {
            throw new Error(`unexpected aabb ${mn.x()},${mn.y()},${mn.z()} .. ${mx.x()},${mx.y()},${mx.z()}`);
        }
    });
    check('btGImpactCompoundShape.getChildAabb (4 args, 2 Ref outputs)', () => {
        const compound = new Ammo.btGImpactCompoundShape(true);
        compound.addChildShape(makeIdentityTransform(), new Ammo.btBoxShape(new Ammo.btVector3(1, 2, 3)));
        const t = makeIdentityTransform();
        const mn = new Ammo.btVector3();
        const mx = new Ammo.btVector3();
        compound.getChildAabb(0, t, mn, mx);
        assertClose(mn.x(), -1, 1e-3, 'child min.x');
        assertClose(mx.z(), 3, 1e-3, 'child max.z');
    });
    console.log(failures === 0 ? 'ALL REFARGS PASS' : `${failures} FAILURE(S)`);
    process.exitCode = failures === 0 ? 0 : 1;
});
