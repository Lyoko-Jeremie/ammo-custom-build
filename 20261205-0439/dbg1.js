const A = require('./ammo.wasm.js');
(async () => {
  const a = await A();
  console.log('addFunction', typeof a.addFunction, 'removeFunction', typeof a.removeFunction);
  console.log('world setContactAdded', typeof new a.btDiscreteDynamicsWorld;
})();
