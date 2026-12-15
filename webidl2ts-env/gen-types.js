// 绕过 webidl2ts 的 yargs CLI（其 yargs 在 Node 24 下崩溃），直接调用其 API 生成 Ammo 类型定义。
const fs = require('fs');
console.log('step: require');
const { parseIDL } = require('webidl2ts/dist/parse-idl');
const { convertIDL } = require('webidl2ts/dist/convert-idl');
const { printEmscriptenModule } = require('webidl2ts/dist/print-ts');
const { fixes } = require('webidl2ts/dist/fixes');

(async () => {
  const src = 'P:/ammo.js-kripken/ammo.idl';
  const out = 'P:/ammo-custom-build/20261204-1930/ammo.d.ts';
  let idl = fs.readFileSync(src, 'utf8');
  console.log('step: read', idl.length);
  idl = fixes.inheritance(idl);
  console.log('step: inheritance', idl.length);
  idl = fixes.array(idl);
  console.log('step: array', idl.length);
  const parsed = await parseIDL(idl);
  console.log('step: parsed', parsed.length);
  const ts = convertIDL(parsed, { emscripten: true, defaultExport: true, module: 'Ammo' });
  console.log('step: converted', ts.length);
  const text = printEmscriptenModule('Ammo', ts, true);
  console.log('step: printed', text.length);
  fs.writeFileSync(out, text);
  console.log('written', text.length, 'bytes ->', out);
})().catch((e) => {
  console.error('CAUGHT:', typeof e, (e && e.stack) || e);
  process.exitCode = 1;
});
