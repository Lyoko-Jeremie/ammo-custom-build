const { parse } = require("p:\\ammo-custom-build\\webidl2ts-env\\node_modules\\webidl2");
const idl = `// class doc here
interface Foo {
  // method doc here
  long bar(long x);
};`;
const ast = parse(idl);
function walk(n, d) {
  if (!n || typeof n !== "object") return;
  if (Array.isArray(n)) return n.forEach(x => walk(x, d));
  const keys = Object.keys(n);
  if (n.type) console.log(" ".repeat(d) + n.type + " keys=" + keys.join(","));
  for (const k of keys) if (["members","idlType","extAttrs"].includes(k)) walk(n[k], d+2);
}
walk(ast, 0);
console.log("raw ast JSON:", JSON.stringify(ast, null, 1).slice(0, 1200));
