'use strict';
const path = require('path');
const dir = 'p:/ammo-custom-build/20261205-0439';
const Ammo = require(path.join(dir, 'ammo.js'));

Ammo().then((a) => {
  const hull = new a.btConvexHullShape();
  [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((p) =>
    hull.addPoint(new a.btVector3(p[0], p[1], p[2]), true));
  hull.initializePolyhedralFeatures(0);

  console.log('getNumPlanes() =', hull.getNumPlanes());

  const poly = hull.getConvexPolyhedron();
  const faces = poly.get_m_faces();
  console.log('m_faces.size() =', faces.size());
  for (let i = 0; i < Math.min(faces.size(), 2); i++) {
    const f = faces.at(i);
    const plane = f.get_m_plane();
    const idx = f.get_m_indices();
    console.log(`face[${i}] plane.length=${plane.length} plane=${Array.from(plane).map((v) => v.toFixed(3)).join(',')} indices.size=${idx.size()}`);
  }
});
