// sinajee build: combines the ten JSX files into one js file.
// usage: node build.js <out dir> live|preview <bundle name, e.g. Full-Reservoir-2026.12.02-v1>
// live sets PREVIEW_BYPASS_AUTH to false. preview leaves it true. The bundle name is written into APP_VERSION.
const fs = require("fs"), path = require("path");
const esbuild = require("esbuild");
const src = __dirname, [out, mode, name] = process.argv.slice(2);
if (!out || !["live", "preview"].includes(mode) || !/^Full-Reservoir-\d{4}\.\d{2}\.\d{2}-v\d+$/.test(name || "")) { console.error("usage: node build.js <out dir> live|preview Full-Reservoir-YYYY.MM.DD-vN"); process.exit(1); }
const COMPONENTS = ["Weir", "Quality", "Operations", "WorkplaceCulture", "PersonalHome", "TaskList", "Business", "PayrollFinance", "TBC"];
const entry = `import React from "react";
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";
import Reservoir from "./sinajee-Core.jsx";
${COMPONENTS.map((c) => `import "./sinajee-${c}.jsx";`).join("\n")}
window.__rxPortal = (t, e, n) => createPortal(t, e, n);
createRoot(document.getElementById("root")).render(React.createElement(Reservoir));
`;
const swap = (code, from, to) => { if (code.split(from).length !== 2) throw new Error("line not found: " + from); return code.replace(from, to); };
const plugin = { name: "sinajee", setup(b) {
  b.onResolve({ filter: /^sinajee-entry$/ }, () => ({ path: "sinajee-entry", namespace: "entry" }));
  b.onLoad({ filter: /.*/, namespace: "entry" }, () => ({ contents: entry, loader: "jsx", resolveDir: src }));
  b.onLoad({ filter: /sinajee-Core\.jsx$/ }, (a) => {
    let code = fs.readFileSync(a.path, "utf8");
    code = swap(code, /export var APP_VERSION = "[^"]*";/.exec(code)[0], `export var APP_VERSION = "${name}";`);
    if (mode === "live") code = swap(code, "export var PREVIEW_BYPASS_AUTH = true;", "export var PREVIEW_BYPASS_AUTH = false;");
    return { contents: code, loader: "jsx", resolveDir: src };
  });
} };
fs.mkdirSync(out, { recursive: true });
esbuild.build({ entryPoints: ["sinajee-entry"], bundle: true, minify: true, format: "iife", target: "es2020", loader: { ".jsx": "jsx", ".js": "jsx" }, jsx: "transform", logLevel: "error", plugins: [plugin], nodePaths: (process.env.NODE_PATH || "").split(":"), outfile: path.join(out, name + ".js") })
  .then(() => console.log(name + ".js", (fs.statSync(path.join(out, name + ".js")).size / 1e6).toFixed(2) + " MB"))
  .catch((e) => { console.error(e.message || e); process.exit(1); });
