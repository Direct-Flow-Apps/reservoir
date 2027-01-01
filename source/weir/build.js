// WEIR BUILD. Builds the Weir app on its own from weir.jsx in this folder, the Weir icon library (source/Weir Icons) and weir.css. Nothing here reads any other app's files.
// usage (from the source folder): node weir/build.js <out dir> Weir-YYYY.MM.DD-vN
// The bundle name is written into APP_VERSION and into the page (index.html in the out dir), weir.css is copied beside it, and every older bundle but the one before this is removed.
const fs = require("fs"), path = require("path");
const here = __dirname;
const esbuild = require(path.join(here, "..", "node_modules", "esbuild"));
const [outArg, name] = process.argv.slice(2);
if (!outArg || !/^Weir-\d{4}\.\d{2}\.\d{2}-v\d+$/.test(name || "")) { console.error("usage: node weir/build.js <out dir> Weir-YYYY.MM.DD-vN"); process.exit(1); }
const out = path.resolve(outArg);

// What the page runs: Weir.
const entry = `import React from "react";
import { createRoot } from "react-dom/client";
import Weir from "./weir.jsx";
createRoot(document.getElementById("root")).render(React.createElement(Weir));
`;
const plugin = { name: "weir", setup(b) {
  b.onResolve({ filter: /^weir-entry$/ }, () => ({ path: "weir-entry", namespace: "entry" }));
  b.onLoad({ filter: /.*/, namespace: "entry" }, () => ({ contents: entry, loader: "jsx", resolveDir: here }));
  // The Weir icon library: every .svg file in source/Weir Icons, keyed by file name without the extension.
  b.onResolve({ filter: /^weir-icon-library$/ }, () => ({ path: "weir-icon-library", namespace: "icons" }));
  b.onLoad({ filter: /.*/, namespace: "icons" }, () => { const dir = path.join(here, "..", "Weir Icons"), o = {}; for (const f of fs.readdirSync(dir).sort()) if (f.endsWith(".svg")) o[f.slice(0, -4)] = fs.readFileSync(path.join(dir, f), "utf8"); return { contents: "export default " + JSON.stringify(o) + ";", loader: "js", resolveDir: here, watchFiles: [] }; });
  // The version line in weir.jsx takes the name of this build.
  b.onLoad({ filter: /weir\.jsx$/ }, (a) => {
    const code = fs.readFileSync(a.path, "utf8"), line = /var APP_VERSION = "[^"]*";/.exec(code);
    if (!line || code.split(line[0]).length !== 2) throw new Error("the APP_VERSION line was not found once in weir.jsx");
    return { contents: code.replace(line[0], `var APP_VERSION = "${name}";`), loader: "jsx", resolveDir: here };
  });
} };

fs.mkdirSync(out, { recursive: true });
esbuild.build({ entryPoints: ["weir-entry"], bundle: true, minify: true, format: "iife", target: "es2020", loader: { ".jsx": "jsx", ".js": "jsx" }, jsx: "transform", logLevel: "error", plugins: [plugin], nodePaths: [path.join(here, "..", "node_modules"), ...(process.env.NODE_PATH || "").split(":").filter(Boolean)], outfile: path.join(out, name + ".js") })
  .then(() => {
    fs.copyFileSync(path.join(here, "weir.css"), path.join(out, "weir.css"));
    const page = path.join(out, "index.html");
    if (fs.existsSync(page)) fs.writeFileSync(page, fs.readFileSync(page, "utf8").replace(/Weir-\d{4}\.\d{2}\.\d{2}-v\d+(?=\.js)/g, name));
    console.log(name + ".js", (fs.statSync(path.join(out, name + ".js")).size / 1e6).toFixed(2) + " MB");
    const rank = (f) => { const m = f.match(/(\d{4})\.(\d{2})\.(\d{2})-v(\d+)/); return Number(m[1] + m[2] + m[3]) * 1000 + Number(m[4]); };
    const old = fs.readdirSync(out).filter((f) => /^Weir-\d{4}\.\d{2}\.\d{2}-v\d+\.js$/.test(f) && f !== name + ".js").sort((a, b) => rank(b) - rank(a));
    old.slice(1).forEach((f) => { fs.unlinkSync(path.join(out, f)); console.log("removed old bundle", f); });
  })
  .catch((e) => { console.error(e.message || e); process.exit(1); });
