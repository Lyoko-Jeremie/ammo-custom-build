const fs = require('fs');
const path = require('path');
const { parseIDL } = require('webidl2ts/dist/parse-idl');
const { convertIDL } = require('webidl2ts/dist/convert-idl');
const { fixes } = require('webidl2ts/dist/fixes');
const ts = require('typescript');
(async () => {
  let idl = fs.readFileSync('p:/ammo.js-kripken/ammo.idl', 'utf8');
  idl = fixes.inheritance(idl); idl = fixes.array(idl);
  const parsed = await parseIDL(idl);
  const ast = convertIDL(parsed, { emscripten: true, defaultExport: true, module: 'Ammo' });
  console.log('typeof ast:', typeof ast, 'isArray:', Array.isArray(ast), 'kind:', ast && ast.kind, 'statements:', ast && ast.statements && ast.statements.length);
  let found = 0;
  const visit = (node, depth) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) { node.forEach(n => visit(n, depth)); return; }
    if (typeof node.kind === 'number' && ts.isClassDeclaration(node)) {
      if (found < 3) console.log('class:', node.name && node.name.text, 'depth', depth);
      found++;
    }
    if (typeof node.kind === 'number') ts.forEachChild(node, c => visit(c, depth + 1));
  };
  visit(ast, 0);
  console.log('classes found:', found);
})().catch(e => { console.error(e); process.exitCode = 1; });
