// 依次运行全部测试脚本；任一脚本失败则整体退出码非 0。
'use strict';
declare function require(path: string): any;
declare const process: any;
declare const __dirname: string;
declare const Buffer: any;

const { spawnSync } = require('child_process');
const path = require('path');
const ammoDir = process.env.AMMO_DIR || __dirname;

const files = [
  'test-dna.js',
  'test-refargs.js',
  'test-new-api.js',
  'test-full.js',
  'test-softbody.js',
  'test-misc.js',
  'test-constraint-extra.js',
  'test-oneway.js',
];

let failed = 0;
for (const f of files) {
  const script = path.join(__dirname, f);
  console.log(`\n===== ${f} =====`);
  const r = spawnSync(process.execPath, [script], { stdio: 'inherit' });
  if (r.status !== 0) {
    failed++;
    console.log(`[FAIL] ${f} exit=${r.status}`);
  }
}

console.log(`\n===== SUMMARY =====`);
for (const f of files) console.log(`  ${f}`);
if (failed) {
  console.error(`\n${failed} test script(s) FAILED`);
  process.exitCode = 1;
} else {
  console.log('\nALL TEST SCRIPTS PASSED');
}
