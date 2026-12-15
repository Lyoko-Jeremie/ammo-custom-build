const A = require('./ammo.wasm.js');
(async () => {
  const a = await A();
  const m = new a.btTriangleMesh();
  m.addTriangle(new a.btVector3(0,0,0), new a.btVector3(1,0,0), new a.btVector3(0,1,0));
  m.addTriangle(new a.btVector3(0,0,0), new a.btVector3(0,1,0), new a.btVector3(0,0,1));
  const g = new a.btGImpactMeshShape(m);
  const step = (n, f) => { try { const r = f(); console.log('OK', n, typeof r === 'object' ? '' : r); return r; } catch(e) { console.log('ERR', n, e.message); } };
  step('updateBound', () => g.updateBound());
  step('postUpdate', () => g.postUpdate());
  step('getMeshInterface', () => g.getMeshInterface());
  const pc = step('getMeshPartCount', () => g.getMeshPartCount());
  const nc = step('getNumChildShapes', () => g.getNumChildShapes());
  step('getChildShape0', () => g.getChildShape(0));
  step('getChildTransform0', () => g.getChildTransform(0));
  step('setChildTransform0', () => { const t = new a.btTransform(); t.setIdentity(); g.setChildTransform(0, t); });
  step('calcSer', () => g.calculateSerializeBufferSize());
  step('getName', () => g.getName());
  step('getShapeType', () => g.getShapeType());
  step('getGImpactShapeType', () => g.getGImpactShapeType());
  step('getPrimitiveManager', () => g.getPrimitiveManager());
  step('is_trimesh', () => g.getPrimitiveManager().is_trimesh());
  step('prim_count', () => g.getPrimitiveManager().get_primitive_count());
  const part = step('getMeshPart0', () => g.getMeshPart(0));
  if (part) {
    step('part.getVertexCount', () => part.getVertexCount());
    step('part.getVertex', () => { const v = new a.btVector3(); part.getVertex(0, v); return v.x(); });
    step('part.getPart', () => part.getPart());
    step('part.getTrimeshPrimitiveManager', () => part.getTrimeshPrimitiveManager());
  }
})();
