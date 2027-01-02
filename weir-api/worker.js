// Weir's own server. It has its own database (D1 "weir") and its own file store (R2 "weir-mail").
let jwksCache = { at: 0, keys: null };
const b64u = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=")), (c) => c.charCodeAt(0));
const parseJson = (s) => JSON.parse(new TextDecoder().decode(b64u(s)));
async function getKeys(env) {
  if (jwksCache.keys && Date.now() - jwksCache.at < 3600000) return jwksCache.keys;
  const res = await fetch(`https://login.microsoftonline.com/${env.TENANT_ID}/discovery/v2.0/keys`);
  if (!res.ok) throw new Error("jwks");
  jwksCache = { at: Date.now(), keys: (await res.json()).keys };
  return jwksCache.keys;
}
// Speed: setup statements (CREATE TABLE/INDEX IF NOT EXISTS, ALTER TABLE) and one time seeds are remembered in D1 per Worker build, so a cold Worker start reads one list instead of running dozens of setup calls.
let schemaSet = null;
let schemaLoading = null;
const SCHEMA_DDL = /^\s*(CREATE\s+(UNIQUE\s+)?(TABLE|INDEX)\s+IF\s+NOT\s+EXISTS|ALTER\s+TABLE)/i;
function schemaHash(str) {
  let a = 0x811c9dc5, b = 5381;
  for (let i = 0; i < str.length; i++) { const c = str.charCodeAt(i); a = Math.imul(a ^ c, 16777619) >>> 0; b = (Math.imul(b, 33) + c) >>> 0; }
  return a.toString(36) + b.toString(36) + str.length.toString(36);
}
async function schemaLoad(rawEnv) {
  if (schemaSet) return schemaSet;
  if (!schemaLoading) schemaLoading = (async () => {
    try {
      let rows;
      try { rows = ((await rawEnv.DB.prepare("SELECT h FROM schema_done WHERE b = ?").bind(WORKER_BUILD).all()).results) || []; }
      catch (e) {
        await rawEnv.DB.prepare("CREATE TABLE IF NOT EXISTS schema_done (h TEXT NOT NULL, b TEXT NOT NULL, PRIMARY KEY (h, b))").run();
        rows = [];
      }
      schemaSet = new Set(rows.map((r) => r.h));
      try { await rawEnv.DB.prepare("DELETE FROM schema_done WHERE b <> ?").bind(WORKER_BUILD).run(); } catch (e) { /* tidy up only */ }
    } catch (e) { schemaSet = new Set(); schemaSet.broken = true; }
    return schemaSet;
  })();
  return schemaLoading;
}
async function schemaMark(rawEnv, h) {
  if (!schemaSet || schemaSet.broken) return;
  schemaSet.add(h);
  try { await rawEnv.DB.prepare("INSERT OR IGNORE INTO schema_done (h, b) VALUES (?, ?)").bind(h, WORKER_BUILD).run(); } catch (e) { /* will just run again next start */ }
}
function schemaDb(rawEnv) {
  const db = rawEnv.DB;
  const noop = { bind() { return this; }, run: async () => ({ success: true, results: [] }), all: async () => ({ results: [] }), first: async () => null, raw: async () => [] };
  return {
    prepare(sql) {
      if (!schemaSet || !SCHEMA_DDL.test(sql)) return db.prepare(sql);
      const h = schemaHash(sql);
      if (schemaSet.has(h)) return noop;
      const st = db.prepare(sql);
      return {
        bind() { return this; },
        async run() {
          try { const r = await st.run(); await schemaMark(rawEnv, h); return r; }
          catch (e) { if (/duplicate column|already exists/i.test(String(e && e.message || e))) await schemaMark(rawEnv, h); throw e; }
        },
        all: () => st.all(), first: () => st.first(), raw: () => st.raw()
      };
    },
    batch: (x) => db.batch(x),
    exec: (q) => db.exec(q)
  };
}
// Runs fn once per Worker build (the seeds and moves that only need doing after a deploy).
async function schemaOnce(env, name, fn) {
  if (schemaSet && !schemaSet.broken && schemaSet.has("once:" + name)) return;
  await fn();
  await schemaMark(env, "once:" + name);
}
// Device sessions. One Microsoft sign in on a device starts a session that the app holds itself. It lasts 30 days from the last use and every use renews it. Only a hash of the token is kept here.
const SESSION_MS = 30 * 24 * 60 * 60 * 1000;
// Every device session started before this moment is ended once, so each device signs in with Microsoft again and holds the Access level names.
const SESSIONS_VALID_FROM = Date.UTC(2026, 11, 26, 6, 15);
let sessionTableDone = false;
async function sessionTable(env) {
  if (sessionTableDone) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS device_sessions (hash TEXT PRIMARY KEY, email TEXT NOT NULL, name TEXT, tier TEXT NOT NULL, ua TEXT, created INTEGER NOT NULL, last_used INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS device_sessions_email ON device_sessions (email)").run();
  await schemaOnce(env, "end_old_sessions", () => env.DB.prepare("DELETE FROM device_sessions WHERE created < ?").bind(SESSIONS_VALID_FROM).run());
  sessionTableDone = true;
}
async function sessionHash(token) {
  return btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token))))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
async function sessionVerify(env, token) {
  await sessionTable(env);
  const hash = await sessionHash(token);
  const row = await env.DB.prepare("SELECT email, name, tier, last_used FROM device_sessions WHERE hash = ?").bind(hash).first();
  if (!row) throw new Error("no session");
  const now = Date.now();
  if (now - row.last_used > SESSION_MS) {
    await env.DB.prepare("DELETE FROM device_sessions WHERE hash = ?").bind(hash).run();
    throw new Error("session expired");
  }
  if (now - row.last_used > 60000) await env.DB.prepare("UPDATE device_sessions SET last_used = ? WHERE hash = ?").bind(now, hash).run();
  return { tier: row.tier, name: row.name || "", email: row.email, sessionHash: hash };
}
async function sessionStart(env, user, ua) {
  await sessionTable(env);
  const token = "rs1." + b64enc(crypto.getRandomValues(new Uint8Array(32)));
  const now = Date.now();
  await env.DB.prepare("INSERT INTO device_sessions (hash, email, name, tier, ua, created, last_used) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(await sessionHash(token), user.email, user.name || "", user.tier, String(ua || "").slice(0, 200), now, now).run();
  if (Math.random() < 0.05) await env.DB.prepare("DELETE FROM device_sessions WHERE last_used < ?").bind(now - SESSION_MS).run();
  return token;
}
async function verifyToken(request, env) {
  const h = request.headers.get("Authorization") || "";
  if (!h.startsWith("Bearer ")) throw new Error("no token");
  const token = h.slice(7);
  if (token.startsWith("rs1.")) return sessionVerify(env, token);
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("bad token");
  const header = parseJson(parts[0]);
  const claims = parseJson(parts[1]);
  if (header.alg !== "RS256") throw new Error("alg");
  let keys = await getKeys(env);
  let jwk = keys.find((k) => k.kid === header.kid);
  if (!jwk) { jwksCache.keys = null; keys = await getKeys(env); jwk = keys.find((k) => k.kid === header.kid); }
  if (!jwk) throw new Error("kid");
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64u(parts[2]), new TextEncoder().encode(parts[0] + "." + parts[1]));
  if (!ok) throw new Error("signature");
  const now = Math.floor(Date.now() / 1000);
  if (claims.exp < now - 60 || (claims.nbf && claims.nbf > now + 60)) throw new Error("expired");
  if (claims.tid !== env.TENANT_ID) throw new Error("tenant");
  if (claims.aud !== env.CLIENT_ID && claims.aud !== `api://${env.CLIENT_ID}`) throw new Error("aud");
  const issOk = claims.iss === `https://login.microsoftonline.com/${env.TENANT_ID}/v2.0` || claims.iss === `https://sts.windows.net/${env.TENANT_ID}/`;
  if (!issOk) throw new Error("iss");
  const roles = Array.isArray(claims.roles) ? claims.roles : [];
  const level = ACCESS_LEVELS.find((l) => roles.includes(l.value));
  const tier = level && level.value;
  if (!tier) throw new Error("no role");
  return { tier, name: claims.name || claims.preferred_username || "", email: String(claims.email || claims.preferred_username || claims.upn || "").toLowerCase() };
}
// ---- Access levels. The one list of levels. Each value is the name of an app role on the Reservoir enterprise app in Entra, and rank 0 is the highest. Every check in this Worker names the lowest level it needs and hasAccess decides who passes. ----
const ACCESS_LEVELS = [
  { value: "Access0", name: "Sinajee Development", rank: 0 },
  { value: "Access1", name: "Senior Team", rank: 1 },
  { value: "Access2", name: "Mid Team", rank: 2 },
  { value: "Access3", name: "General Team", rank: 3 }
];
const accessLevel = (value) => ACCESS_LEVELS.find((l) => l.value === value);
const hasAccess = (user, lowest) => { const mine = accessLevel(user && user.tier); return !!mine && mine.rank <= accessLevel(lowest).rank; };
// Names saved before the levels were renamed (T1 to T5) become the new names. Run when a table that holds a level is first used.
const RENAME_OLD_LEVELS = "tier = CASE tier WHEN 'T1' THEN 'Access1' WHEN 'T2' THEN 'Access2' ELSE 'Access3' END WHERE tier IN ('T1', 'T2', 'T3', 'T4', 'T5')";
// APP ADDRESSES. ALLOWED_ORIGIN holds one web address per app, separated by commas (Reservoir first, then Weir). A request is answered for the address it came from, so each app is allowed on its own and Reservoir and Weir can run side by side. Anything that builds a link back to an app uses originFor, which gives the address of the app that made the request, or the first address when no app did (the timed jobs).
const originList = (env) => String(env.ALLOWED_ORIGIN || "").split(",").map((x) => x.trim().replace(/\/$/, "")).filter(Boolean);
const originFor = (env) => env.REQUEST_ORIGIN || originList(env)[0] || "";
const requestOrigin = (env, request) => {
  const asked = String(request.headers.get("Origin") || "").trim().replace(/\/$/, "").toLowerCase();
  return originList(env).find((o) => o.toLowerCase() === asked) || "";
};
const cors = (env) => ({
  "Access-Control-Allow-Origin": env.REQUEST_ORIGIN || originList(env)[0] || env.ALLOWED_ORIGIN,
  "Access-Control-Allow-Headers": "Authorization, Content-Type, X-View-As, X-View-Only",
  "Access-Control-Allow-Methods": "GET, PUT, POST, PATCH, DELETE, OPTIONS",
  "Access-Control-Max-Age": "86400",
  Vary: "Origin"
});
const reply = (env, status, body) => new Response(body === null ? null : JSON.stringify(body), { status, headers: { ...cors(env), "Content-Type": "application/json", "Cache-Control": "no-store" } });
// ---- SharePoint document storage through Microsoft Graph (Reservoir site, app only access) ----
const GRAPH = "https://graph.microsoft.com/v1.0";
const GRAPH_CLIENT_ID_DEFAULT = "9748df41-dbe2-47ce-ba3d-34bafa8670a7";
const GRAPH_SITE_ID_DEFAULT = "directflowplumbing.sharepoint.com,1f11da18-92c7-4490-aa35-79124b6fa696,3857ff5c-4f9e-491a-bd93-959c29dd3fac";
const CHUNK = 320 * 1024 * 10;
let graphToken = { at: 0, value: "" };
async function getGraphToken(env) {
  if (graphToken.value && Date.now() < graphToken.at) return graphToken.value;
  if (!env.GRAPH_CLIENT_SECRET) throw new Error("graph secret missing");
  const body = new URLSearchParams({ client_id: env.GRAPH_CLIENT_ID || GRAPH_CLIENT_ID_DEFAULT, client_secret: env.GRAPH_CLIENT_SECRET, scope: "https://graph.microsoft.com/.default", grant_type: "client_credentials" });
  const res = await fetch(`https://login.microsoftonline.com/${env.TENANT_ID}/oauth2/v2.0/token`, { method: "POST", body });
  if (!res.ok) throw new Error("graph token " + res.status);
  const j = await res.json();
  graphToken = { value: j.access_token, at: Date.now() + (j.expires_in - 300) * 1000 };
  return graphToken.value;
}
const siteId = (env) => env.GRAPH_SITE_ID || GRAPH_SITE_ID_DEFAULT;
const pathOf = (segs) => segs.map((x) => encodeURIComponent(x)).join("/");
// Every call to Microsoft is counted, so a refusal can be tied to how busy Reservoir was in the minute before it. The count is per running copy of the Worker.
let GRAPH_RECENT = [];
const graphCallsMinute = () => { const cut = Date.now() - 60000; GRAPH_RECENT = GRAPH_RECENT.filter((t) => t > cut); return GRAPH_RECENT.length; };
let graphLogMade = false;
async function graphLogTable(env) {
  if (graphLogMade) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS graph_log (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT, path TEXT, first_status INTEGER, final_status INTEGER, tries INTEGER, waited_ms INTEGER, took_ms INTEGER, retry_after TEXT, request_id TEXT, reply TEXT, calls_minute INTEGER, kind TEXT)").run();
  graphLogMade = true;
}
// Writes one row for a call that Microsoft refused or answered with a server error, that needed a retry, that took over eight seconds, or that failed to connect. Never allowed to break the call itself.
function graphLogWrite(env, row) {
  const job = (async () => {
    await graphLogTable(env);
    await env.DB.prepare("INSERT INTO graph_log (at, path, first_status, final_status, tries, waited_ms, took_ms, retry_after, request_id, reply, calls_minute, kind) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(new Date().toISOString(), row.path, row.first, row.final, row.tries, row.waited, row.took, row.retryAfter, row.reqId, row.reply, row.calls, row.kind).run();
    await env.DB.prepare("DELETE FROM graph_log WHERE id <= (SELECT MAX(id) FROM graph_log) - 300").run();
  })().catch((e) => console.log("graph log failed", String(e && e.message || e)));
  try { if (MAIL_CTX && MAIL_CTX.waitUntil) MAIL_CTX.waitUntil(job); } catch (e) { /* the write simply runs unattended */ }
}
const graphPathOf = (url) => String(url).replace(GRAPH, "").split("?")[0].replace(/\/(messages|attachments|mailFolders|events|items)\/[^/]+/g, "/$1/...").slice(0, 160);
// Each mailbox is allowed two Microsoft calls in flight at once on this server. A call is a lease that expires on its own after 20 seconds, so a request that is cancelled part way can never hold a mailbox shut. A call that has waited 8 seconds goes ahead anyway, so nothing can wait for ever. Each request waits on its own timer and never on another request.
const GRAPH_LEASES = new Map();
const GRAPH_PER_BOX = 2;
async function graphSlot(url) {
  const m = String(url).match(/\/users\/([^/?]+)/i);
  if (!m) return () => {};
  const key = m[1].toLowerCase();
  const leases = GRAPH_LEASES.get(key) || new Set();
  GRAPH_LEASES.set(key, leases);
  const mine = { until: 0 };
  const waitFrom = Date.now();
  for (;;) {
    const now = Date.now();
    for (const l of leases) if (l.until <= now) leases.delete(l);
    if (leases.size < GRAPH_PER_BOX || now - waitFrom > 8000) break;
    await new Promise((r) => setTimeout(r, 100));
  }
  mine.until = Date.now() + 20000;
  leases.add(mine);
  return () => { leases.delete(mine); };
}
async function graphFetch(env, url, init = {}) {
  const token = await getGraphToken(env);
  // Microsoft answers 429 (throttled) or 503 when it is asked for too much at once. Wait the time it names and ask again, up to three times.
  const started = Date.now();
  let res, first = 0, waited = 0, tries = 0, retryAfter = "", reqId = "", reply = "";
  for (let attempt = 0; attempt < 4; attempt++) {
    GRAPH_RECENT.push(Date.now());
    tries++;
    try {
      const free = await graphSlot(url);
      try { res = await fetch(url.startsWith("http") ? url : GRAPH + url, { ...init, headers: { Authorization: `Bearer ${token}`, ...(init.headers || {}) } }); } finally { free(); }
    } catch (e) {
      graphLogWrite(env, { path: graphPathOf(url), first: 0, final: 0, tries, waited, took: Date.now() - started, retryAfter: "", reqId: "", reply: String(e && e.message || e).slice(0, 300), calls: graphCallsMinute(), kind: "no connection" });
      throw e;
    }
    if (!first) first = res.status;
    if (res.status === 429 || res.status >= 500) {
      retryAfter = res.headers.get("Retry-After") || retryAfter;
      reqId = res.headers.get("request-id") || res.headers.get("client-request-id") || reqId;
      try { reply = (await res.clone().text()).slice(0, 400); } catch (e) { reply = ""; }
    }
    // When Microsoft says its own queue is full, asking again straight away only adds to the pile, so the refusal is passed on.
    if (res.status === 503 && /Request Queue Full/i.test(reply)) break;
    if ((res.status !== 429 && res.status !== 503) || attempt === 3) break;
    const wait = Math.min(10, Math.max(1, Number(res.headers.get("Retry-After")) || 2 * (attempt + 1)));
    waited += wait * 1000;
    await new Promise((r) => setTimeout(r, wait * 1000));
  }
  const took = Date.now() - started;
  const bad = res.status === 429 || res.status >= 500;
  if (bad || tries > 1 || took > 8000) graphLogWrite(env, { path: graphPathOf(url), first, final: res.status, tries, waited, took, retryAfter, reqId, reply, calls: graphCallsMinute(), kind: bad ? "refused" : tries > 1 ? "refused then answered" : "slow" });
  return res;
}
async function uploadToSharePoint(env, segs, fileName, bytes, contentType, replace) {
  const behaviour = replace ? "replace" : "rename";
  const base = `/sites/${siteId(env)}/drive/root:/${pathOf([...segs, fileName])}:`;
  if (bytes.byteLength <= 4 * 1024 * 1024) {
    const res = await graphFetch(env, `${base}/content?@microsoft.graph.conflictBehavior=${behaviour}`, { method: "PUT", headers: { "Content-Type": contentType || "application/octet-stream" }, body: bytes });
    if (!res.ok) throw new Error("upload " + res.status);
    return res.json();
  }
  const sess = await graphFetch(env, `${base}/createUploadSession`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ item: { "@microsoft.graph.conflictBehavior": behaviour } }) });
  if (!sess.ok) throw new Error("session " + sess.status);
  const { uploadUrl } = await sess.json();
  let last;
  for (let start = 0; start < bytes.byteLength; start += CHUNK) {
    const end = Math.min(start + CHUNK, bytes.byteLength);
    const res = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Length": String(end - start), "Content-Range": `bytes ${start}-${end - 1}/${bytes.byteLength}` }, body: bytes.slice(start, end) });
    if (!res.ok && res.status !== 202) throw new Error("chunk " + res.status);
    last = res;
  }
  return last.json();
}
// ---- Xero bills by email (Microsoft Graph sendMail from a DFP mailbox) ----
const MAIL_SENDER_DEFAULT = "accounts@directflow.com.au";
const toB64 = (buf) => {
  const b = new Uint8Array(buf);
  let out = "";
  for (let i = 0; i < b.length; i += 0x8000) out += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
  return btoa(out);
};
// ---- Header Text: card headlines Tayler and Andrey have edited. Kept in Development / Header Text / headers.json. ----
const HEADS_SEGS = ["Development", "Header Text"];
let headsCache = { at: 0, map: null };
async function headsRead(env, fresh) {
  if (!fresh && headsCache.map && Date.now() - headsCache.at < 30000) return headsCache.map;
  let map = {};
  const dl = await graphFetch(env, `/sites/${siteId(env)}/drive/root:/${pathOf([...HEADS_SEGS, "headers.json"])}:/content`, { redirect: "manual" });
  if (dl.status !== 404) {
    const loc = dl.headers.get("Location");
    const file = loc ? await fetch(loc) : dl;
    if (file.ok) { try { map = JSON.parse(await file.text()) || {}; } catch (e) { map = {}; } }
  }
  headsCache = { at: Date.now(), map };
  return map;
}
async function headsWrite(env, map) {
  const bytes = new TextEncoder().encode(JSON.stringify(map, null, 1)).buffer;
  await uploadToSharePoint(env, HEADS_SEGS, "headers.json", bytes, "application/json", true);
  headsCache = { at: Date.now(), map };
}
// While testing, a director viewing as someone can do everything that person can. Set false before go live to make View As read only again.
const VIEW_AS_WRITES = true;
// The time something was processed is stored as a full Melbourne date and time with its offset, like 2026-12-19T11:31:05+11:00. The first ten characters are always the Melbourne date.
const melbStamp = (ms) => {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Australia/Melbourne", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23", timeZoneName: "longOffset" }).formatToParts(new Date(ms === undefined ? Date.now() : ms));
  const g = (t) => (p.find((x) => x.type === t) || {}).value || "";
  const off = g("timeZoneName").replace("GMT", "") || "+00:00";
  return `${g("year")}-${g("month")}-${g("day")}T${g("hour")}:${g("minute")}:${g("second")}${off.length === 3 ? off + ":00" : off}`;
};
// ---- Sandbox lock. Switched on only when the Worker has SANDBOX = "1" (the Sandbox Worker). On the live Worker sandboxEnv stays null and every call goes straight through. ----
// In Sandbox every outgoing call is checked here. Reads go through. Mail that would be sent is redirected to one inbox (Tayler). Every other write to Microsoft, Xero or AroFlo is refused. Xero and AroFlo writes open only when their own test switch is set on the Sandbox Worker.
let sandboxEnv = null;
const realFetch = globalThis.fetch.bind(globalThis);
function fetch(input, init) { return sandboxEnv ? sandboxFetch(input, init) : realFetch(input, init); }
const sandboxMailTo = () => String((sandboxEnv && sandboxEnv.SANDBOX_MAIL_TO) || "tayler@directflow.com.au").toLowerCase();
const sandboxBlock = (why) => { console.log("sandbox blocked: " + why); return new Response(JSON.stringify({ error: { code: "SandboxBlocked", message: "Blocked in Sandbox: " + why } }), { status: 403, headers: { "Content-Type": "application/json" } }); };
const sandboxAuth = (init) => { const h = (init && init.headers) || {}; return h instanceof Headers ? h.get("Authorization") : (h.Authorization || h.authorization || ""); };
const sandboxRecipients = () => [{ emailAddress: { address: sandboxMailTo() } }];
async function sandboxDraft(msgUrl, init) {
  // A message may only be changed or sent from Sandbox when it is a draft.
  const r = await realFetch(msgUrl + "?$select=isDraft,subject", { headers: { Authorization: sandboxAuth(init) } });
  if (!r.ok) return null;
  const j = await r.json().catch(() => null);
  return j && j.isDraft === true ? j : null;
}
async function sandboxGraph(input, init, url, method) {
  const path = url.pathname.replace(/^\/v1\.0/, "");
  const target = String(input);
  if (method === "POST" && path === "/$batch") {
    let j = null;
    try { j = JSON.parse(String(init.body)); } catch (e) { j = null; }
    const reqs = j && Array.isArray(j.requests) ? j.requests : null;
    if (reqs && reqs.every((x) => String(x && x.method || "GET").toUpperCase() === "GET")) return realFetch(input, init);
    return sandboxBlock("a batch that writes to Microsoft");
  }
  if (method === "POST" && /^\/users\/[^/]+\/sendMail$/.test(path)) {
    let j = null;
    try { j = JSON.parse(String(init.body)); } catch (e) { j = null; }
    if (!j || !j.message) return sandboxBlock("sendMail with no message");
    const m = j.message;
    m.toRecipients = sandboxRecipients(); m.ccRecipients = []; m.bccRecipients = []; delete m.replyTo;
    m.subject = /^\[Sandbox\]/.test(String(m.subject || "")) ? m.subject : "[Sandbox] " + String(m.subject || "");
    j.saveToSentItems = false;
    return realFetch(input, { ...init, body: JSON.stringify(j) });
  }
  const msg = /^(\/users\/[^/]+\/messages\/[^/]+)(\/.*)?$/.exec(path);
  if (method === "POST" && msg && msg[2] === "/send") {
    const d = await sandboxDraft(GRAPH + msg[1], init);
    if (!d) return sandboxBlock("send of something that is not a draft");
    const p = await realFetch(GRAPH + msg[1], { method: "PATCH", headers: { Authorization: sandboxAuth(init), "Content-Type": "application/json" }, body: JSON.stringify({ toRecipients: sandboxRecipients(), ccRecipients: [], bccRecipients: [], subject: /^\[Sandbox\]/.test(String(d.subject || "")) ? d.subject : "[Sandbox] " + String(d.subject || "") }) });
    if (!p.ok) return sandboxBlock("could not redirect the draft before sending");
    return realFetch(input, init);
  }
  if (method === "POST" && msg && /^\/(createReply|createReplyAll|createForward)$/.test(msg[2] || "")) return realFetch(input, init);
  if (method === "POST" && /^\/users\/[^/]+\/(mailFolders\/[^/]+\/)?messages$/.test(path)) return realFetch(input, init);
  if (method === "POST" && msg && /^\/attachments(\/createUploadSession)?$/.test(msg[2] || "")) {
    if (!(await sandboxDraft(GRAPH + msg[1], init))) return sandboxBlock("attachment on something that is not a draft");
    return realFetch(input, init);
  }
  if (method === "PATCH" && msg && !msg[2]) {
    let j = null;
    try { j = JSON.parse(String(init.body)); } catch (e) { j = null; }
    const safe = ["subject", "body", "toRecipients", "ccRecipients", "bccRecipients", "importance"];
    if (!j || !Object.keys(j).every((k) => safe.includes(k))) return sandboxBlock("change to an email");
    if (!(await sandboxDraft(GRAPH + msg[1], init))) return sandboxBlock("change to something that is not a draft");
    return realFetch(input, init);
  }
  return sandboxBlock(method + " " + path);
}
async function sandboxFetch(input, init) {
  const isReq = typeof Request !== "undefined" && input instanceof Request;
  const url = new URL(isReq ? input.url : String(input));
  const method = String((init && init.method) || (isReq && input.method) || "GET").toUpperCase();
  if (method === "GET" || method === "HEAD") return realFetch(input, init);
  const host = url.hostname;
  if (host === "login.microsoftonline.com" && /\/oauth2\/v2\.0\/token$/.test(url.pathname)) return realFetch(input, init);
  if (host === "graph.microsoft.com") return sandboxGraph(input, init, url, method);
  if ((host === "identity.xero.com" || host === "api.xero.com") && sandboxEnv.SANDBOX_XERO === "demo") return realFetch(input, init);
  if (host === "api.aroflo.com" && sandboxEnv.SANDBOX_AROFLO === "test") return realFetch(input, init);
  return sandboxBlock(method + " " + host + url.pathname);
}
const WORKER_BUILD = "Weir-API-2027.01.02-v1";
const b64enc = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
async function linkSign(env, text) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.LINK_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64enc(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(text)));
}
// ---- Go live lock. While testing, a director (Access1 and above) can remove closed requests. On go live day the director presses Lock Request Removal on the Development screen. From then on nobody can remove a request, so every request stays on record. There is no unlock in the app. ----
// One settings table for everything that is a name and a value: go live switches (launch.*), company passwords and IDs (secret.*) and the flags for one time migrations already run (migration.*). It replaces launch_settings, secrets and dfp_migrations. The first start after this deploy copies those three across once. They are then no longer read or written, and are left in place until Tayler says to drop them.
let settingsTableMade = false;
async function settingsTable(env) {
  if (settingsTableMade) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS app_settings (key TEXT PRIMARY KEY, value TEXT, detail TEXT, by_name TEXT, at TEXT DEFAULT (datetime('now')))").run();
  const merged = await env.DB.prepare("SELECT key FROM app_settings WHERE key = 'migration.settings_merge_v1'").first();
  if (!merged) {
    const has = async (t) => !!(await env.DB.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?").bind(t).first());
    if (await has("launch_settings")) await env.DB.prepare("INSERT OR IGNORE INTO app_settings (key, value, by_name, at) SELECT 'launch.' || key, value, set_by, set_at FROM launch_settings").run();
    if (await has("secrets")) {
      const sc = new Set((((await env.DB.prepare("PRAGMA table_info(secrets)").all()).results) || []).map((c) => c.name));
      await env.DB.prepare(`INSERT OR IGNORE INTO app_settings (key, value, by_name, at) SELECT 'secret.' || key, value, ${sc.has("updated_by") ? "updated_by" : "NULL"}, ${sc.has("updated_at") ? "updated_at" : "datetime('now')"} FROM secrets`).run();
    }
    if (await has("dfp_migrations")) await env.DB.prepare("INSERT OR IGNORE INTO app_settings (key, detail, at) SELECT 'migration.' || name, detail, done_at FROM dfp_migrations").run();
    await env.DB.prepare("INSERT OR IGNORE INTO app_settings (key, detail) VALUES ('migration.settings_merge_v1', 'launch_settings, secrets and dfp_migrations copied in')").run();
  }
  settingsTableMade = true;
}
// The Timesheets screen reads only what is already stored here. It never calls Xero.
// ---- Real access levels, as set on each person in Microsoft Entra (the Access0 to Access3 app roles on the Reservoir enterprise app). Read through Graph with the app's own login. Needs the Graph app to hold the Directory.Read.All application permission with admin consent. Read only. Kept for five minutes. ----
let accessTiersCache = { at: 0, value: null };
async function accessTiers(env) {
  if (accessTiersCache.value && Date.now() - accessTiersCache.at < 300000) return accessTiersCache.value;
  const get = async (path) => {
    let res = await graphFetch(env, path);
    // A 403 can come from a Graph token fetched before the permission was granted (roles are fixed inside the token). Fetch a fresh one and try once more.
    if (res.status === 403) { graphToken = { value: null, at: 0 }; res = await graphFetch(env, path); }
    const text = await res.text();
    let json;
    try { json = JSON.parse(text); } catch (e) { json = null; }
    if (!res.ok) {
      let who = "";
      if (res.status === 403) {
        try {
          const c = JSON.parse(atob(String(graphToken.value).split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
          who = ` The Worker's Graph login is app ${c.appid || c.azp || "unknown"} and its token holds: ${(c.roles || []).join(", ") || "no application permissions at all"}.`;
        } catch (e) { who = ""; }
      }
      throw new Error(`Graph answered ${res.status} for ${path.split("?")[0]}. ${json && json.error && json.error.message ? json.error.message : text.slice(0, 160)}${who}`);
    }
    return json || {};
  };
  const sp = (await get(`/servicePrincipals?$filter=appId eq '${env.CLIENT_ID}'&$select=id,appRoles`)).value || [];
  if (!sp.length) throw new Error("The Reservoir enterprise app was not found in Entra.");
  const roleOf = {};
  (sp[0].appRoles || []).forEach((r) => { if (accessLevel(r.value)) roleOf[r.id] = r.value; });
  const tiers = {};
  const give = (u, tier) => {
    for (const k of [u.userPrincipalName, u.mail]) {
      const e = String(k || "").trim().toLowerCase();
      if (e && (!tiers[e] || accessLevel(tier).rank < accessLevel(tiers[e]).rank)) tiers[e] = tier;
    }
  };
  let next = `/servicePrincipals/${sp[0].id}/appRoleAssignedTo?$top=100`;
  for (let page = 0; next && page < 5; page++) {
    const j = await get(next);
    for (const a of j.value || []) {
      const tier = roleOf[a.appRoleId];
      if (!tier) continue;
      if (a.principalType === "User") give(await get(`/users/${a.principalId}?$select=userPrincipalName,mail`), tier);
      else if (a.principalType === "Group") for (const m of ((await get(`/groups/${a.principalId}/transitiveMembers/microsoft.graph.user?$select=userPrincipalName,mail&$top=200`)).value || [])) give(m, tier);
    }
    next = j["@odata.nextLink"] || "";
  }
  accessTiersCache = { at: Date.now(), value: tiers };
  return tiers;
}
// ---- AroFlo (API v2, personal access token). Read only. Access1 and above. The token is the Worker secret AROFLO_TOKEN and is never returned. ----
const AROFLO_BASE = "https://api.aroflo.com/v2";
async function arofloGet(env, path) { return arofloGetRaw(env, path); }
async function arofloGetRaw(env, path) {
  const res = await fetch(AROFLO_BASE + path, { method: "GET", headers: { Authorization: "Bearer " + env.AROFLO_TOKEN, Accept: "application/json" } });
  const text = await res.text();
  let json;
  try { json = JSON.parse(text); } catch (e) { json = null; }
  return { ok: res.ok, status: res.status, json, text: text.slice(0, 1200), contentType: res.headers.get("content-type") || "" };
}
// Flattens any JSON into [path, value] pairs so the app can list every field AroFlo sent, whatever its shape.
function arofloFlat(value, prefix, out, depth) {
  if (out.length > 400) return out;
  if (value === null || value === undefined) { if (prefix) out.push([prefix, ""]); return out; }
  if (Array.isArray(value)) {
    if (!value.length) { if (prefix) out.push([prefix, "(empty list)"]); return out; }
    if (depth >= 4) { out.push([prefix, `(${value.length} items)`]); return out; }
    value.slice(0, 20).forEach((v, i) => arofloFlat(v, `${prefix}[${i}]`, out, depth + 1));
    return out;
  }
  if (typeof value === "object") {
    if (depth >= 4) { out.push([prefix, "(more fields)"]); return out; }
    Object.keys(value).forEach((k) => arofloFlat(value[k], prefix ? `${prefix}.${k}` : k, out, depth + 1));
    return out;
  }
  out.push([prefix, String(value)]);
  return out;
}
// The list of records inside whatever AroFlo returned: a bare list, or the first list found under a key.
function arofloList(json) {
  if (Array.isArray(json)) return json;
  if (json && typeof json === "object") {
    for (const k of ["data", "items", "results", "projects", "records", "rows"]) if (Array.isArray(json[k])) return json[k];
    for (const k of Object.keys(json)) if (Array.isArray(json[k])) return json[k];
    for (const k of Object.keys(json)) if (json[k] && typeof json[k] === "object") { const inner = arofloList(json[k]); if (inner) return inner; }
  }
  return null;
}
// Everything in the reply that is not the list itself (paging details, totals, links), so the way AroFlo pages its answers can be read and followed.
function arofloMeta(json) {
  if (!json || typeof json !== "object" || Array.isArray(json)) return [];
  const out = [];
  for (const k of Object.keys(json)) {
    const v = json[k];
    if (Array.isArray(v)) continue;
    arofloFlat(v, k, out, 1);
  }
  return out.slice(0, 40);
}
// Works out how many pages AroFlo has from its paging details, when it says. Returns 0 when it does not.
function arofloLastPage(meta, listLength) {
  const num = (re) => { const h = meta.find(([k, v]) => re.test(k.split(".").pop()) && v !== "" && Number.isFinite(Number(v))); return h ? Number(h[1]) : 0; };
  const pages = num(/^(total_?pages|page_?count|last_?page|num_?pages|pages|totalPages|pageCount|lastPage)$/i);
  if (pages > 1) return pages;
  const total = num(/^(total|count|total_?count|total_?items|total_?results|totalCount|totalItems|totalResults)$/i);
  const size = num(/^(per_?page|page_?size|limit|perPage|pageSize)$/i) || listLength;
  if (total > size && size > 0) return Math.ceil(total / size);
  return 0;
}
// Picks the project number, client and site address out of one record by field name. Anything not found stays blank, and the full record is always passed on too.
function arofloShape(rec) {
  const flat = arofloFlat(rec, "", [], 0).filter(([, v]) => v !== "" && v !== "(empty list)");
  const find = (want, avoid) => {
    for (const re of want) {
      const hit = flat.find(([k]) => re.test(k) && !(avoid && avoid.test(k)));
      if (hit) return hit[1];
    }
    return "";
  };
  const number = find([/project.*(number|no|num|code|ref)$/i, /(^|\.)(number|projectnumber|jobnumber|ref|reference)$/i, /(^|\.)id$/i]);
  const client = find([/client.*name/i, /customer.*name/i, /(^|\.)client$/i, /(^|\.)customer$/i, /client/i, /customer/i], /address|email|phone|id$/i);
  const parts = flat.filter(([k]) => /(site|location|project|job).*(address|street|suburb|city|town|state|postcode|postal)/i.test(k) && !/client|customer|billing|postal.*client/i.test(k)).map(([, v]) => v);
  let address = parts.length ? Array.from(new Set(parts)).join(", ") : "";
  if (!address) address = find([/(^|\.)address/i, /street/i], /client|customer|billing|email/i);
  const when = flat.find(([k, v]) => /(created|added|loaded|inserted|entered|logged)/i.test(k) && /^\d{4}-\d{2}-\d{2}/.test(v));
  return { number: String(number || ""), client: String(client || ""), address: String(address || ""), when: when ? when[1] : "" };
}
const MAILBOXES = [
  { id: "jobs", label: "DFP Jobs", address: "dfpjobs@directflow.com.au", lowest: "Access2" },
  { id: "maintenance", label: "Maintenance", address: "maintenance@directflow.com.au", lowest: "Access2", who: ["tayler@directflow.com.au"] },
  { id: "accounts", label: "Accounts", address: "accounts@directflow.com.au", lowest: "Access1" },
  { id: "tayler", label: "Tayler", address: "tayler@directflow.com.au", only: ["tayler@directflow.com.au"] }
];
const mailAddress = (env, b) => String((env && env["MAILBOX_" + b.id.toUpperCase()]) || b.address).toLowerCase();
const mailAllowed = (b, user) => b.who && !(b.who.includes(String(user.email || "").toLowerCase()) || (hasAccess(user, "Access1") && /^tayler/i.test(String(user.email || "")))) ? false : b.only ? (b.only.includes(String(user.email || "").toLowerCase()) || (b.id === "tayler" && hasAccess(user, "Access1") && (/^tayler/i.test(String(user.email || "")) || /^tayler\b/i.test(String(user.name || ""))))) : hasAccess(user, b.lowest);
const mxAddr = (a) => a ? [a.street, a.city, a.state, a.postalCode].filter(Boolean).join(", ").slice(0, 160) : "";
// Client logos: a SharePoint folder (Reservoir site, beside Workplace Culture and Fleet Management) where each file is named for the web address it stands for, such as vestbuild.com.au.png.
const LOGO_HOMES = [["Branding & Marketing", "Client Logos"], ["Reservoir", "Branding & Marketing", "Client Logos"]];
let logoIndex = { at: 0, map: null };
let logoBuilding = null;
let avatarCache = { at: 0, items: null };
const LOGO_EXT = /\.(png|jpe?g|svg|webp|gif)$/i;
// Lists the logo folder once. Every request that arrives while the list is being built waits for the same build.
async function logoBuild(env) {
  const map = new Map();
  for (const segs of LOGO_HOMES) {
    let next = `/sites/${siteId(env)}/drive/root:/${pathOf(segs)}:/children?$top=999&$select=id,name,file`, found = false;
    for (let n = 0; next && n < 10; n++) {
      const r = await graphFetch(env, next);
      if (!r.ok) break;
      found = true;
      const j = await r.json();
      for (const it of j.value || []) if (it.file && LOGO_EXT.test(it.name || "")) map.set(String(it.name).toLowerCase().replace(LOGO_EXT, ""), it.id);
      next = j["@odata.nextLink"] || "";
    }
    if (found) break;
  }
  logoIndex = { at: Date.now(), map };
}
async function logoLookup(env, email, probe) {
  const dom = String(email || "").split("@")[1] || "";
  if (!dom) return null;
  if (!logoIndex.map || Date.now() - logoIndex.at > 600000) {
    if (!logoBuilding) logoBuilding = logoBuild(env).finally(() => { logoBuilding = null; });
    await logoBuilding;
  }
  const parts = dom.toLowerCase().split(".");
  let id = logoIndex.map.get(String(email).toLowerCase().trim()) || "";
  for (let i = 0; i < parts.length - 1 && !id; i++) { const k = parts.slice(i).join("."); if (logoIndex.map.has(k)) id = logoIndex.map.get(k); }
  // A mail system address (no reply, or a Xero sending address) only gets a logo from an exact web address file, never a guess from the name.
  const sysSender = /^(no-?reply|do-?not-?reply|donotreply|mailer-daemon|postmaster)/i.test(String(email).split("@")[0]) || /(^|\.)xero\.com$/.test(dom.toLowerCase());
  if (!id && !sysSender) { const stem = parts.length > 2 && /^(com|net|org|co|gov|edu)$/.test(parts[parts.length - 2]) ? parts[parts.length - 3] : parts[parts.length - 2]; for (const [name, v] of logoIndex.map) if (name.split(".")[0] === stem) { id = v; break; } if (!id && stem && stem.length >= 4) { const nz = (x) => String(x).toLowerCase().replace(/[^a-z0-9]/g, ""); const st = nz(stem); for (const [name, v] of logoIndex.map) { const n = nz(name.replace(/\.(com|net|org|co|au|nz|gov|edu)\b/g, "")); if (n && (n === st || n.startsWith(st) || (n.length >= 4 && st.startsWith(n)))) { id = v; break; } } } }
  if (!id) return null;
  logoIndex.lastName = ""; for (const [nm, v] of logoIndex.map) if (v === id) { logoIndex.lastName = nm; break; }
  if (probe) return true;
  const res = await graphFetch(env, `/sites/${siteId(env)}/drive/items/${encodeURIComponent(id)}/content`);
  return res.ok ? res : null;
}
// Contact approvals: a new sender with no contact waits here for Tayler to approve, change or skip. A skipped sender comes back after another 10 emails.
async function approvalsTable(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS contact_approvals (email TEXT PRIMARY KEY, box TEXT, name TEXT, status TEXT, logo INTEGER DEFAULT 0, cnt INTEGER DEFAULT 0, next_at INTEGER DEFAULT 0, created_at TEXT DEFAULT (datetime('now')))").run();
  try { await env.DB.prepare("ALTER TABLE contact_approvals ADD COLUMN msg TEXT").run(); } catch (e) {}
  await env.DB.prepare("DELETE FROM contact_approvals WHERE email LIKE '%aroflo%'").run();
  // One time (26.11.2026): every sender that was approved goes back to waiting, so each one is approved again and gets a real contact.
  try {
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS app_flags (k TEXT PRIMARY KEY, at TEXT)").run();
    const rd = await env.DB.prepare("SELECT k FROM app_flags WHERE k = 'approvals_reset_20261126'").first();
    if (!rd) {
      await env.DB.prepare("UPDATE contact_approvals SET status = 'pending', cnt = 1 WHERE status = 'approved'").run();
      await env.DB.prepare("INSERT OR IGNORE INTO app_flags (k, at) VALUES ('approvals_reset_20261126', datetime('now'))").run();
    }
  } catch (e) {}
}
async function approvalSeen(env, b, em, name, msgId) {
  em = String(em || "").toLowerCase().trim();
  if (!/^[^\s@'"<>]+@[^\s@'"<>]+$/.test(em) || /(@directflow\.com\.au$|aroflo)/.test(em) || /^(no-?reply|do-?not-?reply|mailer-daemon|postmaster)/.test(em)) return;
  await approvalsTable(env);
  const row = await env.DB.prepare("SELECT * FROM contact_approvals WHERE email = ?").bind(em).first();
  const tell = () => null; // Contact approval notices are off. Tayler approves contacts by hand.
  if (!row) {
    const owner = encodeURIComponent(mailAddress(env, b));
    const f = await graphFetch(env, `/users/${owner}/contacts?$filter=${encodeURIComponent(`emailAddresses/any(a:a/address eq '${em}')`)}&$select=id&$top=1`);
    const has = f.ok && ((await f.json()).value || []).length > 0;
    if (has) { await env.DB.prepare("INSERT INTO contact_approvals (email, box, name, status, cnt) VALUES (?, ?, ?, 'known', 1)").bind(em, b.id, String(name || "").slice(0, 120)).run(); return; }
    let logo = 0; try { const lg = await logoLookup(env, em); if (lg) logo = 1; } catch (e) {}
    await env.DB.prepare("INSERT INTO contact_approvals (email, box, name, status, logo, cnt, msg) VALUES (?, ?, ?, 'pending', ?, 1, ?)").bind(em, b.id, String(name || "").slice(0, 120), logo, String(msgId || "")).run();
    await tell(logo);
    return;
  }
  if (row.status === "known" || row.status === "approved") return;
  const cnt = (row.cnt || 0) + 1;
  if (row.status === "skipped" && cnt >= (row.next_at || 10)) {
    await env.DB.prepare("UPDATE contact_approvals SET cnt = ?, status = 'pending' WHERE email = ?").bind(cnt, em).run();
    await tell(!!row.logo);
  } else await env.DB.prepare("UPDATE contact_approvals SET cnt = ? WHERE email = ?").bind(cnt, em).run();
}
async function approvalScan(env, boxes) {
  await approvalsTable(env);
  let added = 0;
  const info = [];
  for (const b of boxes) {
    const row0 = { box: b.id, contacts: 0, senders: 0, added: 0, note: "" };
    info.push(row0);
    try {
      const owner = encodeURIComponent(mailAddress(env, b));
      const have = new Set();
      let next = `/users/${owner}/contacts?$top=500&$select=emailAddresses`;
      for (let n = 0; next && n < 10; n++) {
        const r = await graphFetch(env, next);
        if (!r.ok) { row0.note = "contacts " + r.status; break; }
        const j = await r.json();
        for (const c of j.value || []) for (const a of c.emailAddresses || []) have.add(String(a.address || "").toLowerCase());
        next = j["@odata.nextLink"] || "";
      }
      row0.contacts = have.size;
      const seen = new Map();
      next = `/users/${owner}/mailFolders/inbox/messages?$top=100&$select=id,from,receivedDateTime`;
      for (let n = 0; next && n < 6; n++) {
        const r = await graphFetch(env, next);
        if (!r.ok) { row0.note += " mail " + r.status; break; }
        const j = await r.json();
        for (const m of j.value || []) { const fa = (m.from && m.from.emailAddress) || {}; const em = String(fa.address || "").toLowerCase().trim(); if (em) { const o = seen.get(em) || { name: fa.name || "", n: 0, id: m.id }; o.n++; seen.set(em, o); } }
        next = j["@odata.nextLink"] || "";
      }
      row0.senders = seen.size;
      for (const [em, o] of seen) {
        if (have.has(em) || !/^[^\s@'"<>]+@[^\s@'"<>]+$/.test(em) || /(@directflow\.com\.au$|aroflo)/.test(em) || /^(no-?reply|do-?not-?reply|mailer-daemon|postmaster)/.test(em)) continue;
        const row = await env.DB.prepare("SELECT status FROM contact_approvals WHERE email = ?").bind(em).first();
        if (row) { await env.DB.prepare("UPDATE contact_approvals SET msg = ? WHERE email = ? AND status = 'pending' AND (msg IS NULL OR msg = '')").bind(String(o.id || ""), em).run(); continue; }
        let logo = 0; try { if (await logoLookup(env, em, true)) logo = 1; } catch (e) {}
        const nm = o.name && o.name.toLowerCase() !== em ? o.name : "";
        await env.DB.prepare("INSERT INTO contact_approvals (email, box, name, status, logo, cnt, msg) VALUES (?, ?, ?, 'pending', ?, ?, ?)").bind(em, b.id, String(nm).slice(0, 120), logo, o.n, String(o.id || "")).run();
        added++; row0.added++;
      }
    } catch (e) { row0.note += " error " + String(e && e.message || e).slice(0, 80); }
  }
  return { added, info };
}
// True when a JPEG carries camera details: its Exif block holds the camera make or model. The picture arrives as base64, and only its first 64 KB is read, which is where the Exif block sits.
function jpegHasCamera(b64) {
  try {
    const text = String(b64 || "").slice(0, 87380);
    const bin = atob(text.slice(0, text.length - (text.length % 4)));
    const u = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    if (u[0] !== 0xFF || u[1] !== 0xD8) return false;
    let p = 2;
    while (p + 4 < u.length && u[p] === 0xFF) {
      const marker = u[p + 1];
      const len = (u[p + 2] << 8) | u[p + 3];
      if (marker === 0xE1 && u[p + 4] === 0x45 && u[p + 5] === 0x78 && u[p + 6] === 0x69 && u[p + 7] === 0x66) {
        const t = p + 10;
        const le = u[t] === 0x49;
        const r16 = (o) => le ? u[o] | (u[o + 1] << 8) : (u[o] << 8) | u[o + 1];
        const r32 = (o) => le ? (u[o] | (u[o + 1] << 8) | (u[o + 2] << 16) | (u[o + 3] << 24)) >>> 0 : ((u[o] << 24) | (u[o + 1] << 16) | (u[o + 2] << 8) | u[o + 3]) >>> 0;
        const ifd = t + r32(t + 4);
        const count = r16(ifd);
        for (let i = 0; i < count; i++) { const tag = r16(ifd + 2 + i * 12); if (tag === 0x010F || tag === 0x0110) return true; }
        return false;
      }
      if (marker === 0xDA || len < 2) return false;
      p += 2 + len;
    }
  } catch (e) { /* not readable, so it is treated as a graphic */ }
  return false;
}
async function mailGraph(env, address, qs) {
  // qs is a path inside the mailbox, or the full next page link Graph handed back.
  const target = qs.startsWith(GRAPH + "/") ? qs : `/users/${encodeURIComponent(address)}${qs}`;
  let res = await graphFetch(env, target);
  if (res.status === 401 || res.status === 403) { graphToken = { value: null, at: 0 }; res = await graphFetch(env, target); }
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch (e) { json = null; }
  return { ok: res.ok, status: res.status, json, text, retryAfter: res.headers.get("Retry-After") || "" };
}
const mailWhy = (r, write) => {
  let who = "";
  try {
    const c = JSON.parse(atob(String(graphToken.value).split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    const mailRoles = (c.roles || []).filter((x) => /^Mail|^MailboxSettings/.test(x));
    who = ` Reservoir signs in to Microsoft as app ${c.appid || c.azp || "unknown"}, and its token holds these mail permissions: ${mailRoles.join(", ") || "none"}.`;
  } catch (e) { who = ""; }
  const code = r.json && r.json.error && r.json.error.code ? ` Microsoft said ${r.json.error.code}.` : "";
  if ((r.status === 403 || r.status === 401) && write) return "Reservoir's Microsoft app is not allowed to change this mailbox yet. The Reservoir Directories app needs the Mail.ReadWrite and Mail.Send application permissions." + code + who;
  if (r.status === 403 || r.status === 401) return "Reservoir's Microsoft app is not allowed to read this mailbox yet." + code + who;
  if (r.status === 404) return "Microsoft could not find this mailbox." + code;
  const said = r.json && r.json.error && r.json.error.message ? ` It said: ${String(r.json.error.message).slice(0, 140)}` : "";
  const busy = r.status === 429 || r.status >= 500 ? ` Reservoir made ${graphCallsMinute()} Microsoft calls in the last minute on this server.${r.retryAfter ? ` Microsoft asked it to wait ${r.retryAfter} seconds.` : ""}` : "";
  return `Microsoft answered ${r.status}.` + code + said + busy;
};
// ---- Mail client. Folders, messages, reading, replying, forwarding, sending, deleting and attachments for the four DFP mailboxes, all through Microsoft Graph. Changing mail needs the Mail.ReadWrite and Mail.Send application permissions on the Reservoir Directories app. ----
async function mailGraphPost(env, path, bodyObj) {
  const go = () => graphFetch(env, path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(bodyObj) });
  let res = await go();
  if (res.status === 401 || res.status === 403) { graphToken = { value: null, at: 0 }; res = await go(); }
  return { ok: res.ok, status: res.status, text: await res.text() };
}
async function mailDo(env, address, path, method, bodyObj) {
  // Anything filed into the Archive is marked as read first, whichever route moves it there.
  if (method === "POST" && /\/move$/.test(path) && bodyObj && String(bodyObj.destinationId || "").toLowerCase() === "archive") {
    const rd = await mailDo(env, address, path.replace(/\/move$/, ""), "PATCH", { isRead: true });
    if (!rd.ok) console.log("archive mark read failed", rd.status);
  }
  const go = () => graphFetch(env, `/users/${encodeURIComponent(address)}${path}`, { method, headers: { "Content-Type": "application/json" }, body: bodyObj === void 0 ? void 0 : JSON.stringify(bodyObj) });
  let res = await go();
  if (res.status === 401 || res.status === 403) { graphToken = { value: null, at: 0 }; res = await go(); }
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch (e) { json = null; }
  return { ok: res.ok, status: res.status, json, text };
}
// Business font for everything sent from the mail client: Calibri 11.
function mailHtml(text) {
  const esc = String(text || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r?\n/g, "<br>");
  return `<div style="font-family:Calibri,sans-serif;font-size:11pt">${esc}</div>`;
}
function mailSafeHtml(h) {
  return String(h || "").slice(0, 400000).replace(/<script[\s\S]*?<\/script>/gi, "").replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*')/gi, "").replace(/\scontenteditable="[^"]*"/gi, "");
}
const mailBodyHtml = (b, text) => b && typeof b.html === "string" && b.html.trim() ? (b.html.trim().startsWith('<div style="font-family:Calibri,sans-serif;font-size:11pt">') ? mailSafeHtml(b.html) : `<div style="font-family:Calibri,sans-serif;font-size:11pt">${mailSafeHtml(b.html)}</div>`) : mailHtml(String(text || "").slice(0, 200000));
const mailSigCache = {};
async function mailEmbedLogo(env, body) {
  try {
    if (!body || typeof body.html !== "string") return;
    const m = body.html.match(/https:\/\/[^"'\s<>]+\/dfp-signature-(?:logo|xmas)\.png/i);
    if (!m) return;
    const okHost = originList(env).some((o) => m[0].toLowerCase().startsWith(o.toLowerCase() + "/"));
    if (!okHost) return;
    const file = /xmas\.png$/i.test(m[0]) ? "dfp-signature-xmas.png" : "dfp-signature-logo.png";
    if (!mailSigCache[file]) {
      const r = await fetch(m[0]);
      if (!r.ok) return;
      mailSigCache[file] = toB64(await r.arrayBuffer());
    }
    body.html = body.html.split(m[0]).join("cid:dfplogo");
    body.attachments = [...(Array.isArray(body.attachments) ? body.attachments : []), { name: file, type: "image/png", data: mailSigCache[file], cid: "dfplogo" }];
  } catch (e) { console.log("logo embed failed", String(e && e.message || e)); }
}
function mailAtts(list) {
  return (Array.isArray(list) ? list : []).filter((a) => a && a.name && typeof a.data === "string" && a.data.length > 0).map((a) => ({ "@odata.type": "#microsoft.graph.fileAttachment", name: String(a.name).slice(0, 150), contentType: String(a.type || "application/octet-stream").slice(0, 100), contentBytes: a.data, ...(a.cid ? { isInline: true, contentId: String(a.cid).slice(0, 60) } : {}) }));
}
// Adds one attachment to a draft. Microsoft takes a file under 3 MB in one call; anything bigger has to go through an upload session in pieces.
async function mailAttachDraft(env, addr, draftId, a) {
  const path = `/messages/${encodeURIComponent(draftId)}/attachments`;
  if (String(a.contentBytes || "").length < 3900000) return mailDo(env, addr, path, "POST", a);
  const bin = atob(a.contentBytes);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const item = { attachmentType: "file", name: a.name, size: bytes.length, contentType: a.contentType };
  if (a.isInline) { item.isInline = true; item.contentId = a.contentId; }
  const us = await mailDo(env, addr, `${path}/createUploadSession`, "POST", { AttachmentItem: item });
  const url = us.json && us.json.uploadUrl;
  if (!us.ok || !url) return us.ok ? { ok: false, status: 502, json: null, text: "no upload address" } : us;
  const step = 10 * 327680;
  let last = null;
  for (let at = 0; at < bytes.length; at += step) {
    const part = bytes.subarray(at, Math.min(at + step, bytes.length));
    last = await fetch(url, { method: "PUT", headers: { "Content-Length": String(part.length), "Content-Range": `bytes ${at}-${at + part.length - 1}/${bytes.length}` }, body: part });
    if (!last.ok) return { ok: false, status: last.status, json: null, text: await last.text().catch(() => "") };
  }
  return { ok: true, status: last ? last.status : 200, json: null, text: "" };
}
const mailWhenOk = (v) => { const t = Date.parse(String(v || "")); return t && t > Date.now() + 30000 ? new Date(t).toISOString() : ""; };
// Reply and forward: make the draft, put the typed words (in Calibri 11) above the quoted mail, then send it. extra can carry the formatted body, attachments, importance, a send time, or noSend to keep it as a draft.
// An email moved in from another mailbox can arrive as a draft, and Microsoft refuses to reply to or forward a draft (ErrorInvalidReferenceItem). So the reply is built by hand from the message itself, the way Outlook would: from the new mailbox, to whoever sent it, with the trail underneath.
const mailEsc = (v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
async function mailManualDraft(env, addr, msg, op, to) {
  const src = await mailDo(env, addr, `/messages/${encodeURIComponent(msg)}?$select=subject,from,replyTo,toRecipients,ccRecipients,body,sentDateTime`, "GET");
  if (!src.ok || !src.json) return src;
  const m = src.json;
  const own = String(addr || "").toLowerCase();
  const who = (r) => r && r.emailAddress ? { emailAddress: { address: r.emailAddress.address, name: r.emailAddress.name || r.emailAddress.address } } : null;
  const line = (r) => r && r.emailAddress ? (r.emailAddress.name && r.emailAddress.name !== r.emailAddress.address ? `${mailEsc(r.emailAddress.name)} &lt;${mailEsc(r.emailAddress.address)}&gt;` : mailEsc(r.emailAddress.address)) : "";
  const fwd = op === "createForward";
  const subj0 = String(m.subject || "");
  const subject = fwd ? (/^fw:/i.test(subj0) ? subj0 : "FW: " + subj0) : (/^re:/i.test(subj0) ? subj0 : "RE: " + subj0);
  let toR = [], ccR = [];
  if (!fwd) {
    const first = (Array.isArray(m.replyTo) && m.replyTo.length ? m.replyTo : [m.from]).map(who).filter(Boolean);
    toR = first;
    if (op === "createReplyAll") {
      const seen = new Set(first.map((r) => r.emailAddress.address.toLowerCase()).concat([own]));
      const more = (list) => (list || []).map(who).filter((r) => r && !seen.has(String(r.emailAddress.address).toLowerCase()) && seen.add(String(r.emailAddress.address).toLowerCase()));
      toR = first.concat(more(m.toRecipients));
      ccR = more(m.ccRecipients);
    }
  } else if (Array.isArray(to)) toR = to;
  const when = m.sentDateTime ? new Date(m.sentDateTime).toUTCString() : "";
  const trail = `<hr style="border:0;border-top:1px solid #B5C4DF;margin:12px 0"><div style="font-family:Calibri,Arial,sans-serif;font-size:11pt"><b>From:</b> ${line(m.from)}<br><b>Sent:</b> ${mailEsc(when)}<br><b>To:</b> ${(m.toRecipients || []).map(line).join("; ")}<br>${(m.ccRecipients || []).length ? `<b>Cc:</b> ${(m.ccRecipients || []).map(line).join("; ")}<br>` : ""}<b>Subject:</b> ${mailEsc(subj0)}</div><br>`;
  const quoted = trail + String((m.body && m.body.content) || "").replace(/^[\s\S]*?<body[^>]*>/i, "").replace(/<\/body>[\s\S]*$/i, "");
  return mailDo(env, addr, "/messages", "POST", { subject, toRecipients: toR, ccRecipients: ccR, body: { contentType: "HTML", content: "<html><body>" + quoted + "</body></html>" } });
}
let MAIL_CTX = null;
// Work that does not change what the person sees runs after the answer has gone back, so Send finishes the moment Microsoft has sent the email.
const mailAfter = (p) => { const q = Promise.resolve(p).catch(() => {}); try { if (MAIL_CTX && MAIL_CTX.waitUntil) MAIL_CTX.waitUntil(q); } catch (e) { /* ignore */ console.log("mailManualDraft ignored", String(e && e.message || e).slice(0, 160)); } return q; };
async function mailDraftSend(env, addr, msg, op, text, to, extra) {
  const x = extra || {};
  const t0 = Date.now(), lap = [];
  const mark = (n) => lap.push(n + " " + (Date.now() - t0));
  let made = await mailDo(env, addr, `/messages/${encodeURIComponent(msg)}/${op}`, "POST", {});
  if (!made.ok && /ErrorInvalidReferenceItem/i.test(String(made.text || ""))) made = await mailManualDraft(env, addr, msg, op, to);
  if (!made.ok || !made.json || !made.json.id) return made;
  const id = made.json.id;
  // A forward carries the original's attachments. The ones taken off in the editor are removed from the draft before it goes.
  if (op === "createForward" && Array.isArray(x.dropAtt) && x.dropAtt.length) {
    const drop = x.dropAtt.map((n) => String(n || "").toLowerCase());
    const list = await mailGraph(env, addr, `/messages/${encodeURIComponent(id)}/attachments?$select=id,name,isInline`);
    const rows = list.ok && list.json && Array.isArray(list.json.value) ? list.json.value : [];
    const left = drop.slice();
    for (const a of rows) {
      const k = left.indexOf(String(a.name || "").toLowerCase());
      if (k < 0 || a.isInline) continue;
      left.splice(k, 1);
      await mailDo(env, addr, `/messages/${encodeURIComponent(id)}/attachments/${encodeURIComponent(a.id)}`, "DELETE");
    }
  }
  mark("draft");
  const old = String((made.json.body && made.json.body.content) || "");
  const mine = mailBodyHtml(x, text) + "<br>";
  // The trail now sits in the editor, where it can be edited or deleted. "graph" means it was left untouched (the real trail from Microsoft goes under the message), "edited" means what is in the message is the trail, and "none" means it was deleted. Nothing sent means the old behaviour.
  const keepTrail = x.trail !== "edited" && x.trail !== "none";
  const html = !keepTrail ? mine : /<body[^>]*>/i.test(old) ? old.replace(/<body[^>]*>/i, (m) => m + mine) : mine + old;
  const patch = { body: { contentType: "HTML", content: html } };
  if (to && to.length) patch.toRecipients = to;
  else if (x.setTo) { const t = mailRecipients(x.to); if (t.length) patch.toRecipients = t; }
  if (x.setTo) { patch.ccRecipients = mailRecipients(x.cc); patch.bccRecipients = mailRecipients(x.bcc); }
  else if (typeof x.bcc === "string") patch.bccRecipients = mailRecipients(x.bcc);
  if (x.importance === "high") patch.importance = "high";
  if (typeof x.subject === "string" && x.subject.trim()) patch.subject = x.subject.trim().slice(0, 255);
  const holdAt = x.hold ? mailWhenOk(x.sendAt) : "";
  const at = holdAt ? "" : mailWhenOk(x.sendAt);
  if (at) patch.singleValueExtendedProperties = [{ id: "SystemTime 0x3FEF", value: at }];
  const upd = await mailDo(env, addr, `/messages/${encodeURIComponent(id)}`, "PATCH", patch);
  mark("patch");
  if (!upd.ok) return upd;
  const attRes = await Promise.all(mailAtts(x.attachments).map((a) => mailAttachDraft(env, addr, id, a)));
  const attBad = attRes.find((r) => !r.ok);
  if (attBad) return attBad;
  mark("atts");
  if (x.noSend) return { ok: true, status: 200, json: { id } };
  if (holdAt) { await mailHoldAdd(env, addr, id, holdAt, x.by); return { ok: true, status: 200, json: { id, held: holdAt } }; }
  const sent = await mailDo(env, addr, `/messages/${encodeURIComponent(id)}/send`, "POST");
  mark("sent");
  console.log("mail send timing ms: " + lap.join(", "));
  if (sent && sent.ok) mailAfter(mailDo(env, addr, `/messages/${encodeURIComponent(msg)}`, "PATCH", { singleValueExtendedProperties: [{ id: "Integer 0x1081", value: op === "createForward" ? "104" : op === "createReplyAll" ? "103" : "102" }] }));
  return sent;
}
// Emails written after hours are kept as drafts and listed in Reservoir's own After Hours Emails folder. A morning run (each minute from 7:00 to 7:15am on weekdays, and once at 7:28am) sends each one once its time comes, so it is always visible and never lost in Microsoft's queue.
async function mailHoldTable(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS mail_hold (draft_id TEXT PRIMARY KEY, addr TEXT NOT NULL, send_at TEXT NOT NULL, by_email TEXT, made_at TEXT)").run();
}
async function mailHoldAdd(env, addr, draftId, sendAt, by) {
  await mailHoldTable(env);
  await env.DB.prepare("INSERT INTO mail_hold (draft_id, addr, send_at, by_email, made_at) VALUES (?, ?, ?, ?, datetime('now')) ON CONFLICT(draft_id) DO UPDATE SET send_at = excluded.send_at").bind(String(draftId), String(addr).toLowerCase(), String(sendAt), String(by || "")).run();
}
async function mailHoldIds(env, addr) {
  try { await mailHoldTable(env); const r = await env.DB.prepare("SELECT draft_id, send_at FROM mail_hold WHERE addr = ? ORDER BY send_at").bind(String(addr).toLowerCase()).all(); return (r && r.results) || []; } catch (e) { return []; }
}
async function mailHoldSweep(env) {
  if (!env.GRAPH_CLIENT_SECRET) return;
  await mailHoldTable(env);
  const due = await env.DB.prepare("SELECT draft_id, addr FROM mail_hold WHERE send_at <= ? ORDER BY send_at LIMIT 40").bind(new Date().toISOString()).all();
  for (const h of (due && due.results) || []) {
    const r = await mailDo(env, h.addr, `/messages/${encodeURIComponent(h.draft_id)}/send`, "POST");
    if (r && (r.ok || r.status === 404 || r.status === 400)) await env.DB.prepare("DELETE FROM mail_hold WHERE draft_id = ?").bind(h.draft_id).run();
    else console.log("hold send failed", h.addr, r && r.status);
  }
}
const MAIL_ALIAS = { "inbox": "inbox", "sent items": "sentitems", "drafts": "drafts", "deleted items": "deleteditems", "junk email": "junkemail", "archive": "archive", "outbox": "outbox" };
const MAIL_SEARCH_FIRST = 25;
const MAIL_HIDE = /^(conversation history|sync issues|conflicts|local failures|server failures|outbox|rss feeds|rss subscriptions|clutter|scheduled|yammer|quick step settings|social activity notifications|personmetadata|externalcontacts)/i;
const mailPart = (x) => ({ name: String((x && x.emailAddress && x.emailAddress.name) || "").slice(0, 80), address: String((x && x.emailAddress && x.emailAddress.address) || "").slice(0, 120) });
const mailShow = (x) => { const a = mailPart(x); return a.name || a.address; };
// What was last done with a message: Outlook keeps it in the last verb property (102 reply, 103 reply all, 104 forward).
const mailAns = (m) => { const p = ((m && m.singleValueExtendedProperties) || []).find((x) => x && /1081/i.test(String(x.id))); const v = p ? Number(p.value) : 0; return v === 102 || v === 103 ? "reply" : v === 104 ? "forward" : ""; };
// Notes on emails and the "not urgent" switch are shared by everyone who can open the mailbox. They are matched on the email's internet id, which stays the same when the email is moved or archived.
async function mailExtraTable(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS mail_extra (box TEXT NOT NULL, imid TEXT NOT NULL, note TEXT NOT NULL DEFAULT '', note_by TEXT, note_at TEXT, urgent_off INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (box, imid))").run();
}
async function mailExtraFor(env, boxId, imids) {
  const out = new Map();
  const ids = [...new Set(imids.filter(Boolean).map((x) => String(x).slice(0, 300)))];
  if (!ids.length) return out;
  try {
    await mailMarkerCol(env);
    for (let i = 0; i < ids.length; i += 40) {
      const part = ids.slice(i, i + 40);
      const r = await env.DB.prepare(`SELECT imid, note, note_by, note_at, urgent_off, marker FROM mail_extra WHERE box = ? AND imid IN (${part.map(() => "?").join(",")})`).bind(boxId, ...part).all();
      ((r && r.results) || []).forEach((x) => out.set(x.imid, x));
    }
  } catch (e) { console.log("mailExtraFor ignored", String(e && e.message || e).slice(0, 160)); }
  return out;
}
// Notes on an email: any number, newest on top, in every mailbox. Everyone who can open the mailbox sees them. Only the person who wrote a note can edit it, and only in the first 5 minutes. Notes are never deleted, they are the record. A note written by someone else flashes for the person the email is categorised to (a category that is their first name) until they acknowledge it.
let mailNotesReady = false;
async function mailNotesTable(env) {
  if (mailNotesReady) return;
  await mailExtraTable(env);
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS mail_notes (id TEXT PRIMARY KEY, box TEXT NOT NULL, imid TEXT NOT NULL, text TEXT NOT NULL, by_name TEXT, by_email TEXT, at TEXT, edited_at TEXT)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS mail_notes_imid ON mail_notes (box, imid)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS mail_note_acks (note_id TEXT NOT NULL, email TEXT NOT NULL, at TEXT, PRIMARY KEY (note_id, email))").run();
  // The single notes made before this change become the first note of their email.
  await env.DB.prepare("INSERT OR IGNORE INTO mail_notes (id, box, imid, text, by_name, by_email, at) SELECT 'legacy:' || box || ':' || imid, box, imid, note, COALESCE(note_by, ''), '', COALESCE(note_at, '') FROM mail_extra WHERE note IS NOT NULL AND note != ''").run();
  await env.DB.prepare("UPDATE mail_extra SET note = '' WHERE note != ''").run();
  mailNotesReady = true;
}
// The people an email is waiting on: staff the email is categorised to. A category names a person by first name or preferred name (Mitch for Mitchell), so each signed in address is matched on its start, its Xero first name and its preferred name.
async function weirPeople(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS weir_people (email TEXT PRIMARY KEY, name TEXT, preferred TEXT, title TEXT)").run();
}
async function mailNoteResponsible(env, categories) {
  const want = new Set((categories || []).map((c) => String(c).trim().toLowerCase()).filter(Boolean));
  if (!want.size) return new Set();
  const tiers = await accessTiers(env);
  const names = new Map();
  try {
    await weirPeople(env);
    const r = await env.DB.prepare("SELECT email, name, preferred FROM weir_people").all();
    for (const x of ((r && r.results) || [])) names.set(x.email, [String(x.name || "").trim().split(/\s+/)[0], String(x.preferred || "").trim()].map((n) => n.toLowerCase()).filter(Boolean));
  } catch (e) { console.log("note names failed", String(e && e.message || e)); }
  return new Set(Object.keys(tiers).filter((e) => want.has(e.split("@")[0].split(/[._]/)[0]) || (names.get(e) || []).some((n) => want.has(n))));
}
// A note is waiting when it was written by someone else, the email is categorised to somebody, and none of those people has acknowledged it. Everyone sees that it is waiting; only the people it is waiting on can acknowledge it.
function mailNoteState(row, resp, me) {
  const by = String(row.by_email || "").toLowerCase();
  const id = String(row.id || "");
  if (id.startsWith("legacy:") || id.startsWith("auto:")) return { pending: false, canAck: false };
  const need = [...resp].filter((e) => e !== by);
  const acked = new Set(String(row.acked_by || "").split(",").filter(Boolean));
  const pending = need.length > 0 && !need.some((e) => acked.has(e));
  return { pending, canAck: pending && need.includes(me) };
}
async function mailNotesSummary(env, boxId, items, user) {
  const out = new Map();
  const ids = [...new Set(items.map((x) => x.imid).filter(Boolean))];
  if (!ids.length) return out;
  try {
    await mailNotesTable(env);
    const me = String((user && user.email) || "").toLowerCase();
    const cats = new Map(items.map((x) => [x.imid, x.categories || []]));
    const respCache = new Map();
    for (let i = 0; i < ids.length; i += 40) {
      const part = ids.slice(i, i + 40);
      const r = await env.DB.prepare(`SELECT n.id, n.imid, n.by_email, (SELECT group_concat(a.email) FROM mail_note_acks a WHERE a.note_id = n.id) AS acked_by FROM mail_notes n WHERE n.box = ? AND n.imid IN (${part.map(() => "?").join(",")})`).bind(boxId, ...part).all();
      for (const x of ((r && r.results) || [])) {
        const o = out.get(x.imid) || { count: 0, flash: false };
        o.count++;
        const ck = (cats.get(x.imid) || []).join("|").toLowerCase();
        if (!respCache.has(ck)) respCache.set(ck, await mailNoteResponsible(env, cats.get(x.imid) || []));
        if (mailNoteState(x, respCache.get(ck), me).pending) o.flash = true;
        out.set(x.imid, o);
      }
    }
  } catch (e) { console.log("notes summary failed", String(e && e.message || e)); }
  return out;
}
async function mailNotesFor(env, boxId, imid, user, categories) {
  await mailNotesTable(env);
  const me = String((user && user.email) || "").toLowerCase();
  const r = await env.DB.prepare("SELECT n.id, n.text, n.by_name, n.by_email, n.at, n.edited_at, (SELECT group_concat(a.email) FROM mail_note_acks a WHERE a.note_id = n.id) AS acked_by FROM mail_notes n WHERE n.box = ? AND n.imid = ? ORDER BY n.at ASC, n.rowid ASC").bind(boxId, imid).all();
  const resp = await mailNoteResponsible(env, categories);
  const notes = ((r && r.results) || []).map((x) => { const st = mailNoteState(x, resp, me); return { id: x.id, text: String(x.text || ""), by: String(x.by_name || ""), at: String(x.at || ""), edited: String(x.edited_at || ""), mine: !!me && String(x.by_email || "").toLowerCase() === me && Date.now() - Date.parse(String(x.at || "")) <= 5 * 60 * 1000, pending: st.pending, canAck: st.canAck }; }).reverse();
  return { notes, flash: notes.some((n) => n.pending) };
}
const mailFlag = (f) => (f && (f.flagStatus === "flagged" || f.flagStatus === "complete")) ? f.flagStatus : "";
const mailId = (v) => { const t = String(v || ""); return t && t.length < 600 ? t : ""; };
const mailFolderId = (v) => { const t = String(v || "inbox"); return /^[A-Za-z0-9_\-=+\/.]{1,300}$/.test(t) ? t : "inbox"; };
function mailRecipients(v) {
  const out = [];
  String(v || "").split(/[;,\n]/).map((x) => x.trim()).filter(Boolean).forEach((x) => {
    const m = x.match(/<([^>]+)>/);
    const a = (m ? m[1] : x).trim();
    if (/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(a)) out.push({ emailAddress: { address: a } });
  });
  return out.slice(0, 20);
}
// Camera photo answers, kept per email so the check runs once. The answer is the list of attachment ids that are camera photos, which can be empty.
// Opening an email that takes over 3 seconds is saved with the time of each step. Once 10 are saved, one email with all 10 goes to Tayler. Rows older than 7 days are deleted.
async function mailOpenSlow(env, user, boxId, msg, m, steps, total) {
  try {
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS mail_open_timing (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT, who TEXT, box TEXT, subject TEXT, attachments INTEGER, body_chars INTEGER, total_ms INTEGER, steps TEXT, sent INTEGER NOT NULL DEFAULT 0)").run();
    await env.DB.prepare("INSERT INTO mail_open_timing (at, who, box, subject, attachments, body_chars, total_ms, steps) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)").bind(new Date().toISOString(), String(user.email || ""), boxId, String(m.subject || "").slice(0, 120), (m.attachments || []).length, String((m.body && m.body.content) || "").length, total, JSON.stringify(steps)).run();
    await env.DB.prepare("DELETE FROM mail_open_timing WHERE at < ?1").bind(new Date(Date.now() - 7 * 864e5).toISOString()).run();
    const due = await env.DB.prepare("SELECT id, at, who, box, subject, attachments, body_chars, total_ms, steps FROM mail_open_timing WHERE sent = 0 ORDER BY id LIMIT 10").all();
    const rows = (due && due.results) || [];
    if (rows.length < 10) return;
    const lines = rows.map((x, i) => { let st = {}; try { st = JSON.parse(x.steps || "{}"); } catch (e) {} return `${i + 1}. ${x.at} ${x.who} ${x.box}\n   "${x.subject}" attachments ${x.attachments}, body ${x.body_chars} characters\n   total ${x.total_ms} ms: ` + Object.keys(st).map((k) => /http|linked/.test(k) ? `${k} ${st[k]}` : `${k} ${st[k]} ms`).join(", "); });
    const sender = env.MAIL_SENDER || MAIL_SENDER_DEFAULT;
    const res = await graphFetch(env, `/users/${encodeURIComponent(sender)}/sendMail`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: { subject: "Weir slow email opens (last 10)", body: { contentType: "Text", content: lines.join("\n\n") }, toRecipients: [{ emailAddress: { address: "tayler@directflow.com.au" } }] }, saveToSentItems: false }) });
    if (res.ok) await env.DB.prepare(`UPDATE mail_open_timing SET sent = 1 WHERE id IN (${rows.map(() => "?").join(",")})`).bind(...rows.map((x) => x.id)).run();
  } catch (e) { console.log("open timing failed", String(e && e.message || e)); }
}
// ---- LOCAL MAILBOX START. A copy of a mailbox held in Reservoir: the list, folders, attachment names and search words in D1, the email text in file storage (MAILSTORE). Attachment files stay at Microsoft. ----
// Each folder is kept current with Microsoft's delta query. It returns only what changed since the saved link, so a run that stops part way carries on from that link next time.
// The mailboxes that are copied, in the order their first copy is read. A staff mailbox listed here only is found by its address, so its owner reaches it as their own mailbox.
const MAIL_LOCAL_BOXES = [
  ...["accounts", "jobs", "tayler"].map((id) => MAILBOXES.find((x) => x.id === id)),
  ...["Mitch", "Chad", "Tyler", "Hamish", "Mark", "Andrew", "Andrey"].map((name) => ({ id: name.toLowerCase(), label: name, address: `${name.toLowerCase()}@directflow.com.au` }))
];
const MAIL_LOCAL_PAGE = 50;
const MAIL_LOCAL_PAGES_PER_RUN = 8;
const MAIL_LOCAL_LOCK_MS = 4 * 60000;
// A folder not checked with Microsoft for this long is read from Microsoft instead of from the copy.
const MAIL_LOCAL_STALE_MS = 10 * 60000;
// A folder being looked at is checked with Microsoft again once its last check is this old.
const MAIL_LOCAL_VIEW_MS = 20000;
const MAIL_LOCAL_SEARCH_PAGE = 100;
const MAIL_LOCAL_SEARCH_MOST = 1000;
const MAIL_LOCAL_WORDS_MAX = 30000;
const MAIL_LOCAL_INDEX_PER_RUN = 2000;
const MAIL_LOCAL_INDEX_MS = 40000;
const MAIL_LOCAL_SENT_WAIT_MS = 3000;
const MAIL_LOCAL_SELECT = "subject,from,toRecipients,ccRecipients,bccRecipients,receivedDateTime,sentDateTime,createdDateTime,isRead,isDraft,importance,bodyPreview,body,hasAttachments,categories,flag,internetMessageId";
const MAIL_LOCAL_MARKER = "singleValueExtendedProperties($filter=id eq 'Integer 0x1081')";
const MAIL_LOCAL_FIRST = ["inbox", "sentitems", "drafts", "archive"];
const mailLocalKey = (box, id) => `mail/${box}/${id}`;
const mailLocalMarks = (list) => list.map(() => "?").join(",");
const mailLocalList = (v) => { try { return JSON.parse(v || "[]"); } catch (e) { return []; } };
// The copy held for an address, if there is one.
const mailLocalBoxOf = (env, addr) => env.MAILSTORE ? MAIL_LOCAL_BOXES.find((x) => mailAddress(env, x).toLowerCase() === String(addr).toLowerCase()) || null : null;
let mailLocalTablesMade = false;
// Each statement is run on its own. A request is handed a stand in for a table statement already made, and the database refuses stand ins sent to it as a group.
async function mailLocalTables(env) {
  if (mailLocalTablesMade) return;
  for (const sql of [
    "CREATE TABLE IF NOT EXISTS mail_local_folders (box TEXT NOT NULL, gid TEXT NOT NULL, fid TEXT NOT NULL, name TEXT NOT NULL, parent TEXT, pos INTEGER NOT NULL DEFAULT 0, unread INTEGER NOT NULL DEFAULT 0, total INTEGER NOT NULL DEFAULT 0, link TEXT, gen INTEGER NOT NULL DEFAULT 1, complete INTEGER NOT NULL DEFAULT 0, synced_at TEXT, error TEXT, PRIMARY KEY (box, gid))",
    "CREATE TABLE IF NOT EXISTS mail_local_messages (box TEXT NOT NULL, id TEXT NOT NULL, folder TEXT NOT NULL, gen INTEGER NOT NULL DEFAULT 1, at TEXT NOT NULL DEFAULT '', subject TEXT, from_name TEXT, from_address TEXT, to_list TEXT, cc_list TEXT, bcc_list TEXT, importance TEXT, is_read INTEGER NOT NULL DEFAULT 0, is_draft INTEGER NOT NULL DEFAULT 0, has_attach INTEGER NOT NULL DEFAULT 0, categories TEXT, flag TEXT, ans TEXT, preview TEXT, imid TEXT, html INTEGER NOT NULL DEFAULT 0, attachments TEXT, PRIMARY KEY (box, id))",
    "CREATE INDEX IF NOT EXISTS mail_local_list ON mail_local_messages (box, folder, at DESC)",
    "CREATE INDEX IF NOT EXISTS mail_local_unread ON mail_local_messages (box, folder, at DESC) WHERE is_read = 0",
    "CREATE TABLE IF NOT EXISTS mail_local_words (box TEXT NOT NULL, id TEXT NOT NULL, words TEXT NOT NULL, PRIMARY KEY (box, id))"
  ]) await env.DB.prepare(sql).run();
  mailLocalTablesMade = true;
}
// Only one run works on a thing at a time, and the lock lapses by itself if a run is cut off. Gives back the function that releases it, or nothing while another run holds it.
async function mailLocalLock(env, name) {
  await settingsTable(env);
  const key = "mail.local.lock." + name, now = Date.now(), mine = String(now + MAIL_LOCAL_LOCK_MS);
  const got = await env.DB.prepare("INSERT INTO app_settings (key, value, by_name, at) VALUES (?, ?, 'Reservoir', datetime('now')) ON CONFLICT (key) DO UPDATE SET value = excluded.value, at = excluded.at WHERE CAST(app_settings.value AS INTEGER) < ?").bind(key, mine, now).run();
  if (!got.meta.changes) return null;
  return () => env.DB.prepare("UPDATE app_settings SET value = '0' WHERE key = ? AND value = ?").bind(key, mine).run();
}
// The columns a delta item carries. A change notice may hold only the properties that changed, so only those present are returned.
function mailLocalColumns(m) {
  const c = {};
  const has = (k) => Object.prototype.hasOwnProperty.call(m, k);
  const people = (v) => JSON.stringify((v || []).map(mailPart));
  if (has("receivedDateTime") || has("sentDateTime")) c.at = m.receivedDateTime || m.sentDateTime || m.createdDateTime || "";
  if (has("subject")) c.subject = String(m.subject || "");
  if (has("from")) { const f = mailPart(m.from); c.from_name = f.name; c.from_address = f.address; }
  if (has("toRecipients")) c.to_list = people(m.toRecipients);
  if (has("ccRecipients")) c.cc_list = people(m.ccRecipients);
  if (has("bccRecipients")) c.bcc_list = people(m.bccRecipients);
  if (has("importance")) c.importance = String(m.importance || "normal");
  if (has("isRead")) c.is_read = m.isRead ? 1 : 0;
  if (has("isDraft")) c.is_draft = m.isDraft ? 1 : 0;
  if (has("hasAttachments")) c.has_attach = m.hasAttachments ? 1 : 0;
  if (has("categories")) c.categories = mailLocalCategories(m.categories);
  if (has("flag")) c.flag = mailFlag(m.flag);
  if (has("bodyPreview")) c.preview = String(m.bodyPreview || "").replace(/\s+/g, " ").slice(0, 140);
  if (has("internetMessageId")) c.imid = String(m.internetMessageId || "").slice(0, 300);
  if (has("body")) c.html = String((m.body && m.body.contentType) || "").toLowerCase() === "html" ? 1 : 0;
  return c;
}
const mailLocalCategories = (list) => JSON.stringify((list || []).slice(0, 6).map((x) => String(x).slice(0, 40)));
// Reads one thing about each of many emails, 4 emails to a request, which is as many as Microsoft works on at once for one mailbox. An email deleted since the delta page was read is left out. Any other refusal stops this page so it is read again.
async function mailLocalEach(env, addr, ids, path, what) {
  const out = new Map();
  for (let i = 0; i < ids.length; i += 4) {
    const part = ids.slice(i, i + 4);
    const r = await graphFetch(env, "/$batch", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ requests: part.map((id, n) => ({ id: String(n), method: "GET", url: `/users/${encodeURIComponent(addr)}/messages/${encodeURIComponent(id)}${path}` })) }) });
    if (!r.ok) throw new Error(what + " " + r.status);
    for (const a of (await r.json()).responses || []) {
      if (a.status === 200) out.set(part[Number(a.id)], a.body || {});
      else if (a.status !== 404) throw new Error(what + " " + a.status);
    }
  }
  return out;
}
// The attachment names, sizes and types of many emails.
async function mailLocalAttachments(env, addr, ids) {
  const got = await mailLocalEach(env, addr, ids, "/attachments?$select=id,name,size,contentType,isInline,microsoft.graph.fileAttachment/contentId", "attachment list");
  return new Map(ids.map((id) => [id, JSON.stringify(((got.get(id) || {}).value || []).map((x) => ({ id: x.id, name: String(x.name || "attachment").slice(0, 160), size: Number(x.size || 0), type: String(x.contentType || ""), inline: !!x.isInline, cid: String(x.contentId || "").replace(/^<|>$/g, "") })))]));
}
// The replied or forwarded marker of many emails. Microsoft refuses a delta request that asks for it, so it is read from each email.
async function mailLocalMarkers(env, addr, ids) {
  const got = await mailLocalEach(env, addr, ids, `?$select=id&$expand=${encodeURIComponent(MAIL_LOCAL_MARKER)}`, "reply marker");
  return new Map([...got].map(([id, m]) => [id, mailAns(m)]));
}
async function mailLocalForget(env, box, ids) {
  for (let i = 0; i < ids.length; i += 50) {
    const part = ids.slice(i, i + 50);
    await env.MAILSTORE.delete(part.map((id) => mailLocalKey(box, id)));
    await env.DB.batch(["mail_local_messages", "mail_local_words"].map((table) => env.DB.prepare(`DELETE FROM ${table} WHERE box = ? AND id IN (${mailLocalMarks(part)})`).bind(box, ...part)));
  }
}
// ---- Search words. Each copied email has one line of plain lower case words: sender, recipients, subject, attachment names, then the text. Search reads that line.
const MAIL_LOCAL_ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const mailLocalEntity = (whole, name) => {
  // An accented letter written by name keeps its letter, as accents are dropped anyway.
  if (name[0] !== "#") return MAIL_LOCAL_ENTITIES[name.toLowerCase()] || (name.match(/^([a-z])(?:acute|grave|circ|uml|tilde|cedil|ring)$/i) || [])[1] || " ";
  const n = name[1].toLowerCase() === "x" ? parseInt(name.slice(2), 16) : Number(name.slice(1));
  return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : " ";
};
// The words of an email page. Tags that sit inside a word are taken out, and every other tag parts two words.
const mailLocalPlain = (text, html) => html ? text.replace(/<(style|script|title)\b[^>]*>[\s\S]*?<\/\1>|<!--[\s\S]*?-->/gi, " ").replace(/<\/?(?:span|b|i|u|em|strong|font|sup|sub|o:p)\b[^>]*>/gi, "").replace(/<[^>]*>/g, " ").replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, mailLocalEntity) : text;
// The same tidying is used on what is stored and on what is typed: lower case, no accents, no comma inside a number, and one space between words.
const mailLocalWords = (s) => String(s).normalize("NFD").replace(/\p{M}+/gu, "").toLowerCase().replace(/(\d),(?=\d{3}(?!\d))/g, "$1").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
// Writes the search line of the emails named. Text that has just been read is passed in; the rest is read from file storage.
async function mailLocalIndex(env, box, ids, texts) {
  for (let i = 0; i < ids.length; i += 20) {
    const part = ids.slice(i, i + 20);
    const rows = ((await env.DB.prepare(`SELECT id, subject, from_name, from_address, to_list, cc_list, bcc_list, attachments, html FROM mail_local_messages WHERE box = ? AND id IN (${mailLocalMarks(part)})`).bind(box, ...part).all()).results) || [];
    const writes = await Promise.all(rows.map(async (m) => {
      let text = texts.get(m.id);
      if (text === void 0) { const stored = await env.MAILSTORE.get(mailLocalKey(box, m.id)); text = stored ? await stored.text() : ""; }
      const people = [m.to_list, m.cc_list, m.bcc_list].flatMap((v) => mailLocalList(v).flatMap((p) => [p.name, p.address]));
      const files = mailLocalList(m.attachments).filter((a) => !a.inline).map((a) => a.name);
      const words = mailLocalWords([m.from_name, m.from_address, ...people, m.subject, ...files, mailLocalPlain(String(text).slice(0, 400000), !!m.html)].join(" ")).slice(0, MAIL_LOCAL_WORDS_MAX);
      return env.DB.prepare("INSERT INTO mail_local_words (box, id, words) VALUES (?, ?, ?) ON CONFLICT (box, id) DO UPDATE SET words = excluded.words").bind(box, m.id, " " + words);
    }));
    if (writes.length) await env.DB.batch(writes);
  }
}
const mailLocalSearchReady = async (env) => !!(await env.DB.prepare("SELECT value FROM app_settings WHERE key = 'mail.local.words' AND value = 'done'").first());
// Emails copied before there was search are given their search line, a run at a time, in the order they were copied. Search uses Microsoft until this has finished.
async function mailLocalIndexOld(env) {
  if (!env.MAILSTORE) return;
  await mailLocalTables(env);
  await settingsTable(env);
  if (await mailLocalSearchReady(env)) return;
  const release = await mailLocalLock(env, "words");
  if (!release) return;
  const save = (v) => env.DB.prepare("INSERT INTO app_settings (key, value, by_name, at) VALUES ('mail.local.words', ?, 'Reservoir', datetime('now')) ON CONFLICT (key) DO UPDATE SET value = excluded.value, at = excluded.at").bind(String(v)).run();
  try {
    const row = await env.DB.prepare("SELECT value FROM app_settings WHERE key = 'mail.local.words'").first();
    let after = Number((row && row.value) || 0), seen = 0;
    const until = Date.now() + MAIL_LOCAL_INDEX_MS;
    while (seen < MAIL_LOCAL_INDEX_PER_RUN && Date.now() < until) {
      const rows = ((await env.DB.prepare("SELECT m.rowid AS n, m.box, m.id, w.id IS NULL AS missing FROM mail_local_messages m LEFT JOIN mail_local_words w ON w.box = m.box AND w.id = m.id WHERE m.rowid > ? ORDER BY m.rowid LIMIT 100").bind(after).all()).results) || [];
      if (!rows.length) { await save("done"); return; }
      for (const box of new Set(rows.map((x) => x.box))) await mailLocalIndex(env, box, rows.filter((x) => x.box === box && x.missing).map((x) => x.id), new Map());
      after = rows[rows.length - 1].n;
      seen += rows.length;
      await save(after);
    }
  } finally {
    await release();
  }
}
// Writes one delta page. The folder's saved link only moves on after this has finished, so nothing is skipped.
async function mailLocalApply(env, box, addr, folder, items) {
  const latest = new Map();
  items.forEach((m) => { if (m && m.id) latest.set(m.id, m); });
  const removed = [...latest.values()].filter((m) => m["@removed"]).map((m) => m.id);
  let changed = [...latest.values()].filter((m) => !m["@removed"]);
  if (removed.length) {
    // Only rows still in this folder go. An email already filed elsewhere belongs to that folder now.
    const here = [];
    for (let i = 0; i < removed.length; i += 50) {
      const part = removed.slice(i, i + 50);
      const r = await env.DB.prepare(`SELECT id FROM mail_local_messages WHERE box = ? AND folder = ? AND id IN (${mailLocalMarks(part)})`).bind(box, folder.fid, ...part).all();
      (r.results || []).forEach((x) => here.push(x.id));
    }
    await mailLocalForget(env, box, here);
  }
  const known = new Set();
  for (let i = 0; i < changed.length; i += 50) {
    const part = changed.slice(i, i + 50);
    const r = await env.DB.prepare(`SELECT id FROM mail_local_messages WHERE box = ? AND id IN (${mailLocalMarks(part)})`).bind(box, ...part.map((m) => m.id)).all();
    (r.results || []).forEach((x) => known.add(x.id));
  }
  // A part item for an email the copy does not hold yet is read in full.
  const full = [];
  for (const m of changed) {
    if (known.has(m.id) || (m.body && m.receivedDateTime !== void 0)) { full.push(m); continue; }
    const r = await mailGraph(env, addr, `/messages/${encodeURIComponent(m.id)}?$select=${MAIL_LOCAL_SELECT}`);
    if (r.ok && r.json) full.push(r.json); else if (r.status !== 404) throw new Error("message " + r.status);
  }
  changed = full;
  const wantAtts = changed.filter((m) => m.hasAttachments !== void 0 ? m.hasAttachments || (m.body && /cid:/i.test(String(m.body.content || ""))) : false).map((m) => m.id);
  const atts = wantAtts.length ? await mailLocalAttachments(env, addr, wantAtts) : new Map();
  const marks = changed.length ? await mailLocalMarkers(env, addr, changed.map((m) => m.id)) : new Map();
  await Promise.all(changed.filter((m) => m.body).map((m) => env.MAILSTORE.put(mailLocalKey(box, m.id), String(m.body.content || ""))));
  const writes = changed.map((m) => {
    const c = { ...mailLocalColumns(m), folder: folder.fid, gen: folder.gen };
    if (marks.has(m.id)) c.ans = marks.get(m.id);
    if (atts.has(m.id)) c.attachments = atts.get(m.id); else if (m.body || m.hasAttachments === false) c.attachments = "[]";
    const keys = Object.keys(c);
    return env.DB.prepare(`INSERT INTO mail_local_messages (box, id, ${keys.join(", ")}) VALUES (?, ?, ${mailLocalMarks(keys)}) ON CONFLICT (box, id) DO UPDATE SET ${keys.map((k) => `${k} = excluded.${k}`).join(", ")}`).bind(box, m.id, ...keys.map((k) => c[k]));
  });
  if (writes.length) await env.DB.batch(writes);
  // The search line is written again when the text, the subject or the recipients came with the change.
  const reworded = changed.filter((m) => m.body || m.subject !== void 0 || m.toRecipients !== void 0).map((m) => m.id);
  await mailLocalIndex(env, box, reworded, new Map(changed.filter((m) => m.body).map((m) => [m.id, String(m.body.content || "")])));
}
// The folder tree as Microsoft has it now. A call that fails stops the run, so a folder is never dropped because it could not be read.
async function mailLocalWalk(env, addr) {
  const out = [];
  const read = async (path) => {
    const rows = [];
    let next = path;
    while (next) {
      const r = await mailGraph(env, addr, next);
      if (!r.ok) throw new Error("folders " + r.status);
      rows.push(...((r.json && r.json.value) || []));
      next = (r.json && r.json["@odata.nextLink"]) || "";
    }
    return rows;
  };
  const q = "?$top=100&$select=displayName,unreadItemCount,totalItemCount,childFolderCount";
  let level = [{ path: "/mailFolders" + q, fid: "", name: "" }];
  for (let depth = 0; depth < 9 && level.length; depth++) {
    const next = [];
    for (const p of level) {
      for (const f of await read(p.path)) {
        const name = String(f.displayName || "");
        if (!depth && MAIL_HIDE.test(name)) continue;
        const fid = (!depth && MAIL_ALIAS[name.toLowerCase()]) || f.id;
        out.push({ gid: f.id, fid, name: p.name ? p.name + ": " + name : name, parent: p.fid || null, unread: Number(f.unreadItemCount || 0), total: Number(f.totalItemCount || 0) });
        if (Number(f.childFolderCount || 0) > 0) next.push({ path: `/mailFolders/${encodeURIComponent(f.id)}/childFolders${q}`, fid, name });
      }
    }
    level = next;
  }
  return out;
}
async function mailLocalFolderList(env, box, addr) {
  const found = await mailLocalWalk(env, addr);
  await env.DB.batch(found.map((f, i) => env.DB.prepare("INSERT INTO mail_local_folders (box, gid, fid, name, parent, pos, unread, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (box, gid) DO UPDATE SET fid = excluded.fid, name = excluded.name, parent = excluded.parent, pos = excluded.pos, unread = excluded.unread, total = excluded.total").bind(box, f.gid, f.fid, f.name, f.parent, i, f.unread, f.total)));
  const keep = new Set(found.map((f) => f.gid));
  const had = ((await env.DB.prepare("SELECT gid, fid FROM mail_local_folders WHERE box = ?").bind(box).all()).results) || [];
  for (const f of had.filter((x) => !keep.has(x.gid))) {
    const rows = ((await env.DB.prepare("SELECT id FROM mail_local_messages WHERE box = ? AND folder = ?").bind(box, f.fid).all()).results) || [];
    await mailLocalForget(env, box, rows.map((x) => x.id));
    await env.DB.prepare("DELETE FROM mail_local_folders WHERE box = ? AND gid = ?").bind(box, f.gid).run();
  }
  return found;
}
// Reads delta pages for one folder until it is up to date or the run's page allowance is used.
async function mailLocalFolderSync(env, box, addr, f, allow) {
  const headers = { Prefer: `odata.maxpagesize=${MAIL_LOCAL_PAGE}` };
  let link = f.link || `/users/${encodeURIComponent(addr)}/mailFolders/${encodeURIComponent(f.gid)}/messages/delta?$select=${MAIL_LOCAL_SELECT}`;
  try {
    while (allow.pages > 0) {
      const r = await graphFetch(env, link, { headers });
      if (r.status === 410) {
        // Microsoft no longer knows the saved link. The folder is read again from the start under a new number, and rows the new read does not meet are removed when it finishes.
        await env.DB.prepare("UPDATE mail_local_folders SET link = NULL, gen = gen + 1, complete = 0 WHERE box = ? AND gid = ?").bind(box, f.gid).run();
        return;
      }
      if (!r.ok) throw new Error("delta " + r.status);
      const j = await r.json();
      // The first pages of a folder count against the allowance, and so does any later page that carries changes.
      if (!f.complete || (j.value || []).length) allow.pages--;
      await mailLocalApply(env, box, addr, f, j.value || []);
      const done = !j["@odata.nextLink"];
      link = j["@odata.nextLink"] || j["@odata.deltaLink"];
      if (!link) throw new Error("delta gave no link");
      // Only a full read of a folder can leave behind rows it did not meet, so a run that only brings changes does not go through the folder's emails.
      if (done && !f.complete) {
        const old = ((await env.DB.prepare("SELECT id FROM mail_local_messages WHERE box = ? AND folder = ? AND gen < ?").bind(box, f.fid, f.gen).all()).results) || [];
        await mailLocalForget(env, box, old.map((x) => x.id));
      }
      await env.DB.prepare("UPDATE mail_local_folders SET link = ?, complete = MAX(complete, ?), synced_at = ?, error = NULL WHERE box = ? AND gid = ?").bind(link, done ? 1 : 0, new Date().toISOString(), box, f.gid).run();
      if (done) return;
    }
  } catch (e) {
    await env.DB.prepare("UPDATE mail_local_folders SET error = ? WHERE box = ? AND gid = ?").bind(`${new Date().toISOString()} ${String(e && e.message || e).slice(0, 200)}`, box, f.gid).run();
    throw e;
  }
}
// Tayler gets one email when a mailbox's first copy is complete. It is marked as told only once Microsoft has accepted the email, so a failed send is tried again on the next run.
async function mailLocalTellDone(env, id) {
  const key = "mail.local.done." + id;
  if (await env.DB.prepare("SELECT value FROM app_settings WHERE key = ?").bind(key).first()) return;
  const n = await env.DB.prepare("SELECT COUNT(*) AS folders, SUM(complete) AS done FROM mail_local_folders WHERE box = ?").bind(id).first();
  if (!n.folders || n.done !== n.folders) return;
  const m = await env.DB.prepare("SELECT COUNT(*) AS c FROM mail_local_messages WHERE box = ?").bind(id).first();
  const label = MAIL_LOCAL_BOXES.find((x) => x.id === id).label;
  if (await mailTayler(env, `${label} local copy is complete`, `The first copy of the ${label} mailbox into Reservoir has finished.\n\nFolders: ${n.folders}\nEmails: ${m.c}`)) await env.DB.prepare("INSERT INTO app_settings (key, value, by_name, at) VALUES (?, ?, 'Reservoir', datetime('now'))").bind(key, new Date().toISOString()).run();
}
// One run over every copied mailbox. A new mail notice passes inboxOnly; the one minute timer covers every folder. Only one run works on a mailbox at a time.
async function mailLocalSync(env, o) {
  if (!env.MAILSTORE || !env.GRAPH_CLIENT_SECRET) return;
  await mailLocalTables(env);
  await settingsTable(env);
  // The page allowance is for the whole run, so one run stays within what Cloudflare allows however many mailboxes are copied. A mailbox another run is working on is skipped, so the next one gets that run's allowance.
  const allow = { pages: MAIL_LOCAL_PAGES_PER_RUN };
  for (const b of MAIL_LOCAL_BOXES) {
    const id = b.id, addr = mailAddress(env, b);
    const release = await mailLocalLock(env, id);
    if (!release) continue;
    try {
      if (!(o && o.inboxOnly)) await mailLocalFolderList(env, id, addr);
      const all = ((await env.DB.prepare("SELECT * FROM mail_local_folders WHERE box = ? ORDER BY pos").bind(id).all()).results) || [];
      const rank = (f) => { const i = MAIL_LOCAL_FIRST.indexOf(f.fid); return i < 0 ? MAIL_LOCAL_FIRST.length : i; };
      const list = all.filter((f) => !(o && o.inboxOnly) || f.fid === "inbox").sort((a, b) => rank(a) - rank(b) || String(a.synced_at || "").localeCompare(String(b.synced_at || "")));
      // Folders already copied are brought up to date first, then the first copy carries on with what is left.
      for (const f of [...list.filter((x) => x.complete), ...list.filter((x) => !x.complete)]) {
        if (allow.pages <= 0) break;
        try { await mailLocalFolderSync(env, id, addr, f, allow); } catch (e) { console.log("local mail folder failed", id, f.name, String(e && e.message || e)); }
      }
      if (!(o && o.inboxOnly)) await mailLocalTellDone(env, id);
    } catch (e) {
      // One mailbox being refused does not stop the others.
      console.log("local mail box failed", id, String(e && e.message || e));
    } finally {
      await release();
    }
  }
}
const mailLocalFolder = (env, box, folder) => env.DB.prepare("SELECT * FROM mail_local_folders WHERE box = ? AND (fid = ? OR gid = ?)").bind(box, folder, folder).first();
// Checks the folders named with Microsoft now, rather than at the next timer run.
async function mailLocalCatchUp(env, box, addr, folders) {
  const release = await mailLocalLock(env, box);
  if (!release) return;
  try {
    for (const name of folders) {
      const f = await mailLocalFolder(env, box, name);
      if (f) await mailLocalFolderSync(env, box, addr, f, { pages: 2 }).catch((e) => console.log("local mail catch up failed", box, String(e && e.message || e)));
    }
  } finally {
    await release();
  }
}
// ---- Write through. A change Weir makes at Microsoft is made to the copy in the same request, so the next read shows it. A failure here never fails the change itself: the one minute timer puts the copy right.
async function mailLocalWrite(env, addr, run) {
  const copy = mailLocalBoxOf(env, addr);
  if (!copy) return;
  try {
    await mailLocalTables(env);
    await run(copy.id);
  } catch (e) { console.log("local mail write failed", copy.id, String(e && e.message || e).slice(0, 160)); }
}
// One column of the emails named: read, flag or categories.
const mailLocalSet = (env, addr, ids, column, value) => mailLocalWrite(env, addr, async (box) => {
  for (let i = 0; i < ids.length; i += 50) {
    const part = ids.slice(i, i + 50);
    await env.DB.prepare(`UPDATE mail_local_messages SET ${column} = ? WHERE box = ? AND id IN (${mailLocalMarks(part)})`).bind(value, box, ...part).run();
  }
});
const mailLocalRemove = (env, addr, ids) => mailLocalWrite(env, addr, (box) => mailLocalForget(env, box, ids));
// Attachments take new ids when their email moves, so their list is read again.
async function mailLocalNewAttachments(env, box, addr, ids) {
  const got = await mailLocalAttachments(env, addr, ids);
  await env.DB.batch(ids.map((id) => env.DB.prepare("UPDATE mail_local_messages SET attachments = ? WHERE box = ? AND id = ?").bind(got.get(id), box, id)));
}
// An email moved at Microsoft takes a new id. Its row, text and search line follow it to the new id and folder. moves is a list of [old id, new id].
const mailLocalMove = (env, addr, moves, dest) => mailLocalWrite(env, addr, async (box) => {
  const to = await mailLocalFolder(env, box, dest);
  // An email sent somewhere the copy does not hold, or given no new id, leaves the copy.
  await mailLocalForget(env, box, moves.filter(([, id]) => !to || !id).map(([old]) => old));
  if (!to) return;
  const withFiles = [];
  const filed = moves.filter(([, id]) => id);
  for (let i = 0; i < filed.length; i += 20) {
    const part = filed.slice(i, i + 20);
    const rows = ((await env.DB.prepare(`SELECT id, attachments FROM mail_local_messages WHERE box = ? AND id IN (${mailLocalMarks(part)})`).bind(box, ...part.map(([old]) => old)).all()).results) || [];
    const held = new Map(rows.map((x) => [x.id, x]));
    const here = part.filter(([old]) => held.has(old));
    if (!here.length) continue;
    const renamed = here.filter(([old, id]) => old !== id);
    await Promise.all(renamed.map(async ([old, id]) => {
      const stored = await env.MAILSTORE.get(mailLocalKey(box, old));
      if (stored) await env.MAILSTORE.put(mailLocalKey(box, id), await stored.text());
    }));
    await env.DB.batch(here.flatMap(([old, id]) => [
      env.DB.prepare(`UPDATE OR REPLACE mail_local_messages SET id = ?, folder = ?, gen = ?${to.fid === "archive" ? ", is_read = 1" : ""} WHERE box = ? AND id = ?`).bind(id, to.fid, to.gen, box, old),
      env.DB.prepare("UPDATE OR REPLACE mail_local_words SET id = ? WHERE box = ? AND id = ?").bind(id, box, old)
    ]));
    if (renamed.length) await env.MAILSTORE.delete(renamed.map(([old]) => mailLocalKey(box, old)));
    renamed.forEach(([old, id]) => { if (mailLocalList(held.get(old).attachments).length) withFiles.push(id); });
  }
  if (withFiles.length) mailAfter(mailLocalNewAttachments(env, box, addr, withFiles));
});
// Reads one email from Microsoft again and puts what it holds now into the copy.
const mailLocalRefresh = (env, addr, id) => mailLocalWrite(env, addr, async (box) => {
  const r = await mailGraph(env, addr, `/messages/${encodeURIComponent(id)}?$select=${MAIL_LOCAL_SELECT},parentFolderId`);
  if (r.status === 404) return mailLocalForget(env, box, [id]);
  if (!r.ok || !r.json) throw new Error("message " + r.status);
  const f = await mailLocalFolder(env, box, r.json.parentFolderId);
  if (!f) return mailLocalForget(env, box, [id]);
  await mailLocalApply(env, box, addr, f, [r.json]);
});
const mailLocalFolders = (env, addr) => mailLocalWrite(env, addr, (box) => mailLocalFolderList(env, box, addr));
// After an email is sent, Microsoft files it in Sent Items a moment later, and marks the one answered.
const mailLocalSent = (env, addr, answered) => mailLocalWrite(env, addr, async (box) => {
  await new Promise((done) => setTimeout(done, MAIL_LOCAL_SENT_WAIT_MS));
  await mailLocalCatchUp(env, box, addr, ["sentitems", "drafts"]);
  if (answered) await mailLocalRefresh(env, addr, answered);
});
// ---- Reads. They answer in the same shape as the live mail routes. Each gives back nothing when the copy cannot answer as well as Microsoft would, and the live route then answers.
const mailLocalUsable = (f) => !!(f && f.complete && Date.now() - Date.parse(f.synced_at || "") < MAIL_LOCAL_STALE_MS);
// The inbox counts for the mailbox tiles.
async function mailLocalCounts(env, addr) {
  const copy = mailLocalBoxOf(env, addr);
  if (!copy) return null;
  await mailLocalTables(env);
  if (!mailLocalUsable(await mailLocalFolder(env, copy.id, "inbox"))) return null;
  const unread = await env.DB.prepare("SELECT COUNT(*) AS c FROM mail_local_messages WHERE box = ? AND folder = 'inbox' AND is_read = 0").bind(copy.id).first();
  const total = await env.DB.prepare("SELECT COUNT(*) AS c FROM mail_local_messages WHERE box = ? AND folder = 'inbox'").bind(copy.id).first();
  return { unread: unread.c, total: total.c };
}
// List rows, with the shared extras: not urgent, markers and notes.
async function mailLocalRows(env, user, box, rows, extraOf) {
  const list = rows.map((m) => { const to = mailLocalList(m.to_list); return { id: m.id, ...extraOf(m), from: String(m.from_name || m.from_address || "").slice(0, 80), fromAddr: String(m.from_address || "").toLowerCase(), to: to.map((x) => x.name || x.address).join(", ").slice(0, 120), toAddr: String((to[0] && to[0].address) || "").toLowerCase(), subject: String(m.subject || "(no subject)").slice(0, 160), at: m.at, read: !!m.is_read, attach: !!m.has_attach, categories: mailLocalList(m.categories), flag: m.flag || "", ans: m.ans || "", preview: m.preview || "" }; });
  const extra = await mailExtraFor(env, box.id, rows.map((m) => m.imid));
  list.forEach((it, i) => { const imid = rows[i].imid; if (!imid) return; it.imid = imid; const x = extra.get(imid); if (x) { if (x.urgent_off) it.uoff = true; if (x.marker) it.marker = String(x.marker).slice(0, 20); } });
  const noteSum = await mailNotesSummary(env, box.id, list, user);
  list.forEach((it) => { const n = noteSum.get(it.imid); if (n && n.count) { it.note = n.count; if (n.flash) it.noteFlash = true; } });
  if (box.id === "jobs") {
    const merged = mailAddress(env, MAILBOXES.find((x) => x.id === "maintenance")).toLowerCase(), enquiries = String(env.MAILBOX_ENQUIRIES || ENQUIRIES_ADDR).toLowerCase();
    list.forEach((it, i) => { if (it.marker) return; const tos = mailLocalList(rows[i].to_list).map((x) => String(x.address || "").toLowerCase()); if (tos.includes(merged)) it.marker = "Maintenance"; else if (tos.includes(enquiries)) it.marker = "Enquiries"; });
  }
  return list;
}
async function mailLocalSearch(env, user, box, copy, url, q) {
  // Searching by field (from:, subject: and the like) or with AND, OR or NOT stays with Microsoft.
  if (/\b(from|to|cc|bcc|subject|body|attachment|hasattachments?|received|sent|participants|category):/i.test(q) || /(^|\s)(AND|OR|NOT)(\s|$)/.test(q)) return null;
  const terms = q.split(/\s+/).map(mailLocalWords).filter(Boolean).slice(0, 8);
  const cursor = String(url.searchParams.get("cursor") || "");
  if (!terms.length || (cursor && !cursor.startsWith("local:")) || !(await mailLocalSearchReady(env))) return null;
  const offset = Math.max(0, Number(cursor.slice(6)) || 0);
  const folders = ((await env.DB.prepare("SELECT * FROM mail_local_folders WHERE box = ?").bind(copy.id).all()).results) || [];
  const folder = mailFolderId(url.searchParams.get("folder"));
  const one = url.searchParams.get("scope") === "folder";
  const searched = one ? folders.filter((f) => f.fid === folder || f.gid === folder) : folders;
  if (!searched.length || searched.some((f) => !f.complete) || !mailLocalUsable(one ? searched[0] : folders.find((f) => f.fid === "inbox"))) return null;
  const found = ((await env.DB.prepare(`SELECT m.* FROM mail_local_messages m JOIN mail_local_words w ON w.box = m.box AND w.id = m.id WHERE m.box = ?${one ? " AND m.folder = ?" : ""}${terms.map(() => " AND instr(w.words, ?) > 0").join("")} ORDER BY m.at DESC LIMIT ? OFFSET ?`).bind(copy.id, ...(one ? [searched[0].fid] : []), ...terms.map((t) => " " + t), MAIL_LOCAL_SEARCH_PAGE + 1, offset).all()).results) || [];
  const rows = found.slice(0, MAIL_LOCAL_SEARCH_PAGE);
  const where = new Map(folders.map((f) => [f.fid, f]));
  const list = await mailLocalRows(env, user, box, rows, (m) => { const f = where.get(m.folder); return f ? { pf: f.gid, folder: f.name.split(": ").pop().slice(0, 40) } : { pf: "" }; });
  const next = found.length > MAIL_LOCAL_SEARCH_PAGE && offset + MAIL_LOCAL_SEARCH_PAGE < MAIL_LOCAL_SEARCH_MOST ? "local:" + (offset + MAIL_LOCAL_SEARCH_PAGE) : "";
  return reply(env, 200, { ok: true, label: box.label, messages: list, more: false, ...(next ? { next } : {}), copy: true, worker: WORKER_BUILD });
}
async function mailLocalRoutes(env, user, box, addr, url) {
  const copy = mailLocalBoxOf(env, addr);
  if (!copy) return null;
  await mailLocalTables(env);
  await settingsTable(env);
  const what = url.pathname.replace("/api/mail/local/", "");
  if (what === "status") {
    const all = ((await env.DB.prepare("SELECT f.*, (SELECT COUNT(*) FROM mail_local_messages m WHERE m.box = f.box AND m.folder = f.fid) AS copied FROM mail_local_folders f WHERE f.box = ? ORDER BY f.pos").bind(copy.id).all()).results) || [];
    return reply(env, 200, { ok: true, search: await mailLocalSearchReady(env), folders: all.map((f) => ({ id: f.fid, name: f.name, total: f.total, copied: f.copied, complete: !!f.complete, syncedAt: f.synced_at || "", error: f.error || "" })), worker: WORKER_BUILD });
  }
  if (what === "folders") {
    const all = ((await env.DB.prepare("SELECT * FROM mail_local_folders WHERE box = ? ORDER BY pos").bind(copy.id).all()).results) || [];
    if (!mailLocalUsable(all.find((f) => f.fid === "inbox"))) return null;
    const counted = ((await env.DB.prepare("SELECT folder, COUNT(*) AS c FROM mail_local_messages WHERE box = ? AND is_read = 0 GROUP BY folder").bind(copy.id).all()).results) || [];
    const unread = new Map(counted.map((x) => [x.folder, x.c]));
    // A folder still being copied shows Microsoft's own count.
    const out = all.map((f) => ({ id: f.fid, name: f.name, unread: f.complete ? unread.get(f.fid) || 0 : f.unread, ...(f.parent ? { parent: f.parent } : null) }));
    const held = await mailHoldIds(env, addr);
    if (held.length) { const k = out.findIndex((f) => f.id === "sentitems"); out.splice(k >= 0 ? k + 1 : out.length, 0, { id: "outbox", name: "After Hours Emails", unread: 0, total: held.length }); }
    return reply(env, 200, { ok: true, folders: out, copy: true, worker: WORKER_BUILD });
  }
  if (what === "box") {
    const q = String(url.searchParams.get("q") || "").replace(/["\\]/g, " ").trim().slice(0, 100);
    if (q) return mailLocalSearch(env, user, box, copy, url, q);
    const folder = mailFolderId(url.searchParams.get("folder"));
    // After Hours Emails are only a few and are read from Microsoft.
    if (folder === "outbox") return null;
    const f = await mailLocalFolder(env, copy.id, folder);
    if (!mailLocalUsable(f)) return null;
    if (Date.now() - Date.parse(f.synced_at) > MAIL_LOCAL_VIEW_MS) mailAfter(mailLocalCatchUp(env, copy.id, addr, [f.fid]));
    const top = Math.max(1, Math.min(200, Number(url.searchParams.get("top")) || 40));
    const filter = url.searchParams.get("filter") || "";
    const extraWhere = filter === "unread" ? " AND is_read = 0" : filter === "attachments" ? " AND has_attach = 1" : "";
    let rows = ((await env.DB.prepare(`SELECT * FROM mail_local_messages WHERE box = ? AND folder = ?${extraWhere} ORDER BY at DESC LIMIT ?`).bind(copy.id, f.fid, top).all()).results) || [];
    const more = rows.length >= top;
    if (f.fid === "drafts") { const hid = new Set((await mailHoldIds(env, addr)).map((h) => h.draft_id)); rows = rows.filter((m) => !hid.has(m.id)); }
    const list = await mailLocalRows(env, user, box, rows, () => ({ pf: f.gid }));
    return reply(env, 200, { ok: true, label: box.label, messages: list, more, copy: true, worker: WORKER_BUILD });
  }
  if (what === "message") {
    const msg = mailId(url.searchParams.get("msg"));
    if (!msg) return null;
    const m = await env.DB.prepare("SELECT * FROM mail_local_messages WHERE box = ? AND id = ?").bind(copy.id, msg).first();
    // A draft is always read from Microsoft, so an edit never starts from an older copy.
    if (!m || m.is_draft || !mailLocalUsable(await mailLocalFolder(env, copy.id, m.folder))) return null;
    const stored = await env.MAILSTORE.get(mailLocalKey(copy.id, msg));
    if (!stored) return null;
    const html = !!m.html;
    let shown = (await stored.text()).slice(0, 1500000);
    const atts = mailLocalList(m.attachments);
    if (html && /cid:/i.test(shown)) {
      // The reading pane (view=1) gets a signed link for each inline picture. Reply and forward get the pictures inside the page, read from Microsoft.
      const view = url.searchParams.get("view") === "1";
      let room = 8000000;
      for (const a of atts.filter((x) => x.cid && /^image\//i.test(x.type) && x.size <= 2000000).slice(0, 20)) {
        if (view) {
          const sig = await linkSign(env, `img|${addr}|${msg}|${a.id}`);
          shown = shown.split("cid:" + a.cid).join(`${url.origin}/api/mail/img?b=${encodeURIComponent(addr)}&m=${encodeURIComponent(msg)}&a=${encodeURIComponent(a.id)}&s=${encodeURIComponent(sig)}`);
        } else if (room > 0) {
          const g = await mailGraph(env, addr, `/messages/${encodeURIComponent(msg)}/attachments/${encodeURIComponent(a.id)}`);
          if (!g.ok || !g.json || !g.json.contentBytes) continue;
          room -= g.json.contentBytes.length;
          shown = shown.split("cid:" + a.cid).join(`data:${g.json.contentType || a.type};base64,${g.json.contentBytes}`);
        }
      }
    }
    const ex = m.imid ? (await mailExtraFor(env, box.id, [m.imid])).get(m.imid) : null;
    const categories = mailLocalList(m.categories);
    const nt = m.imid ? await mailNotesFor(env, box.id, m.imid, user, categories) : { notes: [], flash: false };
    return reply(env, 200, { ok: true, id: m.id, imid: m.imid || "", notes: nt.notes, noteFlash: nt.flash, urgentOff: !!(ex && ex.urgent_off), subject: String(m.subject || "(no subject)"), from: { name: m.from_name || "", address: m.from_address || "" }, to: mailLocalList(m.to_list), cc: mailLocalList(m.cc_list), bcc: mailLocalList(m.bcc_list), importance: m.importance || "normal", at: m.at, read: !!m.is_read, categories, flag: m.flag || "", html, body: shown, attachments: atts.filter((a) => !a.inline).map((a) => ({ id: a.id, name: a.name, size: a.size, type: a.type })), copy: true, worker: WORKER_BUILD });
  }
  return null;
}
// ---- Count check. The last test before the old Weir is switched off: every folder of every copied mailbox, the number of emails at Microsoft against the number in the copy. It runs once, then emails Tayler the result. Deleting its line (app_settings, key mail.local.check) runs it again.
const MAIL_LOCAL_CHECK_TRIES = 3;
// A folder that does not match at first is brought up to date and counted again, so an email that has only just arrived is not reported. Microsoft's folder total can include things that are not emails, so the emails alone are counted.
async function mailLocalCheckFolder(env, box, addr, found) {
  await mailLocalFolderSync(env, box, addr, await mailLocalFolder(env, box, found.gid), { pages: MAIL_LOCAL_PAGES_PER_RUN }).catch((e) => console.log("count check folder not brought up to date", box, String(e && e.message || e)));
  const r = await mailGraph(env, addr, `/mailFolders/${encodeURIComponent(found.gid)}/messages?$count=true&$top=1&$select=id`);
  if (!r.ok) throw new Error("count " + r.status);
  const counted = r.json && r.json["@odata.count"];
  const copy = await env.DB.prepare("SELECT COUNT(*) AS c FROM mail_local_messages WHERE box = ? AND folder = ?").bind(box, found.fid).first();
  return { microsoft: Number.isInteger(counted) && counted >= 0 ? counted : found.total, copy: copy.c };
}
async function mailLocalCheckBox(env, box, addr) {
  const found = await mailLocalFolderList(env, box, addr);
  const rows = ((await env.DB.prepare("SELECT folder, COUNT(*) AS c FROM mail_local_messages WHERE box = ? GROUP BY folder").bind(box).all()).results) || [];
  const held = new Map(rows.map((x) => [x.folder, x.c]));
  const out = { folders: found.length, microsoft: 0, copy: 0, differ: [] };
  for (const f of found) {
    let n = { microsoft: f.total, copy: held.get(f.fid) || 0 };
    if (n.copy !== n.microsoft) n = await mailLocalCheckFolder(env, box, addr, f);
    out.microsoft += n.microsoft;
    out.copy += n.copy;
    if (n.copy !== n.microsoft) out.differ.push({ folder: f.name, ...n });
  }
  // Emails the copy holds in a folder Microsoft does not have.
  const stray = rows.filter((x) => !found.some((f) => f.fid === x.folder)).reduce((sum, x) => sum + x.c, 0);
  if (stray) { out.copy += stray; out.differ.push({ folder: "No folder at Microsoft", microsoft: 0, copy: stray }); }
  return out;
}
function mailLocalCheckReport(boxes) {
  const num = (v) => v.toLocaleString("en-AU");
  const at = melbStamp();
  const lines = [], differ = [], failed = [];
  for (const b of MAIL_LOCAL_BOXES) {
    const x = boxes[b.id];
    if (x.failed) { failed.push(`${b.label}: could not be checked (${x.failed})`); continue; }
    lines.push(`${b.label}: ${num(x.microsoft)} at Microsoft, ${num(x.copy)} in the copy, ${x.folders} folders`);
    x.differ.forEach((d) => differ.push(`${b.label}, ${d.folder}: ${num(d.microsoft)} at Microsoft, ${num(d.copy)} in the copy`));
  }
  const problems = [
    differ.length ? `${differ.length} ${differ.length === 1 ? "folder differs" : "folders differ"}` : "",
    failed.length ? `${failed.length} ${failed.length === 1 ? "mailbox" : "mailboxes"} not checked` : ""
  ].filter(Boolean);
  const text = [
    `Checked ${at.slice(8, 10)}.${at.slice(5, 7)}.${at.slice(0, 4)} ${at.slice(11, 16)}.`,
    problems.length ? "" : "Every folder matches.",
    differ.length ? "Folders that differ:\n" + differ.join("\n") : "",
    failed.join("\n"),
    lines.join("\n")
  ].filter(Boolean).join("\n\n");
  return { subject: "Weir count check: " + (problems.join(", ") || "every folder matches"), text };
}
// Runs from the one minute timer, after the copy has been brought up to date. A mailbox another run is working on, or one that could not be read, is left for the next run. The email goes once every mailbox has an answer.
async function mailLocalCheck(env) {
  if (!env.MAILSTORE || !env.GRAPH_CLIENT_SECRET) return;
  await mailLocalTables(env);
  await settingsTable(env);
  const release = await mailLocalLock(env, "check");
  if (!release) return;
  try {
    const row = await env.DB.prepare("SELECT value FROM app_settings WHERE key = 'mail.local.check'").first();
    const state = row ? JSON.parse(row.value) : { boxes: {}, tries: {} };
    if (state.sent) return;
    const save = () => env.DB.prepare("INSERT INTO app_settings (key, value, by_name, at) VALUES ('mail.local.check', ?, 'Reservoir', datetime('now')) ON CONFLICT (key) DO UPDATE SET value = excluded.value, at = excluded.at").bind(JSON.stringify(state)).run();
    for (const b of MAIL_LOCAL_BOXES.filter((x) => !state.boxes[x.id])) {
      const free = await mailLocalLock(env, b.id);
      if (!free) continue;
      try {
        state.boxes[b.id] = await mailLocalCheckBox(env, b.id, mailAddress(env, b));
      } catch (e) {
        const why = String(e && e.message || e).slice(0, 80);
        console.log("count check mailbox failed", b.id, why);
        state.tries[b.id] = (state.tries[b.id] || 0) + 1;
        if (state.tries[b.id] >= MAIL_LOCAL_CHECK_TRIES) state.boxes[b.id] = { failed: why };
      } finally {
        await free();
      }
      await save();
    }
    if (MAIL_LOCAL_BOXES.some((b) => !state.boxes[b.id])) return;
    const report = mailLocalCheckReport(state.boxes);
    if (!(await mailTayler(env, report.subject, report.text))) return;
    state.sent = melbStamp();
    await save();
  } finally {
    await release();
  }
}
// ---- LOCAL MAILBOX END ----
// ---- DUPLICATE SWEEP START. Each Monday from 1am the Archive copies of emails a mailbox sent and blind copied to itself are moved to Deleted Items, which the 7am sweep empties. The Sent Items original stays. ----
// The list of candidates comes from the local copy. Nothing is moved until Microsoft itself shows both the Sent Items original and the Archive copy.
const MAIL_DUPE_BOXES = ["jobs", "accounts"];
const MAIL_DUPE_PER_RUN = 40;
const MAIL_DUPE_FROM_MINS = 60;
const MAIL_DUPE_TO_MINS = 7 * 60;
const MAIL_DUPE_LOCK_MS = 4 * 60000;
// Sends requests 4 at a time and returns one answer for each, in order. A request Microsoft says it is too busy for is asked again, up to three times.
async function mailBatch(env, requests) {
  const out = new Array(requests.length);
  let waiting = requests.map((q, i) => i);
  for (let attempt = 0; attempt < 4 && waiting.length; attempt++) {
    const busy = [];
    let wait = 0;
    for (let i = 0; i < waiting.length; i += 4) {
      const part = waiting.slice(i, i + 4);
      const r = await graphFetch(env, "/$batch", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ requests: part.map((n) => ({ id: String(n), ...requests[n] })) }) });
      if (!r.ok) throw new Error("batch " + r.status);
      for (const a of (await r.json()).responses || []) {
        out[Number(a.id)] = a;
        if (a.status === 429) { busy.push(Number(a.id)); wait = Math.max(wait, Number((a.headers || {})["Retry-After"]) || 2); }
      }
    }
    waiting = busy;
    if (waiting.length && attempt < 3) await new Promise((done) => setTimeout(done, Math.min(10, wait) * 1000));
  }
  return requests.map((q, i) => out[i] || { status: 0 });
}
// One group of emails for one mailbox. The register row is marked finished when none are left.
async function mailDupeGroup(env, day, box, addr, row) {
  const mine = addr.toLowerCase();
  const rows = ((await env.DB.prepare("SELECT id, imid FROM mail_local_messages WHERE box = ? AND folder = 'archive' AND id > ? AND imid <> '' AND imid IN (SELECT imid FROM mail_local_messages WHERE box = ? AND folder = 'sentitems' AND imid <> '' AND instr(lower(bcc_list), ?) > 0) ORDER BY id LIMIT ?").bind(box, row.cursor, box, mine, MAIL_DUPE_PER_RUN).all()).results) || [];
  if (!rows.length) {
    await env.DB.prepare("UPDATE mail_dupe_sweeps SET finished_at = ? WHERE day = ? AND box = ?").bind(new Date().toISOString(), day, box).run();
    return false;
  }
  const sentRows = ((await env.DB.prepare(`SELECT id, imid FROM mail_local_messages WHERE box = ? AND folder = 'sentitems' AND instr(lower(bcc_list), ?) > 0 AND imid IN (${rows.map(() => "?").join(",")})`).bind(box, mine, ...rows.map((x) => x.imid)).all()).results) || [];
  const sentId = new Map(sentRows.map((x) => [x.imid, x.id]));
  const folderId = async (name) => {
    const r = await mailGraph(env, addr, `/mailFolders/${name}?$select=id`);
    if (!r.ok || !r.json || !r.json.id) throw new Error(name + " folder " + r.status);
    return r.json.id;
  };
  const archive = await folderId("archive"), sentItems = await folderId("sentitems");
  const base = `/users/${encodeURIComponent(addr)}`;
  const look = (id, select) => ({ method: "GET", url: `${base}/messages/${encodeURIComponent(id)}?$select=${select}` });
  const originals = await mailBatch(env, rows.map((x) => look(sentId.get(x.imid), "parentFolderId,internetMessageId,bccRecipients")));
  const copies = await mailBatch(env, rows.map((x) => look(x.id, "parentFolderId,internetMessageId")));
  // Microsoft being busy or down stops the group before anything moves, and the next run takes the same group again.
  const down = [...originals, ...copies].find((a) => a.status === 0 || a.status === 429 || a.status >= 500);
  if (down) throw new Error("check " + down.status);
  const move = [];
  let skipped = 0, failed = 0;
  rows.forEach((x, i) => {
    const sent = originals[i], copy = copies[i];
    if (copy.status === 404 || sent.status === 404) { skipped++; return; }
    if (sent.status !== 200 || copy.status !== 200) { failed++; return; }
    const same = (m, folder) => m.parentFolderId === folder && String(m.internetMessageId || "").slice(0, 300) === x.imid;
    const held = (sent.body.bccRecipients || []).some((p) => mailPart(p).address.toLowerCase() === mine);
    if (held && same(sent.body, sentItems) && same(copy.body, archive)) move.push(x.id); else skipped++;
  });
  const done = await mailBatch(env, move.map((id) => ({ method: "POST", url: `${base}/messages/${encodeURIComponent(id)}/move`, headers: { "Content-Type": "application/json" }, body: { destinationId: "deleteditems" } })));
  const moved = done.filter((a) => a.status === 200 || a.status === 201).length;
  failed += done.length - moved;
  await env.DB.prepare("UPDATE mail_dupe_sweeps SET cursor = ?, moved = moved + ?, skipped = skipped + ?, failed = failed + ? WHERE day = ? AND box = ?").bind(rows[rows.length - 1].id, moved, skipped, failed, day, box).run();
  return true;
}
// Run by the one minute timer. It takes one group a minute until both mailboxes are finished. mail_dupe_sweeps is the register: one row for each mailbox each Monday.
async function mailDupeSweep(env, at = new Date()) {
  if (!env.GRAPH_CLIENT_SECRET || !env.MAILSTORE) return;
  const now = tsMelbourne(at);
  if (now.dow !== 1 || now.mins < MAIL_DUPE_FROM_MINS || now.mins >= MAIL_DUPE_TO_MINS) return;
  await settingsTable(env);
  await mailLocalTables(env);
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS mail_dupe_sweeps (day TEXT NOT NULL, box TEXT NOT NULL, started_at TEXT NOT NULL, finished_at TEXT, cursor TEXT NOT NULL DEFAULT '', moved INTEGER NOT NULL DEFAULT 0, skipped INTEGER NOT NULL DEFAULT 0, failed INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, box))").run();
  const key = "mail.dupe.lock", time = Date.now(), mine = String(time + MAIL_DUPE_LOCK_MS);
  const got = await env.DB.prepare("INSERT INTO app_settings (key, value, by_name, at) VALUES (?, ?, 'Reservoir', datetime('now')) ON CONFLICT (key) DO UPDATE SET value = excluded.value, at = excluded.at WHERE CAST(app_settings.value AS INTEGER) < ?").bind(key, mine, time).run();
  if (!got.meta.changes) return;
  try {
    for (const box of MAIL_DUPE_BOXES) {
      await env.DB.prepare("INSERT OR IGNORE INTO mail_dupe_sweeps (day, box, started_at) VALUES (?, ?, ?)").bind(now.date, box, new Date().toISOString()).run();
      const row = await env.DB.prepare("SELECT * FROM mail_dupe_sweeps WHERE day = ? AND box = ?").bind(now.date, box).first();
      if (row.finished_at) continue;
      try {
        if (await mailDupeGroup(env, now.date, box, mailAddress(env, MAILBOXES.find((x) => x.id === box)), row)) return;
      } catch (e) {
        // One mailbox being refused does not stop the other.
        console.log("duplicate sweep box failed", box, String(e && e.message || e));
      }
    }
  } finally {
    await env.DB.prepare("UPDATE app_settings SET value = '0' WHERE key = ? AND value = ?").bind(key, mine).run();
  }
}
// ---- DUPLICATE SWEEP END ----
async function mailRoutes(request, env, user, url) {
  if (!url.pathname.startsWith("/api/mail")) return null;
  const mine = MAILBOXES.filter((b) => mailAllowed(b, user));
  const ownEmail = String(user.email || "").toLowerCase();
  if (/@directflow\.com\.au$/.test(ownEmail) && !mine.some((b) => b.only)) mine.push({ id: "me", label: String(user.name || "").trim().split(/\s+/)[0] || "My Email", address: ownEmail, only: [ownEmail] });
  const post = request.method === "POST";
  if (request.method !== "GET" && !post) return reply(env, 404, { error: "not found" });
  if (post && user.viewAs && !VIEW_AS_WRITES) return reply(env, 403, { error: "Viewing as someone else is read only." });
  try {
    if (url.pathname === "/api/mail/graphlog" && !post) {
      // The record of Microsoft refusals, slow calls and failed connections. Tayler only.
      if (!hasAccess(user, "Access1")) return reply(env, 403, { error: "forbidden" });
      await graphLogTable(env);
      const rows = ((await env.DB.prepare("SELECT at, path, first_status, final_status, tries, waited_ms, took_ms, retry_after, request_id, reply, calls_minute, kind FROM graph_log ORDER BY id DESC LIMIT 40").all()).results) || [];
      return reply(env, 200, { rows, now: new Date().toISOString(), worker: WORKER_BUILD });
    }
    if ((url.pathname === "/api/mail/boxes" || url.pathname === "/api/mail/local/boxes") && !post) {
      const local = url.pathname === "/api/mail/local/boxes";
      // Weir never shows the mailboxes kept for Reservoir, so they are not counted for it.
      const out = await Promise.all((local ? mine.filter((b) => !b.who) : mine).map(async (b) => {
        // Weir's tiles count from the copy where there is one.
        const held = local ? await mailLocalCounts(env, mailAddress(env, b)).catch(() => null) : null;
        if (held) return { id: b.id, label: b.label, address: mailAddress(env, b), personal: !!b.only, reservoirOnly: !!b.who, ...held, error: "" };
        const r = await mailGraph(env, mailAddress(env, b), "/mailFolders/inbox?$select=unreadItemCount,totalItemCount");
        return { id: b.id, label: b.label, address: mailAddress(env, b), personal: !!b.only, reservoirOnly: !!b.who, unread: r.ok && r.json ? Number(r.json.unreadItemCount || 0) : 0, total: r.ok && r.json ? Number(r.json.totalItemCount || 0) : 0, error: r.ok ? "" : mailWhy(r) };
      }));
      return reply(env, 200, { boxes: out, targets: MAILBOXES.filter((x) => ((!x.only && !x.who) || mailAllowed(x, user))).map((x) => ({ id: x.id, label: x.label })), worker: WORKER_BUILD });
    }
    if (url.pathname === "/api/mail/copystatus" && !post) {
      // Progress of the Sent Items and Archive copy from maintenance into DFP Jobs: the total in Maintenance and how many the copy job has transferred.
      if (!mine.find((x) => x.id === "maintenance")) return reply(env, 403, { error: "forbidden" });
      await settingsTable(env);
      const src = mailAddress(env, MAILBOXES.find((x) => x.id === "maintenance"));
      const one = async (key, rootId) => {
        const row = await env.DB.prepare("SELECT value, detail FROM app_settings WHERE key = ?").bind(key).first();
        let st = {}; try { st = row && row.detail ? JSON.parse(row.detail) : {}; } catch (e) {}
        const ids = st.folders && st.folders.length ? st.folders.map((f) => f.src) : [rootId];
        const counts = await Promise.all(ids.map(async (i) => { const r = await mailGraph(env, src, `/mailFolders/${encodeURIComponent(i)}?$select=totalItemCount`); return r.ok && r.json ? Number(r.json.totalItemCount || 0) : 0; }));
        return { state: row ? (row.value === "done" ? "done" : row.value === "halted" ? "halted" : "running") : "waiting", copied: Number(st.n || 0), total: counts.reduce((a, b) => a + b, 0) };
      };
      const undo = await env.DB.prepare("SELECT value FROM app_settings WHERE key = 'merge.undo2'").first();
      const [sent, archive] = await Promise.all([one("merge.sent_copy2", "sentitems"), one("merge.archive_copy2", "archive")]);
      const xt = await env.DB.prepare("SELECT value, detail FROM app_settings WHERE key = 'merge.exporttest2'").first();
      let xlog = []; try { xlog = xt && xt.detail ? JSON.parse(xt.detail).log : []; } catch (e) {}
      return reply(env, 200, { ok: true, undo: undo ? undo.value : "waiting", sent, archive, test: xt ? { state: xt.value, log: xlog } : null, worker: WORKER_BUILD });
    }
    if (url.pathname === "/api/mail/signature" && !post) {
      // The signature reads the signed in person's name, job title and business phone from Entra.
      if (!ownEmail) return reply(env, 200, { ok: false, error: "no user", worker: WORKER_BUILD });
      const r = await graphFetch(env, `/users/${encodeURIComponent(ownEmail)}?$select=givenName,surname,jobTitle,businessPhones`);
      const j = await r.json().catch(() => ({}));
      if (!r.ok) return reply(env, 200, { ok: false, error: "Entra read failed " + r.status, worker: WORKER_BUILD });
      return reply(env, 200, { ok: true, first: String(j.givenName || "").slice(0, 60), last: String(j.surname || "").slice(0, 60), title: String(j.jobTitle || "").slice(0, 80), phone: String((j.businessPhones || [])[0] || "").slice(0, 30), worker: WORKER_BUILD });
    }
    const b = mine.find((x) => x.id === (url.searchParams.get("id") || ""));
    let body = null;
    if (post) { try { body = await request.json(); } catch (e) { body = null; } if (body && typeof body === "object") body.by = String(user.email || ""); }
    const box = b || (body && mine.find((x) => x.id === body.id));
    if (!box) return reply(env, 403, { error: "forbidden" });
    const addr = mailAddress(env, box);
    if (url.pathname.startsWith("/api/mail/local/") && !post) {
      // Weir reads from the copy. What the copy cannot answer goes on to the live route of the same name.
      const held = await mailLocalRoutes(env, user, box, addr, url).catch((e) => { console.log("local mail read failed", box.id, String(e && e.message || e).slice(0, 160)); return null; });
      if (held) return held;
      url = new URL(url);
      url.pathname = url.pathname.replace("/local/", "/");
    }
    if (url.pathname === "/api/mail/count" && !post) {
      // How many emails this mailbox holds and a rough guess at the space a searchable copy of the text would take. Read only.
      const top = await mailGraph(env, addr, "/mailFolders?$top=100&$select=displayName,totalItemCount,childFolderCount");
      if (!top.ok) return reply(env, 200, { ok: false, error: mailWhy(top), worker: WORKER_BUILD });
      let total = 0, skipped = 0, level = [];
      const take = (f) => { const n = Number(f.totalItemCount || 0); if (/^(deleted items|junk email|conversation history|sync issues|conflicts|local failures|server failures|outbox|rss feeds|clutter)/i.test(String(f.displayName || ""))) skipped += n; else total += n; if (Number(f.childFolderCount || 0) > 0) level.push(f); };
      ((top.json && top.json.value) || []).forEach(take);
      for (let depth = 0; depth < 8 && level.length; depth++) {
        const cur = level; level = [];
        const kids = await Promise.all(cur.map((f) => mailGraph(env, addr, `/mailFolders/${encodeURIComponent(f.id)}/childFolders?$top=100&$select=displayName,totalItemCount,childFolderCount`)));
        kids.forEach((k) => ((k && k.ok && k.json && k.json.value) || []).forEach(take));
      }
      let avg = 0;
      try {
        const r = await graphFetch(env, `/users/${encodeURIComponent(addr)}/messages?$top=50&$select=subject,body`, { headers: { Prefer: 'outlook.body-content-type="text"' } });
        const j = r.ok ? await r.json() : null;
        const rows = (j && j.value) || [];
        if (rows.length) avg = Math.round(rows.reduce((t, m) => t + String(m.subject || "").length + String((m.body && m.body.content) || "").length, 0) / rows.length);
      } catch (e) { console.log("mailRoutes ignored", String(e && e.message || e).slice(0, 160)); }
      const estMb = Math.round((total * (avg + 300) * 2) / 1048576);
      return reply(env, 200, { ok: true, total, skipped, avgBytes: avg, estMb, worker: WORKER_BUILD });
    }
    if (url.pathname === "/api/mail/folders" && !post) {
      const top = await mailGraph(env, addr, "/mailFolders?$top=100&$select=displayName,unreadItemCount,childFolderCount");
      if (!top.ok) return reply(env, 200, { ok: false, error: mailWhy(top), worker: WORKER_BUILD });
      const folders = [];
      const parents = [];
      ((top.json && top.json.value) || []).forEach((f) => {
        const name = String(f.displayName || "");
        if (MAIL_HIDE.test(name)) return;
        const fid = MAIL_ALIAS[name.toLowerCase()] || f.id;
        folders.push({ id: fid, name, unread: Number(f.unreadItemCount || 0) });
        if (Number(f.childFolderCount || 0) > 0) parents.push({ fid, name, gid: f.id });
      });
      // Every level of subfolders is listed, not just the first. Each folder points at its parent so the app can open and close any branch.
      let level = parents;
      for (let depth = 0; depth < 8 && level.length; depth++) {
        const kidRes = await Promise.all(level.map((p) => mailGraph(env, addr, `/mailFolders/${encodeURIComponent(p.gid)}/childFolders?$top=100&$select=displayName,unreadItemCount,childFolderCount`)));
        const next = [];
        level.forEach((p, i) => {
          const kids = kidRes[i];
          ((kids && kids.ok && kids.json && kids.json.value) || []).forEach((f) => {
            const nm = String(f.displayName || "");
            folders.push({ id: f.id, name: p.name + ": " + nm, unread: Number(f.unreadItemCount || 0), parent: p.fid });
            if (Number(f.childFolderCount || 0) > 0) next.push({ fid: f.id, name: nm, gid: f.id });
          });
        });
        level = next;
      }
      const held = await mailHoldIds(env, addr);
      if (held.length) { const k = folders.findIndex((f) => f.id === "sentitems"); folders.splice(k >= 0 ? k + 1 : folders.length, 0, { id: "outbox", name: "After Hours Emails", unread: 0, total: held.length }); }
      return reply(env, 200, { ok: true, folders, worker: WORKER_BUILD });
    }
    if (url.pathname === "/api/mail/box" && !post) {
      const folder = mailFolderId(url.searchParams.get("folder"));
      const top = Math.max(1, Math.min(200, Number(url.searchParams.get("top")) || 40));
      const filter = url.searchParams.get("filter") || "";
      const q = String(url.searchParams.get("q") || "").replace(/["\\]/g, " ").trim().slice(0, 100);
      const fields = "$select=subject,from,toRecipients,receivedDateTime,isRead,bodyPreview,hasAttachments,categories,flag,parentFolderId,internetMessageId&$expand=singleValueExtendedProperties($filter=id eq 'Integer 0x1081')";
      const cursorGiven = !!String(url.searchParams.get("cursor") || "");
      const where = new Map();
      const loadWhere = async () => {
        if (!q) return;
        // The folder names are kept for ten minutes per mailbox, so only the first search pays for walking the tree.
        globalThis.__folderNames = globalThis.__folderNames || new Map();
        const hit = globalThis.__folderNames.get(addr);
        if (hit && Date.now() - hit.t < 600000) hit.v.forEach((v, k) => where.set(k, v));
        else {
          try {
            const tf = await mailGraph(env, addr, "/mailFolders?$top=100&$select=displayName,childFolderCount");
            const tops = (tf.ok && tf.json && tf.json.value) || [];
            tops.forEach((f) => where.set(f.id, String(f.displayName || "")));
            let level = tops.filter((f) => Number(f.childFolderCount || 0) > 0);
            for (let depth = 0; depth < 8 && level.length; depth++) {
              const kids = await Promise.all(level.map((f) => mailGraph(env, addr, `/mailFolders/${encodeURIComponent(f.id)}/childFolders?$top=100&$select=displayName,childFolderCount`)));
              const next = [];
              kids.forEach((k) => ((k && k.ok && k.json && k.json.value) || []).forEach((f) => { where.set(f.id, String(f.displayName || "")); if (Number(f.childFolderCount || 0) > 0) next.push(f); }));
              level = next;
            }
            if (where.size) globalThis.__folderNames.set(addr, { t: Date.now(), v: new Map(where) });
          } catch (e) { console.log("mailRoutes ignored", String(e && e.message || e).slice(0, 160)); }
        }
      };
      // A search limited to one folder already knows its folder name, so the folder walk is not needed. A search of every folder starts the walk but does not make the first page wait for it.
      const oneFolder = !!q && url.searchParams.get("scope") === "folder";
      const oneName = oneFolder ? (/^archive$/i.test(String(folder)) ? "Archive" : /^sentitems$/i.test(String(folder)) ? "Sent Items" : "") : "";
      const whereP = q && !oneFolder ? loadWhere() : null;
      let rows = [];
      let searchNext = "";
      if (!q && /^outbox$/i.test(String(folder))) {
        for (const h of (await mailHoldIds(env, addr)).slice(0, 60)) {
          const r = await mailGraph(env, addr, `/messages/${encodeURIComponent(h.draft_id)}?${fields}`);
          if (r.ok && r.json) rows.push({ ...r.json, receivedDateTime: h.send_at });
          else if (r.status === 404) await env.DB.prepare("DELETE FROM mail_hold WHERE draft_id = ?").bind(h.draft_id).run();
        }
      } else if (q) {
        // A search is read a page at a time so the first results show straight away. The first page is small and quick, and each answer carries a cursor for the next page, which the app keeps asking for until Graph has no more (Graph itself stops a message search at 1,000 results).
        const cur = String(url.searchParams.get("cursor") || "");
        const start = cur && cur.startsWith(GRAPH + "/") && cur.length < 4000 ? cur : `${oneFolder ? "/mailFolders/" + encodeURIComponent(folder) : ""}/messages?$top=${MAIL_SEARCH_FIRST}&${fields}&$search=${encodeURIComponent('"' + q + '"')}`;
        const r = await mailGraph(env, addr, start);
        if (!r.ok) return reply(env, 200, { ok: false, error: mailWhy(r), worker: WORKER_BUILD });
        rows = ((r.json && r.json.value) || []).filter((m) => m && m.id);
        const link = r.json && r.json["@odata.nextLink"];
        searchNext = typeof link === "string" && link.startsWith(GRAPH + "/") ? link : "";
        rows.sort((x, y) => String(y.receivedDateTime || "").localeCompare(String(x.receivedDateTime || "")));
      } else {
        const f = ["receivedDateTime ge 1900-01-01T00:00:00Z"];
        if (filter === "unread") f.push("isRead eq false");
        if (filter === "attachments") f.push("hasAttachments eq true");
        // Deleted Items and Junk are read without the date filter, because a deleted draft or an item with no received date would otherwise never appear.
        const loose = /^(deleteditems|junkemail)$/i.test(String(folder)) && filter !== "unread" && filter !== "attachments";
        const r = loose
          ? await mailGraph(env, addr, `/mailFolders/${encodeURIComponent(folder)}/messages?$top=${top}&${fields.replace("$select=", "$select=createdDateTime,sentDateTime,")}`)
          : await mailGraph(env, addr, `/mailFolders/${encodeURIComponent(folder)}/messages?$top=${top}&${fields}&$filter=${encodeURIComponent(f.join(" and "))}&$orderby=receivedDateTime desc`);
        if (!r.ok) return reply(env, 200, { ok: false, error: mailWhy(r), worker: WORKER_BUILD });
        rows = (r.json && r.json.value) || [];
        if (loose) { rows.forEach((m) => { if (!m.receivedDateTime) m.receivedDateTime = m.sentDateTime || m.createdDateTime || ""; }); rows.sort((x, y) => String(y.receivedDateTime || "").localeCompare(String(x.receivedDateTime || ""))); }
      }
      if (!q && /^drafts$/i.test(String(folder))) { const hid = new Set((await mailHoldIds(env, addr)).map((h) => h.draft_id)); if (hid.size) rows = rows.filter((m) => !hid.has(m.id)); }
      // A search covers every folder, so each result says which folder it is in.
      if (whereP) await Promise.race([whereP, new Promise((r) => setTimeout(r, cursorGiven ? 30000 : 1200))]);
      const list = rows.map((m) => ({ id: m.id, pf: String(m.parentFolderId || ""), ...(q && oneName ? { folder: oneName } : q && where.get(m.parentFolderId) ? { folder: where.get(m.parentFolderId).slice(0, 40) } : null), from: mailShow(m.from).slice(0, 80), fromAddr: mailPart(m.from).address.toLowerCase(), to: ((m.toRecipients || []).map(mailShow).join(", ")).slice(0, 120), toAddr: String((((m.toRecipients || [])[0] || {}).emailAddress || {}).address || "").toLowerCase().slice(0, 120), subject: String(m.subject || "(no subject)").slice(0, 160), at: m.receivedDateTime || "", read: !!m.isRead, attach: !!m.hasAttachments, categories: (m.categories || []).slice(0, 6).map((c) => String(c).slice(0, 40)), flag: mailFlag(m.flag), ans: mailAns(m), preview: String(m.bodyPreview || "").replace(/\s+/g, " ").slice(0, 140) }));
      const extra = await mailExtraFor(env, box.id, rows.map((m) => m.internetMessageId));
      list.forEach((it, i) => { const imid = rows[i] && rows[i].internetMessageId; if (!imid) return; it.imid = String(imid).slice(0, 300); const x = extra.get(it.imid); if (x) { if (x.urgent_off) it.uoff = true; if (x.marker) it.marker = String(x.marker).slice(0, 20); } });
      const noteSum = await mailNotesSummary(env, box.id, list, user);
      list.forEach((it) => { const o = noteSum.get(it.imid); if (o && o.count) { it.note = o.count; if (o.flash) it.noteFlash = true; } });
      if (box.id === "jobs") list.forEach((it, i) => { if (it.marker) return; const tos = ((rows[i] && rows[i].toRecipients) || []).map((x) => String((x.emailAddress && x.emailAddress.address) || "").toLowerCase()); if (tos.includes(mailAddress(env, MAILBOXES.find((b) => b.id === "maintenance")).toLowerCase())) it.marker = "Maintenance"; else if (tos.includes(String(env.MAILBOX_ENQUIRIES || ENQUIRIES_ADDR).toLowerCase())) it.marker = "Enquiries"; });
      return reply(env, 200, { ok: true, label: box.label, messages: list, more: !q && list.length >= top, ...(q && searchNext ? { next: searchNext } : {}), worker: WORKER_BUILD });
    }
    if (url.pathname === "/api/mail/message" && !post) {
      const msg = mailId(url.searchParams.get("msg"));
      if (!msg) return reply(env, 400, { error: "bad request" });
      const tm = { t0: Date.now(), steps: {} };
      const stepEnd = (k, from) => { tm.steps[k] = Date.now() - from; };
      const r = await mailGraph(env, addr, `/messages/${encodeURIComponent(msg)}?$select=subject,from,toRecipients,ccRecipients,bccRecipients,isDraft,importance,receivedDateTime,sentDateTime,body,hasAttachments,isRead,categories,flag,internetMessageId&$expand=attachments($select=id,name,size,contentType,isInline)`);
      stepEnd("microsoft read", tm.t0);
      if (!r.ok) return reply(env, 200, { ok: false, error: mailWhy(r), worker: WORKER_BUILD });
      const m = r.json || {};
      const html = !!(m.body && String(m.body.contentType || "").toLowerCase() === "html");
      let shown = String((m.body && m.body.content) || "").slice(0, 1500000);
      // The reading pane (view=1) gets each inline picture as a link the browser loads by itself after the text is on screen. Reply, forward and the other callers get the pictures embedded in the page.
      const atts = m.attachments || [];
      let lazy = url.searchParams.get("view") === "1";
      const embList = html && /cid:/i.test(shown) ? atts.filter((x) => /^image\//i.test(String(x.contentType || "")) && Number(x.size || 0) <= 2000000).slice(0, 20) : [];
      // The picture ids the email text points at (cid:...) come from one short list call, with no picture downloaded.
      const cidOf = new Map();
      if (embList.length) {
        const tc = Date.now();
        const cl = await mailGraph(env, addr, `/messages/${encodeURIComponent(msg)}/attachments?$select=id,microsoft.graph.fileAttachment/contentId`);
        stepEnd("picture id list", tc);
        tm.steps["picture id list http"] = cl.status;
        if (cl.ok && cl.json) (cl.json.value || []).forEach((x) => { if (x && x.id && x.contentId) cidOf.set(x.id, String(x.contentId)); });
      }
      if (lazy && embList.length && !cidOf.size) lazy = false;
      tm.steps["pictures linked for the page to load"] = lazy ? 1 : 0;
      const got = new Map();
      const fetchAtt = async (a) => {
        if (got.has(a.id)) return;
        try { const g = await mailGraph(env, addr, `/messages/${encodeURIComponent(msg)}/attachments/${encodeURIComponent(a.id)}`); if (g.ok && g.json) got.set(a.id, g.json); } catch (e) { /* that image is left as it is */ console.log("mailRoutes ignored", String(e && e.message || e).slice(0, 160)); }
      };
      if (html && /cid:/i.test(shown)) {
        if (lazy) {
          for (const a of embList) {
            const cid = String(cidOf.get(a.id) || "").replace(/^<|>$/g, "");
            if (!cid || !shown.includes("cid:" + cid)) continue;
            const sig = await linkSign(env, `img|${addr}|${msg}|${a.id}`);
            shown = shown.split("cid:" + cid).join(`${url.origin}/api/mail/img?b=${encodeURIComponent(addr)}&m=${encodeURIComponent(msg)}&a=${encodeURIComponent(a.id)}&s=${encodeURIComponent(sig)}`);
          }
        } else {
          let room = 8000000;
          const tp = Date.now();
          await Promise.all(embList.map(fetchAtt));
          stepEnd("pictures downloaded", tp);
          for (const a of embList) {
            if (room <= 0) break;
            const j = got.get(a.id);
            const cid = j ? String(j.contentId || "").replace(/^<|>$/g, "") : "";
            if (!j || !j.contentBytes || !cid) continue;
            room -= j.contentBytes.length;
            shown = shown.split("cid:" + cid).join(`data:${j.contentType || a.contentType};base64,${j.contentBytes}`);
          }
        }
      }
      if (html && m.isDraft && /cid:dfplogo/i.test(shown)) shown = shown.split("cid:dfplogo").join(originFor(env) + "/dfp-signature-logo.png");
      const imid = String(m.internetMessageId || "").slice(0, 300);
      const td = Date.now();
      const ex = imid ? (await mailExtraFor(env, box.id, [imid])).get(imid) : null;
      stepEnd("database extras", td);
      const tn = Date.now();
      const nt = imid ? await mailNotesFor(env, box.id, imid, user, m.categories || []) : { notes: [], flash: false };
      stepEnd("database notes", tn);
      const slowAll = Date.now() - tm.t0;
      if (slowAll > 3000) await mailOpenSlow(env, user, box.id, msg, m, tm.steps, slowAll);
      return reply(env, 200, { ok: true, id: m.id, imid, notes: nt.notes, noteFlash: nt.flash, urgentOff: !!(ex && ex.urgent_off), subject: String(m.subject || "(no subject)"), from: mailPart(m.from), to: (m.toRecipients || []).map(mailPart), cc: (m.ccRecipients || []).map(mailPart), bcc: (m.bccRecipients || []).map(mailPart), importance: String(m.importance || "normal"), at: m.receivedDateTime || m.sentDateTime || "", read: !!m.isRead, categories: (m.categories || []).slice(0, 6).map((c) => String(c).slice(0, 40)), flag: mailFlag(m.flag), html, body: shown, attachments: (m.attachments || []).filter((a) => !a.isInline).map((a) => ({ id: a.id, name: String(a.name || "attachment").slice(0, 160), size: Number(a.size || 0), type: String(a.contentType || "") })), worker: WORKER_BUILD });
    }
    if (url.pathname === "/api/mail/replies" && !post) {
      // Everything our side sent in the same conversation as this email: replies and forwards, with the folder each one sits in.
      const msg = mailId(url.searchParams.get("msg"));
      if (!msg) return reply(env, 400, { error: "bad request" });
      const o = await mailGraph(env, addr, `/messages/${encodeURIComponent(msg)}?$select=conversationId,receivedDateTime,sentDateTime`);
      if (!o.ok || !o.json || !o.json.conversationId) return reply(env, 200, { ok: true, replies: [], worker: WORKER_BUILD });
      const since = String(o.json.receivedDateTime || o.json.sentDateTime || "");
      const cid = String(o.json.conversationId).replace(/'/g, "''");
      const r = await mailGraph(env, addr, `/messages?$top=50&$select=id,subject,from,toRecipients,sentDateTime,receivedDateTime,parentFolderId,isDraft&$filter=${encodeURIComponent("conversationId eq '" + cid + "'")}`);
      if (!r.ok) return reply(env, 200, { ok: false, error: mailWhy(r), worker: WORKER_BUILD });
      const found = ((r.json && r.json.value) || []).filter((m) => m.id !== msg && !m.isDraft && /@directflow\.com\.au$/i.test(mailPart(m.from).address || "") && String(m.sentDateTime || m.receivedDateTime || "") > since);
      const names = new Map();
      try {
        const tf = await mailGraph(env, addr, "/mailFolders?$top=100&$select=displayName,childFolderCount");
        const tops = (tf.ok && tf.json && tf.json.value) || [];
        tops.forEach((f) => names.set(f.id, String(f.displayName || "")));
        let level = tops.filter((f) => Number(f.childFolderCount || 0) > 0);
        for (let depth = 0; depth < 8 && level.length; depth++) {
          const kids = await Promise.all(level.map((f) => mailGraph(env, addr, `/mailFolders/${encodeURIComponent(f.id)}/childFolders?$top=100&$select=displayName,childFolderCount`)));
          const next = [];
          kids.forEach((k) => ((k && k.ok && k.json && k.json.value) || []).forEach((f) => { names.set(f.id, String(f.displayName || "")); if (Number(f.childFolderCount || 0) > 0) next.push(f); }));
          level = next;
        }
      } catch (e) { console.log("mailRoutes ignored", String(e && e.message || e).slice(0, 160)); }
      found.sort((x, y) => String(x.sentDateTime || x.receivedDateTime || "").localeCompare(String(y.sentDateTime || y.receivedDateTime || "")));
      return reply(env, 200, { ok: true, replies: found.map((m) => ({ id: m.id, folder: (names.get(m.parentFolderId) || "Folder").slice(0, 40), pf: String(m.parentFolderId || ""), by: mailShow(m.from).slice(0, 60), at: m.sentDateTime || m.receivedDateTime || "", kind: /^\s*(fw|fwd)\s*:/i.test(String(m.subject || "")) ? "forward" : "reply", subject: String(m.subject || "").slice(0, 100) })), worker: WORKER_BUILD });
    }
    if (url.pathname === "/api/mail/categories" && !post) {
      const r = await mailGraph(env, addr, "/outlook/masterCategories");
      if (!r.ok) return reply(env, 200, { ok: false, error: mailWhy(r), worker: WORKER_BUILD });
      return reply(env, 200, { ok: true, categories: ((r.json && r.json.value) || []).map((c) => ({ id: String(c.id || ""), name: String(c.displayName || "").slice(0, 40), color: String(c.color || "") })), worker: WORKER_BUILD });
    }
    if (url.pathname === "/api/mail/contacts" && !post) {
      const q = String(url.searchParams.get("q") || "").replace(/['"\\]/g, " ").trim().slice(0, 60);
      if (q.length < 1) return reply(env, 200, { ok: true, contacts: [], worker: WORKER_BUILD });
      // Served from the saved address index in the database. A mailbox with no copy yet gets one made on its first look.
      await env.DB.prepare("CREATE TABLE IF NOT EXISTS rcpt_index (box TEXT, cid TEXT, name TEXT, company TEXT, emails TEXT, src TEXT, PRIMARY KEY (box, cid))").run();
      const have = new Set((((await env.DB.prepare("SELECT DISTINCT box FROM rcpt_index").all()).results) || []).map((x) => x.box));
      const missing = mine.filter((b) => !have.has(b.id));
      if (missing.length) await rcptRefresh(env, missing, "all");
      const like = q.toLowerCase().replace(/[%_]/g, " ");
      const ids = mine.map((b) => b.id);
      const rs = ((await env.DB.prepare(`SELECT box, cid, name, company, emails, src FROM rcpt_index WHERE box IN (${ids.map(() => "?").join(",")}) AND (lower(name) LIKE ? OR lower(name) LIKE ? OR lower(company) LIKE ? OR lower(company) LIKE ? OR lower(emails) LIKE ?) ORDER BY src, name LIMIT 60`).bind(...ids, like + "%", "% " + like + "%", like + "%", "% " + like + "%", "%" + like + "%").all()).results) || [];
      const seen = new Set(), out = [];
      for (const c of rs) { const em = String(c.emails || "").split("|").filter(Boolean); const k = (em[0] || c.name).toLowerCase(); if (seen.has(k) || !em.length) continue; seen.add(k); out.push({ id: c.src === "s" ? c.cid : c.cid, box: c.box, name: c.name, company: c.company, emails: em }); }
      return reply(env, 200, { ok: true, contacts: out.slice(0, 8), worker: WORKER_BUILD });
    }
    if (url.pathname === "/api/mail/contactlist" && !post) {
      const found = await Promise.all(mine.map(async (bx) => {
        const ad = mailAddress(env, bx); let all = [];
        for (let skip = 0; skip < 2000; skip += 200) {
          const r = await mailGraph(env, ad, `/contacts?$top=200&$skip=${skip}&$orderby=displayName&$select=id,displayName,emailAddresses,companyName,mobilePhone,businessPhones,homePhones,businessAddress,homeAddress`);
          const v = (r.ok && r.json && r.json.value) || [];
          all = all.concat(v); if (v.length < 200) break;
        }
        return all.map((c) => ({ id: bx.id + ":" + c.id, name: String(c.displayName || "").slice(0, 80), company: String(c.companyName || "").slice(0, 60), emails: (c.emailAddresses || []).map((e) => String(e.address || "")).filter(Boolean).slice(0, 4), phone: String(c.mobilePhone || (c.businessPhones || [])[0] || "").slice(0, 30), phones: [c.mobilePhone].concat(c.businessPhones || [], c.homePhones || []).filter(Boolean).map((x) => String(x).slice(0, 30)).slice(0, 6), address: mxAddr(c.businessAddress && Object.keys(c.businessAddress).length ? c.businessAddress : c.homeAddress) }));
      }));
      const seen = new Set(), out = [];
      for (const c of found.flat()) { if (!c.emails.length) continue; const k = c.emails[0].toLowerCase(); if (seen.has(k)) continue; seen.add(k); out.push(c); }
      out.sort((a, b) => (a.name || a.emails[0]).localeCompare(b.name || b.emails[0], "en", { sensitivity: "base" }));
      return reply(env, 200, { ok: true, contacts: out, worker: WORKER_BUILD });
    }
    if (url.pathname === "/api/mail/senderphoto" && !post) {
      const em = String(url.searchParams.get("email") || "").toLowerCase();
      if (!/^[^\s@'"<>]+@[^\s@'"<>]+$/.test(em)) return new Response(null, { status: 404, headers: cors(env) });
      for (const ob of mine) {
        const owner = encodeURIComponent(mailAddress(env, ob));
        const f = await graphFetch(env, `/users/${owner}/contacts?$filter=${encodeURIComponent(`emailAddresses/any(a:a/address eq '${em}')`)}&$select=id&$top=1`);
        const cid = f.ok ? (((await f.json()).value || [])[0] || {}).id : "";
        if (!cid) continue;
        const res = await graphFetch(env, `/users/${owner}/contacts/${encodeURIComponent(cid)}/photo/$value`);
        if (res.ok) return new Response(res.body, { status: 200, headers: { ...cors(env), "Content-Type": res.headers.get("Content-Type") || "image/jpeg", "Cache-Control": "private, max-age=3600" } });
      }
      // A mail system address (no reply, or a Xero sending address) never gets a logo from the folder, only a real contact photo.
      if (/^(no-?reply|do-?not-?reply|donotreply|mailer-daemon|postmaster)/i.test(em.split("@")[0]) || /(^|\.)xero\.com$/.test(em.split("@")[1] || "")) return new Response(null, { status: 404, headers: { ...cors(env), "Cache-Control": "no-store" } });
      try { const lg = await logoLookup(env, em); if (lg) {
        return new Response(lg.body, { status: 200, headers: { ...cors(env), "Content-Type": lg.headers.get("Content-Type") || "image/png", "Cache-Control": "private, max-age=3600" } }); } } catch (e) { console.log("mailRoutes ignored", String(e && e.message || e).slice(0, 160)); }
      return new Response(null, { status: 404, headers: { ...cors(env), "Cache-Control": "private, max-age=300" } });
    }
    if (url.pathname === "/api/mail/contactphoto" && !post) {
      const cid = mailId(url.searchParams.get("cid"));
      const owner = mine.find((x) => x.id === (url.searchParams.get("owner") || "")) || box;
      if (!cid) return reply(env, 400, { error: "bad request" });
      const res = await graphFetch(env, `/users/${encodeURIComponent(mailAddress(env, owner))}/contacts/${encodeURIComponent(cid)}/photo/$value`);
      if (!res.ok) return new Response(null, { status: 404, headers: cors(env) });
      return new Response(res.body, { status: 200, headers: { ...cors(env), "Content-Type": res.headers.get("Content-Type") || "image/jpeg", "Cache-Control": "private, max-age=3600" } });
    }
    if (url.pathname === "/api/mail/attlink" && !post) {
      const lm = mailId(url.searchParams.get("msg")), la = mailId(url.searchParams.get("att"));
      if (!lm || !la) return reply(env, 400, { error: "bad request" });
      const le = Date.now() + 120000;
      const ls = await linkSign(env, `dl|${addr}|${lm}|${la}|${le}`);
      return reply(env, 200, { ok: true, url: `${new URL(request.url).origin}/api/mail/dl?b=${encodeURIComponent(addr)}&m=${encodeURIComponent(lm)}&a=${encodeURIComponent(la)}&e=${le}&s=${encodeURIComponent(ls)}&n=${encodeURIComponent(String(url.searchParams.get("n") || "attachment"))}`, worker: WORKER_BUILD });
    }
    if (url.pathname === "/api/mail/attachment" && !post) {
      const msg = mailId(url.searchParams.get("msg")), att = mailId(url.searchParams.get("att"));
      if (!msg || !att) return reply(env, 400, { error: "bad request" });
      const res = await graphFetch(env, `/users/${encodeURIComponent(addr)}/messages/${encodeURIComponent(msg)}/attachments/${encodeURIComponent(att)}/$value`);
      if (!res.ok) return reply(env, 200, { ok: false, error: "The attachment could not be opened. Microsoft answered " + res.status + ".", worker: WORKER_BUILD });
      return new Response(res.body, { status: 200, headers: { ...cors(env), "Content-Type": res.headers.get("Content-Type") || "application/octet-stream", "Cache-Control": "no-store" } });
    }
    if (post) {
      const act = url.pathname.replace("/api/mail/", "");
      const msg = mailId(body && body.msg);
      // The closed maintenance mailbox never goes on Cc or Bcc, and mail to the Xero or AroFlo bill imports carries no Bcc at all.
      if (body && typeof body === "object") {
        const drop = (v) => String(v || "").split(/[;,\n]/).filter((p) => p.trim() && !/maintenance@directflow\.com\.au/i.test(p)).join(", ");
        if (body.cc !== undefined) body.cc = drop(body.cc);
        if (body.bcc !== undefined) body.bcc = drop(body.bcc);
        const bills = [env.XERO_BILLS_EMAIL, env.AROFLO_BILLS_EMAIL].filter(Boolean).map((v) => String(v).toLowerCase());
        if (bills.length && bills.some((b) => String(body.to || "").toLowerCase().includes(b))) body.bcc = "";
      }
      if (["send", "reply", "replyall", "forward", "savedraft"].includes(act)) await mailEmbedLogo(env, body);
      const done = (r) => r.ok ? reply(env, 200, { ok: true, worker: WORKER_BUILD }) : reply(env, 200, { ok: false, error: mailWhy(r, true), worker: WORKER_BUILD });
      // Writing check on Send (Tayler only for now). Own rules for capitals and full stops, then LanguageTool's free public service in Australian English. If LanguageTool cannot be reached the email is allowed through.
      if (act === "fixlines" || act === "aiusage") {
        // Writing fix on Cloudflare's own AI (free daily allowance). It only corrects spelling, grammar, punctuation and capital letters, never the words. Every call is counted so the Development screen can show the real Neuron use.
        await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_usage (day TEXT PRIMARY KEY, calls INTEGER DEFAULT 0, tin INTEGER DEFAULT 0, tout INTEGER DEFAULT 0, neurons REAL DEFAULT 0)").run();
        if (act === "aiusage") {
          const rows = ((await env.DB.prepare("SELECT day, calls, tin, tout, neurons FROM ai_usage ORDER BY day DESC LIMIT 7").all()).results) || [];
          return reply(env, 200, { ok: true, today: rows.find((r) => r.day === new Date().toISOString().slice(0, 10)) || { calls: 0, tin: 0, tout: 0, neurons: 0 }, week: rows, free: 10000, worker: WORKER_BUILD });
        }
        if (!env.AI) return reply(env, 200, { ok: false, error: "The writing check is not switched on yet.", worker: WORKER_BUILD });
        const lines = (Array.isArray(body && body.lines) ? body.lines : []).slice(0, 80).map((x) => String(x || "").slice(0, 1500));
        const send = lines.map((t, i) => ({ i, t })).filter((x) => x.t.trim() && !/@|https?:\/\//i.test(x.t));
        if (!send.length) return reply(env, 200, { ok: true, lines, changed: 0, worker: WORKER_BUILD });
        const orig = lines.slice();
        const MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
        // The AI sometimes swaps an Australian spelling for the American one (colour to color, organise to organize). Any such swap is put back to what the writer typed.
        const usForms = (w) => {
          const x = String(w).toLowerCase(), out = new Set();
          const add = (v) => { if (v && v !== x) out.add(v); };
          add(x.replace(/our(s|ed|ing|able|ite|ites)?$/, "or$1"));
          add(x.replace(/is(e|es|ed|ing|er|ers|ation|ations)$/, "iz$1"));
          add(x.replace(/ys(e|es|ed|ing)$/, "yz$1"));
          add(x.replace(/tre(s)?$/, "ter$1"));
          add(x.replace(/ogue(s)?$/, "og$1"));
          add(x.replace(/ence(s)?$/, "ense$1"));
          add(x.replace(/([aeiou])l(l)?(ed|ing|er|ers)$/, "$1l$3"));
          add(x.replace(/lled$/, "led").replace(/lling$/, "ling"));
          const odd = { tyre: "tire", tyres: "tires", grey: "gray", cheque: "check", cheques: "checks", kerb: "curb", kerbs: "curbs", mum: "mom", programme: "program", programmes: "programs", aluminium: "aluminum", jewellery: "jewelry", pyjamas: "pajamas", plough: "plow", sceptic: "skeptic", draught: "draft", storey: "story", storeys: "stories" };
          if (odd[x]) out.add(odd[x]);
          return out;
        };
        const keepAu = (before, after) => {
          const re = /[A-Za-z']+/g;
          const a = String(before).match(re) || [], b = String(after).match(re) || [];
          if (a.length !== b.length) return after;
          let i = 0;
          return String(after).replace(re, (wd) => { const o = a[i++]; return o && o.toLowerCase() !== wd.toLowerCase() && usForms(o).has(wd.toLowerCase()) ? o : wd; });
        };
        let uin = 0, uout = 0;
        const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
        // Pass 1: spelling, one word at a time against Australian English. Names, short forms and codes are left alone, and a correction must be a small change to the same word.
        try {
          const uniq = [...new Set(send.map((x) => x.t).join(" ").match(/[A-Za-z][A-Za-z']{3,}/g) || [])].slice(0, 400);
          if (uniq.length) {
            const so = await env.AI.run(MODEL, { messages: [{ role: "system", content: "You check spelling against the Australian English dictionary (Macquarie style: colour, organise, centre, licence as the noun, programme only for TV). You are given a list of words, one per line. Reply only with the words that are not words at all, one per line, as wrong=right. Never list a word that is a real English word in any sense, even if another spelling exists (meter, practice, license, program and tire all stay as they are, because the sentence they sit in is not shown). Do not list correctly spelt words. Do not change names of people or places, company names, abbreviations or codes. If every word is spelt correctly reply with the single word NONE." }, { role: "user", content: uniq.join("\n") }], max_tokens: 600, temperature: 0 });
            const st = String(so && (so.response || (so.result && so.result.response)) || "");
            const su = (so && so.usage) || {};
            uin += Number(su.prompt_tokens) || 0; uout += Number(su.completion_tokens) || 0;
            const fixes = {};
            st.split(/\n+/).forEach((l) => { const m = l.trim().match(/^([A-Za-z']+)\s*=\s*([A-Za-z']+)$/); if (m && m[1].toLowerCase() !== m[2].toLowerCase() && uniq.includes(m[1]) && !usForms(m[1]).has(m[2].toLowerCase()) && lev(m[1].toLowerCase(), m[2].toLowerCase()) <= 3 && m[1][0].toLowerCase() === m[2][0].toLowerCase()) fixes[m[1]] = m[2]; });
            const keys = Object.keys(fixes);
            if (keys.length) {
              const fit = (from, to) => from === from.toUpperCase() && from.length > 1 ? to.toUpperCase() : from[0] === from[0].toUpperCase() ? to[0].toUpperCase() + to.slice(1) : to;
              send.forEach((x) => { x.t = x.t.replace(/[A-Za-z][A-Za-z']{3,}/g, (wd) => (fixes[wd] ? fit(wd, fixes[wd]) : wd)); lines[x.i] = x.t; });
            }
          }
        } catch (e) { console.log("mailRoutes ignored", String(e && e.message || e).slice(0, 160)); }
        const sys = "You are a proofreader for Australian English business emails. Correct only spelling mistakes, grammar mistakes, punctuation and capital letters. Add full stops and capitals where they are missing, and split run on sentences with punctuation. Never add, remove or move commas. A sentence that asks a question ends with a question mark. Never reword, never add, remove or reorder words, never change the tone, and keep names, numbers, job numbers, addresses and codes exactly as written. Each input line is numbered like '3: text'. Reply with every line again in the same order, in the same numbered format, one line each, and nothing else.";
        let out;
        try {
          out = await env.AI.run(MODEL, { messages: [{ role: "system", content: sys }, { role: "user", content: send.map((x) => `${x.i + 1}: ${x.t}`).join("\n") }], max_tokens: 2048, temperature: 0 });
        } catch (e) { return reply(env, 200, { ok: false, error: "The writing check could not run just now.", worker: WORKER_BUILD }); }
        const txt = String(out && (out.response || (out.result && out.result.response)) || "");
        const got = {};
        txt.split(/\n+/).forEach((l) => { const m = l.match(/^\s*(\d+)\s*[:.)]\s?(.*)$/); if (m) got[Number(m[1]) - 1] = m[2]; });
        const words = (s) => String(s).toLowerCase().replace(/[^a-z0-9'\s]/g, " ").split(/\s+/).filter(Boolean);
        let changed = 0;
        const cap = (x) => x.replace(/^(\s*)([a-z])/, (m, sp, ch) => sp + ch.toUpperCase());
        // A sentence that asks a question ends with a question mark, whatever the proofreader did.
        const QS = /^(are (you|we|they|there)|is (it|there|this|that|he|she|anyone)|was (it|there)|were (you|they)|do (you|we|they)|does (it|this|that|he|she|anyone)|did (you|we|they|he|she|it)|can (you|we|i|they|someone|anyone)|could (you|we|i|they|someone|anyone)|will (you|we|they|it|someone|anyone)|would (you|we|they|it|someone|anyone)|should (we|i|you|they)|may i|have (you|we|they)|has (anyone|he|she|it|someone)|how (do|does|did|can|could|would|long|much|many|about|is|are)|what (is|are|was|were|do|does|did|time|about|else)|when (is|are|was|will|can|do|does|did|would)|where (is|are|was|do|does|did|can)|why (is|are|was|do|does|did|can|would)|who (is|are|was|can|will|did|has|would))\b/i;
        const qfix = (line) => String(line).replace(/[^.!?]+(?:[.!?]+|$)/g, (sn) => {
          const t = sn.trim();
          if (!t || !QS.test(t)) return sn;
          const m = sn.match(/^(\s*)([^.!?]*?)(\.+)?(\s*)$/);
          if (!m || /[!?]/.test(sn)) return sn;
          if (m[3] && m[3].length > 1) return sn;
          return m[1] + m[2] + "?" + m[4];
        });
        const sent = new Set(send.map((x) => x.i));
        const fixed = lines.map((t, i) => {
          if (!sent.has(i)) return t;
          let r = t;
          const c = got[i];
          if (c != null && c.trim() && c !== t) {
            // The AI's line is only taken if it is the same writing: similar length, and most of the words still there.
            const a1 = words(t), b1 = words(c);
            const ok = !(b1.length < a1.length * 0.7 || b1.length > a1.length * 1.4) && !(a1.length && a1.filter((x) => b1.includes(x)).length / a1.length < 0.7);
            if (ok) r = keepAu(t, c);
          }
          r = qfix(cap(r));
          // A difference that is only commas is not a mistake, so the line is left as written.
          const nc = (x) => String(x).replace(/,/g, "").replace(/\s+/g, " ").trim();
          if (r !== t && nc(r) === nc(t)) r = t;
          if (r !== orig[i]) changed++;
          return r;
        });
        // Paragraphs: a long block of writing is broken into paragraphs between sentences. No words change. If the AI's answer is not the same text, the block is split every three sentences instead. Every long line is laid out at the same time.
        await Promise.all(fixed.map(async (ln, i) => {
          if (!body.spacing || !sent.has(i) || ln.length < 300) return;
          const sents = ln.match(/[^.!?]+[.!?]+(?:\s+|$)/g);
          if (!sents || sents.length < 3 || sents.join("").replace(/\s+/g, " ").trim() !== ln.replace(/\s+/g, " ").trim()) return;
          let parts = null;
          try {
            const po = await env.AI.run(MODEL, { messages: [{ role: "system", content: "You lay out business emails. Insert the marker ||| between sentences where a new paragraph should start, at natural changes of topic, roughly every two to four sentences. Do not change, add or remove any other character. Reply with the text only." }, { role: "user", content: ln }], max_tokens: 1024, temperature: 0 });
            const pt = String(po && (po.response || (po.result && po.result.response)) || "");
            const pu = (po && po.usage) || {};
            uin += Number(pu.prompt_tokens) || Math.ceil(ln.length / 4); uout += Number(pu.completion_tokens) || Math.ceil(pt.length / 4);
            const ps = pt.split("|||").map((x) => x.trim()).filter(Boolean);
            if (ps.length > 1 && ps.join(" ").replace(/\s+/g, " ") === ln.replace(/\s+/g, " ").trim()) parts = ps;
          } catch (e) { console.log("mailRoutes ignored", String(e && e.message || e).slice(0, 160)); }
          if (!parts) { parts = []; for (let k = 0; k < sents.length; k += 3) parts.push(sents.slice(k, k + 3).join("").trim()); }
          if (parts.length < 2) return;
          if (ln === orig[i]) changed++;
          fixed[i] = parts.join("\n");
        }));
        const u = (out && out.usage) || {};
        const tin = uin + (Number(u.prompt_tokens) || Math.ceil((sys.length + send.reduce((n, x) => n + x.t.length, 0)) / 4)), tout = uout + (Number(u.completion_tokens) || Math.ceil(txt.length / 4));
        const neurons = tin * 26668 / 1e6 + tout * 204805 / 1e6;
        mailAfter(env.DB.prepare("INSERT INTO ai_usage (day, calls, tin, tout, neurons) VALUES (?1, 1, ?2, ?3, ?4) ON CONFLICT(day) DO UPDATE SET calls = calls + 1, tin = tin + ?2, tout = tout + ?3, neurons = neurons + ?4").bind(new Date().toISOString().slice(0, 10), tin, tout, neurons).run());
        return reply(env, 200, { ok: true, lines: fixed, changed, worker: WORKER_BUILD });
      }
      if (act === "catadd") {
        const nm = String(body.name || "").replace(/\s+/g, " ").trim().slice(0, 40);
        if (!nm) return reply(env, 200, { ok: false, error: "Give the category a name.", worker: WORKER_BUILD });
        const col = /^preset\d{1,2}$/.test(String(body.color || "")) ? String(body.color) : "preset7";
        return done(await mailDo(env, addr, "/outlook/masterCategories", "POST", { displayName: nm, color: col }));
      }
      if (act === "catcolor") {
        const cid = mailId(body.catid);
        const col = /^preset\d{1,2}$/.test(String(body.color || "")) ? String(body.color) : "";
        if (!cid || !col) return reply(env, 200, { ok: false, error: "Choose a colour.", worker: WORKER_BUILD });
        return done(await mailDo(env, addr, `/outlook/masterCategories/${encodeURIComponent(cid)}`, "PATCH", { color: col }));
      }
      if (act === "catdel") {
        const cid = mailId(body.catid);
        if (!cid) return reply(env, 200, { ok: false, error: "Choose a category.", worker: WORKER_BUILD });
        return done(await mailDo(env, addr, `/outlook/masterCategories/${encodeURIComponent(cid)}`, "DELETE"));
      }
      // What is changed at Microsoft below is changed in the copy too, before the answer goes back.
      // Moves one email and answers with the new id it was given.
      const moveOne = async (dest) => {
        const mv = await mailDo(env, addr, `/messages/${encodeURIComponent(msg)}/move`, "POST", { destinationId: dest });
        if (!mv.ok) return done(mv);
        const newId = String((mv.json && mv.json.id) || "");
        await mailLocalMove(env, addr, [[msg, newId]], dest);
        return reply(env, 200, { ok: true, newId, worker: WORKER_BUILD });
      };
      // Changes one email and keeps the copy's column in step.
      const patchOne = async (patch, column, value) => {
        const r = await mailDo(env, addr, `/messages/${encodeURIComponent(msg)}`, "PATCH", patch);
        if (r.ok) await mailLocalSet(env, addr, [msg], column, value);
        return done(r);
      };
      if (act === "read" && msg) return patchOne({ isRead: !!body.read }, "is_read", body.read ? 1 : 0);
      if (act === "pullphotos" && msg) { const release = await mailLocalLock(env, "photos"); if (!release) return reply(env, 200, { ok: false, error: "Photos are being moved now. Try again in a minute.", worker: WORKER_BUILD }); try { const pr = await picCleanOne(env, addr, msg); if (pr.ok) await mailLocalRefresh(env, addr, msg); return reply(env, 200, { ...pr, worker: WORKER_BUILD }); } finally { await release(); } }
      if (act === "archive" && msg) { await mailDo(env, addr, `/messages/${encodeURIComponent(msg)}`, "PATCH", { isRead: true }); return moveOne("archive"); }
      if (act === "movefolder" && msg) {
        const dest = mailFolderId(body.folder);
        if (!dest) return reply(env, 200, { ok: false, error: "Choose a folder to move it to.", worker: WORKER_BUILD });
        return moveOne(dest);
      }
      if (act === "moveto" && msg) {
        const tb = MAILBOXES.find((x) => x.id === String(body.target || "") && ((!x.only && !x.who) || mailAllowed(x, user)));
        if (!tb || tb.id === box.id) return reply(env, 200, { ok: false, error: "Choose another mailbox to move it to.", worker: WORKER_BUILD });
        const src = await graphFetch(env, `/users/${encodeURIComponent(addr)}/messages/${encodeURIComponent(msg)}/$value`);
        if (!src.ok) return reply(env, 200, { ok: false, error: "The email could not be read to move it. Microsoft answered " + src.status + ".", worker: WORKER_BUILD });
        const bytes = new Uint8Array(await src.arrayBuffer());
        let bin = "";
        for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
        const put = await graphFetch(env, `/users/${encodeURIComponent(mailAddress(env, tb))}/mailFolders/inbox/messages`, { method: "POST", headers: { "Content-Type": "text/plain" }, body: btoa(bin) });
        if (!put.ok) return reply(env, 200, { ok: false, error: "The copy into " + tb.label + " failed. Microsoft answered " + put.status + ". Nothing was changed.", worker: WORKER_BUILD });
        let created = null; try { created = await put.json(); } catch (e) { created = null; }
        if (created && created.id && created.isDraft) {
          await mailDo(env, mailAddress(env, tb), `/messages/${encodeURIComponent(created.id)}`, "PATCH", { isRead: !!body.read });
          // Clear the unsent flag so the copy is a normal received email that can be replied to.
          const fl = await mailDo(env, mailAddress(env, tb), `/messages/${encodeURIComponent(created.id)}`, "PATCH", { singleValueExtendedProperties: [{ id: "Integer 0x0E07", value: body.read ? "1" : "0" }] });
          if (!fl.ok) console.log("moved copy flag clear failed", fl.status);
        }
        const gone = await mailDo(env, addr, `/messages/${encodeURIComponent(msg)}/move`, "POST", { destinationId: "archive" });
        if (gone.ok) await mailLocalMove(env, addr, [[msg, String((gone.json && gone.json.id) || "")]], "archive");
        if (created && created.id) await mailLocalRefresh(env, mailAddress(env, tb), created.id);
        // newId is the original now in Archive and copyId is the copy in the other mailbox, so the move can be undone.
        return reply(env, 200, { ok: true, label: tb.label, archived: gone.ok, newId: String((gone.ok && gone.json && gone.json.id) || ""), copyId: String((created && created.id) || ""), worker: WORKER_BUILD });
      }
      if (act === "contactsave" || act === "contactdelete") {
        let cAddr = box.only ? mailAddress(env, MAILBOXES.find((x) => !x.only && mailAllowed(x, user)) || box) : addr, cid = "";
        const ref = String(body.cid || "");
        if (ref) {
          const i = ref.indexOf(":"), ob = MAILBOXES.find((x) => x.id === ref.slice(0, i) && ((!x.only && !x.who) || mailAllowed(x, user)));
          if (i < 1 || !ob) return reply(env, 200, { ok: false, error: "That contact could not be found.", worker: WORKER_BUILD });
          cAddr = mailAddress(env, ob); cid = ref.slice(i + 1);
        }
        if (act === "contactdelete") {
          if (!cid) return reply(env, 200, { ok: false, error: "Choose a contact to delete.", worker: WORKER_BUILD });
          const dl = await mailDo(env, cAddr, `/contacts/${encodeURIComponent(cid)}`, "DELETE");
          if (dl.ok || dl.status === 404) { try { const rb = MAILBOXES.find((x) => mailAddress(env, x) === cAddr); if (rb) await rcptRefresh(env, [rb], "contacts"); } catch (e) { console.log("mailRoutes ignored", String(e && e.message || e).slice(0, 160)); } }
          return dl.ok || dl.status === 404 ? reply(env, 200, { ok: true, worker: WORKER_BUILD }) : done(dl);
        }
        const nm = String(body.name || "").replace(/\s+/g, " ").trim().slice(0, 80), em = String(body.email || "").trim().slice(0, 120);
        if (!nm && !em) return reply(env, 200, { ok: false, error: "Give the contact a name or an email address.", worker: WORKER_BUILD });
        if (em && !/^[^\s@'"<>]+@[^\s@'"<>]+$/.test(em)) return reply(env, 200, { ok: false, error: "That email address does not look right.", worker: WORKER_BUILD });
        const ph = String(body.phone || "").trim().slice(0, 30);
        const data = { displayName: nm || em, companyName: String(body.company || "").trim().slice(0, 60), emailAddresses: em ? [{ address: em, name: nm || em }] : [], mobilePhone: ph, businessAddress: { street: String(body.address || "").trim().slice(0, 160) } };
        const sv = await mailDo(env, cAddr, cid ? `/contacts/${encodeURIComponent(cid)}` : "/contacts", cid ? "PATCH" : "POST", data);
        if (!sv.ok) return reply(env, 200, { ok: false, error: mailWhy(sv, true), worker: WORKER_BUILD });
        try { const rb = MAILBOXES.find((x) => mailAddress(env, x) === cAddr); if (rb) await rcptRefresh(env, [rb], "contacts"); } catch (e) { console.log("mailRoutes ignored", String(e && e.message || e).slice(0, 160)); }
        return reply(env, 200, { ok: true, contact: { id: (cid ? ref.slice(0, ref.indexOf(":")) : (box.only ? (MAILBOXES.find((x) => !x.only && mailAllowed(x, user)) || box).id : box.id)) + ":" + String((sv.json && sv.json.id) || cid), name: data.displayName, company: data.companyName, emails: em ? [em] : [], phone: ph, address: String(body.address || "").trim().slice(0, 160) }, worker: WORKER_BUILD });
      }
      if (act === "contactphoto") {
        const ref = String(body.cid || ""), i = ref.indexOf(":"), ob = MAILBOXES.find((x) => x.id === ref.slice(0, i) && ((!x.only && !x.who) || mailAllowed(x, user)));
        if (i < 1 || !ob) return reply(env, 200, { ok: false, error: "That contact could not be found.", worker: WORKER_BUILD });
        const b64 = String(body.data || "").replace(/^data:[^,]*,/, "");
        if (!b64 || b64.length > 700000) return reply(env, 200, { ok: false, error: "That photo is too big.", worker: WORKER_BUILD });
        const bin = atob(b64), bytes = new Uint8Array(bin.length);
        for (let k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);
        const up = await graphFetch(env, `/users/${encodeURIComponent(mailAddress(env, ob))}/contacts/${encodeURIComponent(ref.slice(i + 1))}/photo/$value`, { method: "PUT", headers: { "Content-Type": "image/jpeg" }, body: bytes });
        // The same sender can sit as a contact in more than one mailbox, and the sender picture is read from the first one that has it. So the new photo is written to every copy.
        if (up.ok) {
          try {
            const mine0 = await graphFetch(env, `/users/${encodeURIComponent(mailAddress(env, ob))}/contacts/${encodeURIComponent(ref.slice(i + 1))}?$select=emailAddresses`);
            const ems = mine0.ok ? (((await mine0.json()).emailAddresses) || []).map((x) => String(x.address || "").toLowerCase()).filter((x) => /^[^\s@'"<>]+@[^\s@'"<>]+$/.test(x)) : [];
            for (const o2 of MAILBOXES.filter((x) => x.id !== ob.id && mailAllowed(x, user))) {
              for (const em of ems) {
                const o2a = encodeURIComponent(mailAddress(env, o2));
                const f2 = await graphFetch(env, `/users/${o2a}/contacts?$filter=${encodeURIComponent(`emailAddresses/any(a:a/address eq '${em}')`)}&$select=id&$top=5`);
                const ids = f2.ok ? (((await f2.json()).value) || []).map((x) => x.id) : [];
                for (const id2 of ids) await graphFetch(env, `/users/${o2a}/contacts/${encodeURIComponent(id2)}/photo/$value`, { method: "PUT", headers: { "Content-Type": "image/jpeg" }, body: bytes });
              }
            }
          } catch (e) { console.log("photo copies", String(e && e.message || e).slice(0, 120)); }
        }
        return up.ok ? reply(env, 200, { ok: true, worker: WORKER_BUILD }) : reply(env, 200, { ok: false, error: "Microsoft did not take the photo. It answered " + up.status + ".", worker: WORKER_BUILD });
      }
      if (act === "avatarsave") {
        const isT = hasAccess(user, "Access1") && (/^tayler/i.test(String(user.email || "")) || /^tayler\b/i.test(String(user.name || "")));
        if (!isT) return reply(env, 200, { ok: false, error: "Only Tayler can add logos.", worker: WORKER_BUILD });
        const nm = String(body.name || "").replace(/\.png$/i, "").replace(/[^A-Za-z0-9 &._-]/g, " ").replace(/\s+/g, " ").trim().slice(0, 40);
        if (!nm) return reply(env, 200, { ok: false, error: "That file name does not look right.", worker: WORKER_BUILD });
        const b64 = String(body.data || "").replace(/^data:[^,]*,/, "");
        if (!b64 || b64.length > 400000) return reply(env, 200, { ok: false, error: "That logo is too big.", worker: WORKER_BUILD });
        const bin = atob(b64), bytes = new Uint8Array(bin.length);
        for (let k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);
        try { await uploadToSharePoint(env, ["Branding & Marketing", "Client Logos Avatars"], nm + ".png", bytes, "image/png", true); }
        catch (e) { return reply(env, 200, { ok: false, error: "The Client Logos Avatars folder did not take it.", worker: WORKER_BUILD }); }
        avatarCache = { at: 0, items: null };
        return reply(env, 200, { ok: true, worker: WORKER_BUILD });
      }
      if (act === "avataropts") {
        const isT = hasAccess(user, "Access1") && (/^tayler/i.test(String(user.email || "")) || /^tayler\b/i.test(String(user.name || "")));
        if (!isT) return reply(env, 200, { ok: false, error: "Only Tayler can pick logos.", worker: WORKER_BUILD });
        if (avatarCache.items && Date.now() - avatarCache.at < 600000) return reply(env, 200, { ok: true, items: avatarCache.items, worker: WORKER_BUILD });
        const base = ["Branding & Marketing", "Client Logos Avatars"];
        const lr = await graphFetch(env, `/sites/${siteId(env)}/drive/root:/${pathOf(base)}:/children?$top=999&$select=id,name,file`);
        if (!lr.ok) return reply(env, 200, { ok: false, error: "The Client Logos Avatars folder could not be read.", worker: WORKER_BUILD });
        const files = ((await lr.json()).value || []).filter((it) => it.file && /\.png$/i.test(it.name || "")).sort((a, b) => String(a.name).localeCompare(String(b.name), "en", { sensitivity: "base" }));
        const items = [];
        for (let i = 0; i < files.length; i += 8) {
          const got = await Promise.all(files.slice(i, i + 8).map(async (it) => {
            try { const r = await graphFetch(env, `/sites/${siteId(env)}/drive/items/${encodeURIComponent(it.id)}/content`); if (!r.ok) return null; const buf = await r.arrayBuffer(); if (buf.byteLength > 200000) return null; return { name: String(it.name).replace(/\.png$/i, ""), data: `data:image/png;base64,${toB64(buf)}` }; } catch (e) { return null; }
          }));
          for (const g of got) if (g) items.push(g);
        }
        avatarCache = { at: Date.now(), items };
        return reply(env, 200, { ok: true, items, worker: WORKER_BUILD });
      }
      if (act === "imgproxy" || act === "logosave") {
        // Logo picking is Tayler's tool. imgproxy lets the page read a signature picture that sits on someone else's server; logosave files the chosen picture in the Client Logos folder.
        const isTayler = hasAccess(user, "Access1") && (/^tayler/i.test(String(user.email || "")) || /^tayler\b/i.test(String(user.name || "")));
        if (!isTayler) return reply(env, 200, { ok: false, error: "Only Tayler can add logos.", worker: WORKER_BUILD });
        if (act === "imgproxy") {
          let u = null;
          try { u = new URL(String(body.url || "")); } catch (e) { u = null; }
          if (!u || u.protocol !== "https:" || /^(localhost|\d+\.\d+\.\d+\.\d+|\[.*\])$/i.test(u.hostname) || !u.hostname.includes(".")) return reply(env, 200, { ok: false, error: "That picture cannot be fetched.", worker: WORKER_BUILD });
          try {
            const r = await fetch(u.toString(), { redirect: "follow", headers: { "User-Agent": "Mozilla/5.0" } });
            const ct = String(r.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
            if (!r.ok || !/^image\/(png|jpe?g|gif|webp|svg\+xml)$/.test(ct)) return reply(env, 200, { ok: false, error: "That is not a picture.", worker: WORKER_BUILD });
            const buf = await r.arrayBuffer();
            if (buf.byteLength > 1500000) return reply(env, 200, { ok: false, error: "That picture is too big.", worker: WORKER_BUILD });
            return reply(env, 200, { ok: true, data: `data:${ct};base64,${toB64(buf)}`, worker: WORKER_BUILD });
          } catch (e) { return reply(env, 200, { ok: false, error: "That picture could not be fetched.", worker: WORKER_BUILD }); }
        }
        const em = String(body.email || "").trim().toLowerCase();
        const dom = em.split("@")[1] || "";
        if (!dom || !/^[a-z0-9.-]+$/.test(dom)) return reply(env, 200, { ok: false, error: "That email address does not look right.", worker: WORKER_BUILD });
        const freeMail = /^(gmail|googlemail|outlook|hotmail|live|msn|yahoo|ymail|icloud|me|bigpond|optusnet|tpg|iinet|internode|aapt|westnet|dodo|telstra)\./.test(dom);
        const dp = dom.split(".");
        // A free email service (gmail, live and the like) is shared by everyone, so its logo is filed against the exact address. Any other sender is filed against the web address.
        const base = freeMail ? em : dp.length > 2 && /^(com|net|org|co|gov|edu|asn|id)$/.test(dp[dp.length - 2]) ? dp.slice(-3).join(".") : dp.slice(-2).join(".");
        const b64 = String(body.data || "").replace(/^data:[^,]*,/, "");
        if (!b64 || b64.length > 700000) return reply(env, 200, { ok: false, error: "That logo is too big.", worker: WORKER_BUILD });
        const bin = atob(b64), bytes = new Uint8Array(bin.length);
        for (let k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);
        let saved = null, why = "";
        for (const segs of LOGO_HOMES) { try { saved = await uploadToSharePoint(env, segs, base + ".png", bytes, "image/png", true); break; } catch (e) { why = String(e && e.message || e); } }
        if (!saved) return reply(env, 200, { ok: false, error: "The Client Logos folder did not take it (" + why.slice(0, 60) + ").", worker: WORKER_BUILD });
        logoIndex = { at: 0, map: null };
        return reply(env, 200, { ok: true, name: base + ".png", worker: WORKER_BUILD });
      }
      if (act === "approvals" || act === "approvalact" || act === "approvalscan") {
        const isTayler = hasAccess(user, "Access1") && (/^tayler/i.test(String(user.email || "")) || /^tayler\b/i.test(String(user.name || "")));
        if (!isTayler) return reply(env, 200, { ok: false, error: "Only Tayler can approve contacts.", worker: WORKER_BUILD });
        await approvalsTable(env);
        if (act === "approvalscan") {
          const sc = await approvalScan(env, mine.filter((x) => !x.only));
          return reply(env, 200, { ok: true, added: sc.added, info: sc.info, worker: WORKER_BUILD });
        }
        if (act === "approvals") {
          const rs = await env.DB.prepare("SELECT email, name, box, logo, cnt, msg FROM contact_approvals WHERE status = 'pending' ORDER BY created_at").all();
          return reply(env, 200, { ok: true, items: (rs.results || []).map((r) => ({ email: r.email, name: r.name || "", box: r.box, logo: !!r.logo, count: r.cnt || 0, msg: r.msg || "" })), worker: WORKER_BUILD });
        }
        const em = String(body.email || "").toLowerCase().trim();
        const row = await env.DB.prepare("SELECT * FROM contact_approvals WHERE email = ?").bind(em).first();
        if (!row) return reply(env, 200, { ok: false, error: "That sender is not waiting.", worker: WORKER_BUILD });
        if (body.op === "skip") {
          await env.DB.prepare("UPDATE contact_approvals SET status = 'skipped', next_at = ? WHERE email = ?").bind((row.cnt || 0) + 10, em).run();
          return reply(env, 200, { ok: true, worker: WORKER_BUILD });
        }
        const ob = MAILBOXES.find((x) => x.id === row.box) || MAILBOXES[0];
        const owner = encodeURIComponent(mailAddress(env, ob));
        let c = null;
        const ex = await graphFetch(env, `/users/${owner}/contacts?$filter=${encodeURIComponent(`emailAddresses/any(a:a/address eq '${em}')`)}&$select=id,displayName,companyName,mobilePhone,businessPhones&$top=1`);
        if (ex.ok) c = (((await ex.json()).value) || [])[0] || null;
        if (!c) {
          const cr = await graphFetch(env, `/users/${owner}/contacts`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ displayName: row.name || em, emailAddresses: [{ address: em, name: row.name || em }] }) });
          if (!cr.ok) return reply(env, 200, { ok: false, error: "The contact could not be created.", worker: WORKER_BUILD });
          c = await cr.json();
        }
        let pic = false;
        try {
          const lg = await logoLookup(env, em);
          if (lg) { const pr = await graphFetch(env, `/users/${owner}/contacts/${encodeURIComponent(c.id)}/photo/$value`, { method: "PUT", headers: { "Content-Type": lg.headers.get("Content-Type") || "image/png" }, body: new Uint8Array(await lg.arrayBuffer()) }); pic = pr.ok; }
        } catch (e) { console.log("mailRoutes ignored", String(e && e.message || e).slice(0, 160)); }
        await env.DB.prepare("UPDATE contact_approvals SET status = 'approved' WHERE email = ?").bind(em).run();
        return reply(env, 200, { ok: true, logo: pic, contact: { id: ob.id + ":" + c.id, name: String(c.displayName || row.name || "").slice(0, 80), company: String(c.companyName || "").slice(0, 60), emails: [em], phone: String(c.mobilePhone || (c.businessPhones || [])[0] || "").slice(0, 30), address: "" }, worker: WORKER_BUILD });
      }
      if (act === "newfolder") {
        const name = String(body.name || "").replace(/\s+/g, " ").trim().slice(0, 100);
        if (!name) return reply(env, 200, { ok: false, error: "Give the folder a name.", worker: WORKER_BUILD });
        const parent = body.parent ? mailFolderId(body.parent) : "";
        const nf = await mailDo(env, addr, parent ? `/mailFolders/${encodeURIComponent(parent)}/childFolders` : "/mailFolders", "POST", { displayName: name });
        if (!nf.ok) return reply(env, 200, { ok: false, error: nf.status === 409 ? "A folder with that name is already there." : mailWhy(nf, true), worker: WORKER_BUILD });
        await mailLocalFolders(env, addr);
        return reply(env, 200, { ok: true, folder: { id: String((nf.json && nf.json.id) || ""), name: String((nf.json && nf.json.displayName) || name) }, worker: WORKER_BUILD });
      }
      if (act === "renamefolder" || act === "deletefolder") {
        // Outlook's own folders cannot be renamed or deleted. Deleting moves the folder, and what is in it, to Deleted Items.
        const fid = String(body.folder || "");
        if (!fid || /^(inbox|drafts|sentitems|deleteditems|archive|junkemail|outbox|msgfolderroot)$/i.test(fid)) return reply(env, 200, { ok: false, error: "That folder cannot be changed.", worker: WORKER_BUILD });
        if (act === "renamefolder") {
          const nm = String(body.name || "").replace(/\s+/g, " ").trim().slice(0, 100);
          if (!nm) return reply(env, 200, { ok: false, error: "Give the folder a name.", worker: WORKER_BUILD });
          const rn = await mailDo(env, addr, `/mailFolders/${encodeURIComponent(fid)}`, "PATCH", { displayName: nm });
          if (!rn.ok) return reply(env, 200, { ok: false, error: rn.status === 409 ? "A folder with that name is already there." : mailWhy(rn, true), worker: WORKER_BUILD });
          await mailLocalFolders(env, addr);
          return reply(env, 200, { ok: true, worker: WORKER_BUILD });
        }
        const mv = await mailDo(env, addr, `/mailFolders/${encodeURIComponent(fid)}/move`, "POST", { destinationId: "deleteditems" });
        if (!mv.ok) return reply(env, 200, { ok: false, error: mailWhy(mv, true), worker: WORKER_BUILD });
        await mailLocalFolders(env, addr);
        return reply(env, 200, { ok: true, worker: WORKER_BUILD });
      }
      if (act === "bulkmove") {
        // Many emails moved in one go, 4 to a request, which is as many as Microsoft works on at once for one mailbox. One it is too busy for is asked again. Moves into Archive are marked read first.
        const ids = (Array.isArray(body.ids) ? body.ids : []).map((x) => String(x || "")).filter(Boolean).slice(0, 500);
        const dest = mailFolderId(body.dest);
        if (!ids.length) return reply(env, 200, { ok: false, error: "Nothing was selected.", worker: WORKER_BUILD });
        const toArchive = String(dest).toLowerCase() === "archive";
        const run = async (chunk, mk) => {
          try {
            return (await mailBatch(env, chunk.map(mk))).map((r) => ({ status: r.status, id: r.body && r.body.id ? String(r.body.id) : "" }));
          } catch (e) { return chunk.map(() => ({ status: 500 })); }
        };
        let moved = 0, failed = 0;
        const newIds = {};
        for (let i = 0; i < ids.length; i += 4) {
          const chunk = ids.slice(i, i + 4);
          if (toArchive) await run(chunk, (id) => ({ method: "PATCH", url: `/users/${encodeURIComponent(addr)}/messages/${encodeURIComponent(id)}`, headers: { "Content-Type": "application/json" }, body: { isRead: true } }));
          const res = await run(chunk, (id) => ({ method: "POST", url: `/users/${encodeURIComponent(addr)}/messages/${encodeURIComponent(id)}/move`, headers: { "Content-Type": "application/json" }, body: { destinationId: dest } }));
          res.forEach((r, k) => { if (r.status >= 200 && r.status < 300) { moved++; if (r.id) newIds[chunk[k]] = r.id; } else failed++; });
        }
        await mailLocalMove(env, addr, Object.entries(newIds), dest);
        return reply(env, 200, { ok: true, moved, failed, newIds, worker: WORKER_BUILD });
      }
      if (act === "foldermove") {
        // A folder of your own (and what is in it) moves into another folder, into Archive, or back to the top level. Outlook's own folders stay where they are.
        const fid = String(body.folder || "");
        const dest = String(body.dest || "");
        if (!fid || !dest || /^(inbox|drafts|sentitems|deleteditems|archive|junkemail|outbox|msgfolderroot)$/i.test(fid)) return reply(env, 200, { ok: false, error: "That folder cannot be moved.", worker: WORKER_BUILD });
        if (fid === dest) return reply(env, 200, { ok: false, error: "A folder cannot go into itself.", worker: WORKER_BUILD });
        const mv = await mailDo(env, addr, `/mailFolders/${encodeURIComponent(fid)}/move`, "POST", { destinationId: mailFolderId(dest) });
        if (!mv.ok) return reply(env, 200, { ok: false, error: mv.status === 409 ? "A folder with that name is already there." : mailWhy(mv, true), worker: WORKER_BUILD });
        await mailLocalFolders(env, addr);
        return reply(env, 200, { ok: true, newId: String((mv.json && mv.json.id) || ""), worker: WORKER_BUILD });
      }
      if (act === "addnote" || act === "editnote" || act === "acknote") {
        const imid = String(body.imid || "").slice(0, 300);
        if (!imid) return reply(env, 200, { ok: false, error: "That email cannot take a note.", worker: WORKER_BUILD });
        await mailNotesTable(env);
        const me = String(user.email || "").toLowerCase();
        const by = String(user.name || user.email || "").trim().slice(0, 80);
        const text = String(body.note || "").replace(/\r/g, "").trim().slice(0, 1000);
        if (act === "addnote") {
          if (!text) return reply(env, 200, { ok: false, error: "The note is empty.", worker: WORKER_BUILD });
          await env.DB.prepare("INSERT INTO mail_notes (id, box, imid, text, by_name, by_email, at) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(crypto.randomUUID(), box.id, imid, text, by, me, new Date().toISOString()).run();
        } else if (act === "editnote") {
          const row = await env.DB.prepare("SELECT by_email, at FROM mail_notes WHERE id = ? AND box = ? AND imid = ?").bind(String(body.noteId || ""), box.id, imid).first();
          if (!row) return reply(env, 200, { ok: false, error: "That note is no longer there.", worker: WORKER_BUILD });
          if (String(row.by_email || "").toLowerCase() !== me) return reply(env, 200, { ok: false, error: "Only the person who wrote a note can change it.", worker: WORKER_BUILD });
          if (Date.now() - Date.parse(String(row.at || "")) > 5 * 60 * 1000) return reply(env, 200, { ok: false, error: "A note can only be changed in the first 5 minutes. Add a new note instead.", worker: WORKER_BUILD });
          if (!text) return reply(env, 200, { ok: false, error: "The note is empty.", worker: WORKER_BUILD });
          await env.DB.prepare("UPDATE mail_notes SET text = ?, edited_at = ? WHERE id = ?").bind(text, new Date().toISOString(), String(body.noteId)).run();
        } else {
          await env.DB.prepare("INSERT OR IGNORE INTO mail_note_acks (note_id, email, at) SELECT id, ?, ? FROM mail_notes WHERE box = ? AND imid = ?").bind(me, new Date().toISOString(), box.id, imid).run();
        }
        const cats = Array.isArray(body.categories) ? body.categories : [];
        const nt = await mailNotesFor(env, box.id, imid, user, cats);
        return reply(env, 200, { ok: true, notes: nt.notes, noteFlash: nt.flash, worker: WORKER_BUILD });
      }
      if (act === "urgentoff") {
        const imid = String(body.imid || "").slice(0, 300);
        if (!imid) return reply(env, 200, { ok: false, error: "That email cannot be changed.", worker: WORKER_BUILD });
        await mailExtraTable(env);
        await env.DB.prepare("INSERT OR IGNORE INTO mail_extra (box, imid) VALUES (?, ?)").bind(box.id, imid).run();
        await env.DB.prepare("UPDATE mail_extra SET urgent_off = ? WHERE box = ? AND imid = ?").bind(body.off === false ? 0 : 1, box.id, imid).run();
        return reply(env, 200, { ok: true, worker: WORKER_BUILD });
      }
      if (act === "markall") {
        // Every email in the folder that is not already as asked is changed, each one once, 4 to a request like a bulk move. One Microsoft is too busy for is asked again.
        const fid = mailFolderId(body.folder), want = !!body.read;
        let next = `/mailFolders/${encodeURIComponent(fid)}/messages?$top=100&$select=id&$filter=${encodeURIComponent("isRead eq " + (want ? "false" : "true"))}`;
        const ids = [];
        for (let pg = 0; pg < 5 && next; pg++) {
          const lr = await mailGraph(env, addr, next);
          if (!lr.ok) return reply(env, 200, { ok: false, error: mailWhy(lr), worker: WORKER_BUILD });
          ((lr.json && lr.json.value) || []).forEach((m) => { if (m.id) ids.push(m.id); });
          next = lr.json && lr.json["@odata.nextLink"] ? lr.json["@odata.nextLink"] : "";
        }
        let changed = 0, failed = 0;
        const marked = [];
        for (let i = 0; i < ids.length; i += 4) {
          const chunk = ids.slice(i, i + 4);
          let res = [];
          try {
            res = await mailBatch(env, chunk.map((id) => ({ method: "PATCH", url: `/users/${encodeURIComponent(addr)}/messages/${encodeURIComponent(id)}`, headers: { "Content-Type": "application/json" }, body: { isRead: want } })));
          } catch (e) { console.log("mark all batch failed", String(e && e.message || e).slice(0, 80)); }
          chunk.forEach((id, k) => { if (res[k] && res[k].status >= 200 && res[k].status < 300) { changed++; marked.push(id); } else failed++; });
        }
        await mailLocalSet(env, addr, marked, "is_read", want ? 1 : 0);
        return reply(env, 200, { ok: failed === 0, changed, failed, error: failed ? `${failed} of ${ids.length} emails could not be changed.` : "", worker: WORKER_BUILD });
      }
      if (act === "restore" && msg) return moveOne("inbox");
      if (act === "flag" && msg) return patchOne({ flag: body.status === "complete" ? { flagStatus: "complete", completedDateTime: { dateTime: new Date().toISOString().slice(0, 19), timeZone: "UTC" } } : { flagStatus: body.status === "flagged" ? "flagged" : "notFlagged" } }, "flag", body.status === "complete" || body.status === "flagged" ? body.status : "");
      if (act === "categories" && msg) { const categories = (Array.isArray(body.categories) ? body.categories : []).map((c) => String(c).slice(0, 40)).slice(0, 12); return patchOne({ categories }, "categories", mailLocalCategories(categories)); }
      if (act === "delete" && msg) return moveOne("deleteditems");
      // An email that has gone brings Sent Items, Drafts and the answered mark up to date after the answer is back.
      const sent = (r) => { if (r.ok) mailAfter(mailLocalSent(env, addr, msg)); return done(r); };
      if (act === "reply" && msg) return sent(await mailDraftSend(env, addr, msg, "createReply", body.comment, null, body));
      if (act === "replyall" && msg) return sent(await mailDraftSend(env, addr, msg, "createReplyAll", body.comment, null, body));
      if (act === "forward" && msg) {
        const to = mailRecipients(body.to);
        if (!to.length) return reply(env, 200, { ok: false, error: "Add at least one valid email address to forward to.", worker: WORKER_BUILD });
        return sent(await mailDraftSend(env, addr, msg, "createForward", body.comment, to, body));
      }
      const draftBody = () => ({ subject: String(body.subject || "").slice(0, 250), body: { contentType: "HTML", content: mailBodyHtml(body, body.text) }, toRecipients: mailRecipients(body.to), ccRecipients: mailRecipients(body.cc), bccRecipients: mailRecipients(body.bcc), importance: body.importance === "high" ? "high" : "normal" });
      if (act === "send") {
        const to = mailRecipients(body && body.to);
        if (!to.length && !mailRecipients(body && body.bcc).length) return reply(env, 200, { ok: false, error: "Add at least one valid email address to send to.", worker: WORKER_BUILD });
        const msgObj = draftBody();
        const atts = mailAtts(body.attachments), at = mailWhenOk(body.sendAt), holdNew = !!body.hold && !!at;
        // Without a send time, attachments travel inside the one sendMail call (draft, attach and send as three calls only when they are too big for it).
        if (!at && atts.reduce((n, a) => n + String(a.contentBytes || "").length, 0) < 2500000) return sent(await mailDo(env, addr, "/sendMail", "POST", { message: atts.length ? { ...msgObj, attachments: atts } : msgObj, saveToSentItems: true }));
        const made = await mailDo(env, addr, "/messages", "POST", at && !holdNew ? { ...msgObj, singleValueExtendedProperties: [{ id: "SystemTime 0x3FEF", value: at }] } : msgObj);
        if (!made.ok || !made.json || !made.json.id) return done(made);
        for (const a of atts) { const ar = await mailAttachDraft(env, addr, made.json.id, a); if (!ar.ok) return done(ar); }
        if (holdNew) { await mailHoldAdd(env, addr, made.json.id, at, user.email); return reply(env, 200, { ok: true, held: at, worker: WORKER_BUILD }); }
        return sent(await mailDo(env, addr, `/messages/${encodeURIComponent(made.json.id)}/send`, "POST"));
      }
      if (act === "savedraft") {
        let id = mailId(body.draftId);
        if (id) {
          const u = await mailDo(env, addr, `/messages/${encodeURIComponent(id)}`, "PATCH", draftBody());
          if (u.ok) {
            const have = await mailGraph(env, addr, `/messages/${encodeURIComponent(id)}/attachments?$select=name`);
            const names = new Set(((have.ok && have.json && have.json.value) || []).map((x) => String(x.name || "")));
            for (const a of mailAtts(body.attachments)) if (!names.has(a.name)) await mailAttachDraft(env, addr, id, a);
            await mailLocalRefresh(env, addr, id);
          }
          return u.ok ? reply(env, 200, { ok: true, draftId: id, worker: WORKER_BUILD }) : done(u); }
        let made;
        if (String(body.kind) === "forward" && msg) made = await mailDraftSend(env, addr, msg, "createForward", body.comment, mailRecipients(body.to), { ...body, noSend: true });
        else if ((String(body.kind) === "reply" || String(body.kind) === "replyall") && msg) made = await mailDraftSend(env, addr, msg, String(body.kind) === "reply" ? "createReply" : "createReplyAll", body.comment, mailRecipients(body.to), { ...body, noSend: true });
        else {
          made = await mailDo(env, addr, "/messages", "POST", draftBody());
          if (made.ok && made.json && made.json.id) for (const a of mailAtts(body.attachments)) await mailAttachDraft(env, addr, made.json.id, a);
        }
        if (!(made.ok && made.json && made.json.id)) return done(made);
        await mailLocalRefresh(env, addr, made.json.id);
        return reply(env, 200, { ok: true, draftId: made.json.id, worker: WORKER_BUILD });
      }
      if (act === "report" && msg) {
        const cat = body.kind === "phishing" ? "phishing" : "notJunk";
        const r = await mailGraphPost(env, "/security/threatSubmission/emailThreats", { "@odata.type": "#microsoft.graph.security.emailContentThreatSubmission", category: cat, recipientEmailAddress: addr, messageUrl: `${GRAPH}/users/${encodeURIComponent(addr)}/messages/${encodeURIComponent(msg)}` });
        if (r.ok) return reply(env, 200, { ok: true, worker: WORKER_BUILD });
        const denied = r.status === 401 || r.status === 403;
        return reply(env, 200, { ok: false, denied, error: denied ? "Microsoft refused the report. ThreatSubmission.ReadWrite.All needs adding to Reservoir Directories." : "Microsoft report failed (" + r.status + ")", worker: WORKER_BUILD });
      }
      if ((act === "discarddraft" || act === "purge") && msg) {
        const r = await mailDo(env, addr, `/messages/${encodeURIComponent(msg)}/permanentDelete`, "POST");
        if (r.ok) await mailLocalRemove(env, addr, [msg]);
        return done(r);
      }
    }
  } catch (e) { return reply(env, 200, { ok: false, error: String(e && e.message || e).slice(0, 160), worker: WORKER_BUILD }); }
  return reply(env, 404, { error: "not found" });
}
// Looks for mail that arrived since the last look and tells everyone who has access. The first look only marks the time, so nothing floods in.
// ---- Suggested addresses are kept in the database, so typing a name never waits on Microsoft. Contacts and sent mail recipients are copied in every few minutes, and again straight after a contact is saved or deleted.
async function rcptRefresh(env, boxes, what) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS rcpt_index (box TEXT, cid TEXT, name TEXT, company TEXT, emails TEXT, src TEXT, PRIMARY KEY (box, cid))").run();
  for (const bx of boxes) {
    const ad = mailAddress(env, bx);
    const rows = [];
    const keep = new Set();
    if (what !== "sent") {
      let ok = true;
      for (let skip = 0; skip < 2000; skip += 200) {
        const r = await mailGraph(env, ad, `/contacts?$top=200&$skip=${skip}&$select=id,displayName,emailAddresses,companyName`);
        if (!r.ok) { ok = false; break; }
        const v = (r.json && r.json.value) || [];
        for (const c of v) { const em = (c.emailAddresses || []).map((e) => String(e.address || "")).filter(Boolean).slice(0, 4); if (!em.length) continue; keep.add(em[0].toLowerCase()); rows.push([bx.id, String(c.id), String(c.displayName || "").slice(0, 80), String(c.companyName || "").slice(0, 60), em.join("|"), "c"]); }
        if (v.length < 200) break;
      }
      if (!ok) rows.length = 0;
      else await env.DB.prepare("DELETE FROM rcpt_index WHERE box = ? AND src = 'c'").bind(bx.id).run();
    }
    if (what !== "contacts") {
      const r = await mailGraph(env, ad, "/mailFolders/sentitems/messages?$top=200&$select=toRecipients,ccRecipients,bccRecipients");
      if (r.ok) {
        const seen = new Set();
        for (const m of ((r.json && r.json.value) || [])) for (const x of [...(m.toRecipients || []), ...(m.ccRecipients || []), ...(m.bccRecipients || [])]) {
          const ea = x && x.emailAddress; const a = String((ea && ea.address) || "").trim().toLowerCase(); const nm = String((ea && ea.name) || "").trim();
          if (!a || seen.has(a)) continue; seen.add(a);
          rows.push([bx.id, "sent:" + a, (nm && nm.toLowerCase() !== a ? nm : "").slice(0, 80), "", a.slice(0, 120), "s"]);
        }
        await env.DB.prepare("DELETE FROM rcpt_index WHERE box = ? AND src = 's'").bind(bx.id).run();
      } else { for (let i = rows.length - 1; i >= 0; i--) if (rows[i][5] === "s") rows.splice(i, 1); }
    }
    for (let i = 0; i < rows.length; i += 80) await env.DB.batch(rows.slice(i, i + 80).map((x) => env.DB.prepare("INSERT OR REPLACE INTO rcpt_index (box, cid, name, company, emails, src) VALUES (?, ?, ?, ?, ?, ?)").bind(...x)));
    try { await env.DB.prepare("INSERT OR REPLACE INTO app_settings (key, value, detail, by_name, at) VALUES (?, ?, '', 'system', ?)").bind("rcpt_at_" + bx.id, String(Date.now()), Date.now()).run(); } catch (e) { }
  }
}
// ---- Pictures pasted into the body of a received email are moved out into attachments named Attachment 1, Attachment 2 and so on. Runs every minute from its own trigger, looks only at recent inbox mail with attachments, and touches only the current email, never the quoted trail below it. Small pictures (logos, signatures) are left alone. Only the mailboxes listed in the app setting picclean_boxes are checked (tayler until it has been tested). Each message is looked at once.
// Teleca 1300 voicemail emails land in DFP Jobs. The body names the voicemail box the caller chose. Commercial gets the Andrew category and a note, General and Maintenance gets the Maintenance category, Residential Builds and Accounts and Other are left alone.
async function vmTag(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS vm_done (id TEXT PRIMARY KEY, at INTEGER, result TEXT)").run();
  await mailExtraTable(env);
  const b = MAILBOXES.find((x) => x.id === "jobs");
  if (!b) return;
  const addr = mailAddress(env, b);
  const since = new Date(Date.now() - 60 * 60000).toISOString();
  const list = await mailGraph(env, addr, `/mailFolders/inbox/messages?$top=25&$select=id,from,internetMessageId,categories&$filter=${encodeURIComponent(`receivedDateTime ge ${since}`)}&$orderby=receivedDateTime desc`);
  if (!list.ok || !list.json) return;
  for (const m of (list.json.value || [])) {
    const from = String((((m.from || {}).emailAddress || {}).address) || "").toLowerCase();
    if (!/@([\w-]+\.)*teleca\.[a-z.]+$/.test(from)) continue;
    const done = await env.DB.prepare("SELECT id FROM vm_done WHERE id = ?1").bind(m.id).first();
    if (done) continue;
    const mark = (res) => env.DB.prepare("INSERT OR REPLACE INTO vm_done (id, at, result) VALUES (?1, ?2, ?3)").bind(m.id, Date.now(), String(res).slice(0, 200)).run();
    try {
      const full = await mailGraph(env, addr, `/messages/${encodeURIComponent(m.id)}?$select=body`);
      if (!full.ok || !full.json) { await mark("unreadable"); continue; }
      const text = String((full.json.body && full.json.body.content) || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
      const nm = /Voicemail name:\s*([A-Za-z][A-Za-z &]*?)\s*(?:Caller ID|Kind Regards|$)/i.exec(text);
      const name = nm ? nm[1].trim().toLowerCase() : "";
      if (!name) { await mark("no voicemail name"); continue; }
      const have = (m.categories || []).map(String);
      if (/commercial/.test(name)) {
        await mailDo(env, addr, `/messages/${encodeURIComponent(m.id)}`, "PATCH", { categories: [...new Set([...have, "Andrew"])] });
        const imid = String(m.internetMessageId || "").slice(0, 300);
        if (imid) {
          await mailNotesTable(env);
          await env.DB.prepare("INSERT OR IGNORE INTO mail_notes (id, box, imid, text, by_name, by_email, at) VALUES (?, ?, ?, ?, 'Weir', '', ?)").bind("auto:" + b.id + ":" + imid, b.id, imid, "This is a commercial inquiry through the 1300.", new Date().toISOString()).run();
        }
        await mark("commercial");
      } else if (/general|maintenance/.test(name)) {
        await mailDo(env, addr, `/messages/${encodeURIComponent(m.id)}`, "PATCH", { categories: [...new Set([...have, "Maintenance"])] });
        await mark("maintenance");
      } else await mark("left alone: " + name);
    } catch (e) { await mark("failed " + String(e && e.message || e)); }
  }
}
// ---- Body photos. A photo sitting in the body of an email (a JPEG with camera details, or any JPEG over 2 MB) is made smaller and put on the email as an attachment named Attachment 1, Attachment 2 and so on. This runs by itself on email in the inbox of every copied mailbox, and from Pull Out Photos on the right click menu. It never touches the quoted trail below an email. Logos, signatures and banners stay where they are.
const PIC_SIDE = 2048;
const PIC_QUALITY = 80;
const PIC_LEAST = 30000;
const PIC_BIG = 2000000;
const PIC_PER_RUN = 3;
const PIC_TRIES = 5;
const PIC_RETRY_MS = 30 * 60000;
const picBase64 = (u) => { let t = ""; for (let i = 0; i < u.length; i += 32768) t += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(t); };
const picBytes = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
const picIsPhoto = (u) => u.length > PIC_BIG || jpegHasCamera(picBase64(u.subarray(0, 65535)));
// The smaller copy of a photo, or the photo itself where it is already the smaller of the two.
async function picShrink(env, bytes) {
  const out = await env.IMAGES.input(new Response(bytes).body).transform({ width: PIC_SIDE, height: PIC_SIDE, fit: "scale-down" }).output({ format: "image/jpeg", quality: PIC_QUALITY });
  const small = new Uint8Array(await out.response().arrayBuffer());
  if (!small.length) throw new Error("the photo came back empty");
  return small.length < bytes.length ? small : bytes;
}
// One email. The smaller photos are added first, then the email text is changed, and only then are the originals removed, so a failure part way never loses a photo.
async function picCleanOne(env, addr, msgId) {
  if (!env.IMAGES) return { ok: false, error: "Photo shrinking is not set up." };
  const at = `/messages/${encodeURIComponent(msgId)}`;
  const full = await mailGraph(env, addr, `${at}?$select=body,isDraft`);
  if (!full.ok || !full.json) return { ok: false, error: "That email could not be read (" + full.status + ")." };
  if (full.json.isDraft) return { ok: false, error: "A draft has no photos to pull out." };
  const html = String((full.json.body && full.json.body.content) || "");
  const cut = html.search(/<div id="appendonsend"|<div id="divRplyFwdMsg"|<blockquote|<div style="border:none;border-top:solid #E1E1E1|<hr[^>]*id="stopSpelling"/i);
  let top = cut >= 0 ? html.slice(0, cut) : html;
  const rest = cut >= 0 ? html.slice(cut) : "";
  const imgs = [...new Set(top.match(/<img\b[^>]*>/gi) || [])];
  if (!imgs.length) return { ok: true, moved: 0, note: "There are no pictures in the body of this email." };
  const al = await mailGraph(env, addr, `${at}/attachments?$select=id,name,size,isInline,contentType,microsoft.graph.fileAttachment/contentId`);
  if (!al.ok || !al.json) return { ok: false, error: "The pictures of that email could not be read (" + al.status + ")." };
  const atts = al.json.value || [];
  const cidOf = (v) => String(v || "").replace(/^<|>$/g, "");
  const jobs = new Map();
  for (const tag of imgs) {
    const src = (tag.match(/\ssrc\s*=\s*["']([^"']+)["']/i) || [])[1] || "";
    let key = "", bytes = null, oldId = "", cid = "";
    if (/^cid:/i.test(src)) {
      cid = cidOf(src.slice(4));
      const a = atts.find((x) => cidOf(x.contentId) === cid);
      if (!a || a.size < PIC_LEAST || !/^image\/jpe?g$/i.test(a.contentType || "")) continue;
      key = a.id;
      if (!jobs.has(key)) {
        const g = await graphFetch(env, `/users/${encodeURIComponent(addr)}${at}/attachments/${encodeURIComponent(a.id)}/$value`);
        if (!g.ok) return { ok: false, error: "A photo could not be read (" + g.status + ")." };
        bytes = new Uint8Array(await g.arrayBuffer());
        oldId = a.id;
      }
    } else if (/^data:image\/jpe?g;base64,/i.test(src) && src.length > 40000) {
      key = src;
      if (!jobs.has(key)) bytes = picBytes(src.slice(src.indexOf(",") + 1));
    } else continue;
    if (!jobs.has(key)) {
      if (!picIsPhoto(bytes)) continue;
      jobs.set(key, { bytes: await picShrink(env, bytes), oldId, cid, tags: [] });
    }
    jobs.get(key).tags.push(tag);
  }
  if (!jobs.size) return { ok: true, moved: 0, note: "No photos were found in the body of this email." };
  let n = atts.reduce((most, a) => Math.max(most, Number((String(a.name || "").match(/^Attachment (\d+)\./) || [])[1] || 0)), 0);
  const added = [];
  const undo = async () => { for (const id of added) await mailDo(env, addr, `${at}/attachments/${encodeURIComponent(id)}`, "DELETE"); };
  for (const j of jobs.values()) {
    n++;
    const add = await mailDo(env, addr, `${at}/attachments`, "POST", { "@odata.type": "#microsoft.graph.fileAttachment", name: `Attachment ${n}.jpg`, contentType: "image/jpeg", contentBytes: picBase64(j.bytes), isInline: false });
    if (!add.ok || !add.json || !add.json.id) { await undo(); return { ok: false, error: "Microsoft would not add a photo (" + add.status + ")." }; }
    added.push(add.json.id);
  }
  for (const j of jobs.values()) for (const tag of j.tags) top = top.split(tag).join("");
  const patch = await mailDo(env, addr, at, "PATCH", { body: { contentType: "html", content: top + rest } });
  if (!patch.ok) { await undo(); return { ok: false, error: "Microsoft would not change the email (" + patch.status + ")." }; }
  // An original still shown in the quoted trail stays on the email.
  for (const j of jobs.values()) if (j.oldId && !(j.cid && rest.includes("cid:" + j.cid))) await mailDo(env, addr, `${at}/attachments/${encodeURIComponent(j.oldId)}`, "DELETE");
  const made = jobs.size;
  return { ok: true, moved: made, note: `${made} photo${made === 1 ? "" : "s"} moved out of the email into attachments.` };
}
// Works through inbox email that has a large picture in its body and has not been looked at yet, newest first, a few each run. One run at a time.
async function mailPhotos(env) {
  if (!env.IMAGES || !env.MAILSTORE || !env.GRAPH_CLIENT_SECRET) return;
  await mailLocalTables(env);
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS mail_local_photos (box TEXT NOT NULL, id TEXT NOT NULL, moved INTEGER NOT NULL DEFAULT 0, done INTEGER NOT NULL DEFAULT 0, tries INTEGER NOT NULL DEFAULT 0, error TEXT, at TEXT NOT NULL, PRIMARY KEY (box, id))").run();
  const release = await mailLocalLock(env, "photos");
  if (!release) return;
  try {
    const boxes = MAIL_LOCAL_BOXES.map((b) => b.id);
    const due = ((await env.DB.prepare(`SELECT m.box, m.id FROM mail_local_messages m LEFT JOIN mail_local_photos p ON p.box = m.box AND p.id = m.id WHERE m.box IN (${mailLocalMarks(boxes)}) AND m.folder = 'inbox' AND m.is_draft = 0 AND m.html = 1 AND (p.id IS NULL OR (p.done = 0 AND p.tries < ? AND p.at < ?)) AND EXISTS (SELECT 1 FROM json_each(m.attachments) j WHERE json_extract(j.value, '$.inline') = 1 AND lower(json_extract(j.value, '$.type')) IN ('image/jpeg', 'image/jpg') AND json_extract(j.value, '$.size') >= ?) ORDER BY m.at DESC LIMIT ?`).bind(...boxes, PIC_TRIES, new Date(Date.now() - PIC_RETRY_MS).toISOString(), PIC_LEAST, PIC_PER_RUN).all()).results) || [];
    for (const row of due) {
      const addr = mailAddress(env, MAIL_LOCAL_BOXES.find((b) => b.id === row.box));
      const note = (moved, done, error) => env.DB.prepare("INSERT INTO mail_local_photos (box, id, moved, done, tries, error, at) VALUES (?, ?, ?, ?, 1, ?, ?) ON CONFLICT (box, id) DO UPDATE SET moved = excluded.moved, done = excluded.done, tries = mail_local_photos.tries + ?, error = excluded.error, at = excluded.at").bind(row.box, row.id, moved, done, error, new Date().toISOString(), error === null ? 0 : 1);
      // Marked before the work starts, so an email that stops a run part way is not tried without end.
      await note(0, 0, "started").run();
      let r;
      try { r = await picCleanOne(env, addr, row.id); } catch (e) { r = { ok: false, error: String(e && e.message || e) }; }
      await env.DB.prepare("UPDATE mail_local_photos SET moved = ?, done = ?, error = ?, at = ? WHERE box = ? AND id = ?").bind(r.ok ? r.moved : 0, r.ok ? 1 : 0, r.ok ? null : String(r.error).slice(0, 200), new Date().toISOString(), row.box, row.id).run();
      if (r.ok && r.moved) await mailLocalRefresh(env, addr, row.id);
    }
  } finally {
    await release();
  }
}
// The subject with every Re: and Fw: (and Fwd:) at the front taken off, lower case, so a reply and the email it answers read the same.
const catSubject = (v) => { let t = String(v || "").trim(); for (let i = 0; i < 8; i++) { const n = t.replace(/^\s*(re|fw|fwd)\s*:\s*/i, ""); if (n === t) break; t = n; } return t.replace(/\s+/g, " ").trim().toLowerCase(); };
// Category match: copies the category from the earlier email with the same subject onto a new email that has none. The sender does not matter, only the subject.
async function catMatch(env, addr, m) {
  if ((m.categories || []).length) return;
  const core = catSubject(m.subject);
  if (core.length < 4) return;
  const q = `/messages?$top=40&$select=id,subject,categories,receivedDateTime&$filter=${encodeURIComponent(`contains(subject,'${core.replace(/'/g, "''")}')`)}`;
  const r = await mailGraph(env, addr, q);
  if (!r.ok || !r.json) return;
  const hits = (r.json.value || []).filter((x) => x.id !== m.id && (x.categories || []).length && catSubject(x.subject) === core).sort((a, b) => String(b.receivedDateTime).localeCompare(String(a.receivedDateTime)));
  if (!hits.length) return;
  await mailDo(env, addr, `/messages/${encodeURIComponent(m.id)}`, "PATCH", { categories: hits[0].categories });
}
async function mailWatch(env) {
  if (!env.GRAPH_CLIENT_SECRET) return;
  await settingsTable(env);
  const tiers = await accessTiers(env);
  for (const b of MAILBOXES) {
    const key = "mail.seen." + b.id;
    const row = await env.DB.prepare("SELECT value FROM app_settings WHERE key = ?").bind(key).first();
    const now = new Date().toISOString();
    const save = (v) => env.DB.prepare("INSERT INTO app_settings (key, value, detail, by_name, at) VALUES (?, ?, 'mail watch', 'Reservoir', datetime('now')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, at = datetime('now')").bind(key, v).run();
    if (!row) { await save(now); continue; }
    const r = await mailGraph(env, mailAddress(env, b), `/mailFolders/inbox/messages?$top=20&$select=id,receivedDateTime,subject,from,categories&$orderby=receivedDateTime desc&$filter=${encodeURIComponent("receivedDateTime gt " + row.value)}`);
    if (!r.ok) { console.log("mail watch", b.id, r.status); continue; }
    const fresh = ((r.json && r.json.value) || []);
    if (!fresh.length) continue;
    const newest = fresh.map((m) => m.receivedDateTime).sort().pop();
    const who = (m) => String((m.from && m.from.emailAddress && (m.from.emailAddress.name || m.from.emailAddress.address)) || "Someone").slice(0, 60);
    const body = fresh.length === 1 ? `${who(fresh[0])}: ${String(fresh[0].subject || "(no subject)").slice(0, 100)}` : `${fresh.length} new emails, latest from ${who(fresh[0])}`;
    const claim = await env.DB.prepare("UPDATE app_settings SET value = ?, at = datetime('now') WHERE key = ? AND value = ?").bind(newest, key, row.value).run();
    if (!claim || !claim.meta || claim.meta.changes !== 1) continue;
    const idKey = "mail.ids." + b.id;
    const idRow = await env.DB.prepare("SELECT value FROM app_settings WHERE key = ?").bind(idKey).first();
    let doneIds = []; try { doneIds = JSON.parse((idRow && idRow.value) || "[]"); } catch (e) { doneIds = []; }
    const brandNew = fresh.filter((m) => !doneIds.includes(m.id) && Date.now() - Date.parse(m.receivedDateTime) < 5 * 60000);
    await env.DB.prepare("INSERT INTO app_settings (key, value, detail, by_name, at) VALUES (?, ?, 'mail ids', 'Reservoir', datetime('now')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, at = datetime('now')").bind(idKey, JSON.stringify(doneIds.concat(fresh.map((m) => m.id)).slice(-60))).run();
    if (!brandNew.length) continue;
    // A Teleca voicemail landing in DFP Jobs is tagged now, on arrival, not by a sweep.
    if (b.id === "jobs" && brandNew.some((m) => /@([\w-]+\.)*teleca\.[a-z.]+$/i.test(String((m.from && m.from.emailAddress && m.from.emailAddress.address) || "")))) { try { await vmTag(env); } catch (e) { console.log("voicemail tag failed", String(e && e.message || e)); } }
    // A new email with no category of its own takes the category of an earlier email with the same subject, if that one has one.
    for (const m of brandNew) { try { await catMatch(env, mailAddress(env, b), m); } catch (e) { console.log("category match failed", String(e && e.message || e)); } }
    const to = Object.keys(tiers).filter((e) => mailAllowed(b, { email: e, tier: tiers[e] }));
    // Teleca voicemails get their own alert (caller's name or number) and no normal new email alert.
    const isVm = (m) => /^no-?reply@teleca\.com\.au$/i.test(String((m.from && m.from.emailAddress && m.from.emailAddress.address) || "")) && /^\s*voicemail from\b/i.test(String(m.subject || ""));
    for (const m of brandNew.filter(isVm)) {
      try {
        const num = (String(m.subject).match(/^\s*voicemail from\s+(\+?[\d\s()]{6,}?)(?:\s*-\s*\d+:\d+.*)?\s*$/i) || [])[1] || "";
        const key = (v) => { let d = String(v || "").replace(/\D/g, ""); if (d.startsWith("61") && d.length === 11) d = "0" + d.slice(2); else if (d.length === 9 && !d.startsWith("0")) d = "0" + d; return d; };
        let who2 = String(num).trim(), want = key(num);
        if (want.length >= 8) {
          find: for (const bx of MAILBOXES) {
            for (let skip = 0; skip < 2000; skip += 200) {
              const r2 = await mailGraph(env, mailAddress(env, bx), `/contacts?$top=200&$skip=${skip}&$select=displayName,mobilePhone,businessPhones,homePhones`);
              const v = (r2.ok && r2.json && r2.json.value) || [];
              const hit = v.find((c) => [c.mobilePhone].concat(c.businessPhones || [], c.homePhones || []).some((x) => x && key(x) === want));
              if (hit && hit.displayName) { who2 = String(hit.displayName).slice(0, 60); break find; }
              if (v.length < 200) break;
            }
          }
        }
        for (const e of to) await notify(env, { to: e, kind: "mail", title: `1300 voicemail from ${who2}, in ${b.label}`, body: "", preview: true, link: "emailbox", box: b.id, msg: m.id, by: "Reservoir" });
      } catch (e) { console.log("voicemail alert", String(e && e.message || e).slice(0, 120)); }
    }
    const brandNewAll = brandNew;
    brandNew.splice(0, brandNew.length, ...brandNewAll.filter((m) => !isVm(m)));
    if (!brandNew.length) continue;
    // No alert for mail from one of DFP's own mailboxes (the blind copy on our replies), and none for mail that has already left the Inbox. The checks run together so the alert is not slowed.
    const baddr = mailAddress(env, b);
    const ownAddrs = MAILBOXES.map((x) => mailAddress(env, x).toLowerCase());
    let alertNew = brandNew.filter((m) => !ownAddrs.includes(String((m.from && m.from.emailAddress && m.from.emailAddress.address) || "").toLowerCase()));
    const still = await Promise.all(alertNew.map(async (m) => { try { const g = await mailGraph(env, baddr, `/mailFolders/inbox/messages/${encodeURIComponent(m.id)}?$select=id`); return g.status !== 404; } catch (e) { return true; } }));
    alertNew = alertNew.filter((_, i) => still[i]);
    const prev = alertNew.length === 1 ? `${who(alertNew[0])}: ${String(alertNew[0].subject || "(no subject)").slice(0, 100)}` : `${alertNew.length} new emails, latest from ${who(alertNew[0])}`;
    for (const m of brandNew) { try { const fa = (m.from && m.from.emailAddress) || {}; await approvalSeen(env, b, fa.address, fa.name, m.id); } catch (e) { console.log("approval seen", String(e && e.message || e).slice(0, 120)); } }
    if (alertNew.length) for (const e of to) await notify(env, { to: e, kind: "mail", title: `New Email - ${b.label}`, body: prev, preview: true, link: "emailbox", box: b.id, msg: alertNew[0].id, by: "Reservoir" });
    // After the alert: a new email with no category picks up the category of an earlier email with the same subject (subject alone, Re: and Fw: ignored).
    for (const m of brandNew) {
      try {
        if ((m.categories || []).length) continue;
        const base = String(m.subject || "").replace(/^\s*((re|fw|fwd)\s*:\s*)+/i, "").trim();
        if (!base || base.length > 200) continue;
        const q = base.replace(/'/g, "''");
        const flt = ["", "Re: ", "RE: ", "Fw: ", "FW: ", "Fwd: "].map((p) => `subject eq '${p}${q}'`).join(" or ");
        const rr = await mailGraph(env, baddr, `/messages?$top=30&$select=id,categories,receivedDateTime&$filter=${encodeURIComponent(flt)}`);
        const hit = ((rr.ok && rr.json && rr.json.value) || []).filter((x) => x.id !== m.id && (x.categories || []).length).sort((a, c) => String(c.receivedDateTime).localeCompare(String(a.receivedDateTime)))[0];
        if (hit) await mailDo(env, baddr, `/messages/${encodeURIComponent(m.id)}`, "PATCH", { categories: hit.categories });
      } catch (e) { console.log("category copy", String(e && e.message || e).slice(0, 100)); }
    }
  }
}
// Once a day: drafts with no subject, recipients or words are deleted after 7 days, and any draft older than 14 days is deleted after a day's warning to whoever started it (matched from the name in its signature, or everyone with that mailbox if there is no match).
// Microsoft pings the worker the moment mail lands in any of the four inboxes, so the notification is sent straight away. The subscriptions are renewed on the schedule.
async function mailSubscribe(env) {
  if (!env.GRAPH_CLIENT_SECRET) return;
  await settingsTable(env);
  const want = await invClientState(env);
  for (const b of MAILBOXES) {
    const key = "mail.sub." + b.id;
    const row = await env.DB.prepare("SELECT value, detail FROM app_settings WHERE key = ?").bind(key).first();
    const left = row && row.detail ? Date.parse(row.detail) - Date.now() : 0;
    if (row && row.value && left > 24 * 3600 * 1000) continue;
    const expires = new Date(Date.now() + 4200 * 60000).toISOString();
    const save = (id) => env.DB.prepare("INSERT OR REPLACE INTO app_settings (key, value, detail, by_name, at) VALUES (?, ?, ?, 'Reservoir', datetime('now'))").bind(key, id, expires).run();
    if (row && row.value) {
      const r = await graphFetch(env, `/subscriptions/${encodeURIComponent(row.value)}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ expirationDateTime: expires }) });
      if (r.ok) { await save(row.value); continue; }
    }
    const r = await graphFetch(env, "/subscriptions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ changeType: "created", notificationUrl: `${env.API_ORIGIN || "https://weir-api.directflow.workers.dev"}/api/mail/notify`, resource: `users/${mailAddress(env, b)}/mailFolders/inbox/messages`, expirationDateTime: expires, clientState: want }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.id) await save(j.id);
    else console.log("mail subscription failed", b.id, r.status, JSON.stringify(j).slice(0, 300));
  }
}
async function mailDraftsSweep(env) {
  if (!env.GRAPH_CLIENT_SECRET) return;
  await settingsTable(env);
  const key = "mail.drafts.sweep";
  const row = await env.DB.prepare("SELECT value FROM app_settings WHERE key = ?").bind(key).first();
  const nowMs = Date.now();
  if (row && nowMs - Date.parse(row.value) < 20 * 3600 * 1000) return;
  await env.DB.prepare("INSERT INTO app_settings (key, value, detail, by_name, at) VALUES (?, ?, 'drafts sweep', 'Reservoir', datetime('now')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, at = datetime('now')").bind(key, new Date(nowMs).toISOString()).run();
  const tiers = await accessTiers(env);
  for (const b of MAILBOXES) {
    const addr = mailAddress(env, b);
    const r = await mailGraph(env, addr, "/mailFolders/drafts/messages?$top=100&$select=id,subject,createdDateTime,body,toRecipients");
    if (!r.ok) { console.log("drafts sweep", b.id, r.status); continue; }
    const warn = new Map();
    for (const m of (r.json && r.json.value) || []) {
      const days = (nowMs - Date.parse(m.createdDateTime)) / 86400000;
      const html = String((m.body && m.body.content) || "");
      const cut = html.search(/<div id="dfp-sig"/i);
      const words = (cut >= 0 ? html.slice(0, cut) : html).replace(/<head[\s\S]*?<\/head>|<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").trim();
      const empty = !String(m.subject || "").trim() && !words && !(m.toRecipients || []).length;
      if (empty && days >= 7) { await mailDo(env, addr, `/messages/${encodeURIComponent(m.id)}/permanentDelete`, "POST"); continue; }
      if (days < 13) continue;
      const wk = "mail.draftwarn." + m.id.slice(-60);
      const warned = await env.DB.prepare("SELECT value FROM app_settings WHERE key = ?").bind(wk).first();
      if (warned && days >= 14) { await mailDo(env, addr, `/messages/${encodeURIComponent(m.id)}/permanentDelete`, "POST"); continue; }
      if (warned) continue;
      await env.DB.prepare("INSERT INTO app_settings (key, value, detail, by_name, at) VALUES (?, '1', 'draft warned', 'Reservoir', datetime('now')) ON CONFLICT(key) DO NOTHING").bind(wk).run();
      const sigAt = cut >= 0 ? html.slice(cut) : "";
      const first = ((sigAt.match(/<b>([^<]+)<\/b>/i) || [])[1] || "").trim().toLowerCase();
      const author = first ? Object.keys(tiers).find((e) => e.split("@")[0] === first && mailAllowed(b, { email: e, tier: tiers[e] })) : "";
      const who = author ? [author] : Object.keys(tiers).filter((e) => mailAllowed(b, { email: e, tier: tiers[e] }));
      for (const e of who) warn.set(e, (warn.get(e) || 0) + 1);
    }
    for (const [e, n] of warn) await notify(env, { to: e, kind: "mail", title: `Old drafts, ${b.label}`, body: `There ${n === 1 ? "is a draft" : "are drafts"} in the ${b.label} mailbox you started that ${n === 1 ? "is" : "are"} more than 14 days old. ${n === 1 ? "It is" : "They are"} about to be deleted. Please go in and clear ${n === 1 ? "it" : "them"}.`, link: `emailbox:${b.id}:drafts`, by: "Reservoir" });
  }
}
async function arofloRoutes(request, env, user, url) {
  if (!url.pathname.startsWith("/api/aroflo")) return null;
  if (!hasAccess(user, "Access1")) return reply(env, 403, { error: "forbidden" });
  const isPush = url.pathname === "/api/aroflo/push-file" && request.method === "POST";
  if (request.method !== "GET" && !isPush) return reply(env, 404, { error: "not found" });
  if (!env.AROFLO_TOKEN) return reply(env, 200, { ok: false, error: "The AROFLO_TOKEN secret is not set on the Worker.", worker: WORKER_BUILD });
  try {
    // BPC certificates. Pull: one stretch of the DFP Jobs mailbox per call. File: opens the newest saved certificate for a BPC number.
    if (isPush && url.pathname === "/api/aroflo/push-file") {
      const coll = String(url.searchParams.get("coll") || "");
      const id = String(url.searchParams.get("id") || "");
      const name = String(url.searchParams.get("name") || "photo.jpg").replace(/[^A-Za-z0-9._ -]/g, "").slice(0, 80) || "photo.jpg";
      const bytes = await request.arrayBuffer();
      if (!bytes.byteLength) return reply(env, 400, { error: "empty file" });
      if (bytes.byteLength > 12 * 1024 * 1024) return reply(env, 413, { error: "file too large" });
      if (!/^\/(tasks|projects|jobs)$/.test(coll) || !/^[A-Za-z0-9_.-]{1,60}$/.test(id)) return reply(env, 400, { error: "bad job" });
      const enc = encodeURIComponent(id);
      const attempts = [];
      let ok = false;
      const hdrs = (res) => { const o = []; for (const k of ["allow", "www-authenticate", "content-type", "x-error", "x-message"]) { const v = res.headers.get(k); if (v) o.push(k + ": " + v); } return o.join("; "); };
      const send2 = async (label, path, init) => {
        try {
          const res = await fetch(AROFLO_BASE + path, { ...init, headers: { Authorization: "Bearer " + env.AROFLO_TOKEN, Accept: "application/json", ...(init.headers || {}) } });
          const t = (await res.text()).replace(/\s+/g, " ").slice(0, 200);
          const h = hdrs(res);
          attempts.push({ label, path, status: res.status, body: (h ? "[" + h + "] " : "") + t });
          return res.ok;
        } catch (e) { attempts.push({ label, path, status: 0, body: String(e && e.message || e).slice(0, 160) }); return false; }
      };
      // First ask AroFlo which methods each route allows.
      const probe = [`${coll}/${enc}/documents`, `/documents`, `${coll}/${enc}`];
      for (const p of probe) await send2("options", p, { method: "OPTIONS" });
      const J = { "Content-Type": "application/json" };
      // A write only counts when the job shows it afterwards, because AroFlo answers 204 even when it ignores the body.
      const listPath = `${coll}/${enc}/documents`;
      const marker = name.replace(/\.[^.]*$/, "");
      const shows = async () => { const g = await arofloGet(env, listPath); const hit = !!(g.ok && JSON.stringify(g.json || g.text || "").includes(marker)); attempts.push({ label: "check the job", path: listPath, status: g.status, body: hit ? "It is on the job." : "Not on the job." }); return hit; };
      const tryIt = async (label, path, init) => { const r = await send2(label, path, init); if (!r) return false; return await shows(); };
      const type = request.headers.get("Content-Type") || "image/jpeg";
      const b64 = (() => { const u = new Uint8Array(bytes); let bin = ""; for (let i = 0; i < u.length; i += 0x8000) bin += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(bin); })();
      const up = `${coll}/${enc}/documents/upload`;
      const q = encodeURIComponent(name);
      const tries = [
        ["raw octet-stream with fileName", `${up}?fileName=${q}`, { "Content-Type": "application/octet-stream" }, bytes],
        ["raw octet-stream with name", `${up}?name=${q}`, { "Content-Type": "application/octet-stream" }, bytes],
        ["raw octet-stream with disposition", up, { "Content-Type": "application/octet-stream", "Content-Disposition": `attachment; filename="${name}"` }, bytes],
        ["raw octet-stream with name headers", up, { "Content-Type": "application/octet-stream", "X-File-Name": name, "X-Filename": name }, bytes],
        ["json base64 fileName and content", up, J, JSON.stringify({ fileName: name, content: b64 })],
        ["json base64 name and data", up, J, JSON.stringify({ name, data: b64 })],
        ["json base64 name and content", up, J, JSON.stringify({ name, content: b64 })],
        ["json base64 fileName and data", up, J, JSON.stringify({ fileName: name, data: b64 })],
        ["json base64 filename and file", up, J, JSON.stringify({ filename: name, file: b64 })],
        ["json base64 displayName and base64", up, J, JSON.stringify({ displayName: name, fileName: name, base64: b64 })],
        ["json base64 with content type", up, J, JSON.stringify({ name, fileName: name, contentType: type, mimeType: type, data: b64, content: b64 })]
      ];
      // This body is the one AroFlo answers 201 to. A 201 is the upload, so it counts without a second look at the job's list, which does not always show the new name straight away.
      const win = tries.find((t) => t[0] === "json base64 displayName and base64");
      if (win) { ok = await send2(`photo, ${win[0]}, POST`, win[1], { method: "POST", headers: win[2], body: win[3] }); }
      for (const [lab, p, h, b] of tries) { if (ok) break; if (win && lab === win[0]) continue; ok = await tryIt(`photo, ${lab}, POST`, p, { method: "POST", headers: h, body: b }); }
      return reply(env, 200, { ok, attempts, worker: WORKER_BUILD });
    }
    // The 10 newest projects. Asks AroFlo for the project list, keeps the newest 10 (by a created or added date when the records have one, otherwise by the highest id), and shapes each for the card.
    // Open projects by suburb. AroFlo's project list has no suburb, only a full project record does. So the list is read in pages and kept in D1, then open projects without a suburb yet are read one by one in batches of 40 (a Worker can only make about 50 calls at a time), and the report is built from D1. After the first full run only new projects need reading.
    if (url.pathname === "/api/aroflo/job") {
      const want = String(url.searchParams.get("number") || "").trim();
      if (!want || !/^[A-Za-z0-9_.-]{1,40}$/.test(want)) return reply(env, 400, { error: "Enter a task number" });
      const steps = [];
      const idOf = (rec) => String(rec && (rec.id ?? rec.projectId ?? rec.taskId ?? rec.ID) || "");
      const numOf = (rec) => { const sh = arofloShape(rec); return sh.number; };
      let coll = "", rec = null, id = "";
      const forced = /^\/(tasks|projects|jobs)$/.test(String(url.searchParams.get("coll") || "")) ? String(url.searchParams.get("coll")) : "";
      for (const c of forced ? [forced] : ["/tasks", "/projects", "/jobs"]) {
        const r = await arofloGet(env, `${c}/${encodeURIComponent(want)}`);
        steps.push(`${c}/${want} answered ${r.status}`);
        if (r.ok && r.json && typeof r.json === "object") { coll = c; rec = (r.json.data && typeof r.json.data === "object" && !Array.isArray(r.json.data)) ? r.json.data : r.json; id = idOf(rec) || want; break; }
      }
      if (!rec) {
        for (const c of ["/tasks", "/projects", "/jobs"]) {
          const first = await arofloGet(env, c);
          if (!first.ok) { steps.push(`${c} list answered ${first.status}`); continue; }
          const l0 = arofloList(first.json) || [];
          const lastPage = arofloLastPage(arofloMeta(first.json), l0.length) || 1;
          let hit = l0.find((x) => numOf(x) === want || idOf(x) === want);
          for (let pg = lastPage; !hit && pg >= 1 && pg > lastPage - 8 && lastPage > 1; pg--) {
            const rp = await arofloGet(env, `${c}?page=${pg}`);
            const lp = rp.ok ? arofloList(rp.json) : null;
            if (lp) hit = lp.find((x) => numOf(x) === want || idOf(x) === want);
          }
          steps.push(`${c} list searched${hit ? ", found" : ", not found"}`);
          if (hit) { coll = c; rec = hit; id = idOf(hit) || want; break; }
        }
      }
      if (!rec) return reply(env, 200, { ok: false, steps, worker: WORKER_BUILD });
      const shape = arofloShape(rec);
      const jobFlat = arofloFlat(rec, "", [], 0);
      // The client's full name, not its short name or code.
      const nameKeys = jobFlat.filter(([k, v]) => /(client|customer|organi[sz]ation|company)/i.test(k) && /name/i.test(k) && !/(short|code|ref|(^|\.)id$|contact|email|phone|address|nick|abbrev)/i.test(k) && v !== "" && v !== "(empty list)");
      const bestName = nameKeys.find(([k]) => /(legal|full|trading|company|organi[sz]ation).*name|(^|\.)name$/i.test(k)) || nameKeys.sort((a, b) => String(b[1]).length - String(a[1]).length)[0];
      // The site address put in street, suburb, state, postcode order, from whichever group of fields looks like the site.
      const addrParts = jobFlat.filter(([k, v]) => /(address|street|suburb|city|town|locality|state|postcode|post_code|zip|line1|line2|unit|lot)/i.test(k) && !/(client|customer|billing|email|phone|contact|org)/i.test(k) && v !== "" && v !== "(empty list)");
      const groups = {};
      addrParts.forEach(([k, v]) => { const g = k.includes(".") ? k.slice(0, k.lastIndexOf(".")) : ""; (groups[g] = groups[g] || []).push([k.slice(k.lastIndexOf(".") + 1), String(v)]); });
      const gNames = Object.keys(groups).sort((a, b) => (/(site|location|job|task|project)/i.test(b) ? 1 : 0) - (/(site|location|job|task|project)/i.test(a) ? 1 : 0) || groups[b].length - groups[a].length);
      let siteAddress = "";
      if (gNames.length) {
        const g = groups[gNames[0]];
        const rank = (n) => /(line1|address1|street|^address$|unit|lot)/i.test(n) ? 1 : /line2|address2/i.test(n) ? 2 : /(suburb|city|town|locality)/i.test(n) ? 3 : /state/i.test(n) ? 4 : /(post|zip)/i.test(n) ? 5 : 6;
        siteAddress = Array.from(new Set(g.sort((a, b) => rank(a[0]) - rank(b[0])).map((x) => x[1]))).join(", ");
      }
      const pick = (flat, re, skip) => { const f = flat.find(([k, v]) => re.test(k) && !(skip && skip.test(k)) && v !== "" && v !== "(empty list)"); return f ? String(f[1]) : ""; };
      // Finding AroFlo's real documents paths: any link the record itself names, and any schema AroFlo publishes.
      if (coll === "/projects") {
        const linkVals = jobFlat.filter(([k, v]) => /_links/i.test(k) && /^\//.test(String(v)) && !/(office|avatar)/i.test(k) && !/^\/(users|DocStorage|ims)/.test(String(v))).map(([k, v]) => String(v));
        steps.push(`links named by the project: ${linkVals.join(", ") || "none"}`);
        for (const lp of Array.from(new Set(linkVals)).slice(0, 12)) { const rl = await arofloGet(env, lp.replace(/^\/v2/, "")); steps.push(`${lp} answered ${rl.status}`); }
        for (const sp of ["", "/", "/openapi.json", "/swagger.json", "/openapi", "/api-docs", "/docs", "/schema", "/documents", "/documents/upload", "/projects/" + encodeURIComponent(id) + "/documents/upload"]) {
          const rs = await arofloGet(env, sp || "");
          const keys = rs.json && typeof rs.json === "object" ? Object.keys(rs.json).slice(0, 12).join(",") : "";
          const paths = rs.json && rs.json.paths ? Object.keys(rs.json.paths).filter((x) => /(document|photo|file|attach)/i.test(x)).slice(0, 25) : [];
          steps.push(`${sp || "(root)"} answered ${rs.status}${keys ? `, keys ${keys}` : ""}${paths.length ? `, document paths ${paths.join(" ")}` : ""}`);
        }
      }
      const subs = {};
      for (const seg of ["notes", "documents", "attachments", "files", "photos"]) {
        let r = await arofloGet(env, `${coll}/${encodeURIComponent(id)}/${seg}`);
        let list = r.ok ? arofloList(r.json) : null;
        steps.push(`${coll}/${id}/${seg} answered ${r.status}${list ? `, ${list.length} items` : r.ok ? ", no list" : ""}`);
        // A project keeps its documents apart from its tasks'. If the usual path gives nothing, try the other places AroFlo might put them.
        if (!list && seg === "documents" && coll === "/projects") {
          const e2 = encodeURIComponent(id);
          for (const alt of [`/projects/${e2}/projectdocuments`, `/projects/${e2}/project-documents`, `/projects/${e2}/documentsandphotos`, `/projects/${e2}/documents-and-photos`, `/projects/${e2}/files`, `/documents?projectId=${e2}`, `/documents?project=${e2}`, `/documents?projectid=${e2}`, `/projectdocuments?projectId=${e2}`, `/documents?parentType=project&parentId=${e2}`]) {
            const ra = await arofloGet(env, alt);
            const la = ra.ok ? arofloList(ra.json) : null;
            steps.push(`${alt} answered ${ra.status}${la ? `, ${la.length} items` : ra.ok ? ", no list" : ""}`);
            if (la) { r = ra; list = la; break; }
          }
        }
        if (list) subs[seg] = list.slice(0, 50).map((it) => {
          const flat = arofloFlat(it, "", [], 0);
          const get = (re) => { const f = flat.find(([k, v]) => re.test(k) && v !== "" && v !== "(empty list)"); return f ? String(f[1]) : ""; };
          const person = (pre) => [get(new RegExp(`${pre}.*givenName$`, "i")), get(new RegExp(`${pre}.*familyName$`, "i"))].filter(Boolean).join(" ");
          const plain = (h) => String(h || "").replace(/<br\s*\/?>/gi, "\n").replace(/<\/p>\s*<p[^>]*>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\n{3,}/g, "\n\n").trim();
          if (seg === "notes") return { text: plain(get(/(^|\.)content$/i)), by: person("postedBy"), when: get(/(timestampCreated|created)/i), fields: [] };
          return { id: (flat.find(([k]) => k === "id") || [])[1] || "", name: get(/(^|\.)displayName$/i) || get(/(^|\.)name$/i), fileName: get(/(^|\.)fileName$/i), by: person("insertedByUser"), when: get(/datetimeInserted/i), original: get(/(^|\.)original$/i), thumbnail: get(/(^|\.)thumbnail$/i), type: get(/documentType/i), size: Number(get(/fileSizeBytes/i)) || 0, filter: flat.filter(([k, v]) => /(filter|visib|internal|contractor|permission|access|scope)/i.test(k) && v !== "" && v !== "(empty list)").map(([k, v]) => `${k.slice(k.lastIndexOf(".") + 1)} ${String(v).slice(0, 40)}`).join(", "), fields: flat.filter(([k, v]) => v !== "" && v !== "(empty list)" && !/(thumbnail|original|insertedByUser)/i.test(k)).slice(0, 30).map(([k, v]) => `${k}: ${String(v).slice(0, 60)}`) };
        });
      }
      const nameFlat = jobFlat.filter(([k, v]) => v !== "" && v !== "(empty list)");
      const taskNameF = nameFlat.find(([k]) => /^(taskName|name|title|summary|description)$/i.test(k)) || nameFlat.find(([k]) => /(^|\.)(taskName|title|summary)$/i.test(k));
      return reply(env, 200, { ok: true, collection: coll, id, taskName: taskNameF ? String(taskNameF[1]).slice(0, 200) : "", description: (() => { const d = nameFlat.find(([k]) => /(^|\.)(description|details|summary|jobDescription|taskDescription)$/i.test(k) && !/(photo|document|note)/i.test(k)); return d ? String(d[1]).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 300) : ""; })(), number: shape.number || want, client: bestName ? String(bestName[1]) : shape.client, address: siteAddress || shape.address, fields: jobFlat.slice(0, 120), notes: subs.notes || [], documents: subs.documents || subs.attachments || subs.files || subs.photos || [], haveNotes: !!subs.notes, haveDocs: !!(subs.documents || subs.attachments || subs.files || subs.photos), steps, worker: WORKER_BUILD });
    }
    return reply(env, 404, { error: "not found" });
  } catch (e) {
    return reply(env, 200, { ok: false, error: String(e && e.message || e).slice(0, 300), worker: WORKER_BUILD });
  }
}
const b64uEnc = (buf) => { const u = new Uint8Array(buf); let s = ""; for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const b64uDec = (str) => { const s = String(str || "").replace(/-/g, "+").replace(/_/g, "/"); const bin = atob(s + "=".repeat((4 - (s.length % 4)) % 4)); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; };
const concatBytes = (...parts) => { const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out; };
let pushReady = false;
// Mail alerts never go to the Reservoir app on a phone or tablet. A device takes them if it is a Weir Mail device or a computer.
const pushTakesMail = (r) => r.app === "mail" || !/iPhone|iPad|iPod|Android/i.test(String(r.ua || ""));
async function pushTable(env) {
  if (pushReady) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS push_subs (endpoint TEXT PRIMARY KEY, email TEXT NOT NULL, tier TEXT, p256dh TEXT NOT NULL, auth TEXT NOT NULL, ua TEXT, created_at TEXT DEFAULT (datetime('now')), last_ok TEXT)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS push_subs_email ON push_subs (email)").run();
  await env.DB.prepare(`UPDATE push_subs SET ${RENAME_OLD_LEVELS}`).run();
  try { await env.DB.prepare("ALTER TABLE push_subs ADD COLUMN all_hours INTEGER NOT NULL DEFAULT 0").run(); } catch (e) { /* already there */ }
  try { await env.DB.prepare("ALTER TABLE push_subs ADD COLUMN hours_mode TEXT").run(); } catch (e) { /* already there */ }
  try { await env.DB.prepare("ALTER TABLE push_subs ADD COLUMN app TEXT").run(); } catch (e) { /* already there */ }
  try { await env.DB.prepare("ALTER TABLE push_subs ADD COLUMN mail_on INTEGER NOT NULL DEFAULT 1").run(); } catch (e) { /* already there */ }
  try { await env.DB.prepare("ALTER TABLE push_subs ADD COLUMN mail_sound INTEGER NOT NULL DEFAULT 1").run(); } catch (e) { /* already there */ }
  try { await env.DB.prepare("ALTER TABLE push_subs ADD COLUMN mail_off TEXT NOT NULL DEFAULT ''").run(); } catch (e) { /* already there */ }
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS push_held (id INTEGER PRIMARY KEY AUTOINCREMENT, endpoint TEXT NOT NULL, created_at TEXT DEFAULT (datetime('now')))").run();
  pushReady = true;
}
// Each phone picks when push may reach it. Weekday windows are Monday to Friday in Melbourne time, or 24 hours every day. Anything held back is counted and sent as one push when that phone's window next opens. The notice itself is always in the shield.
const PUSH_MODES = { "default": "biz", "0730-1600": [450, 960], "0700-1630": [420, 990], "0600-1800": [360, 1080], "24": null };
// The default mode follows the business hours Tayler sets in the Hours tile. Kept in app_settings as business.hours and loaded before any push decision.
let PUSH_BIZ = [450, 960];
const bizMins = (t) => { const m = /^(\d{1,2}):(\d{2})$/.exec(String(t || "")); return m ? Number(m[1]) * 60 + Number(m[2]) : null; };
async function pushLoadBiz(env) {
  try {
    const r = await env.DB.prepare("SELECT value FROM app_settings WHERE key = 'business.hours'").first();
    const v = r && r.value ? JSON.parse(r.value) : null;
    const a = v ? bizMins(v.start) : null, b = v ? bizMins(v.end) : null;
    PUSH_BIZ = a !== null && b !== null && b > a ? [a, b] : [450, 960];
  } catch (e) { PUSH_BIZ = [450, 960]; }
  return PUSH_BIZ;
}
const pushModeOf = (row) => (row && row.tier && !hasAccess(row, "Access2")) ? "default" : (row && row.hours_mode && Object.prototype.hasOwnProperty.call(PUSH_MODES, row.hours_mode)) ? row.hours_mode : (row && row.all_hours ? "24" : "default");
function pushInHours(mode, d) {
  let w = PUSH_MODES[mode || "default"];
  if (w === "biz") w = PUSH_BIZ;
  if (w === null) return true;
  const parts = new Intl.DateTimeFormat("en-AU", { timeZone: "Australia/Melbourne", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(d || new Date());
  const get = (t) => (parts.find((x) => x.type === t) || {}).value || "";
  const mins = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
  return !["Sat", "Sun"].includes(get("weekday")) && mins >= w[0] && mins < w[1];
}
async function pushFlushHeld(env) {
  try {
    await pushTable(env);
    await pushLoadBiz(env);
    const rows = ((await env.DB.prepare("SELECT endpoint, COUNT(*) AS n FROM push_held GROUP BY endpoint").all()).results) || [];
    for (const r of rows) {
      const sub = await env.DB.prepare("SELECT * FROM push_subs WHERE endpoint = ?").bind(r.endpoint).first();
      if (sub && !pushInHours(pushModeOf(sub))) continue;
      if (sub) await pushSendOne(env, sub, { title: "Reservoir", body: r.n === 1 ? "You have 1 notification waiting in Reservoir" : `You have ${r.n} notifications waiting in Reservoir`, tag: "held", open: "notices" });
      await env.DB.prepare("DELETE FROM push_held WHERE endpoint = ?").bind(r.endpoint).run();
    }
  } catch (e) { console.log("push flush failed", String(e && e.message || e).slice(0, 160)); }
}
// The signing keys for push, made once and kept in app_settings. The public half goes to the app, the private half never leaves the worker.
async function pushKeys(env) {
  await settingsTable(env);
  const read = async () => { const r = await env.DB.prepare("SELECT value FROM app_settings WHERE key = 'secret.push_vapid'").first(); try { return r && r.value ? JSON.parse(r.value) : null; } catch (e) { return null; } };
  let k = await read();
  if (!k) {
    const pair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    const pub = b64uEnc(await crypto.subtle.exportKey("raw", pair.publicKey));
    const priv = await crypto.subtle.exportKey("jwk", pair.privateKey);
    await env.DB.prepare("INSERT OR IGNORE INTO app_settings (key, value, detail, by_name) VALUES ('secret.push_vapid', ?, 'Push notification signing keys, made by the worker', 'worker')").bind(JSON.stringify({ pub, priv })).run();
    k = await read();
  }
  return k;
}
async function vapidHeader(env, endpoint) {
  const k = await pushKeys(env);
  const key = await crypto.subtle.importKey("jwk", k.priv, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const enc = (o) => b64uEnc(new TextEncoder().encode(JSON.stringify(o)));
  const head = enc({ typ: "JWT", alg: "ES256" });
  const body = enc({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: "mailto:maintenance@directflow.com.au" });
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, new TextEncoder().encode(`${head}.${body}`));
  return `vapid t=${head}.${body}.${b64uEnc(sig)}, k=${k.pub}`;
}
// Message encryption for web push (RFC 8291, aes128gcm). One record, no padding.
async function pushEncrypt(p256dh, authSecret, text) {
  const uaPub = b64uDec(p256dh), auth = b64uDec(authSecret);
  const eph = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const asPub = new Uint8Array(await crypto.subtle.exportKey("raw", eph.publicKey));
  const uaKey = await crypto.subtle.importKey("raw", uaPub, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const shared = await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, eph.privateKey, 256);
  const hkdf = async (ikm, salt, info, bytes) => crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]), bytes * 8);
  const ikm = new Uint8Array(await hkdf(new Uint8Array(shared), auth, concatBytes(new TextEncoder().encode("WebPush: info\0"), uaPub, asPub), 32));
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(ikm, salt, new TextEncoder().encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(ikm, salt, new TextEncoder().encode("Content-Encoding: nonce\0"), 12);
  const aes = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const plain = concatBytes(new TextEncoder().encode(text), new Uint8Array([2]));
  const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, aes, plain));
  return concatBytes(salt, new Uint8Array([0, 0, 16, 0]), new Uint8Array([asPub.length]), asPub, cipher);
}
async function pushSendOne(env, sub, payload) {
  try {
    const body = await pushEncrypt(sub.p256dh, sub.auth, JSON.stringify(payload));
    const res = await fetch(sub.endpoint, { method: "POST", headers: { Authorization: await vapidHeader(env, sub.endpoint), "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: "86400", Urgency: "normal" }, body, signal: AbortSignal.timeout(8000) });
    if (res.status === 404 || res.status === 410) { await env.DB.prepare("DELETE FROM push_subs WHERE endpoint = ?").bind(sub.endpoint).run(); return "gone"; }
    if (res.ok) { await env.DB.prepare("UPDATE push_subs SET last_ok = datetime('now') WHERE endpoint = ?").bind(sub.endpoint).run(); return "sent"; }
    console.log("push refused", res.status, String(sub.endpoint).slice(0, 40));
    return "refused";
  } catch (e) { console.log("push failed", String(e && e.message || e).slice(0, 160)); return "failed"; }
}
// Sends one notice to the phones of whoever it was addressed to. Notices for the office go to everyone signed up at the senior levels (Access2 and above).
async function pushForNotice(env, n) {
  try {
    await pushTable(env);
    await pushLoadBiz(env);
    const to = String(n.to || "").toLowerCase();
    const rows = to === "@office"
      ? ((await env.DB.prepare(`SELECT * FROM push_subs WHERE tier IN (${ACCESS_LEVELS.filter((l) => l.rank <= accessLevel("Access2").rank).map((l) => `'${l.value}'`).join(", ")})`).all()).results) || []
      : ((await env.DB.prepare("SELECT * FROM push_subs WHERE email = ?").bind(to).all()).results) || [];
    // Mail alerts go to the Weir Mail devices. A person with no Weir Mail device gets them on their Reservoir computers instead.
    // A person with any Weir Mail device never falls back to Reservoir devices, so turning mail notifications off in Weir stops the alerts.
    const hasWeir = rows.some((r) => r.app === "mail");
    // A device can mute single mailboxes (mail_off holds their ids, comma separated). Only new mail alerts carry a mailbox id.
    const muted = (r) => !!n.box && String(r.mail_off || "").split(",").includes(String(n.box));
    const sendTo = String(n.kind || "") === "mail" ? (hasWeir ? rows.filter((r) => r.app === "mail" && r.mail_on !== 0 && !muted(r)) : rows.filter((r) => pushTakesMail(r) && r.mail_on !== 0 && !muted(r))) : rows.filter((r) => r.app !== "mail");
    if (!sendTo.length) return;
    const payload = { title: String(n.title || "Reservoir").slice(0, 120), body: n.kind === "request" || n.kind === "task" ? String(n.body || "Open Reservoir to read it").slice(0, 160) : n.kind === "mail" ? (n.preview ? String(n.body || "").slice(0, 160) : "") : "Open Reservoir to read it", tag: `n-${Date.now()}`, open: /^([a-z]+(:[a-z0-9]+){0,2}|task:[A-Za-z0-9_-]{1,35})$/.test(String(n.link || "")) ? String(n.link) : "notices", ...(n.kind === "mail" && /^[a-z0-9]{1,20}$/.test(String(n.box || "")) ? { box: String(n.box) } : null) };
    await Promise.allSettled(sendTo.map(async (r) => {
      const pl = String(n.kind || "") === "mail" ? { ...payload, ...(r.app === "mail" ? { url: /^[a-z0-9]{1,20}$/.test(String(n.box || "")) ? `/mail?open=emailbox&box=${n.box}` : "/mail", ...(n.msg ? { msg: String(n.msg) } : {}) } : {}), ...(r.mail_sound === 0 ? { silent: true } : {}) } : payload;
      if (n.anyHour || pushInHours(pushModeOf(r))) return pushSendOne(env, r, pl);
      await env.DB.prepare("INSERT INTO push_held (endpoint) VALUES (?)").bind(r.endpoint).run();
    }));
  } catch (e) { console.log("push for notice failed", String(e && e.message || e).slice(0, 160)); }
}
async function pushRoutes(request, env, user, url) {
  if (!url.pathname.startsWith("/api/push/")) return null;
  const email = String(user.email || "").toLowerCase();
  if (!email) return reply(env, 400, { error: "No email on your sign in" });
  await pushTable(env);
  if (url.pathname === "/api/push/key" && request.method === "GET") return reply(env, 200, { key: (await pushKeys(env)).pub });
  if (url.pathname === "/api/push/status" && request.method === "GET") {
    const ep = url.searchParams.get("endpoint") || "";
    const row = ep ? await env.DB.prepare("SELECT email, all_hours, hours_mode FROM push_subs WHERE endpoint = ? AND email = ?").bind(ep, email).first() : null;
    const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM push_subs WHERE email = ?").bind(email).first();
    return reply(env, 200, { subscribed: !!row, mode: row ? pushModeOf(row) : "", devices: n ? n.n : 0 });
  }
  if (request.method !== "POST") return reply(env, 405, { error: "method not allowed" });
  if (user.viewAs && !VIEW_AS_WRITES) return reply(env, 403, { error: "Viewing as someone else is read only." });
  let body = {};
  try { body = await request.json(); } catch (e) { body = {}; }
  if (url.pathname === "/api/push/subscribe") {
    const s = body.subscription || {};
    const ep = String(s.endpoint || ""), p = String(s.keys && s.keys.p256dh || ""), a = String(s.keys && s.keys.auth || "");
    if (!/^https:\/\//.test(ep) || ep.length > 600 || !p || !a) return reply(env, 400, { error: "That subscription is not valid" });
    const subMode = Object.prototype.hasOwnProperty.call(PUSH_MODES, String(body.mode)) ? String(body.mode) : null;
    await env.DB.prepare("INSERT INTO push_subs (endpoint, email, tier, p256dh, auth, ua, hours_mode, all_hours) VALUES (?, ?, ?, ?, ?, ?, COALESCE(?, 'default'), ?) ON CONFLICT(endpoint) DO UPDATE SET email = excluded.email, tier = excluded.tier, p256dh = excluded.p256dh, auth = excluded.auth, ua = excluded.ua, hours_mode = COALESCE(?, hours_mode), all_hours = CASE WHEN ? IS NULL THEN all_hours WHEN ? = '24' THEN 1 ELSE 0 END").bind(ep, email, String(user.tier || ""), p, a, String(body.ua || "").slice(0, 160), subMode, subMode === "24" ? 1 : 0, subMode, subMode, subMode).run();
    // Reservoir and Weir Mail share one browser profile on a Mac, so they share one endpoint. Once Weir Mail has registered, Reservoir opening later must not take the tag back.
    await env.DB.prepare("UPDATE push_subs SET app = CASE WHEN app = 'mail' THEN 'mail' ELSE ? END WHERE endpoint = ?").bind(String(body.app) === "mail" ? "mail" : "main", ep).run();
    return reply(env, 200, { ok: true });
  }
  if (url.pathname === "/api/push/hours") {
    const mode = Object.prototype.hasOwnProperty.call(PUSH_MODES, String(body.mode)) ? String(body.mode) : "default";
    await env.DB.prepare("UPDATE push_subs SET hours_mode = ?, all_hours = ? WHERE endpoint = ? AND email = ?").bind(mode, mode === "24" ? 1 : 0, String(body.endpoint || ""), email).run();
    return reply(env, 200, { ok: true });
  }
  if (url.pathname === "/api/push/mailprefs") {
    // Weir Mail settings for this device: whether mail notifications show at all, and whether they make a sound. Both start on.
    const off = Array.isArray(body.off) ? body.off.map((x) => String(x).replace(/[^a-z0-9_-]/gi, "")).filter(Boolean).join(",") : "";
    await env.DB.prepare("UPDATE push_subs SET mail_on = ?, mail_sound = ?, mail_off = ? WHERE endpoint = ? AND email = ?").bind(body.on === false ? 0 : 1, body.sound === false ? 0 : 1, off, String(body.endpoint || ""), email).run();
    return reply(env, 200, { ok: true });
  }
  if (url.pathname === "/api/push/unsubscribe") {
    await env.DB.prepare("DELETE FROM push_subs WHERE endpoint = ? AND email = ?").bind(String(body.endpoint || ""), email).run();
    return reply(env, 200, { ok: true });
  }
  if (url.pathname === "/api/push/test" && body.silent) {
    const row = await env.DB.prepare("SELECT * FROM push_subs WHERE endpoint = ? AND email = ?").bind(String(body.endpoint || ""), email).first();
    if (!row) return reply(env, 200, { silent: true, sent: 0, missing: true });
    const r = await pushSendOne(env, row, { test: String(body.id || "").slice(0, 40), title: "Reservoir", body: "Checking notifications", tag: "launch-test" });
    return reply(env, 200, { silent: true, sent: r === "sent" ? 1 : 0, result: r });
  }
  if (url.pathname === "/api/push/test") {
    const rows = ((await env.DB.prepare("SELECT * FROM push_subs WHERE email = ?").bind(email).all()).results) || [];
    const out = await Promise.all(rows.map((r) => pushSendOne(env, r, { title: "Reservoir test", body: "Push notifications are working", tag: `t-${Date.now()}`, open: "notices" })));
    return reply(env, 200, { sent: out.filter((x) => x === "sent").length, devices: rows.length });
  }
  return reply(env, 404, { error: "not found" });
}
// Every alert this server raises is a mail alert. It goes straight to the person's devices and nothing is stored.
async function notify(env, n) {
  try { await pushForNotice(env, n); } catch (e) { console.log("notify failed", String(e && e.message || e).slice(0, 200)); }
}
function tsMelbourne(now) {
  const parts = new Intl.DateTimeFormat("en-AU", { timeZone: "Australia/Melbourne", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false, weekday: "short" }).formatToParts(now);
  const g = (t) => (parts.find((x) => x.type === t) || {}).value || "";
  const dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(g("weekday"));
  return { date: `${g("year")}-${g("month")}-${g("day")}`, dow, mins: (Number(g("hour")) % 24) * 60 + Number(g("minute")) };
}
async function invSha(s) {
  const b = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
  return Array.from(b).map((x) => x.toString(16).padStart(2, "0")).join("");
}
const invClientState = async (env) => (await invSha("invnotify:" + String(env.GRAPH_CLIENT_SECRET || ""))).slice(0, 32);
async function mailTayler(env, subject, text) {
  const sender = env.MAIL_SENDER || MAIL_SENDER_DEFAULT;
  const res = await graphFetch(env, `/users/${encodeURIComponent(sender)}/sendMail`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: { subject, body: { contentType: "Text", content: text }, toRecipients: [{ emailAddress: { address: "tayler@directflow.com.au" } }] }, saveToSentItems: false }) });
  return res.ok;
}
// Mailbox merge: maintenance@ and enquiries@ both redirect whatever lands in their Inbox to DFP Jobs, and their Junk folders are swept into the DFP Jobs Junk folder once a day at 7 am. The inbox redirect is a server side rule, so it only sees mail Microsoft has already filtered.
const ENQUIRIES_ADDR = "enquiries@directflow.com.au";
function mergeSources(env) {
  return [mailAddress(env, MAILBOXES.find((x) => x.id === "maintenance")), String(env.MAILBOX_ENQUIRIES || ENQUIRIES_ADDR).toLowerCase()];
}
async function mergeRulesSync(env) {
  if (!env.GRAPH_CLIENT_SECRET) return;
  await settingsTable(env);
  const to = mailAddress(env, MAILBOXES.find((x) => x.id === "jobs"));
  const sig = "redirect-v2:" + to;
  const row = await env.DB.prepare("SELECT detail FROM app_settings WHERE key = 'merge.rules_sync'").first();
  if (row && row.detail === sig) return;
  let ok = true;
  for (const addr of mergeSources(env)) {
    const base = `/users/${encodeURIComponent(addr)}/mailFolders/inbox/messageRules`;
    const list = await graphFetch(env, base);
    if (!list.ok) { ok = false; console.log("merge rules list failed", addr, list.status); continue; }
    const name = "Reservoir: redirect to DFP Jobs";
    const have = (((await list.json()).value) || []).find((x) => x.displayName === name);
    const body = JSON.stringify({ displayName: name, sequence: 1, isEnabled: true, conditions: {}, actions: { redirectTo: [{ emailAddress: { address: to } }], delete: true, stopProcessingRules: true } });
    const res = have ? await graphFetch(env, `${base}/${have.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body }) : await graphFetch(env, base, { method: "POST", headers: { "Content-Type": "application/json" }, body });
    if (!res.ok) { ok = false; console.log("merge rule failed", addr, res.status, (await res.text()).slice(0, 300)); }
  }
  if (ok) await env.DB.prepare("INSERT OR REPLACE INTO app_settings (key, value, detail, by_name, at) VALUES ('merge.rules_sync', '1', ?, 'Reservoir', datetime('now'))").bind(sig).run();
}
// Every morning at 7am the Deleted Items folder of each shared mailbox is emptied for good. Nobody deletes on purpose, so what lands there (discarded drafts, redirected copies, legacy deletes) is cleared out.
async function deletedSweep(env) {
  if (!env.GRAPH_CLIENT_SECRET) return;
  const now = tsMelbourne(new Date());
  if (now.mins < 7 * 60 || now.mins >= 9 * 60) return;
  await settingsTable(env);
  const key = "merge.deleted_sweep";
  const done = await env.DB.prepare("SELECT value FROM app_settings WHERE key = ?").bind(key).first();
  if (done && done.value === now.date) return;
  const boxes = MAILBOXES.filter((x) => ["jobs", "maintenance", "accounts"].includes(x.id)).map((x) => mailAddress(env, x));
  if (typeof ENQUIRIES_ADDR === "string" && ENQUIRIES_ADDR) boxes.push(ENQUIRIES_ADDR);
  let left = 0, gone = 0;
  for (const addr of boxes) {
    for (let round = 0; round < 8; round++) {
      const r = await mailGraph(env, addr, "/mailFolders/deleteditems/messages?$top=50&$select=id");
      if (!r.ok) { console.log("deleted sweep list failed", addr, r.status); left++; break; }
      const msgs = (r.json && r.json.value) || [];
      if (!msgs.length) break;
      for (const m of msgs) {
        const d = await mailDo(env, addr, `/messages/${encodeURIComponent(m.id)}/permanentDelete`, "POST");
        if (d.ok) gone++; else left++;
      }
      if (round === 7) left++;
    }
  }
  if (!left) await env.DB.prepare("INSERT OR REPLACE INTO app_settings (key, value, detail, by_name, at) VALUES (?, ?, ?, 'Reservoir', datetime('now'))").bind(key, now.date, JSON.stringify({ gone })).run();
  console.log("deleted sweep", gone, left);
}
async function mergeJunkSweep(env) {
  if (!env.GRAPH_CLIENT_SECRET) return;
  const now = tsMelbourne(new Date());
  if (now.mins < 7 * 60 || now.mins >= 9 * 60) return;
  await settingsTable(env);
  const key = "merge.junk_sweep";
  const done = await env.DB.prepare("SELECT value FROM app_settings WHERE key = ?").bind(key).first();
  if (done && done.value === now.date) return;
  const dest = mailAddress(env, MAILBOXES.find((x) => x.id === "jobs"));
  let moved = 0, left = 0;
  for (const src of mergeSources(env)) {
    for (let round = 0; round < 6; round++) {
      const r = await mailGraph(env, src, "/mailFolders/junkemail/messages?$top=20&$select=id,isRead");
      if (!r.ok) { console.log("junk sweep list failed", src, r.status); left++; break; }
      const msgs = (r.json && r.json.value) || [];
      if (!msgs.length) break;
      let progressed = 0;
      for (const m of msgs) {
        const raw = await graphFetch(env, `/users/${encodeURIComponent(src)}/messages/${encodeURIComponent(m.id)}/$value`);
        if (!raw.ok) { console.log("junk sweep read failed", raw.status); continue; }
        const bytes = new Uint8Array(await raw.arrayBuffer());
        let bin = "";
        for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
        const put = await graphFetch(env, `/users/${encodeURIComponent(dest)}/mailFolders/junkemail/messages`, { method: "POST", headers: { "Content-Type": "text/plain" }, body: btoa(bin) });
        if (!put.ok) { console.log("junk sweep copy failed", put.status); continue; }
        let made = null; try { made = await put.json(); } catch (e) { made = null; }
        if (made && made.id) await mailDo(env, dest, `/messages/${encodeURIComponent(made.id)}`, "PATCH", { isRead: !!m.isRead });
        const gone = await mailDo(env, src, `/messages/${encodeURIComponent(m.id)}/move`, "POST", { destinationId: "deleteditems" });
        if (gone.ok) { moved++; progressed++; } else console.log("junk sweep remove failed", gone.status);
      }
      if (!progressed) { left++; break; }
      if (round === 5) left++;
    }
  }
  if (left === 0) await env.DB.prepare("INSERT OR REPLACE INTO app_settings (key, value, detail, by_name, at) VALUES (?, ?, ?, 'Reservoir', datetime('now'))").bind(key, now.date, String(moved) + " swept").run();
  console.log("junk sweep", moved, "moved", left ? "more to do" : "done");
}
// Copies maintenance mail into DFP Jobs: Sent Items and the Archive (with its subfolders). The copy is the original message, so the sender stays maintenance, and the originals are left where they are. Every copy is marked read and gets a Maintenance marker (kept in Reservoir, shown as an orange pill in Weir, not a category). Oldest first, in batches on every run, with the place it got to kept in D1 until each job is done.
const COPY_BATCH = 2500;
async function mailMarkerCol(env) {
  if (mailMarkerCol.done) return;
  await mailExtraTable(env);
  try { await env.DB.prepare("ALTER TABLE mail_extra ADD COLUMN marker TEXT NOT NULL DEFAULT ''").run(); } catch (e) { console.log("mailMarkerCol ignored", String(e && e.message || e).slice(0, 160)); }
  mailMarkerCol.done = true;
}
// A direct copy: the whole original message (headers, body, attachments) is imported, then its original received and sent times are stamped on it so it sorts and reads exactly as the original did. verify reads the copy back and checks the received time matches.
async function copyOneMail(env, src, dest, folderId, m, verify) {
  const raw = await graphFetch(env, `/users/${encodeURIComponent(src)}/messages/${encodeURIComponent(m.id)}/$value`);
  if (!raw.ok) { console.log("copy read failed", raw.status); return { ok: false }; }
  const bytes = new Uint8Array(await raw.arrayBuffer());
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  const put = await graphFetch(env, `/users/${encodeURIComponent(dest)}/mailFolders/${encodeURIComponent(folderId)}/messages`, { method: "POST", headers: { "Content-Type": "text/plain" }, body: btoa(bin) });
  if (!put.ok) { console.log("copy put failed", put.status, (await put.text()).slice(0, 200)); return { ok: false }; }
  let made = null; try { made = await put.json(); } catch (e) { made = null; }
  if (!made || !made.id) return { ok: false };
  const props = [{ id: "SystemTime 0x0E06", value: new Date(m.receivedDateTime).toISOString() }, { id: "SystemTime 0x0039", value: new Date(m.sentDateTime || m.receivedDateTime).toISOString() }];
  const up = await mailDo(env, dest, `/messages/${encodeURIComponent(made.id)}`, "PATCH", { isRead: true, singleValueExtendedProperties: props });
  if (!up.ok) { console.log("copy date stamp failed", up.status); return { ok: false, bad: "stamp", id: made.id }; }
  if (verify) {
    const chk = await mailGraph(env, dest, `/messages/${encodeURIComponent(made.id)}?$select=receivedDateTime,isDraft`);
    const got = chk.ok && chk.json ? Date.parse(chk.json.receivedDateTime) : NaN;
    if (!(Math.abs(got - Date.parse(m.receivedDateTime)) < 2000) || (chk.json && chk.json.isDraft)) return { ok: false, bad: "date", id: made.id, got: chk.json && chk.json.receivedDateTime };
  }
  return { ok: true, id: made.id };
}
const COPY_PAUSED = false; // Set to true to pause the undo and the Sent Items and Archive copies.
async function copyFolderJob(env, key, buildFolders) {
  if (COPY_PAUSED) return;
  if (!env.GRAPH_CLIENT_SECRET) return;
  await settingsTable(env);
  await mailMarkerCol(env);
  const undo = await env.DB.prepare("SELECT value FROM app_settings WHERE key = 'merge.undo2'").first();
  if (!undo || undo.value !== "done") return;
  const row = await env.DB.prepare("SELECT value, detail FROM app_settings WHERE key = ?").bind(key).first();
  if (row && (row.value === "done" || row.value === "halted")) return;
  const lk = await env.DB.prepare("SELECT value FROM app_settings WHERE key = ?").bind(key + ".lock").first();
  if (lk && Date.now() - Number(lk.value || 0) < 4 * 60000) return;
  const setLock = (v) => env.DB.prepare("INSERT OR REPLACE INTO app_settings (key, value, detail, by_name, at) VALUES (?, ?, '', 'Reservoir', datetime('now'))").bind(key + ".lock", String(v)).run();
  await setLock(Date.now());
  const save = (value, st) => env.DB.prepare("INSERT OR REPLACE INTO app_settings (key, value, detail, by_name, at) VALUES (?, ?, ?, 'Reservoir', datetime('now'))").bind(key, value, JSON.stringify(st)).run();
  try {
    const src = mailAddress(env, MAILBOXES.find((x) => x.id === "maintenance"));
    const dest = mailAddress(env, MAILBOXES.find((x) => x.id === "jobs"));
    let st = { at: "", ids: [], n: 0, i: 0, folders: null };
    try { if (row && row.detail) st = { ...st, ...JSON.parse(row.detail) }; } catch (e) {}
    if (!st.folders) { st.folders = await buildFolders(env, src, dest); if (!st.folders) return; await save("running", st); }
    const started = Date.now();
    let copiedNow = 0;
    while (st.i < st.folders.length && copiedNow < COPY_BATCH && Date.now() - started < 200000) {
      const f = st.folders[st.i];
      const q = `/mailFolders/${encodeURIComponent(f.src)}/messages?$top=100&$select=id,receivedDateTime,sentDateTime,internetMessageId&$orderby=receivedDateTime asc` + (st.at ? `&$filter=receivedDateTime ge ${st.at}` : "");
      const r = await mailGraph(env, src, q);
      if (!r.ok) { console.log("copy list failed", r.status); break; }
      const all = (r.json && r.json.value) || [];
      const msgs = all.filter((m) => !st.ids.includes(m.id));
      if (!msgs.length) {
        if (all.length < 100) { st.i++; st.at = ""; st.ids = []; await save("running", st); continue; }
        st.at = all[all.length - 1].receivedDateTime; st.ids = []; await save("running", st); continue;
      }
      let broke = false;
      for (let c = 0; c < msgs.length && copiedNow < COPY_BATCH && Date.now() - started < 200000; c += 5) {
        const chunk = msgs.slice(c, c + 5);
        const res = await Promise.all(chunk.map((m) => copyOneMail(env, src, dest, f.dst, m, st.n < 3).catch(() => ({ ok: false }))));
        const badOne = res.find((x) => x && (x.bad === "date" || x.bad === "stamp"));
        if (badOne) { await mailDo(env, dest, `/messages/${encodeURIComponent(badOne.id)}`, "DELETE"); await save("halted", { ...st, reason: "copy date check failed " + badOne.bad + " " + badOne.got }); console.log("copy halted", key, badOne.bad); return; }
        const marks = [];
        for (let k = 0; k < chunk.length; k++) {
          if (!res[k] || !res[k].ok) { broke = true; break; }
          const m = chunk[k];
          if (m.receivedDateTime !== st.at) { st.at = m.receivedDateTime; st.ids = []; }
          st.ids.push(m.id); st.n++; copiedNow++;
          if (m.internetMessageId) marks.push(env.DB.prepare("INSERT INTO mail_extra (box, imid, marker) VALUES ('jobs', ?, 'Maintenance') ON CONFLICT(box, imid) DO UPDATE SET marker = 'Maintenance'").bind(String(m.internetMessageId).slice(0, 300)));
        }
        if (marks.length) { try { await env.DB.batch(marks); } catch (e) { console.log("marker save failed", String(e && e.message || e)); } }
        await save("running", st);
        if (broke) break;
      }
      if (broke) break;
    }
    if (st.i >= st.folders.length) { await save("done", { n: st.n }); console.log("copy finished", key, st.n); }
    else console.log("copy progress", key, st.n, st.i + "/" + st.folders.length);
  } finally { await setLock(0); }
}
// The automatic reply on the maintenance mailbox (approved wording). Set once, and again whenever the version below changes.
async function mergeAutoReply(env) {
  if (!env.GRAPH_CLIENT_SECRET) return;
  await settingsTable(env);
  const sig = "autoreply-v3";
  const row = await env.DB.prepare("SELECT detail FROM app_settings WHERE key = 'merge.autoreply'").first();
  if (row && row.detail === sig) return;
  const addr = mailAddress(env, MAILBOXES.find((x) => x.id === "maintenance"));
  const jobs = mailAddress(env, MAILBOXES.find((x) => x.id === "jobs"));
  const logo = originFor(env) + "/dfp-signature-logo.png";
  const msg = `<div style="font-family:Calibri,sans-serif;font-size:11pt"><div>Hello,</div><div><br></div><div><br></div><div>Re: DFP Mailbox Closure Notice</div><div><br></div><div>Your email to ${addr} has been received and forwarded to our centralised mailbox,<br><a href="mailto:${jobs}">${jobs}</a>, where our team will respond.</div><div><br></div><div>Please update your contact details to our new email address.</div><div><br></div><div><img src="${logo}" width="190" alt="Direct Flow Plumbing" style="display:block;border:0"></div></div>`;
  const r = await graphFetch(env, `/users/${encodeURIComponent(addr)}/mailboxSettings`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ automaticRepliesSetting: { status: "alwaysEnabled", externalAudience: "all", internalReplyMessage: msg, externalReplyMessage: msg } }) });
  if (!r.ok) { console.log("autoreply failed", r.status, (await r.text()).slice(0, 300)); return; }
  await env.DB.prepare("INSERT OR REPLACE INTO app_settings (key, value, detail, by_name, at) VALUES ('merge.autoreply', '1', ?, 'Reservoir', datetime('now'))").bind(sig).run();
}
// Undo of the first (wrongly dated) copies: they are found in DFP Jobs Sent Items and Archive (and its subfolders), created today, and either carrying a Maintenance marker or sent from maintenance, and moved to Deleted Items (the 7am sweep clears that). Nothing else is touched. When a full pass finds none left the copy jobs are allowed to start again.
async function mergeCopyUndo(env) {
  if (COPY_PAUSED) return;
  if (!env.GRAPH_CLIENT_SECRET) return;
  await settingsTable(env);
  await mailMarkerCol(env);
  const key = "merge.undo2";
  const row = await env.DB.prepare("SELECT value FROM app_settings WHERE key = ?").bind(key).first();
  if (row && row.value === "done") return;
  const dest = mailAddress(env, MAILBOXES.find((x) => x.id === "jobs"));
  const maint = mailAddress(env, MAILBOXES.find((x) => x.id === "maintenance")).toLowerCase();
  const since = "2026-11-19T13:00:00Z";
  const markers = new Set(((await env.DB.prepare("SELECT imid FROM mail_extra WHERE box = 'jobs' AND marker = 'Maintenance'").all()).results || []).map((x) => x.imid));
  const folders = [{ id: "sentitems", sent: true }, { id: "archive", sent: false }];
  const walk = async (id) => { const r = await mailGraph(env, dest, `/mailFolders/${encodeURIComponent(id)}/childFolders?$top=100&$select=id`); for (const f of ((r.ok && r.json && r.json.value) || [])) { folders.push({ id: f.id, sent: false }); await walk(f.id); } };
  await walk("archive");
  const t0 = Date.now();
  let found = 0, deleted = 0, failed = 0;
  for (const f of folders) {
    const hits = [];
    for (let skip = 0; skip < 3000; skip += 100) {
      const r = await mailGraph(env, dest, `/mailFolders/${encodeURIComponent(f.id)}/messages?$top=100&$skip=${skip}&$select=id,internetMessageId,from,createdDateTime&$filter=${encodeURIComponent("createdDateTime ge " + since)}`);
      if (!r.ok) { failed++; break; }
      const v = (r.json && r.json.value) || [];
      for (const m of v) { const fr = String((m.from && m.from.emailAddress && m.from.emailAddress.address) || "").toLowerCase(); if ((m.internetMessageId && markers.has(String(m.internetMessageId).slice(0, 300))) || (f.sent && fr === maint)) hits.push(m.id); }
      if (v.length < 100) break;
    }
    found += hits.length;
    for (let c = 0; c < hits.length && deleted < 3000 && Date.now() - t0 < 200000; c += 5) {
      const res = await Promise.all(hits.slice(c, c + 5).map((id) => mailDo(env, dest, `/messages/${encodeURIComponent(id)}`, "DELETE").then((x) => x.ok).catch(() => false)));
      res.forEach((ok) => { if (ok) deleted++; else failed++; });
    }
    if (deleted >= 3000 || Date.now() - t0 >= 200000) break;
  }
  console.log("copy undo", found, deleted, failed);
  if (!found && !failed) await env.DB.prepare("INSERT OR REPLACE INTO app_settings (key, value, detail, by_name, at) VALUES (?, 'done', '', 'Reservoir', datetime('now'))").bind(key).run();
}
async function mergeSentCopy(env) {
  await copyFolderJob(env, "merge.sent_copy2", async () => [{ src: "sentitems", dst: "sentitems" }]);
}
// The Archive copy: the same folder tree is made in DFP Jobs (existing folders of the same name are reused), then every folder is copied across.
async function mergeArchiveCopy(env) {
  await copyFolderJob(env, "merge.archive_copy2", async (e, src, dest) => {
    const out = [{ src: "archive", dst: "archive" }];
    const kids = async (addr, id) => { const r = await mailGraph(e, addr, `/mailFolders/${encodeURIComponent(id)}/childFolders?$top=100&$select=id,displayName`); if (!r.ok) throw new Error("folder list " + r.status); return (r.json && r.json.value) || []; };
    const walk = async (sId, dId) => {
      const sk = await kids(src, sId);
      if (!sk.length) return;
      const dk = await kids(dest, dId);
      for (const f of sk) {
        let d = dk.find((x) => String(x.displayName || "").toLowerCase() === String(f.displayName || "").toLowerCase());
        if (!d) { const c = await mailDo(e, dest, `/mailFolders/${encodeURIComponent(dId)}/childFolders`, "POST", { displayName: f.displayName }); if (!c.ok || !c.json || !c.json.id) throw new Error("folder create " + c.status); d = c.json; }
        out.push({ src: f.id, dst: d.id });
        await walk(f.id, d.id);
      }
    };
    try { await walk("archive", "archive"); } catch (err) { console.log("archive folders failed", String(err && err.message || err)); return null; }
    return out;
  });
}
// After hours emails go out each minute from 7:00 to 7:15am on weekdays (Melbourne time), plus one last sweep at 7:28am.
function afterHoursWindow() {
  const t = tsMelbourne(new Date());
  if (t.dow === 0 || t.dow === 6) return false;
  return (t.mins >= 420 && t.mins <= 435) || t.mins === 448;
}
// ---- One time move of Weir's data out of Reservoir. Runs only while the Worker has the two extra bindings OLD_DB and OLD_MAILSTORE, which are removed once it has finished. ----
const MOVE_TABLES = [
  ...["mail_extra", "mail_hold", "mail_local_folders", "mail_local_messages", "mail_local_words", "mail_local_photos", "mail_note_acks", "mail_notes", "mail_open_timing", "mail_dupe_sweeps", "contact_approvals", "device_sessions", "rcpt_index", "vm_done", "ai_usage", "app_flags", "push_held"].map((name) => ({ name })),
  { name: "push_subs", where: "app = 'mail'" },
  { name: "app_settings", where: "(key LIKE 'mail.%' AND key NOT LIKE 'mail.sub.%' AND key NOT LIKE '%.lock%') OR key LIKE 'merge.%' OR key LIKE 'business.%' OR key LIKE 'migration.%' OR key = 'secret.push_vapid'" },
  { name: "weir_people", from: "dfp_xero", cols: "lower(email) AS email, name, (SELECT preferred_name FROM dfp_reservoir r WHERE lower(r.email) = lower(dfp_xero.email)) AS preferred, title", where: "email IS NOT NULL AND email <> ''", create: "CREATE TABLE IF NOT EXISTS weir_people (email TEXT PRIMARY KEY, name TEXT, preferred TEXT, title TEXT)" }
];
const MOVE_ROWS = 200, MOVE_OBJECTS = 800, MOVE_MS = 25000;
async function weirMove(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS weir_move (item TEXT PRIMARY KEY, cursor TEXT NOT NULL DEFAULT '', count INTEGER NOT NULL DEFAULT 0, done INTEGER NOT NULL DEFAULT 0, lock INTEGER NOT NULL DEFAULT 0)").run();
  await env.DB.prepare("INSERT OR IGNORE INTO weir_move (item) VALUES ('#lock')").run();
  const now = Date.now();
  const got = await env.DB.prepare("UPDATE weir_move SET lock = ? WHERE item = '#lock' AND lock < ?").bind(now + 120000, now).run();
  if (!got.meta || got.meta.changes !== 1) return;
  const state = async (item) => {
    await env.DB.prepare("INSERT OR IGNORE INTO weir_move (item) VALUES (?)").bind(item).run();
    return env.DB.prepare("SELECT cursor, count, done FROM weir_move WHERE item = ?").bind(item).first();
  };
  const save = (item, cursor, count, done) => env.DB.prepare("UPDATE weir_move SET cursor = ?, count = ?, done = ? WHERE item = ?").bind(String(cursor), count, done ? 1 : 0, item).run();
  const inTime = () => Date.now() - now < MOVE_MS;
  try {
    for (const t of MOVE_TABLES) {
      let s = await state(t.name);
      if (s.done) continue;
      const def = await env.OLD_DB.prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = ?").bind(t.from || t.name).first();
      if (!def) { await save(t.name, "", 0, true); continue; }
      if (!t.from) {
        // The table is made with the same columns as Reservoir's, so nothing is lost.
        await env.DB.prepare(def.sql.replace(/^CREATE TABLE (IF NOT EXISTS )?/i, "CREATE TABLE IF NOT EXISTS ")).run();
        const idx = (await env.OLD_DB.prepare("SELECT sql FROM sqlite_master WHERE type = 'index' AND tbl_name = ? AND sql IS NOT NULL").bind(t.name).all()).results || [];
        for (const i of idx) await env.DB.prepare(i.sql.replace(/^CREATE (UNIQUE )?INDEX (IF NOT EXISTS )?/i, (m, u) => `CREATE ${u || ""}INDEX IF NOT EXISTS `)).run();
      } else await env.DB.prepare(t.create).run();
      while (!s.done && inTime()) {
        const rows = (await env.OLD_DB.prepare(`SELECT rowid AS move_row, ${t.cols || "*"} FROM ${t.from || t.name} WHERE rowid > ?${t.where ? ` AND (${t.where})` : ""} ORDER BY rowid LIMIT ${MOVE_ROWS}`).bind(Number(s.cursor || 0)).all()).results || [];
        if (rows.length) await env.DB.batch(rows.map((r) => {
          const keys = Object.keys(r).filter((k) => k !== "move_row");
          return env.DB.prepare(`INSERT OR REPLACE INTO ${t.name} (${keys.join(", ")}) VALUES (${keys.map(() => "?").join(", ")})`).bind(...keys.map((k) => r[k]));
        }));
        s = { cursor: rows.length ? rows[rows.length - 1].move_row : s.cursor, count: s.count + rows.length, done: rows.length < MOVE_ROWS ? 1 : 0 };
        await save(t.name, s.cursor, s.count, s.done);
      }
      if (!s.done) return;
    }
    let s = await state("#files");
    let moved = 0;
    while (!s.done && inTime() && moved < MOVE_OBJECTS) {
      const page = await env.OLD_MAILSTORE.list({ limit: 200, ...(s.cursor ? { cursor: s.cursor } : {}) });
      for (let i = 0; i < page.objects.length; i += 20) {
        await Promise.all(page.objects.slice(i, i + 20).map(async (o) => {
          const file = await env.OLD_MAILSTORE.get(o.key);
          if (file) await env.MAILSTORE.put(o.key, await file.arrayBuffer(), { httpMetadata: file.httpMetadata, customMetadata: file.customMetadata });
        }));
      }
      moved += page.objects.length;
      s = { cursor: page.truncated ? page.cursor : "", count: s.count + page.objects.length, done: page.truncated ? 0 : 1 };
      await save("#files", s.cursor, s.count, s.done);
    }
  } finally {
    await env.DB.prepare("UPDATE weir_move SET lock = 0 WHERE item = '#lock'").run();
  }
}
export default {
  // The timed jobs do nothing until MAIL_JOBS is "1", so this server and Reservoir never work on the same mailboxes at once.
  async scheduled(event, env, ctx) {
    MAIL_CTX = ctx;
    if (env.OLD_DB && env.OLD_MAILSTORE) {
      ctx.waitUntil(weirMove(env).catch((e) => console.log("move failed", String(e && e.message || e).slice(0, 200))));
      return;
    }
    if (env.MAIL_JOBS !== "1") return;
    const run = (name, job) => ctx.waitUntil(job().catch((e) => console.log(name + " failed", String(e && e.message || e).slice(0, 200))));
    if (event && event.cron === "* * * * *") {
      run("local mail sync", () => mailLocalSync(env).then(() => mailDupeSweep(env)).then(() => mailLocalCheck(env)));
      run("search words", () => mailLocalIndexOld(env));
      run("photo move", () => mailPhotos(env));
      if (afterHoursWindow()) run("hold release", () => mailHoldSweep(env));
      return;
    }
    if (event && event.cron === "*/5 * * * *") {
      run("undo copy", () => mergeCopyUndo(env));
      run("sent copy", () => mergeSentCopy(env));
      run("auto reply", () => mergeAutoReply(env));
      run("archive copy", () => mergeArchiveCopy(env));
      run("mail watch", () => mailWatch(env));
      run("recipient list", () => rcptRefresh(env, MAILBOXES, (b) => mailAddress(env, b)));
      return;
    }
    run("held notices", () => pushFlushHeld(env));
    run("rules", () => mergeRulesSync(env));
    run("sent copy", () => mergeSentCopy(env));
    run("deleted sweep", () => deletedSweep(env));
    run("junk sweep", () => mergeJunkSweep(env));
    run("mail subscribe", () => mailSubscribe(env));
    run("mail watch", () => mailWatch(env));
    run("drafts sweep", () => mailDraftsSweep(env));
  },
  async fetch(request, rawEnv, ctx) {
    MAIL_CTX = ctx;
    let env = Object.create(rawEnv, { REQUEST_ORIGIN: { value: requestOrigin(rawEnv, request) } });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(env) });
    const earlyUrl = new URL(request.url);
    if (earlyUrl.pathname === "/api/mail/dl" && request.method === "GET") {
      // A short-lived signed link, so an attachment can be dragged out of the browser into another program. Valid for two minutes.
      const q = earlyUrl.searchParams;
      const dlAddr = String(q.get("b") || "").toLowerCase(), dlMsg = mailId(q.get("m")), dlAtt = mailId(q.get("a")), dlExp = Number(q.get("e") || 0);
      if (!/^[a-z0-9._-]+@directflow\.com\.au$/.test(dlAddr) || !dlMsg || !dlAtt || !dlExp || dlExp < Date.now() || dlExp > Date.now() + 600000) return new Response("Link expired", { status: 410, headers: cors(env) });
      const want = await linkSign(env, `dl|${dlAddr}|${dlMsg}|${dlAtt}|${dlExp}`);
      if (want !== q.get("s")) return new Response("Forbidden", { status: 403, headers: cors(env) });
      const dlRes = await graphFetch(env, `/users/${encodeURIComponent(dlAddr)}/messages/${encodeURIComponent(dlMsg)}/attachments/${encodeURIComponent(dlAtt)}/$value`);
      if (!dlRes.ok) return new Response("Not found", { status: 404, headers: cors(env) });
      const nm = String(q.get("n") || "attachment").replace(/[\r\n"\\/]/g, "_").slice(0, 120);
      return new Response(dlRes.body, { status: 200, headers: { ...cors(env), "Access-Control-Allow-Origin": "*", "Content-Type": dlRes.headers.get("Content-Type") || "application/octet-stream", "Content-Disposition": `attachment; filename="${nm}"`, "Cache-Control": "no-store" } });
    }
    if (earlyUrl.pathname === "/api/mail/img" && request.method === "GET") {
      // One inline picture of an email, for the reading pane. The signed link is the permission, so no sign in is needed. The picture is kept for a week and shared by everyone who opens the email.
      const q = earlyUrl.searchParams;
      const imAddr = String(q.get("b") || "").toLowerCase(), imMsg = mailId(q.get("m")), imAtt = mailId(q.get("a"));
      if (!/^[a-z0-9._-]+@directflow\.com\.au$/.test(imAddr) || !imMsg || !imAtt) return new Response("Not found", { status: 404, headers: cors(env) });
      const want = await linkSign(env, `img|${imAddr}|${imMsg}|${imAtt}`);
      if (want !== q.get("s")) return new Response("Forbidden", { status: 403, headers: cors(env) });
      const store = caches.default;
      const hit = await store.match(request.url);
      if (hit) return hit;
      const imRes = await graphFetch(env, `/users/${encodeURIComponent(imAddr)}/messages/${encodeURIComponent(imMsg)}/attachments/${encodeURIComponent(imAtt)}/$value`);
      if (!imRes.ok) return new Response("Not found", { status: 404, headers: cors(env) });
      const out = new Response(await imRes.arrayBuffer(), { status: 200, headers: { "Access-Control-Allow-Origin": "*", "Content-Type": imRes.headers.get("Content-Type") || "application/octet-stream", "Cache-Control": "public, max-age=604800", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'; sandbox" } });
      ctx.waitUntil(store.put(request.url, out.clone()));
      return out;
    }
    if (earlyUrl.pathname === "/api/ping" && request.method === "GET") return reply(env, 200, { worker: WORKER_BUILD, jobs: rawEnv.MAIL_JOBS === "1" });
    if (earlyUrl.pathname === "/api/mail/notify" && request.method === "POST") {
      const vt = earlyUrl.searchParams.get("validationToken");
      if (vt) return new Response(vt, { status: 200, headers: { "Content-Type": "text/plain" } });
      try {
        const body = await request.json();
        const want = await invClientState(env);
        const real = ((body && body.value) || []).filter((n) => n && n.clientState === want);
        if (real.length && ctx && rawEnv.MAIL_JOBS === "1") ctx.waitUntil(mailWatch(env).catch((e) => console.log("mail ping failed", String(e && e.message || e))));
        if (real.length && ctx && rawEnv.MAIL_JOBS === "1") ctx.waitUntil(mailLocalSync(env, { inboxOnly: true }).then(() => mailPhotos(env)).catch((e) => console.log("local mail ping failed", String(e && e.message || e))));
      } catch (e) { /* a bad ping is ignored */ }
      return new Response(null, { status: 202 });
    }
    let user;
    try { user = await verifyToken(request, env); } catch (e) { return reply(env, 401, { error: "unauthorised" }); }
    await schemaLoad(rawEnv);
    env = Object.create(env, { DB: { value: schemaDb(rawEnv) } });
    const url = earlyUrl;
    // Device sessions: start (needs a Microsoft sign in), check, end.
    if (url.pathname === "/api/session/start" && request.method === "POST") {
      if (user.sessionHash) return reply(env, 400, { error: "Starting a session needs a Microsoft sign in." });
      let body = {};
      try { body = await request.json(); } catch (e) { body = {}; }
      try {
        const token = await sessionStart(env, user, body.ua);
        return reply(env, 200, { token, name: user.name, email: user.email, tier: user.tier });
      } catch (e) { return reply(env, 502, { error: String(e && e.message || e).slice(0, 200) }); }
    }
    if (url.pathname === "/api/session/me" && request.method === "GET") return reply(env, 200, { name: user.name, email: user.email, tier: user.tier });
    if (url.pathname === "/api/session/end" && request.method === "POST") {
      if (user.sessionHash) await env.DB.prepare("DELETE FROM device_sessions WHERE hash = ?").bind(user.sessionHash).run();
      return reply(env, 200, { ok: true });
    }

    // View As. Only a real director (Access1 and above) can send this header. The request then runs as the person named in it, at the access level the app sent. Everything is read only, with no exceptions.
    const viewHeader = request.headers.get("X-View-As");
    if (viewHeader) {
      if (!hasAccess(user, "Access1")) return reply(env, 403, { error: "forbidden" });
      let v;
      try { v = JSON.parse(decodeURIComponent(viewHeader)); } catch (e) { v = null; }
      if (!v || !v.e || !accessLevel(v.t)) return reply(env, 400, { error: "bad view as" });
      if (request.method !== "GET" && !VIEW_AS_WRITES) return reply(env, 403, { error: "Viewing as someone else is read only." });
      console.log("view as", user.email, "->", String(v.e).toLowerCase(), v.t);
      user = { tier: v.t, name: String(v.n || ""), email: String(v.e).toLowerCase(), viewAs: true, realUser: user };
    }

    env = Object.create(env, { __callerTier: { value: String(user.tier || "") } });
    const pushReply = await pushRoutes(request, env, user, url);
    if (pushReply) return pushReply;
    const mailReply = await mailRoutes(request, env, user, url);
    if (mailReply) return mailReply;
    const arofloReply = await arofloRoutes(request, env, user, url);
    if (arofloReply) return arofloReply;
    if (url.pathname === "/api/headers" && request.method === "GET") {
      try { return reply(env, 200, { heads: await headsRead(env, false), worker: WORKER_BUILD }); }
      catch (e) { return reply(env, 200, { heads: {}, worker: WORKER_BUILD }); }
    }
    if (url.pathname === "/api/headers" && request.method === "PUT") {
      if (!hasAccess(user, "Access1")) return reply(env, 403, { error: "forbidden" });
      let body = {};
      try { body = await request.json(); } catch (e) { return reply(env, 400, { error: "bad request" }); }
      const key = String(body.key || "").slice(0, 200);
      const text = String(body.text || "").slice(0, 200);
      if (!key) return reply(env, 400, { error: "key needed" });
      try {
        const map = { ...(await headsRead(env, true)) };
        if (text.trim()) map[key] = text; else delete map[key];
        await headsWrite(env, map);
        return reply(env, 200, { heads: map, worker: WORKER_BUILD });
      } catch (e) { return reply(env, 502, { error: "save failed", worker: WORKER_BUILD }); }
    }

    if (url.pathname === "/api/xero/me" && request.method === "GET") {
      // Only the job title, for the email signature when Microsoft holds none.
      await weirPeople(env);
      const row = await env.DB.prepare("SELECT title FROM weir_people WHERE email = ?").bind(String(user.email || "").trim().toLowerCase()).first();
      return reply(env, 200, row && row.title ? { found: true, employee: { title: row.title } } : { found: false });
    }
    return reply(env, 404, { error: "not found" });
  }
};
