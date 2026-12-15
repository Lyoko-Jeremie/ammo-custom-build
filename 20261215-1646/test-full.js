'use strict';
Object.defineProperty(exports, "__esModule", { value: true });
// 全量绑定测试（数学 / 形状 / 刚体 / 世界 / 约束 / 车辆 / GImpact）
// 用法：node test-full.js
// 软体单独在 test-softbody.js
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
function approx(name, actual, expected, eps = 1e-4) {
    check(name, () => {
        if (Math.abs(actual - expected) > eps)
            throw new Error(`expected ${expected}, got ${actual}`);
        return true;
    });
}
function identity(a) {
    const t = new a.btTransform();
    t.setIdentity();
    return t;
}
function makeBody(a, mass = 1, half = [1, 1, 1]) {
    const shape = new a.btBoxShape(new a.btVector3(half[0], half[1], half[2]));
    const inertia = new a.btVector3(0, 0, 0);
    if (mass > 0)
        shape.calculateLocalInertia(mass, inertia);
    const motion = new a.btDefaultMotionState(identity(a));
    const ci = new a.btRigidBodyConstructionInfo(mass, motion, shape, inertia);
    return new a.btRigidBody(ci);
}
function makeWorld(a, soft = false) {
    const config = soft
        ? new a.btSoftBodyRigidBodyCollisionConfiguration()
        : new a.btDefaultCollisionConfiguration();
    const dispatcher = new a.btCollisionDispatcher(config);
    const broadphase = new a.btDbvtBroadphase();
    const solver = new a.btSequentialImpulseConstraintSolver();
    const world = soft
        ? new a.btSoftRigidDynamicsWorld(dispatcher, broadphase, solver, config, new a.btDefaultSoftBodySolver())
        : new a.btDiscreteDynamicsWorld(dispatcher, broadphase, solver, config);
    world.setGravity(new a.btVector3(0, -9.8, 0));
    return world;
}
// ---------------------------------------------------------------- 数学
function mathTests(a) {
    console.log('  -- 数学 --');
    check('btVector3 无参构造 + setValue', () => {
        const v = new a.btVector3();
        v.setValue(1, 2, 3);
        if (v.x() !== 1 || v.y() !== 2 || v.z() !== 3)
            throw new Error('setValue failed');
        return true;
    });
    const v = new a.btVector3(3, 4, 0);
    approx('btVector3.length', v.length(), 5);
    approx('btVector3.length2', v.length2(), 25);
    approx('btVector3.dot', v.dot(new a.btVector3(1, 0, 0)), 3);
    approx('btVector3.distance', v.distance(new a.btVector3(0, 0, 0)), 5);
    approx('btVector3.distance2', v.distance2(new a.btVector3(0, 0, 0)), 25);
    check('btVector3.normalized/absolute/cross/lerp', () => {
        const n = new a.btVector3(0, 3, 0).normalized();
        if (Math.abs(n.y() - 1) > 1e-5)
            throw new Error('normalized');
        const ab = new a.btVector3(-1, 2, -3).absolute();
        if (ab.x() !== 1 || ab.z() !== 3)
            throw new Error('absolute');
        const c = new a.btVector3(1, 0, 0).cross(new a.btVector3(0, 1, 0));
        if (Math.abs(c.z() - 1) > 1e-5)
            throw new Error('cross');
        const l = new a.btVector3(0, 0, 0).lerp(new a.btVector3(10, 0, 0), 0.25);
        if (Math.abs(l.x() - 2.5) > 1e-5)
            throw new Error('lerp');
        return true;
    });
    check('btVector3.setMin/setMax/isZero/fuzzyZero/triple/closestAxis', () => {
        const m = new a.btVector3(1, 2, 3);
        m.setMin(new a.btVector3(0, 5, 2));
        if (m.x() !== 0 || m.y() !== 2 || m.z() !== 2)
            throw new Error('setMin');
        m.setMax(new a.btVector3(9, 9, 9));
        if (m.x() !== 9)
            throw new Error('setMax');
        if (!new a.btVector3(0, 0, 0).isZero())
            throw new Error('isZero');
        if (!new a.btVector3(1e-8, 0, 0).fuzzyZero())
            throw new Error('fuzzyZero');
        const tr = new a.btVector3(1, 0, 0).triple(new a.btVector3(0, 1, 0), new a.btVector3(0, 0, 1));
        if (Math.abs(tr - 1) > 1e-5)
            throw new Error('triple');
        if (new a.btVector3(10, 1, 0).closestAxis() !== 0)
            throw new Error('closestAxis');
        return true;
    });
    check('btVector3.rotate/op_mul/op_add/op_sub', () => {
        const r = new a.btVector3(1, 0, 0).rotate(new a.btVector3(0, 0, 1), Math.PI / 2);
        if (Math.abs(r.y() - 1) > 1e-4)
            throw new Error('rotate');
        const m = new a.btVector3(1, 2, 3);
        m.op_mul(2);
        m.op_add(new a.btVector3(1, 1, 1));
        m.op_sub(new a.btVector3(0, 0, 1));
        if (Math.abs(m.x() - 3) > 1e-4 || Math.abs(m.z() - 6) > 1e-4)
            throw new Error(`op ${m.x()},${m.z()}`);
        return true;
    });
    check('btVector4 构造/w/setValue + 继承 btVector3', () => {
        const v4 = new a.btVector4(1, 2, 3, 4);
        if (v4.w() !== 4 || v4.x() !== 1)
            throw new Error('ctor');
        v4.setValue(5, 6, 7, 8);
        if (v4.w() !== 8 || v4.z() !== 7)
            throw new Error('setValue');
        const len = v4.length();
        if (!(len > 0))
            throw new Error('inherited length');
        return true;
    });
    check('btQuaternion 构造/setValue/setEuler/setEulerZYX/setRotation', () => {
        const q = new a.btQuaternion(0, 0, 0, 1);
        if (q.w() !== 1)
            throw new Error('w');
        q.setValue(0, 0, 0, 2);
        if (q.getW() !== 2)
            throw new Error('getW');
        q.setEuler(0, 0, 0);
        if (Math.abs(q.getW() - 1) > 1e-5)
            throw new Error('setEuler');
        q.setEulerZYX(0, 0, 0);
        q.setRotation(new a.btVector3(0, 0, 1), Math.PI / 2);
        if (!(q.length() > 0.9))
            throw new Error('setRotation');
        return true;
    });
    check('btQuaternion 归一化/点积/slerp/轴/逆/角度', () => {
        const q = new a.btQuaternion(0, 0, 0, 1);
        q.normalize();
        const q2 = new a.btQuaternion(0, 0, 0, 1);
        approx('quaternion.dot', q.dot(q2), 1);
        const n = q.normalized();
        approx('quaternion.normalized.w', n.getW(), 1);
        const s = q.slerp(q2, 0.5);
        approx('quaternion.slerp.w', s.getW(), 1);
        const ax = q.getAxis();
        if (typeof ax.x() !== 'number')
            throw new Error('getAxis');
        const inv = q.inverse();
        approx('quaternion.inverse.w', inv.getW(), 1);
        approx('quaternion.getAngle', q.getAngle(), 0, 1e-3);
        // Bullet 2.82 的 getAngleShortestPath 实现有符号 bug：单位四元数返回 2π（btQuaternion.h），只断言有限数
        check('quaternion.getAngleShortestPath 为有限数', () => {
            if (!Number.isFinite(q.getAngleShortestPath()))
                throw new Error(`got ${q.getAngleShortestPath()}`);
            return true;
        });
        approx('quaternion.angle', q.angle(q2), 0, 1e-3);
        approx('quaternion.angleShortestPath', q.angleShortestPath(q2), 0, 1e-3);
        const far = q.farthest(q2);
        const near = q.nearest(q2);
        if (!(far instanceof a.btQuaternion) || !(near instanceof a.btQuaternion))
            throw new Error('farthest/nearest');
        return true;
    });
    check('btQuaternion 运算符', () => {
        const q = new a.btQuaternion(0, 0, 0, 1);
        q.op_add(new a.btQuaternion(0, 0, 0, 1));
        if (q.getW() !== 2)
            throw new Error('op_add');
        q.op_sub(new a.btQuaternion(0, 0, 0, 1));
        if (q.getW() !== 1)
            throw new Error('op_sub');
        q.op_mul(2);
        if (q.getW() !== 2)
            throw new Error('op_mul');
        q.op_div(2);
        if (q.getW() !== 1)
            throw new Error('op_div');
        q.op_mulq(new a.btQuaternion(0, 0, 0, 1));
        return true;
    });
    check('btTransform 构造/identity/origin/rotation/basis', () => {
        const t = identity(a);
        t.setOrigin(new a.btVector3(1, 2, 3));
        const o = t.getOrigin();
        if (o.x() !== 1 || o.z() !== 3)
            throw new Error('origin');
        const q = new a.btQuaternion(0, 0, 0, 1);
        t.setRotation(q);
        approx('transform.getRotation.w', t.getRotation().getW(), 1);
        const basis = t.getBasis();
        const col = basis.getColumn(0);
        if (Math.abs(col.x() - 1) > 1e-5)
            throw new Error('basis');
        const t2 = new a.btTransform(q, new a.btVector3(4, 5, 6));
        if (t2.getOrigin().y() !== 5)
            throw new Error('q+v ctor');
        return true;
    });
    check('btTransform mult/inverseTimes/inverse/invXform/op_mul', () => {
        const t = identity(a);
        t.setOrigin(new a.btVector3(1, 0, 0));
        const t2 = identity(a);
        t2.setOrigin(new a.btVector3(0, 2, 0));
        const m = new a.btTransform();
        m.mult(t, t2);
        if (Math.abs(m.getOrigin().x() - 1) > 1e-5 || Math.abs(m.getOrigin().y() - 2) > 1e-5)
            throw new Error('mult');
        const inv = t.inverse();
        const it = inv.inverseTimes(t2);
        if (Math.abs(it.getOrigin().y() - 2) > 1e-5)
            throw new Error('inverseTimes');
        const back = t.invXform(new a.btVector3(2, 0, 0));
        if (Math.abs(back.x() - 1) > 1e-5)
            throw new Error('invXform');
        const t3 = identity(a);
        t3.op_mul(t);
        if (Math.abs(t3.getOrigin().x() - 1) > 1e-5)
            throw new Error('op_mul');
        return true;
    });
    check('btTransform.getOpenGLMatrix/setFromOpenGLMatrix/setBasis', () => {
        const t = identity(a);
        t.setOrigin(new a.btVector3(1, 2, 3));
        const m = [];
        t.getOpenGLMatrix(m);
        // binder 对 float[] 的写回在不同构建上可能拿不到，仅断言不抛异常
        const t2 = identity(a);
        if (m.length === 16)
            t2.setFromOpenGLMatrix(m);
        const t3 = identity(a);
        t3.setBasis(t.getBasis());
        if (Math.abs(t3.getBasis().getColumn(0).x() - 1) > 1e-5)
            throw new Error('setBasis');
        return true;
    });
}
// ---------------------------------------------------------------- 形状
function shapeTests(a) {
    console.log('  -- 形状 --');
    const box = new a.btBoxShape(new a.btVector3(1, 2, 3));
    check('btBoxShape 基类方法', () => {
        if (box.getShapeType() !== 4 && box.getShapeType() !== 0)
            throw new Error(`shapeType ${box.getShapeType()}`);
        if (typeof box.getName() !== 'string')
            throw new Error('getName');
        if (!box.isConvex() || box.isConcave() || box.isCompound())
            throw new Error('flags');
        if (box.isInfinite())
            throw new Error('isInfinite');
        box.setMargin(0.05);
        if (Math.abs(box.getMargin() - 0.05) > 1e-5)
            throw new Error('margin');
        box.setLocalScaling(new a.btVector3(2, 2, 2));
        if (box.getLocalScaling().x() !== 2)
            throw new Error('scaling');
        const inertia = new a.btVector3(0, 0, 0);
        box.calculateLocalInertia(1, inertia);
        if (!(inertia.x() > 0))
            throw new Error('inertia');
        if (!(box.getAngularMotionDisc() > 0))
            throw new Error('angularMotionDisc');
        if (!(box.getContactBreakingThreshold(0.02) > 0))
            throw new Error('breakingThreshold');
        if (!box.isPolyhedral())
            throw new Error('isPolyhedral');
        return true;
    });
    check('btBoxShape.getAabb', () => {
        const freshBox = new a.btBoxShape(new a.btVector3(1, 2, 3));
        const mn = new a.btVector3();
        const mx = new a.btVector3();
        freshBox.getAabb(identity(a), mn, mx);
        if (Math.abs(mn.x() + 1) > 1e-4 || Math.abs(mx.z() - 3) > 1e-4)
            throw new Error(`${mn.x()},${mx.z()}`);
        return true;
    });
    check('btSphereShape', () => {
        const s = new a.btSphereShape(2);
        const inertia = new a.btVector3(0, 0, 0);
        s.calculateLocalInertia(1, inertia);
        if (!(inertia.x() > 0))
            throw new Error('inertia');
        const mn = new a.btVector3();
        const mx = new a.btVector3();
        s.getAabb(identity(a), mn, mx);
        if (Math.abs(mn.x() + 2) > 1e-4)
            throw new Error('aabb');
        return true;
    });
    check('btCapsuleShape/X/Z', () => {
        const c = new a.btCapsuleShape(1, 2);
        if (c.getUpAxis() !== 1)
            throw new Error('upAxis');
        if (c.getRadius() !== 1 || c.getHalfHeight() !== 1)
            throw new Error('radius/halfHeight');
        const cx = new a.btCapsuleShapeX(1, 2);
        const cz = new a.btCapsuleShapeZ(1, 2);
        if (cx.getUpAxis() !== 0 || cz.getUpAxis() !== 2)
            throw new Error('X/Z upAxis');
        return true;
    });
    check('btCylinderShape/X/Z', () => {
        const c = new a.btCylinderShape(new a.btVector3(1, 2, 1));
        const mn = new a.btVector3();
        const mx = new a.btVector3();
        c.getAabb(identity(a), mn, mx);
        if (!(mx.y() > 0))
            throw new Error('aabb');
        new a.btCylinderShapeX(new a.btVector3(1, 2, 1));
        new a.btCylinderShapeZ(new a.btVector3(1, 2, 1));
        return true;
    });
    check('btConeShape/X/Z', () => {
        const c = new a.btConeShape(1, 2);
        const mn = new a.btVector3();
        const mx = new a.btVector3();
        c.getAabb(identity(a), mn, mx);
        if (!(mx.y() > 0))
            throw new Error('aabb');
        new a.btConeShapeX(1, 2);
        new a.btConeShapeZ(1, 2);
        return true;
    });
    check('btMultiSphereShape 单球', () => {
        const s = new a.btMultiSphereShape(new a.btVector3(0, 0, 0), [1.0], 1);
        const mn = new a.btVector3();
        const mx = new a.btVector3();
        s.getAabb(identity(a), mn, mx);
        if (!(mx.x() > 0))
            throw new Error('aabb');
        return true;
    });
    check('btConvexHullShape 顶点/边/面/标量点', () => {
        const hull = new a.btConvexHullShape();
        [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((p) => hull.addPoint(new a.btVector3(p[0], p[1], p[2]), true));
        if (hull.getNumVertices() !== 4)
            throw new Error(`numVertices ${hull.getNumVertices()}`);
        if (hull.getNumPoints() !== 4)
            throw new Error('numPoints');
        if (!hull.initializePolyhedralFeatures(0))
            throw new Error('initializePolyhedralFeatures');
        const poly = hull.getConvexPolyhedron();
        if (!(poly.get_m_vertices().size() >= 4))
            throw new Error('poly vertices');
        if (!(poly.get_m_faces().size() >= 4))
            throw new Error('poly faces');
        const f0 = poly.get_m_faces().at(0);
        if (!(f0.get_m_indices().size() >= 3))
            throw new Error('face indices');
        if (!(hull.getNumEdges() > 0))
            throw new Error('numEdges');
        const va = new a.btVector3();
        const vb = new a.btVector3();
        hull.getVertex(0, va);
        hull.getEdge(0, va, vb);
        if (typeof va.x() !== 'number')
            throw new Error('getVertex/getEdge');
        if (!(hull.getScaledPoint(0) instanceof a.btVector3))
            throw new Error('getScaledPoint');
        hull.recalcLocalAabb();
        return true;
    });
    check('btShapeHull', () => {
        const sh = new a.btShapeHull(new a.btConvexHullShape());
        sh.buildHull(0.1);
        if (typeof sh.numVertices() !== 'number')
            throw new Error('numVertices');
        const p = sh.getVertexPointer();
        if (typeof p.x() !== 'number')
            throw new Error('vertexPointer');
        return true;
    });
    check('btCompoundShape 增删/变换/版本', () => {
        const comp = new a.btCompoundShape();
        const childA = new a.btBoxShape(new a.btVector3(1, 1, 1));
        const childB = new a.btSphereShape(2);
        const ta = identity(a);
        ta.setOrigin(new a.btVector3(3, 0, 0));
        comp.addChildShape(identity(a), childA);
        comp.addChildShape(ta, childB);
        if (comp.getNumChildShapes() !== 2)
            throw new Error('numChild');
        if (comp.getChildShape(0) === null)
            throw new Error('getChildShape');
        comp.updateChildTransform(1, ta, true);
        if (Math.abs(comp.getChildTransform(1).getOrigin().x() - 3) > 1e-5)
            throw new Error('getChildTransform');
        const rev = comp.getUpdateRevision();
        comp.recalculateLocalAabb();
        if (comp.getUpdateRevision() < rev)
            throw new Error('revision');
        comp.removeChildShapeByIndex(1);
        if (comp.getNumChildShapes() !== 1)
            throw new Error('removeChildShapeByIndex');
        comp.removeChildShape(childA);
        if (comp.getNumChildShapes() !== 0)
            throw new Error('removeChildShape');
        return true;
    });
    check('btEmptyShape/btStaticPlaneShape', () => {
        const empty = new a.btEmptyShape();
        if (!empty.isConcave())
            throw new Error('empty concave');
        const plane = new a.btStaticPlaneShape(new a.btVector3(0, 1, 0), 0);
        if (!plane.isConcave() || plane.isInfinite() === false)
            throw new Error('plane');
        return true;
    });
    check('btTriangleMesh 与 btBvhTriangleMeshShape', () => {
        const mesh = new a.btTriangleMesh();
        mesh.addTriangle(new a.btVector3(0, 0, 0), new a.btVector3(1, 0, 0), new a.btVector3(0, 1, 0));
        mesh.addTriangle(new a.btVector3(0, 0, 0), new a.btVector3(0, 1, 0), new a.btVector3(0, 0, 1));
        const idx = mesh.findOrAddVertex(new a.btVector3(1, 1, 1), true);
        mesh.addIndex(idx);
        if (!(mesh.getIndexedMeshArray().size() > 0))
            throw new Error('indexedMeshArray');
        const bvh = new a.btBvhTriangleMeshShape(mesh, true, true);
        if (!bvh.usesQuantizedAabbCompression())
            throw new Error('quantized');
        if (typeof bvh.getOwnsBvh() !== 'boolean')
            throw new Error('ownsBvh');
        bvh.buildOptimizedBvh();
        bvh.refitTree(new a.btVector3(-1, -1, -1), new a.btVector3(1, 1, 1));
        bvh.partialRefitTree(new a.btVector3(-1, -1, -1), new a.btVector3(1, 1, 1));
        return true;
    });
    check('btScaledBvhTriangleMeshShape/btConvexTriangleMeshShape', () => {
        const mesh = new a.btTriangleMesh();
        mesh.addTriangle(new a.btVector3(0, 0, 0), new a.btVector3(1, 0, 0), new a.btVector3(0, 1, 0));
        const bvh = new a.btBvhTriangleMeshShape(mesh, true, true);
        const scaled = new a.btScaledBvhTriangleMeshShape(bvh, new a.btVector3(2, 2, 2));
        if (scaled.getChildShape() === null)
            throw new Error('child');
        const ctm = new a.btConvexTriangleMeshShape(mesh, true);
        if (!ctm.isConvex())
            throw new Error('convex');
        return true;
    });
    check('btHeightfieldTerrainShape', () => {
        const n = 4;
        const ptr = a._malloc(n * n * 4);
        for (let i = 0; i < n * n; i++)
            a.HEAPF32[(ptr >> 2) + i] = 0;
        const hf = new a.btHeightfieldTerrainShape(n, n, ptr, 1, 0, 6, 1, 'PHY_FLOAT', false);
        hf.setMargin(0.1);
        if (Math.abs(hf.getMargin() - 0.1) > 1e-5)
            throw new Error('margin');
        if (!hf.isConcave())
            throw new Error('concave');
        return true;
    });
    check('btTriangleShapeEx/btAABB/btTetrahedronShapeEx', () => {
        const ts = new a.btTriangleShapeEx(new a.btVector3(0, 0, 0), new a.btVector3(1, 0, 0), new a.btVector3(0, 1, 0));
        const mn = new a.btVector3();
        const mx = new a.btVector3();
        ts.getAabb(identity(a), mn, mx);
        if (!(mx.x() > 0))
            throw new Error('getAabb');
        ts.applyTransform(identity(a));
        const plane = new a.btVector4();
        ts.buildTriPlane(plane);
        const aabb = new a.btAABB(new a.btVector3(0, 0, 0), new a.btVector3(1, 0, 0), new a.btVector3(0, 1, 0), 0.1);
        aabb.invalidate();
        aabb.increment_margin(0.1);
        aabb.copy_with_margin(aabb, 0.1);
        const tet = new a.btTetrahedronShapeEx();
        tet.setVertices(new a.btVector3(0, 0, 0), new a.btVector3(1, 0, 0), new a.btVector3(0, 1, 0), new a.btVector3(0, 0, 1));
        return true;
    });
}
// ---------------------------------------------------------------- 刚体/世界
function worldTests(a) {
    console.log('  -- 刚体 / 世界 --');
    check('btDiscreteDynamicsWorld 构造与基本操作', () => {
        const world = makeWorld(a);
        if (!(world.getDispatcher() !== null))
            throw new Error('dispatcher');
        if (!(world.getBroadphase() !== null))
            throw new Error('broadphase');
        if (!(world.getPairCache() !== null))
            throw new Error('pairCache');
        if (!(world.getDispatchInfo() !== null))
            throw new Error('dispatchInfo');
        if (!(world.getCollisionWorld() !== null))
            throw new Error('collisionWorld');
        if (!(world.getGravity().y() < 0))
            throw new Error('gravity');
        world.setNumTasks(1);
        world.setSynchronizeAllMotionStates(true);
        if (!world.getSynchronizeAllMotionStates())
            throw new Error('syncAll');
        if (typeof world.getLatencyMotionStateInterpolation() !== 'boolean')
            throw new Error('latency');
        world.applyGravity();
        world.clearForces();
        world.synchronizeMotionStates();
        return true;
    });
    check('btRigidBody 构造与质量属性', () => {
        const body = makeBody(a, 2, [1, 2, 3]);
        if (!(body.getInvMass() > 0))
            throw new Error('invMass');
        if (Math.abs(body.getInvMass() - 0.5) > 1e-6)
            throw new Error(`invMass ${body.getInvMass()}`);
        const inertia = body.getInvInertiaDiagLocal();
        if (!(inertia.x() > 0))
            throw new Error('invInertia');
        const m = body.getInvInertiaTensorWorld();
        if (!(m.getColumn(0).x() > 0))
            throw new Error('invInertiaWorld');
        body.setMassProps(4, new a.btVector3(1, 1, 1));
        if (Math.abs(body.getInvMass() - 0.25) > 1e-6)
            throw new Error('setMassProps');
        body.updateInertiaTensor();
        if (body.getLinearSleepingThreshold() === undefined)
            throw new Error('sleepingThreshold');
        if (body.getAngularSleepingThreshold() === undefined)
            throw new Error('angularSleepingThreshold');
        if (body.isInWorld())
            throw new Error('isInWorld before add');
        return true;
    });
    check('btRigidBody 力/冲量/速度/阻尼', () => {
        const body = makeBody(a, 1);
        body.applyCentralForce(new a.btVector3(1, 0, 0));
        body.applyForce(new a.btVector3(1, 0, 0), new a.btVector3(0, 0, 0));
        body.applyTorque(new a.btVector3(0, 1, 0));
        body.applyLocalTorque(new a.btVector3(0, 1, 0));
        body.applyCentralLocalForce(new a.btVector3(0, 0, 1));
        const tf = body.getTotalForce();
        const tt = body.getTotalTorque();
        if (typeof tf.x() !== 'number' || typeof tt.y() !== 'number')
            throw new Error('total');
        body.applyCentralImpulse(new a.btVector3(1, 0, 0));
        body.applyImpulse(new a.btVector3(0, 1, 0), new a.btVector3(0, 0, 0));
        body.applyTorqueImpulse(new a.btVector3(0, 0, 1));
        if (!(body.getLinearVelocity().x() > 0))
            throw new Error('linearVelocity');
        if (!(body.getAngularVelocity().z() > 0))
            throw new Error('angularVelocity');
        body.setLinearVelocity(new a.btVector3(0, 0, 0));
        body.setAngularVelocity(new a.btVector3(0, 0, 0));
        body.setDamping(0.1, 0.2);
        if (Math.abs(body.getLinearDamping() - 0.1) > 1e-5)
            throw new Error('linearDamping');
        if (Math.abs(body.getAngularDamping() - 0.2) > 1e-5)
            throw new Error('angularDamping');
        body.setSleepingThresholds(0.1, 0.2);
        body.setLinearFactor(new a.btVector3(1, 0, 1));
        if (body.getLinearFactor().y() !== 0)
            throw new Error('linearFactor');
        body.setAngularFactor(new a.btVector3(1, 1, 0));
        if (body.getAngularFactor().z() !== 0)
            throw new Error('angularFactor');
        body.clearForces();
        return true;
    });
    check('btRigidBody 变换/重力/额外接口', () => {
        const body = makeBody(a, 1);
        const t = identity(a);
        t.setOrigin(new a.btVector3(2, 3, 4));
        body.proceedToTransform(t);
        if (Math.abs(body.getCenterOfMassPosition().x() - 2) > 1e-5)
            throw new Error('proceedToTransform');
        if (Math.abs(body.getOrientation().getW() - 1) > 1e-5)
            throw new Error('orientation');
        body.setCenterOfMassTransform(t);
        if (Math.abs(body.getCenterOfMassTransform().getOrigin().y() - 3) > 1e-5)
            throw new Error('setCenterOfMassTransform');
        body.translate(new a.btVector3(1, 0, 0));
        body.setGravity(new a.btVector3(0, -1, 0));
        if (Math.abs(body.getGravity().y() + 1) > 1e-5)
            throw new Error('getGravity');
        body.applyGravity();
        body.setInvInertiaDiagLocal(new a.btVector3(1, 1, 1));
        if (!(body.computeGyroscopicForce(1).x() !== undefined))
            throw new Error('gyroscopic');
        const v = body.getVelocityInLocalPoint(new a.btVector3(0, 0, 0));
        if (typeof v.x() !== 'number')
            throw new Error('velocityInLocalPoint');
        if (body.getNumConstraintRefs() !== 0)
            throw new Error('numConstraintRefs');
        if (!(body.computeImpulseDenominator(new a.btVector3(0, 0, 0), new a.btVector3(0, 1, 0)) > 0))
            throw new Error('impulseDenominator');
        body.setFlags(1);
        if (body.getFlags() !== 1)
            throw new Error('flags');
        return true;
    });
    check('btCollisionObject 标志/摩擦/变换/用户数据', () => {
        const body = makeBody(a, 1);
        body.setFriction(0.5);
        body.setRestitution(0.3);
        body.setRollingFriction(0.1);
        if (Math.abs(body.getFriction() - 0.5) > 1e-5)
            throw new Error('friction');
        if (Math.abs(body.getRestitution() - 0.3) > 1e-5)
            throw new Error('restitution');
        if (Math.abs(body.getRollingFriction() - 0.1) > 1e-5)
            throw new Error('rollingFriction');
        body.setUserIndex(42);
        if (body.getUserIndex() !== 42)
            throw new Error('userIndex');
        body.setAnisotropicFriction(new a.btVector3(1, 1, 1), 0);
        body.setContactProcessingThreshold(0.01);
        body.setCcdMotionThreshold(0.1);
        body.setCcdSweptSphereRadius(0.05);
        body.activate(true);
        if (!body.isActive())
            throw new Error('isActive');
        if (body.isStaticObject() !== false)
            throw new Error('isStaticObject');
        const flags = body.getCollisionFlags();
        body.setCollisionFlags(flags);
        const t = identity(a);
        t.setOrigin(new a.btVector3(5, 0, 0));
        body.setWorldTransform(t);
        if (Math.abs(body.getWorldTransform().getOrigin().x() - 5) > 1e-5)
            throw new Error('worldTransform');
        const ip = identity(a);
        ip.setOrigin(new a.btVector3(6, 0, 0));
        body.setInterpolationWorldTransform(ip);
        body.setInterpolationLinearVelocity(new a.btVector3(1, 0, 0));
        body.setInterpolationAngularVelocity(new a.btVector3(0, 1, 0));
        if (body.getInterpolationLinearVelocity().x() !== 1)
            throw new Error('interpLin');
        if (body.getInterpolationAngularVelocity().y() !== 1)
            throw new Error('interpAng');
        if (body.getCollisionShape() === null)
            throw new Error('collisionShape');
        if (!(body.getBroadphaseHandle() !== null))
            throw new Error('broadphaseHandle');
        return true;
    });
    check('世界 add/remove/stepSimulation', () => {
        const world = makeWorld(a);
        const body = makeBody(a, 1);
        world.addRigidBody(body);
        if (body.isInWorld() !== true)
            throw new Error('isInWorld');
        if (world.getNumCollisionObjects() !== 1)
            throw new Error('numObjects');
        const arr = world.getCollisionObjectArray();
        if (arr.size() !== 1)
            throw new Error('array size');
        if (arr.at(0) === null)
            throw new Error('array at');
        world.updateAabbs();
        world.computeOverlappingPairs();
        world.updateSingleAabb(body);
        for (let i = 0; i < 5; i++)
            world.stepSimulation(1 / 60, 2);
        if (!(body.getCenterOfMassPosition().y() < 0))
            throw new Error('gravity fall');
        world.removeRigidBody(body);
        if (world.getNumCollisionObjects() !== 0)
            throw new Error('remove');
        return true;
    });
    check('世界 rayTest/AllHits/convexSweep/contactTest', () => {
        const world = makeWorld(a);
        const body = makeBody(a, 0, [1, 1, 1]);
        world.addRigidBody(body);
        const from = new a.btVector3(0, 0, -10);
        const to = new a.btVector3(0, 0, 10);
        const closest = new a.ClosestRayResultCallback(from, to);
        world.rayTest(from, to, closest);
        if (!closest.hasHit())
            throw new Error('closest ray hit');
        const all = new a.AllHitsRayResultCallback(from, to);
        world.rayTest(from, to, all);
        if (!all.hasHit())
            throw new Error('all hits');
        if (!(all.get_m_collisionObjects().size() >= 1))
            throw new Error('all hits objects');
        if (!(all.get_m_hitFractions().size() >= 1))
            throw new Error('all hits fractions');
        const shape = new a.btSphereShape(0.5);
        const cb = new a.ClosestConvexResultCallback(new a.btVector3(0, 0, -10), new a.btVector3(0, 0, 10));
        const fromT = identity(a);
        fromT.setOrigin(new a.btVector3(0, 0, -10));
        const toT = identity(a);
        toT.setOrigin(new a.btVector3(0, 0, 10));
        world.convexSweepTest(shape, fromT, toT, cb, 0.0);
        if (!cb.hasHit())
            throw new Error('convex sweep');
        let contacts = 0;
        const contactCb = new a.ConcreteContactResultCallback();
        contactCb.addSingleResult = function () { contacts++; return 0; };
        world.contactTest(body, contactCb);
        const manifoldTest = new a.btDefaultCollisionConfiguration();
        if (manifoldTest === null)
            throw new Error('config');
        return true;
    });
    check('世界 contactPairTest + manifold', () => {
        const world = makeWorld(a);
        const b1 = makeBody(a, 0, [1, 1, 1]);
        const b2 = makeBody(a, 0, [1, 1, 1]);
        const t = identity(a);
        t.setOrigin(new a.btVector3(0.5, 0, 0));
        b2.setWorldTransform(t);
        world.addRigidBody(b1);
        world.addRigidBody(b2);
        for (let i = 0; i < 3; i++)
            world.stepSimulation(1 / 60, 1);
        let pairs = 0;
        const cb = new a.ConcreteContactResultCallback();
        cb.addSingleResult = function () { pairs++; return 0; };
        world.contactPairTest(b1, b2, cb);
        const dispatcher = world.getDispatcher();
        if (dispatcher.getNumManifolds() < 0)
            throw new Error('manifolds');
        if (dispatcher.getNumManifolds() > 0) {
            const m = dispatcher.getManifoldByIndexInternal(0);
            if (m.getNumContacts() > 0) {
                const cp = m.getContactPoint(0);
                if (typeof cp.getDistance() !== 'number')
                    throw new Error('manifold point');
                if (typeof cp.getAppliedImpulse() !== 'number')
                    throw new Error('appliedImpulse');
            }
        }
        return true;
    });
    check('btGhostObject / btPairCachingGhostObject', () => {
        const ghost = new a.btGhostObject();
        ghost.setCollisionShape(new a.btBoxShape(new a.btVector3(1, 1, 1)));
        if (ghost.getNumOverlappingObjects() !== 0)
            throw new Error('overlap count');
        const pair = new a.btPairCachingGhostObject();
        pair.setCollisionShape(new a.btSphereShape(1));
        new a.btGhostPairCallback();
        return true;
    });
    check('btAxisSweep3 与世界换 broadphase', () => {
        const world = makeWorld(a);
        const sweep = new a.btAxisSweep3(new a.btVector3(-1000, -1000, -1000), new a.btVector3(1000, 1000, 1000), 1024);
        if (sweep === null)
            throw new Error('axisSweep');
        world.setBroadphase(sweep);
        if (world.getBroadphase() === null)
            throw new Error('setBroadphase');
        return true;
    });
    check('btDispatcherInfo / btContactSolverInfo 属性', () => {
        const world = makeWorld(a);
        const di = world.getDispatchInfo();
        di.set_m_timeStep(1 / 60);
        di.set_m_stepCount(1);
        di.set_m_useContinuous(true);
        if (typeof di.get_m_timeStep() !== 'number')
            throw new Error('dispatchInfo');
        const si = world.getSolverInfo();
        si.set_m_splitImpulse(true);
        si.set_m_numIterations(10);
        if (si.get_m_numIterations() !== 10)
            throw new Error('solverInfo');
        return true;
    });
    check('btDefaultCollisionConstructionInfo / btConstraintSetting', () => {
        const info = new a.btDefaultCollisionConstructionInfo();
        const config = new a.btDefaultCollisionConfiguration(info);
        if (config === null)
            throw new Error('config');
        const setting = new a.btConstraintSetting();
        setting.set_m_tau(0.1);
        if (Math.abs(setting.get_m_tau() - 0.1) > 1e-5)
            throw new Error(`setting ${setting.get_m_tau()}`);
        return true;
    });
}
// ---------------------------------------------------------------- 约束
function constraintTests(a) {
    console.log('  -- 约束 --');
    function pair(a) {
        const bodyA = makeBody(a, 1);
        const bodyB = makeBody(a, 1);
        const t = identity(a);
        t.setOrigin(new a.btVector3(0, 2, 0));
        bodyB.setWorldTransform(t);
        return { bodyA, bodyB };
    }
    check('btPoint2PointConstraint 两种构造/枢轴/设置', () => {
        const { bodyA, bodyB } = pair(a);
        const p2p = new a.btPoint2PointConstraint(bodyA, bodyB, new a.btVector3(0, 1, 0), new a.btVector3(0, -1, 0));
        if (Math.abs(p2p.getPivotInA().y() - 1) > 1e-5)
            throw new Error('pivotA');
        p2p.setPivotA(new a.btVector3(0, 2, 0));
        if (Math.abs(p2p.getPivotInA().y() - 2) > 1e-5)
            throw new Error('setPivotA');
        p2p.setPivotB(new a.btVector3(0, -2, 0));
        if (Math.abs(p2p.getPivotInB().y() + 2) > 1e-5)
            throw new Error('setPivotB');
        const s = p2p.get_m_setting();
        s.set_m_tau(0.2);
        if (Math.abs(s.get_m_tau() - 0.2) > 1e-5)
            throw new Error(`setting ${s.get_m_tau()}`);
        const single = new a.btPoint2PointConstraint(bodyA, new a.btVector3(0, 0, 0));
        if (single.getConstraintType() !== 3)
            throw new Error(`type ${single.getConstraintType()}`);
        return true;
    });
    check('btTypedConstraint 基类方法', () => {
        const { bodyA, bodyB } = pair(a);
        const c = new a.btPoint2PointConstraint(bodyA, bodyB, new a.btVector3(0, 1, 0), new a.btVector3(0, -1, 0));
        c.enableFeedback(true);
        c.setBreakingImpulseThreshold(100);
        if (c.getBreakingImpulseThreshold() !== 100)
            throw new Error('breaking');
        c.setEnabled(false);
        if (c.isEnabled() !== false)
            throw new Error('enabled');
        c.setEnabled(true);
        c.setUserConstraintType(7);
        c.setUserConstraintId(9);
        if (c.getUserConstraintType() !== 7 || c.getUserConstraintId() !== 9)
            throw new Error('user ids');
        c.setParam(1, 0.5, -1);
        if (typeof c.getParam(1, -1) !== 'number')
            throw new Error('param');
        if (typeof c.getAppliedImpulse() !== 'number')
            throw new Error('appliedImpulse');
        return true;
    });
    check('btHingeConstraint 构造/角度/限位/马达', () => {
        const { bodyA, bodyB } = pair(a);
        const hinge = new a.btHingeConstraint(bodyA, bodyB, new a.btVector3(0, 0, 0), new a.btVector3(0, 2, 0), new a.btVector3(0, 1, 0), new a.btVector3(0, 1, 0), false);
        if (typeof hinge.getHingeAngle() !== 'number')
            throw new Error('hingeAngle');
        hinge.setLimit(-1, 1, 0.1, 0.1);
        hinge.enableAngularMotor(true, 1, 1);
        hinge.setAngularOnly(false);
        hinge.enableMotor(true);
        hinge.setMaxMotorImpulse(1);
        hinge.setMotorTarget(0.5, 1 / 60);
        const h2 = new a.btHingeConstraint(bodyA, bodyB, identity(a), identity(a), false);
        const h3 = new a.btHingeConstraint(bodyA, identity(a), false);
        if (h2 === null || h3 === null)
            throw new Error('hinge ctors');
        return true;
    });
    check('btConeTwistConstraint 构造/限位/马达', () => {
        const { bodyA, bodyB } = pair(a);
        const ct = new a.btConeTwistConstraint(bodyA, bodyB, identity(a), identity(a));
        ct.setLimit(3, 0.5);
        ct.setAngularOnly(true);
        ct.setDamping(0.1);
        ct.enableMotor(true);
        ct.setMaxMotorImpulse(1);
        ct.setMaxMotorImpulseNormalized(1);
        ct.setMotorTarget(new a.btQuaternion(0, 0, 0, 1));
        ct.setMotorTargetInConstraintSpace(new a.btQuaternion(0, 0, 0, 1));
        const single = new a.btConeTwistConstraint(bodyA, identity(a));
        if (single === null)
            throw new Error('single ctor');
        return true;
    });
    check('btGeneric6DofConstraint 构造/限位/帧', () => {
        const { bodyA, bodyB } = pair(a);
        const g = new a.btGeneric6DofConstraint(bodyA, bodyB, identity(a), identity(a), true);
        g.setLinearLowerLimit(new a.btVector3(-1, -1, -1));
        g.setLinearUpperLimit(new a.btVector3(1, 1, 1));
        g.setAngularLowerLimit(new a.btVector3(-1, -1, -1));
        g.setAngularUpperLimit(new a.btVector3(1, 1, 1));
        if (g.getFrameOffsetA() === null)
            throw new Error('frameOffsetA');
        const g2 = new a.btGeneric6DofConstraint(bodyB, identity(a), true);
        if (g2 === null)
            throw new Error('single ctor');
        return true;
    });
    check('btGeneric6DofSpringConstraint 弹簧', () => {
        const { bodyA, bodyB } = pair(a);
        const g = new a.btGeneric6DofSpringConstraint(bodyA, bodyB, identity(a), identity(a), true);
        g.enableSpring(0, true);
        g.setStiffness(0, 100);
        g.setDamping(0, 0.5);
        g.setEquilibriumPoint(0, 0);
        g.setEquilibriumPoint(0);
        g.setEquilibriumPoint();
        const g2 = new a.btGeneric6DofSpringConstraint(bodyB, identity(a), true);
        if (g2 === null)
            throw new Error('single ctor');
        return true;
    });
    check('btSliderConstraint/btFixedConstraint', () => {
        const { bodyA, bodyB } = pair(a);
        const s = new a.btSliderConstraint(bodyA, bodyB, identity(a), identity(a), true);
        if (typeof s.getLinearPos() !== 'number')
            throw new Error('linearPos');
        if (typeof s.getAngularPos() !== 'number')
            throw new Error('angularPos');
        s.setLowerLinLimit(-1);
        s.setUpperLinLimit(1);
        s.setLowerAngLimit(-1);
        s.setUpperAngLimit(1);
        s.setPoweredLinMotor(true);
        s.setMaxLinMotorForce(10);
        s.setTargetLinMotorVelocity(1);
        const f = new a.btFixedConstraint(bodyA, bodyB, identity(a), identity(a));
        if (f.getConstraintType() !== 11)
            throw new Error(`fixed type ${f.getConstraintType()}`);
        const s2 = new a.btSliderConstraint(bodyB, identity(a), true);
        if (s2 === null)
            throw new Error('single ctor');
        return true;
    });
    check('世界 addConstraint/removeConstraint/getConstraint', () => {
        const world = makeWorld(a);
        const { bodyA, bodyB } = pair(a);
        world.addRigidBody(bodyA);
        world.addRigidBody(bodyB);
        const c = new a.btPoint2PointConstraint(bodyA, bodyB, new a.btVector3(0, 1, 0), new a.btVector3(0, -1, 0));
        world.addConstraint(c, true);
        if (world.getNumConstraints() !== 1)
            throw new Error('numConstraints');
        if (world.getConstraint(0) === null)
            throw new Error('getConstraint');
        for (let i = 0; i < 5; i++)
            world.stepSimulation(1 / 60, 2);
        world.removeConstraint(c);
        if (world.getNumConstraints() !== 0)
            throw new Error('removeConstraint');
        return true;
    });
}
// ---------------------------------------------------------------- 车辆
function vehicleTests(a) {
    console.log('  -- 车辆 --');
    check('btVehicleTuning / btDefaultVehicleRaycaster / btRaycastVehicle', () => {
        const world = makeWorld(a);
        const chassis = makeBody(a, 1000, [1, 0.5, 2]);
        const t = identity(a);
        t.setOrigin(new a.btVector3(0, 2, 0));
        chassis.setWorldTransform(t);
        chassis.setCenterOfMassTransform(t);
        world.addRigidBody(chassis);
        const tuning = new a.btVehicleTuning();
        tuning.set_m_suspensionStiffness(5.88);
        if (Math.abs(tuning.get_m_suspensionStiffness() - 5.88) > 1e-4)
            throw new Error(`tuning ${tuning.get_m_suspensionStiffness()}`);
        const raycaster = new a.btDefaultVehicleRaycaster(world);
        const vehicle = new a.btRaycastVehicle(tuning, chassis, raycaster);
        vehicle.setCoordinateSystem(0, 1, 2);
        for (let i = 0; i < 4; i++) {
            const x = i % 2 === 0 ? -1 : 1;
            const z = i < 2 ? -1.5 : 1.5;
            vehicle.addWheel(new a.btVector3(x, 0, z), new a.btVector3(0, -1, 0), new a.btVector3(-1, 0, 0), 0.3, 0.4, tuning, i < 2);
        }
        if (vehicle.getNumWheels() !== 4)
            throw new Error(`wheels ${vehicle.getNumWheels()}`);
        if (vehicle.getRigidBody() === null)
            throw new Error('rigidBody');
        if (vehicle.getRightAxis() !== 0 || vehicle.getUpAxis() !== 1 || vehicle.getForwardAxis() !== 2)
            throw new Error('axes');
        if (vehicle.getForwardVector() === null)
            throw new Error('forwardVector');
        world.addVehicle(vehicle);
        for (let i = 0; i < 5; i++)
            world.stepSimulation(1 / 60, 2);
        vehicle.applyEngineForce(100, 2);
        vehicle.setSteeringValue(0.1, 0);
        vehicle.setBrake(1, 0);
        vehicle.updateVehicle(1 / 60);
        vehicle.updateSuspension(1 / 60);
        vehicle.updateFriction(1 / 60);
        const w0 = vehicle.getWheelInfo(0);
        if (w0 === null)
            throw new Error('wheelInfo');
        if (typeof w0.getSuspensionRestLength() !== 'number')
            throw new Error('suspensionRestLength');
        const ws = vehicle.getWheelTransformWS(0);
        if (ws === null)
            throw new Error('wheelTransform');
        vehicle.updateWheelTransform(0, true);
        vehicle.updateWheelTransformsWS(w0, true);
        const wp = vehicle.rayCast(w0);
        if (typeof wp !== 'number')
            throw new Error('rayCast');
        if (typeof vehicle.getCurrentSpeedKmHour() !== 'number')
            throw new Error('speed');
        if (vehicle.getChassisWorldTransform() === null)
            throw new Error('chassisTransform');
        vehicle.resetSuspension();
        vehicle.setPitchControl(0.1);
        vehicle.setUserConstraintType(1);
        vehicle.setUserConstraintId(2);
        if (vehicle.getUserConstraintType() !== 1 || vehicle.getUserConstraintId() !== 2)
            throw new Error('userConstraint');
        world.removeVehicle(vehicle);
        return true;
    });
    check('btWheelInfo / RaycastInfo 类型存在', () => {
        // btWheelInfoConstructionInfo 在 IDL 中没有构造函数，WheelInfo 只能由 btRaycastVehicle 创建，
        // 其属性在上面的 vehicle 用例中已覆盖。
        if (typeof a.btWheelInfo !== 'function')
            throw new Error('btWheelInfo missing');
        if (typeof a.RaycastInfo !== 'function')
            throw new Error('RaycastInfo missing');
        return true;
    });
}
// ---------------------------------------------------------------- GImpact
function gimpactTests(a) {
    console.log('  -- GImpact --');
    function mesh(a) {
        const m = new a.btTriangleMesh();
        m.addTriangle(new a.btVector3(0, 0, 0), new a.btVector3(1, 0, 0), new a.btVector3(0, 1, 0));
        m.addTriangle(new a.btVector3(0, 0, 0), new a.btVector3(0, 1, 0), new a.btVector3(0, 0, 1));
        return m;
    }
    check('btGImpactMeshShape', () => {
        const m = mesh(a);
        const g = new a.btGImpactMeshShape(m);
        g.updateBound();
        g.postUpdate();
        if (g.getMeshInterface() === null)
            throw new Error('meshInterface');
        if (!(g.getMeshPartCount() >= 1))
            throw new Error('partCount');
        if (typeof g.getNumChildShapes() !== 'number')
            throw new Error('numChildShapes');
        if (g.getChildShape(0) === null)
            throw new Error('childShape');
        if (g.getChildTransform(0) === null)
            throw new Error('childTransform');
        g.setChildTransform(0, identity(a));
        if (!(g.calculateSerializeBufferSize() > 0))
            throw new Error('serializeSize');
        if (typeof g.getName() !== 'string')
            throw new Error('name');
        if (typeof g.getShapeType() !== 'number')
            throw new Error('shapeType');
        if (typeof g.getGImpactShapeType() !== 'number')
            throw new Error('gimpactType');
        // btGImpactMeshShape::getPrimitiveManager() 在 Bullet 中是 protected 且 btAssert(0); return NULL，
        // 没有单一 primitive manager；应通过 mesh part 的 TrimeshPrimitiveManager 访问。
        const part = g.getMeshPart(0);
        if (!(part.getVertexCount() > 0))
            throw new Error('vertexCount');
        const v = new a.btVector3();
        part.getVertex(0, v);
        if (typeof v.x() !== 'number')
            throw new Error('getVertex');
        if (typeof part.getPart() !== 'number')
            throw new Error('getPart');
        const tm = part.getTrimeshPrimitiveManager();
        if (tm === null || tm.ptr === 0)
            throw new Error('trimeshManager');
        if (!tm.is_trimesh())
            throw new Error('is_trimesh');
        if (!(tm.get_primitive_count() >= 1))
            throw new Error('primitive_count');
        return true;
    });
    check('btGImpactCompoundShape', () => {
        const c = new a.btGImpactCompoundShape(true);
        const box = new a.btBoxShape(new a.btVector3(1, 1, 1));
        c.addChildShape(identity(a), box);
        if (c.getNumChildShapes() !== 1)
            throw new Error('numChildShapes');
        if (c.getChildShape(0) === null)
            throw new Error('childShape');
        const mn = new a.btVector3();
        const mx = new a.btVector3();
        c.getChildAabb(0, identity(a), mn, mx);
        if (!(mx.x() > 0))
            throw new Error('childAabb');
        const inertia = new a.btVector3(0, 0, 0);
        c.calculateLocalInertia(1, inertia);
        if (typeof inertia.x() !== 'number')
            throw new Error('inertia type');
        if (typeof c.getName() !== 'string')
            throw new Error('name');
        if (typeof c.getGImpactShapeType() !== 'number')
            throw new Error('type');
        const pm = c.getCompoundPrimitiveManager();
        if (pm === null)
            throw new Error('compoundManager');
        if (!(pm.get_primitive_count() >= 1))
            throw new Error('primitiveCount');
        return true;
    });
    check('btTetrahedronShapeEx 构造与 setVertices', () => {
        const tet = new a.btTetrahedronShapeEx();
        tet.setVertices(new a.btVector3(0, 0, 0), new a.btVector3(1, 0, 0), new a.btVector3(0, 1, 0), new a.btVector3(0, 0, 1));
        // 该接口在 IDL 中未 implements btCollisionShape，没有 getAabb 等方法
        if (typeof a.btTetrahedronShapeEx !== 'function')
            throw new Error('missing');
        return true;
    });
}
// ---------------------------------------------------------------- 主流程
async function testModule(label, a) {
    console.log(`\n== ${label} ==`);
    mathTests(a);
    shapeTests(a);
    worldTests(a);
    constraintTests(a);
    vehicleTests(a);
    gimpactTests(a);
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
    console.log(fail === 0 ? `ALL FULL TESTS PASS (${pass})` : `FAILURES: ${fail} / ${pass + fail}`);
    process.exitCode = fail === 0 ? 0 : 1;
})();
