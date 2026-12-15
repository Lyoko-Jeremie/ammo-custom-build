const ts = require("P:\\PhantasyIsland\\node_modules\\typescript");
const fs = require("fs");
const src = fs.readFileSync("p:\\ammo.js-kripken\\types\\ammo.d.ts", "utf8");
const sf = ts.createSourceFile("ammo.d.ts", src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
let hit = 0;
function visit(n) {
  if (ts.isClassDeclaration(n) && n.name && n.name.text === "btVector3") {
    ts.setSyntheticLeadingComments(n, [{ kind: ts.SyntaxKind.MultiLineCommentTrivia, text: "* btVector3 — 3D vector.\n * @remarks injected from IDL doc table", hasTrailingNewLine: true }]);
    hit++;
  }
  if (ts.isMethodDeclaration(n) && n.name && n.name.text === "length" && n.parent && n.parent.name && n.parent.name.text === "btVector3") {
    ts.setSyntheticLeadingComments(n, [{ kind: ts.SyntaxKind.MultiLineCommentTrivia, text: "* Returns the vector length.", hasTrailingNewLine: true }]);
    hit++;
  }
  ts.forEachChild(n, visit);
}
visit(sf);
const out = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed }).printFile(sf);
fs.writeFileSync("p:\\ammo-custom-build\\tools\\poc-comment.d.ts", out);
console.log("injected=" + hit);
