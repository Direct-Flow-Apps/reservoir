// sinajee build: combines the JSX files into one js file: the eleven numbered sinajee files, and the dashboard files (finance.jsx, workplace-culture.jsx and dashboard-template.jsx, which build to their own versioned files).
// usage: node build.js <out dir> live|preview <bundle name, e.g. Reservoir-2026.12.02-v1> ["one line note of what changed"]
// test builds the Sandbox bundle, always named Sinajee-Test.js: no version numbers, no version bumps, nothing in versions.json changes, and the live Reservoir bundle names are never used.
// live sets PREVIEW_BYPASS_AUTH to false. preview leaves it true. The bundle name is written into APP_VERSION.
// Versions: a file's version goes up once per live build, and only if the file changed since the last live build. The note is added to the change log in the header of each file that went up. Preview builds never touch the files.
const fs = require("fs"), path = require("path");
const esbuild = require("esbuild");
const src = __dirname, [out, mode, name, note] = process.argv.slice(2);
if (!out || !["live", "preview", "test"].includes(mode) || !(mode === "test" ? name === "Sinajee-Test" : /^Reservoir-\d{4}\.\d{2}\.\d{2}-v\d+$/.test(name || ""))) { console.error("usage: node build.js <out dir> live|preview Reservoir-YYYY.MM.DD-vN, or node build.js <out dir> test Sinajee-Test"); process.exit(1); }
const crypto = require("crypto");
const ALL = ["ReservoirCore", "Weir"];
// Where each versioned file lives and the name its version line carries. "Reservoir Core.jsx" is the new Reservoir, the sinajee-Weir file is the old Weir mail.
const fileOf = (n) => (n === "ReservoirCore" ? "Reservoir Core.jsx" : `sinajee-${n}.jsx`);
const tagOf = (n) => (n === "ReservoirCore" ? "Reservoir-Core" : `sinajee-${n}`);
// The Melbourne date and time as YYYY-MM-DDTHH:MM, stored with each version so the Version History can show when it was deployed.
const nowMelb = () => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Australia/Melbourne", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value])); return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`; };
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Australia/Melbourne", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()).replace(/-/g, ".");
const splitHead = (text) => { const lines = text.split("\n"); let i = 1; while (i < lines.length && lines[i].startsWith("// log ")) i++; return { stamp: lines[0], log: lines.slice(1, i), body: lines.slice(i).join("\n") }; };
const hashOf = (body) => crypto.createHash("sha256").update(body).digest("hex");
function bumpVersions() {
  const vf = path.join(src, "versions.json");
  const seen = fs.existsSync(vf) ? JSON.parse(fs.readFileSync(vf, "utf8")) : {};
  const next = {}, bumped = [];
  for (const n of ALL) {
    const f = path.join(src, fileOf(n)), h = splitHead(fs.readFileSync(f, "utf8"));
    let stamp = h.stamp, log = h.log;
    if (seen[n] !== hashOf(h.body) && n in seen) {
      const m = /^\/\/ (?:sinajee-\w+|Reservoir-Core)-(\d{4}\.\d{2}\.\d{2})-v(\d+)$/.exec(stamp.trim());
      if (!m) throw new Error(`bad version line in ${n}: ${stamp}`);
      stamp = `// ${tagOf(n)}-${today}-v${m[1] === today ? Number(m[2]) + 1 : 1}`;
      log = [`// log ${stamp.slice(3)}: ${note || "changed"}`, ...log];
      fs.writeFileSync(f, [stamp, ...log, h.body].join("\n"));
      bumped.push(stamp.slice(3));
    }
    next[n] = hashOf(splitHead(fs.readFileSync(f, "utf8")).body);
  }
  fs.writeFileSync(vf, JSON.stringify(next, null, 1) + "\n");
  return bumped;
}
if (mode === "live") { const b = bumpVersions(); console.log(b.length ? "versions up: " + b.join(", ") : "no file changed since the last live build"); }
const COMPONENTS = ["Weir"];
const entry = `import React from "react";
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";
import Reservoir, * as CoreNS from "./Reservoir Core.jsx";
${COMPONENTS.map((c) => `import "./sinajee-${c}.jsx";`).join("\n")}
window.__rxPortal = (t, e, n) => createPortal(t, e, n);
// What the separately loaded component files (Finance and the others to come) read from: the core and React, as already loaded.
window.__rsvHost = { core: CoreNS, react: React };
createRoot(document.getElementById("root")).render(React.createElement(Reservoir));
`;
// A name written alone inside an object ({ A, PREVIEW_BYPASS_AUTH, B }) keeps its name, because other files read it by that key.
const previewSwitch = (code) => code.split("\n").map((l) => (/^\s*(import|export)\b/.test(l) ? l : l.replace(/\bPREVIEW_BYPASS_AUTH\b/g, (m, off) => (/(^|[{,])\s*$/.test(l.slice(0, off)) && /^\s*[,}]/.test(l.slice(off + m.length)) ? m : "__PREVIEW__")))).join("\n");
const swap = (code, from, to) => { if (code.split(from).length !== 2) throw new Error("line not found: " + from); return code.replace(from, to); };
const plugin = { name: "sinajee", setup(b) {
  b.onResolve({ filter: /^sinajee-entry$/ }, () => ({ path: "sinajee-entry", namespace: "entry" }));
  // The icon library: every .svg file in source/Reservoir Icons, keyed by file name without the extension.
  b.onResolve({ filter: /^icon-library$/ }, () => ({ path: "icon-library", namespace: "icons" }));
  b.onLoad({ filter: /.*/, namespace: "icons" }, () => { const dir = path.join(src, "Reservoir Icons"), o = {}; for (const f of fs.readdirSync(dir).sort()) if (f.endsWith(".svg")) o[f.slice(0, -4)] = fs.readFileSync(path.join(dir, f), "utf8"); return { contents: "export default " + JSON.stringify(o) + ";", loader: "js", resolveDir: src, watchFiles: [] }; });
  b.onLoad({ filter: /.*/, namespace: "entry" }, () => ({ contents: entry, loader: "jsx", resolveDir: src }));
  // Sample data and preview only branches are written as `if (PREVIEW_BYPASS_AUTH) ...`. The build turns that switch into a plain constant (false in a live build) so esbuild drops those branches, and the sample data they hold, from the live file. The JSX files keep all of it for preview builds.
  b.onLoad({ filter: /(sinajee-\w+|Reservoir Core)\.jsx$/ }, (a) => {
    let code = fs.readFileSync(a.path, "utf8");
    if (!/Reservoir Core\.jsx$/.test(a.path)) return { contents: previewSwitch(code), loader: "jsx", resolveDir: src };
    code = swap(code, /export var APP_VERSION = "[^"]*";/.exec(code)[0], `export var APP_VERSION = "${name}";`);
    if (mode !== "preview") code = swap(code, "export var PREVIEW_BYPASS_AUTH = true;", "export var PREVIEW_BYPASS_AUTH = false;");
    return { contents: previewSwitch(code), loader: "jsx", resolveDir: src };
  });
} };

// Separately loaded component files. Each is built on its own from its one jsx file, reads the core and React from the page (window.__rsvHost) and registers itself in RSV. The core loads it when its menu item is first opened, by reading the manifest (components.json, never cached) that names the current file.
// Live: Finance-YYYY.MM.DD-vN.js. The version goes up only when that component's built code changed since the last live build, and the manifest line changes only then. Preview and test: Finance-Test.js and components-test.json, no version numbers.
const SEPARATE = [{ key: "finance", file: "finance.jsx", label: "Finance", name: "Finance" }, { key: "culture", file: "workplace-culture.jsx", label: "Workplace Culture", name: "WorkplaceCulture" }, { key: "template", file: "dashboard-template.jsx", label: "Dashboard Template", name: "DashboardTemplate" }, { key: "boardroom", file: "boardroom.jsx", label: "The Boardroom", name: "Boardroom" }, { key: "operations", file: "operations.jsx", label: "Operations", name: "Operations" }, { key: "support", file: "support.jsx", label: "Support", name: "Support" }, { key: "quality", file: "quality.jsx", label: "Quality", name: "Quality" }, { key: "sinajee", file: "sinajee.jsx", label: "Sinajee", name: "Sinajee" }, { key: "phone", file: "business-phone.jsx", label: "Business Phone", name: "BusinessPhone" }];
const hostShim = { name: "host-shim", setup(b) {
  b.onResolve({ filter: /^react$/ }, () => ({ path: "react", namespace: "host" }));
  b.onResolve({ filter: /Reservoir Core\.jsx$/ }, () => ({ path: "core", namespace: "host" }));
  b.onLoad({ filter: /.*/, namespace: "host" }, (a) => ({ contents: `module.exports = window.__rsvHost.${a.path};`, loader: "js" }));
} };
async function buildComponents() {
  const cvf = path.join(src, "component-versions.json");
  const seen = fs.existsSync(cvf) ? JSON.parse(fs.readFileSync(cvf, "utf8")) : {};
  const manifestFile = path.join(out, mode === "live" ? "components.json" : "components-test.json");
  const manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, "utf8")) : {};
  for (const c of SEPARATE) {
    const r = await esbuild.build({ entryPoints: [path.join(src, c.file)], bundle: true, minify: true, write: false, define: { __COMPONENT_VERSION__: JSON.stringify("@@V@@") }, format: "iife", target: "es2020", loader: { ".jsx": "jsx", ".js": "jsx", ".css": "text" }, jsx: "transform", logLevel: "error", plugins: [hostShim, { name: "icons", setup(b) {
      // Two icon libraries a component can ask for: icon-library is source/Reservoir Icons, weir-icon-library is source/Weir Icons. Each is every .svg file in its folder, keyed by file name without the extension.
      b.onResolve({ filter: /^(weir-)?icon-library$/ }, (a) => ({ path: a.path, namespace: "icons" }));
      b.onLoad({ filter: /.*/, namespace: "icons" }, (a) => { const dir = path.join(src, a.path === "weir-icon-library" ? "Weir Icons" : "Reservoir Icons"), o = {}; for (const f of fs.readdirSync(dir).sort()) if (f.endsWith(".svg")) o[f.slice(0, -4)] = fs.readFileSync(path.join(dir, f), "utf8"); return { contents: "export default " + JSON.stringify(o) + ";", loader: "js" }; });
    } }], nodePaths: (process.env.NODE_PATH || "").split(":") });
    const code = r.outputFiles[0].text, h = hashOf(code);
    let file, version;
    if (mode === "live") {
      let s = seen[c.key] || {};
      if (s.hash !== h || !s.file) { const m = /-(\d{4}\.\d{2}\.\d{2})-v(\d+)\.js$/.exec(s.file || ""); s = { hash: h, file: `${c.name}-${today}-v${m && m[1] === today ? Number(m[2]) + 1 : 1}.js`, history: s.history || [] }; s.history.unshift({ v: s.file.replace(/^.*?-(\d{4}\.\d{2}\.\d{2})-v(\d+)\.js$/, "$1 v$2"), at: nowMelb(), line: note || "" }); seen[c.key] = s; console.log("component up: " + s.file); }
      file = s.file; version = `${c.label} ${file.replace(/^.*?-(\d{4}\.\d{2}\.\d{2})-v(\d+)\.js$/, "$1 v$2")}`;
    } else { file = `${c.name}-Test.js`; version = `${c.label} test`; }
    fs.writeFileSync(path.join(out, file), code.split("@@V@@").join(version));
    manifest[c.key] = file;
    console.log(file, (code.length / 1e6).toFixed(2) + " MB");
    if (mode === "live") {
      const all = fs.readdirSync(out).filter((f) => new RegExp(`^${c.name}-\\d{4}\\.\\d{2}\\.\\d{2}-v\\d+\\.js$`).test(f) && f !== file);
      const rank = (f) => { const m = f.match(/(\d{4})\.(\d{2})\.(\d{2})-v(\d+)/); return Number(m[1] + m[2] + m[3]) * 1000 + Number(m[4]); };
      all.sort((a, b) => rank(b) - rank(a)).slice(1).forEach((f) => { fs.unlinkSync(path.join(out, f)); console.log("removed old component", f); });
    }
  }
  // The bundle name and the components a core change affects (AFFECTS="finance,culture" in the build command, none by default) ride in the list so each affected dashboard can badge its Updates tile for a core change.
  if (mode === "live") { manifest.core = coreName; manifest.affects = (process.env.AFFECTS || "").split(",").map((x) => x.trim()).filter(Boolean); }
  fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 1) + "\n");
  if (mode === "live") {
    fs.writeFileSync(cvf, JSON.stringify(seen, null, 1) + "\n");
    // Version history for the Updates column: newest first, one line per version, served beside the component list.
    const hist = {}; for (const c of SEPARATE) hist[c.key] = ((seen[c.key] || {}).history || []);
    fs.writeFileSync(path.join(out, "component-history.json"), JSON.stringify(hist, null, 1) + "\n");
  }
}
fs.mkdirSync(out, { recursive: true });
// The core bundle only gets a new name when the core itself changed (any core jsx body, the icons or the entry). When only a component (Finance, Workplace Culture, Dashboard Template) or the style sheet changed, the core bundle and its name stay as they are, the component files and the manifest are rebuilt, and the entry pages are left alone. The hash of the core's inputs is kept in core-version.json next to the name it was built as.
const coreHash = () => {
  const h = crypto.createHash("sha256");
  for (const f of fs.readdirSync(src).filter((x) => /^(sinajee-\w+|Reservoir Core)\.jsx$/.test(x)).sort()) h.update(f + splitHead(fs.readFileSync(path.join(src, f), "utf8")).body);
  const dir = path.join(src, "Reservoir Icons"); for (const f of fs.readdirSync(dir).sort()) h.update(f + fs.readFileSync(path.join(dir, f), "utf8"));
  h.update(entry);
  return h.digest("hex");
};
const ccf = path.join(src, "core-version.json");
let coreName = name, coreKept = false, coreNew = null;
if (mode === "live") {
  const cur = coreHash(), st = fs.existsSync(ccf) ? JSON.parse(fs.readFileSync(ccf, "utf8")) : {};
  if (st.hash === cur && st.name && fs.existsSync(path.join(out, st.name + ".js"))) { coreName = st.name; coreKept = true; console.log("core unchanged, stays " + coreName); }
  else coreNew = { hash: cur, name };
}
(coreKept ? Promise.resolve() : esbuild.build({ entryPoints: ["sinajee-entry"], bundle: true, minify: true, define: { __PREVIEW__: mode === "preview" ? "true" : "false", __COMPONENTS_MANIFEST__: JSON.stringify(mode === "live" ? "/components.json" : "/components-test.json") }, format: "iife", target: "es2020", loader: { ".jsx": "jsx", ".js": "jsx", ".css": "text" }, jsx: "transform", logLevel: "error", plugins: [plugin], nodePaths: (process.env.NODE_PATH || "").split(":"), outfile: path.join(out, name + ".js") }))
  .then(async () => {
    if (coreNew) fs.writeFileSync(ccf, JSON.stringify(coreNew, null, 1) + "\n");
    await buildComponents();
    console.log(coreName + ".js", (fs.statSync(path.join(out, coreName + ".js")).size / 1e6).toFixed(2) + " MB");
    // The two Little Black Dress style sheets (LBD Desktop for dashboards, LBD Phone for phone screens) and the screen glow picture are their own served files, not part of the bundle: a style change never needs a new bundle or version number.
    ["lbd-desktop.css", "lbd-phone.css", "lbd-glow.png"].forEach((f) => fs.copyFileSync(path.join(src, f), path.join(out, f)));
    // A live build keeps this bundle and the one before it in the served folder and removes every older one, so old versions are never left public.
    if (mode === "live") {
      const all = fs.readdirSync(out).filter((f) => /^Reservoir-\d{4}\.\d{2}\.\d{2}-v\d+\.js$/.test(f) && f !== coreName + ".js");
      const rank = (f) => { const m = f.match(/(\d{4})\.(\d{2})\.(\d{2})-v(\d+)/); return Number(m[1] + m[2] + m[3]) * 1000 + Number(m[4]); };
      all.sort((a, b) => rank(b) - rank(a)).slice(1).forEach((f) => { fs.unlinkSync(path.join(out, f)); console.log("removed old bundle", f); });
    }
  })
  .catch((e) => { console.error(e.message || e); process.exit(1); });
