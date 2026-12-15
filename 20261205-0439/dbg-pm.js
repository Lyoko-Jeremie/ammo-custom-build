const A = require('./ammo.wasm.js');
(async () => {
  const a = await A();
  const m = new a.btTriangleMesh();
  m.addTriangle(new a.btVector3(0,0,0), new a.btVector3(1,0,0), new a.btVector3(0,1,0));
  const g = new a.btGImpactMeshShape(m);
  g.updateBound();
  const pm = g.getPrimitiveManager();
  console.log('pm', pm, 'ptr', pm && pm.ptr, 'inst', pm instanceof a.btPrimitiveManagerBase);
  console.log('keys', Object.getOwnPropertyNames(Object.getPrototypeOf(pm)));
  try { console.log('is_trimesh', pm.is_trimesh()); } catch(e) { console.log('ERR', e.message); }
  // 直接通过原始函数指针调用
  const fn = a._emscripten_bind_btPrimitiveManagerBase_is_trimesh_0;
  console.log('raw fn', typeof fn, fn && fn(pm.ptr));
})();
