const A = require('./ammo.wasm.js');
(async () => {
  const a = await A();
  const q = new a.btQuaternion(0,0,0,1);
  console.log('xyzw', q.x(), q.y(), q.z(), q.w(), 'getW', q.getW());
  console.log('getAngle', q.getAngle(), 'shortest', q.getAngleShortestPath(), 'angle', q.angle(q), 'angleShortest', q.angleShortestPath(q));
  q.normalize();
  console.log('after normalize xyzw', q.x(), q.y(), q.z(), q.w(), 'shortest', q.getAngleShortestPath());
  const q2 = new a.btQuaternion(0,0,0,-1);
  console.log('q2 w', q2.w(), 'getAngleShortest', q2.getAngleShortestPath());
})();
