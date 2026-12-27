// WEIR BUILD. Builds the Weir app on its own: weir-app.jsx and the two files it imports (weir-base.jsx, weir-mail.jsx) into one bundle, named for its version. Nothing here reads the Reservoir files.
// usage (from the source folder): node weir/build.js <out dir> live|preview Weir-YYYY.MM.DD-vN
// live turns the preview switch off (no sample data). preview leaves it on.
// The bundle name is written into APP_VERSION and into the page (index.html in the out dir), weir.css is copied beside it, and every older bundle but the one before this is removed.
const fs = require("fs"), path = require("path");
const here = __dirname;
const esbuild = require(path.join(here, "..", "node_modules", "esbuild"));
const [outArg, mode, name] = process.argv.slice(2);
if (!outArg || !["live", "preview"].includes(mode) || !/^Weir-\d{4}\.\d{2}\.\d{2}-v\d+$/.test(name || "")) { console.error("usage: node weir/build.js <out dir> live|preview Weir-YYYY.MM.DD-vN"); process.exit(1); }
const out = path.resolve(outArg);

// A name written alone inside an object ({ A, PREVIEW_BYPASS_AUTH, B }) keeps its name, because other files read it by that key.
const previewSwitch = (code) => code.split("\n").map((l) => (/^\s*(import|export)\b/.test(l) ? l : l.replace(/\bPREVIEW_BYPASS_AUTH\b/g, (m, off) => (/(^|[{,])\s*$/.test(l.slice(0, off)) && /^\s*[,}]/.test(l.slice(off + m.length)) ? m : "__PREVIEW__")))).join("\n");
const swap = (code, from, to) => { if (code.split(from).length !== 2) throw new Error("line not found: " + from); return code.replace(from, to); };

const plugin = { name: "weir", setup(b) {
  // The icon library: every .svg file in weir/icons, keyed by file name without the extension.
  b.onResolve({ filter: /^icon-library$/ }, () => ({ path: "icon-library", namespace: "icons" }));
  b.onLoad({ filter: /.*/, namespace: "icons" }, () => { const dir = path.join(here, "icons"), o = {}; for (const f of fs.readdirSync(dir).sort()) if (f.endsWith(".svg")) o[f.slice(0, -4)] = fs.readFileSync(path.join(dir, f), "utf8"); return { contents: "export default " + JSON.stringify(o) + ";", loader: "js", resolveDir: here }; });
  b.onLoad({ filter: /weir-[\w-]+\.jsx$/ }, (a) => {
    let code = fs.readFileSync(a.path, "utf8");
    if (/weir-base\.jsx$/.test(a.path)) {
      code = swap(code, /export var APP_VERSION = "[^"]*";/.exec(code)[0], `export var APP_VERSION = "${name}";`);
      if (mode !== "preview") code = swap(code, "export var PREVIEW_BYPASS_AUTH = true;", "export var PREVIEW_BYPASS_AUTH = false;");
    }
    return { contents: previewSwitch(code), loader: "jsx", resolveDir: here };
  });
} };

fs.mkdirSync(out, { recursive: true });
esbuild.build({ entryPoints: [path.join(here, "weir-app.jsx")], bundle: true, minify: true, define: { __PREVIEW__: mode === "preview" ? "true" : "false" }, format: "iife", target: "es2020", loader: { ".jsx": "jsx", ".js": "jsx" }, jsx: "transform", logLevel: "error", plugins: [plugin], nodePaths: [path.join(here, "..", "node_modules")], write: false })
  .then((r) => {
    const file = path.join(out, name + ".js");
    fs.writeFileSync(file, r.outputFiles[0].text);
    fs.copyFileSync(path.join(here, "weir.css"), path.join(out, "weir.css"));
    const page = path.join(out, "index.html");
    if (fs.existsSync(page)) fs.writeFileSync(page, fs.readFileSync(page, "utf8").replace(/Weir-\d{4}\.\d{2}\.\d{2}-v\d+(?=\.js)/g, name));
    console.log(name + ".js", (fs.statSync(file).size / 1e6).toFixed(2) + " MB");
    if (mode === "live") {
      const rank = (f) => { const m = f.match(/(\d{4})\.(\d{2})\.(\d{2})-v(\d+)/); return Number(m[1] + m[2] + m[3]) * 1000 + Number(m[4]); };
      const old = fs.readdirSync(out).filter((f) => /^Weir-\d{4}\.\d{2}\.\d{2}-v\d+\.js$/.test(f) && f !== name + ".js").sort((a, b) => rank(b) - rank(a));
      old.slice(1).forEach((f) => { fs.unlinkSync(path.join(out, f)); console.log("removed old bundle", f); });
    }
  })
  .catch((e) => { console.error(e.message || e); process.exit(1); });
