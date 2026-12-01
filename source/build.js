// sinajee build: one js file per jsx file, plus sinajee-components.json.
// usage: node build.js <out dir> live|preview   (live sets PREVIEW_BYPASS_AUTH to false, preview leaves it true)
const fs = require("fs"), path = require("path");
const esbuild = require("esbuild");
const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;
const src = __dirname, out = process.argv[2], mode = process.argv[3];
if (!out || !["live", "preview"].includes(mode)) { console.error("usage: node build.js <out dir> live|preview"); process.exit(1); }
fs.mkdirSync(out, { recursive: true });
const COMPONENTS = ["Weir", "Quality", "Operations", "WorkplaceCulture", "PersonalHome", "TaskList", "Business", "PayrollFinance", "TBC"];
const LIVE = ["DEV_GREEN", "OVERTIME_OFF", "ACCESS", "MY_TIER", "SIGNED_IN_AS", "SEED_USER_NAME", "VIEW_AS"]; // Core reassigns these, so components read them live
const stamp = (name) => fs.readFileSync(path.join(src, `sinajee-${name}.jsx`), "utf8").split("\n", 1)[0].replace(/^\/\/\s*/, "").trim();
const common = { bundle: true, minify: true, format: "iife", target: "es2020", loader: { ".jsx": "jsx", ".js": "jsx" }, jsx: "transform", logLevel: "error" };

function corePlugin() {
  return { name: "sinajee-core", setup(b) { b.onLoad({ filter: /sinajee-Core\.jsx$/ }, (a) => {
    let code = fs.readFileSync(a.path, "utf8");
    const flag = "export var PREVIEW_BYPASS_AUTH = true;";
    if (code.split(flag).length !== 2) throw new Error("preview switch line not found");
    if (mode === "live") code = code.replace(flag, "export var PREVIEW_BYPASS_AUTH = false;");
    return { contents: code, loader: "jsx", resolveDir: src };
  }); } };
}

function componentPlugin(name) {
  return {
    name: "sinajee-shared",
    setup(b) {
      b.onResolve({ filter: /^(\.\/sinajee-Core\.jsx|react|react-dom)$/ }, (a) => ({ path: a.path, namespace: "shared" }));
      b.onLoad({ filter: /.*/, namespace: "shared" }, (a) => {
        const code = fs.readFileSync(path.join(src, `sinajee-${name}.jsx`), "utf8");
        const ast = parser.parse(code, { sourceType: "module", plugins: ["jsx"] });
        const names = [];
        for (const n of ast.program.body) if (n.type === "ImportDeclaration" && n.source.value === a.path) for (const sp of n.specifiers) if (sp.type === "ImportSpecifier") names.push(sp.imported.name);
        if (a.path === "./sinajee-Core.jsx") return { contents: "var c = window.__SNJ;\n" + [...new Set(names)].map((x) => `export var ${x} = c.${x};`).join("\n"), loader: "js" };
        if (a.path === "react") return { contents: "var R = window.__SNJ_LIB.React; export default R;\n" + Object.keys(require("react")).filter((x) => /^[A-Za-z_$][\w$]*$/.test(x) && x !== "default").map((x) => `export var ${x} = R.${x};`).join("\n"), loader: "js" };
        return { contents: "export var createPortal = window.__SNJ_LIB.createPortal;", loader: "js" };
      });
      b.onLoad({ filter: new RegExp(`sinajee-${name}\\.jsx$`) }, (a) => {
        let code = fs.readFileSync(a.path, "utf8");
        const ast = parser.parse(code, { sourceType: "module", plugins: ["jsx"] });
        const cuts = [];
        traverse(ast, { Program(p) {
          for (const n of p.node.body) if (n.type === "ImportDeclaration" && n.source.value === "./sinajee-Core.jsx") for (const sp of n.specifiers) {
            if (sp.type !== "ImportSpecifier" || !LIVE.includes(sp.imported.name)) continue;
            const bd = p.scope.getBinding(sp.local.name);
            for (const r of bd.referencePaths) {
              const par = r.parent;
              if (par.type === "ObjectProperty" && par.shorthand && par.value === r.node) cuts.push([r.node.start, r.node.end, `${sp.imported.name}: window.__SNJ.${sp.imported.name}`]);
              else cuts.push([r.node.start, r.node.end, `window.__SNJ.${sp.imported.name}`]);
            }
            if (bd.constantViolations.length) throw new Error(`${name} assigns to imported ${sp.local.name}`);
          }
        } });
        cuts.sort((x, y) => y[0] - x[0]);
        for (const [s, e, t] of cuts) code = code.slice(0, s) + t + code.slice(e);
        return { contents: code, loader: "jsx", resolveDir: src };
      });
    },
  };
}

(async () => {
  const list = { components: {} };
  const coreName = stamp("Core") + ".js";
  await esbuild.build({ ...common, plugins: [corePlugin()], entryPoints: [path.join(src, "sinajee-Core.jsx")], outfile: path.join(out, coreName), nodePaths: (process.env.NODE_PATH || "").split(":") });
  for (const n of COMPONENTS) {
    const f = stamp(n) + ".js";
    await esbuild.build({ ...common, entryPoints: [path.join(src, `sinajee-${n}.jsx`)], outfile: path.join(out, f), plugins: [componentPlugin(n)], nodePaths: (process.env.NODE_PATH || "").split(":") });
    list.components[n] = f;
  }
  fs.writeFileSync(path.join(out, "sinajee-components.json"), JSON.stringify(list, null, 1));
  console.log(coreName, list);
})().catch((e) => { console.error(e.message || e); process.exit(1); });
