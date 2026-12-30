// Reservoir-Core-2026.12.30-v10
// log Reservoir-Core-2026.12.30-v10: Operations: the AroFlo connection and the business partners list moved into the Reservoir core, so Operations takes nothing from Sinajee Core
// log Reservoir-Core-2026.12.30-v9: Team Requests: one tile on Workplace Culture for everything the team sends the office, replacing Leave, with bank, super and profile changes moved in from the old screens; Removed: App Details, Team Bank, Team Super, Team Profile, OHS, Injuries and Injury Report screens and their code
// log Reservoir-Core-2026.12.30-v8: Menu: the desktop menu bar and the screens it opens moved into the new Reservoir core; Links: a Links screen on every dashboard, with WorkCover on the Boardroom; Old screens: Wages and My Documents deleted with their code; First Aid: the icon is back on the phone Dashboard tile
// log Reservoir-Core-2026.12.30-v7: Menu: phone screens are removed from the old left menu and no longer opened by the old menu code
// log Reservoir-Core-2026.12.30-v6: Policy screens: the old policy screens, Acknowledge button and old footer bar are removed; Xero: the Xero card now sits behind the Xero tile
// log Reservoir-Core-2026.12.30-v5: Icons: mail icons and brand logos come from Reservoir Icons files, drawn versions removed, Harris logo removed, Suppliers icon added, old icon library screen deleted
// log Reservoir-Core-2026.12.30-v4: Icons folder: the Reservoir icon files folder renamed Reservoir Icons
// log Reservoir-Core-2026.12.30-v3: Integrations: Development renamed with a plug icon, Worker version moved to Sinajee's Version Status (Worker w113)
// log Reservoir-Core-2026.12.30-v2: Development cards removed: Go Live, AroFlo test, Timesheet Sync, Names, Leave Sync and three Xero buttons, with their code (Worker w110)
// log Reservoir-Core-2026.12.30-v1: Reservoir Core: the Little Black Dress code has its own file
import ICON_FILES from "icon-library";
import React, { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, Fragment } from "react";
// What this file still takes from sinajee-Core.jsx.
import { WeirSignIn, useOldScreens } from "./sinajee-Core.jsx";

// =====================================================================================================
// RESERVOIR CORE, THE LITTLE BLACK DRESS.
// Everything in this file is the new Reservoir. The old screens are in sinajee-Core.jsx. What this file still takes from there is named in the import at the top: the Weir sign in and the old screens.
// As each screen is rebuilt here, its pointer is replaced and the old one is deleted from sinajee-Core.jsx.
// =====================================================================================================

// =====================================================================================================
// SIGN IN AND SESSION. Gets people signed in and keeps them signed in: the Microsoft sign in, the session on this device, and who the person is and what they may see.
// =====================================================================================================

// The Microsoft sign in the session is built on.
var MSAL_CLIENT_ID = "508fa949-c2c2-4c9e-898b-e8307bb21612";

var MSAL_TENANT_ID = "95fa685c-466b-4dd2-9b1a-7cdb1f8b3c36";

var MSAL_API_SCOPE = `api://${MSAL_CLIENT_ID}/access_as_user`;

var msalLoaded = null;

async function loadMsal() {
  if (!msalLoaded) {
    msalLoaded = import("@azure/msal-browser").then(async (lib) => {
      const app = new lib.PublicClientApplication({
        auth: { clientId: MSAL_CLIENT_ID, authority: `https://login.microsoftonline.com/${MSAL_TENANT_ID}`, redirectUri: window.location.origin + (window.RSV_API ? "/sandbox" : ""), postLogoutRedirectUri: window.location.origin + (window.RSV_API ? "/sandbox" : ""), navigateToLoginRequestUrl: false },
        cache: { cacheLocation: "localStorage" }
      });
      await app.initialize();
      return { lib, app };
    });
  }
  return msalLoaded;
}

// Desktop sign in opens one small window instead of sending the tab away, so a pinned Safari tab no longer spawns extra tabs. The window comes back to this page, hands the answer to the tab that opened it and closes itself. Phones keep the full page sign in. If the window cannot open, the full page sign in is used.
var SIGNIN_POPUP = (() => {
  try {
    if (typeof window === "undefined") return false;
    for (const raw of [window.location.hash.slice(1), window.location.search.slice(1)]) {
      const st = new URLSearchParams(raw).get("state");
      if (!st) continue;
      const lib = st.split("|")[0].replace(/-/g, "+").replace(/_/g, "/");
      const meta = JSON.parse(atob(lib + "=".repeat((4 - lib.length % 4) % 4))).meta || {};
      if (meta.interactionType === "popup") return true;
    }
  } catch (e) { /* not a sign in window */ }
  return false;
})();

if (SIGNIN_POPUP) import("@azure/msal-browser/redirect-bridge").then((m) => m.broadcastResponseToMainFrame()).catch((e) => console.error("Sign in window failed", e));

var SIGN_IN_REQUEST = { scopes: [MSAL_API_SCOPE], extraScopesToConsent: ["User.Read"], prompt: "select_account" };

// Turns a finished Microsoft sign in into a Reservoir session on this device.
async function sessionBegin(account) {
  const { app } = await loadMsal();
  const t = await app.acquireTokenSilent({ scopes: [MSAL_API_SCOPE], account });
  const res = await fetch(`${FLEET_API_URL}/api/session/start`, { method: "POST", headers: { Authorization: `Bearer ${t.accessToken}`, "Content-Type": "application/json" }, body: JSON.stringify({ ua: navigator.userAgent }) });
  if (!res.ok) throw new Error(`The server answered ${res.status}`);
  const j = await res.json();
  sessionWrite({ token: j.token, name: j.name, email: j.email, tier: j.tier });
  idleWrite(Date.now());
  sleepWrite(false);
}

async function startSignIn() {
  rsvStart();
  const { app } = await loadMsal();
  const desk = typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches;
  if (!desk || pushStandalone()) return app.loginRedirect(SIGN_IN_REQUEST);
  let result;
  try {
    result = await app.loginPopup(SIGN_IN_REQUEST);
  } catch (e) {
    if (/user_cancelled/.test(String(e && e.errorCode || ""))) return;
    return app.loginRedirect(SIGN_IN_REQUEST);
  }
  try {
    await sessionBegin(result.account);
  } catch (e) {
    try { sessionStorage.setItem("reservoirSignInFailed", "1"); } catch (x) { /* ignore */ }
  }
  window.location.reload();
}

// The one place that knows the session is gone. The app registers what to do about it.
var SESSION_DEAD = null;

function watchSession() {
  if (typeof window === "undefined" || !window.fetch || window.__rsvWatch) return;
  window.__rsvWatch = true;
  const real = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const res = await real(input, init);
    if (res.status === 401 && SESSION_DEAD) {
      try {
        const h = init && init.headers || input && input.headers || {};
        const sent = typeof h.get === "function" ? h.get("Authorization") : h.Authorization || h.authorization || "";
        const s = sessionRead();
        if (s && sent === `Bearer ${s.token}`) SESSION_DEAD();
      } catch (e) { /* not a Reservoir call */ }
    }
    return res;
  };
}

// Who is signed in and what they may see. The access list is in the ACCESS section below.
export var EDIT_ACCESS = [];

function applyAccess(tier, name) {
  ACCESS = accessLevelOf(tier) || LOWEST_ACCESS;
  SIGNED_IN_AS = String(name || "").split(" ")[0];
  SEED_USER_NAME = name || "";
  EDIT_ACCESS = hasAccess("Access2") ? [SIGNED_IN_AS] : [];
}

// While View As is on, every call to the Worker carries who to run as. One wrapper here covers every screen without touching each call.
if (typeof window !== "undefined" && window.fetch && !window.__reservoirViewAsFetch) {
  window.__reservoirViewAsFetch = true;
  const realFetch = window.fetch.bind(window);
  window.fetch = (input, init) => {
    try {
      const u = typeof input === "string" ? input : input && input.url || "";
      if (VIEW_AS && u.indexOf(FLEET_API_URL) === 0) {
        const h = new Headers(init && init.headers || (typeof input !== "string" && input && input.headers) || {});
        h.set("X-View-As", encodeURIComponent(JSON.stringify({ n: VIEW_AS.name, e: VIEW_AS.email, t: VIEW_AS.tier })));
        return realFetch(input, { ...init || {}, headers: h });
      }
    } catch (e) { /* fall through to the plain call */ }
    return realFetch(input, init);
  };
}

// =====================================================================================================
// SLEEP AND IDLE TIMER. The tap to unlock screen after 30 minutes without a touch, and the sign out after 30 days without use. The sign out button is in SIGN OUT.
// =====================================================================================================

var SLEEP_AFTER_MS = 30 * 60 * 1000;

var SESSION_LIFE_MS = 30 * 24 * 60 * 60 * 1000;

function sleepRead() {
  try { return localStorage.getItem(SLEEP_KEY) === "1"; } catch (e) { return false; }
}

// Sleep. After 30 minutes without a touch the app shows the tap to unlock screen. The time is kept on the phone as a clock time, so it still counts while the app is closed or frozen in the background. A tap opens the app again where the person was.
function idleRead() {
  try {
    const v = Number(localStorage.getItem(IDLE_KEY) || 0);
    return v > 0 ? v : 0;
  } catch (e) {
    return 0;
  }
}

// The sleep clock. It only runs while the app is hidden or closed: while the app is on screen a steady tick keeps the last active time fresh. After SLEEP_AFTER_MS the tap to unlock screen shows, and after SESSION_LIFE_MS the session is gone.
function useSleepTimer(authStatus, sessionGone, setAsleep) {
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || authStatus !== "in") return void 0;
    let lastWrite = 0;
    const touch = () => {
      if (sleepRead()) return;
      const n = Date.now();
      if (n - lastWrite > 5000) {
        lastWrite = n;
        idleWrite(n);
      }
    };
    const check = () => {
      if (sleepRead()) return;
      const last = idleRead();
      if (!last) return;
      if (Date.now() - last > SESSION_LIFE_MS) { sessionGone(); return; }
      if (Date.now() - last > SLEEP_AFTER_MS) {
        sleepWrite(true);
        setAsleep(true);
      }
    };
    const onBack = () => {
      if (document.visibilityState === "visible") check();
    };
    touch();
    const events = ["pointerdown", "touchstart", "keydown", "scroll", "click"];
    events.forEach((e) => window.addEventListener(e, touch, { passive: true, capture: true }));
    document.addEventListener("visibilitychange", onBack);
    window.addEventListener("focus", onBack);
    window.addEventListener("pageshow", onBack);
    let lastTick = Date.now();
    const tick = () => {
      const n = Date.now();
      const steady = n - lastTick < 30000;
      lastTick = n;
      if (steady && document.visibilityState === "visible" && !sleepRead()) {
        idleWrite(n);
        return;
      }
      check();
    };
    const timer = setInterval(tick, 5000);
    return () => {
      events.forEach((e) => window.removeEventListener(e, touch, { capture: true }));
      document.removeEventListener("visibilitychange", onBack);
      window.removeEventListener("focus", onBack);
      window.removeEventListener("pageshow", onBack);
      clearInterval(timer);
    };
  }, [authStatus]);
}

// =====================================================================================================
// AUTO UPDATE. How a new version reaches an open window, and where the person lands afterwards.
// =====================================================================================================

// Weir stays exactly where the person is through an update: the mailbox and folder are noted as they change, and put back after a reload made for a new version.
function mailKept() {
  try {
    const k = Number(sessionStorage.getItem("rsvMailKeep") || 0);
    if (!k || Date.now() - k > 120000) return null;
    const p = JSON.parse(sessionStorage.getItem("rsvMailPos") || "null");
    return p && p.id ? p : null;
  } catch (e) { return null; }
}

export async function weirUpdateNow() {
  try {
    const res = await fetch(`${window.location.pathname}?chk=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return "error";
    const m = (await res.text()).match(/src="\/?(Reservoir-\d{4}\.\d{2}\.\d{2}-v\d+)\.js"/);
    if (!m) return "error";
    if (m[1] === APP_VERSION) return "current";
    if (UPDATE_STATE.reload) UPDATE_STATE.reload(); else window.location.replace(`${window.location.pathname}?v=${Date.now()}`);
    return "updating";
  } catch (e) { return "error"; }
}

// After an update reload, go back to the home screen the person was on (not always Team Home). Only used within two minutes of the reload.
// Wherever the person is, the screen and its home screen are kept for the life of the tab. A reload of any kind (an update, Command R, a refresh) puts them back exactly there. A new tab or a sign out starts at Team Home.
function whereWasI() {
  try {
    const r = JSON.parse(sessionStorage.getItem("reservoirWhere") || "null");
    // The Personal Home Screen is gone; anyone who was on it, or on a screen opened from it, comes back to the Team Home Screen.
    if (r && typeof r.sc === "string" && r.sc && r.sc !== "signin") return { sc: r.sc === "personal" ? "menu" : r.sc, home: typeof r.home === "string" && r.home && r.home !== "personal" ? r.home : "menu" };
  } catch (e) {
  }
  return null;
}

function resumeScreen() {
  try {
    const st = rsvStart();
    if (st === "mail" && hasAccess("Access2")) return "emailbox";
  } catch (e) {
  }
  const w = whereWasI();
  return w ? w.sc : "menu";
}

// An update reload used to flash: the old screen dropped away to the dark start page and the new one came up bare. Now a cover in the app's own colour fades over the screen first, the next page starts in the same colour, and the new screen fades in from it.
function rsvSoftGo(go) {
  try {
    sessionStorage.setItem("rsvFade", C.bg);
    const v = document.createElement("div");
    v.style.cssText = `position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147483000;background:${C.bg};opacity:0;transition:opacity 0.22s ease;pointer-events:none`;
    document.body.appendChild(v);
    void v.offsetHeight;
    v.style.opacity = "1";
    setTimeout(go, 240);
  } catch (e) { go(); }
}

// Updating is manual or overnight. The only things that reload a window are the Update Now button in an Updates column (it calls UPDATE_STATE.reload) and the midnight reload below. Nothing reloads because a new version exists, because someone landed on a home screen, or because of who is signed in.
function useAutoUpdate() {
  const reload = () => {
    let last = 0;
    try {
      last = Number(sessionStorage.getItem("reservoirUpdateTry") || 0);
    } catch (e) {
    }
    if (Date.now() - last < 8000) return;
    try {
      sessionStorage.setItem("reservoirUpdateTry", String(Date.now()));
    } catch (e) {
    }
    try { sessionStorage.setItem("rsvMailKeep", String(Date.now())); } catch (e) { }
    const go = () => rsvSoftGo(() => window.location.replace(`${window.location.pathname}?v=${Date.now()}`));
    try { fetch(window.location.pathname, { cache: "reload" }).then(go, go); } catch (e) { go(); }
  };
  UPDATE_STATE.reload = reload;
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || typeof window === "undefined") return;
    // One minute past midnight Melbourne time every open window (Reservoir and Weir, in front or in the background) reloads itself, new version or not, and lands on its default page. Once a day: the day is marked before the reload so it can never loop. Anything being written is left alone and caught the next time the window comes to the front.
    const midnightForce = () => {
      try {
        const p0 = new Intl.DateTimeFormat("en-GB", { timeZone: "Australia/Melbourne", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
        const gg = (k) => Number((p0.find((x) => x.type === k) || {}).value || 0) % 24;
        if (gg("hour") * 60 + gg("minute") < 1) return;
        const day = new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Melbourne" });
        if (localStorage.getItem("rsvMidnight") === day) return;
        if (document.querySelector('[contenteditable="true"]')) return;
        localStorage.setItem("rsvMidnight", day);
        try { sessionStorage.removeItem("reservoirWhere"); } catch (e) { }
        const go = () => window.location.replace(`${window.location.pathname}?v=${Date.now()}`);
        try { fetch(window.location.pathname, { cache: "reload" }).then(go, go); } catch (e) { go(); }
      } catch (e) { }
    };
    try { localStorage.setItem("rsvMidnight", new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Melbourne" })); } catch (e) { }
    let mid = 0;
    const armMidnight = () => {
      const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Australia/Melbourne", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(new Date());
      const g = (k) => Number((p.find((x) => x.type === k) || {}).value || 0) % 24;
      const secs = 86400 - (g("hour") * 3600 + g("minute") * 60 + g("second")) + 60;
      mid = setTimeout(() => { midnightForce(); armMidnight(); }, Math.max(60, secs) * 1000);
    };
    armMidnight();
    const onVisible = () => { if (document.visibilityState === "visible") midnightForce(); };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearTimeout(mid);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
}

// =====================================================================================================
// DEVICE SETUP. Allowing notifications on this device: the push helpers, what is remembered once setup is done, and the steps. The screens themselves are in SIGN IN SCREENS, below.
// =====================================================================================================

// Push notifications on this phone. Needs the app saved to the home screen on iPhone. The service worker (sw.js) shows the notification; the worker sends it.
export var PUSH_B64 = (s) => { const p = String(s || "").replace(/-/g, "+").replace(/_/g, "/"); const bin = atob(p + "=".repeat((4 - p.length % 4) % 4)); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; };

var pushStandalone = () => { try { return !!(window.navigator.standalone || window.matchMedia && window.matchMedia("(display-mode: standalone)").matches); } catch (e) { return false; } };

export var pushSupported = () => typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

var PUSH_FAILED = false;

var pushIsAndroid = () => /Android/i.test(navigator.userAgent || "");

// Android cannot be asked whether its own notification switch is on, so on every open the app registers this phone again if it is missing, then asks the Worker for a silent test push that the service worker has to confirm. No confirmation means the phone is not receiving.
async function pushLaunchCheck() {
  try {
    if (PREVIEW_BYPASS_AUTH || onDesktopNow() || !pushSupported() || Notification.permission !== "granted") return true;
    const reg = await pushRegistration();
    let sub = await reg.pushManager.getSubscription();
    const send = async () => { await profileApi("/api/push/subscribe", { method: "POST", body: JSON.stringify({ subscription: sub.toJSON(), ua: navigator.userAgent, mode: pushTierMode(), app: rsvStart() || "main" }) }); };
    const fresh = async () => { const { key } = await profileApi("/api/push/key"); sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: PUSH_B64(key) }); await send(); };
    if (!sub) await fresh();
    else { const st = await profileApi(`/api/push/status?endpoint=${encodeURIComponent(sub.endpoint)}`); if (!st || !st.subscribed) await send(); }
    const tryTest = (ep) => new Promise((done) => {
      const id = String(Date.now()) + Math.random().toString(36).slice(2, 7);
      let fin = false;
      const end = (v) => { if (fin) return; fin = true; navigator.serviceWorker.removeEventListener("message", on); clearTimeout(t); done(v); };
      const on = (ev) => { if (ev.data && ev.data.type === "push-ack" && ev.data.id === id) end(true); };
      navigator.serviceWorker.addEventListener("message", on);
      const t = setTimeout(() => end(false), 12000);
      profileApi("/api/push/test", { method: "POST", body: JSON.stringify({ endpoint: ep, silent: true, id }) }).then((r) => { if (r && r.silent && r.sent === 0) end(false); }).catch(() => end(true));
    });
    let ok = await tryTest(sub.endpoint);
    if (!ok) { try { await sub.unsubscribe(); } catch (e) { /* ignore */ } await fresh(); ok = await tryTest(sub.endpoint); }
    return ok;
  } catch (e) { return true; }
}

var pushIsIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent || "") || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;

export async function pushRegistration() {
  const reg = await navigator.serviceWorker.register("sw.js");
  await navigator.serviceWorker.ready;
  return reg;
}

// The access level sets the push hours: Access3 7:00am to 4:30pm weekdays, Access2 6:00am to 6:00pm, Access1 and above all hours.
function pushTierMode() { return "default"; }

function usePush() {
  const [state, setState] = useState({ status: PREVIEW_BYPASS_AUTH ? "off" : "loading", note: "" });
  const set = (status, note = "") => setState({ status, note });
  const [mode, setMode] = useState(pushTierMode());
  const [biz, setBiz] = useState(BIZ_HOURS);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
    profileApi("/api/push/business").then((b) => { if (b && b.start && b.end) { BIZ_HOURS = { start: b.start, end: b.end }; setBiz(BIZ_HOURS); } }).catch(() => {});
    let alive = true;
    (async () => {
      if (!pushSupported()) { if (alive) set(pushIsIos() && !pushStandalone() ? "needinstall" : "unsupported", "This phone or browser does not offer push here"); return; }
      try {
        const reg = await pushRegistration();
        const sub = await reg.pushManager.getSubscription();
        if (!alive) return;
        if (Notification.permission === "denied") set("denied");
        else if (sub) {
          const st = await profileApi(`/api/push/status?endpoint=${encodeURIComponent(sub.endpoint)}`);
          if (!alive) return;
          if (st && st.subscribed) { setMode(st.mode || pushTierMode()); set("on"); }
          else { await profileApi("/api/push/subscribe", { method: "POST", body: JSON.stringify({ subscription: sub.toJSON(), ua: navigator.userAgent, mode: pushTierMode(), app: rsvStart() || "main" }) }); if (alive) set("on"); }
        } else set("off");
      } catch (e) { if (alive) set("unsupported", String(e && e.message || e).slice(0, 120)); }
    })();
    return () => { alive = false; };
  }, []);
  // Turn On asks the iPhone for permission straight from the tap, then switches push on at business hours. Change hours is the second card.
  const enableRef = useRef(null);
  const enable = () => {
    if (!enableRef.current) enableRef.current = enableNow().finally(() => { enableRef.current = null; });
    return enableRef.current;
  };
  const enableNow = async () => {
    if (PREVIEW_BYPASS_AUTH) { setMode(pushTierMode()); set("on"); return; }
    set("busy");
    try {
      const perm = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
      if (perm !== "granted") { set("off", "Push was not allowed"); return; }
      const reg = await pushRegistration();
      const { key } = await profileApi("/api/push/key");
      const sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: PUSH_B64(key) });
      await profileApi("/api/push/subscribe", { method: "POST", body: JSON.stringify({ subscription: sub.toJSON(), ua: navigator.userAgent, mode: pushTierMode(), app: rsvStart() || "main" }) });
      setMode(pushTierMode());
      set("on");
    } catch (e) { set("off", "That did not work, try again"); }
  };
  const changeHours = async (pick) => {
    if (PREVIEW_BYPASS_AUTH) { setMode(pick); return; }
    try {
      const reg = await pushRegistration();
      const sub = await reg.pushManager.getSubscription();
      if (!sub) return;
      await profileApi("/api/push/hours", { method: "POST", body: JSON.stringify({ endpoint: sub.endpoint, mode: pick }) });
      setMode(pick);
    } catch (e) { set("on", "That did not work, try again"); }
  };
  const disable = async () => {
    if (PREVIEW_BYPASS_AUTH) { set("off"); return; }
    set("busy");
    try {
      const reg = await pushRegistration();
      const sub = await reg.pushManager.getSubscription();
      if (sub) { await profileApi("/api/push/unsubscribe", { method: "POST", body: JSON.stringify({ endpoint: sub.endpoint }) }); await sub.unsubscribe(); }
      set("off");
    } catch (e) { set("on", "That did not work, try again"); }
  };
  const test = async () => {
    if (PREVIEW_BYPASS_AUTH) { set("on", "Test sent"); return; }
    try { const r = await profileApi("/api/push/test", { method: "POST", body: "{}" }); set("on", r && r.sent > 0 ? "Test sent" : "No push went out, turn it off and on again"); }
    catch (e) { set("on", "Test failed"); }
  };
  return { ...state, mode, biz, enable, changeHours, disable, test };
}

var ONBOARD_VERSION = "2";

var ONBOARD_KEY = "reservoir-onboard";

function onboardDone() { try { return localStorage.getItem(ONBOARD_KEY) === ONBOARD_VERSION; } catch (e) { return false; } }

var onDesktopNow = () => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches;

// Tracks the desktop test as the window changes (same test as onDesktopNow).
export function useDesktop() {
  // Weir Mail is its own app: tablets get the same three pane layout as the desktop. Everything else keeps the desktop test.
  const q = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
  const get = () => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(q).matches;
  const [on, setOn] = useState(get);
  useEffect(() => {
    if (!window.matchMedia) return void 0;
    const m = window.matchMedia(q);
    const h = () => setOn(m.matches);
    if (m.addEventListener) m.addEventListener("change", h);
    else m.addListener(h);
    h();
    return () => {
      if (m.removeEventListener) m.removeEventListener("change", h);
      else m.removeListener(h);
    };
  }, []);
  return on;
}

var pushBlocked = () => (!onDesktopNow() || rsvStart() === "mail") && pushSupported() && (Notification.permission !== "granted" || PUSH_FAILED);

function onboardMark() { try { localStorage.setItem(ONBOARD_KEY, ONBOARD_VERSION); } catch (e) { /* ignore */ } }

// Whether device setup is done on this device. Setup shows again when notifications get switched off or stop reaching the phone.
function useDeviceSetupDone(authStatus) {
  const [onboarded, setOnboarded] = useState(() => PREVIEW_BYPASS_AUTH || onboardDone() && !pushBlocked());
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
    const check = () => { if (document.visibilityState === "visible" && pushBlocked()) setOnboarded(false); };
    document.addEventListener("visibilitychange", check);
    window.addEventListener("focus", check);
    return () => { document.removeEventListener("visibilitychange", check); window.removeEventListener("focus", check); };
  }, []);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !pushIsAndroid() || authStatus !== "in" || !onboarded) return void 0;
    let last = 0, alive = true;
    const run = () => {
      if (document.visibilityState !== "visible" || Date.now() - last < 300000) return;
      last = Date.now();
      pushLaunchCheck().then((g) => { if (alive && !g) { PUSH_FAILED = true; setOnboarded(false); } });
    };
    run();
    document.addEventListener("visibilitychange", run);
    return () => { alive = false; document.removeEventListener("visibilitychange", run); };
  }, [authStatus, onboarded]);
  return [onboarded, setOnboarded];
}

// The steps of device setup: which one shows, whether it is done, and what the tap does. Setup is one step, allow notifications on a phone or the installed app. Shown once per device for each ONBOARD_VERSION. Raise the version to show it to everyone again.
function useDeviceSetup(onDone) {
  const push = usePush();
  const [steps, setSteps] = useState(null);
  const [i, setI] = useState(0);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  useEffect(() => {
    let live = true;
    (async () => {
      const list = [];
      const fresh = !onboardDone();
      if ((!onDesktopNow() || rsvStart() === "mail") && pushSupported() && (fresh || PUSH_FAILED || Notification.permission !== "granted")) list.push("push");
      if (!live) return;
      if (!list.length) { onboardMark(); onDone(); return; }
      setSteps(list);
    })();
    return () => { live = false; };
  }, []);
  const step = steps ? steps[i] : "";
  const [, setTick] = useState(0);
  const denied = step === "push" && typeof Notification !== "undefined" && Notification.permission === "denied";
  const ok = step === "push" ? push.status === "on" && typeof Notification !== "undefined" && Notification.permission === "granted" && !PUSH_FAILED : false;
  useEffect(() => {
    const back = () => {
      if (document.visibilityState !== "visible") return;
      setTick((t) => t + 1);
      if (typeof Notification !== "undefined" && Notification.permission === "granted" && push.status !== "on" && push.status !== "busy") push.enable(); if (PUSH_FAILED && typeof Notification !== "undefined" && Notification.permission === "granted") pushLaunchCheck().then((g) => { if (g) { PUSH_FAILED = false; setTick((t) => t + 1); } });
    };
    document.addEventListener("visibilitychange", back);
    window.addEventListener("focus", back);
    return () => { document.removeEventListener("visibilitychange", back); window.removeEventListener("focus", back); };
  }, [push.status]);
  const next = () => { setNote(""); if (!steps || i + 1 >= steps.length) { onboardMark(); onDone(); } else setI(i + 1); };
  useEffect(() => {
    if (!ok || !steps) return void 0;
    const t = setTimeout(next, 3000);
    return () => clearTimeout(t);
  }, [ok, i]);
  const tap = async () => {
    if (ok || busy) return;
    setBusy(true);
    setNote("");
    if (step === "push") {
      await push.enable();
      if (PUSH_FAILED && typeof Notification !== "undefined" && Notification.permission === "granted") { const g = await pushLaunchCheck(); if (g) PUSH_FAILED = false; else setNote("Reservoir still cannot reach this phone. Check the settings above, then tap the shield again."); }
      setTick((t) => t + 1);
    }
    setBusy(false);
  };
  return { ready: !!steps, step, ok, denied, busy, note, failed: PUSH_FAILED, tap };
}

// =====================================================================================================
// SIGN IN SCREENS. The four Little Black Dress screens: sign in, turn on notifications, notifications blocked and tap to unlock. Phone and desktop share them.
// =====================================================================================================

// The one sign in screen layout: logo, two line headline, then the action button under it.
function SignInCard({ words, action, lines }) {
  const bigScreen = useDesktop();
  const card = jsxs("div", { className: "sx lbd-screen-background", style: { position: "relative", flexGrow: 1, minHeight: 0, width: "100%", overflow: "hidden", display: "flex", flexDirection: "column" }, children: [
    jsxs("div", { style: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", marginTop: bigScreen ? 66 : 149, marginBottom: bigScreen ? 0 : 105, paddingBottom: (bigScreen ? 48 : 81) + 94, boxSizing: "border-box" }, children: [
      jsx(iconLibrary("Reservoir Business Logo"), { size: 96, role: "img", "aria-label": "Reservoir", style: { display: "block", marginBottom: 40 } }),
      jsxs("div", { className: "lbd-signin-title", style: { position: "relative", lineHeight: 1, color: "#fff", textAlign: "center" }, children: [
        words,
        lines,
        !action ? null : jsx("div", { className: "lbd-signin-action", children: action })
      ] })
    ] })
  ] });
  return card;
}

// =====================================================================================================
// FLIP TILES. The flip number tiles for date of birth, age and time with DFP, phone and computer. Each screen
// only lays the tiles out. Styles: lbd-desktop.css, FLIP TILES.
// =====================================================================================================
// Time since a start date, counted from 7:30am on the day they commenced: years, months, days, hours and minutes.
export function tenureParts(iso, startH = 7, startM = 30, endAt = null) {
  const a0 = parseISO(iso);
  if (!a0 || isNaN(a0.getTime())) return null;
  const a = new Date(a0.getFullYear(), a0.getMonth(), a0.getDate(), startH, startM);
  const t = endAt && endAt < new Date() ? endAt : new Date();
  if (t < a) return null;
  let y = t.getFullYear() - a.getFullYear();
  let m = t.getMonth() - a.getMonth();
  let d = t.getDate() - a.getDate();
  let h = t.getHours() - a.getHours();
  let n = t.getMinutes() - a.getMinutes();
  if (n < 0) {
    n += 60;
    h -= 1;
  }
  if (h < 0) {
    h += 24;
    d -= 1;
  }
  if (d < 0) {
    m -= 1;
    d += new Date(t.getFullYear(), t.getMonth(), 0).getDate();
  }
  if (m < 0) {
    y -= 1;
    m += 12;
  }
  return { y, m, d, h, n, s: t.getSeconds() };
}

const ALIVE_WORDS = [null, "Days Alive", "Hours Alive", "Minutes Alive"];

function birthMoment(iso, birthTime) {
  const b = parseISO(iso);
  if (!b || isNaN(b.getTime())) return null;
  const t = /^(\d{2}):(\d{2})$/.exec(birthTime || "");
  return { date: b, timed: !!t, at: t ? new Date(b.getFullYear(), b.getMonth(), b.getDate(), Number(t[1]), Number(t[2]), 0) : b };
}

function ageParts(iso, birthTime) {
  const bm = birthMoment(iso, birthTime);
  if (!bm) return null;
  const now = new Date();
  const to = bm.timed ? now : new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (to < bm.at) return null;
  let y = to.getFullYear() - bm.at.getFullYear();
  let m = to.getMonth() - bm.at.getMonth();
  let d = to.getDate() - bm.at.getDate();
  let h = bm.timed ? to.getHours() - bm.at.getHours() : 0;
  let n = bm.timed ? to.getMinutes() - bm.at.getMinutes() : 0;
  let sec = bm.timed ? to.getSeconds() - bm.at.getSeconds() : 0;
  if (sec < 0) { sec += 60; n -= 1; }
  if (n < 0) { n += 60; h -= 1; }
  if (h < 0) { h += 24; d -= 1; }
  if (d < 0) {
    m -= 1;
    d += new Date(to.getFullYear(), to.getMonth(), 0).getDate();
  }
  if (m < 0) {
    y -= 1;
    m += 12;
  }
  return { y, m, d, h, n, s: sec, timed: bm.timed, days: Math.floor((to - bm.at) / 864e5), hoursAlive: Math.floor((now - bm.at) / 36e5), minsAlive: Math.floor((now - bm.at) / 6e4) };
}

// The live numbers behind the age and time with DFP tiles: the parts, the view the person has tapped round to, and the tiles that view shows.
export function useFlipState({ iso, startH = 7, startM = 30, age, birthTime }) {
  const calc = () => age ? ageParts(iso, birthTime) : tenureParts(iso, startH, startM);
  const [p, setP] = useState(calc);
  const [view, setView] = useState(0);
  const next = () => setView((v) => (v + 1) % 4);
  const totalDays = view > 0;
  const live = !age || !!birthTime;
  useEffect(() => {
    setP(calc());
    const id = setInterval(() => setP(calc()), live ? 500 : 60000);
    return () => clearInterval(id);
  }, [iso, startH, startM, age, birthTime]);
  const base = p && age ? [[p.y, "Years"], [p.m, "Months"], [p.d, "Days"], ...(p.timed ? [[p.h, "Hours"], [p.n, "Minutes"], [p.s, "Seconds"]] : [])] : [];
  const tiles = p ? age ? totalDays ? String([null, p.days, p.hoursAlive, p.minsAlive][view]).split("").map((ch, i, all) => [Number(ch), "", `${all.length - i}`]) : base : [[p.y, "Years"], [p.m, "Months"], [p.d, "Days"], [p.h, "Hours"], [p.n, "Minutes"], [p.s, "Seconds"]] : [];
  return { p, view, next, totalDays, tiles, aliveWord: ALIVE_WORDS[view] };
}

// One flip tile: the number on a hinged card that turns over when it changes. digit shows a single figure without a
// leading zero; final marks a count that has stopped. The looks are the .dfp-flip rules in lbd-desktop.css.
export function FlipTile({ value, label, digit, final, className, labelClass }) {
  const text = digit ? String(value) : String(value).padStart(2, "0");
  const [shown, setShown] = useState(text);
  const [prev, setPrev] = useState(null);
  useEffect(() => {
    if (text === shown) return void 0;
    setPrev(shown);
    setShown(text);
    const id = setTimeout(() => setPrev(null), 650);
    return () => clearTimeout(id);
  }, [text]);
  const face = (v) => jsx("span", { className: "dfp-flip-num", children: v });
  return jsxs("div", { className, children: [
    jsxs("div", { className: final ? "dfp-flip xfinal" : "dfp-flip", role: "img", "aria-label": `${Number(text)} ${label}`, children: [
      jsx("div", { className: "dfp-flip-half dfp-flip-top", children: face(shown) }),
      jsx("div", { className: "dfp-flip-half dfp-flip-bot", children: face(prev !== null ? prev : shown) }),
      prev !== null && jsx("div", { className: "dfp-flip-flap dfp-flip-front", children: face(prev) }, `f${shown}`),
      prev !== null && jsx("div", { className: "dfp-flip-flap dfp-flip-back", children: face(shown) }, `b${shown}`)
    ] }),
    label ? jsx("div", { className: labelClass, children: label }) : null
  ] });
}


// The sign in screen. When the phone wakes from sleep the same screen comes back with the unlock icon in place of the Sign In button.
function SignIn({ onSignIn, onUnlock }) {
  const words = ["Jump into", jsx("br", { key: "br" }), "the ", jsx("span", { key: "orange", style: { color: C.orange }, children: "Reservoir." })];
  const action = onUnlock
    ? jsx("button", { type: "button", className: "abtn lbd-signin-btn icon-only unlock", "aria-label": "Tap to unlock", onClick: onUnlock, children: jsx(iconLibrary("lock-open"), {}) })
    : jsxs("button", { type: "button", className: "abtn lbd-signin-btn", onClick: onSignIn, children: [
        jsx(iconLibrary("Microsoft"), { "aria-hidden": "true" }),
        jsx("span", { className: "lbd-signin-btn-label", children: "Sign In" })
      ] });
  return jsx(SignInCard, { words, action });
}

// =====================================================================================================
// SIGN IN SCREEN SWITCH. Which sign in screen shows, for signed out, asleep, refused and failed. There is no
// other sign in message screen: anything that goes wrong comes back to the Microsoft sign in button.
// =====================================================================================================
function SignInScreen({ onSignIn, onUnlock }) {
  return rsvStart() === "mail" ? jsx(WeirSignIn, { onSignIn, onUnlock }) : jsx(SignIn, { onSignIn, onUnlock });
}

// The sign in screen on its own, over the whole app.
export const signInCover = (props) => jsx("div", { style: { position: "fixed", inset: 0, zIndex: 100, display: "flex", flexDirection: "column", fontFamily: FONT }, children: jsx(SignInScreen, props) });

// The turn on notifications screen, shown once the Microsoft sign in has happened. Same screen as the sign in, with the bell action button in place of the Sign In button. The bell is red until notifications are on, then turns green, and the screen moves on by itself. The steps and the tap are in useDeviceSetup.
function TurnOnNotificationsScreen({ onDone }) {
  const { ready, ok, denied, busy, tap } = useDeviceSetup(onDone);
  const words = ["Turn on", jsx("br", { key: "br" }), jsx("span", { key: "orange", style: { color: C.orange }, children: "Notifications." })];
  const action = ready ? jsx("button", { type: "button", className: ok ? "abtn lbd-signin-btn icon-only on" : "abtn lbd-signin-btn icon-only off", "aria-label": ok ? "Notifications on" : "Turn on notifications", disabled: busy, onClick: tap, children: jsx(iconLibrary("bell"), {}) }) : null;
  return denied ? jsx(NotificationsBlockedScreen, { busy, tap }) : jsx(SignInCard, { words, action });
}

// The notifications blocked screen, shown instead of the turn on notifications screen when notifications are turned off in the phone settings. A copy of that screen with two lines of text in the space between the headline and the action button, which stays where it is, and the same bell, red until notifications are on and then green.
function NotificationsBlockedScreen({ busy, tap }) {
  const words = ["Turn on", jsx("br", { key: "br" }), jsx("span", { key: "orange", style: { color: C.orange }, children: "Notifications." })];
  const lines = jsxs("div", { className: "lbd-signin-lines", children: [
    jsx("p", { children: "Notifications are blocked in your phone settings." }),
    jsx("p", { children: "Turn them on there to continue with Reservoir." })
  ] });
  const action = jsx("button", { type: "button", className: "abtn lbd-signin-btn icon-only off", "aria-label": "Notifications blocked", disabled: busy, onClick: tap, children: jsx(iconLibrary("bell"), {}) });
  return jsx(SignInCard, { words, lines, action });
}

// =====================================================================================================
// HOLIDAY LOCKOUT. To open Reservoir to everyone on 05.01.2027, set HOLIDAY_LOCKOUT to false. Nothing else changes.
// =====================================================================================================

// While this is true, everyone except Tayler and Andrey sees the coming soon screen after signing in.
var HOLIDAY_LOCKOUT = true;
const HOLIDAY_ALLOWED = ["Tayler", "Andrey"];
const holidayLocked = (auth) => HOLIDAY_LOCKOUT && auth.status === "in" && !HOLIDAY_ALLOWED.includes(String(auth.name || "").split(" ")[0]);

function ComingSoon() {
  return jsx("div", { className: "sx lbd-hold", children: jsxs("div", { className: "lbd-hold-col", children: [
    jsxs("section", { className: "dashboard-header-bar", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsxs("div", { className: "lbd-hold-brand", children: [jsx(iconLibrary("Reservoir Business Logo"), { className: "lbd-hold-logo", size: 44 }), jsx("h1", { children: "Reservoir" })] })] }),
    jsxs("section", { className: "surface lbd-blank-card lbd-hold-msg", children: [
      jsx("p", { children: "The brand new Reservoir is coming 05.01.2027." }),
      jsx("p", { children: "In the meantime, if you need anything from Reservoir, please reach out to Tayler via Teams." })
    ] })
  ] }) });
}

// =====================================================================================================
// PART 1A, FOUNDATIONS.
// The shared basics the Little Black Dress code stands on.
// Each block carries its original position in the old file order. They are to be tidied and renamed when the ledger reaches them.
// =====================================================================================================

// =====================================================================================================
// FOUNDATIONS A. Registry, JSX helpers, colours, type sizes, card styles, component ids, app version and logo.
// =====================================================================================================
// Shared registry. Each component file adds the names the main app needs, then the build starts the app.
export var RSV = {};


export function jsx(type, props, key) {
  const { children, ...rest } = props || {};
  if (key !== undefined) rest.key = key;
  return React.createElement(type, rest, children);
}

export function jsxs(type, props, key) {
  const { children, ...rest } = props || {};
  if (key !== undefined) rest.key = key;
  return React.createElement(type, rest, ...(Array.isArray(children) ? children : [children]));
}


var PROPER_MINOR = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "from", "in", "nor", "of", "on", "or", "per", "the", "to", "up", "vs", "with"]);

export function properCase(text) {
  return typeof text === "string" ? text.replace(/(^|\s)([a-z])([A-Za-z]*)/g, (m, space, letter, rest, offset) => (offset > 0 && PROPER_MINOR.has(letter + rest) ? m : space + letter.toUpperCase() + rest)) : text;
}


// ---- COMPONENT IDS ----
// The one list of component ids. A component is a department that has its own screen and its own place in the menu. The id is the same as the label. Every place that names a component (the menu, the footer, the router, the alert lines, the dark screens) reads from here, so a new component is added once.
export var CID = {
  home: "home",
  operations: "operations",
  boardroom: "boardroom",
  ops: "ops",
  support: "support",
  finance: "finance",
  culture: "culture",
  dt: "DT",
  sinajee: "sinajee",
  quality: "quality",
  phone: "phone"
};

export var APP_VERSION = "Full-Reservoir-2026.12.01-v14";

// =====================================================================================================
// FOUNDATIONS B. Icons and the basic layout constants (the icon library loader, Bootstrap style icons, footer, tile and screen column sizes).
// =====================================================================================================


// Global settings. Everything below reads these values.
// ICON.stroke is the one global line weight. Every icon in the app (Lucide, duo, hand drawn) takes its stroke width from here.
// Global checkbox style. Every checkbox in the app is this size, no exceptions. Any new checkbox uses the Checkbox component, which reads this.
export var ICON = { size: 18, stroke: 1.5 };


// Icon library. Every Little Black Dress icon is one SVG file in source/Reservoir Icons, named by its job (home, Plus, Droplets...). A screen asks for an icon by that name with iconLibrary("Droplets") and never draws one or imports one from Lucide. The build copies the files into the bundle. To change an icon everywhere, replace its file and build.
const LIB_COMPONENTS = {};
// Every icon name in the library, A to Z. These are also the file names in source/Reservoir Icons (name.svg).
// The picture inside a library icon that is a raster logo wrapped in an SVG (DFP, Samios...), as its data address. Only for raw SVG text that cannot hold a component (the card game card faces).
export const iconLibraryPicture = (name) => { const m = /<image[^>]*\shref="([^"]+)"/.exec(ICON_FILES[name] || ""); return m ? m[1] : ""; };
export const iconLibraryNames = () => Object.keys(ICON_FILES).sort((x, y) => x.localeCompare(y, "en-AU", { sensitivity: "base" }));
export const iconLibrary = (name) => {
  if (LIB_COMPONENTS[name]) return LIB_COMPONENTS[name];
  const file = ICON_FILES[name] || ICON_FILES.Square, m = /^<svg([^>]*)>([\s\S]*)<\/svg>\s*$/.exec(file);
  const at = (k) => { const r = new RegExp("\\s" + k + '="([^"]*)"').exec(m[1]); return r ? r[1] : void 0; };
  const base = { cls: at("class"), w: at("width"), viewBox: at("viewBox"), fill: at("fill"), stroke: at("stroke"), sw: at("stroke-width"), cap: at("stroke-linecap"), join: at("stroke-linejoin") };
  const C = ({ size = base.w, strokeWidth, absoluteStrokeWidth, className, ...rest }) => {
    const sw = strokeWidth != null ? strokeWidth : base.sw;
    return jsx("svg", { width: size, height: size, viewBox: base.viewBox, fill: base.fill, stroke: base.stroke, strokeWidth: sw != null && absoluteStrokeWidth ? Number(sw) * 24 / Number(size || 24) : sw, strokeLinecap: base.cap, strokeLinejoin: base.join, className: [base.cls, className].filter(Boolean).join(" ") || void 0, "aria-hidden": "true", ...rest, dangerouslySetInnerHTML: { __html: m[2] } });
  };
  C.displayName = "Icon " + name;
  return (LIB_COMPONENTS[name] = C);
};


// =====================================================================================================
// FOUNDATIONS C. Date helpers, public holidays, status chips, tile header, business hours and policy hit counts.
// =====================================================================================================

// Search over the document titles and the text inside them. One hook and one box for Policies and the Handbook, so both screens behave the same.

export var MON_FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function addDays(d, n) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
}

export function isoKeyOf(d) {
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

export function fmtDMY(d) {
  return `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()}`;
}


// The one list of public holidays Reservoir works from. It lives in the database and only confirmed dates are here. Leave, timesheets and pay all read it.
var HOLIDAYS = {};

// An additional day is stored with the reason spelled out ("Additional day (Boxing Day falls on a Saturday)"). On every screen only what the day is for stays in the brackets.
export const holidayShort = (name) => String(name || "").replace(/^(Additional day) \((.+?) falls on a (?:Saturday|Sunday)\)$/i, "$1 ($2)");

export function loadHolidays() {
  return profileApi("/api/holidays").then((j) => {
    if (j && j.days) HOLIDAYS = Object.fromEntries(Object.entries(j.days).map(([d, n]) => [d, holidayShort(n)]));
    return j && Number(j.unconfirmed) || 0;
  });
}

export function publicHolidayName(dateKey) {
  return HOLIDAYS[dateKey] || null;
}

// A person who is not eligible for public holidays (a casual, recorded in the database) has no holiday on their timesheet. The core sets this at sign in, when it reads their pay details.
var NO_PUBLIC_HOLIDAYS = false;
export function setNoPublicHolidays(v) {
  NO_PUBLIC_HOLIDAYS = !!v;
}
export function timesheetHoliday(dateKey) {
  return NO_PUBLIC_HOLIDAYS ? null : publicHolidayName(dateKey);
}

// BUSINESS DAYS: a business day for a person is not a weekend, not a Victorian public holiday and not a day they are away (approved leave, trade school or the trade break). who is the person a task is assigned to. A task assigned to nobody belongs to the component, so it follows whoever is signed in and looking at it. The away list is loaded by the task code further down.
var TASK_AWAY = [];
const firstName = (n) => String(n || "").trim().split(/\s+/)[0].toLowerCase();
export function isBusinessDay(iso, who) {
  const g = parseISO(iso).getDay();
  if (g === 0 || g === 6 || publicHolidayName(iso)) return false;
  const name = firstName(who || SIGNED_IN_AS);
  return !TASK_AWAY.some((a) => iso >= a.from && iso <= a.to && a.names.includes(name));
}
// The one next working day function: the day itself if it is a business day for that person, otherwise their next one.
export function nextBusinessDay(iso, who) {
  if (!iso) return iso;
  let d = parseISO(iso);
  if (!d || isNaN(d.getTime())) return iso;
  for (let i = 0; i < 400 && !isBusinessDay(isoKeyOf(d), who); i++) d = addDays(d, 1);
  return isoKeyOf(d);
}
// The date an open task falls due: its own date moved to the person's next business day. A task already past that day waits for their next day here if today is not one.
// The Expense Transfer is the other way round on a public holiday: it funds the bills that come out next, so it moves back to the business day before the holiday and stays there until it is done.
export function taskDueOn(due, who, today, title) {
  if (publicHolidayName(due) && /expense transfer\s*$/i.test(String(title || ""))) return previousBusinessDay(due, who);
  const on = nextBusinessDay(due, who);
  return on && on < today && !isBusinessDay(today, who) ? nextBusinessDay(today, who) : on;
}
// The last business day for that person before the date given.
export function previousBusinessDay(iso, who) {
  let d = addDays(parseISO(iso), -1);
  for (let i = 0; i < 400 && !isBusinessDay(isoKeyOf(d), who); i++) d = addDays(d, -1);
  return isoKeyOf(d);
}

var ANNUAL_LEAVE_BALANCE_HOURS = 106.4;


var BIZ_HOURS = { start: "07:30", end: "16:00" };

function bizClock(t) { const m = /^(\d{1,2}):(\d{2})$/.exec(String(t || "")); if (!m) return ""; const h = Number(m[1]); return `${h % 12 || 12}:${m[2]}${h < 12 ? "am" : "pm"}`; }

// =====================================================================================================
// FOUNDATIONS D. Worker call helpers, document viewer, leave data and leave helpers, and the shared picture backgrounds.
// =====================================================================================================


// THE ONE WORKER CALL: sends the request to the Worker with the signed in token and, when the Worker refuses, throws its error text (the error and its detail, or the status). profileApi and workerApi below, and every screen that wants the raw reply, call this.
export async function polFetch(path, init) {
  const token = await getApiToken();
  const res = await fetch(`${FLEET_API_URL}${path}`, { ...init, headers: { Authorization: `Bearer ${token}`, ...(init && init.headers || {}) } });
  if (!res.ok) {
    let why = "";
    try {
      const j = await res.json();
      why = [j.error, j.detail].filter(Boolean).join(" ");
    } catch (e) {
    }
    throw new Error(why || `The server answered ${res.status}`);
  }
  return res;
}


export var LEAVE_TYPES = {
  annual: { label: "Annual Leave", dayType: "annual_leave" },
  personal: { label: "Personal/Carer's Leave", dayType: "personal_leave" },
  compassionate: { label: "Compassionate Leave (Unpaid)", dayType: "" }
};

var LEAVE_SEED = [
  { id: "lv1", type: "annual", from: "2026-11-30", to: "2026-12-04", status: "pending" },
  { id: "lv2", type: "personal", from: "2026-10-07", to: "2026-10-07", status: "approved" },
  { id: "lv3", type: "annual", from: "2026-10-12", to: "2026-10-16", status: "approved" },
  { id: "lv4", type: "annual", from: "2026-08-24", to: "2026-08-28", status: "approved" },
  { id: "lv5", type: "annual", from: "2026-08-10", to: "2026-08-14", status: "approved" }
];

// The name for a leave item or a leave request. Annual and personal have fixed names, any other Xero leave type shows the name Xero gave it.
export function leaveLabel(x) {
  const t = x && (x.type || x.leaveType);
  return LEAVE_TYPES[t] ? LEAVE_TYPES[t].label : x && x.typeName || "Leave";
}

// ---- Leave data. Live, every call goes to the Worker (D1). In the preview an in memory copy stands in, shaped like the Worker's answers. ----
// Preview only: names pretending to have no leave template in Xero, so the hidden Leave tile can be seen.
var LEAVE_SIM_NONE = ["Andrew Wowk", "Andrey Vinogradnik"];

var leaveSim = { items: LEAVE_SEED.map((l) => ({ id: l.id, name: "Tayler Reid", type: l.type, typeName: LEAVE_TYPES[l.type].label, from: l.from, to: l.to, status: l.status, cancelRequested: false, editRequested: false, newType: "", newFrom: "", newTo: "", createdAt: `${todayISO()} 09:00:00`, source: "reservoir" })), seq: 0 };

function leaveSimClash(name, from, to, exceptId) {
  return leaveSim.items.some((x) => x.name === name && x.id !== exceptId && (x.status === "pending" || x.status === "approved") && x.from <= to && x.to >= from);
}
export var leaveApi = {
  me() {
    if (!PREVIEW_BYPASS_AUTH) return profileApi("/api/leave/me");
    return Promise.resolve({ balance: { found: true, hasLeave: !LEAVE_SIM_NONE.includes(SEED_USER_NAME), annualHours: ANNUAL_LEAVE_BALANCE_HOURS, personalHours: 38 }, items: leaveSim.items.filter((x) => x.name === SEED_USER_NAME && (x.status === "pending" || x.status === "approved")).map((x) => ({ ...x })), calendar: leaveSim.items.filter((x) => x.name === SEED_USER_NAME && (x.status === "pending" || x.status === "approved")).flatMap((x) => leaveDays({ from: x.from, to: x.to }).map((d) => ({ date: isoKeyOf(d), type: x.type, typeName: x.typeName, status: x.status }))), declined: leaveSim.items.filter((x) => x.name === SEED_USER_NAME && x.status === "declined").map((x) => ({ ...x })) });
  },
  request(p) {
    if (!PREVIEW_BYPASS_AUTH) return profileApi("/api/leave/request", { method: "POST", body: JSON.stringify(p) });
    if (leaveSimClash(SEED_USER_NAME, p.from, p.to)) return Promise.reject(new Error("You already have leave over some of those dates"));
    leaveSim.items.unshift({ id: `lvs${++leaveSim.seq}`, name: SEED_USER_NAME, type: p.type, typeName: LEAVE_TYPES[p.type].label, from: p.from, to: p.to, status: "pending", cancelRequested: false, editRequested: false, newType: "", newFrom: "", newTo: "", createdAt: `${todayISO()} 09:00:00`, source: "reservoir", reason: p.reason || "" });
    return Promise.resolve({ ok: true });
  },
  edit(l, p) {
    if (!PREVIEW_BYPASS_AUTH) return profileApi(`/api/leave/${encodeURIComponent(l.id)}/edit`, { method: "POST", body: JSON.stringify(p) });
    const x = leaveSim.items.find((y) => y.id === l.id);
    if (!x) return Promise.reject(new Error("not found"));
    if (leaveSimClash(x.name, p.from, p.to, x.id)) return Promise.reject(new Error("You already have leave over some of those dates"));
    if (x.status === "pending") {
      Object.assign(x, { type: p.type, typeName: LEAVE_TYPES[p.type].label, from: p.from, to: p.to });
      return Promise.resolve({ ok: true, requested: false });
    }
    Object.assign(x, { editRequested: true, newType: p.type, newFrom: p.from, newTo: p.to });
    return Promise.resolve({ ok: true, requested: true });
  },
  cancel(l) {
    if (!PREVIEW_BYPASS_AUTH) return profileApi(`/api/leave/${encodeURIComponent(l.id)}/cancel`, { method: "POST" });
    const x = leaveSim.items.find((y) => y.id === l.id);
    if (!x) return Promise.reject(new Error("not found"));
    if (x.status === "pending") {
      leaveSim.items = leaveSim.items.filter((y) => y.id !== x.id);
      return Promise.resolve({ ok: true, requested: false });
    }
    x.cancelRequested = true;
    return Promise.resolve({ ok: true, requested: true });
  },
  // Approved leave for the calendar: everyone signed in reads it.
  calendar() {
    if (!PREVIEW_BYPASS_AUTH) return profileApi("/api/leave/calendar");
    return Promise.resolve({ items: leaveSim.items.filter((x) => x.status === "approved").map((x) => ({ id: x.id, name: x.name, type: x.type, typeName: x.typeName, from: x.from, to: x.to, status: "approved" })) });
  },
  office() {
    if (!PREVIEW_BYPASS_AUTH) return profileApi("/api/leave/office");
    const today = todayISO();
    return Promise.resolve({ items: leaveSim.items.filter((x) => x.status === "pending" || x.cancelRequested || x.editRequested || x.status !== "pending" && x.decided).map((x) => {
      const dh = /^(Tayler|Mitch|Andrew)/.test(x.name || "") ? 8 : 7.6;
      const plan = x.plan || leaveDays({ from: x.from, to: x.to }).map((d) => ({ date: isoKeyOf(d), hours: dh }));
      const ntc = x.status === "declined" ? noticeSim.list.find((n) => n.kind === "leavedecline" && n.data && n.data.leaveId === x.id) : null;
      return { ...x, plan, dayHours: dh, hours: x.plan ? x.hours : Math.round(plan.reduce((a, d) => a + d.hours, 0) * 100) / 100, ...ntc ? { acknowledgedAt: ntc.read ? todayISO() : "" } : null };
    }), away: leaveSim.items.filter((x) => x.status === "approved" && x.from <= today && x.to >= today).map((x) => ({ ...x })) });
  },
  adjust(r, p) {
    const leaveId = r.leaveId || r.id;
    if (!PREVIEW_BYPASS_AUTH) return profileApi(`/api/leave/${encodeURIComponent(leaveId)}/adjust`, { method: "POST", body: JSON.stringify(p) }).then((res) => {
      if (!res || res.ok !== true) throw new Error(res && res.error || "Not saved");
      return res;
    });
    const x = leaveSim.items.find((y) => y.id === leaveId);
    if (!x) return Promise.reject(new Error("not found"));
    const days = p.days.filter((d) => Number(d.hours) > 0);
    if (!days.length) return Promise.reject(new Error("Every day is at 0 hours. Decline the request instead."));
    const type = p.type || x.actualType || x.type;
    Object.assign(x, { type, actualType: type, typeName: LEAVE_TYPES[type] ? LEAVE_TYPES[type].label : x.typeName, plan: days, hours: Math.round(days.reduce((a, d) => a + Number(d.hours), 0) * 100) / 100, from: days[0].date, to: days[days.length - 1].date });
    return Promise.resolve({ ok: true });
  },
  retype(r, type) {
    const leaveId = r.leaveId || r.id;
    if (!PREVIEW_BYPASS_AUTH) return profileApi(`/api/leave/${encodeURIComponent(leaveId)}/retype`, { method: "POST", body: JSON.stringify({ type }) });
    const x = leaveSim.items.find((y) => y.id === leaveId);
    if (!x) return Promise.reject(new Error("not found"));
    Object.assign(x, { type, actualType: type, typeName: LEAVE_TYPES[type].label });
    return Promise.resolve({ ok: true });
  },
  decide(r, action, note) {
    const leaveId = r.leaveId || r.id;
    const path = r.kind === "leavecancel" ? "decide-cancel" : r.kind === "leaveedit" ? "decide-edit" : "decide";
    if (!PREVIEW_BYPASS_AUTH) return profileApi(`/api/leave/${encodeURIComponent(leaveId)}/${path}`, { method: "POST", body: JSON.stringify({ decision: action, note: note || "" }) });
    const x = leaveSim.items.find((y) => y.id === leaveId);
    if (!x) return Promise.reject(new Error("not found"));
    if (path === "decide") {
      if (action === "delete") { leaveSim.items = leaveSim.items.filter((y) => y.id !== leaveId); return Promise.resolve({ ok: true }); }
      x.status = action === "approve" ? "approved" : "declined";
      x.declineNote = action === "approve" ? "" : String(note || "");
      if (action !== "approve") noticeSim.list.unshift({ id: `ld${Date.now()}`, kind: "leavedecline", title: "Leave Request Declined", body: String(note || ""), createdAt: new Date().toISOString(), todo: false, read: false, link: "leave", data: { leaveId } });
      x.decided = true;
    } else if (path === "decide-cancel") {
      x.cancelRequested = false;
      if (action === "cancel") {
        x.status = "cancelled";
        x.decided = true;
        return Promise.resolve({ ok: true, note: "Cancelled here. Xero cannot cancel leave from outside, so remove it in Xero by hand too." });
      }
    } else {
      if (action === "apply") Object.assign(x, { type: x.newType || x.type, typeName: LEAVE_TYPES[x.newType || x.type].label, from: x.newFrom || x.from, to: x.newTo || x.to });
      Object.assign(x, { editRequested: false, newType: "", newFrom: "", newTo: "" });
    }
    return Promise.resolve({ ok: true });
  }
};


export function leaveDays(l) {
  const out = [];
  let d = parseISO(l.from);
  const end = parseISO(l.to);
  while (d <= end) {
    const dow = d.getDay();
    if (dow >= 1 && dow <= 5 && !publicHolidayName(isoKeyOf(d))) out.push(d);
    d = addDays(d, 1);
  }
  return out;
}


// =====================================================================================================
// FOUNDATIONS E. Names, profile calls, access levels and the ACCESS flags, signed in name, Worker API and the tools order.
// =====================================================================================================

export var normName = (n) => String(n || "").toLowerCase().replace(/[^a-z0-9]/g, "");

// Preferred names (Zachary is Zac). Loaded at sign in from /api/names. Used on screens that are not official documents: payslips, timesheets and contracts keep the legal name.
var PREFERRED_NAMES = [];

export function preferredFor(nameOrFirst) {
  const n = String(nameOrFirst || "").trim();
  if (!n || !PREFERRED_NAMES.length) return "";
  const hit = PREFERRED_NAMES.find((x) => normName(x.name) === normName(n)) || (n.indexOf(" ") < 0 ? PREFERRED_NAMES.filter((x) => String(x.name).split(" ")[0].toLowerCase() === n.toLowerCase()).slice(0, 2).filter((x, i, a) => a.length === 1)[0] : null);
  return hit ? hit.preferred : "";
}

// Phone numbers shown the one way everywhere. Mobiles (04), 1300 and 1800 numbers read xxxx xxx xxx. Any other ten digit number reads xx xxxx xxxx. Six digit 13 numbers read 13 xx xx.
// Anything else (a short local number, text) is shown as it was typed. The Worker saves numbers in the same style (see normPhone there).
export function fmtPhone(v) {
  const raw = String(v === null || v === undefined ? "" : v).trim();
  if (!raw) return raw;
  let d = raw.replace(/[^0-9+]/g, "");
  if (/^\+61\d{9}$/.test(d)) d = `0${d.slice(3)}`;
  else if (/^61\d{9}$/.test(d)) d = `0${d.slice(2)}`;
  if (/^13\d{4}$/.test(d)) return `${d.slice(0, 2)} ${d.slice(2, 4)} ${d.slice(4)}`;
  if (!/^\d{10}$/.test(d)) return raw;
  if (d.startsWith("04") || d.startsWith("1300") || d.startsWith("1800")) return `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}`;
  return `${d.slice(0, 2)} ${d.slice(2, 6)} ${d.slice(6)}`;
}

export function preferredFull(nameOrFirst) {
  let n = String(nameOrFirst || "").trim().replace(/\s+[-\u2013]\s+DFP$/i, "");
  if (!n) return "";
  // A first name on its own is shown in full, when it is one person's first name on the team list.
  if (n.indexOf(" ") < 0) {
    const same = PREFERRED_NAMES.filter((x) => String(x.name || "").trim().split(/\s+/)[0].toLowerCase() === n.toLowerCase());
    if (same.length === 1) n = String(same[0].name).trim();
  }
  const p = preferredFor(n);
  if (!p) return n;
  const parts = n.split(/\s+/);
  return [p, ...parts.slice(1)].join(" ");
}

export async function profileApi(path, init) {
  const res = await polFetch(path, { ...init || {}, headers: { "Content-Type": "application/json", ...(init && init.headers || {}) } });
  return res.json();
}

// ---- Access levels. The one list of levels for the whole app. value is the name of the app role on the Reservoir enterprise app in Entra, rank 0 is the highest. Anything that needs access names the lowest level it needs and hasAccess decides who passes. The Worker holds its own list of value, name and rank, and the two lists must match. ----
export var ACCESS_LEVELS = [
  { value: "Access0", name: "Sinajee Development", rank: 0 },
  { value: "Access1", name: "Senior Team", rank: 1 },
  { value: "Access2", name: "Mid Team", rank: 2 },
  { value: "Access3", name: "General Team", rank: 3 }
];

var LOWEST_ACCESS = ACCESS_LEVELS[ACCESS_LEVELS.length - 1];

export var ACCESS = LOWEST_ACCESS;

export var accessLevelOf = (value) => ACCESS_LEVELS.find((l) => l.value === value);

// True when the signed in person (or the level given) is at the lowest level named, or above it.
export var hasAccess = (lowest, level = ACCESS) => !!level && level.rank <= accessLevelOf(lowest).rank;

export var SIGNED_IN_AS = "";

export function parseISO(iso) {
  const [y, m, d] = String(iso || "").slice(0, 10).split("-").map(Number);
  return new Date(y || 1970, (m || 1) - 1, d || 1);
}

export var FLEET_API_URL = (typeof window !== "undefined" && window.RSV_API) || "https://reservoir-api.directflow.workers.dev";

// Task writes in flight, so the live refresh never overwrites a change that has not reached the server yet.
var todoWrites = { busy: 0, last: 0 };

export async function workerApi(path, options = {}) {
  const isTodoWrite = path.indexOf("/api/dept-tasks") === 0 && options.method && options.method !== "GET";
  if (isTodoWrite) { todoWrites.busy += 1; todoWrites.last = Date.now(); }
  try {
    const res = await polFetch(path, { ...options, headers: { "Content-Type": "application/json" } });
    return await res.json();
  } finally {
    if (isTodoWrite) { todoWrites.busy -= 1; todoWrites.last = Date.now(); }
  }
}

// The AroFlo connection and the business partners list.
export var arofloApi = {
  suburbs(list, mode) {
    return profileApi(`/api/aroflo/suburbs?mode=${mode || "report"}&s=${encodeURIComponent(list.join("|"))}`);
  },
  job(number, coll) {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ ok: true, id: "1", number, client: "Levonix Homes", address: "60 Mindil St, Armstrong Creek VIC 3217", notes: [{ text: "Sample note from AroFlo. Gas test passed.", by: "Mitch Saba", when: "2026-10-27" }], documents: [{ name: "Sample tax invoice.pdf", when: "2026-10-26" }], haveNotes: true, haveDocs: true, steps: ["Preview sample"] });
    return profileApi(`/api/aroflo/job?number=${encodeURIComponent(number)}` + (coll ? `&coll=${encodeURIComponent(coll)}` : ""));
  },
  async pushFile(coll, id, file) {
    if (PREVIEW_BYPASS_AUTH) return { ok: true, attempts: [{ label: "preview", path: "-", status: 200, body: "Not sent in preview" }] };
    const token = await getApiToken();
    const res = await fetch(`${FLEET_API_URL}/api/aroflo/push-file?coll=${encodeURIComponent(coll)}&id=${encodeURIComponent(id)}&name=${encodeURIComponent(file.name)}`, { method: "POST", headers: { "Content-Type": file.type || "image/jpeg", Authorization: `Bearer ${token}` }, body: file });
    if (!res.ok) throw new Error(res.status === 413 ? "That photo is too large." : "The photo did not send.");
    return res.json();
  }
};

export var PARTNERS_SEED = [
  { id: "p35", name: "WorkSafe (WorkCover Allianz)", website: "https://www4.worksafe.vic.gov.au/", email: "", account: "15468828", username: "", password: "" },
  { id: "p01", name: "Amazon", website: "", email: "accounts@directflow.com.au", account: "", username: "", password: "" },
  { id: "p02", name: "AroFlo Academy", website: "", email: "tayler@directflow.com.au", account: "", username: "", password: "" },
  { id: "p03", name: "Barwon Water", website: "", email: "dfpjobs@directflow.com.au", account: "", username: "", password: "" },
  { id: "p04", kind: "supplier", name: "Bunnings", website: "www.bunningspowerpass.com.au", email: "", account: "244547901", username: "DirectFlow", password: "" },
  { id: "p05", name: "Ebix Trade Monitor", website: "", email: "", account: "", username: "306883", password: "" },
  { id: "p06", name: "Estimate1", website: "", email: "dfpjobs@directflow.com.au", account: "", username: "", password: "" },
  { id: "p07", name: "Fleetcard", website: "", email: "", account: "", username: "operations@directflow.com.au", password: "" },
  { id: "p08", name: "Geelong City Council Permits", website: "", email: "maintenance@directflow.com.au", account: "", username: "", password: "" },
  { id: "p09", name: "Google", website: "", email: "dflowplumbing@gmail.com", account: "", username: "", password: "" },
  { id: "p10", name: "Greater Western Water", website: "", email: "dfpjobs@directflow.com.au", account: "5257313940", username: "", password: "" },
  { id: "p11", name: "HazardCo", website: "", email: "dfpjobs@directflow.com.au", account: "", username: "", password: "" },
  { id: "p12", name: "JJ Waste & Recycling", website: "", email: "accounts@directflow.com.au", account: "", username: "", password: "" },
  { id: "p13", name: "Kennards Hire", website: "", email: "accounts@directflow.com.au", account: "1101586", username: "", password: "" },
  { id: "p14", name: "LeavePlus", website: "", email: "accounts@directflow.com.au", account: "3027908", username: "", password: "" },
  { id: "p15", name: "Officeworks", website: "", email: "accounts@directflow.com.au", account: "106503050", username: "", password: "" },
  { id: "p16", name: "Optus", website: "", email: "andrew@directflow.com.au", account: "6236 1072 200", username: "", password: "" },
  { id: "p17", name: "Plus Embroidery", website: "www.plusembroidery.com.au", email: "", account: "", username: "", password: "" },
  { id: "p18", name: "SMATA", website: "", email: "dfpjobs@directflow.com.au", account: "", username: "", password: "" },
  { id: "p19", name: "Stripe", website: "", email: "accounts@directflow.com.au", account: "", username: "", password: "" },
  { id: "p20", kind: "supplier", name: "Total Tools", website: "", email: "andrew@directflowplumbing.com.au", account: "244870", username: "", password: "" },
  { id: "p21", kind: "supplier", name: "Tradelink", website: "", email: "northgeelong@tradelink.com.au", account: "49118144", username: "", password: "" },
  { id: "p22", name: "VBA", website: "", email: "dfpjobs@directflow.com.au", account: "", username: "", password: "" },
  {
    id: "p23",
    name: "VentraIP",
    website: "",
    email: "accounts@directflow.com.au",
    phone: "13 24 85",
    account: "2259240",
    username: "",
    password: "",
    notes: "Registrar for the domains.\nwww.directflow.com.au and www.directflow.au, registered 19 December 2023, email operations@directflow.com.au.\nAccount number 51894673 is also listed against directflow.au.\nHosting for www.directflowplumbing.com.au, activated 29.10.2019, renewal date in the spreadsheet is 04.11.2024."
  },
  { id: "p24", name: "WEX Motorpass Fuel", website: "", email: "accounts@directflow.com.au", account: "", username: "", password: "" },
  { id: "p25", name: "Facebook", website: "", email: "accounts@directflow.com.au", account: "", username: "", password: "" },
  { id: "p26", name: "Instagram", website: "", email: "", account: "", username: "directflowplumbing", password: "" },
  { id: "p27", name: "AusDomains", website: "https://web.ausdomains.com.au/members/", email: "", account: "M7900975", username: "", password: "", notes: "Domain: www.directflowplumbing.com.au" },
  { id: "p28", name: "Microsoft", website: "https://admin.microsoft.com/#/homepage", email: "", account: "", username: "", password: "" },
  { id: "p29", name: "VicRoads", website: "", email: "accounts@directflow.com.au", account: "37688780", username: "", password: "", notes: "The spreadsheet lists the website as DFP Vic Roads Accounts." },
  { id: "p30", name: "Toyota Finance", website: "www.toyotafinanceonline.com.au", email: "accounts@directflow.com.au", account: "82872643", username: "", password: "" },
  { id: "p31", name: "Linkt", website: "https://www.linkt.com.au/", email: "", account: "", username: "accounts@directflow.com.au", password: "" },
  { id: "p32", name: "ScotPac Finance", website: "", email: "", account: "", username: "", password: "", notes: "No customer portal." },
  {
    id: "p33",
    name: "Blood Toyota",
    website: "https://bloodtoyota.dealer.toyota.com.au/service/booking",
    email: "",
    phone: "03 5222 3000",
    account: "",
    username: "",
    password: "",
    notes: "Services the vehicles."
  },
  {
    id: "p34",
    name: "Kevin Peuker Diesel Service & Hydraulink Geelong",
    website: "",
    email: "office@kevinpeuckerds.com.au",
    phone: "03 5244 2304",
    account: "",
    username: "",
    password: "",
    notes: "Services the machinery."
  }
].map((p) => ({ phone: "", notes: "", ...p }));

export var partnersLoad = () => workerApi("/api/partners");
export var partnerDelete = (id) => PREVIEW_BYPASS_AUTH ? Promise.resolve() : workerApi(`/api/partners/${encodeURIComponent(id)}`, { method: "DELETE" });
export var partnerSave = (p) => PREVIEW_BYPASS_AUTH ? Promise.resolve() : workerApi(`/api/partners/${encodeURIComponent(p.id)}`, { method: "PUT", body: JSON.stringify({ kind: p.kind || "", name: p.name, phone: p.phone || "", website: p.website || "", address: p.address || "", account: p.account || "", username: p.username || "", password: p.password || "", email: p.email || "", notes: p.notes || "" }) });


// =====================================================================================================
// FOUNDATIONS F. Component loader context, time stamps and driver tools.
// =====================================================================================================
// The dashboard a click in feature (Updates, Tasks) is plugged into: the component key the core loaded it under (finance, culture, template). The core provides it, so a dashboard never says which one it is.
var LbdDashCtx = createContext("");
// The file name each component was actually loaded from (set when its script is added), shown on the Updates panel so it is the real deployed file and not a guess.
var loadedComponentFiles = {};

export var NOT_RECORDED = "Not Recorded";

// The date and time something was processed, like 2026-12-19T11:31:05+11:00. The first ten characters are the date.
export function nowStamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  const off = -d.getTimezoneOffset();
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}${off < 0 ? "-" : "+"}${p(Math.floor(Math.abs(off) / 60))}:${p(Math.abs(off) % 60)}`;
}

// THE ISO DATE: a date written the way it is saved and sorted (2026-12-22). Written once, here; every screen and the database calls read this one. The screen shows dates as 22.12.2026, which is a different function.
export function isoDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function todayISO() {
  return isoDate(new Date());
}


// =====================================================================================================
// FOUNDATIONS G. Header and hero pieces, department alert helpers, editable headers and the desktop check.
// =====================================================================================================


// The colour a home screen carries in the side menu, the phone footer and its header.
// How many items each department has waiting for the office, set on every render of the app. A flashing bar sits under the department's icon in every menu while it is above zero.
export var DEPT_ALERT = {};

// The full timestamp of the oldest item each department has waiting, set with DEPT_ALERT on every render. The alert lines under the menu icons turn red from it: one red line once the oldest item is at least 24 hours old, a second once it is at least 48 hours old (then both blink).
export var DEPT_SINCE = {};

export function lbdAlertLevel(since) {
  const ms = lbdStampMs(since);
  if (ms === null) return 0;
  const hours = (Date.now() - ms) / 3600000;
  return hours >= 48 ? 2 : hours >= 24 ? 1 : 0;
}

// The moment a full timestamp (date and time) records, in milliseconds, or null for anything without a time.
export function lbdStampMs(stamp) {
  const text = String(stamp || "");
  if (text.length <= 10) return null;
  const ms = Date.parse(text);
  return Number.isNaN(ms) ? null : ms;
}

// The earliest full timestamp in a list (the item that has waited longest), or "" when none carries a time.
export function lbdEarliestStamp(stamps) {
  let best = "";
  let bestMs = null;
  for (const stamp of stamps) {
    const ms = lbdStampMs(stamp);
    if (ms !== null && (bestMs === null || ms < bestMs)) { best = stamp; bestMs = ms; }
  }
  return best;
}

// The menu names no accent colour. It names the component, and the colour is that component's accent in the Accent Colors section of lbd-desktop.css (--lbd-accent-<component>).
var MENU_COMPONENT = { [CID.finance]: "--lbd-accent-finance", [CID.dt]: "--lbd-accent-dashboard-template", [CID.sinajee]: "--lbd-accent-sinajee", [CID.culture]: "--lbd-accent-workplace-culture", [CID.boardroom]: "--lbd-accent-boardroom", [CID.ops]: "--lbd-accent-operations", [CID.support]: "--lbd-accent-support", [CID.quality]: "--lbd-accent-quality" };
export function navAccentColour(id) {
  return `var(${MENU_COMPONENT[id]})`;
}


// =====================================================================================================
// FOUNDATIONS H. Menu tile lists for every home screen, tile badges, avatars and the icons the tiles use.
// =====================================================================================================


// The four pictograms that can sit in the middle of the PPE Bag badge: hard hat, safety glasses, ear muffs, boots. Each is the white drawing only, positioned from the centre of its original disc.

// Which pictogram the badge shows. It moves on to the next of the four at midnight on each working day: Sunday night for Monday, Monday night for Tuesday, and so on to Thursday night for Friday. Friday night does not change it, so Saturday and Sunday show Friday's. Everyone sees the same one on the same day.
var PPE_LOGO_COUNT = 4;
function ppePickToday() {
  const t = new Date();
  const day = Math.floor(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5);
  const dow = (day + 3) % 7;
  return (Math.floor((day + 3) / 7) * 5 + Math.min(dow, 4)) % PPE_LOGO_COUNT;
}


// The PPE bag picture. Four pictograms live in the icon library (PPEBag1 to PPEBag4). The one shown is worked out from today's date (see ppePickToday).
export const ppeBagName = () => "PPEBag" + (ppePickToday() + 1);


// Staff avatars. Each is one SVG file in source/Reservoir Icons named after the person (Andrew.svg, Zac.svg ...): the person's name as a picture, square. avatarFor matches on the first name and gives back the icon name.
const AVATAR_NAMES = ["Andrew", "Andrey", "Chad", "Hamish", "Mark", "Mitch", "Tayler", "Tyler", "Zac"];

const AVATAR_ALIASES = { zachary: "zac", mitchell: "mitch", mitchel: "mitch", hamish: "hamish", chadwick: "chad", marcus: "mark", andrey: "andrey" };

function avatarFor(name) {
  const full = String(name || "").trim();
  const tries = [];
  try { tries.push(String(preferredFor(full) || "")); } catch (e) { /* no preferred name */ }
  tries.push(full.split(/\s+/)[0]);
  for (const t of tries) {
    const k = String(t || "").trim().split(/\s+/)[0].toLowerCase();
    const found = k && AVATAR_NAMES.find((n) => n.toLowerCase() === (AVATAR_ALIASES[k] || k));
    if (found) return found;
  }
  return null;
}

// =====================================================================================================
// FOUNDATIONS I. Auth bypass flag, session read, API token and the update state.
// =====================================================================================================


// PREVIEW SWITCH. true = no Microsoft sign in at all, the app opens straight into PREVIEW_ROLE so screens can be tested in a JSX preview.
// Set this to false before building a real bundle. Real sign in and the live Fleet data only work when it is false.
export var PREVIEW_BYPASS_AUTH = true;

// Sign in. Microsoft is asked once per device. That sign in starts a Reservoir session on the Worker, and the app then holds its own session on the device for 30 days from the last use, renewed on every use. Nothing after the first sign in asks Microsoft again.
var SESSION_KEY = "reservoir-session" + (typeof window !== "undefined" && window.RSV_API ? "-sandbox" : "");

export function sessionRead() {
  try {
    const s = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    return s && s.token ? s : null;
  } catch (e) { return null; }
}

// Every call to the Worker carries the session of this device.
export async function getApiToken() {
  if (PREVIEW_BYPASS_AUTH) return "";
  const s = sessionRead();
  return s ? s.token : "";
}

// A new version is noticed quietly in the background. The page only reloads when the person is on the home screen or taps Home, so nobody is moved while they are in the middle of something.
// A window only checks the server while it is in front (visible and focused), and catches up the moment it comes back to the front.
export var rsvFront = () => typeof document === "undefined" || (document.visibilityState === "visible" && (typeof document.hasFocus !== "function" || document.hasFocus()));

// THE ONE LIVE LOAD: runs load when the screen opens and, when every is given, again every that many milliseconds and whenever the window comes back to the front (focus or visible). load is handed a live() function that says whether the screen is still there, so a late reply from a closed screen is ignored. deps restart it, on false switches it off, and when decides whether a round runs (the default is that the window is in front).
export function useLbdLive(load, { every = 0, deps = [], on = true, when = rsvFront } = {}) {
  useEffect(() => {
    if (!on) return void 0;
    let alive = true;
    const live = () => alive;
    load(live);
    if (!every) return () => { alive = false; };
    const bump = () => { if (when()) load(live); };
    const timer = setInterval(bump, every);
    document.addEventListener("visibilitychange", bump);
    window.addEventListener("focus", bump);
    return () => { alive = false; clearInterval(timer); document.removeEventListener("visibilitychange", bump); window.removeEventListener("focus", bump); };
  }, [on, ...deps]);
}

export var UPDATE_STATE = { reload: null };

// =====================================================================================================
// FOUNDATIONS J. Three things the Little Black Dress code used to reach through the old registry (RSV), now held here.
// lbdTodoNextDue gives the next due date of a repeating task. lbdLeaveOfficeRequests shapes office leave into request rows. noticeSim is the in memory notice list used by the preview only, and the old Personal Home file now imports it from here.
// =====================================================================================================

// Notifications and the task list. In the preview they are kept in memory.
export var noticeSim = { list: PREVIEW_BYPASS_AUTH ? [{ id: "summer1", kind: "summerhours", title: "Summer hours have been approved", body: "Open Reservoir to read the start date and hours, and acknowledge.", createdAt: new Date().toISOString(), todo: false, read: false, link: "", data: null }] : [] };

export function lbdTodoNextDue(r, due, who) {
  const t = todayISO();
  const base = parseISO(due || t);
  if (r.type === "daily") {
    // Counted from the day the task actually fell due, so days nobody was there do not pile up.
    return nextBusinessDay(isoDate(addDays(parseISO(nextBusinessDay(due || t, who)), 1)), who);
  }
  if (r.type === "weekly") {
    let d = addDays(base, 1);
    while ((d.getDay() + 6) % 7 !== (Number(r.dow) || 0)) d = addDays(d, 1);
    return isoDate(d);
  }
  if (r.type === "quarterly" || r.type === "yearly") {
    const step = r.type === "quarterly" ? 3 : 12;
    const last = new Date(base.getFullYear(), base.getMonth() + step + 1, 0).getDate();
    return nextBusinessDay(isoDate(new Date(base.getFullYear(), base.getMonth() + step, Math.min(Number(r.dom) || 1, last))), who);
  }
  for (let k = 0; k < 14; k++) {
    const last = new Date(base.getFullYear(), base.getMonth() + k + 1, 0).getDate();
    const d = new Date(base.getFullYear(), base.getMonth() + k, Math.min(Number(r.dom) || 1, last));
    const nd = nextBusinessDay(isoDate(d), who);
    if (parseISO(nd) > base) return nd;
  }
  return isoDate(addDays(base, 30));
}

// The office's view of leave, shaped like the other requests so the Team Requests screen, and the home screen alert can use it.
function lbdLeaveOfficeRequests(data) {
  const first = (n) => String(n || "").split(" ")[0];
  const base = (x) => ({ server: true, by: first(x.name), byName: x.name, leaveType: x.actualType || x.type, typeName: x.actualType === "unpaid" ? "Personal/Carer's Leave (Unpaid)" : x.typeName, from: x.from, to: x.to, date: String(x.createdAt || todayISO()).slice(0, 10), createdAt: x.createdAt || "", hours: x.hours, plan: x.plan || [], dayHours: x.dayHours || 0, balance: x.balance || null, unpaidPart: !!x.unpaidPart, splitOf: x.splitOf || "", ackAt: x.acknowledgedAt === void 0 ? null : String(x.acknowledgedAt || ""), reason: x.reason || "" });
  const out = [];
  (data.items || []).forEach((x) => {
    if (x.status === "pending" || x.status === "approved" || x.status === "declined" || x.status === "cancelled") out.push({ ...base(x), id: x.id, kind: "leave", type: "Leave request", status: x.status === "pending" ? "new" : x.status });
    if (x.cancelRequested) out.push({ ...base(x), id: `${x.id}:cancel`, leaveId: x.id, kind: "leavecancel", type: "Leave cancellation", status: "new" });
    if (x.editRequested) out.push({ ...base(x), id: `${x.id}:edit`, leaveId: x.id, kind: "leaveedit", type: "Leave change", status: "new", newType: x.newType, newFrom: x.newFrom, newTo: x.newTo });
  });
  (data.away || []).forEach((x) => out.push({ ...base(x), id: `${x.id}:away`, kind: "leaveaway", status: "approved" }));
  return out;
}


// =====================================================================================================
// PART 1B, LITTLE BLACK DRESS FEATURES.
// Check the tick hold, the task helpers, the task lists and cards, Resources, Today's Focus, the top bar, the menu bar, the calendar, Updates and The Hub.
// Each feature has its own banner below.
// =====================================================================================================

// GLOBAL CHECKBOX RULE: a ticked checkbox shows as done for this long before the row moves, closes or does anything else.
export const CHECK_HOLD_MS = 500;

// GLOBAL CHECKBOX FUNCTION: every checkbox in the app uses this. On a tick the box is held as ticked for CHECK_HOLD_MS so the person sees the accent colour, and only then does the row move or the next step run. A screen never carries its own timer.
export function useCheckHold() {
  const [held, setHeld] = useState([]);
  const hold = (id) => {
    setHeld((l) => l.includes(id) ? l : [...l, id]);
    setTimeout(() => setHeld((l) => l.filter((x) => x !== id)), CHECK_HOLD_MS);
  };
  return { held, hold, isHeld: (id) => held.includes(id) };
}
export const checkHoldThen = (fn) => setTimeout(fn, CHECK_HOLD_MS);

// COMPONENT TASKS: the one set of task functions every dashboard uses (Today's Focus and Due Today). A dashboard calls this with its own component name (for example "Dashboard Template"). Every task it saves carries that name in the component column of reservoir_task_lists, and it only ever reads back the rows with that name. A new dashboard needs nothing added here or in the Worker.
// TASK DURATION: a task can stay due for a number of business days before it is overdue. Business days are the assigned person's (isBusinessDay).
// The last day of the task's window: its date plus the duration in business days. A duration of 0 is the date itself.
export function taskDeadline(due, duration, who) {
  const n = Math.floor(Number(duration) || 0);
  if (!due || n <= 0) return due || "";
  let d = parseISO(due), left = n;
  for (let i = 0; i < 1500 && left > 0; i++) {
    d = addDays(d, 1);
    if (isBusinessDay(isoKeyOf(d), who)) left--;
  }
  return isoKeyOf(d);
}
// Business days still left in the window after today, 0 on its last day.
export function taskDaysLeft(due, duration, today, who) {
  const end = taskDeadline(due, duration, who);
  let d = parseISO(today), left = 0;
  for (let i = 0; i < 1500 && isoKeyOf(d) < end; i++) {
    d = addDays(d, 1);
    if (isBusinessDay(isoKeyOf(d), who)) left++;
  }
  return left;
}
export function useComponentTasks(component) {
  const [tasks, setTasks] = useState([]);
  const ref = useRef([]);
  ref.current = tasks;
  const sig = useRef("");
  const lastWrite = useRef(0);
  const base = `/api/dept-tasks/${encodeURIComponent(component)}`;
  const itemPath = (id) => `${base}/items/${encodeURIComponent(id)}`;
  const load = (live) => {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve();
    return workerApi(base).then((r) => {
      const next = JSON.stringify((r && r.items) || []);
      if (live && next === sig.current) return;
      sig.current = next;
      setTasks((r && r.items) || []);
    }).catch((e) => console.error(`${component} tasks load failed`, e));
  };
  useLbdLive(() => load(true), { every: 30000, deps: [component], when: () => !document.hidden && Date.now() - lastWrite.current > 2000 });
  const put = (id, body) => PREVIEW_BYPASS_AUTH ? Promise.resolve() : (lastWrite.current = Date.now(), workerApi(itemPath(id), { method: "PUT", body: JSON.stringify(body) }).catch((e) => { console.error(`${component} task save failed`, e); load(); }));
  const bodyOf = (it) => ({ title: it.title, note: it.note || "", assignedTo: it.assignedTo || "", due: it.due || "", duration: Number(it.duration) || 0, repeat: it.repeat || null, ord: Number(it.ord) || 0, created: it.created || "" });
  const newId = () => `t${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const nextDue = (r, d, who) => lbdTodoNextDue(r, d, who);
  const add = (data) => {
    const made = { id: newId(), ...data, group: component, done: false, by: SIGNED_IN_AS, created: todayISO() };
    setTasks((list) => [made, ...list]);
    put(made.id, bodyOf(made));
  };
  const edit = (id, data) => {
    const old = ref.current.find((x) => x.id === id);
    setTasks((list) => list.map((x) => x.id === id ? { ...x, ...data } : x));
    if (old) put(id, bodyOf({ ...old, ...data }));
  };
  const toggle = (id) => {
    const old = ref.current.find((x) => x.id === id);
    if (old && old.done && old.repeat && old.repeat.type) return;
    let next = null;
    if (old && !old.done && old.repeat && old.repeat.type) {
      const nd = nextDue(old.repeat, old.due, old.assignedTo);
      if (!ref.current.some((x) => !x.done && x.id !== id && x.title === old.title && x.assignedTo === old.assignedTo && x.due === nd)) next = { ...old, id: newId(), due: nd, done: false, by: SIGNED_IN_AS, created: todayISO() };
    }
    setTasks((list) => { const l = list.map((x) => x.id === id ? { ...x, done: !x.done, doneBy: x.done ? "" : SIGNED_IN_AS, doneOn: x.done ? "" : nowStamp() } : x); return next ? [next, ...l] : l; });
    if (next) put(next.id, bodyOf(next));
    if (old) put(id, { done: !old.done });
  };
  const untick = (id) => {
    const old = ref.current.find((x) => x.id === id);
    if (!old || !old.done) return;
    let drop = null;
    if (old.repeat && old.repeat.type) {
      const nd = nextDue(old.repeat, old.due, old.assignedTo);
      drop = ref.current.find((x) => !x.done && x.id !== id && x.title === old.title && x.due === nd) || null;
    }
    setTasks((list) => list.filter((x) => !drop || x.id !== drop.id).map((x) => x.id === id ? { ...x, done: false, doneBy: "", doneOn: "" } : x));
    put(id, { done: false });
    if (drop && !PREVIEW_BYPASS_AUTH) workerApi(itemPath(drop.id), { method: "DELETE" }).catch((e) => { console.error(`${component} task save failed`, e); load(); });
  };
  const order = (changes) => {
    setTasks((list) => list.map((x) => { const c = changes.find((y) => y.id === x.id); return c ? { ...x, ord: c.ord } : x; }));
    changes.forEach((c) => { const old = ref.current.find((x) => x.id === c.id); if (old) put(c.id, bodyOf({ ...old, ord: c.ord })); });
  };
  const archive = (id) => {
    setTasks((list) => list.filter((x) => x.id !== id));
    put(id, { archive: true });
  };
  return { tasks, add, edit, toggle, untick, order, archive, reload: load };
}


// THE PHONE TASK DATA. The same shape as useComponentTasks, but it reads by person: every task assigned to the signed in person from any dashboard, plus their own. The Worker decides what may be changed; a team task can only be ticked and unticked.
export function useMyTasks() {
  const [tasks, setTasks] = useState([]);
  const ref = useRef([]);
  ref.current = tasks;
  const sig = useRef("");
  const lastWrite = useRef(0);
  const me = useRef(SEED_USER_NAME);
  const load = (live) => {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve();
    return workerApi("/api/my-tasks").then((r) => {
      const next = JSON.stringify([(r && r.items) || [], (r && r.away) || []]);
      if (r && r.me) me.current = r.me;
      if (live && next === sig.current) return;
      sig.current = next;
      if (r && Array.isArray(r.away) && !hasAccess("Access2")) TASK_AWAY = r.away;
      setTasks((r && r.items) || []);
    }).catch((e) => console.error("My tasks load failed", e));
  };
  useLbdLive(() => load(true), { every: 30000, deps: [], when: () => !document.hidden && Date.now() - lastWrite.current > 2000 });
  const put = (id, body) => PREVIEW_BYPASS_AUTH ? Promise.resolve() : (lastWrite.current = Date.now(), workerApi(`/api/my-tasks/items/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(body) }).catch((e) => { console.error("My task save failed", e); load(); }));
  const bodyOf = (it) => ({ title: it.title, note: it.note || "", due: it.due || "", repeat: it.repeat || null });
  const newId = () => `t${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const add = (data) => {
    const made = { id: newId(), ...data, own: true, assignedTo: me.current, duration: 0, done: false, by: SIGNED_IN_AS, created: todayISO() };
    setTasks((list) => [made, ...list]);
    put(made.id, bodyOf(made));
  };
  const edit = (id, data) => {
    const old = ref.current.find((x) => x.id === id);
    if (!old || !old.own) return;
    const now = { ...old, ...data, assignedTo: old.assignedTo, duration: 0 };
    setTasks((list) => list.map((x) => x.id === id ? now : x));
    put(id, bodyOf(now));
  };
  const toggle = (id) => {
    const old = ref.current.find((x) => x.id === id);
    if (!old || old.done) return;
    let next = null;
    if (old.repeat && old.repeat.type) next = { ...old, id: newId(), due: lbdTodoNextDue(old.repeat, old.due, old.assignedTo), done: false, doneBy: "", doneOn: "" };
    const already = next && ref.current.some((x) => !x.done && x.id !== id && x.title === old.title && x.due === next.due);
    setTasks((list) => { const l = list.map((x) => x.id === id ? { ...x, done: true, doneBy: SIGNED_IN_AS, doneOn: nowStamp() } : x); return next && !already ? [next, ...l] : l; });
    put(id, { done: true, ...next ? { nextId: next.id, nextDue: next.due } : null });
  };
  const untick = (id) => {
    const old = ref.current.find((x) => x.id === id);
    if (!old || !old.done) return;
    const nextDue = old.repeat && old.repeat.type ? lbdTodoNextDue(old.repeat, old.due, old.assignedTo) : "";
    setTasks((list) => list.filter((x) => !(nextDue && !x.done && x.id !== id && x.title === old.title && x.due === nextDue)).map((x) => x.id === id ? { ...x, done: false, doneBy: "", doneOn: "" } : x));
    put(id, { done: false, ...nextDue ? { nextDue } : null });
  };
  const archive = (id) => {
    setTasks((list) => list.filter((x) => x.id !== id));
    put(id, { archive: true });
  };
  return { tasks, add, edit, toggle, untick, order: () => {}, archive, reload: load, personal: true };
}

// TASK EMPTY MESSAGES: what a task list says when it has nothing to show, one copy for the desktop dashboards. Completed Today says Nothing to complete today when nothing was due today at all, and No tasks completed today when tasks are due and none is done yet.
const lbdTaskEmpty = (focus, openToday, doneToday) => focus === "today" ? "No tasks due today" : focus === "done" ? (openToday + doneToday ? "No tasks completed today" : "Nothing to complete today") : "You have no tasks";


// =====================================================================================================
// LITTLE BLACK DRESS TASK LISTS. Every dashboard shows its workspace tasks with these two cards and nothing else: a dashboard only drops them in with its own component name. All the code behind them lives here, in two sections, one per card, over the one task data function above (useComponentTasks) and the one checkbox function (useCheckHold). Nothing about how the cards work is kept in a dashboard file; a dashboard keeps only how it looks.
// =====================================================================================================
const TL_I = {};
const tlIcon = (n) => TL_I[n] || (TL_I[n] = iconLibrary(n));

// The state and logic both cards share (the selected list, the add and edit form, ticking, the order). A dashboard calls this once with its own component name and the people a task can be given to, then hands the result to both cards.
export function useLbdTaskLists(component, decorate, useStore = useComponentTasks) {
  // Who a task can be given to: the people whose status is Active in the Xero staff table, names only. Read here once for every dashboard, never kept in a dashboard and never a fixed list.
  const [people, setPeople] = useState([]);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !hasAccess("Access2")) return void 0;
    let live = true;
    profileApi("/api/team/names").then((j) => { if (live && j && Array.isArray(j.names)) setPeople(j.names); }).catch((e) => console.error("Team names load failed", e));
    return () => { live = false; };
  }, []);
  const [focus, setFocus] = useState("today");
  const [taskAdd, setTaskAdd] = useState(false);
  const [orderKind, setOrderKind] = useState("");
  const [dragO, setDragO] = useState(null);
  const [nt, setNt] = useState({ title: "", due: "", dur: "0", note: "", rep: "", who: "" });
  const [, setAwayTick] = useState(0);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !hasAccess("Access2")) return void 0;
    let live = true;
    profileApi("/api/team/away").then((j) => { if (live && j && Array.isArray(j.entries)) { TASK_AWAY = j.entries; setAwayTick((n) => n + 1); } }).catch((e) => console.error("Team away load failed", e));
    return () => { live = false; };
  }, []);
  const [editOrig, setEditOrig] = useState(null);
  const [editId, setEditId] = useState(null);
  const [delAsk, setDelAsk] = useState(false);
  const [tickedIds, setTickedIds] = useState([]);
  const tickHoldFn = useCheckHold();
  const tickHold = tickHoldFn.held;
  const [detId, setDetId] = useState(null);
  const store = useStore(component);
  const fApi = { people, personal: !!store.personal, reload: store.reload, tasks: decorate ? decorate(store.tasks) : store.tasks, onToggle: store.toggle, onUntick: store.untick, onEdit: store.edit, onArchive: store.archive, onOrder: store.order, onAdd: store.add };
  const tdy = todayISO();
  // shownDue is the date an open task falls due for its person. due stays as saved, for the edit form.
  const fTasks = fApi.tasks && fApi.tasks.map((t) => ({ ...t, shownDue: t.done || !t.due ? t.due : taskDueOn(t.due, t.assignedTo, tdy, t.title) }));
  useEffect(() => { setDetId(null); }, [focus]);
  const fOpen = fTasks ? fTasks.filter((t) => !t.done) : [];
  const fOpenToday = fOpen.filter((t) => t.due && t.shownDue <= tdy);
  const byTitle = (x, y) => String(x.title).localeCompare(String(y.title), void 0, { sensitivity: "base", numeric: true });
  const kindRank = (t) => { const k = t.repeat && t.repeat.type; return k === "daily" ? 0 : k === "weekly" ? 1 : k === "monthly" ? 2 : 3; };
  const ordOf = (t) => Number(t.ord) > 0 ? Number(t.ord) : 1e9;
  const fToday = (fTasks ? fTasks.filter((t) => (!t.done && t.due && t.shownDue <= tdy) || tickHold.includes(t.id)) : fOpenToday).slice().sort((x, y) => (kindRank(x) - kindRank(y)) || (kindRank(x) < 3 ? ordOf(x) - ordOf(y) : 0) || byTitle(x, y));
  const fTotal = fOpen.slice().sort(byTitle);
  const dailyList = fOpen.filter((t) => !!(t.repeat && t.repeat.type === (orderKind || "daily"))).map((t, i) => ({ t, i })).sort((a, b) => ((Number(a.t.ord) > 0 ? Number(a.t.ord) : 1e9) - (Number(b.t.ord) > 0 ? Number(b.t.ord) : 1e9)) || a.i - b.i).map((o) => o.t);
  const tickTask = (t) => { setDetId(null); setTickedIds((l) => l.includes(t.id) ? l : [...l, t.id]); tickHoldFn.hold(t.id); fApi.onToggle(t.id); };
  const untickTask = (t) => { setTickedIds((l) => l.filter((x) => x !== t.id)); fApi.onUntick(t.id); };
  const fDoneToday = (fTasks || []).filter((t) => t.done && (tickedIds.includes(t.id) || String(t.doneOn || "").slice(0, 10) === tdy));
  const doneToday = fDoneToday.length > 0;
  const startEdit = (t) => { setTaskAdd(false); setEditId(t.id); setEditOrig(t.repeat || null); setNt({ title: t.title, due: t.due || "", dur: String(Number(t.duration) || 0), note: t.note || "", rep: t.repeat && t.repeat.type ? t.repeat.type : "", who: t.assignedTo || "" }); };
  const closeForm = () => { setTaskAdd(false); setEditId(null); setEditOrig(null); setNt({ title: "", due: "", dur: "0", note: "", rep: "", who: "" }); };
  const addTask = () => {
    const title = nt.title.trim();
    if (!title) return;
    const dd = nt.due ? parseISO(nt.due) : null;
    const o = (editId ? editOrig : null) || {};
    const repeat = nt.rep === "daily" ? { type: "daily" } : nt.rep === "weekly" ? { type: "weekly", dow: o.type === "weekly" ? o.dow : dd ? (dd.getDay() + 6) % 7 : 0 } : ["monthly", "quarterly", "yearly"].includes(nt.rep) ? { type: nt.rep, dom: o.type === nt.rep ? o.dom : dd ? dd.getDate() : 1 } : null;
    const data = { title, note: nt.note.trim(), due: ["monthly", "quarterly", "yearly"].includes(nt.rep) && nt.due ? nextBusinessDay(nt.due, nt.who) : nt.due || "", duration: Math.min(400, Math.max(0, Math.floor(Number(nt.dur) || 0))), repeat, assignedTo: nt.who || "" };
    if (editId) fApi.onEdit(editId, data); else fApi.onAdd(data);
    closeForm();
  };
  const focusList = fTasks ? (focus === "today" ? fToday : focus === "done" ? fDoneToday : orderKind ? dailyList : fTotal) : [];
  const dailyView = !!fTasks && !!orderKind && focus === "all";
  const dragStart = (e, t, idx) => {
    e.preventDefault();
    const box = e.currentTarget.closest(".xtasklist");
    if (!box) return;
    const rects = Array.from(box.querySelectorAll("[data-xo]")).map((r) => r.getBoundingClientRect());
    if (!rects[idx]) return;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) { }
    setDragO({ id: t.id, from: idx, to: idx, y0: e.clientY, dy: 0, mids: rects.map((r) => r.top + r.height / 2), h: rects[idx].height });
  };
  const dragMove = (e) => {
    if (!dragO) return;
    const dy = e.clientY - dragO.y0;
    const cy = dragO.mids[dragO.from] + dy;
    let to = dragO.from, best = Infinity;
    dragO.mids.forEach((m, i) => { const d = Math.abs(m - cy); if (d < best) { best = d; to = i; } });
    setDragO({ ...dragO, dy, to });
  };
  const dragEnd = () => {
    const d = dragO;
    setDragO(null);
    if (!d || d.to === d.from || !fApi || !fApi.onOrder) return;
    const ids = dailyList.map((x) => x.id);
    const [m] = ids.splice(d.from, 1);
    ids.splice(d.to, 0, m);
    const changes = [];
    ids.forEach((id, k) => { const x = dailyList.find((y) => y.id === id); if (x && Number(x.ord) !== k + 1) changes.push({ id, ord: k + 1 }); });
    if (changes.length) fApi.onOrder(changes);
  };
  const rowShift = (i) => {
    if (!dragO) return void 0;
    if (i === dragO.from) return { transform: `translateY(${dragO.dy}px)` };
    const sh = dragO.from < dragO.to && i > dragO.from && i <= dragO.to ? -dragO.h : dragO.from > dragO.to && i >= dragO.to && i < dragO.from ? dragO.h : 0;
    return { transform: `translateY(${sh}px)`, transition: "transform 180ms ease" };
  };
  return { focus, setFocus, taskAdd, setTaskAdd, orderKind, setOrderKind, dragO, setDragO, nt, setNt, editId, setEditId, delAsk, setDelAsk, detId, setDetId, tickHold, fApi, fOpen, fOpenToday, fDoneToday, doneToday, focusList, dailyView, tdy, rowShift, dragStart, dragMove, dragEnd, tickTask, untickTask, startEdit, closeForm, addTask };
}

// CLICK IN FEATURE: TASKS. Everything behind the Today's Focus card and the tasks card lives in the core: which dashboard's tasks to load (read from the dashboard the core loaded), both cards, their lists, ticking, the add and edit form, archive and ordering. A dashboard holds one slot, LbdTasks, in its middle column and nothing else; unplugged, the two cards are simply not there.
// TASKS PLUG: a dashboard that wants a task name to carry a figure from its own code (Finance: the Expense Transfer total) hands the core one function with lbdTaskDecorSet(key, fn). The function takes the task list and returns it with the labels changed. The core only calls it; none of that dashboard's code lives here. Nothing set means plain task names.
var lbdTaskDecor = {};
var lbdTaskDecorSubs = new Set();
export function lbdTaskDecorSet(key, fn) {
  if (lbdTaskDecor[key] === fn) return;
  lbdTaskDecor = { ...lbdTaskDecor, [key]: fn };
  lbdTaskDecorSubs.forEach((f) => f());
}
function useLbdTaskDecor(key) {
  const [, bump] = useState(0);
  useEffect(() => {
    const f = () => bump((n) => n + 1);
    lbdTaskDecorSubs.add(f);
    return () => { lbdTaskDecorSubs.delete(f); };
  }, []);
  return lbdTaskDecor[key];
}
// The Resources card, one copy for every dashboard (Links, Hub, Support).
// SECTION: RESOURCES, the shared Resources card (Links, The Hub, Support) used by every component.
const LBD_RES = [["Links", "book", true], ["The Hub", "resources", true], ["Support", "help"]];
export function LbdResources() {
  const sxi = (n) => jsx(tlIcon(n), { className: "sx-icon" });
  return jsxs("section", { className: "resources surface lbd-blank-card xf", "aria-label": "Resources", children: [
    jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [sxi("resources"), jsx("h2", { children: "Resources" })] }) }),
    jsx("div", { className: "card-rows", children: LBD_RES.map(([l, g, own]) => jsxs("button", { type: "button", className: "quick-row", onClick: l === "The Hub" ? () => lbdHubSet(true) : l === "Links" ? () => lbdLinksSet(true) : void 0, children: [own ? sxi(g) : null, jsx("strong", { children: l }), sxi("external")] }, l)) })
  ] });
}

export function LbdTasks() {
  const key = useContext(LbdDashCtx);
  const label = useLbdTaskDecor(key);
  const tl = useLbdTaskLists((LBD_DASH[key] || { tasks: key }).tasks, label);
  return jsxs(Fragment, { children: [jsx(LbdTodaysFocus, { tl }), jsx(LbdComponentTasks, { tl })] });
}
// SECTION 1, TODAY'S FOCUS: the ring, the three counts, and which list the card below shows.
// The Today's Focus ring: it fills with Completed Today out of Due Today, and the number in it is how many are still due today.
export function LbdTaskRing({ open, done }) {
  const due = open + done;
  const pct = due ? Math.min(100, Math.round(done / due * 100)) : 0;
  return jsx("div", { className: "task-ring", style: { background: `conic-gradient(var(--accent) 0 ${pct}%,var(--lbd-grey-d13) 0)` }, "aria-label": `${open} due today still to do`, children: jsx("div", { children: jsx("strong", { children: open }) }) });
}

export function LbdTodaysFocus({ tl }) {
  const { focus, setFocus, setDetId, fOpen, fOpenToday, fDoneToday } = tl;
  // The counts hold still while tasks are ticked: Due Today is what was due today (still open plus already completed), Workspace Tasks is every task in the workspace (open plus completed today). Only Completed Today moves. The ring fills with Completed Today out of Due Today, and the number in the ring is how many are still due today, counting down as each is ticked.
  const dueTotal = fOpenToday.length + fDoneToday.length;
  const wsTotal = fOpen.length + fDoneToday.length;
  const sxIcon = (name, cls) => jsx(tlIcon(name), { className: cls || "sx-icon" });
  return jsxs("section", { className: "tasks surface lbd-blank-card", "aria-label": "Today's Focus", children: [
      jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [sxIcon("target"), jsx("div", { children: jsx("h2", { children: "Today’s Focus" }) })] }) }),
      jsxs("div", { className: "task-content", children: [
        jsx(LbdTaskRing, { open: fOpenToday.length, done: fDoneToday.length }),
        jsx("div", { className: "task-list", children: [["all", wsTotal, "Workspace Tasks"], ["today", dueTotal, "Due Today"], ["done", fDoneToday.length, "Completed Today"]].map(([k, n, l]) => jsxs("button", { type: "button", key: k, className: "task-item xfocus" + (focus === k ? " on" : ""), "aria-pressed": focus === k, onClick: () => { setDetId(null); setFocus(k); }, children: [jsx("span", { className: "task-num", children: n }), jsx("span", { children: l }), sxIcon("arrow")] })) })
      ] })
    ] });
}

// SECTION 2, COMPONENT TASKS: the task card itself: the three lists, ticking and unticking, the add and edit form, archive, the daily, weekly and monthly order with drag to reorder.
export function LbdComponentTasks({ tl }) {
  const { focus, taskAdd, setTaskAdd, orderKind, setOrderKind, dragO, setDragO, nt, setNt, editId, setEditId, delAsk, setDelAsk, detId, setDetId, tickHold, fApi, fOpenToday, fDoneToday, focusList, dailyView, tdy, rowShift, dragStart, dragMove, dragEnd, tickTask, untickTask, startEdit, closeForm, addTask } = tl;
  const sxIcon = (name, cls) => jsx(tlIcon(name), { className: cls || "sx-icon" });
  const I_Check = tlIcon("Check"), I_Plus = tlIcon("Plus"), I_CalendarDays = tlIcon("CalendarDays"), I_Archive = tlIcon("Archive"), I_Filter = tlIcon("Funnel"), I_PencilLine = tlIcon("PencilLine"), I_Tasks = tlIcon("Tasks"), I_Grip = tlIcon("Grip");
  const enterConfirm = (e) => { if (e.key === "Enter" && nt.title.trim()) { e.preventDefault(); addTask(); } };
  const freqField = jsxs("label", { className: "input-field-label", children: ["Frequency", jsxs("select", { className: "xin", value: nt.rep, onChange: (e) => setNt({ ...nt, rep: e.target.value }), children: [
        jsx("option", { value: "", children: "Does Not Repeat" }), jsx("option", { value: "daily", children: "Daily" }), jsx("option", { value: "weekly", children: "Weekly" }), jsx("option", { value: "monthly", children: "Monthly" }), jsx("option", { value: "quarterly", children: "Quarterly" }), jsx("option", { value: "yearly", children: "Yearly" })
      ] })] });
  const editForm = (isNew) => jsxs(Fragment, { children: [
    jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(isNew ? I_Plus : I_PencilLine, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: isNew ? "Add Task" : "Edit Task" }) })] }) }),
    jsxs("label", { className: "input-field-label", children: ["Task Name", jsx("input", { className: "xin", autoFocus: true, value: nt.title, onKeyDown: enterConfirm, onChange: (e) => setNt({ ...nt, title: e.target.value }) })] }),
    jsxs("label", { className: "input-field-label", children: ["Details", jsx("textarea", { className: "xin xtxt", value: nt.note, onChange: (e) => setNt({ ...nt, note: e.target.value }) })] }),
    jsxs("div", { className: "xtwo", children: [
      jsxs("div", { className: "input-field-label", children: [isNew ? "Start Date" : "Date", jsxs("div", { className: "xdate", children: [
        jsx("input", { className: "xin", "aria-label": "Due date", type: "date", value: nt.due, onKeyDown: enterConfirm, onClick: (e) => { try { e.currentTarget.showPicker && e.currentTarget.showPicker(); } catch (_) {} }, onChange: (e) => setNt({ ...nt, due: e.target.value }) }),
        jsx("span", { className: "xdtxt" + (nt.due ? "" : " ph"), children: nt.due ? fmtDMY(parseISO(nt.due)) : "Select Date" }),
        jsx(I_CalendarDays, { className: "xdico", strokeWidth: 1.4 })
      ] })] }),
      fApi.personal ? freqField : jsxs("label", { className: "input-field-label", children: ["Task Duration", jsx("input", { className: "xin", "aria-label": "Task duration in business days", type: "number", inputMode: "numeric", min: 0, max: 400, step: 1, value: nt.dur, onKeyDown: enterConfirm, onChange: (e) => setNt({ ...nt, dur: e.target.value }) })] })
    ] }),
    fApi.personal ? null : jsxs("div", { className: "xtwo", children: [
      freqField,
      jsxs("label", { className: "input-field-label", children: ["Assigned To", jsxs("select", { className: "xin", value: nt.who || "", onChange: (e) => setNt({ ...nt, who: e.target.value }), children: [
      jsx("option", { value: "", children: "Not Assigned" }),
      ...[...new Set([...((fApi && fApi.people) || []), ...(nt.who ? [nt.who] : [])])].sort((a, b) => preferredFull(a).localeCompare(preferredFull(b), "en-AU", { sensitivity: "base" })).map((n) => jsx("option", { value: n, children: preferredFull(n) }, n))
    ] })] })
    ] }),
    jsxs("div", { className: "xrow", children: [
      isNew ? null : jsx("button", { type: "button", className: "abtn archive", "aria-label": "Archive task", onClick: () => setDelAsk(true), children: jsx(I_Archive, { className: "sx-icon", strokeWidth: 1.4 }) }),
      jsx("button", { type: "button", className: "abtn cancel", onClick: closeForm, children: "Cancel" }),
      jsx("button", { type: "button", className: "abtn main-action", disabled: !nt.title.trim(), onClick: addTask, children: isNew ? "Confirm Add" : "Confirm Edit" })
    ] }),
    delAsk ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card", role: "dialog", "aria-label": "Archive Task", children: [
      jsxs("div", { className: "heading-label", children: [jsx(I_Archive, { className: "sx-icon", strokeWidth: 1.2 }), jsx("h2", { children: "Archive Task" })] }),
      jsx("p", { children: "This task will stop and move to history." }),
      jsxs("div", { className: "xtiles", children: [
        jsx("button", { type: "button", className: "abtn cancel", onClick: () => setDelAsk(false), children: "Cancel" }),
        jsx("button", { type: "button", className: "abtn main-action", onClick: () => { const id = editId; setDelAsk(false); closeForm(); if (fApi && fApi.onArchive) fApi.onArchive(id); }, children: "Confirm Archive" })
      ] })
    ] }) }) : null
  ] });
  return jsxs("section", { className: "surface lbd-blank-card" + (editId || taskAdd ? " xtedit" : ""), "aria-label": focus === "today" ? "Tasks due today" : "All tasks", children: [
      editId || taskAdd ? editForm(!editId) : null,
      editId || taskAdd ? null : jsxs("div", { className: "card-heading", children: [
        jsxs("div", { className: "heading-label", children: [jsx(I_Tasks, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: focus === "today" ? "Due Today" : focus === "done" ? "Completed Today" : orderKind ? `${orderKind[0].toUpperCase()}${orderKind.slice(1)} Tasks` : "Task List" }) })] }),
        focus === "all" && !fApi.none ? jsxs("span", { className: "xhb", children: [jsx("button", { type: "button", className: "ibtn", "aria-label": "Add task", "aria-expanded": taskAdd, onClick: () => { setEditId(null); setNt({ title: "", due: "", dur: "0", note: "", rep: "", who: "" }); setTaskAdd((v) => !v); }, children: jsx(I_Plus, { strokeWidth: 1.4 }) }), fApi.personal ? null : orderKind ? jsx("button", { type: "button", className: "ibtn on", "aria-label": "Clear the daily, weekly or monthly filter", onClick: () => { setDragO(null); setOrderKind(""); }, children: jsx(I_Filter, { strokeWidth: 1.4 }) }) : jsxs("span", { className: "xfsel", children: [jsx("span", { className: "ibtn", "aria-hidden": "true", children: jsx(I_Filter, { strokeWidth: 1.4 }) }), jsxs("select", { className: "xfsel-pick", "aria-label": "Put daily, weekly or monthly tasks in order", ref: (el) => { if (el) el.selectedIndex = -1; }, onChange: (e) => { setDragO(null); setOrderKind(e.target.value); }, children: [jsx("option", { value: "daily", children: "Daily" }), jsx("option", { value: "weekly", children: "Weekly" }), jsx("option", { value: "monthly", children: "Monthly" })] })] })] }) : null
      ] }),
      editId || taskAdd ? null : focusList.length ? jsx("div", { className: "lbd-rows card-rows xtasklist", children: (focusList.some((x) => x.id === detId) && (focus === "today" || fApi.personal) ? focusList.filter((x) => x.id === detId) : focusList).flatMap((t, ti) => [jsxs("div", { className: "lbd-row xtask" + (dragO && dragO.from === ti ? " dragging" : ""), ...(dailyView ? { "data-xo": "1", style: rowShift(ti) } : {}), children: [
        focus === "today" ? (tickHold.includes(t.id) ? jsx("button", { type: "button", className: "xchk on", role: "checkbox", "aria-checked": true, "aria-label": `${t.label || t.title} done`, children: jsx(I_Check, {}) }) : jsx("button", { type: "button", className: "xchk", role: "checkbox", "aria-checked": false, "aria-label": `Mark ${t.label || t.title} done`, onClick: () => tickTask(t) })) : focus === "done" ? jsx("button", { type: "button", className: "xchk on", role: "checkbox", "aria-checked": true, "aria-label": `Mark ${t.title} not done`, onClick: () => untickTask(t), children: jsx(I_Check, {}) }) : null,
        focus === "today" ? [jsx("span", { className: "lbd-row-text xdnm", children: jsx("strong", { children: t.label || t.title }) }, "n"), jsx("small", { className: "lbd-row-note xtdue" + (String(t.note || "").trim() ? " xhd" : "") + (t.due && taskDeadline(t.shownDue, t.duration, t.assignedTo) < tdy ? " xover" : ""), children: !t.due ? "No Due Date" : Number(t.duration) > 0 && taskDeadline(t.shownDue, t.duration, t.assignedTo) >= tdy ? (taskDaysLeft(t.shownDue, t.duration, tdy, t.assignedTo) === 0 ? "Last Day" : `${taskDaysLeft(t.shownDue, t.duration, tdy, t.assignedTo)} ${taskDaysLeft(t.shownDue, t.duration, tdy, t.assignedTo) === 1 ? "Day" : "Days"} Left`) : fmtDMY(parseISO(t.shownDue)) }, "d")] : focus === "done" ? [jsx("span", { className: "lbd-row-text xdnm", children: jsx("strong", { children: t.label || t.title }) }, "n"), t.doneBy ? jsx("small", { className: "lbd-row-note xdby", children: String(t.doneBy).split(" ")[0] }, "m") : null] : focus === "all" ? [dailyView ? jsx("span", { className: "xon", children: String(ti + 1).padStart(2, "0") }, "o") : null, jsx("span", { className: "lbd-row-text xdnm", children: jsx("strong", { children: t.label || t.title }) }, "n"), jsx("small", { className: "lbd-row-note xtdue xhd" + (!t.done && t.due && t.shownDue < tdy ? " xover" : ""), children: t.due ? fmtDMY(parseISO(t.shownDue)) : "No Due Date" }, "d")] : jsxs("span", { className: "lbd-row-text", children: [jsx("strong", { children: t.label || t.title }), jsx("small", { className: !t.done && t.due && t.shownDue < tdy ? "xover" : undefined, children: t.due ? fmtDMY(parseISO(t.shownDue)) : "No Due Date" })] }),
        focus === "all" && (!fApi.personal || t.own) ? (dailyView ? jsx("button", { type: "button", className: "xgrip", "aria-label": `Hold and drag to move ${t.title}`, onPointerDown: (e) => dragStart(e, t, ti), onPointerMove: dragMove, onPointerUp: dragEnd, onPointerCancel: dragEnd, onContextMenu: (e) => e.preventDefault(), children: jsx(I_Grip, { className: "sx-icon" }) }) : jsx("button", { type: "button", className: "xedt", "aria-label": `Edit ${t.title}`, onClick: () => startEdit(t), children: jsx(I_PencilLine, { className: "sx-icon" }) })) : null,
        (focus === "today" || (fApi.personal && detId === t.id)) && String(t.note || "").trim() ? jsx("button", { type: "button", className: "xedt xdet", "aria-label": detId === t.id ? `Hide details of ${t.title}` : `Show details of ${t.title}`, "aria-expanded": detId === t.id, onClick: () => setDetId(detId === t.id ? null : t.id), style: { transform: detId === t.id ? "rotate(-90deg)" : "rotate(90deg)" }, children: sxIcon("arrow") }) : null
      ] }, t.id), ...((focus === "today" || fApi.personal) && detId === t.id && String(t.note || "").trim() ? [jsxs("div", { className: "xnote", children: [jsx("small", { className: "xnh", children: "Details" }), jsx("p", { children: t.note })] }, t.id + "n")] : [])]) }) : taskAdd ? null : jsx("h2", { className: "xempty", children: lbdTaskEmpty(focus, fOpenToday.length, fDoneToday.length) })
    ] });
}

// A person's avatar: the SVG file named after them. Onboarding makes one for every person, so there is no other avatar.
export function StaffAvatar({ name, size = 45 }) {
  const pic = avatarFor(name);
  if (!pic) return null;
  return jsx(iconLibrary(pic), { size, className: "lbd-avatar", "aria-hidden": "true" });
}

export var SEED_USER_NAME = "";




// ##################################################################################################
// # TOP BAR                                                                                          #
// # The bar across the top of every Little Black Dress dashboard (DFP logo, Reservoir, search, bell, #
// # avatar, and the hamburger for developers), written once. A dashboard drops it in and holds no    #
// # top bar code. Its look is the one TOP BAR section of lbd-desktop.css. Opening the         #
// # hamburger takes no room in the row, so nothing moves.                                            #
// ##################################################################################################

// self: the menu name of the dashboard it sits in (picking it calls onHome). extraSearch(q, go): more search results as [label, action] pairs.
export function LbdTopBar({ nav, bell, onAvatar, self, onHome, extraSearch }) {
  const [more, setMore] = useState(false);
  const [found, setFound] = useState(null);
  const dashKey = useContext(LbdDashCtx);
  const updOpen = useLbdUpdatesOpen();
  const updWaiting = useLbdUpdateWaiting(dashKey, lbdDashVersion(dashKey));
  const unread = bell && bell.unreadCount || 0;
  const icon = (name) => jsx(iconLibrary(name), { className: "sx-icon" });
  const pick = (id) => { setMore(false); setFound(null); if (id === self) { if (onHome) onHome(); } else nav.onPick(id); };
  const moreRow = (it) => jsxs("div", { className: "lbd-top-row", children: [jsx("span", { className: "lbd-top-rowname", children: it.label }), jsx("button", { type: "button", className: "lbd-top-rowicon", disabled: !!it.noClick, "aria-label": it.label, onClick: () => pick(it.id), children: it.icon(false) })] }, it.id);
  const onSearch = (e) => {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get("query") || "").trim().toLowerCase();
    if (!q) return;
    const hits = [];
    [...nav.main, ...nav.more].filter((it) => !it.noClick && it.label.toLowerCase().includes(q)).forEach((it) => hits.push([it.label, () => pick(it.id)]));
    if (extraSearch) extraSearch(q, () => setFound(null)).forEach((h) => hits.push(h));
    setFound(hits);
  };
  const header = jsxs("header", { className: "lbd-topbar", children: [
    jsx("button", { type: "button", className: "lbd-top-logo", onClick: () => pick(self), "aria-label": "Home", children: jsx(iconLibrary("DFP"), { className: "lbd-top-mark" }) }),
    jsx("p", { className: "lbd-top-brand", children: "Reservoir" }),
    jsxs("form", { className: "lbd-top-search", role: "search", onSubmit: onSearch, children: [icon("search"), jsx("label", { className: "sx-sr", htmlFor: "lbd-top-q", children: "Search Reservoir" }), jsx("input", { id: "lbd-top-q", type: "search", name: "query", placeholder: "Search People, Resources, Forms\u2026", required: true })] }),
    jsxs("div", { className: "lbd-top-actions", children: [
      LBD_DASH[dashKey] ? jsxs("button", { type: "button", className: "lbd-top-btn lbd-top-updates" + (updWaiting ? " wait" : ""), onClick: () => lbdUpdSet(true), "aria-label": updWaiting ? "Updates, update waiting" : "Updates", "aria-pressed": updOpen, children: icon("updates") }) : null,
      jsx(LbdSignOutButton, {}),
      jsxs("button", { type: "button", className: "lbd-top-btn", onClick: () => bell && bell.onBell && bell.onBell(), "aria-label": unread > 0 ? `Notifications, ${unread} waiting` : "Notifications", children: [icon("bell"), unread > 0 ? jsx("span", { className: "lbd-top-badge", children: unread > 9 ? "9+" : unread }) : null] }),
      jsx("button", { type: "button", className: "lbd-top-avatar", onClick: () => onAvatar && onAvatar(), "aria-label": "Profile", children: jsx(StaffAvatar, { name: SEED_USER_NAME || "Tayler", size: 38 }) }),
      hasAccess("Access0") ? jsx("button", { type: "button", className: "lbd-top-btn lbd-top-more", onClick: () => setMore(!more), "aria-expanded": more, "aria-label": "More", title: "More", children: icon("more") }) : null
    ] }),
    jsxs("div", { className: "lbd-top-alerts", "aria-hidden": "true", children: [
      LBD_DASH[dashKey] ? jsx("div", { className: "btn", children: updWaiting ? jsx("span", { className: "upd blink" }) : null }, "u") : null,
      jsx("div", { className: "btn" }, "o"),
      jsx("div", { className: "btn", children: unread > 0 ? jsx("span", { className: "bell" }) : null }, "b"),
      jsx("div", { className: "av" }, "a"),
      hasAccess("Access0") ? jsx("div", { className: "btn more" }, "m") : null
    ] }),
    more ? [jsx("div", { className: "lbd-top-shield", onClick: () => setMore(false) }, "s"), jsx("div", { className: "lbd-top-panel", role: "menu", children: nav.more.map(moreRow) }, "p")] : null
  ] });
  const results = found ? jsx("div", { className: "lbd-top-back", onClick: () => setFound(null), children: jsxs("div", { className: "lbd-top-dialog", role: "dialog", "aria-label": "Search results", onClick: (e) => e.stopPropagation(), children: [jsx("button", { type: "button", className: "lbd-top-close", "aria-label": "Close", onClick: () => setFound(null), children: "\u00d7" }), jsx("h2", { children: "Search results" }), found.length ? found.map(([label, go]) => jsxs("button", { type: "button", className: "lbd-top-hit", onClick: go, children: [jsx("span", { children: label }), icon("arrow")] }, label)) : jsx("p", { className: "lbd-top-none", children: "No matching items." })] }) }) : null;
  return jsxs(Fragment, { children: [header, results] });
}

// ##################################################################################################
// # LITTLE BLACK DRESS MENU BAR                                                                      #
// # The one menu bar every Little Black Dress dashboard drops in, written once. A dashboard asks for #
// # it by its own menu name and holds no menu code. Its look is the one LITTLE BLACK DRESS MENU BAR  #
// # section of lbd-desktop.css; the icon each menu item shows is the "menu icon" line in that #
// # component's own section of the same file (the four menu items with no component of their own    #
// # are in the menu bar section). Nothing is copied from the old per dashboard menus.                       #
// ##################################################################################################

// SECTION: MENU BAR ITEMS. The list of menu items, their pictures and the code that draws them, for the Little Black Dress desktop menu bar and top bar.
// Bootstrap Icons (filled). Each is cropped to its drawn shape and scaled so the longest side is exactly the size it is given.
export const bsIcon = (paths, bb) => ({ size = 22, color = "currentColor", style }) => {
  const side = Math.max(bb[2], bb[3]);
  const x = bb[0] + bb[2] / 2 - side / 2, y = bb[1] + bb[3] / 2 - side / 2;
  return jsx("svg", { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: `${x} ${y} ${side} ${side}`, fill: color, style, "aria-hidden": "true", children: paths.map((p, i) => typeof p === "string" ? jsx("path", { d: p }, i) : p.stroke ? jsx("path", { d: p.d, fill: "none", stroke: color, strokeWidth: p.strokeWidth, strokeLinecap: "round", strokeLinejoin: "round" }, i) : jsx("path", { d: p.d, transform: p.transform, fillRule: p.fillRule, fill: p.fill }, i)) });
};
const BsBank = bsIcon([{"d": "m8 0 6.61 3h.89a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H15v7a.5.5 0 0 1 .485.38l.5 2a.498.498 0 0 1-.485.62H.5a.498.498 0 0 1-.485-.62l.5-2A.5.5 0 0 1 1 13V6H.5a.5.5 0 0 1-.5-.5v-2A.5.5 0 0 1 .5 3h.89zM3.777 3h8.447L8 1zM2 6v7h1V6zm2 0v7h2.5V6zm3.5 0v7h1V6zm2 0v7H12V6zM13 6v7h1V6zm2-1V4H1v1zm-.39 9H1.39l-.25 1h13.72z"}], [0, 0, 16, 16]);
// Double cog, a custom picture drawn as a mask so it takes the icon colour. The longest side is the size given (22 in the footer).
const DOUBLE_COG_SRC = "data:image/png;base64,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";
const DoubleCog = ({ size = 22, color = "currentColor", style }) => jsx("span", { "aria-hidden": "true", style: { display: "inline-block", flexShrink: 0, width: size, height: size, backgroundColor: color, WebkitMaskImage: `url(${DOUBLE_COG_SRC})`, maskImage: `url(${DOUBLE_COG_SRC})`, WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskPosition: "center", maskPosition: "center", ...style } });
const BsBuildingsFill = bsIcon([{"d": "M15 .5a.5.5 0 0 0-.724-.447l-8 4A.5.5 0 0 0 6 4.5v3.14L.342 9.526A.5.5 0 0 0 0 10v5.5a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .5-.5V14h1v1.5a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5zM2 11h1v1H2zm2 0h1v1H4zm-1 2v1H2v-1zm1 0h1v1H4zm9-10v1h-1V3zM8 5h1v1H8zm1 2v1H8V7zM8 9h1v1H8zm2 0h1v1h-1zm-1 2v1H8v-1zm1 0h1v1h-1zm3-2v1h-1V9zm-1 2h1v1h-1zm-2-4h1v1h-1zm3 0v1h-1V7zm-2-2v1h-1V5zm1 0h1v1h-1z"}], [0, 0, 15, 16]);
// Menu item pictures: charcoal when the item is closed and its own colour when it is open.
export var NAV_LOGOS = {[CID.hr]:{"off":"data:image/png;base64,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","on":"data:image/png;base64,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"},[CID.finance]:{"off":"data:image/png;base64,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","on":"data:image/png;base64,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"}};
Object.assign(NAV_LOGOS, {[CID.development]:{"off":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAVIUlEQVR42u1dW2xc1bn+1mVfZmbPZXtm7MSxHWIbAgfUC4GcYjDQpBKtxEOF1PahrSqhPvTpvJzHqhVCfaiQjmhLSx8aIUSbCGgVVAqKqrQpPUmcgARVgmuqkFaO7ZCbHU/GM9579m2dh85aZ2Y84yT2jGNgthQljvfs2fu/fv/3/2svghs8hBAUAAghUfXneBAEY5TSLwoh/lMIMRhF0W2UUl0IgU/iQQhBFEUepXSaEDJLCHk7iqK/cM4nCCHLzeR03WveoPAZISSs/vveIAi+DeBxxtgoIf9/iSAI8EkVfq0SOOe1skEYhmcBvME5/zUh5L1Gma1ZAVVtCkKIqFQqn2WM/ZAQ8gSlFADgeR4AhNXrEFKrjU/wIf5tZfIP03UdABBFEYQQB8MwfNowjFNCCCmXlt5AVxM+ISR66qmniO/7P+Kcn2SMPREEgfA8L/A8LyKEgBDCCCH00yJ8SEv79zMzQgg8z4s8zwuCIBCMsSc45yd93//RU089RQghkQxLN+wB0n2Wl5e367r+AmNsj+/7iKIopJQydI+Wh5SRpmkIw/CI53lPxuPxc61CEmklfNd1b+ec/5kxNuh5ng+Af5qsvA0hKtB1XQvDcDYIgr2maX7YTAmkWdhxXfcOzvmfqsIPCCG8K9Y1KSLQdZ1XlfAl0zTPSBmvUIBMuAC2+b5/QtO0Add1uyGnDSHJNE3m+/6cpmkPADhfm5hpjSIIAFQqlf1V4Qdd4a//oJQy13UDTdMGKpXK/kZ505rQE3qe97RhGA9XKhWfUtoNO+1TAq9UKr5hGA97nvc0ISRUBVtN6LkrCIK/CSFYFEW0m3Dbn5gppREhJOScfx7ABwAIrcYj4brujznnehRFoiv8ztQOURQJzrnuuu6PCSECAJFx/7OU0r9FUSRWK866R3vyMqWURFH0ecMwTtFqpn6Sc06EEFFXPh0PRRHnnERR9KTMAbFKpTKladptVXqh6wEdVoCu69T3/WnDMP6D+L6/hxDyZ9/3u7F/AxOypmlECLGXRlG0hzEGAN3ws4F5gDGGKIr20CiKHrqZ3kD3aA8oqubehyghZKCrgFujAELIAHEcp/JJbiN+DNqbVI+ibvi/BSQdKKU6l8LvesCtUQLfQOillFxtZW42aHhL7o9vmKY5h2xeh2FYN0EhhLglCiGEqO/WNA1VOI5KpYIwDCGHDzp6D47jiE5aFQDEYjEUCgVMTk7iww8/xKVLl+A4DnzfRyqVwne+8x1kMhkllE5bOmMMxWIRv/jFL1AulxGLxZBIJNDX14eRkRHcddddsG0blUql4/fEO/mglFIwxvDHP/4Rv//97/HRRx9BCAHOOTjnoJQik8lgfn4e8XgcmqZtiCdUJxlw9uxZlEolaJomR0rAGEN/fz++8pWvYHx8vM5LPlYKkDf8q1/9Cm+++Sbi8TgymYxydRlnpXf09vbWDTx12gvCMEQ8Hq8LjVEUIQxDzM/P44UXXsDMzAy+9rWvQdM0UEo7ogTeiZATRRHi8TgOHjyIP/zhD8jlctA0DZxzMMZAKVX/1jQN1ZGXumt0yuJqr2/bNhzHgRBChRvGGEzThGmaOHLkCDKZDL785S8r72g0sHUroN3wUwgBTdNw4cIFvPHGG0in09A0TSkgnU5j69atSKVSMAwDhmEglUqteKBOwWJCCMIwhGVZ+Na3voWPPvoIhUIBhUIBZ8+exfz8vEq+8Xgcx44dw913343BwcG6UNSu++OdsDBd1/Huu+9icXERtm0rq8/lcrj77rth2zYSiQRM04RhGEgkEjAMY0OREOccfX19ME0TrusiCALs3LkThw8fxuzsrAqVS0tLmJycRF9fHwzDqPOCTakAQgiCIMA//vEPMMaU8HVdx8jICPr6+pDL5ZBOp6HrujqHc76hCqCUwjRNVCfY4Ps+8vk8PM/DgQMHZKUKAJiZmUGpVFJhc9MrwHEcXL58WQlVCIFkMone3l7kcjn09vbCNM06nL3RdYCccpYCNU0TQRDgzjvvRG9vL+bm5hRSKxaLWFpaQjKZbDsiou0OP4QQuK4L13XrFJBIJJBOp5FKpZTwJRJaywPVfnY9ApGfl8Agk8kgn88jCAL1+0qlguXlZYRh2Pbc1BHcF4YhGgk+XdcRi8Wg6/q6hSZhZO13SAi7XuvUdR2WZam6QCZtz/M6AgzaioJqqYVmMVe6vPSKtVyfc45isYif/vSnKBaL4JzDtm08+eSTsG0bURStWQmyeNQ0bcX9RVGklNJOmfFOx9kq733T1ilxdxiGKz7neR7m5uZQLBZhmiYqlQoWFhYQj8dVUXW9a6yHrGsrGNjoxHcjGFrWEsvLy+CcN7VGwzBgWRYsy4JhGCgUCqhUKnVeyDlHuVxueo21evfHQgHrudkoipBIJDA5OYnvf//7OHHihIKKraxRCAHP81SICMMQiUQCb7/9Nn7wgx/g/fffV3zPZlMC3Qje5UYfQBZx7733Hn7yk5/g0qVLePHFF3H06FEVShqvURtahBCIogiWZeHo0aN4/vnncenSJezbtw/vvvuu+v1mUgLdLNYv4/XCwgJ++ctfwnEc9PT0QAiB3/zmNzh+/HhLJdSir0QigWPHjuG5554DIQTZbBZBEOB3v/sdzp8/3xYlbGoFyKQrQ8aNQs5ajuaxxx5DIpFQHiGEwIEDB+qU0Gj18rPHjx/Hc889B8YYLMuCpmlIJBLYuXMnfN+H67prCou1SmsrCmo3DCWEYHl5GY7jrFrptvpeIQTGx8dRLpfx1ltvKVjo+z4OHDgAxhhGR0frkm0QBIjFYnjnnXfw4osvglIKy7Kg6zo0TcPIyAiGh4frKOVm39/IxMrn8TwPvu93JBTRdhdgnHOcP39ecSeyyrzRZgulFJRSjI+P46GHHlIVqcTm+/fvx4kTJ5RnSM7mgw8+wP79+0EIQTKZVOzr8PAwRkdHkclkFDN7vfuIxWJ15ziOg0KhoBL8pgpBtcVJPB5HpVLBkSNHlCBlAZZMJlcNR7XIRjKkjz76KB588EHVL5Bo6NChQ3AcR1W/juNgYmICAFTYqRW+5J8sywJjrKX1ygJxy5Yt0DStLsT9/e9/V/SKvNd2eMG6FRCLxWAYBiilmJmZwc9+9jNMTU2ph6WUIplMIpvNqp+bHZIVlU0ayR3t3bsX4+PjCIJANfelEOW1oigCY0zdByEEo6Oj2LlzJ/r6+tDf349MJlPHvrZSgO/7GB4eRl9fH3zfV6TduXPn8Nvf/hbnzp1DFEXQdb2u6NvwSlgmzZdffhmzs7NYWlrC7OwsHMdRrUfOOTRNw/DwMNLptBJQs8NxnBWJToaXL3zhC3AcB++8844KIbWeVEvKCSGwfft23HbbbbAsC8lkEpRSVCoV+WoFEEJa9h+iKEImk8GePXtw8ODBOuW+//77OHPmDLZt24Z0Oo2BgQE89thj6+plr4uKCIIAR48exezsLCzLgmmasG1bWXQymcSOHTuwfft2pFKpFbFVQs9yuYxnn30W8/PzyvVbNfhXo4NlSJidncX09HRTRQkh0Nvbi+9+97tNw6I8595774XrupiYmECxWEQYhjAMA2EY4p///Cd838f58+exe/du2La9ZiXw9SAeWbXato14PA4hBFKplHJ5mfhyuRyy2axiQhuvEwQBrly5goWFBRiG0ZJTavWQtf8XRRGWlpYUW1obp6X3cc7VdzW7J2nxu3btQl9fH2ZmZnD58mWcO3cOxWIRlmWp8Lu4uIhEIrHmhtKaYajE+xLlSMuRQ1eUUmzZsgVbtmxBLBZDPB5XsbeRNZXcTjKZhGmaLenn1argWiHXTl00U6Su67h27ZoaFmh2XU3TkM/nEYYhLl++rAxOeqB8Xtd1FTJaiyx5O6CnvCnZQ52fnwcAnD59Go8//jjuv//+63pTIpFQya2RvvB9H4yxOk6+lbVJ6609p/FczrlK6q3uJxaL4eTJk3jllVdw6dIlMMYQj8fr+sKNHrahOUDG5V27dmFmZkZh5TAMEYvFEIYhrly5gpdeegmEENx33311fdZaLzJNE1//+tdx4cIFlMvlugeT3jE9PY3JyUll3avByMHBQWzbtm3F98lzdF1HPB5vmYRjsRgmJibw7LPPKggtEZRpmqrISyaT6+4Rr8sDGGPYu3cvLly4gKtXr6JQKGBqagrT09NgjCEWi8H3fRw6dAiDg4PI5/NNQwPnHP39/UgkEnBdV1mmnC86ffo0Tp8+vQLtNAtFYRji7Nmz6O3txT333FMHV+W5jLGmkxiSwr527RpeeeUVNUYj0dzWrVsxNDSkQmU8HkcqlVrXQBlf72SBpmnI5XJIJpPo7+/HwMAAXn/9dZw/f15h5cXFRZw5cwa2bSsBNF7HMAxks1klfMntnDx5Eq+99hoopSvyiMxBEh1JpXieh7/+9a+wbRu7d+9WnlAbkppNYsg+xNTUFC5evIhUKqWKyWw2q2ZGU6mUav40NoE2VAEST+u6jiiK4Ps+stksdu3ahXPnztVByosXL8JxHFWMNUI/OS9aK/yJiQns27cPhBCFNBhj2LZtG+bm5tT1YrEYent7MT09raCt7/t47bXXYBgGHnjgAYRhuELxrRDV3Nyc8nCpgIGBAeTzeeTzeVXUyd+tp8dN29FylHSDdMsdO3YozCzPWV5ergsvq3XLkskkJiYm8POf/1xV0pJYu/322zEyMqJgpvzcyMgIPvOZz6j8IRswL7/8Mk6ePAnOed13txJYGIZwHKdOqJqmwbZtZDIZBblrZ1w31WgiY0wNXTmOU/dgtcijFRupaRqOHz+O559/vo7VlNzOHXfcsSLkSP5o9+7d0HUdJ06cUOExCAK8+uqrAID7779fhaPV2NBaqCmfKZFIqHDTTOhrlWNHOmISMTSjFq438bCwsICXXnoJQgilSElnjIyMIJfLIZfLKQVIYcg6Ynx8HGNjY+q7TNMEIQSHDh1SDZnVhNUM5sq6oBPj87ST0xDNWpKtBCBHGpPJJL761a8qDkfTNOzYsQOjo6PI5/PYsmWLqkSbjRqmUik88sgjGBsbU/8fj8dxzz33IAiCm27INC5barcC+GZbuhmGIe677z6USiVMTEwoSjmbzaKvrw/JZHJFc6RRCZRSPPLIIyCE4NSpU9i5cyeGhoZU0lyvUW1qBaw3p0gh7dq1C5lMRmFxyedL6NhqNFEqgRCCsbEx9Pf3wzAMpNPpdZFmnZoN4ptxAbMU2J133gnP89QarlrUITmfZkhE1hU9PT0wTRO+7yMej9fVEZvl4Bu9FLSxf9wKjhqGobpPtVS0PCeVSqkOVTNkIj1B1harNYOaoaBGS7+Re980s6GtOJabmRNqfEl2bY5IJBL4xje+gYsXL6rJN1m1NkMvNxMmG9Ha9XoPm8oDJEcjC7Nai/J9v23rgjnniub2PE8hnfW2CCU5WC6Xm+alj0UIksVULBars5KlpaU6JbRrdUstH9SOytTzPFy+fLnuWrWLuLHZB7OEEHXEmrT2+fl5zM/PqzCynskCGZ50XVfrzORS0rWgGtmVM00Tc3NzmJmZUY0hyUO1qoA3pQIYYxgeHq6LlZVKRfVXZYKtJeDWg83XKhjJiGqahmQyiXK5jFdffRWe56nlSYwxBV87sVaYd6qYktStRCqcc/zrX//Cvn378PDDD2N4eFh1l5olUGzA+ytKpRJ834fjOJiensbhw4cxPT2tqnDZBevt7VV8VNvlde3aNdGJhdphGOLNN9/E4cOHVbsxiiK4rqtwuVyT9b3vfQ+5XG7VNmK7PbRQKOCZZ57BtWvXEIYhyuWymkfinKtmzfDwMD73uc9hcHAQPT09bV+szTsy804poijCgw8+iPn5eUxOTqo5Ibn+KgxDtfbq6tWrinJu90LoVkbi+z6WlpZQqVRgmmbd4Jj8e+vWrdixYweSySTi8fiKHNOOe+SdXIcrJ50zmQympqZQLpfrYKpMpsViEZVKpS2TZjcTgmSNIK1d3k8sFkN/fz+GhoaQz+fR09PTsYXkHVWAruuwbRtjY2MYGhrCzMwMFhYW1JJPKYR2zlreTBgaGhpCuVxWBhGLxZBMJtHT0wPbtpFOp5HP59vSfG+ZAwqFQkefOgxDVCoVlMtllMtllEol9a4gOU2dzWYVzbwRL0mSeP/q1au4cOECSqXSCmhrWZbq/XbyNTodV0BtUvZ9H57nwfM81R2TRVUnsfZqrcdyuazobTkYrOu6gsqdRmcbooBGhNQYctrR3F7raGXtDFLtlF+n0ZjKAbXreLFBL8m4FctBV+s93Kr7oZSChmHodd/ZjVvV/fMogNkqEum+OBQb+vZ0AJilQoi5aondVcAG6qBK189RSumxKsbtKmADFVCtto9RzvmR6qhGd+eMjTtolaQ8Qi3LOuF53nQsFuvuIbNBW5jEYjHied60ZVknOCHEWVxcfN00zf9yHGfVrVe7R3vqUtM0qeu6rxNCHLmT3gvlcrm7hdUGhZ9yuSyEEC8AABVCsJ6enlOu676RTqepECLoyqhzu6um02nquu4bPT09p4QQTG1luLS0dBel9G9BELAwDLtbGXYA+zPGIs55GEXR55PJ5L+3Mqxuq0pTqdSU4zjPpNNpBqDrBe0/gnQ6zRzHeSaVSk0BoISQSFq59ISoUCi8lUqlHl5cXAwYY7xbILeFcghs2+bFYvF/M5nMo1L4ABTiEbIQC8Pwm8vLy3OWZfGw3a8G+RQeYRiGlmXx5eXluTAMv9ko76Zbms/Nzd2RyWT+xBgbLJVKQXdv4TX3QYKqIc8WCoUvDQwMrNjSnDa4SySEYAMDA2cWFxf3BkEwa9s2F0L4XbLu5hKuEMK3bZsHQTC7uLi4typ8Viv8pvRDdbdnNjg4+OGVK1fGXdc9ks1mteoWrN2QdAN7yFNKSTab1VzXPXLlypXxwcHBD6vCD5vu6NZCiwohLS4uPq1p2n+bpmlWO2hhddfVbuFWlXuVxmGZTIa4ruv6vv8/tm3/sPo72mj5uJHtC2WNQAgRV69e/ayu6z8UQjxhWRbK5bJcbxXKTeo/LbVDNRzLP0z2tKvN/YOe5z1dLbSkXKJV9zS8gS9U7lMqle6NoujbAB4HMGqaplqC2q7p580OK2u3Y6ka4VkAb1BKf21Z1nuNMrvuppI3qAQqE3X153ipVBqLouiLAP4ziqLBMAxv+yTvSyn3f2SMTVNKZwG8TSn9i2VZE4SQ5WZyut7xf1U2uIXG21bpAAAAAElFTkSuQmCC","on":"data:image/png;base64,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"},[CID.sandbox]:{"off":"data:image/png;base64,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","on":"data:image/png;base64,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"},[CID.devlist]:{"off":"data:image/png;base64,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","on":"data:image/png;base64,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"},"admin":{"off":"data:image/png;base64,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","on":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAaO0lEQVR42u1dW3Ac1bVd53T3dE93z/uh0duyZGHZAr+IscklXCCmiCt8hEqlKknlJ8n3/bn/KYrKB3El+U0CCcYJKSqhSLBjIBTYxhcbbIyRLRu/ZGxZlvV+a0bT774fmXPSLcnGEIkaJeqqLkvWTD/23mfvtdfe5xyCuzx836cAQAjxKr+rjuM8SCl9xPf9B3zfb/Q8bw2lNOL7Pv4dD0IIPM+zKKW9hJCbhJCTnucdEUXxfULI3GJy+sxr3qXwBUKIW/l5q+M4PwDwTUEQ2gj55yUcx8G/q/CDShBFMSgbuK57FcBBURT/QAj5eL7MvrACKtr0CSG+aZqbBEH4CSHkKUopAMCyLABwK9chJKiNf+PD/4eVsVOIRCIAAM/z4Pv+X1zXfUaW5bO+7zO53HY00DsJnxDiPf3008S27Z+KonhCEISnHMfxLctyLMvyCCEghAiEEPqfInwwS/vHOwuEEFiW5VmW5TiO4wuC8JQoiids2/7p008/TQghHnNLdz0C2PCZm5trjkQiLwiC8Kht2/A8z6WUClg9bnswGUmSBNd1D1uW9UNVVW/cziWR2wnfMIx1oigeEgSh0bIsG4D4n2TlS+CinEgkIrmue9NxnMcURelZTAlkMbdjGEa7KIrvVITvEELEVbF+IUU4kUhErCjh64qiXGEyXqAAFnAB1Nu2/YEkSQ2GYay6nCVwSYqiCLZt90uStBPArWBgpgFFEAAwTfOPFeE7q8L/1w9KqWAYhiNJUoNpmn+cL28acD2uZVnPyLL8NdM0bUrpqttZOiWIpmnasix/zbKsZwghLk/YAq6nw3GcLt/3Bc/z6GrAXfrATCn1CCGuKIpbAFwEQGjFH/mGYTwrimLE8zx/VfjLkzt4nueLohgxDONZQogPgDC/v4lS2uV5nn+n5Gz1WJq4TCklnudtkWX5LK1E6h+Kokh83/dW5bPsrsgTRZF4nvdDFgOipmlekCRpTYVeWB0By6yASCRCbdvulWV5A7Ft+1FCyCHbtld9/5cYkCVJIr7vP0Y9z3tUEAQA8FbYS4TOlRYHBEGA53mPip7n/dfnqQ1UQWYJQggEQQCjxT3Pg+u68H2f/1+1g6LKc/+XSAhpWAkK8H0fhBBEo1H4vo/p6WmUy2X4vg9VVRGLxSAIAkzT5J+tdgUQQhpIuVw2q72M6HkeZFmGZVk4ceIETpw4gZs3b6JcLoMQAk3T0NjYiK985Su4//77oSgKbNuu6tHAypvENE2fDetqPFzXhaqquHbtGp577jlcvHgRlFLIsoxK7ILv+7BtG4QQrF+/Ht/73vewdu1aOI4DSmlVvhtzl6RcLvvVbPnRaBQXL17Ez372M0xNTSGVSnHBzxes7/uYm5tDMpnEj3/8Y2zcuBGe51X1SKDV7PMjkQgGBgbwi1/8AsViEZlMBoIgQBAESJLEfxYEgStD13WUSiW8+OKLuH79Or/WqgK+oJ98+eWXMTo6ikQiwTsS2KlpGqLRaJB1hOd5UBQFU1NTeP3111EqleC6btW+o1jN1n/16lWcPn0a8Xg8JHxN09Dc3IxUKgVRFDExMYELFy6gWCyGlNDT04MrV67g3nvvrVpXVLUKEAQB3d3dKJfLSKfToJSCUopoNIqNGzeirq4OsVgMsiyDUoq6ujq88cYbME2TuyTbtnHlyhWsW7cOqqquKuDzHI7joL+/nydcTHiFQgENDQ3I5XLIZDKQZRmO4yCTyaC3txcnTpyAqqr8OqOjoygWixw1VRsiol8mZeC6LjzPCyEYz/NYQ1OIVjBNEwMDA7wLjRACSilSqRTS6TRyuRwSiQRUVYWu60ilUmhrawtdhxCCiYkJlEol3rX3eZ9luakO8ctACJ7nQRRFRKNReJ4HwzDgOA4EQYCiKKCUwrIsHixVVcXx48dx48YNHmRZDEgkEjz4MjhKKYUoiqitrUUkEuF0BaUUo6Oj6OnpQXNzMxekIAg8oy6Xy7BtG6Iohp6F5RBBQ1pxLog9tKZpmJiYwNGjR9Hd3Y2RkRHYtg1ZllFfX4/Nmzdj/fr1iMVicBwHR48exb59+0Ap5S6IEIJYLIZUKoVIJMKFz5Tjui7q6+tRKBRw69YtCILArfftt9+GoijYsWMHNE1DsVjEyZMn0dXVhYGBAViWBVmWkc/n0dnZic2bNyOdTsOyrGV3WWRubs5fzkxPFEUcPnwYr776KoaGhkAIgSRJ3Lpc1wWlFPl8Hvl8HtPT0+jt7YUkSdzKZVkGIQQbNmzA/fffj4aGBiQSiZCFMqs/ePAgXnvtNWiaxv/Ptm3Yto26ujrE43EMDQ1hcHAQvu8veBZCCGpra7F792489NBDXAHLpYhlVYAkSdi3bx9ee+01qKoKVVUXzWI9z4NpmrAsiyMdFjAjkQgIIchms9i+fTuam5tRW1uLaDS6QCiu62J8fBzPP/88+vr6oChKyKeXy2U4jgNRFENURvA6vu/DNE3Yto1du3bh29/+dkhJKyIIMwrhwIED+Otf/4pUKgVd13nWKooi/zkIL5PJJGKxGMf7DGLG43F0dHQgnU4jHo+DdSMvdiQSCTz55JNIp9OwbTt0D03TkEwmoWkaf4bgszBFKIqCWCyGQ4cO4e9//zunu1eEAnzfhyzLuHTpEl555RUkEglOG0QiEYiiCEmSuGUD4AJnFAP7nCAIyGazuPfee1FbW4tMJgNd129LsDFBt7S04KmnnkJdXR13K7e7hyiKoWcJxhZVVXHo0CF88skn8H2fo6aqRkEM/r355psol8vIZDI8FoiiiHQ6jZqaGiiKAsMwMDw8jKmpKW5hlFJIkgRN01BTU4P6+nqk02nk83mk02kurNs9NxNoa2srvvWtb+HMmTO4fv06isUiHMfh6EiSJMRiMWSzWaiqCsuy0NfXh6GhIVBKeTJomiaOHz+ONWvWQFXVJY8F4lILXxRFDA0N4cKFC9A0LVS9KhQK6Ojo4PhdEAQYhoGJiQnMzMyEYoCu6/xMp9NIJBJQFIXx6LfljliQ1zQNdXV10HUd99xzD0ZHRzE7O8vdEruHpmmQZRmiKGLDhg04evQoenp6OJyNRCLo6+tDf38/WltblzyZWxYFDA4OYnZ2lgdKQghkWUZrayvy+Tyy2Sx3JbZto1Ao8CDM0BNDQfMxP3NlLCiykeB5Hmzb5lbOPiNJElRVRT6f58GV3SMSiUBRlJBiBUHAzZs3YVkWRFEEpRSGYWBoaAjNzc3cjVV1HjA7O8vJL/ZimqYhk8kgl8shm82GXInjOHAchyMWhv/ZyzJyLhKJYGJiAp988gkGBgZQLBYBALFYDIVCAU1NTUin0/x67PssqDqOE3J1wQDMUFRLSwtyuRyuX78emgtWLBZhmiZkWa7uRIzFgPkY3XEcqKoKTdMWJFLMGpk1z4eFqqpifHwcb775Jj744AOMjY3BcZwF38/lcti+fTsee+wxZLNZ7tKYC7zdPYI/R6PRBTQFMyJmJFWrAJaRJpNJyLK8gJOZmZnh2Hx+JrtYssPg7KlTp7B3717cunULmqZBVVWIosg/z+4zMTGBAwcO4NSpU/jOd76Dbdu2ccrjsxIq13WhaRouXLiAvr4+DnVZTJFlmSd2S1n0p8vBYtbU1CCXy4Ws1LIsHDlyhBNsn4WrPc+Dqqo4cuQI9uzZg/HxceRyOei6zkfQ/DMajSKRSGBiYgLPPfcc3n33XVBKecvKZ+UtQ0ND2Lt3L+eG2CjWNI3XJJYaBdHFmL8vejJrjMVi2LhxIw+IDNINDg7it7/9LS5duhQSzPzTdV1Eo1F89NFH+PWvfw1ZlhGPx7nfliSJC4gJhVm57/tQFAWCIODPf/4zTp06FZxCuui9FEXBp59+imeeeQbXr1+Hrus8d2A0ia7rkCRpwaj7V89lo6N37NiBbDYbUoKiKJicnMTevXtvW69lSGpsbAwvvPAC98vMh7MMOZvNoqmpCc3Nzchmsxy7s39FUYTv+9i/fz8GBgYWpZWDdeef//znGB4eRjKZ5OiJUgpd19HU1ARVVUMJW9VmwixgFQoFPPHEExzFsFJhNBrF1NQUDhw4gGKxuMAVsUz6rbfewsDAAB/6LJtOpVLo7OzE1q1bsW3bNjzwwAN4+OGH8dWvfhWpVIrTyAzDj4+P49ixYyG6e/79fv/732N4eBipVIrfiyV069atC7m+qlcAw+qUUmzatAm7d+9GJBLhlADr8/n000/R3d29gGdhNd6TJ0/yzJNdL5FIoLOzEy0tLWhoaEBTUxOamprQ0tKCrVu34hvf+AYymQzvEWKE4MWLFzE0NMTdEHNJiqLgzJkz6OrqQjKZ5G6HxZP169fz2nM8Hl9S/L/s9QBW4Ni2bRtkWcbrr7+Ocrkc6ue8cOECNm7cyIk6ZrW9vb0YHR3liRzz/W1tbSgUCsjlckin05zR9H0flmUhkUigXC7jlVde4XmIIAiYmZlBX18fampqQrgfAD788EN4nsddjiAIUFUVGzZsWFD6XA5GlC5nS4ksy1BVFZs3b8b27dthmmYoKI+OjmJycjKEUgghGBwcDMFH3/cRj8dRKBSQyWSQzWZD+YQoipzu7uzsRG1tLUzTDLnE0dFRmKYZSvaKxSJu3rzJIScTcGNjIxobG5HL5ZDP56Fp2sqio+crgfExkiRxaMpKfzMzMyE0BAAzMzMc3TAFqKqKRCKBeDzOS4fBzzDXl0qlkM/nYdt26Dnm5uZ44y7D8XNzcyiVSjynYIaRzWZ53VnTtGUt5i97TZj5VVYPnl8EYfRAEMYGM1DmriilUBQl5ArmP3vQhwczVjYKghluMGsPCpfB0lgsFuKglktO9Mvq77x27Rrm5uZClsuEOV8obMgH8fLs7OxdlQYdx8Hw8HBI0QzCzr+PLMvQNC0kXMMwMD4+DkVRVn5biud50HUd58+fx9/+9jde22VKCFa3gpxLPp+HJEn/TFYoxfDwMIaGhiAIwqJwkiVvPT09uHr1KifNGKxkydV8w2hoaODXY1RDV1cXrl69CkmSlqUI86UogL3gyZMnsWfPHpRKJe67WaJTKBQ4F8+E5TgOGhoaeBIXtOx3330XIyMjnFQL9vHouo7x8XG89NJLvA2GKZqVItm9g3zOfffdB0mSFsSLl19+GSdOnLhj/aHqa8KnT5/GL3/5S1iWtSC9z2azKBQKUBQlJADP85BMJnHfffeF8DyjMl588UWcOXOG43jmp7u7u/Hss8+it7eX34sFz5qaGj7aWPxgtYh77rkH7e3tMAwjlEVbloWXXnoJH374IR9hK6IvaDEqgfl0ls1qmoa2tjbeZDWfrfQ8Dzt37kR3dzemp6e5K5BlGQMDA/jVr36FNWvWoKamBgAwODiInp4eeJ7H21XYvYJUAnOBQWtXFAWPP/44RkZGUCwWUVloCZIkwbZt7N+/H4VCAfX19cvS4EuXq7P57bffxtDQEGKxWAid6LqOjo4OFAoFJJNJ3jQ7H2Xk83ns2rWLJ1rsX5Z89fT04MiRIzh8+DCuXLkCRVE4YceoBEmS0NbWhmw2yxt55yuAEILm5mY8+eSTiMVifGoTSwqnpqZw/PhxWJYVyqSrFoZSSjE9PY2PPvqIk2jM7SSTSXR0dHC6OplMLliBMNjdsHnzZszOzuLw4cPcr7NAqev6ovdm94pEImhra0NjYyNSqRSfxDcfUrIuiY6ODoiiiDfeeANjY2OczJMkCT09PRgeHkZdXR03hKocAeyBb926hbGxsQVIpLW1FbW1taipqUE2m+UKuh2VIcsyHnjgATzxxBOIxWK8iy5Yrgy2ljC3E4vF0NHRgbVr1yKbzXIq4XYQVpIkKIqC9vZ2PProo9wNspFXLBZ5dl7VFbFg9Yv1frLhrGkaL8jncjmOiO6UwEUiEWiahi1btiCdTqO7uxv9/f0ol8uc3AtyRdFoFNlsFvX19aFsNtiRd6eMnVKK9evXI5fL4datW5yL8jwPk5OTsG07FMirloxj6CVYvGBug1EJQYHM5+qDgmUdCy0tLUin0xgZGcHIyAimp6dhGAaPObquIxaLIRaL8Xb1ZDLJUdLt7jE/i47FYjwQB//G+kuXPAYsRy1A0zQOLZnwp6en4TgOz0hZ4A1y/Qxyuq7LhztDKszN6LqOQqEAwzA4x8+EF4lEeL9PNBrlzxAEAfM7MdgzMJQ1MTGBgYGBBd9lSqlqBbCEKZ/PIx6Ph6iHYrGI06dPY926dXxoC4LAqYORkRGUy2Ve7WJuiqEPNjeM8TSsByjY8y9JElcmC8rRaBSGYWBgYIAzotFolDOdDOKyDHv//v2Ynp7m9QFmAJqmcYUsZVFeXI6J1ZlMBq2trfj444+5xYuiiHPnzsEwDOzYsQPpdBrDw8Po6upCT08PSqUSD3qqqqK+vh47d+7Ezp07+TSkYIsj67pYrLOCWbNt23jrrbfw3nvvYWBggC9twAJ1a2srNm3ahJqaGszMzODYsWM4e/Ysh86sEJROpzmKWuo8gExPT/vLMSnj/Pnz+N3vfheilFmLOEMzrD7AsmHmllzXRWWlXnR0dOC73/0u6uvr+fc+KwtXFAWDg4N4/vnnce7cOd4BxyAquwerD7DMl00CYYpmzWBbtmzB+vXreavjUlLTS64ANgpM08TBgwdx9OhRPh2I+XTG4QS7nG83HahUKqGmpgY/+tGP0NTUdEdGNFhk37NnDwYHB/kMy2CzWPD6TBnzOyyYQbS0tKCzsxP19fXI5/N3bI2vGi6IWdDDDz+MrVu3clTELJC9YBDDs7+xv7NRE4vFMDY2hj/96U+YnJy8YzbK+jh/85vfYGhoiHdLsCDKXMj8uQnBZwnGkfr6eqxduxbJZBLxeDyUNFY1DA1CuscffxzxeBznz5/H3NwcD5jBahYLlrIswzRNTE9PhzrtVFVFX18f3n//fezatWvRBlnWyHXo0CFcunQJ6XSaJ1ns86qqQpIklMtllEql0CgMWj+LQU1NTbwmvNiMnKouyrMVTVKpFB588EE0NTXh2rVrHO0w5BGNRvnUUza/d3h4GGfPnuVFfEbwnTt3Dlu2bEE+n18wSYPVeN977z2eZwTrxWvWrEE2m4WiKHwq08jICFdEsLMul8vxPCKXy3HrX1EKCMJAltXm83nMzMygWCzymi3ru4xGo1xwLS0t0DQN77zzDrdSURQxNTWF/v5+pNPpEIPKfP+NGzcwODjIq1nse62trWhubkY8Hufsa0tLC0qlEorFItuIIvQssVgMiUSC5xPLVhNerqmp85XA+v3j8Tifhzu/T5+9qOM42Lp1K7q6ujA0NMQFats2xsbGYJpmSCgsuA8PD/MWchZwdV1HbW0tzy2YQTiOA8uyYFnWgjkDsixDluXQ5LzFIO+Kmagd7DZTFCU034rFgKBLYYE5n8+jv78/hK6Gh4d5EhbsMRIEATdu3PjnQkiVa7FqGMPyLJCyrDnYM7rYs9yNka2Y5WpYkAti7CANMZ8cq6+vD3WyCYKAy5cvo7e3l5cyRVFEMpnE5cuXcezYsVAzF6UUsViMZ9DzW+KDCOl2z4L/xMU6mADa29uhqmoIrZTLZbz66quYnJxEZ2cnKKW4fPky9u/fj1KpFCpHskkbDOZW5btOTU351bpcmWma2LdvH7q7u6FpGifeLMvinI7v+5iZmeHBM5hE1dXVYfv27WhqakImkwnVnrG6YtbdxY1HHnkkNOmaoRVd17n/ZpOvg0uZ6bqOlpaWBQ1Wqwr4nEdjYyN2794NVVXhum4oi2VoJUjQsUSqvb0dNTU1oemt1XiIy933gn+xzV0QBHR0dIAQgmPHjmFkZCSUTQeLKywgt7S0oK6uDplMhs/Ur8bF+yilEF3Xtap54VbWhNXe3o54PI5Lly6hv7+fT+5groqVI2tqapBMJnktuFqtv0KzWGRiYuKqLMutpmlW7erpbGHWubk5FItFTE5O8pIko5MZrme4Px6Ph1ZEqbbV02VZJqZpfir6vt8vimKraZp+ta4fzaw8FovxQn02m+U1A+aS2HwEJvgqXrDVF0WRGIbRL1JKjwmC8HBlIx9UMypihBmbcxCkplniFWQ3q/jwKwZyjMzOzj5KCDlkWdaK2sBhsZi1Uh7f930/Eon8YwMHXdc/sCyrNxqNrqg9ZIIc/gqw+NAWJtFolFiW1avr+gciIaQ8OTl5QFGU/ymXy3fcenX1WJokX1EUahjGAUJIme2k90KpVFrdwupLgv+lUsn3ff8FtlSBkE6nzxqGcTCRSFDf951VGS3f7qqJRIIahnEwnU6f9X1f4FsZzs7OdlBKuxzHEVzXXd3KcBkCryAIniiKrud5W2Kx2D+2Mqxsq0rj8fiFcrm8J5FICABWR8HSH04ikRDK5fKeeDx+AQAlhHjMytlI8Kampt6Nx+Nfm5ycdARBEFfgFlHVSDk4qVRKnJmZ+b9kMvnfTPgAOOLxWSLmuu735+bm+nVdF91q3vlghRyu67q6rotzc3P9rut+f768F93SvL+/vz2ZTL4jCEJjsVh0VvcW/sJFJadiyDenpqa+3tDQsGBLczpvuHi+7wsNDQ1XJicnH3Mc52YqlRJ937f9VV/0uQKu7/t2KpUSHce5OTk5+VhF+EJQ+IsWZCq7PQuNjY09o6OjDxmGcTiTyUiVLVhXXdJd7CFPKSWZTEYyDOPw6OjoQ42NjT0V4buL7uh2Gy1yhDQ5OfmMJEn/qyiKUqkhu5VdV1cTt4rcKzSOkEwmiWEYhm3bv0ilUj+p/I3Ot3zczfaFLEcghPgTExObIpHIT3zff4ptFWUYBgC4bJP6/5TcoeKO2SmwCRzFYhGEkL9YlvVMJdFicvHuuKfhXdyQD59isbjV87wfAPgmgDbWa+k4zrLMoarW2gRr+K0Y4VUABymlf9B1/eP5MvvMTSXvUgmUBerK72qxWHzQ87xHADzgeV6j67prqn1fyqXY/1EQhF5K6U0AJymlR3Rdf58QMreYnD7r+H+hr1ZAH2L9xAAAAABJRU5ErkJggg=="}});
export const NavLogo = ({ id, on, size = 26, cold }) => jsx("img", { alt: "", src: NAV_LOGOS[id][on ? "on" : cold && NAV_LOGOS[id].cold ? "cold" : "off"], style: { width: size, height: size, display: "block", flexShrink: 0, margin: size === 26 ? "-3px" : 0 } });
export var FOOTER_ITEMS = [
  { id: CID.home, label: "Home", Icon: (p) => jsx(iconLibrary("Reservoir Business Logo"), p) },
  // The Boardroom dashboard of the Little Black Dress menu. Only the dark dashboard menu lists it.
  { id: CID.boardroom, label: "The Boardroom", Icon: BsBuildingsFill, lowest: "Access1" },
  // The Operations dashboard of the Little Black Dress menu. Only the dark dashboard menu lists it.
  { id: CID.ops, label: "Operations", Icon: (p) => jsx(DoubleCog, p), lowest: "Access2" },
  // The Support dashboard of the Little Black Dress menu. Only the dark dashboard menu lists it.
  { id: CID.support, label: "Support", Icon: (p) => jsx(iconLibrary("UserStar"), p), lowest: "Access2" },
  // The Quality dashboard of the Little Black Dress menu. Only the dark dashboard menu lists it.
  { id: CID.quality, label: "Quality", Icon: (p) => jsx(iconLibrary("ShieldTick"), p), lowest: "Access2" },
  { id: CID.culture, label: "Workplace Culture", Icon: (p) => jsx(iconLibrary("Users"), p), lowest: "Access1", desktop: true },
  { id: CID.finance, label: "Finance", Icon: BsBank, lowest: "Access1", desktop: true },
  { id: CID.dt, label: "Dashboard Template", Icon: (p) => jsx(iconLibrary("LayoutDashboard"), p), lowest: "Access0", desktop: true },
  // The Sinajee dashboard. Only the hamburger of the Little Black Dress top bar lists it, and only Access0 sees it.
  { id: CID.sinajee, label: "Sinajee", Icon: (p) => jsx(iconLibrary("Sinajee"), p), lowest: "Access0" },
  // The Phone screen: the Reservoir Business phone (business-phone.jsx) opened on a computer. Only the hamburger of the Little Black Dress top bar lists it, and only Access1 and above see it.
  { id: CID.phone, label: "Phone", Icon: (p) => jsx(iconLibrary("Reservoir Business Logo"), p), lowest: "Access1" }
];
// What a menu bar, top bar or More menu click opens. False means the id is not a menu item.
export function lbdMenuPick(app, id) {
  const item = FOOTER_ITEMS.find((f) => f.id === id);
  if (!item) return false;
  const { setScreen, setHomeScreen, setOpenPane } = app;
  if (id === CID.home) {
    setHomeScreen("menu");
    setScreen("menu");
    return true;
  }
  if (item.lowest && !hasAccess(item.lowest)) return true;
  if (id === CID.support || id === CID.boardroom || id === CID.culture) setOpenPane((o) => ({ ...o, comp: "", pane: "" }));
  setHomeScreen(id);
  setScreen(id);
  return true;
}

// The screen each menu item opens. null means the current screen is not one of them.
export function lbdMenuScreen(app) {
  const { screen, setScreen, setHomeScreen, setLiveTick, holReload, staff, fleet, setFleet, requests, setRequests, processDetails, processPpe, openNotices, inboxUnread, openPane, paneFor, phonePick, phoneTile, periods, clock, leaveAvailable, phoneProfile, setPhoneProfileOpen, phoneStart, setPhoneStart, requesterAlerts, vehicleDriverAlerts } = app;
  const item = FOOTER_ITEMS.find((f) => f.id === screen);
  if (!item || screen === CID.home || (item.lowest && !hasAccess(item.lowest))) return null;
  const onPick = (id) => lbdMenuPick(app, id);
  const top = () => ({ nav: lbdMenuItems({ onPick }), bell: { unreadCount: inboxUnread, onBell: openNotices } });
  const toPersonal = () => setScreen("personal");
  const toProfile = () => phonePick("profile");
  const dashboard = (name, exportName, props, key) => jsx(LoadedComponent, { name, exportName, props }, key);
  if (screen === CID.culture) return dashboard("culture", "CultureDashboard", { startPane: paneFor(CID.culture), requests, setRequests, fleet, setFleet, staff, onProcessDetails: processDetails, onProcessPpe: processPpe, canEdit: EDIT_ACCESS.includes(SIGNED_IN_AS), counts: LBD_TILE_BADGES[CID.culture] || {}, profilesApi: { staff }, onChanged: () => setLiveTick((n) => n + 1), onHolidays: holReload, ...top(), onAvatar: toPersonal });
  if (screen === CID.boardroom) return dashboard("boardroom", "BoardroomDashboard", { ...top(), onAvatar: toProfile, fleet, setFleet, staff, canEditFleet: EDIT_ACCESS.includes(SIGNED_IN_AS), startPane: paneFor(CID.boardroom) }, "boardroom" + openPane.n);
  if (screen === CID.ops) return dashboard("operations", "OperationsDashboard", { ...top(), onAvatar: toPersonal });
  if (screen === CID.support) return dashboard("support", "SupportDashboard", { ...top(), onAvatar: toProfile, startPane: paneFor(CID.support) }, "support" + openPane.n);
  if (screen === CID.quality) return dashboard("quality", "QualityDashboard", { ...top(), onAvatar: toPersonal });
  if (screen === CID.finance) return dashboard("finance", "FinanceDashboard", { counts: LBD_TILE_BADGES[CID.finance], onChanged: () => setLiveTick((n) => n + 1), ...top(), onAvatar: toPersonal });
  if (screen === CID.dt) return dashboard("template", "DashboardTemplate", { ...top(), onAvatar: toPersonal });
  if (screen === CID.sinajee) return dashboard("sinajee", "SinajeeDashboard", { ...top(), onAvatar: toProfile });
  if (screen === CID.phone) return dashboard("phone", "BusinessPhone", { onPick: (id) => {
    setHomeScreen(CID.phone);
    phoneTile(id);
  }, unread: inboxUnread, onBell: openNotices, counts: { vehiclereport: vehicleDriverAlerts(fleet, staff), makerequest: requesterAlerts(requests), timesheets: timesheetsDue(periods, clock) }, hasLeave: leaveAvailable, profile: phoneProfile, onProfileView: setPhoneProfileOpen, onHome: () => onPick(CID.home), startView: phoneStart, onStarted: () => setPhoneStart("") });
  return null;
}

// Who sees which menu item: the master list FOOTER_ITEMS gives each item the lowest level that sees it; this picks the dashboard menu items and drops the ones above the person's level. main is the row of icons, more is the rest (used by each dashboard's own More panel).
function lbdMenuItems({ onPick }) {
  const pick = (ids) => ids.map((i) => FOOTER_ITEMS.find((f) => f.id === i)).filter((f) => f && (!f.lowest || hasAccess(f.lowest))).map((f) => ({ id: f.id, label: f.label, icon: (on) => NAV_LOGOS[f.id] ? jsx(NavLogo, { id: f.id, on }) : jsx(f.Icon, { size: 18, strokeWidth: ICON.stroke, color: "currentColor" }) }));
  return { onPick, main: pick([CID.ops, CID.quality, CID.support, CID.boardroom, CID.culture, CID.finance]), more: pick([CID.home, CID.sinajee, CID.dt, CID.phone]) };
}

// THE LINE RULE. A dashboard's menu icon gets a line under it whenever any function tile in that dashboard has a badge above zero, on every screen, until the badges clear. This is the only place the badge counts are worked out. The tiles read the same numbers, so a tile badge and the line can never disagree.
export var LBD_TILE_BADGES = {};

export function lbdPayDue(pay) {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Melbourne" });
  const locked = !!(pay && pay.run && String(pay.run.paymentDate).slice(0, 10) > today);
  return !!(pay && pay.ok && pay.run && !locked && (pay.rows || []).some((r) => !r.done));
}

// The date of each thing a team member has sent the office that is still waiting: leave, bank, superannuation and profile changes, team requests, vehicle reports and PPE orders. All of it sits in Team Requests on Workplace Culture, so the tile badge and the menu alert both count from this one list.
function lbdTeamWaiting(requests, fleet) {
  const R = requests || [];
  return [
    ...R.filter((r) => r.status === "new" && (r.kind === "leave" || r.kind === "leavecancel" || r.kind === "leaveedit" || r.kind === "detailschange") || r.kind === "request" && (reqNorm(r).status === "pending" || reqNorm(r).status === "approved") || r.kind === "ppe" && r.status === "requested").map((r) => r.date),
    ...vehicleReportsPending(fleet).map((x) => x.r.date),
    ...vehicleOfficeUpdates(fleet).map((x) => x.r.date)
  ];
}

export function lbdTileBadges(requests, payDue, holidaysPending, fleet) {
  const R = requests || [];
  return {
    [CID.finance]: {
      financereceipts: R.filter((r) => r.kind === "receipt" && r.receiptType === "reimbursement" && (r.status === "submitted" || r.status === "checking")).length,
      payroll: payDue ? 1 : 0
    },
    [CID.culture]: {
      requests: lbdTeamWaiting(R, fleet).length,
      holidays: holidaysPending || 0
    }
  };
}

// The oldest date Finance has waiting: a reimbursement receipt not yet processed (the day it was sent), or the pay run once its payment date has come.
function lbdFinanceOldest(requests, pay, payDue) {
  const stamps = (requests || []).filter((r) => r.kind === "receipt" && r.receiptType === "reimbursement" && (r.status === "submitted" || r.status === "checking")).map((r) => r.date);
  if (payDue && pay && pay.run) stamps.push(pay.run.paymentDate);
  return lbdEarliestStamp(stamps);
}

function lbdBadgeTotal(group) {
  return Object.keys(group || {}).reduce((t, k) => t + (group[k] > 0 ? group[k] : 0), 0);
}

// The icon each component has in the menu bar, by its name in the icon library (source/Reservoir Icons). This is the only place the menu bar icons are chosen.
var MENU_ICON = { [CID.operations]: "DoubleCog", [CID.boardroom]: "BsBuildings", [CID.ops]: "DoubleCog", [CID.support]: "UserStar", [CID.quality]: "ShieldTick", [CID.finance]: "finance", [CID.culture]: "Users", [CID.dt]: "LayoutDashboard", [CID.sinajee]: "Sinajee" };
function lbdMenuIconName(id) {
  return MENU_ICON[id] || "grid";
}

// SECTION 3, COMPONENT UPDATES: the right hand column a dashboard opens from its Updates quick link. A header card named after the component, then two cards: Version Status (the version name and a status tile, up to date or update waiting with the Update Now button) and Version History (every version of the component, newest first, one line each: the file name and version on the left, when it was deployed on the right with a chevron; the chevron opens that version at the top with a dot point list of what changed under it). Built once here; each dashboard only says what its component is called, which version it is running and its key in the component list (a component inside the core has no key and is always current).
// The one check that a component update is waiting, read by the badge on every dashboard's Updates quick link and by the Version Status card. It asks only for the small component list, every 30 seconds while the window is in front and as soon as it comes back to the front. An update is waiting when the list names a different file for this component than the one running, or when a core change is live whose develop note named this component as affected (the list carries "core", the bundle name, and "affects", the component keys). A component inside the core has no key and is always current. It never reloads anything.
export function useLbdUpdateWaiting(mkey, version) {
  const st = useLbdUpdateState(mkey, version);
  return st.file || (st.core && st.affected);
}
// The same check, split into its parts: file is a newer file for this component, core is a newer core bundle, affected is the list naming this component as needing that core. The Version Status card shows file and core on their own lines.
export function useLbdUpdateState(mkey, version) {
  const [st, setSt] = useState({ file: false, core: false, affected: false });
  const mm = /(\d{4})\.(\d{2})\.(\d{2}) v(\d+)$/.exec(String(version || ""));
  useEffect(() => {
    let live = true;
    const look = () => {
      if (document.visibilityState !== "visible") return;
      fetch(__COMPONENTS_MANIFEST__, { cache: "no-store" }).then((r) => r.ok ? r.json() : null).then((m) => {
        if (!live || !m) return;
        setSt({
          file: !!mkey && !!mm && !!m[mkey] && !String(m[mkey]).endsWith(`-${mm[1]}.${mm[2]}.${mm[3]}-v${mm[4]}.js`),
          core: !!m.core && m.core !== APP_VERSION,
          affected: !!mkey && Array.isArray(m.affects) && m.affects.includes(mkey)
        });
      }).catch(() => {});
    };
    look();
    const timer = setInterval(look, 30000);
    document.addEventListener("visibilitychange", look);
    return () => { live = false; clearInterval(timer); document.removeEventListener("visibilitychange", look); };
  }, [mkey, version]);
  return st;
}
// Update Now reloads the window and the dashboard it was pressed on opens straight back on its Updates screen, so the person stays where they were. Read once; only counts for a minute.
export function lbdUpdReopen() {
  try {
    const t = Number(sessionStorage.getItem("rsvUpdOpen") || 0);
    sessionStorage.removeItem("rsvUpdOpen");
    return t > 0 && Date.now() - t < 60000;
  } catch (e) { return false; }
}
// CLICK IN FEATURE: UPDATES. Everything behind the Updates icon in the top bar lives here and nowhere else: whether the Updates screen is open, the icon and its flashing dot (LbdTopBar reads them from here), the click, the screen that takes over the right column, and the name, version and key of the dashboard it is in (read from the dashboard the core loaded). A dashboard holds one empty slot and nothing else: the right column slot (LbdUpdatesSlot). The top bar shows the icon on its own.
var lbdUpdOpen = false;
var lbdUpdSubs = new Set();
export function lbdUpdSet(v) {
  if (lbdUpdOpen === v) return;
  lbdUpdOpen = v;
  if (v) { lbdNoticesSet(false); lbdLinksSet(false); }
  lbdUpdSubs.forEach((f) => f(v));
}
export function useLbdUpdatesOpen() {
  const [o, setO] = useState(() => { if (lbdUpdReopen()) lbdUpdOpen = true; return lbdUpdOpen; });
  useEffect(() => { lbdUpdSubs.add(setO); setO(lbdUpdOpen); return () => { lbdUpdSubs.delete(setO); }; }, []);
  return o;
}
// What each dashboard is called on the Updates screen, and the name its tasks are kept under. The only dashboard specific lines in the click in features; the file version is read from the file the core loaded.
var LBD_DASH = { finance: { name: "Finance", tasks: "finance" }, culture: { name: "Workplace Culture", tasks: "culture" }, template: { name: "Dashboard Template", tasks: "Dashboard Template" }, sinajee: { name: "Sinajee", tasks: "Sinajee" }, boardroom: { name: "The Boardroom", tasks: "The Boardroom" }, operations: { name: "Operations", tasks: "Operations" }, support: { name: "Support", tasks: "Support" }, quality: { name: "Quality", tasks: "Quality" } };
export function lbdDashVersion(key) {
  const d = LBD_DASH[key] || { name: String(key) };
  const m = /-(\d{4})\.(\d{2})\.(\d{2})-v(\d+)\.js$/.exec(loadedComponentFiles[key] || "");
  return m ? `${d.name} ${m[1]}.${m[2]}.${m[3]} v${m[4]}` : d.name;
}
// Empty tiles for a Quick Links row: lbdBlankQuick(count) gives that many.
export const lbdBlankQuick = (count) => Array.from({ length: count }, (_, n) => jsx("button", { type: "button", className: "tile blank", disabled: true, tabIndex: -1, "aria-hidden": "true" }, "blank" + (n + 1)));
// The two empty tiles that end every dashboard's Quick Links row (the row holds two tiles of its own, then these).
export const LBD_BLANK_QUICK = lbdBlankQuick(2);
// CLICK IN FEATURE: CALENDAR. The calendar lives here and nowhere else. A dashboard only plugs it into its right column: <LbdCalendar leave={approved leave list} />. Only Workplace Culture passes canAdd, so the Add button for calendar entries sits there and nowhere else. It draws the header card, the calendar card and the day card, and it reads and saves the DFP events itself (the add tile in the header is for the office only). Every day shows four fixed dots in a two by two grid, in the colours of the Event Colours section of the Little Black Dress: annual leave top left, personal leave top right, public holiday bottom left, DFP event bottom right. A slot with nothing in it stays blank so the grid never moves. Tapping a day shows what is on it in the day card, which always starts on today. Tapping the month title shows twelve months, tapping a month opens it.
export function LbdCalendar({ leave: leaveIn, canAdd, noHead, phone, todayCard, onOpen }) {
  // Dropped in anywhere: a dashboard can hand it the leave list, otherwise it reads the leave itself.
  const [ownLeave, setOwnLeave] = useState([]);
  useEffect(() => {
    if (leaveIn !== void 0) return void 0;
    let live = true;
    leaveApi.calendar().then((d) => { if (live) setOwnLeave(lbdLeaveOfficeRequests(d)); }, (e) => console.error("Calendar leave load failed", e));
    return () => { live = false; };
  }, []);
  const leave = leaveIn !== void 0 ? leaveIn : ownLeave;
  const sxIcon = (n, cls) => jsx(tlIcon(n), { className: cls || "sx-icon" });
  const I_L = tlIcon("ChevronLeft"), I_R = tlIcon("ChevronRight");
  const now = parseISO(todayISO());
  const [first, setFirst] = useState(new Date(now.getFullYear(), now.getMonth(), 1));
  const [years, setYears] = useState(false);
  const [sel, setSel] = useState(todayISO());
  const [, setTick] = useState(0);
  const [events, setEvents] = useState([]);
  const [add, setAdd] = useState(null);
  const [delAsk, setDelAsk] = useState(null);
  const [saving, setSaving] = useState(false);
  const [addErr, setAddErr] = useState("");
  const [trade, setTrade] = useState([]);
  const [apprentices, setApprentices] = useState([]);
  const [keys, setKeys] = useState(false);
  const loadEvents = () => profileApi("/api/events").then((j) => setEvents(j && Array.isArray(j.events) ? j.events : [])).catch((e) => console.error("Events load failed", e));
  const loadTrade = () => profileApi("/api/trade-school").then((j) => setTrade(j && Array.isArray(j.entries) ? j.entries : [])).catch((e) => console.error("Trade school load failed", e));
  useEffect(() => {
    let live = true;
    loadHolidays().then(() => { if (live) setTick((n) => n + 1); }).catch(() => {});
    loadEvents();
    loadTrade();
    return () => { live = false; };
  }, []);
  // The add form loads the apprentices the first time Trade School is picked.
  useEffect(() => {
    if (!add || add.kind !== "trade" || apprentices.length) return;
    profileApi("/api/trade-school/apprentices").then((j) => setApprentices(j && Array.isArray(j.names) ? j.names : [])).catch((e) => console.error("Apprentices load failed", e));
  }, [add && add.kind]);
  const saveTrade = async () => {
    setSaving(true);
    setAddErr("");
    try {
      await profileApi("/api/trade-school", { method: "POST", body: JSON.stringify({ name: add.name, from: add.from, to: add.to }) });
      setAdd(null);
      await loadTrade();
    } catch (e) { console.error("Trade school save failed", e); setAddErr("The entry could not be saved."); }
    setSaving(false);
  };
  const saveEvent = async () => {
    setSaving(true);
    setAddErr("");
    try {
      await profileApi(add.id ? "/api/events/update" : "/api/events", { method: "POST", body: JSON.stringify({ id: add.id, date: add.date, title: add.title, details: add.details }) });
      setAdd(null);
      await loadEvents();
    } catch (e) { console.error("Event save failed", e); setAddErr("The entry could not be saved."); }
    setSaving(false);
  };
  const deleteEvent = async () => {
    setSaving(true);
    setAddErr("");
    try {
      await profileApi("/api/events/delete", { method: "POST", body: JSON.stringify({ id: delAsk.id }) });
      setDelAsk(null);
      setAdd(null);
      await loadEvents();
    } catch (e) { console.error("Event delete failed", e); setAddErr("The entry could not be deleted."); }
    setSaving(false);
  };
  const pad = (n) => String(n).padStart(2, "0");
  const key = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const isWk = (iso) => { const w = parseISO(iso).getDay(); return w === 0 || w === 6; };
  // Everything on one day, as rows for the day card and as the four dot slots.
  const dayItems = (iso) => {
    const hol = publicHolidayName(iso);
    const off = isWk(iso) || hol;
    const leaves = off ? [] : (leave || []).filter((r) => r.kind === "leave" && r.status === "approved" && r.from && r.to && r.from <= iso && iso <= r.to);
    return {
      annual: leaves.filter((r) => (r.leaveType || r.type) === "annual").map((r) => ({ name: String(preferredFull(r.byName || r.by) || "").split(/\s+/)[0], note: leaveLabel(r) })),
      personal: leaves.filter((r) => { const t = r.leaveType || r.type; return t !== "annual" && t !== "trade_school"; }).map((r) => ({ name: String(preferredFull(r.byName || r.by) || "").split(/\s+/)[0], note: leaveLabel(r) })),
      trade: [
        ...leaves.filter((r) => (r.leaveType || r.type) === "trade_school").map((r) => ({ name: String(preferredFull(r.byName || r.by) || "").split(/\s+/)[0], note: "Trade School" })),
        ...(off ? [] : trade.filter((t) => t.from <= iso && iso <= t.to).map((t) => ({ name: String(t.name || "").split(/\s+/)[0], note: "Trade School" })))
      ],
      holiday: hol ? [{ name: hol, note: "Public Holiday" }] : [],
      event: events.filter((e) => e.date === iso).map((e) => ({ id: e.id, date: e.date, name: e.title, details: e.details || "", note: "DFP Event" }))
    };
  };
  // KEY DATES: everything coming up in the next 12 weeks, soonest first. A leave or trade school range shows once, on its first day (or today when it has already started).
  const keyRows = () => {
    const t0 = todayISO();
    const endDate = new Date(now.getFullYear(), now.getMonth() + 6, now.getDate());
    const end = key(endDate);
    const out = [];
    const first1 = (x) => String(preferredFull(x.byName || x.by) || "").split(/\s+/)[0];
    (leave || []).filter((r) => r.kind === "leave" && r.status === "approved" && r.from && r.to && r.to >= t0 && r.from <= end).forEach((r) => {
      const t = r.leaveType || r.type;
      const k = t === "annual" ? "annual" : t === "trade_school" ? "trade" : "personal";
      out.push({ k, date: r.from > t0 ? r.from : t0, title: k === "trade" ? `${first1(r)} Trade School` : `${first1(r)}'s ${leaveLabel(r)}`, from: r.from, to: r.to });
    });
    trade.filter((x) => x.to >= t0 && x.from <= end ).forEach((x) => out.push({ k: "trade", date: x.from > t0 ? x.from : t0, title: `${String(x.name || "").split(/\s+/)[0]} Trade School`, from: x.from, to: x.to }));
    events.filter((e) => e.date >= t0 && e.date <= end).forEach((e) => out.push({ k: "event", date: e.date, title: e.title, from: e.date, to: e.date }));
    for (let i = 0; ; i++) {
      const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      if (dt > endDate) break;
      const iso = key(dt);
      const h = publicHolidayName(iso);
      if (h) out.push({ k: "holiday", date: iso, title: h, from: iso, to: iso });
    }
    return out.sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title, "en-AU"));
  };
  const KD_DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const keyRow = (r, i) => {
    const d = parseISO(r.date);
    return jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
      lbdDateTile(d, "kd-" + r.k),
      jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: r.title }), jsx("small", { children: r.from === r.to ? KD_DAY[parseISO(r.from).getDay()] : `${fmtDMY(parseISO(r.from))} to ${fmtDMY(parseISO(r.to))}` })] })
    ] }) }, i);
  };
  // The order of everything on a day: the dots and the rows of the day card use it.
  const SLOTS = ["annual", "personal", "trade", "event", "holiday"];
  const lead = (first.getDay() + 6) % 7;
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  // On the phone the month always draws six weeks, so the card never changes height. The spare weeks are left blank at the top, straight under the days of the week: a month of five weeks has one blank week on top, a month of four weeks (a February starting on a Monday) has one blank week on top and one at the bottom.
  const needed = Math.ceil((lead + days) / 7);
  const weeks = phone ? 6 : needed;
  const blankLead = phone && needed < 6 ? 7 : 0;
  const move = (n) => setFirst(new Date(first.getFullYear(), first.getMonth() + (years ? n * 12 : n), 1));
  const monShort = (m) => MON_FULL[m.getMonth()].slice(0, 3);
  const last = new Date(first.getFullYear(), first.getMonth() + 11, 1);
  const monthTiles = Array.from({ length: 12 }, (_, i) => {
    const m = new Date(first.getFullYear(), first.getMonth() + i, 1);
    const cur = m.getFullYear() === now.getFullYear() && m.getMonth() === now.getMonth();
    return jsxs("button", { type: "button", className: "xcal-mon" + (cur ? " today" : ""), "aria-label": `${MON_FULL[m.getMonth()]} ${m.getFullYear()}`, onClick: () => { setFirst(m); setYears(false); }, children: [jsx("span", { children: MON_FULL[m.getMonth()] }), jsx("small", { children: m.getFullYear() })] }, i);
  });
  const cells = Array.from({ length: weeks * 7 }, (_, i) => {
    const n = i - blankLead - lead + 1;
    if (n < 1 || n > days) return jsx("div", { className: "xcal-day off" }, i);
    const iso = key(new Date(first.getFullYear(), first.getMonth(), n));
    const it = dayItems(iso);
    return jsxs("button", { type: "button", className: "xcal-day" + (isWk(iso) ? " wk" : "") + (iso === todayISO() ? " today" : "") + (iso === sel ? " sel" : ""), "aria-label": iso, "aria-pressed": iso === sel, onClick: () => setSel(iso), children: [
      jsx("span", { className: "xcal-n", children: n }),
      jsx("span", { className: "xcal-dots", "aria-hidden": "true", children: SLOTS.filter((s) => it[s].length).map((s) => jsx("i", { className: "xcal-dot " + s }, s)) })
    ] }, i);
  });
  const sd = parseISO(sel);
  const sit = dayItems(sel);
  // The day card: one row for each kind of thing that is on the day, in the order of the dots. A DFP event has a row of its own, with an edit icon for the office.
  const ROW_LABEL = { annual: "Annual Leave", personal: "Personal Leave", trade: "Trade School", event: "DFP Event", holiday: "Public Holiday" };
  const rows = SLOTS.filter((k) => sit[k].length).flatMap((k) => k === "event" ? sit.event.map((x) => jsxs("div", { className: "lbd-row", children: [
    jsx("span", { className: "xcal-dot event", "aria-hidden": "true" }),
    jsx("span", { className: "lbd-row-text", children: jsx("span", { children: ROW_LABEL.event }) }),
    jsx("span", { className: "lbd-row-note", children: x.name }),
    !phone ? jsx("button", { type: "button", className: "xcal-edit", "aria-label": `Edit ${x.name}`, onClick: () => { setAddErr(""); setAdd({ kind: "event", id: x.id, title: x.name, date: x.date, details: x.details }); }, children: jsx(tlIcon("PencilLine"), { strokeWidth: 1.4 }) }) : null
  ] }, "event" + x.id)) : [jsxs("div", { className: "lbd-row", children: [
    jsx("span", { className: "xcal-dot " + k, "aria-hidden": "true" }),
    jsx("span", { className: "lbd-row-text", children: jsx("span", { children: ROW_LABEL[k] }) }),
    jsx("span", { className: "lbd-row-note", children: sit[k].map((x) => x.name).join(", ") })
  ] }, k)]);
  const I_Plus = tlIcon("Plus");
  // Adding or changing a calendar entry takes over the calendar card. The day card keeps showing the selected day.
  const I_Trash = tlIcon("Trash2");
  const btn = (cls, label, onClick, disabled) => jsx("button", { type: "button", className: "abtn " + cls, disabled, onClick, children: label });
  const dayBody = rows.length ? jsx("div", { className: "lbd-rows", children: rows }) : jsx("h2", { className: "xempty", children: sel === todayISO() ? "No calendar entries for today" : "No calendar entries for this day" });
  const dayHead = fmtDMY(sd);
  const closeForm = () => { setAdd(null); setDelAsk(null); setAddErr(""); };
  const switchKind = (k) => setAdd(k === "trade" ? { kind: "trade", name: "", from: sel, to: sel } : { kind: "event", title: "", date: sel, details: "" });
  const errLine = addErr ? jsx("p", { role: "alert", className: "xcal-ask", children: addErr }) : null;
  const formHead = (text) => jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [sxIcon("calendar"), jsx("h2", { children: text })] }) });
  const kindField = jsxs("label", { className: "input-field-label", children: ["Calendar Type", jsxs("select", { className: "xin", value: add && add.kind, disabled: !!(add && add.id), onChange: (e) => switchKind(e.target.value), children: [jsx("option", { value: "", disabled: true, children: "Select Calendar Type" }), jsx("option", { value: "event", children: "DFP Event" }), jsx("option", { value: "trade", children: "Trade School" })] })] });
  const formCard = delAsk ? jsxs("section", { className: "rc-body surface lbd-blank-card xcal xcal-add", "aria-label": "Delete calendar entry", children: [
    formHead("Delete Calendar Entry"),
    jsx("p", { className: "xcal-ask", children: `Delete ${delAsk.title} on ${fmtDMY(parseISO(delAsk.date))}?` }),
    errLine,
    jsxs("div", { className: "xrow", children: [btn("cancel", "Cancel", () => { setDelAsk(null); setAddErr(""); }), btn("main-action", "Delete", deleteEvent, saving)] })
  ] }) : add ? jsxs("section", { className: "rc-body surface lbd-blank-card xcal xcal-add", "aria-label": add.id ? "Edit calendar entry" : "Add calendar entry", children: [
    formHead(add.id ? "Edit Calendar Entry" : "Add Calendar Entry"),
    kindField,
    add.kind === "trade" ? jsxs(Fragment, { children: [
      jsxs("label", { className: "input-field-label", children: ["Staff Member", jsxs("select", { className: "xin", value: add.name, onChange: (e) => setAdd({ ...add, name: e.target.value }), children: [jsx("option", { value: "", disabled: true, children: "Select an apprentice" }), ...apprentices.map((n) => jsx("option", { value: n, children: n }, n))] })] }),
      jsxs("div", { className: "xcal-form", children: [
        jsxs("label", { className: "input-field-label", children: ["From", jsx("input", { type: "date", className: "xin", value: add.from, onChange: (e) => setAdd({ ...add, from: e.target.value, to: add.to < e.target.value ? e.target.value : add.to }) })] }),
        jsxs("label", { className: "input-field-label", children: ["To", jsx("input", { type: "date", className: "xin", value: add.to, min: add.from, onChange: (e) => setAdd({ ...add, to: e.target.value }) })] })
      ] }),
      errLine,
      jsxs("div", { className: "xrow", children: [btn("cancel", "Cancel", closeForm), btn("main-action", "Confirm Add", saveTrade, saving || !add.name || !add.from || !add.to || add.to < add.from)] })
    ] }) : add.kind === "" ? jsx("div", { className: "xrow", children: btn("cancel", "Cancel", closeForm) }) : jsxs(Fragment, { children: [
      jsxs("div", { className: "xcal-form", children: [
        jsxs("label", { className: "input-field-label xcal-f-name", children: ["Event Name", jsx("input", { className: "xin", autoFocus: true, maxLength: 80, value: add.title, onChange: (e) => setAdd({ ...add, title: e.target.value }) })] }),
        jsxs("label", { className: "input-field-label xcal-f-date", children: ["Date", jsx("input", { type: "date", className: "xin", value: add.date, onChange: (e) => setAdd({ ...add, date: e.target.value }) })] })
      ] }),
      jsxs("label", { className: "input-field-label", children: ["Details", jsx("textarea", { className: "xin xtxt", rows: 3, maxLength: 500, value: add.details || "", onChange: (e) => setAdd({ ...add, details: e.target.value }) })] }),
      errLine,
      jsxs("div", { className: "xrow", children: [
        add.id ? jsx("button", { type: "button", className: "abtn delete", "aria-label": "Delete entry", disabled: saving, onClick: () => { setAddErr(""); setDelAsk({ id: add.id, title: add.title, date: add.date }); }, children: jsx(I_Trash, { className: "sx-icon", strokeWidth: 1.4 }) }) : null,
        btn("cancel", "Cancel", closeForm),
        btn("main-action", add.id ? "Confirm Edit" : "Confirm Add", saveEvent, saving || !add.title.trim() || !add.date)
      ] })
    ] })
  ] }) : null;
  // The Today card on the phone Dashboard: today's date big, "Public holiday" in the holiday yellow, how many are away, and a dot for each other kind of thing on today. A tap opens the calendar.
  if (todayCard) {
    const away = sit.annual.length + sit.personal.length + sit.trade.length;
    const dots = SLOTS.filter((k) => k !== "holiday" && sit[k].length);
    return jsxs("button", { type: "button", className: "surface lbd-blank-card lbdp-half-card lbdp-today-card", "aria-label": rows.length ? `Today, ${SLOTS.filter((k) => sit[k].length).map((k) => ROW_LABEL[k]).join(", ")}` : "Today, no events", onClick: onOpen, children: [
      jsxs("div", { className: "xh3", children: [sxIcon("calendar", "xhi"), "DFP Today"] }),
      jsxs("div", { className: "lbdp-today", children: [
        jsx("span", { className: "lbdp-today-date", children: todayISO().split("-").reverse().join(".") }),
        sit.holiday.length ? jsx("span", { className: "lbdp-today-note holiday", children: "Public holiday" }) : null,
        away ? jsx("span", { className: "lbdp-today-note", children: `${away} unavailable` }) : null,
        dots.length ? jsx("div", { className: "lbdp-dots", children: dots.map((k) => jsx("i", { className: "lbdp-dot " + k }, k)) }) : null,
        rows.length ? null : jsx("span", { className: "lbdp-today-note lbdp-today-none", children: "No events today" })
      ] })
    ] });
  }
  return jsxs(Fragment, { children: [
    noHead ? null : jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Calendar", children: jsxs("div", { className: "card-heading", children: [
      jsxs("div", { className: "heading-label", children: [sxIcon("calendar"), jsx("h2", { children: "Calendar" })] }),
      jsxs("div", { className: "xcal-hact", children: [
        jsx("button", { type: "button", className: "xcal-toggle", onClick: () => { setAdd(null); setDelAsk(null); setAddErr(""); setKeys(!keys); }, children: keys ? "Show Calendar" : "Show Key Dates" })
      ] })
    ] }) }),
    keys ? (() => { const kr = keyRows(); return jsx("section", { className: "rc-body surface lbd-blank-card xcal-keys", "aria-label": "Key Dates", children: [jsxs("h3", { className: "xh3", children: [jsx(tlIcon("calendar"), { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true }), "Key Dates"] }), jsx("div", { className: "xelist", children: kr.length ? jsx("div", { className: "lbd-rows", children: kr.map(keyRow) }) : jsx("div", { className: "xempty", children: "No key dates in the next 6 months" }) })] }); })() : null,
    keys ? null : formCard || jsxs("section", { className: "rc-body surface lbd-blank-card xcal", "aria-label": "Calendar", children: [
      jsxs("div", { className: "xcal-head", children: [
        jsx("button", { type: "button", className: "xcal-nav", "aria-label": years ? "Previous twelve months" : "Previous month", onClick: () => move(-1), children: jsx(I_L, { strokeWidth: 1.4 }) }),
        jsx("button", { type: "button", className: "xcal-title", "aria-label": years ? "Back to the month" : "Choose a month", "aria-expanded": years, onClick: () => setYears(!years), children: years ? `${monShort(first)} ${first.getFullYear()} to ${monShort(last)} ${last.getFullYear()}` : `${MON_FULL[first.getMonth()]} ${first.getFullYear()}` }),
        jsx("button", { type: "button", className: "xcal-nav", "aria-label": years ? "Next twelve months" : "Next month", onClick: () => move(1), children: jsx(I_R, { strokeWidth: 1.4 }) })
      ] }),
      years ? jsx("div", { className: "xcal-months", children: monthTiles }) : jsx("div", { className: "xcal-dow", children: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((w) => jsx("span", { children: w }, w)) }),
      years ? null : jsx("div", { className: "xcal-grid", style: { gridTemplateRows: `repeat(${weeks}, minmax(0, 1fr))` }, children: cells })
    ] }),
    keys ? null : jsxs("section", { className: "rc-body surface lbd-blank-card xcal-day-card", "aria-label": "Day", children: [
      jsxs("div", { className: "card-heading", children: [jsxs("div", { className: "heading-label", children: [sxIcon("calendar"), jsx("h2", { children: dayHead })] }), jsxs("span", { className: "xhb", children: [(!phone && (sel !== todayISO() || first.getMonth() !== now.getMonth() || first.getFullYear() !== now.getFullYear())) ? jsx("button", { type: "button", className: "date-tile xcal-today", "aria-label": "Back to today", title: "Back to today", onClick: () => { setYears(false); setSel(todayISO()); setFirst(new Date(now.getFullYear(), now.getMonth(), 1)); }, children: [jsx("strong", { children: now.getDate() }), jsx("small", { children: MON_FULL[now.getMonth()].slice(0, 3) })] }) : null, canAdd && !phone ? jsx("button", { type: "button", className: "ibtn", "aria-label": "Add calendar entry", onClick: () => { setAddErr(""); setKeys(false); setAdd({ kind: "", title: "", date: sel, details: "" }); }, children: jsx(I_Plus, { strokeWidth: 1.4 }) }) : null] })] }),
      dayBody
    ] }),
  ] });
}
// The right column slot: when Updates is open it takes the whole right column, otherwise the dashboard's own right column shows. Any other tile on the dashboard closes it, and while it is open the function tiles show unselected (the style sheet reads the lbd-updates-open class on the page).
// DASHBOARD FRAME: the parts every dashboard is built from, written once here. A dashboard asks for them and carries none of its own: the icon by name, the card heading, the page, the left column (header bar, function tiles, Quick Links). Their looks are in lbd-desktop.css.
export const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });
export const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });
export const lbdHeaderBar = (title) => jsxs("section", { className: "dashboard-header-bar", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
// The function tile row, written once here for every dashboard. The Dashboard tile is always first, then five tile places. A dashboard passes only the tiles it has, as [label, icon, id, options] (options: count for the badge, aria for the screen reader label); a place the dashboard leaves out, or fills with an empty entry [], shows blank. active is the id of the tile that is on, onPick(id) is called when a tile with an id is clicked.
var FUNCTION_TILE_PLACES = 5;
export const lbdFunctionTiles = (title, tiles, active, onPick) => jsx("section", { className: "shortcuts", "aria-label": title, children: [["Dashboard", iconLibrary("LayoutDashboard"), "home"], ...tiles, ...Array.from({ length: Math.max(0, FUNCTION_TILE_PLACES - tiles.length) }, () => [])].map(([label, Icon, id, o = {}], i) => {
  if (!Icon) return jsx("button", { type: "button", className: "tile blank", disabled: true, "aria-hidden": "true", tabIndex: -1 }, "blank" + i);
  const on = id === active;
  return jsxs("button", { type: "button", className: on ? "tile on" : "tile", "aria-current": on ? "page" : void 0, "aria-label": o.aria || label, onClick: id && onPick ? () => onPick(id) : void 0, children: [o.count > 0 ? jsx("span", { className: "count", children: o.count }) : null, jsx(Icon, {}), jsx("span", { children: label })] }, label);
}) });
// The Quick Links card: its frame and heading, round the tiles the dashboard passes in.
export const lbdQuickLinks = (tiles) => jsxs("section", { className: "quick-links surface lbd-blank-card", "aria-label": "Quick Links", children: [
  jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
  jsx("div", { className: "quick-grid", children: tiles })
] });
// The left column: header bar, function tiles, Quick Links. A dashboard with its own tile row passes it as row, one without Quick Links leaves quick out.
export const lbdLeftColumn = ({ title, tiles, active, onPick, quick, row }) => jsxs("div", { className: "column", children: [lbdHeaderBar(title), row || lbdFunctionTiles(title, tiles, active, onPick), quick ? lbdQuickLinks(quick) : null] });
// The page: the top bar, then the menu bar and the columns the dashboard passes in as children.
export const lbdPage = (header, children) => jsxs("div", { className: "sx-shell", children: [header, jsx("main", { children: jsxs("div", { className: "desktop-main", children }) })] });
// The page every component dashboard is built on: the top bar, the menu bar, the left column the screen passes in, the task and resources columns, and the right slot. cls is the component's own class, css its own style sheet, after any popups that sit over the page.
export const lbdComponentPage = ({ cls, css, nav, bell, onAvatar, self, left, right, links, after = [] }) => jsxs("div", { className: "sx " + cls + " lbd-screen-background", children: [
  css ? jsx("style", { children: css }) : null,
  lbdPage(jsx(LbdTopBar, { nav, bell, onAvatar, self }), [
    jsx(LbdMenuBar, { nav, self }),
    left,
    jsxs("div", { className: "column xf", children: [jsx(LbdTasks, {})] }),
    jsx(LbdResources, {}),
    jsx(LbdUpdatesSlot, { links, children: right })
  ]),
  ...after
] });
// The three empty cards of the right column.
export const lbdBlankCards = () => [
  jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Blank card" }, "head"),
  jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": "Blank card" }, "body"),
  jsx("section", { className: "rc-help surface lbd-blank-card xf", "aria-label": "Blank card" }, "help")
];
// The Quick Links tiles the components share: the Calendar tile, the Templates and Guides tiles, and the First Aid, PPE Bag and Test & Tag tiles.
export const lbdCalendarTile = (on, onClick) => jsxs("button", { type: "button", className: on ? "tile on" : "tile", "aria-current": on ? "page" : void 0, "aria-label": "Calendar", onClick, children: [sxIcon("calendar"), jsx("span", { children: "Calendar" })] }, "calendar");
export const lbdDocTiles = () => [["Templates", "policies"], ["Guides", "book"]].map(([l, g]) => jsxs("button", { type: "button", className: "tile", children: [sxIcon(g), jsx("span", { children: l })] }, l));
export const lbdSafetyTiles = (ppeOn, onPpe, withTestTag = true) => [["First Aid", "FirstAid"], ["PPE Bag", ""], withTestTag ? ["Test & Tag", "TestTag"] : ["", ""]].map(([l, g]) => l === "PPE Bag"
  ? jsx("button", { type: "button", className: ppeOn ? "tile on" : "tile", "aria-current": ppeOn ? "page" : void 0, "aria-label": l, title: l, onClick: onPpe, children: jsx(iconLibrary(ppeBagName()), { className: "sx-icon" }) }, l)
  : l === "" ? lbdBlankQuick(1)[0]
  : jsx("button", { type: "button", className: "tile", "aria-label": l, title: l, children: jsx(iconLibrary(g), { className: "sx-icon" }) }, l));
// LITTLE BLACK DRESS PPE EDITOR. The one PPE editor, written once here: a dashboard plugs it into its right column (<LbdPpeEditor />) behind its PPE Bag quick link. It is where the business side decides what goes in the PPE Bag; what the team ticks and orders from is the PPE Bag on the Team Home Screen, which reads this list. Senior staff add, rename and delete the DFP provided PPE items and send a reset so everyone with a bag ticks it again.
export function LbdPpeEditor() {
  const [state, setState] = useState({ status: "loading", items: [], why: "" });
  const [openId, setOpenId] = useState(null);
  const [name, setName] = useState("");
  const [sizes, setSizes] = useState("");
  const [addName, setAddName] = useState("");
  const [addSizes, setAddSizes] = useState("");
  const [askDel, setAskDel] = useState(false);
  const [askReset, setAskReset] = useState(false);
  const [msg, setMsg] = useState({ text: "", ok: false });
  const [busy, setBusy] = useState(false);
  const call = async (body) => {
    const r = await profileApi("/api/ppe/items", body ? { method: "POST", body: JSON.stringify(body) } : void 0);
    if (!r || r.error || !Array.isArray(r.items)) throw new Error(r && r.error || "That did not save. Try again.");
    return r;
  };
  useEffect(() => {
    let off = false;
    call().then((d) => { if (!off) setState({ status: "ok", items: d.items, why: "" }); }).catch((e) => { if (!off) setState({ status: "failed", items: [], why: e.message || "Could not read the PPE list." }); });
    return () => { off = true; };
  }, []);
  const run = async (body, after) => {
    if (busy) return;
    setBusy(true);
    setMsg({ text: "", ok: false });
    try {
      const d = await call(body);
      setState({ status: "ok", items: d.items, why: "" });
      if (after) after();
    } catch (e) { setMsg({ text: e.message || "That did not save. Try again.", ok: false }); }
    setBusy(false);
  };
  const pushAudit = async () => {
    setAskReset(false);
    setBusy(true);
    setMsg({ text: "", ok: false });
    try {
      const r = await profileApi("/api/ppe/audit", { method: "POST", body: "{}" });
      if (!r || !r.ok) throw new Error(r && r.error || "That did not go through. Try again.");
      setMsg({ text: "Reset sent. Everyone with a bag ticks it again.", ok: true });
    } catch (e) { setMsg({ text: e.message || "That did not go through. Try again.", ok: false }); }
    setBusy(false);
  };
  const open = (x) => { setOpenId(x.id); setName(x.label); setSizes((x.sizes || []).join(", ")); setAskDel(false); setMsg({ text: "", ok: false }); };
  const items = state.items;
  const headCard = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "PPE Bag", children: jsxs("div", { className: "card-heading", children: [jsxs("div", { className: "heading-label", children: [jsx(iconLibrary(ppeBagName()), { className: "sx-icon xppelogo" }), jsx("h2", { children: "PPE Bag" })] }), jsx("button", { type: "button", className: "lbd-rhead-link", disabled: busy, onClick: () => setAskReset(true), children: "Reset Bags" })] }) });
  const addCard = jsxs("section", { className: "surface lbd-blank-card xppecard", "aria-label": "Add PPE", children: [
    jsx("div", { className: "card-heading", children: heading("Add PPE", jsx(iconLibrary("Plus"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) }),
    jsxs("div", { className: "xppefields", children: [
      jsx("input", { className: "xin", "aria-label": "Item name", placeholder: "Item name", maxLength: 80, value: addName, onChange: (e) => setAddName(e.target.value) }),
      jsx("input", { className: "xin", "aria-label": "Sizes, optional", placeholder: "Sizes, optional. Separate with commas", maxLength: 120, value: addSizes, onChange: (e) => setAddSizes(e.target.value) })
    ] }),
    jsx("div", { className: "xtiles xppetiles", children: jsx("button", { type: "button", className: "abtn main-action", "aria-label": "Add item", disabled: busy || !addName.trim(), onClick: () => run({ action: "add", label: addName.trim(), sizes: addSizes }, () => { setAddName(""); setAddSizes(""); }), children: jsx(iconLibrary("Check"), { strokeWidth: 1.2, absoluteStrokeWidth: true }) }) })
  ] });
  const itemRow = (x) => jsxs("div", { className: "lbd-item", children: [
    jsx("div", { className: "lbd-row", children: jsxs("button", { type: "button", className: "xppebtn", "aria-expanded": openId === x.id, "aria-label": `Edit ${x.label}`, onClick: () => openId === x.id ? setOpenId(null) : open(x), children: [
      jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: x.label }), x.sizes && x.sizes.length ? jsx("small", { children: x.sizes.join(", ") }) : null] }),
      jsx(iconLibrary("ChevronDown"), { className: "xppechev" + (openId === x.id ? " on" : ""), strokeWidth: 1.2, absoluteStrokeWidth: true })
    ] }) }),
    openId === x.id ? jsxs("div", { className: "xppeedit", children: [
      jsx("input", { className: "xin", "aria-label": "Item name", maxLength: 80, value: name, onChange: (e) => setName(e.target.value) }),
      jsx("input", { className: "xin", "aria-label": "Sizes", placeholder: "Sizes, optional. Separate with commas", maxLength: 120, value: sizes, onChange: (e) => setSizes(e.target.value) }),
      jsxs("div", { className: "xtiles xppetiles", children: [
        jsx("button", { type: "button", className: "abtn cancel" + (askDel ? " armed" : ""), "aria-label": askDel ? "Tap again to delete" : "Delete", disabled: busy, onClick: () => askDel ? run({ action: "delete", id: x.id }, () => setOpenId(null)) : setAskDel(true), children: jsx(iconLibrary("Trash2"), { strokeWidth: 1.2, absoluteStrokeWidth: true }) }),
        jsx("button", { type: "button", className: "abtn main-action", "aria-label": "Save item", disabled: busy || !name.trim(), onClick: () => run({ action: "edit", id: x.id, label: name.trim(), sizes }, () => setOpenId(null)), children: jsx(iconLibrary("Check"), { strokeWidth: 1.2, absoluteStrokeWidth: true }) })
      ] })
    ] }) : null
  ] }, x.id);
  const listCard = jsxs("section", { className: "surface lbd-blank-card", "aria-label": "DFP Provided PPE", children: [
    jsx("div", { className: "xelist", children: [
      jsxs("h3", { className: "xh3", children: [lbdIco(iconLibrary("ClipboardCheck")), `DFP Provided PPE, ${items.length} items`] }, "h"),
      jsx("div", { className: "lbd-rows", children: items.map(itemRow) }, "r"),
      state.status === "loading" ? jsx("div", { className: "xempty", children: "Loading" }, "l") : null,
      state.status === "failed" ? jsx("div", { className: "xerr", children: state.why }, "f") : null,
      msg.text ? jsx("div", { className: "xerr" + (msg.ok ? " ok" : ""), children: msg.text }, "m") : null
    ] })
  ] });
  const dlg = askReset ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card", role: "dialog", "aria-label": "Reset PPE Bags", children: [
    jsxs("div", { className: "heading-label", children: [jsx(iconLibrary("X"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("h2", { children: "Reset PPE Bags" })] }),
    jsx("p", { children: "Everyone who has had a handover has to tick their bag again." }),
    jsxs("div", { className: "xtiles", children: [
      jsx("button", { type: "button", className: "abtn cancel", onClick: () => setAskReset(false), children: "Cancel" }),
      jsx("button", { type: "button", className: "abtn main-action", onClick: pushAudit, children: "Reset" })
    ] })
  ] }) }) : null;
  return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: [headCard, addCard, listCard, dlg] });
}
// RIGHT COLUMN PANE PARTS: the small parts every pane in a dashboard right hand column is built from (subheader, labelled field, date field, one row, icon button). One copy here; the dashboard components use these and carry none of their own.
export const lbdIco = (I) => jsx(I, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true });
export const lbdSubhead = (I, t, extra, cls) => jsxs("h3", { className: cls ? `xh3 ${cls}` : "xh3", children: [lbdIco(I), t, extra || null] });
export const lbdField = (label, child) => jsxs("label", { className: "input-field-label", children: [label, child] });
export const lbdDateField = (label, value, onChange, bad) => lbdField(label, jsxs("div", { className: "xdate", children: [
  jsx("input", { className: "xin", style: bad ? { borderColor: "var(--lbd-critical-red)" } : void 0, "aria-label": label, type: "date", value: value || "", onClick: (e) => { try { e.currentTarget.showPicker && e.currentTarget.showPicker(); } catch (_) {} }, onChange: (e) => onChange(e.target.value) }),
  jsx("span", { className: "xdtxt" + (value ? "" : " ph"), children: value ? fmtDMY(parseISO(value)) : "Select Date" }),
  jsx(iconLibrary("CalendarDays"), { className: "xdico", strokeWidth: 1.4 })
] }));
// The global icon action buttons. Each kind is one class in the style sheet (.abtn.delete and so on) and one icon from the icon library, and the line weight comes from the style sheet. Screens build these here and never type the button themselves.
var LBD_ACTION_ICONS = { delete: "Trash2", view: "Eye", repeat: "RefreshCw", manual: "CircleCheck", camera: "Camera" };
export const lbdActionBtn = (kind, label, onClick, disabled) => jsx("button", { type: "button", className: "abtn " + kind, "aria-label": label, disabled, onClick, children: jsx(iconLibrary(LBD_ACTION_ICONS[kind])) }, label);
// The text buttons. The one Cancel (or Back) button and the one main action button, so no screen types either itself.
export const lbdCancelBtn = (onClick, disabled, label = "Cancel") => jsx("button", { type: "button", className: "abtn cancel", disabled, onClick, children: label });
export const lbdMainBtn = (label, onClick, disabled, cls = "") => jsx("button", { type: "button", className: "abtn main-action" + (cls ? " " + cls : ""), disabled, onClick, children: label });
export const lbdSaveBtn = (busy, label, onClick, off) => lbdMainBtn(busy ? "Saving" : label, onClick, busy || off);
// The one popup: title with its icon, the body, then Cancel and the confirm button. A note field makes it the decline version. Each line of lines sits on its own row in one paragraph.
export const lbdDialogText = (lines) => jsx("p", { children: [].concat(lines).map((t, i) => jsx(Fragment, { children: [i ? jsx("br", {}) : null, t] }, i)) });
export const lbdDialog = ({ title, icon, lines, body = [], note, onNote, noteValue, onCancel, okLabel = "Confirm", onOk, okOff, okCls, cancelOff }) => jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card" + (note ? " xdecline" : ""), role: "dialog", "aria-label": title, children: [
  jsxs("div", { className: "heading-label", children: [icon ? jsx(icon, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) : null, jsx("h2", { children: title })] }),
  lines ? lbdDialogText(lines) : null,
  ...[].concat(body),
  note ? jsxs("label", { className: "input-field-label", children: [note, jsx("textarea", { className: "xin xtxt", autoFocus: true, value: noteValue, onChange: (e) => onNote(e.target.value) })] }) : null,
  jsxs("div", { className: "xtiles", children: [onCancel ? lbdCancelBtn(onCancel, cancelOff) : null, lbdMainBtn(okLabel, onOk, okOff, okCls)] })
] }) });
// The chevron at the end of an open and close row, and the day over month tile at the start of a dated row. The date can be an ISO text or a Date.
export const lbdChevron = () => jsx(iconLibrary("ChevronDown"), { className: "lbd-row-chev", strokeWidth: 1.4 });
export const lbdDateTile = (date, cls) => { const d = typeof date === "string" ? parseISO(date) : date; return jsxs("div", { className: "date-tile" + (cls ? " " + cls : ""), children: [jsx("strong", { children: d.getDate() }), jsx("small", { children: MON_FULL[d.getMonth()].slice(0, 3) })] }); };
// Rows grouped by month, newest first (dateOf gives each row its date), and the one open and close month row that shows a group. noun is the singular word for the count, renderRow draws each row inside it.
export const lbdMonthGroups = (rows, dateOf) => {
  const groups = [];
  [...rows].sort((a, b) => String(dateOf(b)).localeCompare(String(dateOf(a)))).forEach((r) => {
    const d = parseISO(dateOf(r));
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    let g = groups.find((x) => x.key === key);
    if (!g) { g = { key, label: `${MON_FULL[d.getMonth()]} ${d.getFullYear()}`, rows: [] }; groups.push(g); }
    g.rows.push(r);
  });
  return groups;
};
export const lbdMonthRow = (g, open, onToggle, noun, renderRow) => jsxs("div", { className: "lbd-item", children: [
  jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": open, "aria-label": g.label, onClick: onToggle, children: [
    jsx("span", { className: "lbd-row-text", children: jsx("span", { children: g.label }) }),
    jsx("span", { className: "lbd-row-note", children: `${g.rows.length} ${g.rows.length === 1 ? noun : noun + "s"}` }),
    lbdChevron()
  ] }),
  jsx("div", { className: "xslide" + (open ? " open" : ""), children: jsx("div", { children: jsx("div", { className: "lbd-row-body", children: jsx("div", { className: "lbd-rows", children: g.rows.map(renderRow) }) }) }) })
] }, g.key);
// The one error line under a field or row. Nothing shows when there is no text.
export const lbdErr = (text, key) => text ? jsx("div", { className: "xerr", children: text }, key) : null;
// The one alert line that reads out as a warning. Nothing shows when there is no text; cls adds to the late colour class.
export const lbdAlert = (text, cls = "") => text ? jsx("span", { role: "alert", className: "late" + (cls ? " " + cls : ""), children: text }) : null;
export const lbdIconBtn = (I, label, onClick, cls) => jsx("button", { type: "button", className: "ibtn" + (cls ? " " + cls : ""), "aria-label": label, title: label, onClick, children: jsx(iconLibrary(I), { strokeWidth: 1.2, absoluteStrokeWidth: true }) });
export const lbdRow = (label, value, o = {}) => jsxs(o.onClick ? "button" : "div", { type: o.onClick ? "button" : void 0, className: "lbd-row", onClick: o.onClick, "aria-label": o.onClick ? `${label}${o.aria ? ", " + o.aria : ""}` : void 0, children: [
  jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: label }), o.sub ? jsx("span", { className: o.subLate ? "late" : "", children: o.sub }) : null] }),
  jsx("span", { className: "lbd-row-value vh-val" + (o.rego ? " lbd-rego" : ""), children: value || (o.blank ? "" : NOT_RECORDED) }),
  o.icon ? jsx(o.icon, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) : null
] }, label);
export const lbdPaneHead = (title, iconName, onBack) => jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": title, children: jsxs("div", { className: "card-heading", children: [jsxs("div", { className: "heading-label", children: [jsx(iconLibrary(iconName), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("h2", { children: title })] }), onBack ? lbdIconBtn("ChevronLeft", "Back", onBack) : null] }) });
export const getBizHours = () => BIZ_HOURS;
export const setBizHours = (b) => { BIZ_HOURS = b; };

// SECTION: THE HUB. The shared document library opened from the Resources card on every dashboard. It takes over the right hand column the way Updates does. For now it lists the documents kept in the Hub folder, with a search over titles and the text inside them.
var lbdHubOpen = false;
var lbdHubSubs = new Set();
function lbdHubSet(v) {
  if (lbdHubOpen === v) return;
  lbdHubOpen = v;
  if (v) { lbdUpdSet(false); lbdNoticesSet(false); lbdLinksSet(false); }
  lbdHubSubs.forEach((f) => f(v));
}
function useLbdHubOpen() {
  const [o, setO] = useState(lbdHubOpen);
  useEffect(() => { lbdHubSubs.add(setO); setO(lbdHubOpen); return () => { lbdHubSubs.delete(setO); }; }, []);
  return o;
}
// The Hub: the tiles card picks a category and the card under it lists that category's documents. The phone shows the first four tiles, the desktop all six.
var HUB_TILES = [["policy", "Policies", "ShieldTick", "No policies yet"], ["guide", "Guides", "BookOpen", "No guides yet"], ["sop", "SOPs", "checklist", "No SOPs yet"], ["toolbox", "Toolbox", "MessagesSquare", "No toolbox records yet"], ["template", "Templates", "Copy", "No templates yet"], ["swms", "SWMS", "ClipboardCheck", "No SWMS yet"]];
// Each category has its own colour on its tile and on the highlight when it is picked.
var HUB_ACCENTS = { policy: "var(--lbd-dfp-orange)", guide: "var(--lbd-bluebird)", sop: "var(--lbd-critical-red)", toolbox: "var(--lbd-bumblebee)" };
export function LbdHub({ phone }) {
  const [docs, setDocs] = useState(null);
  const [err, setErr] = useState("");
  const [tab, setTab] = useState("policy");
  useEffect(() => {
    let alive = true;
    polFetch("/api/policies").then((r) => r.json()).then((d) => { if (alive) setDocs((d.policies || []).filter((p) => p.hasFile !== false)); }).catch((e) => { if (alive) { setDocs([]); setErr(String(e && e.message || "The Hub could not be read.")); } });
    return () => { alive = false; };
  }, []);
  const open = async (d) => { setErr(""); try { await viewDocument(d.title, await (await polFetch(`/api/policies/${encodeURIComponent(d.id)}/file`)).blob()); } catch (e) { setErr("That document could not be opened. Try again."); } };
  const [, label, icon, none] = HUB_TILES.find((t) => t[0] === tab);
  const list = (docs || []).filter((d) => d.kind === tab).sort((a, b) => a.title.localeCompare(b.title));
  const tiles = (phone ? HUB_TILES.slice(0, 4) : HUB_TILES).map(([k, name, ic]) => jsxs("button", { type: "button", className: (phone ? "tile" : "xproftile") + (tab === k ? " on" : ""), "aria-pressed": tab === k, "aria-label": name, style: HUB_ACCENTS[k] ? { "--accent": HUB_ACCENTS[k] } : void 0, onClick: () => setTab(k), children: [jsx(iconLibrary(ic), phone ? { className: "sx-icon" } : { className: "sx-icon xproftileicon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { className: phone ? void 0 : "xproftilelabel", children: name })] }, k));
  const tileCard = jsx("section", { className: "surface lbd-blank-card " + (phone ? "lbdp-profile-tabs" : "xproftilescard"), "aria-label": "Hub Categories", children: jsx("div", { className: phone ? "lbdp-tabtiles" : "xproftiles", children: tiles }) }, "ht");
  const rows = docs === null ? jsx("div", { className: "lbd-row-text", children: jsx("span", { children: "Loading." }) }) : jsx("div", { className: "lbd-rows", children: list.length === 0 ? jsx("div", { className: "lbd-row-text", children: jsx("span", { children: none }) }) : list.map((d) => jsxs("div", { className: "lbd-row", children: [
    jsx("span", { className: "lbd-row-text", children: jsx("span", { children: properCase(d.title) }) }),
    jsx("span", { className: "lbd-row-tools", children: lbdIconBtn("Eye", `View ${properCase(d.title)}`, () => open(d)) })
  ] }, d.id)) });
  const body = jsxs("section", { className: "surface lbd-blank-card " + (phone ? "lbdp-scroll-card" : "vh-body"), "aria-label": "Documents", children: [
    lbdSubhead(iconLibrary(icon), label, null, "hubsub"),
    err ? jsx("span", { role: "alert", className: "late vh-msg", children: err }) : null,
    phone ? rows : jsx("div", { className: "vh-scroll", children: rows })
  ] }, "hb");
  if (phone) return jsxs(Fragment, { children: [tileCard, body] });
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "The Hub", children: jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(tlIcon("resources"), { className: "sx-icon" }), jsx("h2", { children: "The Hub" })] }) }) }, "hh");
  return jsxs("div", { className: "dates xf xovw xovt lbd-hubcol", children: [head, tileCard, body] });
}
// =====================================================================================================
// SECTION: NOTIFICATIONS. The bell in every top bar. The notices themselves (loading, counts, the push taps that open a screen) are kept by the core root, which hands the list and what each button does to lbdNoticesFeed. Everything on screen lives here: on a computer the screen takes over the right hand column the way The Hub does, on a phone the same screen sits in the phone template (PhoneNotifications).
// =====================================================================================================
var lbdNoticeOpen = false;
var lbdNoticeSubs = new Set();
var lbdNoticeListSubs = new Set();
var lbdSlotCount = 0;
var LBD_NOTICES = { list: [], act: {} };
// The core root calls this after every change to the notices. act is what each button does: onRead, onDone, onDelete, onOpen, onViewPhoto, onReset.
export function lbdNoticesFeed(list, act) {
  LBD_NOTICES.act = act;
  if (LBD_NOTICES.list === list) return;
  LBD_NOTICES.list = list;
  lbdNoticeListSubs.forEach((f) => f(list));
}
function lbdNoticesSet(v) {
  if (lbdNoticeOpen === v) return;
  lbdNoticeOpen = v;
  if (v) { lbdUpdSet(false); lbdHubSet(false); lbdLinksSet(false); }
  lbdNoticeSubs.forEach((f) => f(v));
}
// The bell on a dashboard opens and closes the screen in its right hand column. False when no dashboard is on screen, so the core opens the phone screen instead.
export function lbdNoticesToggle() {
  if (!lbdSlotCount) return false;
  lbdNoticesSet(!lbdNoticeOpen);
  return true;
}
function useLbdNoticesOpen() {
  const [o, setO] = useState(lbdNoticeOpen);
  useEffect(() => { lbdNoticeSubs.add(setO); setO(lbdNoticeOpen); return () => { lbdNoticeSubs.delete(setO); }; }, []);
  return o;
}
function useLbdNotices() {
  const [l, setL] = useState(LBD_NOTICES.list);
  useEffect(() => { lbdNoticeListSubs.add(setL); setL(LBD_NOTICES.list); return () => { lbdNoticeListSubs.delete(setL); }; }, []);
  return l;
}
// The notification hours a person can pick (Access2 and above). The value is what the Worker stores.
var LBD_PUSH_HOURS = [["default", "Business hours, Monday to Friday"], ["0600-1800", "6:00am to 6:00pm, Monday to Friday"], ["24", "All hours, 24/7"]];
// What each push problem says on screen.
var LBD_PUSH_PLAIN = { denied: "Push notifications are blocked in your phone settings.", needinstall: "Save Reservoir to your home screen, then open it from there to get push notifications.", unsupported: "Push notifications could not start on this phone." };
// The day, dots between, and the time a notice came in. The Worker stores it as UTC.
function lbdNoticeStamp(n) {
  const d = new Date(String(n.createdAt).includes("T") ? n.createdAt : `${String(n.createdAt).replace(" ", "T")}Z`);
  return Number.isNaN(d.getTime()) ? "" : `${fmtDMY(d)} ${fmtTime(d.getHours() * 60 + d.getMinutes())}`;
}
export function LbdNotifications() {
  const notices = useLbdNotices();
  const push = usePush();
  const [earlierOpen, setEarlierOpen] = useState(false);
  const [resetFor, setResetFor] = useState(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const act = () => LBD_NOTICES.act;
  useEffect(() => { if (act().onShow) act().onShow(); }, []);
  const todos = notices.filter((n) => n.todo && !n.done);
  const unread = notices.filter((n) => !n.todo && !n.read);
  const earlier = notices.filter((n) => !n.todo && n.read).slice(0, 20);
  const plain = LBD_PUSH_PLAIN[push.status];
  const hoursOn = push.status === "on" && hasAccess("Access2");
  const sxi = (name) => jsx(iconLibrary(name), { className: "sx-icon" });
  const none = (text) => jsx("div", { className: "lbd-rows", children: jsx("div", { className: "lbd-row", children: jsx("span", { className: "lbd-row-text", children: jsx("span", { children: text }) }) }) });
  const text = (n) => jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: n.title }), n.body ? jsx("span", { className: "lbd-notice-body", children: n.body }) : null, jsx("span", { children: lbdNoticeStamp(n) })] });
  // The buttons on a to do: what the notice asks for, then delete.
  const todoActs = (n) => {
    const a = act(), out = [];
    if (n.kind === "card" && n.office) {
      if (n.data && n.data.photo) out.push(lbdActionBtn("view", `View ${n.data.label} photo`, () => a.onViewPhoto(n)));
      out.push(lbdActionBtn("repeat", "Reset card", () => { setNote(""); setResetFor(n); }));
      out.push(lbdActionBtn("manual", "Acknowledge", () => a.onDone(n)));
    } else if (n.link) out.push(lbdIconBtn("ChevronRight", `Go to ${n.title}`, () => a.onOpen(n.link)));
    else out.push(lbdActionBtn("manual", n.kind === "vba" ? "Acknowledge" : "Mark done", () => a.onDone(n)));
    out.push(lbdActionBtn("delete", "Delete notice", () => a.onDelete(n)));
    return out;
  };
  const item = (n, kind) => {
    const a = act();
    const head = kind === "unread"
      ? jsx("button", { type: "button", className: "lbd-row", "aria-label": `Read ${n.title}`, onClick: () => { a.onRead(n); if (n.link) a.onOpen(n.link); }, children: text(n) })
      : jsx("div", { className: "lbd-row", children: text(n) });
    const acts = kind === "todo" ? todoActs(n) : kind === "unread" ? [lbdActionBtn("delete", "Delete notice", () => a.onDelete(n))] : [];
    return jsxs("div", { className: "lbd-item lbd-notice" + (kind === "earlier" ? " muted" : ""), children: [head, acts.length ? jsx("div", { className: "xtiles xnacts", children: acts }) : null] }, n.id);
  };
  const sendReset = () => {
    if (busy || !resetFor) return;
    setBusy(true);
    Promise.resolve(act().onReset(resetFor, note.trim())).finally(() => { setBusy(false); setResetFor(null); });
  };
  return jsxs("div", { className: "dates xf xovw xovt vh-col lbd-notif", children: [
    jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Notifications", children: jsx("div", { className: "card-heading", children: heading("Notifications", sxi("bell")) }) }, "nh"),
    jsx("section", { className: "surface lbd-blank-card vh-body", "aria-label": "Notices", children: jsx("div", { className: "vh-scroll", children: jsxs("div", { children: [
      lbdAlert(plain),
      hoursOn ? [lbdSubhead(iconLibrary("Clock"), "Notification Hours"), lbdField("Hours", jsx("select", { className: "xin", "aria-label": "Change notification hours", value: push.mode === "0600-1800" || push.mode === "24" ? push.mode : "default", onChange: (e) => push.changeHours(e.target.value), children: LBD_PUSH_HOURS.map(([v, l]) => jsx("option", { value: v, children: l }, v)) }))] : null,
      todos.length ? [lbdSubhead(iconLibrary("ClipboardCheck"), "To Do"), jsx("div", { className: "lbd-rows", children: todos.map((n) => item(n, "todo")) })] : null,
      lbdSubhead(iconLibrary("bell"), "Unread"),
      unread.length ? jsx("div", { className: "lbd-rows", children: unread.map((n) => item(n, "unread")) }) : none("No new notices"),
      earlier.length ? jsxs("div", { className: "lbd-item", children: [
        jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": earlierOpen, "aria-label": earlierOpen ? "Hide earlier notices" : "Show earlier notices", onClick: () => setEarlierOpen((o) => !o), children: [
          jsx("span", { className: "lbd-row-text", children: jsx("span", { children: "Earlier" }) }),
          jsx("span", { className: "lbd-row-note", children: `${earlier.length} ${earlier.length === 1 ? "notice" : "notices"}` }),
          lbdChevron()
        ] }),
        jsx("div", { className: "xslide" + (earlierOpen ? " open" : ""), children: jsx("div", { children: jsx("div", { className: "lbd-row-body", children: jsx("div", { className: "lbd-rows", children: earlier.map((n) => item(n, "earlier")) }) }) }) })
      ] }) : null
    ] }) }) }, "nb"),
    resetFor ? lbdDialog({ title: "Reset Card", icon: iconLibrary("RefreshCw"), lines: `Send ${resetFor.data && resetFor.data.label ? resetFor.data.label : "this card"} back to be done again.`, note: "Tell them what to fix (optional)", onNote: setNote, noteValue: note, onCancel: () => setResetFor(null), cancelOff: busy, okLabel: "Send Reset", onOk: sendReset, okOff: busy }) : null
  ] });
}

// COMPANY DETAILS, the phone screen behind the DFP tile on the Dashboard. One card of global subheaders and rows (the header bar above it reads Company Details). It is handed its sections as data: each row has a label and a value, and may carry a link (call or map) and a secret flag (the value stays dots until the eye is tapped). Every row can be copied.
// A detail row with its value, its label and its tools (show, open, copy). Company Details and Links both draw their rows with it.
function useLbdDetailRow() {
  const [shown, setShown] = useState({});
  const [copied, setCopied] = useState("");
  const copy = (key, value) => {
    try { navigator.clipboard && navigator.clipboard.writeText(value); } catch (e) {}
    setCopied(key);
    setTimeout(() => setCopied((c) => c === key ? "" : c), 1500);
  };
  const openHref = (href) => { if (/^https?:/.test(href)) window.open(href, "_blank", "noreferrer"); else window.location.href = href; };
  return (group, r) => {
    const key = group + r.label, hidden = r.secret && !shown[key];
    const [icon, label] = r.kind === "call" ? ["Phone", `Call ${r.label}`] : r.kind === "web" ? ["external", `Open ${r.label}`] : ["MapPin", `Open ${r.label} in maps`];
    return jsxs("div", { className: "lbd-row", children: [
      jsxs("span", { className: "lbd-row-text", children: [
        jsx("span", { children: copied === key ? "Copied" : hidden ? "\u2022".repeat(10) : r.value || NOT_RECORDED }),
        jsx("span", { children: r.label })
      ] }),
      jsxs("span", { className: "lbd-row-tools", children: [
        r.secret ? lbdIconBtn(shown[key] ? "EyeOff" : "Eye", `${shown[key] ? "Hide" : "Show"} ${r.label}`, () => setShown({ ...shown, [key]: !shown[key] })) : null,
        r.href ? lbdIconBtn(icon, label, () => openHref(r.href)) : null,
        r.value ? lbdIconBtn("Copy", `Copy ${r.label}`, () => copy(key, r.value)) : null
      ] })
    ] }, r.label);
  };
}
export function LbdCompany({ sections }) {
  const row = useLbdDetailRow();
  return jsx("section", { className: "surface lbd-blank-card lbdp-scroll-card", "aria-label": "Company Details", children: sections.map((s) => jsxs(Fragment, { children: [
    lbdSubhead(iconLibrary(s.icon), s.title),
    jsx("div", { className: "lbd-rows", children: s.rows.map((r) => row(s.title, r)) })
  ] }, s.key)) });
}
// =====================================================================================================
// SECTION: LINKS. The Links row on the Resources card, one screen for every component. It takes over the right hand column the way The Hub does. A component only hands lbdComponentPage its own list: links: [{ name, rows }]. A row is { label, value, kind, href, secret, secretKey }.
// =====================================================================================================
var lbdLinksOpen = false;
var lbdLinksSubs = new Set();
function lbdLinksSet(v) {
  if (lbdLinksOpen === v) return;
  lbdLinksOpen = v;
  if (v) { lbdUpdSet(false); lbdHubSet(false); lbdNoticesSet(false); }
  lbdLinksSubs.forEach((f) => f(v));
}
function useLbdLinksOpen() {
  const [o, setO] = useState(lbdLinksOpen);
  useEffect(() => { lbdLinksSubs.add(setO); setO(lbdLinksOpen); return () => { lbdLinksSubs.delete(setO); }; }, []);
  return o;
}
function LbdLinks({ links }) {
  const [openName, setOpenName] = useState("");
  const [secrets, setSecrets] = useState({});
  const [err, setErr] = useState("");
  const row = useLbdDetailRow();
  const needsSecrets = links.some((l) => l.rows.some((r) => r.secretKey));
  useEffect(() => {
    if (!needsSecrets || PREVIEW_BYPASS_AUTH) return void 0;
    let alive = true;
    secretsLoad().then((m) => { if (alive) setSecrets(m || {}); }).catch((e) => { console.error("Links passwords load failed", e); if (alive) setErr("The saved passwords could not be read. Try again."); });
    return () => { alive = false; };
  }, [needsSecrets]);
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Links", children: jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(tlIcon("book"), { className: "sx-icon" }), jsx("h2", { children: "Links" })] }) }) }, "lh");
  const items = links.map((l) => {
    const on = openName === l.name;
    return jsxs(Fragment, { children: [
      jsxs("div", { className: "lbd-row", children: [
        jsx("span", { className: "lbd-row-text", children: jsx("span", { children: l.name }) }),
        jsx("span", { className: "lbd-row-tools", children: lbdIconBtn("ChevronDown", `${on ? "Hide" : "Show"} ${l.name} details`, () => setOpenName(on ? "" : l.name)) })
      ] }),
      on ? l.rows.map((r) => row(l.name, r.secretKey ? { ...r, value: secrets[r.secretKey] ?? r.value } : r)) : null
    ] }, l.name);
  });
  const body = jsxs("section", { className: "surface lbd-blank-card vh-body", "aria-label": "External Links", children: [
    lbdSubhead(iconLibrary("link"), "External Links"),
    err ? jsx("span", { role: "alert", className: "late vh-msg", children: err }) : null,
    jsx("div", { className: "vh-scroll", children: jsx("div", { className: "lbd-rows", children: links.length === 0 ? jsx("div", { className: "lbd-row-text", children: jsx("span", { children: "No links yet" }) }) : items }) })
  ] }, "lb");
  return jsxs("div", { className: "dates xf xovw xovt lbd-hubcol", children: [head, body] });
}
export function LbdUpdatesSlot({ children, links = [] }) {
  const key = useContext(LbdDashCtx);
  const open = useLbdUpdatesOpen();
  const hubOpen = useLbdHubOpen();
  const noticesOpen = useLbdNoticesOpen();
  const linksOpen = useLbdLinksOpen();
  useEffect(() => {
    lbdSlotCount++;
    const away = (e) => { const t = e.target && e.target.closest ? e.target.closest(".shortcuts .tile, .quick-grid .tile") : null; if (t) { lbdUpdSet(false); lbdHubSet(false); lbdNoticesSet(false); lbdLinksSet(false); } };
    document.addEventListener("click", away, true);
    return () => { lbdSlotCount--; document.removeEventListener("click", away, true); lbdUpdSet(false); lbdHubSet(false); lbdNoticesSet(false); lbdLinksSet(false); };
  }, []);
  useEffect(() => { document.body.classList.toggle("lbd-updates-open", open); return () => document.body.classList.remove("lbd-updates-open"); }, [open]);
  return open ? jsx(LbdUpdates, { name: (LBD_DASH[key] || { name: String(key) }).name, version: lbdDashVersion(key), mkey: key }) : hubOpen ? jsx(LbdHub, {}) : linksOpen ? jsx(LbdLinks, { links }) : noticesOpen ? jsx(LbdNotifications, {}) : (Array.isArray(children) ? jsxs : jsx)(Fragment, { children });
}
export function LbdUpdates({ name, version, mkey }) {
  const upd = useLbdUpdateState(mkey, version);
  // Sinajee's Version Status also carries the Worker's version, on its own row under the Reservoir line. The Worker is live the moment it is deployed, so it never waits for an update.
  const [workerNo, setWorkerNo] = useState("");
  useEffect(() => {
    if (mkey !== CID.sinajee) return void 0;
    let live = true;
    accessApi.mine().then((d) => { if (live && d && d.worker) setWorkerNo(String(d.worker).split("-").pop().replace(/^w/, "")); }).catch(() => {});
    return () => { live = false; };
  }, [mkey]);
  const waiting = upd.file || (upd.core && upd.affected);
  const behind = waiting || upd.core;
  const [hist, setHist] = useState([]);
  const mm = /(\d{4})\.(\d{2})\.(\d{2}) v(\d+)$/.exec(String(version || ""));
  useEffect(() => {
    if (!mkey || !mm) return void 0;
    let live = true;
    fetch("/component-history.json", { cache: "no-store" }).then((r) => r.ok ? r.json() : null).then((m) => { if (live && m && Array.isArray(m[mkey])) setHist(m[mkey]); }).catch(() => {});
    return () => { live = false; };
  }, [mkey, version]);
  const sxIcon = (n, cls) => jsx(tlIcon(n), { className: cls || "sx-icon" });
  const [openV, setOpenV] = useState(null);
  const fileName = (() => { const x = /^(.*?)-(\d{4})\.(\d{2})\.(\d{2})-v(\d+)\.js$/.exec(String(mkey && loadedComponentFiles[mkey] || "")); return x ? x[1].replace(/([a-z])([A-Z])/g, "$1 $2") : String(name || ""); })();
  // When a version was deployed, short: 19.12 09:17am (Melbourne time, 12 hour clock, am or pm in lowercase straight after the time). A version with no stored time shows only its date.
  const fmtAt = (h) => { const t = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(String(h.at || "")); if (t) { const hr = Number(t[4]); return `${t[3]}.${t[2]} ${String(hr % 12 || 12).padStart(2, "0")}:${t[5]}${hr < 12 ? "am" : "pm"}`; } const d = /^(\d{4})\.(\d{2})\.(\d{2})/.exec(String(h.v || "")); return d ? `${d[3]}.${d[2]}` : ""; };
  // The note of what changed, as a dot point list: the build keeps it as one line of points separated by semicolons, each point a header, a colon, then what was done under that header.
  const bullets = (line) => String(line || "").split(/;\s+/).map((b) => b.trim()).filter(Boolean).map((b) => { const i = b.indexOf(": "); const head = i > 0 ? b.slice(0, i) : b; const body = i > 0 ? b.slice(i + 2) : ""; return { head: head.charAt(0).toUpperCase() + head.slice(1), body: body.charAt(0).toUpperCase() + body.slice(1) }; });
  const fmtV = (v) => { const x = /^(\d{4})\.(\d{2})\.(\d{2}) (v\d+)$/.exec(v); return x ? `${x[3]}.${x[2]}.${x[1]} ${x[4]}` : v; };
  const shown = mm ? `${mm[3]}.${mm[2]}.${mm[1]} v${mm[4]}` : String(version || "");
  const lfm = /^(.*?)-(\d{4})\.(\d{2})\.(\d{2})-v(\d+)\.js$/.exec(String(mkey && loadedComponentFiles[mkey] || ""));
  const fileShown = lfm ? `${lfm[1].replace(/([a-z])([A-Z])/g, "$1 $2")} ${lfm[4]}.${lfm[3]}.${lfm[2]} v${lfm[5]}` : shown;
  const cm = /^(.*?)-?(\d{4})\.(\d{2})\.(\d{2})-v(\d+)$/.exec(String(APP_VERSION || ""));
  const coreShown = cm ? `Reservoir ${cm[4]}.${cm[3]}.${cm[2]} v${cm[5]}` : String(APP_VERSION || "");
  const go = () => { try { sessionStorage.setItem("rsvUpdOpen", String(Date.now())); } catch (e) { } if (UPDATE_STATE.reload) UPDATE_STATE.reload(); else window.location.replace(`${window.location.pathname}?v=${Date.now()}`); };
  return jsxs("div", { className: "dates xf xovw xovt lbd-updw", children: [
    jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": `${name} Updates`, children: jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [sxIcon("updates"), jsx("h2", { children: `${name} Updates` })] }) }) }, "uh"),
    jsxs("section", { className: "rc-body surface lbd-blank-card lbd-upd", "aria-label": "Version Status", children: [
      jsxs("h3", { className: "xh3", children: [sxIcon("updates", "sx-icon xhi"), "Version Status", behind ? jsxs(Fragment, { children: [jsx("span", { className: "lbd-upd-now", role: "status", children: "Update Now" }), jsx("button", { type: "button", className: "ibtn", "aria-label": "Update Now", onClick: go, children: sxIcon("download") })] }) : null] }),
      jsxs("div", { className: "lbd-rows", children: [
        jsxs("div", { className: "lbd-row", children: [
          jsx("span", { className: waiting ? "xdt wait" : "xdt ok", "aria-hidden": "true" }),
          jsx("span", { className: "lbd-row-text", children: jsx("span", { children: fileShown }) }),
          jsx("span", { className: waiting ? "lbd-upd-text wait" : "lbd-upd-text ok", role: "status", children: waiting ? "Update Available" : "Up To Date" }),
          waiting ? null : jsx("span", { className: "ibtn ok", role: "img", "aria-label": "Up To Date", children: sxIcon("Check") })
        ] }),
        jsxs("div", { className: "lbd-row", children: [
          jsx("span", { className: upd.core ? "xdt wait" : "xdt ok", "aria-hidden": "true" }),
          jsx("span", { className: "lbd-row-text", children: jsx("span", { children: coreShown }) }),
          jsx("span", { className: upd.core ? "lbd-upd-text wait" : "lbd-upd-text ok", role: "status", children: upd.core ? "Update Available" : "Up To Date" }),
          upd.core ? null : jsx("span", { className: "ibtn ok", role: "img", "aria-label": "Up To Date", children: sxIcon("Check") })
        ] }),
        workerNo ? jsxs("div", { className: "lbd-row", children: [
          jsx("span", { className: "xdt ok", "aria-hidden": "true" }),
          jsx("span", { className: "lbd-row-text", children: jsx("span", { children: `Worker ${workerNo}` }) }),
          jsx("span", { className: "lbd-upd-text ok", role: "status", children: "Up To Date" }),
          jsx("span", { className: "ibtn ok", role: "img", "aria-label": "Up To Date", children: sxIcon("Check") })
        ] }) : null
      ] })
    ] }, "ub"),
    jsxs("section", { className: "rc-body surface lbd-blank-card lbd-upd", "aria-label": "Version History", children: [
      jsxs("h3", { className: "xh3", children: [sxIcon("updates", "sx-icon xhi"), "Version History"] }),
      (() => {
        const rows = hist.length ? hist : [{ v: mm ? `${mm[1]}.${mm[2]}.${mm[3]} v${mm[4]}` : String(version || ""), line: "" }];
        const sel = rows.find((h) => h.v === openV);
        const row = (h, open) => jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": open, "aria-label": `${fileName} ${fmtV(h.v)}`, onClick: () => setOpenV(open ? null : h.v), children: [
          jsx("span", { className: "lbd-row-text", children: jsx("span", { children: `${fileName} ${fmtV(h.v)}` }) }),
          jsx("span", { className: "lbd-row-note", children: fmtAt(h) }),
          jsx(tlIcon("ChevronDown"), { className: "lbd-row-chev", strokeWidth: 1.4 })
        ] }, h.v);
        return sel
          ? jsxs(Fragment, { children: [
            jsx("div", { className: "lbd-rows lbd-hist-top", children: row(sel, true) }),
            jsx("ul", { className: "lbd-hist-detail", children: bullets(sel.line).map((b, i) => jsxs("li", { children: [jsx("span", { className: "lbd-hist-head", children: b.head }), b.body ? jsx("span", { className: "lbd-hist-body", children: b.body }) : null] }, i)) })
          ] })
          : jsx("div", { className: "lbd-rows", children: rows.map((h) => row(h, false)) });
      })()
    ] }, "uhist")
  ] });
}

// The menu bar. nav is what lbdMenuItems hands the dashboard, self is the dashboard's own menu name (that item shows selected), onSelf is what pressing the selected item does (nothing when left out), narrow draws the shorter bar used on a sub screen. The bar under each icon lights up in that component's accent when it has something waiting.
export function LbdMenuBar({ nav, self, onSelf, narrow }) {
  const items = nav && nav.main ? nav.main : [];
  return jsxs("div", { className: narrow ? "lbd-menubar narrow" : "lbd-menubar", children: [
    jsx("nav", { className: "lbd-menubar-card", "aria-label": "Main menu", children: items.map((it) => {
      const on = it.id === self;
      return jsx("button", { type: "button", className: on ? "selected" : "", "aria-label": it.label, "aria-current": on ? "page" : void 0, title: it.label, onClick: () => { if (!on) nav.onPick(it.id); else if (onSelf) onSelf(); }, children: jsx(iconLibrary(lbdMenuIconName(it.id)), { className: "sx-icon" }) }, it.id);
    }) }),
    jsx("div", { className: "lbd-menubar-alerts", "aria-hidden": "true", children: items.map((it) => { const lvl = DEPT_ALERT[it.id] > 0 ? lbdAlertLevel(DEPT_SINCE[it.id]) : 0; return jsx("div", { children: DEPT_ALERT[it.id] > 0 ? [jsx("span", { style: { backgroundColor: navAccentColour(it.id) } }, "a"), lvl >= 1 ? jsx("span", { className: lvl >= 2 ? "late blink" : "late" }, "r1") : null, lvl >= 2 ? jsx("span", { className: "late blink" }, "r2") : null] : null }, it.id); }) })
  ] });
}

// =====================================================================================================
// SHARED BASICS. The old colour list, fonts and text sizes, card sizes and small helpers that the screens below stand on.
// =====================================================================================================

// The colour list the screens below read. Each screen moves to the named colours in lbd-desktop.css as it is redrawn.
export var C = {
  blue: "#005EB8",
  green: "#1E9E4E",
  dark: "#434343",
  mid: "#636363",
  orange: "#F36C34",
  muted: "#8a8a8a",
  white: "#ffffff",
  black: "#000000",
  onDark: "#d6d6d6",
  well: "#f4f4f4",
  tint: "#fff4ec",
  bg: "#D8D8D5",
  border: "#636363",
  line: "#ecebe8",
  card: "#ffffff",
  text: "#434343",
  field: "#c9c8c4"
};

export var FONT = "Carlito, Calibri, 'Segoe UI', sans-serif";

// Critical Red lives once, in lbd-desktop.css. This points at it.
export var DANGER_RED = "var(--lbd-critical-red)";

export var TYPE = {
  hero: 40,
  input: 16,
  // every editable field, so phones never zoom or rescale the app
  display: 28,
  // big one-off moments: sign in app name, welcome greeting
  title: 22,
  // screen/section titles, top bar
  heading: 14,
  // card and row headings
  body: 14,
  // normal readable text, buttons
  small: 14,
  // secondary/meta text
  stat: 20
  // big numbers (totals, hours, money)
};

// Global standard: every trailing icon (chevron, copy, link, map, phone, pencil, plus) sits EDGE pixels in from the right edge of its row or cell.
export var EDGE = 16;

export var DIV = (inset = EDGE) => ({ backgroundImage: `linear-gradient(${C.line}, ${C.line})`, backgroundSize: `calc(100% - ${inset * 2}px) 1px`, backgroundPosition: "center top", backgroundRepeat: "no-repeat" });

export function to12(h24) {
  const ampm = h24 < 12 ? "am" : "pm";
  let h12 = h24 % 12;
  if (h12 === 0) h12 = 12;
  return { h12, ampm };
}

// View As. A director (Access1 and above) can run the whole app as another person from the Development tab. VIEW_AS holds that person ({ name, email, tier }) or null.
// While it is set, every request to the Worker carries an X-View-As header (see the fetch wrapper near ReservoirApp) and the Worker runs it as that person, read only except for Leave.
export var VIEW_AS = null;

export function mapsHref(address, ua) {
  const agent = ua || (typeof navigator !== "undefined" ? navigator.userAgent : "");
  const q = encodeURIComponent(address);
  // The app's own address scheme, so the phone opens its Maps app straight away and never a browser. iPads can report themselves as Macs, so touch counts too.
  const touchMac = !ua && typeof navigator !== "undefined" && /Macintosh/i.test(agent) && navigator.maxTouchPoints > 1;
  if (/iPhone|iPad|iPod/i.test(agent) || touchMac) return `maps://?q=${q}`;
  if (/Android/i.test(agent)) return `geo:0,0?q=${q}`;
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}


// =====================================================================================================
// FILES AND PHOTOS. Choosing a photo, shrinking it, making a PDF from pictures and opening a document. Used by Requests, Receipts and Vehicles.
// =====================================================================================================

// Policy PDFs open inside Reservoir, drawn page by page, so the phone never shows a browser bar with the web address.
// pdf.js runs here in the app (its worker is loaded in the same file), so nothing is fetched from another site.
let pdfJsLoaded = null;

export function loadPdfJs() {
  if (!pdfJsLoaded) {
    pdfJsLoaded = Promise.all([import("pdfjs-dist/legacy/build/pdf.min.mjs"), import("pdfjs-dist/legacy/build/pdf.worker.min.mjs")]).then(([lib, worker]) => {
      globalThis.pdfjsWorker = { WorkerMessageHandler: worker.WorkerMessageHandler };
      return lib;
    });
    pdfJsLoaded.catch(() => { pdfJsLoaded = null; });
  }
  return pdfJsLoaded;
}

export function compressImage(file, maxSize = 1600, quality = 0.75, thumbSize = 120) {
  return new Promise((resolve) => {
    if (!file.type || !file.type.startsWith("image/") || file.type === "image/svg+xml") {
      resolve({ file, thumb: null });
      return;
    }
    const img = new window.Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let { width, height } = img;
      if (width > maxSize || height > maxSize) {
        const scale = maxSize / Math.max(width, height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      const tScale = thumbSize / Math.max(img.width, img.height);
      const tw = Math.max(1, Math.round(img.width * tScale));
      const th = Math.max(1, Math.round(img.height * tScale));
      const tCanvas = document.createElement("canvas");
      tCanvas.width = tw;
      tCanvas.height = th;
      tCanvas.getContext("2d").drawImage(img, 0, 0, tw, th);
      const thumb = tCanvas.toDataURL("image/jpeg", 0.6);
      // A larger copy kept with the request so the photo can be opened full screen later. Kept small because it is saved inside the record.
      const vScale = Math.min(1, 900 / Math.max(img.width, img.height));
      const vCanvas = document.createElement("canvas");
      vCanvas.width = Math.max(1, Math.round(img.width * vScale));
      vCanvas.height = Math.max(1, Math.round(img.height * vScale));
      vCanvas.getContext("2d").drawImage(img, 0, 0, vCanvas.width, vCanvas.height);
      const view = vCanvas.toDataURL("image/jpeg", 0.55);
      canvas.toBlob((blob) => {
        if (!blob || blob.size >= file.size) {
          resolve({ file, thumb, view });
          return;
        }
        const name = file.name.replace(/\.\w+$/, "") + ".jpg";
        resolve({ file: new File([blob], name, { type: "image/jpeg", lastModified: Date.now() }), thumb, view });
      }, "image/jpeg", quality);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve({ file, thumb: null });
    };
    img.src = url;
  });
}

export function pickPhotos(onFiles) {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.multiple = true;
  input.onchange = () => {
    const files = input.files ? Array.from(input.files) : [];
    if (!files.length) return;
    Promise.all(files.map((f) => compressImage(f))).then(onFiles);
  };
  input.click();
}

export async function docOpen(doc, download) {
  try {
    const token = await getApiToken();
    const res = await fetch(`${FLEET_API_URL}/api/docs/${encodeURIComponent(doc.itemId)}${download ? "?download=1" : ""}`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error("open");
    const blob = await res.blob();
    if (download) {
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = doc.name || "document";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(href), 120000);
    } else {
      await viewDocument(doc.name || "Document", blob);
    }
  } catch (e) {
    throw new Error("Could not open that document. Try again.");
  }
}

export function renameFile(file, name) {
  return new File([file], name, { type: file.type });
}

export function buildImagesPdf(pages) {
  const enc = new TextEncoder();
  const parts = [];
  const offsets = [];
  let len = 0;
  const push = (x) => {
    const b = typeof x === "string" ? enc.encode(x) : x;
    parts.push(b);
    len += b.length;
  };
  const pw = 420;
  push("%PDF-1.4\n");
  const obj = (n, body) => {
    offsets[n] = len;
    push(`${n} 0 obj\n${body}\nendobj\n`);
  };
  obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
  obj(2, `<< /Type /Pages /Kids [${pages.map((p, i) => `${3 + 3 * i} 0 R`).join(" ")}] /Count ${pages.length} >>`);
  pages.forEach(({ jpg, w, h }, i) => {
    const ph = Math.round(pw * h / w * 100) / 100;
    const pageId = 3 + 3 * i, imgId = 4 + 3 * i, contId = 5 + 3 * i;
    obj(pageId, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 ${imgId} 0 R >> >> /Contents ${contId} 0 R >>`);
    offsets[imgId] = len;
    push(`${imgId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`);
    push(jpg);
    push("\nendstream\nendobj\n");
    const content = `q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
    obj(contId, `<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
  });
  const count = 3 + 3 * pages.length;
  const xref = len;
  let x = `xref\n0 ${count}\n0000000000 65535 f \n`;
  for (let i = 1; i < count; i++) x += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  push(x + `trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return parts;
}

// A dark capture (white writing on black, like an app in dark mode) cannot be read by Xero, so it is reversed to dark writing on white. Judged from a 64 pixel copy: mostly dark pixels means reverse it.
function mostlyDark(source, nw, nh) {
  const sw = 64, sh = Math.max(1, Math.round(64 * nh / nw));
  const sc = document.createElement("canvas");
  sc.width = sw;
  sc.height = sh;
  const sx = sc.getContext("2d");
  sx.drawImage(source, 0, 0, sw, sh);
  const px = sx.getImageData(0, 0, sw, sh).data;
  let dark = 0;
  for (let i = 0; i < px.length; i += 4) if ((0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255 < 0.25) dark++;
  return dark / (px.length / 4) > 0.55;
}

function invertPixels(ctx, w, h) {
  const id = ctx.getImageData(0, 0, w, h);
  const d = id.data;
  for (let i = 0; i < d.length; i += 4) { d[i] = 255 - d[i]; d[i + 1] = 255 - d[i + 1]; d[i + 2] = 255 - d[i + 2]; }
  ctx.putImageData(id, 0, 0);
}

async function canvasJpeg(canvas) {
  const blob = await new Promise((res) => canvas.toBlob(res, "image/jpeg", 0.85));
  if (!blob) throw new Error("convert");
  return new Uint8Array(await blob.arrayBuffer());
}

// A photo or screenshot becomes PDF pages the shape of the picture itself, A5 wide, never stretched to a bigger sheet. Width is what keeps the writing readable, so the picture keeps up to 1240 pixels across. A very tall capture is cut into pages about one and a half times as tall as they are wide, so no page is a long thin strip. Flattened onto white and saved as plain JPEG, which every reader opens.
export async function imagePages(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const k = Math.min(1, 1240 / img.naturalWidth);
    const w = Math.max(1, Math.round(img.naturalWidth * k));
    const h = Math.max(1, Math.round(img.naturalHeight * k));
    const flip = mostlyDark(img, img.naturalWidth, img.naturalHeight);
    const sliceH = Math.round(w * 1.6);
    const cuts = h <= Math.round(w * 2.5) ? [[0, h]] : Array.from({ length: Math.min(20, Math.ceil(h / sliceH)) }, (_, i) => [i * sliceH, i === 19 ? h : Math.min(h, (i + 1) * sliceH)]);
    const out = [];
    for (const [y0, y1] of cuts) {
      const ph = Math.max(1, y1 - y0);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = ph;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, w, ph);
      ctx.drawImage(img, 0, y0 / k, img.naturalWidth, ph / k, 0, 0, w, ph);
      if (flip) invertPixels(ctx, w, ph);
      out.push({ jpg: await canvasJpeg(canvas), w, h: ph });
    }
    return out;
  } finally {
    URL.revokeObjectURL(url);
  }
}

// A PDF with a dark page is drawn page by page, reversed and saved again as a light PDF. A PDF with no dark page comes back as null, because there is nothing to change.
async function lightenPdf(blob) {
  const pdfjs = await loadPdfJs();
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) }).promise;
  const pages = [];
  let changed = false;
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    const base = page.getViewport({ scale: 1 });
    const view = page.getViewport({ scale: 1240 / base.width });
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(view.width);
    canvas.height = Math.round(view.height);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport: view }).promise;
    if (mostlyDark(canvas, canvas.width, canvas.height)) {
      invertPixels(ctx, canvas.width, canvas.height);
      changed = true;
    }
    pages.push({ jpg: await canvasJpeg(canvas), w: canvas.width, h: canvas.height });
  }
  return changed ? new Blob(buildImagesPdf(pages), { type: "application/pdf" }) : null;
}

// What goes to Xero for a stored receipt: always a PDF, always light. A PDF is sent as it is unless it is dark. A photo or screenshot becomes A5 wide PDF pages, reversed if dark. The stored original is never changed.
export async function xeroPdf(blob) {
  const head = new TextDecoder().decode(new Uint8Array(await blob.slice(0, 5).arrayBuffer()));
  if (head.startsWith("%PDF")) return (await lightenPdf(blob)) || blob;
  try {
    return new Blob(buildImagesPdf(await imagePages(blob)), { type: "application/pdf" });
  } catch (e) {
    throw new Error("This file could not be turned into a PDF for Xero.");
  }
}

// =====================================================================================================
// WEATHER. The local weather and UV reading on the dashboards and the phone home screen.
// =====================================================================================================

// Live weather for the dashboards and the phone home screen at the device's GPS position (Open-Meteo, free, no key), with the suburb the position is in (BigDataCloud, free, no key). Falls back to Geelong if location is refused. Cached for ten minutes.
var LOCAL_WX = { at: 0, data: null, busy: null };

function wxGetPosition() {
  return new Promise((resolve) => {
    const fallback = { lat: -38.15, lon: 144.36, place: "Geelong" };
    if (typeof navigator === "undefined" || !navigator.geolocation) return resolve(fallback);
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude, place: "" }),
      () => resolve(fallback),
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 600000 }
    );
  });
}

function wxFetchNow() {
  if (LOCAL_WX.busy) return LOCAL_WX.busy;
  const grab = (p) => fetch(`https://api.open-meteo.com/v1/forecast?latitude=${p.lat.toFixed(3)}&longitude=${p.lon.toFixed(3)}&current=temperature_2m,weather_code,uv_index,is_day&timezone=auto`).then((r) => { if (!r.ok) throw new Error("wx " + r.status); return r.json(); });
  const suburb = (p) => p.place ? Promise.resolve(p.place) : fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${p.lat.toFixed(3)}&longitude=${p.lon.toFixed(3)}&localityLanguage=en`).then((r) => r.json()).then((j) => String(j && (j.locality || j.city) || "")).catch(() => "");
  LOCAL_WX.busy = wxGetPosition()
    .then((p) => Promise.all([grab(p).catch(() => grab({ lat: -38.15, lon: 144.36 })), suburb(p)]))
    .then(([j, place]) => {
      const c = j && j.current;
      if (c && typeof c.temperature_2m === "number") { LOCAL_WX.data = { temp: Math.round(c.temperature_2m), uv: Math.round((Number(c.uv_index) || 0) * 10) / 10, code: c.weather_code, day: c.is_day !== 0, place }; LOCAL_WX.at = Date.now(); }
    })
    .catch(() => {})
    .finally(() => { LOCAL_WX.busy = null; });
  return LOCAL_WX.busy;
}

export function useLocalWeather() {
  const [wx, setWx] = useState(PREVIEW_BYPASS_AUTH ? { temp: 15, uv: 5, code: 0, day: true } : LOCAL_WX.data);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
    let alive = true;
    const go = () => {
      if (LOCAL_WX.data && Date.now() - LOCAL_WX.at < 600000) { setWx(LOCAL_WX.data); return; }
      wxFetchNow().then(() => { if (alive && LOCAL_WX.data) setWx(LOCAL_WX.data); });
    };
    go();
    const t = setInterval(() => { if (rsvFront()) go(); }, 30000);
    const vis = () => { if (document.visibilityState === "visible") go(); };
    document.addEventListener("visibilitychange", vis);
    return () => { alive = false; clearInterval(t); document.removeEventListener("visibilitychange", vis); };
  }, []);
  return wx;
}

// The kind of sky a weather code stands for (sun, partly, cloud, fog, snow, storm, rain).
export function wxKind(code) {
  if (code === 0) return "sun";
  if (code === 1 || code === 2) return "partly";
  if (code === 3) return "cloud";
  if (code === 45 || code === 48) return "fog";
  if (code >= 95) return "storm";
  if (code >= 71 && code <= 77 || code === 85 || code === 86) return "snow";
  if (code >= 51) return "rain";
  return "cloud";
}

export function uvWord(v) { return v < 3 ? "Low" : v < 6 ? "Moderate" : v < 8 ? "High" : v < 11 ? "Very high" : "Extreme"; }

export function WxArt({ kind, day, size }) {
  const gRef = useRef(null);
  const svgRef = useRef(null);
  const [fit, setFit] = useState({ cx: 24, cy: 24, s: 1 });
  // Measure only the visible shapes (not the soft glow or shadow), then centre them on the 48 box and scale them to fill it, so no padding is left around the icon.
  useLayoutEffect(() => {
    try {
      const svg = svgRef.current, g = gRef.current;
      if (!svg || !g) return;
      const sr = svg.getBoundingClientRect();
      if (!sr.width) return;
      const k = 48 / sr.width;
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      g.querySelectorAll("[data-vis]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (!r.width && !r.height) return;
        x0 = Math.min(x0, (r.left - sr.left) * k); y0 = Math.min(y0, (r.top - sr.top) * k);
        x1 = Math.max(x1, (r.right - sr.left) * k); y1 = Math.max(y1, (r.bottom - sr.top) * k);
      });
      if (x1 <= x0 || y1 <= y0) return;
      const px = (q, c) => c + (q - 24) / fit.s;
      const ux0 = px(x0, fit.cx), ux1 = px(x1, fit.cx), uy0 = px(y0, fit.cy), uy1 = px(y1, fit.cy);
      const w = ux1 - ux0, h = uy1 - uy0;
      const next = { cx: (ux0 + ux1) / 2, cy: (uy0 + uy1) / 2, s: Math.min(46 / Math.max(w, h), 1) };
      if (Math.abs(next.cx - fit.cx) > 0.05 || Math.abs(next.cy - fit.cy) > 0.05 || Math.abs(next.s - fit.s) > 0.01) setFit(next);
    } catch (e) {}
  }, [kind, day, size, fit]);
  const night = !day;
  const showSun = !night && (kind === "sun" || kind === "partly");
  const showMoon = night && (kind === "sun" || kind === "partly");
  const hasCloud = kind !== "sun";
  const small = kind === "rain" || kind === "storm" || kind === "snow" || kind === "fog";
  const cloudFill = kind === "storm" ? "url(#rxwx-cs)" : night ? "url(#rxwx-cn)" : "url(#rxwx-c)";
  const cloud = jsxs("g", { transform: kind === "partly" ? "translate(5 3) scale(0.9)" : small ? "translate(3 -3) scale(0.92)" : "translate(0 1)", children: [
    jsx("ellipse", { cx: 25, cy: 38, rx: 17, ry: 3, fill: "rgba(10,30,70,0.18)" }),
    jsxs("g", { "data-vis": "1", fill: cloudFill, children: [
      jsx("circle", { cx: 15, cy: 29, r: 8 }), jsx("circle", { cx: 25, cy: 23, r: 11 }), jsx("circle", { cx: 35, cy: 29.5, r: 8 }), jsx("rect", { x: 15, y: 28, width: 20, height: 10, rx: 5 })
    ] }),
    jsx("ellipse", { cx: 22, cy: 20, rx: 6, ry: 3, fill: "rgba(255,255,255,0.55)", transform: "rotate(-20 22 20)" })
  ] });
  return jsxs("svg", { ref: svgRef, width: size, height: size, viewBox: "0 0 48 48", style: { display: "block", overflow: "visible" }, "aria-hidden": "true", children: [
    jsxs("defs", { children: [
      jsxs("linearGradient", { id: "rxwx-c", gradientUnits: "userSpaceOnUse", x1: 0, y1: 12, x2: 0, y2: 40, children: [jsx("stop", { offset: 0, stopColor: "#FFFFFF" }), jsx("stop", { offset: 1, stopColor: "#C4D9EC" })] }),
      jsxs("linearGradient", { id: "rxwx-cn", gradientUnits: "userSpaceOnUse", x1: 0, y1: 12, x2: 0, y2: 40, children: [jsx("stop", { offset: 0, stopColor: "#E4EAF7" }), jsx("stop", { offset: 1, stopColor: "#8E9CC4" })] }),
      jsxs("linearGradient", { id: "rxwx-cs", gradientUnits: "userSpaceOnUse", x1: 0, y1: 12, x2: 0, y2: 40, children: [jsx("stop", { offset: 0, stopColor: "#DDE4F5" }), jsx("stop", { offset: 1, stopColor: "#7F8DBA" })] }),
      jsxs("radialGradient", { id: "rxwx-s", cx: "40%", cy: "35%", r: "70%", children: [jsx("stop", { offset: 0, stopColor: "#FFF07A" }), jsx("stop", { offset: 0.55, stopColor: "#FFC52E" }), jsx("stop", { offset: 1, stopColor: "#FF9A1F" })] }),
      jsxs("radialGradient", { id: "rxwx-sh", children: [jsx("stop", { offset: 0, stopColor: "rgba(255,214,90,0.65)" }), jsx("stop", { offset: 1, stopColor: "rgba(255,214,90,0)" })] }),
      jsxs("linearGradient", { id: "rxwx-m", x1: "20%", y1: "0%", x2: "80%", y2: "100%", children: [jsx("stop", { offset: 0, stopColor: "#FFF6B0" }), jsx("stop", { offset: 1, stopColor: "#FFC933" })] }),
      jsxs("linearGradient", { id: "rxwx-d", x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [jsx("stop", { offset: 0, stopColor: "#9ADBFF" }), jsx("stop", { offset: 1, stopColor: "#2A86E0" })] }),
      jsxs("linearGradient", { id: "rxwx-b", x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [jsx("stop", { offset: 0, stopColor: "#FFF27A" }), jsx("stop", { offset: 1, stopColor: "#FF9F1A" })] })
    ] }),
    jsxs("g", { ref: gRef, transform: `translate(24 24) scale(${fit.s}) translate(${-fit.cx} ${-fit.cy})`, children: [
    showSun ? jsxs("g", { transform: kind === "partly" ? "translate(-7 -8)" : "translate(0 0)", children: [
      jsx("circle", { cx: 24, cy: 24, r: 21, fill: "url(#rxwx-sh)" }),
      jsx("circle", { "data-vis": "1", cx: 24, cy: 24, r: 11.5, fill: "url(#rxwx-s)" })
    ] }) : null,
    showMoon ? jsxs("g", { transform: kind === "partly" ? "translate(-6 -6)" : void 0, children: [
      jsx("circle", { cx: 24, cy: 24, r: 22, fill: "url(#rxwx-sh)", opacity: 0.55 }),
      jsx("path", { "data-vis": "1", d: "M29 8 A16 16 0 1 0 41 31 A13 13 0 0 1 29 8 Z", fill: "url(#rxwx-m)" })
    ] }) : null,
    night && kind === "sun" ? [jsx("circle", { cx: 9, cy: 12, r: 1.4, fill: "#FFFFFF" }, "t1"), jsx("circle", { cx: 14, cy: 38, r: 1.1, fill: "#FFFFFF" }, "t2"), jsx("circle", { cx: 40, cy: 10, r: 1.2, fill: "#FFFFFF" }, "t3")] : null,
    hasCloud ? cloud : null,
    kind === "rain" ? [[16, 0], [25, 0.35], [34, 0.7]].map(([x, d], k) => jsx("path", { "data-vis": "1", d: `M${x} 37 C${x - 3} 41 ${x - 3} 44.5 ${x} 44.5 C${x + 3} 44.5 ${x + 3} 41 ${x} 37 Z`, fill: "url(#rxwx-d)" }, "r" + k)) : null,
    kind === "storm" ? jsx("path", { "data-vis": "1", d: "M27 31 L19 42 L24.5 42 L21.5 49 L32 37.5 L26.5 37.5 L30 31 Z", fill: "url(#rxwx-b)" }) : null,
    kind === "snow" ? [[16, 0], [25, 0.5], [34, 1]].map(([x, d], k) => jsx("circle", { "data-vis": "1", cx: x, cy: 41, r: 2.3, fill: "#FFFFFF" }, "n" + k)) : null,
    kind === "fog" ? [[14, 40, 20], [20, 44.5, 16]].map(([x, y, w], k) => jsx("rect", { "data-vis": "1", x, y: y - 1.5, width: w, height: 3, rx: 1.5, fill: "rgba(255,255,255,0.85)" }, "f" + k)) : null
    ] })
  ] });
}

function uvSpec(v) { return v < 3 ? "#1E9E4E" : v < 6 ? "#F2C21B" : v < 8 ? "#F36C34" : v < 11 ? DANGER_RED : "#8E3FB5"; }

// The UV gauge: an arc that fills with the index and changes colour with it, the number in the middle and the word underneath (Low, Moderate, High). Used by the weather tile on the Reservoir dashboards and in the phone Dashboard header. Light text, made for a dark or sky coloured background.
export function UvGauge({ value, number, word }) {
  const v = Math.max(0, Number(value) || 0);
  const frac = Math.min(v / 11, 1);
  const ang = Math.PI * (1 - frac);
  const kx = 27 + 22 * Math.cos(ang), ky = 27 - 22 * Math.sin(ang);
  return jsxs(Fragment, { children: [
    jsxs("div", { style: { position: "relative", width: 46, height: 27 }, children: [
      jsxs("svg", { width: 46, height: 27, viewBox: "0 0 54 31", style: { position: "absolute", left: 0, top: 0, overflow: "visible" }, children: [
        jsx("path", { d: "M5 27 A22 22 0 0 1 49 27", fill: "none", stroke: "rgba(253,253,253,0.35)", strokeWidth: 3, strokeLinecap: "round", pathLength: 100, strokeDasharray: "100 100" }),
        frac > 0 ? jsx("path", { d: "M5 27 A22 22 0 0 1 49 27", fill: "none", style: { stroke: uvSpec(v) }, strokeWidth: 3, strokeLinecap: "round", pathLength: 100, strokeDasharray: `${Math.max(frac * 100, 3)} 100` }) : null,
        jsx("circle", { cx: kx, cy: ky, r: 4.2, style: { fill: uvSpec(v) } })
      ] }),
      jsx("div", { className: "lbd-uv-num", style: { position: "absolute", left: 0, right: 0, bottom: -1, textAlign: "center", lineHeight: 1 }, children: number })
    ] }),
    jsx("div", { style: { fontSize: 9, lineHeight: 1, whiteSpace: "nowrap", color: "rgba(255,255,255,0.95)" }, children: word || uvWord(v) })
  ] });
}

// =====================================================================================================
// TIMESHEETS. Everything behind timesheets, desktop and phone: hours, breaks, overtime, Xero status and pay, history and payslips.
// =====================================================================================================

// ---- Days and weeks, shared by desktop and phone ----

export var DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function mondayOf(d) {
  return addDays(d, -((d.getDay() + 6) % 7));
}

export function keyOf(d) {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export var DOW_FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function fmtTime(m) {
  const h24 = Math.floor(m / 60) % 24;
  const min = m % 60;
  const { h12, ampm } = to12(h24);
  return `${String(h12).padStart(2, "0")}:${String(min).padStart(2, "0")} ${ampm.toUpperCase()}`;
}

// A week key (2026-12-21, as keyOf writes it) back to its Monday.
export function parseKey(k) {
  const [y, m, dd] = k.split("-").map(Number);
  return new Date(y, m - 1, dd);
}

export function fmtDay(d) {
  return `${DOW[d.getDay()]} ${fmtDMY(d)}`;
}

export var DAY_TYPES = [
  { id: "work", label: "Work Day" },
  { id: "trade_school", label: "Trade School" }
];

export function fmtHours(m) {
  return (Math.round(m / 60 * 100) / 100).toString();
}

// ---- Hours, breaks, overtime and pay rules, shared by desktop and phone ----

function entryMinutes(e) {
  let d = e.end - e.start;
  if (d < 0) d += 1440;
  return d;
}

// Clerical staff bank the hours they say they worked, so no break comes off. Weeks filled in automatically in the old 7:30 to 4:00 shape are read as 8 hours.
// Weeks the auto routine filled in for clerical staff before this change are 7:30 to 4:00 with a 30 minute break, which is 8 hours.
export var legacyAutoBreak = (day) => day.entries.length && day.entries.every((e) => String(e.id).startsWith("auto-") && e.end - e.start === 510) && day.breakMins === 30 ? 30 : 0;

// People who type the total hours they want paid (no start and finish, no break taken off). Everyone without overtime rates, plus Mitch, who has overtime but is paid for the hours he enters.
var HOURS_ONLY_STAFF = ["mitch"];

export var hoursOnly = () => OVERTIME_OFF || HOURS_ONLY_STAFF.includes(String((typeof VIEW_AS !== "undefined" && VIEW_AS ? VIEW_AS.name : SIGNED_IN_AS) || "").split(" ")[0].toLowerCase());

export var breakOf = (day) => hoursOnly() ? 0 : day.breakMins || 0;

// A locked day (public holiday, leave, trade school) counts as a standard day. Plumbers have 7.6 hours. Clerical staff, who have no overtime rates in Xero, are on a flat 8 hours every day.
var OWN_DAY_MINS = 0;

export var lockedDayMins = () => OWN_DAY_MINS || (OVERTIME_OFF ? 480 : 456);

export function isLockedDay(day) {
  return !!day.holiday || day.type === "trade_school" || day.type === "personal_leave" || day.type === "annual_leave";
}

export function satRates(day, index) {
  return index === SATURDAY && !isLockedDay(day);
}

export function dayMinutes(day) {
  if (CASUAL_STAFF && day.holiday) return 0;
  if (isLockedDay(day)) {
    return lockedDayMins();
  }
  const work = day.entries.reduce((sum, e) => sum + entryMinutes(e), 0);
  return Math.max(0, work - breakOf(day) - (hoursOnly() ? legacyAutoBreak(day) : 0));
}

var ORD_MINS = 456;

var OT15_MINS = 120;

var SATURDAY = 5;

// True for a person whose pay in Xero has no overtime rates (ordinary time only). Every hour on their timesheet is then ordinary time, Saturdays included. Set once the person's pay is read, so until then, or if that read fails, the standard split shows.
export var OVERTIME_OFF = false;

// Casual staff are not paid for public holidays, so those days count as zero hours and cannot be filled in.
var CASUAL_STAFF = false;

export function splitMinutes(m, saturday = false) {
  if (OVERTIME_OFF) return { ord: m, ot15: 0, ot2: 0 };
  if (saturday) {
    return { ord: 0, ot15: Math.min(m, OT15_MINS), ot2: Math.max(m - OT15_MINS, 0) };
  }
  return {
    ord: Math.min(m, ORD_MINS),
    ot15: Math.min(Math.max(m - ORD_MINS, 0), OT15_MINS),
    ot2: Math.max(m - (ORD_MINS + OT15_MINS), 0)
  };
}

export function periodMinutes(period) {
  return period.days.reduce((sum, d) => sum + dayMinutes(d), 0);
}

export function periodSplit(period, from = 0, to = period.days.length) {
  return period.days.slice(from, to).reduce(
    (t, d, k) => {
      const s = splitMinutes(dayMinutes(d), satRates(d, from + k));
      return { ord: t.ord + s.ord, ot15: t.ot15 + s.ot15, ot2: t.ot2 + s.ot2 };
    },
    { ord: 0, ot15: 0, ot2: 0 }
  );
}

export function splitLabel(s) {
  const parts = [];
  if (s.ord > 0) parts.push(`${fmtHours(s.ord)} ordinary`);
  if (s.ot15 > 0) parts.push(`${fmtHours(s.ot15)} at 1.5x`);
  if (s.ot2 > 0) parts.push(`${fmtHours(s.ot2)} at 2x`);
  return parts.join(", ");
}

export function payDay(monday) {
  const sunday = addDays(monday, 6);
  return addDays(sunday, 4);
}

// ---- Xero status and leave on a day, shared by desktop and phone ----

// The week as Xero takes it: seven days from Monday, each with ordinary, under 2 hours overtime and over 2 hours overtime, in hours. Leave days are left out because the leave application in Xero already pays them.
function periodXeroDays(period) {
  const out = [];
  for (let i = 0; i < 7; i++) {
    const d = period.days[i];
    if (!d || d.type === "annual_leave" || d.type === "personal_leave") { out.push({ ord: 0, ot15: 0, ot2: 0 }); continue; }
    const s = splitMinutes(dayMinutes(d), satRates(d, i));
    out.push({ ord: Math.round(s.ord / 60 * 100) / 100, ot15: Math.round(s.ot15 / 60 * 100) / 100, ot2: Math.round(s.ot2 / 60 * 100) / 100 });
  }
  return out;
}

// A week reads Processed only once the pay run that paid it has been filed in Reservoir (filedEnd is the end date of the latest filed pay run). Until then it stays Approved, whatever Xero says. If the filed date is not known the old pay day rule is used.
export function effectiveStatus(p, filedEnd) {
  if (p.status === "submitted" && p.approval === "pending") return "submitted";
  const known = typeof filedEnd === "string";
  const filed = known && !!filedEnd && isoKeyOf(addDays(parseKey(p.key), 6)) <= filedEnd;
  if (p.status === "submitted" && (known ? filed : new Date() >= payDay(parseKey(p.key)))) return "processed";
  if (p.status === "submitted" && p.approval === "sent" && (p.xeroStatus === "APPROVED" || p.xeroStatus === "SALARIED" || (known && p.xeroStatus === "PROCESSED"))) return "approved";
  if (p.status === "draft" && periodMinutes(p) === 0) return "notstarted";
  return p.status;
}

// The one place that says which leave covers a day, whatever its type. Both timesheet screens use it. The list comes from the server: every approved leave day of any type, plus requested personal leave days when withPending is set.
export function leaveOnDay(days, iso, withPending) {
  return (days || []).find((x) => x.date === iso && (x.status === "approved" || (withPending && x.type === "personal" && x.status === "pending"))) || null;
}

export function leaveRateName(x) {
  return x.type === "annual" ? "Annual Leave" : x.type === "personal" ? "Personal Leave" : String(x.typeName || "Leave");
}

export function xeroDayHours(sheet, i) {
  return (sheet.lines || []).reduce((t, l) => t + (Number((l.units || [])[i]) || 0), 0);
}

// The chip for a timesheet held in Xero. Xero calls a timesheet Processed as soon as the pay run is posted, but here it reads Approved until the pay run is filed.
export function xeroChipStatus(sheet) {
  const st = String(sheet.status || "").toLowerCase() || "draft";
  return st === "processed" && sheet.filedKnown && !sheet.filed ? "approved" : st;
}

// How many weeks are waiting to be submitted: this week from Friday 4pm, last week until Monday 6pm.
export function timesheetsDue(periods, now) {
  const thisMonday = mondayOf(now);
  let count = 0;
  [0, -7].forEach((offset) => {
    const monday = addDays(thisMonday, offset);
    const start = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 4, 16, 0, 0);
    const deadline = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 7, 18, 0, 0);
    if (now < start || now >= deadline) return;
    const p = periods[keyOf(monday)];
    if (p && p.status !== "draft") return;
    if (offset === 0 || p && periodMinutes(p) > 0) count += 1;
  });
  return count;
}

// STATUSES
// The one list of statuses and the colour each one points to, used by the Little Black Dress dashboards.
// The colours are the named colours in the Little Black Dress style sheet. Add a status here, and nowhere else.
export var STATUS = {
  notstarted: { label: "Not Started", colour: "var(--lbd-muted-gray)" },
  draft: { label: "Draft", colour: "var(--lbd-bluebird)" },
  submitted: { label: "Submitted", colour: "var(--lbd-bumblebee)" },
  approved: { label: "Approved", colour: "var(--lbd-chartreuse)" },
  processed: { label: "Processed", colour: "var(--lbd-muted-gray)" },
  completed: { label: "Completed", colour: "var(--lbd-dfp-orange)" },   // leave history and finished requests
  rejected: { label: "Rejected", colour: "var(--lbd-critical-red)" }
};

export function statusLabel(key) {
  return (STATUS[key] || STATUS.notstarted).label;
}

export function statusColour(key) {
  return (STATUS[key] || STATUS.notstarted).colour;
}

// Hours as Xero holds them. Each Xero timesheet has pay lines (Ordinary, Overtime and so on), each with seven daily figures starting on the Monday of the week.
export function xeroHours(v) {
  return (Math.round((Number(v) || 0) * 100) / 100).toString();
}

// ---- Timesheet history and payslips, shared by desktop and phone ----

// Hands the PDF to the phone's share sheet (Save to Files), or downloads it where sharing files is not offered.
export async function savePayslipPdf(blob, name) {
  try {
    const file = new File([blob], name, { type: "application/pdf" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: name });
      return "shared";
    }
  } catch (e) {
    if (e && e.name === "AbortError") return "cancelled";
  }
  const href = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(href), 60000);
  return "saved";
}

// ---- Timesheet history. Xero timesheets from 1 January 2026, brought into the database by the office. Reads from Xero only. ----
export var timesheetApi = {
  // The person's own timesheets as Xero holds them, read from the database. Always the live answer, in the preview too, with nothing built in.
  me() {
    return profileApi("/api/timesheets/me");
  },
  // The person's own half filled weeks, kept in the database so closing the app loses nothing.
  drafts() {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ weeks: [] });
    return profileApi("/api/timesheets/drafts");
  },
  // Sends the week. Directors and supervisors go straight to Xero, everyone else waits for approval. Resolves { state: "sent" | "pending" } or throws Xero's own words.
  submit(week, days, dayTypes) {
    return profileApi("/api/timesheets/submit", { method: "POST", body: JSON.stringify({ week, days, dayTypes }) });
  },
  // The director's weekly view of everyone's timesheets, and approving one waiting timesheet.
  office() {
    if (PREVIEW_BYPASS_AUTH) {
      const wk = (d) => ({ ord: d < 5 ? 8 : 0, ot15: 0, ot2: 0 });
      const days = [0, 1, 2, 3, 4, 5, 6].map(wk);
      const demo = days.map((d, i) => i === 0 ? { ord: 7.6, ot15: 1.5, ot2: 0, entries: [{ start: 450, end: 1026 }], breakMins: 30 } : i === 1 ? { ord: 7.6, ot15: 0, ot2: 0, entries: [{ start: 420, end: 906 }], breakMins: 30 } : i < 5 ? { ord: 7.6, ot15: 0.4, ot2: 0, entries: [{ start: 420, end: 960 }], breakMins: 30 } : d);
      const cards = [
        { id: "a1", email: "a@x.com", name: "Andrew Wowk", state: "notsubmitted", total: 0, days: [] },
        { id: "a2", email: "m@x.com", name: "Mitch Saba", state: "pending", total: 41.1, days: demo },
        { id: "a3", email: "t@x.com", name: "Tayler Reid", state: "approved", total: 40, days, auto: "Automatic approval" },
        { id: "a4", email: "z@x.com", name: "Zac Rochow-OToole", state: "xerodraft", total: 38, days }
      ];
      return Promise.resolve({ active: [{ week: "2026-10-12", cards }], history: [{ week: "2026-10-05", payDate: "2026-10-15", cards: cards.filter((c) => c.state !== "notsubmitted") }] });
    }
    return profileApi("/api/timesheets/office");
  },
  approve(id) {
    return profileApi(`/api/timesheets/approve/${encodeURIComponent(id)}`, { method: "POST" });
  },
  inbox() {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ notices: [], mine: [] });
    return profileApi("/api/timesheets/inbox");
  },
  noticesSeen() {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ ok: true });
    return profileApi("/api/timesheets/notices/seen", { method: "POST" });
  },
  saveDraft(key, period) {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ ok: true });
    return profileApi(`/api/timesheets/drafts/${encodeURIComponent(key)}`, { method: "PUT", body: JSON.stringify({ period }) }).then((r) => {
      if (!r || r.ok !== true) throw new Error(r && r.error || "Not saved");
      return r;
    });
  }
};

// =====================================================================================================
// LEAVE. Everything behind leave, desktop and phone.
// =====================================================================================================

export var XERO_LEAVE_TYPES = ["annual", "personal", "compassionate"];

export function leaveLoadingText(rate) { return rate > 0 ? `${Math.round(rate * 10) / 10}%` : "Yes"; }

export var ANNUAL_LEAVE_DAYS_PER_YEAR = 20;

export var PERSONAL_LEAVE_DAYS_PER_YEAR = 10;

// =====================================================================================================
// VEHICLES. Everything behind vehicles, desktop and phone: the fleet, who drives what, tools on board and vehicle repair requests.
// =====================================================================================================

// ---- The fleet ----

export var FLEET_GROUPS = ["Vehicles", "Machinery"];

var SERVICE_VEHICLES = {
  serviceProvider: "Blood Toyota",
  servicePhone: "03 5222 3000",
  serviceEmail: "",
  serviceBooking: "https://bloodtoyota.dealer.toyota.com.au/service/booking"
};

var SERVICE_NONE = { serviceProvider: "", servicePhone: "", serviceEmail: "", serviceBooking: "" };

var fleetItem = (id, group, name, o = {}) => ({
  id,
  group,
  name,
  rego: "",
  expiry: "",
  serial: "",
  make: "",
  model: "",
  colour: "",
  year: "",
  body: "",
  vin: "",
  engine: "",
  compliance: "",
  fuel: "",
  driver: "",
  garaged: "",
  finance: "",
  directDebit: "",
  financeExpiry: "",
  financeDocs: "",
  contract: "",
  lastService: "",
  nextService: "",
  serviceHistory: [],
  repairs: [],
  ...group === "Vehicles" ? SERVICE_VEHICLES : SERVICE_NONE,
  ...o
});

var PREVIEW_FLEET = [
  fleetItem("pv1", "Vehicles", "", { lastService: "2026-10-07", serviceHistory: [{ id: "sv2", date: "2026-10-07", url: "https://example.com/service-oct-2026.pdf" }, { id: "sv1", date: "2026-04-02", url: "https://example.com/service-apr-2026.pdf" }], rego: "SAMPLE1", make: "Toyota", model: "Hilux", year: "2020", colour: "White", fuel: "Diesel", body: "Tray", driver: "Mitch Saba" }),
  fleetItem("pv2", "Vehicles", "", { rego: "SAMPLE2", make: "Ford", model: "Ranger", year: "2021", colour: "Silver", fuel: "Diesel", body: "Tray", driver: "Sample Driver" }),
  fleetItem("pv3", "Machinery", "Sample Excavator", { make: "Kubota", model: "U17", year: "2019", colour: "Orange" })
];

var fleetLoad = async () => PREVIEW_BYPASS_AUTH ? PREVIEW_FLEET : (await workerApi("/api/fleet")).map((r) => fleetItem(r.id, r.group, r.name, r));

// A save is only what changed: the vehicle details that changed, the requests and service entries that were added or edited, and the ids that were removed. The Worker applies each on its own to what is stored now, so requests, service history and details never write over one another, and an old copy on one device can never wipe another device's work.
var fleetDelta = (item, prev) => {
  const same = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
  const skip = ["id", "group", "repairs", "serviceHistory"];
  const fields = {};
  Object.keys(item).forEach((k) => {
    if (skip.includes(k)) return;
    if (!prev || !same(item[k], prev[k])) fields[k] = item[k];
  });
  const diff = (next, before) => {
    const pm = new Map((before || []).map((x) => [String(x.id), x]));
    const ids = new Set((next || []).map((x) => String(x.id)));
    const up = (next || []).filter((x) => !pm.has(String(x.id)) || !same(pm.get(String(x.id)), x));
    const gone = (before || []).filter((x) => !ids.has(String(x.id))).map((x) => x.id);
    return [up, gone];
  };
  const [repairsUpsert, repairsRemove] = diff(item.repairs, prev && prev.repairs);
  const [historyUpsert, historyRemove] = diff(item.serviceHistory, prev && prev.serviceHistory);
  return { id: item.id, delta: true, group: item.group, fields, repairsUpsert, repairsRemove, historyUpsert, historyRemove };
};

var fleetSave = (item, prev) => {
  if (PREVIEW_BYPASS_AUTH) return Promise.resolve();
  return workerApi(`/api/fleet/${encodeURIComponent(item.id)}`, { method: "PUT", body: JSON.stringify(fleetDelta(item, prev)) });
};

export function fleetLabel(f) {
  return f.rego || [f.make, f.model].filter(Boolean).join(" ") || f.id;
}

// A vehicle's Assigned Driver should always be a full staff name. Older records may hold just a first name, so a name that matches no one exactly but is the first name of exactly one staff member is read as that person's full name.
export function fullDriverName(name, staff) {
  const n = String(name || "").trim();
  if (!n || !staff || !staff.length) return n;
  if (staff.some((p) => p.name === n)) return n;
  const same = staff.filter((p) => String(p.name || "").split(" ")[0].toLowerCase() === n.toLowerCase());
  return same.length === 1 ? same[0].name : n;
}

// Is this person the driver a vehicle is assigned to? Compared by full name, then by the name they go by, then by first name when one side has only a first name.
export function sameDriver(driver, me, staff) {
  const clean = (x) => String(x || "").replace(/\s+[-\u2013]\s+DFP$/i, "").trim().toLowerCase();
  const d = clean(fullDriverName(driver, staff)), m = clean(me);
  if (!d || !m) return false;
  if (d === m || normName(preferredFull(d)) === normName(preferredFull(m))) return true;
  const dp = d.split(/\s+/), mp = m.split(/\s+/);
  return (dp.length === 1 || mp.length === 1) && normName(preferredFull(dp[0])) === normName(preferredFull(mp[0]));
}

// ---- Tools on board ----

export var toolOrder = (a, b) => String(a.item || "").localeCompare(String(b.item || ""), "en", { sensitivity: "base", numeric: true });

export var sortTeamTools = (d) => {
  if (!d || !Array.isArray(d.items)) return d;
  const order = [];
  d.items.forEach((t) => { if (!order.includes(t.group)) order.push(t.group); });
  return { ...d, items: [...d.items].sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group) || toolOrder(a, b)) };
};

export var DRIVER_TOOLS = [["Power Tools", [["Drill/driver", "Battery platform compatible with employee kit"], ["Impact driver", ""], ["Nail gun", ""], ["Circular saw", ""], ["125 mm angle grinder", ""], ["SDS rotary hammer drill", ""], ["Reciprocating saw", ""], ["Torch", "Rechargeable"], ["Batteries and charger", "Suitable quantity for a full workday"], ["Multi-tool", "Optional"]]], ["Hand Tools", [["PVC/plastic pipe saw", ""], ["8 m tape measure", ""], ["1 m folding ruler", ""], ["Utility knife", ""], ["Plasterboard cutter", ""], ["Adjustable spanners", "Assorted sizes"], ["Multigrips", ""], ["Footprint grips", ""], ["Screwdriver set", "Phillips and flat-head"], ["Allen key set", ""], ["Hammer", ""], ["Spirit levels", "300 mm and 600 mm"], ["Flaring block", ""], ["Deburring tool", ""], ["Hacksaw", ""], ["Copper tube cutters", ""], ["Markers and pencils", ""], ["Tube benders", "16 mm and 20 mm"], ["Tin snips", "Right-cut and left-cut"], ["Combination square", ""], ["Cold chisel", ""], ["Wood chisel", ""], ["Caulking/silicone gun", ""], ["Mixer tap socket set", ""], ["Long-nose pliers", ""], ["File", ""], ["Tool bag", ""], ["Headlamp", "Rechargeable"]]]];

export var PREVIEW_TEAM_TOOLS = DRIVER_TOOLS.flatMap(([g, rows], gi) => rows.map(([item, spec], i) => ({ id: gi * 100 + i + 1, group: g, item, spec })));

export async function teamToolsList() {
  if (PREVIEW_BYPASS_AUTH) return sortTeamTools({ items: PREVIEW_TEAM_TOOLS.map((t) => ({ ...t })) });
  try {
    const token = await getApiToken();
    const res = await fetch(`${FLEET_API_URL}/api/team-tools`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error("Could not read the team tools.");
    return sortTeamTools(await res.json());
  } catch (e) {
    return sortTeamTools({ items: PREVIEW_TEAM_TOOLS.map((t) => ({ ...t })) });
  }
}

// The two tool lists the Boardroom editors change: the groups the assigned driver tools sit under, and the calls that add, reword and delete a tool in either list.
export var TEAM_TOOLS_GROUPS = ["Power Tools", "Hand Tools"];

export async function teamToolsAdmin(body) {
  if (PREVIEW_BYPASS_AUTH) {
    if (body.action === "add") PREVIEW_TEAM_TOOLS.push({ id: Date.now(), group: body.group, item: body.item, spec: body.spec || "" });
    else if (body.action === "edit") PREVIEW_TEAM_TOOLS.forEach((t) => { if (t.id === body.id) { t.item = body.item; t.spec = body.spec || ""; } });
    else if (body.action === "delete") { const i = PREVIEW_TEAM_TOOLS.findIndex((t) => t.id === body.id); if (i >= 0) PREVIEW_TEAM_TOOLS.splice(i, 1); }
    return sortTeamTools({ items: PREVIEW_TEAM_TOOLS.map((t) => ({ ...t })) });
  }
  const token = await getApiToken();
  const res = await fetch(`${FLEET_API_URL}/api/team-tools`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
  if (!res.ok) { let why = ""; try { why = (await res.json()).error; } catch (e) { why = ""; } throw new Error(why || "That did not save. Try again."); }
  return sortTeamTools(await res.json());
}

// Vehicle Tools check: the tools and supplies a company vehicle should carry, ticked off when it is taken in.
export var PREVIEW_TOOLS = [["Company Tool", "Extension ladder", ""], ["Company Tool", "A-frame ladders", "Small and medium"], ["Company Tool", "Extractor fans", "2 units"], ["Company Tool", "Hole-saw kit", ""]].map((x, i) => ({ id: i + 1, group: x[0], item: x[1], spec: x[2] }));

export var sortTools = (d) => d && Array.isArray(d.items) ? { ...d, items: [...d.items].sort(toolOrder) } : d;

export async function toolsAdminList() {
  if (PREVIEW_BYPASS_AUTH) return sortTools({ items: PREVIEW_TOOLS.map((t) => ({ ...t })) });
  const token = await getApiToken();
  const res = await fetch(`${FLEET_API_URL}/api/tools/items`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error("Could not read the tools.");
  return sortTools(await res.json());
}

export async function toolsAdmin(body) {
  if (PREVIEW_BYPASS_AUTH) {
    if (body.action === "add") PREVIEW_TOOLS.push({ id: Date.now(), group: "Company Tool", item: body.item, spec: body.spec || "" });
    else if (body.action === "edit") PREVIEW_TOOLS.forEach((t) => { if (t.id === body.id) { t.item = body.item; t.spec = body.spec || ""; } });
    else if (body.action === "delete") { const k = PREVIEW_TOOLS.findIndex((t) => t.id === body.id); if (k >= 0) PREVIEW_TOOLS.splice(k, 1); }
    return sortTools({ items: PREVIEW_TOOLS.map((t) => ({ ...t })) });
  }
  const token = await getApiToken();
  const res = await fetch(`${FLEET_API_URL}/api/tools/items`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
  if (!res.ok) { let why = ""; try { why = (await res.json()).error; } catch (e) { why = ""; } throw new Error(why || "That did not save. Try again."); }
  return sortTools(await res.json());
}

var previewToolLast = {};

export async function toolsGet(vehicleId) {
  if (PREVIEW_BYPASS_AUTH) return sortTools({ items: PREVIEW_TOOLS, last: previewToolLast[vehicleId] || null });
  const token = await getApiToken();
  const res = await fetch(`${FLEET_API_URL}/api/fleet/${encodeURIComponent(vehicleId)}/tools`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error("Could not read the vehicle tools.");
  return sortTools(await res.json());
}

export async function toolsSave(vehicleId, present, notes) {
  if (PREVIEW_BYPASS_AUTH) {
    const missing = PREVIEW_TOOLS.filter((t) => !present.includes(t.id));
    previewToolLast[vehicleId] = { at: todayISO(), by: "Tayler", missing: missing.map((t) => t.item), missingCount: missing.length, notes };
    return { last: previewToolLast[vehicleId] };
  }
  const token = await getApiToken();
  const res = await fetch(`${FLEET_API_URL}/api/fleet/${encodeURIComponent(vehicleId)}/tools`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ present, notes }) });
  if (!res.ok) throw new Error("The check did not save. Try again.");
  return res.json();
}

// ---- Vehicle requests ----

export var REPORT_SUBJECTS = ["General Maintenance", "Service", "Toolbox Repair", "Tray Hinges", "Tyre Puncture", "Vehicle Damage", "Windscreen Wipers", "Other"];

var previewRepairs = {};

export async function repairsList(vehicleId) {
  if (PREVIEW_BYPASS_AUTH) return (previewRepairs[vehicleId] || []).slice();
  const token = await getApiToken();
  const res = await fetch(`${FLEET_API_URL}/api/fleet/${encodeURIComponent(vehicleId)}/repairs`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error("Could not read the repairs.");
  return (await res.json()).items || [];
}

export async function repairAdd(vehicleId, body) {
  if (PREVIEW_BYPASS_AUTH) {
    const rec = { id: `r${Date.now()}`, date: body.date, contactId: body.contactId, contactName: body.contactName, notes: body.notes, docs: body.docs };
    previewRepairs[vehicleId] = [rec, ...(previewRepairs[vehicleId] || [])];
    return rec;
  }
  const token = await getApiToken();
  const res = await fetch(`${FLEET_API_URL}/api/fleet/${encodeURIComponent(vehicleId)}/repairs`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error("The repair did not save. Try again.");
  return (await res.json()).item;
}

function repairPhotoNorm(p) {
  return { name: p.name || p.file && p.file.name || "Photo", thumb: p.thumb, view: p.view };
}

// A second copy of a request, for splitting one request that covers several jobs. It starts again as Pending with no notes.
export function repairDuplicate(x) {
  const isReq = x.kind === "request";
  return { ...x, id: `${isReq ? "q" : "r"}${Date.now()}`, kind: isReq ? "request" : "", status: "pending", notes: [], officeAlert: false, driverAlert: false, doneDate: "", confirmed: void 0, confirmedDate: void 0 };
}

// ---- Vehicle requests: three states. Pending (waiting for the office), Approved (with one of two kinds) and Completed. Declined goes straight to History. Only the office moves the state. The driver can add notes and confirm a reimbursement. Older records saved as "actioned" or "done" are read as Approved and Completed. ----
export var REPAIR_KINDS = {
  simple: "Approved",
  receipt: "Approved, requires a receipt for reimbursement",
  organise: "Approved, I'll organise it"
};

export function repairNorm(r) {
  const notes = Array.isArray(r.notes) ? r.notes : r.note ? [{ id: `${r.id}-n0`, role: "office", by: "Office", text: r.note, date: r.doneDate || r.date }] : [];
  const status = r.status === "actioned" ? "approved" : r.status === "done" ? "completed" : r.status;
  return { ...r, status, kind: r.kind || "organise", notes, confirmed: r.confirmed === void 0 ? true : !!r.confirmed, officeAlert: !!r.officeAlert, driverAlert: !!r.driverAlert };
}

export function repairStage(r0) {
  const r = repairNorm(r0);
  if (r.status === "pending") return "pending";
  if (r.status === "declined") return "history";
  if (r.status === "approved") return "approved";
  if (r.status === "completed") return r.kind === "receipt" && !r.confirmed ? "approved" : "history";
  return "history";
}

export function repairStatusText(r0) {
  const r = repairNorm(r0);
  if (r.status === "pending") return "Pending";
  if (r.status === "declined") return "Declined";
  if (r.status === "approved") return REPAIR_KINDS[r.kind];
  if (r.kind === "receipt" && !r.confirmed) return "Completed, waiting for the driver to confirm the reimbursement";
  return "Completed";
}

// The clock time inside a stamp like 2026-12-19T11:31:05+11:00, shown the way times are shown elsewhere (11:31 AM). A date without a time gives nothing.
export function stampClock(stamp) {
  const m = /T(\d{2}):(\d{2})/.exec(String(stamp || ""));
  return m ? fmtTime(Number(m[1]) * 60 + Number(m[2])) : "";
}

function repairAddNote(r, role, by, text) {
  return { ...r, notes: [...r.notes, { id: `n${Date.now()}`, role, by, text, date: nowStamp() }], ...role === "office" ? { driverAlert: true } : { officeAlert: true } };
}

export function repairIsDriver(f, r, staff) {
  // Only the assigned driver is told about a repair. Whoever reported it is not. A vehicle with no driver tells nobody here, its pending reports go to Team Requests for the office.
  const driver = fullDriverName(f.driver, staff);
  return !!driver && !!SEED_USER_NAME && driver === SEED_USER_NAME;
}

export function vehicleReportsPending(fleet) {
  const out = [];
  (fleet || []).forEach((f) => (f.repairs || []).forEach((r0) => {
    const r = repairNorm(r0);
    if (r.status === "pending") out.push({ f, r });
  }));
  return out;
}

export function vehicleOfficeUpdates(fleet) {
  const out = [];
  (fleet || []).forEach((f) => (f.repairs || []).forEach((r0) => {
    const r = repairNorm(r0);
    if (r.status !== "pending" && r.status !== "declined" && r.officeAlert) out.push({ f, r });
  }));
  return out;
}

export function repairActions(r, patch, drop, f, staff, canEdit, dup) {
  const firstNames = Array.from(new Set((staff || []).map((p) => String(p.name || "").split(" ")[0]).filter(Boolean)));
  const subjects = Array.from(new Set([...REPORT_SUBJECTS, ...REQUEST_SUBJECTS, "New Toolbox"]));
  return {
    staffNames: firstNames,
    subjects,
    onEdit: (fields) => patch(r.id, (x) => ({ ...x, ...fields })),
    onSetPhotos: (list) => patch(r.id, (x) => ({ ...x, photos: list.map(repairPhotoNorm) })),
    onDone: (on) => patch(r.id, (x) => on ? { ...x, status: "completed", kind: x.kind && x.kind !== "organise" ? x.kind : "simple", doneDate: nowStamp(), driverAlert: true } : { ...x, status: "approved", doneDate: "", driverAlert: true }),
    onDuplicate: dup ? () => dup(r.id) : null,
    onApprove: (kind, note) => patch(r.id, (x) => {
      const y = { ...x, status: "approved", driverAlert: true, ...kind ? { kind, confirmed: kind !== "receipt" } : {} };
      return note ? repairAddNote(y, "office", "Office", note) : y;
    }),
    onDecline: (note) => patch(r.id, (x) => repairAddNote({ ...x, status: "declined", doneDate: nowStamp() }, "office", "Office", note)),
    onComplete: (note) => patch(r.id, (x) => {
      const y = { ...x, status: "completed", doneDate: nowStamp(), driverAlert: true };
      return note ? repairAddNote(y, "office", "Office", note) : y;
    }),
    onNote: (role, text, photos) => patch(r.id, (x) => {
      const y = repairAddNote(x, role, role === "office" ? "Office" : SIGNED_IN_AS, text);
      return photos && photos.length ? { ...y, photos: [...(y.photos || []), ...photos.map(repairPhotoNorm)] } : y;
    }),
    onConfirm: () => patch(r.id, (x) => ({ ...x, confirmed: true, confirmedDate: nowStamp(), officeAlert: false })),
    onSeen: (who) => patch(r.id, (x) => ({ ...x, ...who === "driver" ? { driverAlert: false } : { officeAlert: false } })),
    onRemove: () => drop(r.id)
  };
}

// =====================================================================================================
// REQUESTS. Everything behind requests, desktop and phone: the request subjects and the go live lock.
// =====================================================================================================

export var REQUEST_SUBJECTS = ["Fuel Card", "Replacement Tools", "Test and Tag", "Other"];

// General requests use the same three states as vehicle requests. The stored record keeps kind "request" and is read through reqNorm. Older records saved as submitted, escalated or actioned are read as Pending and Completed.
export function reqNorm(r) {
  const status = r.status === "submitted" || r.status === "escalated" ? "pending" : r.status === "actioned" ? "completed" : r.status;
  const text = [r.amount ? `Amount: $${r.amount}` : "", r.item ? `Item: ${r.item}` : "", r.choice ? `${r.type === "Fuel Card" ? "Reason" : "Type"}: ${r.choice}` : "", r.tools && r.tools.length ? `Tools: ${r.tools.join(", ")}` : "", r.text || ""].filter(Boolean).join("\n");
  return { ...repairNorm({ ...r, status, confirmed: true }), kind: "simple", subject: r.type, text };
}

export function reqApply(x, y) {
  const before = reqNorm(x);
  const o = { ...x, status: y.status, notes: y.notes, officeAlert: y.officeAlert, driverAlert: y.driverAlert, doneDate: y.doneDate || "", by: y.by, photos: y.photos || x.photos || [] };
  if (y.subject !== before.subject) o.type = y.subject;
  if (y.text !== before.text) {
    o.text = y.text;
    o.amount = "";
    o.item = "";
    o.choice = "";
    o.tools = [];
  }
  return o;
}

// =====================================================================================================
// RECEIPTS. Everything behind receipts, desktop and phone: uploading, sending to Xero, the saved record and the receipt files.
// =====================================================================================================

export async function receiptUpload(file, meta) {
  if (PREVIEW_BYPASS_AUTH) return { itemId: `pv-${Date.now()}`, name: file.name };
  const token = await getApiToken();
  const q = new URLSearchParams({ name: file.name, kind: meta.kind, amount: meta.amount || "", note: meta.note || "" });
  const res = await fetch(`${FLEET_API_URL}/api/receipts?${q}`, { method: "POST", headers: { "Content-Type": file.type || "application/pdf", Authorization: `Bearer ${token}` }, body: file });
  if (!res.ok) throw new Error(res.status === 413 ? "That file is too large. The limit is 25 MB." : "The receipt did not upload. Try again.");
  return res.json();
}

async function receiptSendXero(itemId) {
  if (PREVIEW_BYPASS_AUTH) return {};
  const token = await getApiToken();
  const stored = await fetch(`${FLEET_API_URL}/api/docs/${encodeURIComponent(itemId)}`, { headers: { Authorization: `Bearer ${token}` } });
  if (!stored.ok) throw new Error("The stored receipt could not be read.");
  const pdf = await xeroPdf(await stored.blob());
  const res = await fetch(`${FLEET_API_URL}/api/receipts/${encodeURIComponent(itemId)}/xero`, { method: "POST", headers: { "Content-Type": "application/pdf", Authorization: `Bearer ${token}` }, body: pdf });
  if (!res.ok) {
    let d = "";
    try {
      d = (await res.json()).detail || "";
    } catch (e) {
    }
    throw new Error(`Could not send that receipt to Xero (${d || "route " + res.status}).`);
  }
  return res.json().catch(() => ({}));
}

// The receipt history is kept on the server so it is still there after the app is closed, and so the office sees reimbursements sent from other phones.
async function receiptRecordSave(r) {
  if (PREVIEW_BYPASS_AUTH) return;
  await profileApi("/api/receipt-records", { method: "POST", body: JSON.stringify({ ...r.forEmail ? { forEmail: r.forEmail } : {}, ...r.xeroSent ? { xeroSent: true } : {}, id: r.id, receiptType: r.receiptType, amount: r.amount, text: r.text, itemId: r.itemId, fileName: r.fileName, status: r.status, date: r.date, view: r.photos[0] ? r.photos[0].view : "" }) });
}

var RECEIPT_STATUS_TEXT = { sent: "Sent to Xero", submitted: "Sent to the Office", checking: "Sent to the Office", paid: "Processed", declined: "Declined" };

// Top line of a Receipt History row: what it was, where it got to, and the day it was sent.
function receiptHistoryTitle(r) {
  return [r.receiptType === "reimbursement" ? "Reimbursement" : "Company Receipt", RECEIPT_STATUS_TEXT[r.status], fmtDMY(parseISO(r.date))].filter(Boolean).join(" - ");
}

// One card row per receipt: the saved file name with the time shown as a time, and an eye to view it.
export function receiptShownName(r) {
  if (!r.fileName) return receiptHistoryTitle(r);
  return String(r.fileName).split("|")[0].replace(/\.pdf$/i, "").replace(/(\d{2})(\d{2})$/, "$1:$2");
}

// A receipt can hold several files, each kept separate: the ids join with a comma and the names with a bar.
export function rcItems(r) {
  const ids = String(r.itemId || "").split(",").filter(Boolean);
  const names = String(r.fileName || "").split("|").filter(Boolean);
  const n = Math.max(ids.length, names.length, 1);
  return Array.from({ length: n }, (_, i) => ({ itemId: ids[i] || "", name: names[i] || names[0] || "Receipt" }));
}

export function receiptSendXeroAll(itemId) {
  return String(itemId || "").split(",").filter(Boolean).reduce((pr, id) => pr.then(() => receiptSendXero(id)), Promise.resolve());
}

// One eye for each file on a receipt, numbered when there is more than one.
export function rcEyes(r, mk) {
  const items = rcItems(r);
  return items.map((it, i) => mk(i, items.length > 1 ? `View file ${i + 1} of ${items.length}` : `View ${receiptShownName(r)}`));
}

export function openReceipt(r, idx = 0) {
  if (idx > 0) {
    const sh = r.photos && r.photos[idx] && r.photos[idx].view;
    if (sh && DOC_VIEW.open) { DOC_VIEW.open({ title: rcItems(r)[idx].name, url: sh }); return Promise.resolve(); }
    const it = rcItems(r)[idx];
    return docOpen({ itemId: it.itemId, name: it.name }, false);
  }
  if (r.preview && DOC_VIEW.open) {
    DOC_VIEW.open({ title: r.fileName || "Receipt", url: r.preview });
    return Promise.resolve();
  }
  const shot = r.photos && r.photos[0] && r.photos[0].view;
  if (shot && DOC_VIEW.open) {
    DOC_VIEW.open({ title: r.fileName || "Receipt", url: shot });
    return Promise.resolve();
  }
  const first = rcItems(r)[0];
  return docOpen({ itemId: first.itemId, name: first.name }, false);
}

export function useReceiptFiles() {
  const [files, setFiles] = useState([]);
  const isPdf = (f) => f.type === "application/pdf" || /\.pdf$/i.test(f.name);
  // Every photo taken or chosen is added to the list. A PDF stands on its own, so choosing one replaces the list and photos chosen after it replace the PDF.
  const take = (list) => {
    const added = Array.from(list || []);
    if (!added.length) return;
    const pdf = added.find(isPdf);
    setFiles((cur) => {
      if (pdf) {
        cur.forEach((x) => x.url && URL.revokeObjectURL(x.url));
        return [{ file: pdf, url: "" }];
      }
      const keep = cur.filter((x) => !isPdf(x.file));
      cur.filter((x) => isPdf(x.file)).forEach((x) => x.url && URL.revokeObjectURL(x.url));
      return [...keep, ...added.map((f) => ({ file: f, url: (f.type || "").startsWith("image/") ? URL.createObjectURL(f) : "" }))];
    });
  };
  const dropOne = (i) => setFiles((cur) => {
    if (cur[i] && cur[i].url) URL.revokeObjectURL(cur[i].url);
    return cur.filter((_, j) => j !== i);
  });
  const clear = () => {
    files.forEach((x) => x.url && URL.revokeObjectURL(x.url));
    setFiles([]);
  };
  return { files, take, dropOne, clear };
}

// Saves each chosen file in SharePoint exactly as it was sent, sends a company receipt to Xero as a bill, and keeps the record. The PDF for Xero is made at the moment it is sent.
export async function buildReceiptRecord(files, kind, opts = {}) {
  const person = opts.person || null;
  const byFirst = person ? String(person.name || "").trim().split(/\s+/)[0] : SIGNED_IN_AS;
  const stamp = () => {
    const d = new Date();
    return `${todayISO().replace(/-/g, "")} ${String(d.getHours()).padStart(2, "0")}${String(d.getMinutes()).padStart(2, "0")}`;
  };
  const picked = files.map((x) => x.file);
  const photoFiles = picked.filter((f) => (f.type || "").startsWith("image/"));
  const shots = [];
  for (const f of photoFiles) {
    const sh = await compressImage(f);
    if (sh && sh.view) shots.push({ name: f.name, view: sh.view });
  }
  const word = kind === "company" ? "Receipt" : "Reimbursement";
  const ups = [];
  const names = [];
  for (let i = 0; i < picked.length; i++) {
    const ext = (picked[i].name.match(/\.[A-Za-z0-9]{2,5}$/) || [""])[0].toLowerCase() || (picked[i].type === "application/pdf" ? ".pdf" : picked[i].type === "image/png" ? ".png" : ".jpg");
    const named = renameFile(picked[i], `${stamp().split(" ")[0]} ${word} ${byFirst} ${stamp().split(" ")[1]}${i ? ` ${i + 1}` : ""}${ext}`);
    const one = await receiptUpload(named, { kind, amount: "", note: "" });
    ups.push(one);
    names.push(named.name);
    if (kind === "company" || (opts.paid && opts.xero !== false)) await receiptSendXero(one.itemId);
  }
  const up = { itemId: ups.map((x) => x.itemId).join(",") };
  const named = { name: names.join("|") };
  const record = {
    id: opts.id || `rc${Date.now()}`,
    kind: "receipt",
    receiptType: kind,
    amount: opts.amount || "",
    text: opts.text || "",
    itemId: up.itemId,
    fileName: named.name,
    photos: shots,
    preview: PREVIEW_BYPASS_AUTH && picked[0] ? URL.createObjectURL(picked[0]) : "",
    status: kind === "company" ? "sent" : opts.paid ? (opts.xero !== false ? "checking" : "paid") : "submitted",
    ...kind === "company" || (opts.paid && opts.xero !== false) ? { xeroSent: true } : {},
    by: byFirst,
    date: nowStamp(),
    ...opts.paid ? { doneDate: nowStamp() } : {},
    ...person ? { forEmail: person.email } : {}
  };
  // The receipt is already uploaded and sent by now. If keeping the history fails it still shows on this phone until the app is closed.
  const kept = await receiptRecordSave(record).then(() => true, () => false);
  return { ...record, server: kept };
}

// =====================================================================================================
// PPE BAG. Everything behind the PPE bag, desktop and phone: the item list, the stand in for the Worker, orders and their stage text.
// =====================================================================================================

export var ppeSim = { ack: true, have: { respirator: true }, expiry: "", orders: [], seq: 1 };

// ---- PPE: the bag acknowledgement, replenishment orders and the four stage trail ----
// Server backed (see the Worker). In the preview an in memory copy stands in so every state can be seen.
export var PPE_ITEMS_UI = [
  { id: "earmuffs", label: "Ear Muffs", kind: "stock" },
  { id: "earplugs", label: "Ear Plugs", kind: "stock" },
  { id: "masks", label: "Face Masks", kind: "stock" },
  { id: "firstaid", label: "First Aid Kit", kind: "stock", expiry: true },
  { id: "cutgloves", label: "Gloves: Cut Resistant", kind: "stock", sizes: ["S", "M", "L", "XL"] },
  { id: "silicone", label: "Gloves: Silicone", kind: "stock", sizes: ["S", "M", "L", "XL"] },
  { id: "hardhat", label: "Hard Hat", kind: "stock" },
  { id: "respirator", label: "Respirator: P2", kind: "stock" },
  { id: "glassesclear", label: "Safety Glasses: Clear", kind: "stock" },
  { id: "glassesuv", label: "Safety Glasses: UV", kind: "stock" },
  { id: "steelcap", label: "Steel Cap Boots", kind: "stock", sizes: ["AU 9", "AU 10", "AU 11", "AU 12", "AU 13"] },
  { id: "sunscreen", label: "Sunscreen", kind: "stock" }
];

(function () { const t = new Date(); t.setFullYear(t.getFullYear() + 1); ppeSim.expiry = t.toISOString().slice(0, 10); PPE_ITEMS_UI.filter((x) => x.kind === "stock").forEach((x) => { ppeSim.have[x.id] = true; }); const r = PPE_ITEMS_UI.find((x) => x.id === "respirator"); if (r) ppeSim.orders.push({ id: "pv1", kind: "ppe", type: "PPE order", by: SIGNED_IN_AS, byName: SIGNED_IN_AS, items: [{ id: r.id, label: r.label, kind: r.kind }], source: "order", status: "provided", date: todayISO(), text: r.label, server: true }); })();

function ppeSimMe() {
  const s = ppeSim;
  const open = (id) => s.orders.some((o) => ["requested", "approved", "provided"].includes(o.status) && o.items.some((x) => x.id === id));
  const missing = PPE_ITEMS_UI.filter((x) => !s.have[x.id]);
  return { status: !s.ack ? "none" : missing.length ? "partial" : "full", acknowledged: s.ack, have: { ...s.have }, firstAidExpiry: s.expiry, outstanding: PPE_ITEMS_UI.filter((x) => open(x.id)).map((x) => x.id), orders: s.orders.slice() };
}

function ppeSimMake(items, source) {
  const made = [];
  items.map((x) => [x]).forEach((group) => {
    if (!group.length) return;
    const o = { id: `pv${++ppeSim.seq}`, kind: "ppe", type: "PPE order", by: SIGNED_IN_AS, byName: SIGNED_IN_AS, items: group, source, status: "requested", date: todayISO(), text: group.map((x) => x.label + (x.size ? " " + x.size : "")).join(", "), server: true };
    ppeSim.orders.unshift(o);
    made.push(o);
  });
  return made;
}

export function ppeSimCall(path, init) {
  const s = ppeSim;
  let body = {};
  try { body = init && typeof init.body === "string" ? JSON.parse(init.body) : {}; } catch (e) { body = {}; }
  if (path === "/api/ppe/me") return ppeSimMe();
  if (path === "/api/ppe/ack") {
    const t = new Set(body.ticked || []);
    s.have = {};
    PPE_ITEMS_UI.filter((x) => x.kind === "stock" && t.has(x.id)).forEach((x) => { s.have[x.id] = true; });
    s.expiry = body.firstAidExpiry || "";
    s.ack = true;
    const open = (id) => s.orders.some((o) => ["requested", "approved", "provided"].includes(o.status) && o.items.some((x) => x.id === id));
    const list = PPE_ITEMS_UI.filter((x) => x.kind === "stock" && !s.have[x.id] && !open(x.id)).map((x) => ({ id: x.id, label: x.label, kind: "stock", ...x.sizes ? { size: (body.sizes || {})[x.id] || "" } : {} }));
    const made = list.length ? ppeSimMake(list, "bag check") : [];
    return { saved: true, ordersMade: made.length, ...ppeSimMe() };
  }
  if (path === "/api/ppe/orders") {
    const list = (body.items || []).map((x) => { const it = PPE_ITEMS_UI.find((q) => q.id === x.id); return { id: it.id, label: it.label, kind: it.kind, ...it.sizes ? { size: x.size || "" } : {} }; });
    const made = ppeSimMake(list, "order");
    return { ...ppeSimMe(), made };
  }
  if (init && init.method === "DELETE") {
    const id = decodeURIComponent(path.split("/").pop());
    const o = s.orders.find((x) => x.id === id);
    if (o) { o.status = "deleted"; o.deletedDate = todayISO(); o.deleteReason = body.reason || ""; }
    return ppeSimMe();
  }
  const m = /orders\/([^/]+)\/status/.exec(path);
  if (m) {
    const o0 = s.orders.find((x) => x.id === m[1]);
    const o = { ...o0 };
    s.orders = s.orders.map((x) => x.id === o0.id ? o : x);
    if (body.status === "received") { o.status = "received"; o.receivedDate = todayISO(); o.items.forEach((x) => { if (x.kind === "stock") s.have[x.id] = true; }); }
    else o.status = body.status;
    return { order: o, ...ppeSimMe() };
  }
  return {};
}

export function ppeCall(path, init) {
  if (PREVIEW_BYPASS_AUTH) return Promise.resolve(ppeSimCall(path, init));
  return profileApi(path, init);
}

export function ppeStageText(o) {
  if (o.status === "requested") return "Requested. Waiting for the office.";
  if (o.status === "approved") return "Approved. The office is getting it ready.";
  if (o.status === "provided") return "Provided. It is waiting in your locker.";
  if (o.status === "received") return "Received.";
  if (o.status === "deleted") return `Deleted${o.deleteReason ? `. ${o.deleteReason}` : ""}.`;
  return "Declined.";
}

export var PPE_SIZE_NAMES = { S: "Small", M: "Medium", L: "Large", XL: "Extra Large" };

// =====================================================================================================
// INCENTIVES. Everything behind a person's incentives, desktop and phone: the card artwork, the dates and the read of one incentive. The send screen (Business) and My Incentives (phone) both use it.
// =====================================================================================================

// The card artwork. Each design has an id, a name and its picture.
export var INC_CARDS = [
  { id: "feast", name: "Feast", src: "data:image/jpeg;base64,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" },
  { id: "geelong", name: "Geelong", src: "data:image/jpeg;base64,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" },
  { id: "legend", name: "Legend", src: "data:image/jpeg;base64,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" },
  { id: "icons", name: "DFP", src: "data:image/jpeg;base64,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" },
  { id: "feckyeah", name: "FeckYeah", src: "data:image/jpeg;base64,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" }
];

export var incCard = (id) => INC_CARDS.find((c) => c.id === id) || INC_CARDS[0];

// The first name of whoever an incentive is to or from.
export const incentiveFirst = (name) => String(name || "").split(" ")[0];

// An incentive is finished when it is redeemed or expired. Until then it is current.
export const incentiveDone = (it) => it.status === "redeemed" || it.status === "expired";

// The day an incentive was awarded (plus days later when given), as dd.mm.yyyy in Melbourne time.
export function incentiveDate(it, plusDays) {
  const d = new Date(String(it.at || "").replace(" ", "T") + "Z");
  if (isNaN(d)) return "";
  return new Date(d.getTime() + (plusDays || 0) * 86400000).toLocaleDateString("en-AU", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Australia/Melbourne" }).replace(/\//g, ".");
}

// An incentive stays good for this many days after it is awarded.
export const INCENTIVE_DAYS = 30;

// What the preview shows instead of the Worker.
const INCENTIVE_PREVIEW = [{ id: "d1", name: "Tayler Reid", kind: "Lunch", amount: 25, note: "Great job this week, thanks very much.", from: "Tayler Reid", design: "feast", status: "issued", at: "2026-11-21 02:00:00" }, { id: "d2", name: "Tayler Reid", kind: "Voucher", amount: 20, note: "Thanks for jumping in on Friday.", from: "Andrew Wowk", design: "geelong", status: "redeemed", at: "2026-10-30 02:00:00" }];

// The incentives the signed in person has been given, or null when they can not be read.
export async function loadMyIncentives() {
  if (PREVIEW_BYPASS_AUTH) return INCENTIVE_PREVIEW;
  const r = await profileApi("/api/incentives/mine");
  return r && r.ok ? r.items || [] : [];
}

// Sends the receipt for an incentive to the office, as a reimbursement linked to it. Throws when it did not go through.
export async function sendIncentiveReceipt(it, file) {
  const rec = await buildReceiptRecord([{ file }], "reimbursement", { id: "inc-" + it.id, amount: Number(it.amount) > 0 ? String(Number(it.amount)) : "", text: `Incentive: ${String(it.kind || "")} on DFP from ${incentiveFirst(it.from)}` });
  if (!rec.server) throw new Error("no");
  if (PREVIEW_BYPASS_AUTH) return;
  const r = await profileApi("/api/incentives/receipt", { method: "POST", body: JSON.stringify({ id: it.id, linked: true }) });
  if (!r || !r.ok) throw new Error("no");
}

// =====================================================================================================
// SIGN OUT. Ending the session on this device, and the one confirm that every top bar asks before it does.
// =====================================================================================================

// What this device remembers about the session: the session itself, the sleep flag and the time of the last tap.
var SLEEP_KEY = "reservoir-asleep";

var IDLE_KEY = "reservoir-last-active";

function sessionWrite(s) {
  try { if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s)); else localStorage.removeItem(SESSION_KEY); } catch (e) { /* storage may be blocked */ }
}

function sleepWrite(on) {
  try { if (on) localStorage.setItem(SLEEP_KEY, "1"); else localStorage.removeItem(SLEEP_KEY); } catch (e) { /* storage may be blocked */ }
}

function idleWrite(t) {
  try {
    if (t) localStorage.setItem(IDLE_KEY, String(t));
    else localStorage.removeItem(IDLE_KEY);
  } catch (e) {
  }
}

// Weir Mail has its own start page (mail) that is saved to the dock or home screen as its own app. The page names its screen in window.RSV_START. The name is kept through the Microsoft sign in, which comes back to the main address, and is used once.
export function rsvStart() {
  try {
    if (typeof window === "undefined") return "";
    const w = typeof window !== "undefined" && window.RSV_START ? String(window.RSV_START) : "";
    if (w === "mail") { try { sessionStorage.setItem("reservoirApp", w); } catch (e) { } return w; }
    const k = sessionStorage.getItem("reservoirApp") || "";
    return k === "mail" ? k : "";
  } catch (e) { return ""; }
}

// Ends this device's session on the Worker and on the device, then returns to the sign in screen.
async function signOut() {
  const s = sessionRead();
  if (s) { try { await fetch(`${FLEET_API_URL}/api/session/end`, { method: "POST", headers: { Authorization: `Bearer ${s.token}` } }); } catch (e) { /* the device session is removed below either way */ } }
  sessionWrite(null);
  sleepWrite(false);
  idleWrite(0);
  try { const { app } = await loadMsal(); if (app.clearCache) await app.clearCache(); } catch (e) { /* nothing cached */ }
  let back = window.location.origin + (window.RSV_API ? "/sandbox" : "");
  try { const st = rsvStart(); if (st === "mail") back += "/weir"; } catch (e) { }
  window.location.replace(back);
}

// The confirm every top bar shows when its sign out icon is tapped. Cancel closes it, Sign Out ends the session.
export const lbdSignOutDialog = (onCancel) => lbdDialog({ title: "Sign Out", icon: iconLibrary("LogOut"), lines: "Sign out of Reservoir on this device?", onCancel, okLabel: "Sign Out", onOk: signOut });

// The sign out icon that sits beside the Updates icon in every top bar, desktop and phone, and the confirm it opens.
export function LbdSignOutButton({ cls = "lbd-top-btn lbd-top-signout" }) {
  const [ask, setAsk] = useState(false);
  return jsxs(Fragment, { children: [
    jsx("button", { type: "button", className: cls, onClick: () => setAsk(true), "aria-label": "Sign out", title: "Sign out", children: jsx(iconLibrary("LogOut"), { className: "sx-icon" }) }),
    ask ? lbdSignOutDialog(() => setAsk(false)) : null
  ] });
}

// =====================================================================================================
// VIEWER. The only viewer in the app, phone and computer: every View button opens this one screen (PDFs, photos,
// receipts, payslips, documents and policies). The look is .lbd-viewer in lbd-desktop.css.
// =====================================================================================================
// The payslip on screen as a whole A4 page shrunk to fit the phone, with a button that saves the PDF to Files.
export var PDF_FLOAT = { open: false };
// Every document opens on this one in-app viewer layer, the same slide up screen the Policies use, so no browser tab or Reservoir address ever shows.
// The root of the app sets DOC_VIEW.open; anything that has a file calls viewDocument.
export var DOC_VIEW = { open: null };

// Anything that has a file calls viewDocument; anything that has a picture address, or fetches its file when opened, calls DOC_VIEW.open. The root of the app sets DOC_VIEW.open.
export async function viewDocument(title, blob) {
  const type = String(blob.type || "");
  const head = new TextDecoder().decode(new Uint8Array(await blob.slice(0, 5).arrayBuffer()));
  if (DOC_VIEW.open && (type === "application/pdf" || type.startsWith("image/") || head.startsWith("%PDF"))) {
    DOC_VIEW.open({ title, kind: type.startsWith("image/") ? "image" : "pdf", blob });
    return;
  }
  // A Word file cannot be shown on a phone, so it is handed over as a download.
  const href = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = href;
  a.download = title || "document";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(href), 120000);
}

// Pinch to zoom and drag, shared by every document viewer. The page itself cannot be pinched (the app fixes its scale), so the viewers do it.
export function usePinch(max) {
  const [t, setT] = useState({ s: 1, x: 0, y: 0 });
  const g = useRef({ mode: "", d: 0, s: 1, x: 0, y: 0, px: 0, py: 0 });
  const dist = (e) => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
  const grab = (k, e) => { k.mode = "pan"; k.px = e.touches[0].clientX; k.py = e.touches[0].clientY; k.x = t.x; k.y = t.y; };
  const start = (e) => {
    const k = g.current;
    if (e.touches.length === 2) { k.mode = "pinch"; k.d = dist(e); k.s = t.s; k.x = t.x; k.y = t.y; }
    else if (e.touches.length === 1) grab(k, e);
  };
  const move = (e) => {
    const k = g.current;
    if (k.mode === "pinch" && e.touches.length === 2) {
      const sc = Math.min(max, Math.max(1, k.s * dist(e) / k.d));
      setT((c) => ({ ...c, s: sc, ...(sc === 1 ? { x: 0, y: 0 } : {}) }));
    } else if (k.mode === "pan" && e.touches.length === 1 && t.s > 1) {
      setT((c) => ({ ...c, x: k.x + e.touches[0].clientX - k.px, y: k.y + e.touches[0].clientY - k.py }));
    }
  };
  const end = (e) => {
    const k = g.current;
    if (e.touches.length === 1) grab(k, e);
    else if (e.touches.length === 0) k.mode = "";
  };
  return { t, moving: () => !!g.current.mode, touch: { onTouchStart: start, onTouchMove: move, onTouchEnd: end, onTouchCancel: end } };
}

// The viewer itself. It takes one of: blob (the file), data (a PDF's bytes), url (a picture), or load (an async call that
// returns { blob, name }).
export function Viewer({ title, blob, data, url, load, onClose }) {
  useEffect(() => {
    PDF_FLOAT.open = true;
    CHROME.hide = true;
    if (CHROME.notify) CHROME.notify();
    return () => {
      PDF_FLOAT.open = false;
      CHROME.hide = false;
      if (CHROME.notify) CHROME.notify();
    };
  }, []);
  const { t, touch } = usePinch(5);
  const [state, setState] = useState({ status: "loading", why: "", done: false });
  const [note, setNote] = useState("");
  const [width, setWidth] = useState(() => typeof window !== "undefined" ? window.innerWidth : 360);
  const host = useRef(null);
  const fileRef = useRef(null);
  const nameRef = useRef("");
  useEffect(() => {
    const onSize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onSize);
    window.addEventListener("orientationchange", onSize);
    return () => {
      window.removeEventListener("resize", onSize);
      window.removeEventListener("orientationchange", onSize);
    };
  }, []);
  // Gets the file once, however it was handed over.
  const file = async () => {
    if (fileRef.current) return fileRef.current;
    let made = blob || null;
    if (!made && data) made = new Blob([data], { type: "application/pdf" });
    if (!made && url) made = await (await fetch(url)).blob();
    if (!made && load) {
      const got = await load();
      made = got.blob;
      nameRef.current = got.name || "";
    }
    fileRef.current = made;
    return made;
  };
  useEffect(() => {
    let alive = true;
    let doc = null;
    let shown = "";
    const picture = (src) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = title || "";
      img.draggable = false;
      img.style.cssText = "width:100%;height:auto;display:block;background:#ffffff;border-radius:7px";
      host.current.replaceChildren(img);
      setState({ status: "ok", why: "", done: true });
    };
    (async () => {
      try {
        let got;
        try { got = await file(); } catch (e) {
          // A picture whose address cannot be fetched still shows; only the download is lost.
          if (!url) throw e;
          if (alive && host.current) picture(url);
          return;
        }
        if (!alive || !host.current || !got) return;
        const type = String(got.type || "");
        if (type.startsWith("image/")) {
          shown = URL.createObjectURL(got);
          picture(shown);
          return;
        }
        const pdfjs = await loadPdfJs();
        doc = await pdfjs.getDocument({ data: new Uint8Array(await got.arrayBuffer()) }).promise;
        if (!alive) return;
        const box = host.current;
        box.replaceChildren();
        const w = Math.max(240, box.clientWidth || 360);
        const dpr = Math.min(window.devicePixelRatio || 1, 3);
        for (let n = 1; n <= doc.numPages && alive; n++) {
          const page = await doc.getPage(n);
          const base = page.getViewport({ scale: 1 });
          const view = page.getViewport({ scale: w / base.width * Math.min(Math.max(dpr, 1) * 2.5, 2400 / w) });
          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(view.width);
          canvas.height = Math.floor(view.height);
          canvas.style.cssText = "width:100%;height:auto;display:block;background:#ffffff;border-radius:7px;box-shadow:0 1px 4px rgba(0,0,0,0.25);margin-bottom:12px";
          canvas.setAttribute("aria-label", `Page ${n} of ${doc.numPages}`);
          await page.render({ canvasContext: canvas.getContext("2d"), viewport: view }).promise;
          if (!alive) return;
          box.appendChild(canvas);
          setState({ status: "ok", why: "", done: n === doc.numPages });
        }
      } catch (e) {
        console.error("Viewer failed", e);
        if (alive) setState({ status: "failed", why: String(e && e.message || e).slice(0, 200), done: false });
      }
    })();
    return () => {
      alive = false;
      if (shown) URL.revokeObjectURL(shown);
      try { if (doc) doc.destroy(); } catch (e) { /* already gone */ }
    };
  }, [width]);
  const download = async () => {
    setNote("");
    try {
      const got = await file();
      const type = String(got.type || "");
      const ext = type.startsWith("image/") ? type === "image/png" ? "png" : type === "image/webp" ? "webp" : "jpg" : "pdf";
      const name = nameRef.current || `${String(title || "Document").replace(/\.(pdf|jpe?g|png|webp)$/i, "")}.${ext}`;
      if (await savePayslipPdf(got, name) === "saved") setNote("Saved to your downloads.");
    } catch (e) {
      setNote("That could not be saved. Try again.");
    }
  };
  return jsxs("div", { role: "dialog", "aria-modal": "true", className: "lbd-viewer", children: [
    jsx("div", { className: "lbd-viewer-bar", children: jsxs("span", { className: "lbd-row-tools", children: [
      lbdIconBtn("download", `Download ${title}`, download),
      lbdIconBtn("X", "Close", onClose)
    ] }) }),
    jsxs("div", { className: "lbd-viewer-body", style: { overflowY: t.s > 1 ? "hidden" : "auto", padding: `0 ${width > 700 ? "10%" : "5%"} 16px`, touchAction: t.s > 1 ? "none" : "pan-y" }, ...touch, children: [
      state.status === "loading" && jsx("p", { className: "lbd-viewer-note", children: "Loading" }),
      state.status === "failed" && jsx("p", { className: "lbd-viewer-note", children: `Could not load this document. ${state.why}` }),
      jsx("div", { ref: host, "data-testid": "pdf-pages", style: { width: "100%", transform: `translate(${t.x}px, ${t.y}px) scale(${t.s})`, transformOrigin: "center top" } }),
      note && jsx("p", { className: "lbd-viewer-note", children: note })
    ] })
  ] });
}

// =====================================================================================================
// SCREEN DISSOLVE. The still picture of the screen being left, and how long the dissolve takes.
// =====================================================================================================
// Screen change: the new screen dissolves in over a still picture of the old one. One duration for the whole app.
var SCREEN_FADE_MS = 300;
// A still copy of the screen on the glass, with every scroll position, so the dissolve starts from exactly what the person was looking at.
function takeScreenPicture(el) {
  if (!el) return null;
  const copy = el.cloneNode(true);
  copy.style.animation = "none";
  const live = el.querySelectorAll("*");
  const tops = [];
  live.forEach((n, i) => { if (n.scrollTop) tops.push([i, n.scrollTop]); });
  return { copy, top: el.scrollTop, tops };
}
function showScreenPicture(host, pic) {
  if (!host || host.firstChild) return;
  host.appendChild(pic.copy);
  pic.copy.scrollTop = pic.top;
  const all = pic.copy.querySelectorAll("*");
  pic.tops.forEach(([i, t]) => { if (all[i]) all[i].scrollTop = t; });
}
// The old screen fades out completely before the new one starts to fade in, so two headings are never on the glass together.
var SCREEN_OUT_MS = 140;

// =====================================================================================================
// SCREEN LOADER. A screen kept in its own file is fetched the first time it opens.
// =====================================================================================================
// A component built to its own JS file (Finance, and the others to come). It is fetched the first time its menu item is opened: the manifest (never cached) names the current file, the file registers its screen in RSV, and this draws it. The core holds no copy of the component.
var componentLoads = {};
function loadComponentFile(key) {
  if (!componentLoads[key]) {
    componentLoads[key] = fetch(__COMPONENTS_MANIFEST__, { cache: "no-store" }).then((r) => { if (!r.ok) throw new Error("component list " + r.status); return r.json(); }).then((m) => new Promise((resolve, reject) => {
      if (!m[key]) return reject(new Error("no file named for " + key));
      const s = document.createElement("script");
      s.src = "/" + m[key];
      loadedComponentFiles[key] = m[key];
      s.onload = resolve;
      s.onerror = () => reject(new Error("component file " + m[key] + " did not load"));
      document.body.appendChild(s);
    })).catch((e) => { delete componentLoads[key]; throw e; });
  }
  return componentLoads[key];
}
export function LoadedComponent({ name, exportName, props }) {
  const [, setTick] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (RSV[exportName]) return void 0;
    let live = true;
    loadComponentFile(name).then(() => { if (live) setTick((n) => n + 1); }).catch((e) => { console.error("Component load failed", e); if (live) setFailed(true); });
    return () => { live = false; };
  }, []);
  const C = RSV[exportName];
  if (C) return jsx(LbdDashCtx.Provider, { value: name, children: jsx(C, props) });
  return failed ? jsx("div", { children: "This screen did not load. Close the app and open it again." }) : null;
}

// =====================================================================================================
// SCREEN SETTINGS. Fonts, landscape, the timesheet scroll place, and what a screen tells the frame.
// =====================================================================================================
var HEADS = { heads: null, edit: null, screenId: "", note: "", listeners: new Set() };
function headsSet(patch) { Object.assign(HEADS, patch); HEADS.listeners.forEach((f) => f()); }
export const ALLER_FONT = "Aller, Carlito, Calibri, 'Segoe UI', sans-serif";
// The back button and notification shield are locked to the app, not to each screen. A screen only says what the button does and which icon it wears.
export var CHROME = { onBack: null, kind: "back", notify: null, owner: null, hide: false, half: 0 };
// Where the week screen was scrolled to, so it is put back when the person comes back from Add Time.
export var periodScroll = { key: "", top: 0 };
// Phone held sideways (short and wide). The core uses it to hide the footer and tilt the screens.
export function useLandscape() {
  const q = "(orientation: landscape) and (max-height: 600px)";
  const get = () => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(q).matches;
  const [on, setOn] = useState(get);
  useEffect(() => {
    if (!window.matchMedia) return void 0;
    const m = window.matchMedia(q);
    const h = () => setOn(m.matches);
    if (m.addEventListener) m.addEventListener("change", h);
    else m.addListener(h);
    h();
    return () => {
      if (m.removeEventListener) m.removeEventListener("change", h);
      else m.removeListener(h);
    };
  }, []);
  return on;
}
var VIEW_AS_SET = null;

// =====================================================================================================
// MAIL. The mail calls, and who is signing them.
// =====================================================================================================
export var mailPhotos = {};
// Sender pictures are kept by the browser for an hour. A logo or contact photo that is changed bumps this stamp, which makes every picture ask again, so a change never waits for the old copy to expire.
var MX_PHOTO_T = (() => { try { return localStorage.getItem("mxPhotoStamp") || "0"; } catch (e) { return "0"; } })();
if (typeof window !== "undefined") window.addEventListener("mx-logo", () => { MX_PHOTO_T = String(Date.now()); try { localStorage.setItem("mxPhotoStamp", MX_PHOTO_T); } catch (e) { /* the stamp then lasts until the page reloads */ } });
// Picture requests run four at a time, so the folders and the email list are not queued behind a row of avatars.
var MX_PHOTO_Q = { run: 0, wait: [] };
function mxPhotoSlot(fn) {
  return new Promise((resolve) => {
    const go = () => { MX_PHOTO_Q.run++; Promise.resolve().then(fn).then(resolve, () => resolve("")).finally(() => { MX_PHOTO_Q.run--; const nx = MX_PHOTO_Q.wait.shift(); if (nx) nx(); }); };
    if (MX_PHOTO_Q.run < 4) go(); else MX_PHOTO_Q.wait.push(go);
  });
}
// Preview only: where each sample email has been moved to, so archive, move and undo can be tried without the live mailbox.
var MX_DEMO_AT = {};
// Preview only: notes held in the page so the notes screens can be tried without a mailbox.
var MX_DEMO_NOTES = (typeof window !== "undefined" && window.__demoNotes) || {};
var mxDemoNotesOf = (m) => { const l = MX_DEMO_NOTES[m.id] || []; return { ...m, imid: "i-" + m.id, ...(l.length ? { note: l.length, noteFlash: l.some((n) => n.pending) } : null) }; };
export var mailApi = {
  boxes() {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ targets: [{ id: "jobs", label: "DFP Jobs" }, { id: "maintenance", label: "Maintenance" }, { id: "accounts", label: "Accounts" }], boxes: [{ id: "tayler", label: "Tayler", unread: 3, error: "" }, { id: "jobs", label: "DFP Jobs", unread: 12, error: "" }, { id: "maintenance", label: "Maintenance", unread: 0, error: "" }, { id: "accounts", label: "Accounts", unread: 5, error: "" }] });
    return profileApi("/api/mail/boxes");
  },
  folders(id) {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ ok: true, folders: [{ id: "inbox", name: "Inbox", unread: 3 }, { id: "sentitems", name: "Sent Items", unread: 0 }, { id: "drafts", name: "Drafts", unread: 0 }, { id: "deleteditems", name: "Deleted Items", unread: 0 }, { id: "junkemail", name: "Junk Email", unread: 0 }, { id: "archive", name: "Archive", unread: 0 }, { id: "scans", name: "Inbox: Scans", unread: 0 }] });
    return profileApi(`/api/mail/folders?id=${encodeURIComponent(id)}`);
  },
  box(id, o) {
    const x = o || {};
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ ok: true, label: id, more: false, messages: [{ id: "m1", from: "Samios Plumbing Supplies", to: "Tayler Reid", subject: "Tax invoice 20481", ans: "reply", at: new Date().toISOString(), read: false, attach: true, categories: ["Invoices", "Urgent"], flag: "flagged", preview: "Please find your invoice attached." }, { id: "m2", from: "Mitch Saba", to: "Tayler Reid", subject: "Quote for the Geelong West job", at: new Date(Date.now() - 3600000).toISOString(), read: true, attach: false, categories: ["Quotes"], flag: "", preview: "Can you check the numbers before it goes out." }].map(mxDemoNotesOf).filter((m) => !MX_DEMO_AT[m.id] || MX_DEMO_AT[m.id] === (x.folder || "inbox")) });
    const qs = `id=${encodeURIComponent(id)}&folder=${encodeURIComponent(x.folder || "inbox")}&top=${x.top || 40}` + (x.filter ? `&filter=${encodeURIComponent(x.filter)}` : "") + (x.q ? `&q=${encodeURIComponent(x.q)}` : "") + (x.cursor ? `&cursor=${encodeURIComponent(x.cursor)}` : "") + (x.scope ? `&scope=${encodeURIComponent(x.scope)}` : "");
    return profileApi(`/api/mail/box?${qs}`);
  },
  count(id) {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ ok: true, total: 41230, skipped: 2100, avgBytes: 2400, estMb: 223 });
    return profileApi(`/api/mail/count?id=${encodeURIComponent(id)}`);
  },
  replies(id, msg) {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ ok: true, replies: [{ id: "r1", folder: "Sent Items", by: "Tayler Reid", at: new Date(Date.now() - 3600000).toISOString(), kind: "reply", subject: "RE: Tax invoice 20481" }, { id: "r2", folder: "Archive", by: "Mitch Saba", at: new Date().toISOString(), kind: "forward", subject: "FW: Tax invoice 20481" }] });
    return profileApi(`/api/mail/replies?id=${encodeURIComponent(id)}&msg=${encodeURIComponent(msg)}`);
  },
  message(id, msg, view) {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ ok: true, id: msg, imid: "i-" + msg, notes: MX_DEMO_NOTES[msg] || [], noteFlash: (MX_DEMO_NOTES[msg] || []).some((n) => n.pending), subject: "Tax invoice 20481", from: { name: "Samios Plumbing Supplies", address: "accounts@samios.example" }, to: [{ name: "DFP Jobs", address: "jobs@directflow.com.au" }, { name: "Accounts", address: "accounts@directflow.com.au" }], cc: [{ name: "Andrew Wowk", address: "andrew@directflow.com.au" }, { name: "Mitch Saba", address: "mitch@directflow.com.au" }, { name: "Hamish Reid", address: "hamish@directflow.com.au" }, { name: "Tayler Reid", address: "tayler@directflow.com.au" }], at: new Date().toISOString(), read: false, html: false, body: "Please find your invoice attached.\n\nRegards\nSamios", attachments: [{ id: "a1", name: "Invoice 20481.pdf", size: 48213, type: "application/pdf" }, { id: "a2", name: "Site photo.jpg", size: 2480213, type: "image/jpeg" }] });
    return profileApi(`/api/mail/message?id=${encodeURIComponent(id)}&msg=${encodeURIComponent(msg)}${view ? "&view=1" : ""}`);
  },
  categories(id) {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ ok: true, categories: [{ name: "Quotes", color: "preset7" }, { name: "Invoices", color: "preset5" }, { name: "Urgent", color: "preset0" }, { name: "Suppliers", color: "preset8" }] });
    return profileApi(`/api/mail/categories?id=${encodeURIComponent(id)}`);
  },
  contactList(id) {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ ok: true, contacts: [{ id: "c1", name: "Mitch Saba", company: "DFP", emails: ["mitch@directflow.com.au"], phone: "0400 000 001", address: "12 High St, Geelong" }, { id: "c2", name: "Melinda Hylands", company: "Hylands Plumbing", emails: ["melinda@example.com"], phone: "" }, { id: "c3", name: "Andrew Wowk", company: "DFP", emails: ["andrew@directflow.com.au"], phone: "0400 000 002" }] });
    return profileApi(`/api/mail/contactlist?id=${encodeURIComponent(id)}`);
  },
  copyStatus() {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ ok: true, sent: { state: "running", copied: 900, total: 1613 }, archive: { state: "running", copied: 1200, total: 2440 } });
    return profileApi("/api/mail/copystatus");
  },
  signature() {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ ok: true, first: "Tayler", last: "Reid", title: "Operations Manager", phone: "1300 306 584" });
    return profileApi("/api/mail/signature");
  },
  contacts(id, q, fast) {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ ok: true, contacts: [{ id: "c1", box: id, name: "Mitch Saba", company: "DFP", emails: ["mitch@directflow.com.au"] }, { id: "c2", box: id, name: "Melinda Hylands", company: "", emails: ["melinda@example.com"] }].filter((c) => c.name.toLowerCase().includes(String(q).toLowerCase())) });
    return profileApi(`/api/mail/contacts?id=${encodeURIComponent(id)}&q=${encodeURIComponent(q)}${fast ? "&fast=1" : ""}`);
  },
  async senderPhoto(id, email) {
    if (PREVIEW_BYPASS_AUTH || !email) return "";
    const key = "s:" + email;
    if (mailPhotos[key] === void 0) {
      mailPhotos[key] = mxPhotoSlot(async () => {
        try {
          const token = await getApiToken();
          const res = await fetch(`${FLEET_API_URL}/api/mail/senderphoto?id=${encodeURIComponent(id)}&email=${encodeURIComponent(email)}&t=${MX_PHOTO_T}`, { headers: { Authorization: `Bearer ${token}` } });
          return res.ok ? URL.createObjectURL(await res.blob()) : "";
        } catch (e) { return ""; }
      });
    }
    return mailPhotos[key];
  },
  async photo(id, owner, cid) {
    if (PREVIEW_BYPASS_AUTH) return "";
    const key = owner + ":" + cid;
    if (mailPhotos[key] !== void 0) return mailPhotos[key];
    mailPhotos[key] = await mxPhotoSlot(async () => {
      try {
        const token = await getApiToken();
        const res = await fetch(`${FLEET_API_URL}/api/mail/contactphoto?id=${encodeURIComponent(id)}&owner=${encodeURIComponent(owner)}&cid=${encodeURIComponent(cid)}&t=${MX_PHOTO_T}`, { headers: { Authorization: `Bearer ${token}` } });
        return res.ok ? URL.createObjectURL(await res.blob()) : "";
      } catch (e) { return ""; }
    });
    return mailPhotos[key];
  },
  act(name, payload) {
    if (PREVIEW_BYPASS_AUTH) {
      const p = payload || {};
      if (name === "addnote" || name === "editnote" || name === "acknote") {
        const l = (MX_DEMO_NOTES[p.msg] = (MX_DEMO_NOTES[p.msg] || []).slice().reverse().reverse());
        if (name === "addnote") l.unshift({ id: "n" + Date.now(), text: p.note, by: "Tayler Reid", at: new Date().toISOString(), edited: "", mine: true, pending: false, canAck: false });
        else if (name === "editnote") { const n = l.find((x) => x.id === p.noteId); if (n) { n.text = p.note; n.edited = new Date().toISOString(); } }
        else l.forEach((n) => { n.pending = false; n.canAck = false; });
        return Promise.resolve({ ok: true, notes: l, noteFlash: l.some((n) => n.pending) });
      }
      const dest = name === "archive" || name === "moveto" ? "archive" : name === "movefolder" ? p.folder || "inbox" : name === "restore" ? "inbox" : name === "purge" || name === "discarddraft" ? "gone" : "";
      if (dest && p.msg) MX_DEMO_AT[p.msg] = dest;
      return Promise.resolve({ ok: true, newId: p.msg || "", copyId: name === "moveto" ? "copy" : "" });
    }
    return profileApi(`/api/mail/${name}`, { method: "POST", body: JSON.stringify(payload) });
  },
  async attachmentBlob(id, msg, a) {
    const token = await getApiToken();
    const res = await fetch(`${FLEET_API_URL}/api/mail/attachment?id=${encodeURIComponent(id)}&msg=${encodeURIComponent(msg)}&att=${encodeURIComponent(a.id)}`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok || String(res.headers.get("Content-Type") || "").includes("application/json")) throw new Error("The attachment could not be opened.");
    return res.blob();
  },
  async attachment(id, msg, a, view, dir) {
    if (PREVIEW_BYPASS_AUTH) return;
    const nm = String(a.name || "").toLowerCase();
    const viewable = /\.(pdf|png|jpe?g|gif|webp|bmp)$/.test(nm);
    const win = view && viewable && typeof window !== "undefined" && window.innerWidth > 700 ? window.open("", "_blank", `popup=yes,width=1000,height=800,left=${Math.round((window.screenX || 0) + ((window.outerWidth || 1000) - 1000) / 2)},top=${Math.round((window.screenY || 0) + ((window.outerHeight || 800) - 800) / 2)}`) : null;
    let token;
    try { token = await getApiToken(); } catch (e) { if (win) win.close(); throw e; }
    const res = await fetch(`${FLEET_API_URL}/api/mail/attachment?id=${encodeURIComponent(id)}&msg=${encodeURIComponent(msg)}&att=${encodeURIComponent(a.id)}`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok || String(res.headers.get("Content-Type") || "").includes("application/json")) { if (win) win.close(); throw new Error("The attachment could not be opened."); }
    const blob = await res.blob();
    if (win) {
      const ext = (nm.match(/\.([a-z0-9]+)$/) || [])[1] || "";
      const mime = { pdf: "application/pdf", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", bmp: "image/bmp" }[ext] || blob.type;
      win.location.href = URL.createObjectURL(new Blob([blob], { type: mime }));
      return;
    }
    if (view) { await viewDocument(a.name || "Attachment", blob); return; }
    if (dir) {
      const safe = String(a.name || "attachment").replace(/[\\/:*?"<>|]/g, "_");
      const dot = safe.lastIndexOf(".");
      const stem = dot > 0 ? safe.slice(0, dot) : safe, ext2 = dot > 0 ? safe.slice(dot) : "";
      let name = safe;
      for (let n = 2; n < 200; n++) { let taken = true; try { await dir.getFileHandle(name); } catch (e) { taken = false; } if (!taken) break; name = `${stem} (${n})${ext2}`; }
      const fh = await dir.getFileHandle(name, { create: true });
      const w = await fh.createWritable();
      await w.write(blob);
      await w.close();
      return;
    }
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href;
    link.download = a.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(href), 60000);
  }
};
// The email signature every new mail, reply and forward starts with: name, phone and title on the left, the logo on the right, the disclaimer under. Built from the signed in person's profile.
export var MAIL_ME = { name: "", fullName: "", preferredName: "", title: "", mobile: "", email: "" };

// =====================================================================================================
// SHARED SETTINGS AND LIVE UPDATES. Access, business hours, saved secrets and the refresh tick.
// =====================================================================================================
// ---- Tiles switched off for the signed in person (read from /api/mytiles). ----
var OFF_TILES = [];
var AUTO_BREAK = 30;
var DEFAULT_START = 450;
var DEFAULT_END = 960;
// A new timesheet day starts at the company hours set under the Hours access, the same hours the push notifications use.
var bizMinutes = (t, fb) => { const m = /^(\d{1,2}):(\d{2})$/.exec(String(t || "")); return m ? Number(m[1]) * 60 + Number(m[2]) : fb; };
var bizHoursLoaded = false;
function loadBizHours() {
  if (bizHoursLoaded || PREVIEW_BYPASS_AUTH) return;
  bizHoursLoaded = true;
  profileApi("/api/push/business").then((b) => { if (b && b.start && b.end) BIZ_HOURS = { start: b.start, end: b.end }; else bizHoursLoaded = false; }).catch(() => { bizHoursLoaded = false; });
}
// Live refresh. One timer in the app calls every subscriber, so each screen that reads from the database can read again.
var liveSubs = new Set();
export function useLiveTick() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const f = () => setN((x) => x + 1);
    liveSubs.add(f);
    return () => { liveSubs.delete(f); };
  }, []);
  return n;
}
export var secretsLoad = () => workerApi("/api/secrets");
export var accessApi = {
  people() {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ ok: true, roles: ACCESS_LEVELS.map((l) => l.value), people: [{ id: "a1", name: "Tayler", email: "tayler@directflow.com.au", tier: "Access0", direct: "Access0", viaGroup: "", me: true, tilesOff: 0 }, { id: "a2", name: "Mitch", email: "mitch@directflow.com.au", tier: "Access3", direct: "Access3", viaGroup: "", me: false, tilesOff: 2 }, { id: "a3", name: "Casual Cass", email: "cass@directflow.com.au", tier: "", direct: "", viaGroup: "", me: false, tilesOff: 0 }] });
    return profileApi("/api/access/people");
  },
  mine() {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve({ off: [] });
    return profileApi("/api/mytiles");
  }
};

// =====================================================================================================
// TEAM, PAY, DATE AND DOCUMENT HELPERS. Used by the phone screens and the app data.
// =====================================================================================================
// The super fund line on a payslip: the short fund name and the member number, for example "Panorama Super - 404109910".
// Funds are registered under a long legal name with the trustee in brackets, so anything in brackets is dropped. The USI is not shown.
export function shortFundName(raw) {
  let name = String(raw || "");
  let before;
  do {
    before = name;
    name = name.replace(/\s*\([^()]*\)/g, "");
  } while (name !== before);
  return name.replace(/\s*\(.*$/, "").replace(/\s+/g, " ").trim();
}
export function expiryTag(iso) {
  if (!iso) return null;
  const d = parseISO(iso);
  const now = new Date();
  if (d < now) return "This date has passed";
  const days = Math.ceil((d - now) / 864e5);
  return days <= 30 ? `Expires in ${days} ${days === 1 ? "day" : "days"}` : null;
}
async function cardBlob(id) {
  if (String(id).startsWith("data:")) return (await fetch(id)).blob();
  return (await polFetch(`/api/profile/photo/${encodeURIComponent(id)}`)).blob();
}
// A card on file is one photo id, or two joined with a bar when the back is there too. Both are shown one above the other.
export async function openCardPhoto(ids, title) {
  const blobs = await Promise.all(String(ids).split("|").filter(Boolean).map(cardBlob));
  if (blobs.length < 2) return viewDocument(title, blobs[0]);
  const imgs = await Promise.all(blobs.map((b) => createImageBitmap(b)));
  const gap = 24, w = Math.max(...imgs.map((x) => x.width));
  const c = document.createElement("canvas");
  c.width = w; c.height = imgs.reduce((n, x) => n + x.height, 0) + gap * (imgs.length - 1);
  const g = c.getContext("2d");
  g.fillStyle = C.white; g.fillRect(0, 0, c.width, c.height);
  let y = 0;
  imgs.forEach((x) => { g.drawImage(x, 0, y); y += x.height + gap; });
  return viewDocument(title, await new Promise((r) => c.toBlob(r, "image/jpeg", 0.85)));
}
var staffPerson = (name, group, dob, o = {}) => ({
  name,
  group,
  dob,
  title: "",
  address: "",
  joined: "",
  polo: "",
  jumper: "",
  jacket: "",
  whiteCard: "",
  usi: "",
  leavePlus: "",
  wwccNo: "",
  wwccExpiry: "",
  firstAidExpiry: "",
  cprExpiry: "",
  driverNo: "",
  driverExpiry: "",
  truckClass: "",
  truckNo: "",
  truckExpiry: "",
  forkliftNo: "",
  forkliftExpiry: "",
  excavatorNo: "",
  excavatorExpiry: "",
  plumbRegNo: "",
  plumbRegExpiry: "",
  driverCopy: "",
  truckCopy: "",
  forkliftCopy: "",
  excavatorCopy: "",
  plumbRegCopy: "",
  training: [],
  links: [],
  ...o
});
export var STAFF_SEED = [
  staffPerson("Andrew Wowk", "Business", "1991-09-05", { title: "Director", polo: "L", jumper: "L", jacket: "XL", usi: "SAMPLE0001", leavePlus: "SAMPLE0005", wwccNo: "SAMPLE0010", wwccExpiry: "2030-01-01" }),
  staffPerson("Mitch Saba", "Operations", "2000-02-15", { title: "Operations Supervisor", polo: "XL", jumper: "XL", jacket: "XL", usi: "SAMPLE0002", leavePlus: "SAMPLE0006" }),
  staffPerson("Hamish Burchell", "Team Members", "2007-07-19", { title: "Apprentice Plumber", polo: "XXL", jumper: "XXL", jacket: "XXL", whiteCard: "SAMPLE0009", usi: "SAMPLE0003", leavePlus: "SAMPLE0007" }),
  staffPerson("Chad Lyons", "Team Members", "2004-09-15", { title: "Apprentice Plumber", polo: "M", jumper: "L", jacket: "L" }),
  staffPerson("Mark Hansen", "Team Members", "2001-09-08", { title: "Apprentice Plumber", polo: "M", jumper: "L", jacket: "L" }),
  staffPerson("Tyler Willey", "Team Members", "2001-06-25", { title: "Registered Plumber", polo: "L", jumper: "XL", jacket: "XL", links: [{ label: "Find Your Award", url: "https://calculate.fairwork.gov.au/FindYourAward" }] }),
  staffPerson("Zac Rochow-O\u2019Toole", "Team Members", "2005-04-18", { title: "Registered Plumber", polo: "L", jumper: "XL", jacket: "XL", usi: "SAMPLE0004", leavePlus: "SAMPLE0008" }),
  staffPerson("Tayler Reid", "Business", "1973-04-19", { title: "Operations Manager", polo: "L", jumper: "L" }),
  staffPerson("Andrey Vinogradnik", "Business", "1987-02-17", { title: "Operations Support" })
];
export var COMPANY = {
  legalName: "Direct Flow Plumbing Pty Ltd",
  address: "41 Seaside Parade, North Shore VIC 3214",
  abn: "96 626 610 900",
  workcover: {
    insurer: "Allianz Workcover",
    customerNumber: "15468828",
    password: "",
    website: "https://www4.worksafe.vic.gov.au/"
  },
  colours: [
    { name: "Dark grey", hex: "#434343" },
    { name: "Light grey", hex: "#636363" },
    { name: "Orange", hex: "#F36C34" }
  ],
  font: "Carlito, size 11"
};
// The leave days a year. Shared by every screen that shows pay or leave. The leave loading rate is not here: it comes from Xero.
// The Plumbing and Fire Sprinklers Award (MA000036). LeavePlus only applies to people on it.
export function isPlumbingAward(classification) { return /plumbing|MA000036/i.test(String(classification || "")); }
// Every contract has six months of probation. The completion date is the commencement date plus six months, kept inside the month (31 August becomes 28 February).
export function probationEnd(commenced) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(commenced || ""));
  if (!m) return "";
  const y = Number(m[1]), mo = Number(m[2]) - 1 + 6, day = Number(m[3]);
  const ty = y + Math.floor(mo / 12), tm = mo % 12;
  const last = new Date(Date.UTC(ty, tm + 1, 0)).getUTCDate();
  return `${ty}-${String(tm + 1).padStart(2, "0")}-${String(Math.min(day, last)).padStart(2, "0")}`;
}
// Shared by the phone Profile and Contract tiles and the current Reservoir Documents and Wages screens.
// Award links, chosen by the Classification text on the Xero employee record. Add a line here for each award DFP staff are classified under.
var AWARD_LINKS = [
  { match: /plumbing and fire sprinklers|MA000036/i, label: "Plumbing and Fire Sprinklers Award 2020", url: "https://awards.fairwork.gov.au/MA000036.html#viewer-page-heading" },
  { match: /clerks.{0,4}private sector|MA000002/i, label: "Clerks Private Sector Award 2020", url: "https://awards.fairwork.gov.au/MA000002.html#viewer-page-heading" }
];
export function awardLinkFor(classification) {
  const c = String(classification || "");
  return AWARD_LINKS.find((a) => a.match.test(c)) || null;
}
export function isoShown(v) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(v || "")) ? fmtDMY(parseISO(v)) : "";
}
// The documents on the Contract tile and the Documents screen: the signed ones, and the slot each is filed under.
export var EMPLOYMENT_DOCUMENTS = ["Employment Contract"];
export var MY_DOCUMENTS = { employment: {}, additional: [], notices: [] };
export var EMPLOYMENT_DOC_SLOTS = { "Employment Contract": "contract" };
var XERO_SAMPLE_STAFF = [
  { id: "s1", status: "ACTIVE", name: "Mitch Saba", preferredName: "Mitch", title: "Operations Supervisor", address: "6 Alcyone Street, Armstrong Creek VIC 3217", dob: "2000-02-15", mobile: "0400 000 111", email: "mitch@example.com", accountName: "M Saba", bsb: "063-000", accountNumber: "12345678", commenced: "2019-03-04" },
  { id: "s3", status: "ACTIVE", name: "Andrew Wowk", title: "Director", address: "", dob: "", mobile: "", email: "andrew@example.com", accountName: "", bsb: "", accountNumber: "", commenced: "" },
  { id: "s2", status: "ACTIVE", name: "New Starter", address: "", dob: "", mobile: "", email: "", accountName: "", bsb: "", accountNumber: "", commenced: "" }
];
export function xeroFail(res, body) {
  let d;
  try { d = JSON.parse(body); } catch (e) { d = {}; }
  const bits = [res.status, d.error, d.detail].filter(Boolean).map((x) => String(x).replace(/\s+/g, " ").slice(0, 160));
  return bits.join(": ");
}
function newDays(monday) {
  return Array.from({ length: 6 }, (_, i) => ({
    type: "work",
    holiday: i < 5 ? timesheetHoliday(isoKeyOf(addDays(monday, i))) : null,
    entries: [],
    breakMins: 0
  }));
}
// No timesheet weeks are built in. Each week starts empty and is made when the person opens it. Nothing here is sample data.
function seedPeriods() {
  return {};
}

// =====================================================================================================
// APP DATA. Everything the app holds and saves: who is signed in, timesheets, leave, requests, vehicles, notices and settings, and where the app is.
// =====================================================================================================
export function useAppData(auth) {
  const desktop = useDesktop();
  const landscapeNow = useLandscape();
  const [confirmOut, setConfirmOut] = useState(false);
  const { EmailBox, noticeSim, noticesApi, leaveOfficeRequests, LEAVE_REQUEST_KINDS, EMPLOYMENT_BASIS, openExternal, PROFILE_KEYS, UPPER_KEYS, profilePick, liveSeed, fileSeed, requesterAlerts, vehicleDriverAlerts, previewReceipts, PersonalHome, PF } = RSV;
  const xeroBack = hasAccess("Access0") && /[?&]xero=/.test(window.location.search);
  useEffect(() => { if (auth.signedIn) loadBizHours(); }, [auth.signedIn]);
  // The holiday list is read once signed in, and again whenever the Holidays screen confirms a date. The count is the dates still waiting to be confirmed.
  const [holPending, setHolPending] = useState(0);
  const holReload = () => loadHolidays().then(setHolPending).catch(() => {});
  useEffect(() => { if (auth.signedIn && !PREVIEW_BYPASS_AUTH) holReload(); }, [auth.signedIn]);
  const [screen, setScreen] = useState(auth.signedIn ? xeroBack ? CID.sinajee : resumeScreen() : "signin");
  const appOnly = rsvStart();
  const appRoot = appOnly === "mail" ? "emailbox" : "";
  useEffect(() => { if (appRoot && screen !== appRoot && screen !== "signin") setScreen(appRoot); }, [appRoot, screen]);
  const [liveTick, setLiveTick] = useState(0);
  const [docView, setDocView] = useState(null);
  const viewerCount = useRef(0);
  DOC_VIEW.open = (v) => setDocView({ ...v, n: ++viewerCount.current });
  const closeDocView = () => setDocView(null);
  const docDesk = useDesktop();
  useEffect(() => { if (docDesk) setDocView(null); }, [screen]);
  const [periods, setPeriods] = useState(seedPeriods);
  const [xeroSheets, setXeroSheets] = useState({ status: "loading", items: [], why: "" });
  const [xeroSheetSel, setXeroSheetSel] = useState(null);
  const [activeKey, setActiveKey] = useState(null);
  const [entryDraft, setEntryDraft] = useState(null);
  const [company] = useState(COMPANY);
  const [staff, setStaff] = useState(() => STAFF_SEED.map(liveSeed));
  const [homeScreen, setHomeScreen] = useState(xeroBack ? CID.sinajee : auth.signedIn && (whereWasI() || {}).home || "menu");
  // The screen of the phone app the next visit to it opens on (a footer icon pressed on a screen that is not the Dashboard).
  const [phoneStart, setPhoneStart] = useState("");
  // The pane a notice link opens inside Support or The Boardroom. The counter makes the dashboard start again when the link is tapped while it is already open.
  const [openPane, setOpenPane] = useState({ comp: "", pane: "", n: 0 });
  const openAt = (comp, pane) => { setOpenPane((o) => ({ comp, pane, n: o.n + 1 })); setHomeScreen(comp); setScreen(comp); };
  const paneFor = (comp) => openPane.comp === comp ? openPane.pane : "";
  useEffect(() => {
    try {
      if (screen === "signin") sessionStorage.removeItem("reservoirWhere");
      else sessionStorage.setItem("reservoirWhere", JSON.stringify({ sc: screen, home: homeScreen }));
    } catch (e) {
    }
  }, [screen, homeScreen]);
  // Header changes are saved per screen.
  useEffect(() => { headsSet({ screenId: screen, note: "" }); }, [screen]);
  const [clock, setClock] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 6e4);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (document.getElementById("carlito-font-link")) return;
    const link = document.createElement("link");
    link.id = "carlito-font-link";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Carlito:ital,wght@0,400;0,700;1,400;1,700&display=swap";
    document.head.appendChild(link);
  }, []);
  const [fileDetails, setFileDetails] = useState(fileSeed);
  MAIL_ME.name = fileDetails.name || "";
 MAIL_ME.fullName = fileDetails.fullName || "";
 MAIL_ME.preferredName = fileDetails.preferredName || "";
 MAIL_ME.title = fileDetails.title || "";
 MAIL_ME.mobile = fileDetails.mobile || "";
 MAIL_ME.email = fileDetails.email || "";
  const tagWide = useDesktop();
  useEffect(() => { if (!tagWide) return void 0; const tag = () => document.querySelectorAll("button[aria-label]:not([title])").forEach((b) => { if (!b.textContent.trim()) b.title = b.getAttribute("aria-label"); }); tag(); const mo = new MutationObserver(tag); mo.observe(document.body, { childList: true, subtree: true }); return () => mo.disconnect(); }, [tagWide]);
  // True while the phone app has its Profile screen open. The staff record and the pay rates are fetched while it is open.
  const [phoneProfileOpen, setPhoneProfileOpen] = useState(false);
  const staffDataWanted = phoneProfileOpen;
  const [xeroMe, setXeroMe] = useState("loading");
  const [payRates, setPayRates] = useState(null);
  useEffect(() => {
    if (!staffDataWanted) return void 0;
    let alive = true;
    if (PREVIEW_BYPASS_AUTH) {
      const salaried = typeof location !== "undefined" && new URLSearchParams(location.search).get("pay") === "annual";
      setPayRates(salaried ? { rates: { ordinary: null, ot15: null, ot2: null }, hasOvertime: false, classification: "", noAward: true, annualSalary: 104000, weekHours: 40, superPct: 12, employmentType: "FULLTIME", leaveLoading: false, superMemberships: [{ fundName: "Panorama Super", memberNumber: "404109910", usi: "90194410365011" }] } : { rates: { ordinary: 30, ot15: 45, ot2: 60 }, hasOvertime: true, classification: "Plumbing and Fire Sprinklers Award 2020", employmentType: "FULLTIME", leaveLoading: true, superPct: 12, superMemberships: [{ fundName: "AustralianSuper", memberNumber: "123456789", usi: "STA0100AU" }] });
      return void 0;
    }
    (async () => {
      try {
        const token = await getApiToken();
        const res = await fetch(`${FLEET_API_URL}/api/xero/pay`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error(xeroFail(res, await res.text()));
        const data = await res.json();
        if (!alive) return;
        if (data.found) {
          setPayRates({ rates: data.rates, hasOvertime: !!data.hasOvertime, classification: data.classification || "", noAward: data.noAward === true, annualSalary: data.annualSalary > 0 ? data.annualSalary : null, weekHours: data.weekHours > 0 ? data.weekHours : null, superPct: data.superPct > 0 ? data.superPct : null, employmentType: data.employmentType || "", leaveLoading: data.leaveLoading === true, leaveLoadingRate: data.leaveLoadingRate > 0 ? data.leaveLoadingRate : null, superSacrifice: data.superSacrifice > 0 ? data.superSacrifice : null, superMemberships: data.superMemberships || [] });
        }
      } catch (e) {
        console.error("Pay rates load failed", e);
      }
    })();
    return () => {
      alive = false;
    };
  }, [staffDataWanted]);
  useEffect(() => {
    if (!staffDataWanted) {
      setXeroMe("loading");
      return void 0;
    }
    let alive = true;
    const apply = (e) => setFileDetails((d) => ({ ...d, name: e.name || d.name, address: e.address, dob: e.dob, mobile: e.mobile, email: e.email, accountName: e.accountName, bsb: e.bsb, accountNumber: e.accountNumber, commenced: e.commenced, preferredName: e.preferredName || "", birthTime: e.birthTime || "", fullName: e.fullName || "", ...(e.title ? { title: e.title } : {}), ...(e.personalEmail ? { personalEmail: e.personalEmail } : {}), ...(e.emName || e.emMobile || e.emEmail || e.emRelationship ? { emName: e.emName, emRelationship: e.emRelationship, emMobile: e.emMobile, emEmail: e.emEmail } : {}) }));
    if (PREVIEW_BYPASS_AUTH) {
      apply(XERO_SAMPLE_STAFF[0]);
      setXeroMe("ok");
      return void 0;
    }
    (async () => {
      try {
        const token = await getApiToken();
        const res = await fetch(`${FLEET_API_URL}/api/xero/me`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error(xeroFail(res, await res.text()));
        const data = await res.json();
        if (!alive) return;
        if (data.found) {
          apply(data.employee);
          setXeroMe("ok");
        } else {
          setXeroMe("failed");
        }
      } catch (e) {
        if (alive) {
          setXeroMe("failed");
        }
      }
    })();
    return () => {
      alive = false;
    };
  }, [staffDataWanted]);
  const [leaveData, setLeaveData] = useState({ items: [], declined: [], balance: null, loaded: false, error: "" });
  const [leaveEditing, setLeaveEditing] = useState(null);
  const [leaveNotice, setLeaveNotice] = useState(null);
  const loadMyLeave = () => leaveApi.me().then(
    (d) => setLeaveData({ items: d.items || [], declined: d.declined || [], balance: d.balance || null, loaded: true, error: "" }),
    (e) => setLeaveData((x) => ({ ...x, loaded: true, error: `Could not read your leave. ${String(e && e.message || e).slice(0, 160)}` }))
  );
  // Leave is read from the database each time the Leave screen opens, and again when a request or change is made.
  useEffect(() => {
    if (auth.signedIn && screen === "leave") loadMyLeave();
  }, [auth.signedIn, screen === "leave", screen === "leave" ? liveTick : 0]);
  // Read once at sign in so the home screen knows whether this person has leave in Xero. No leave balances in Xero, or no payroll record for this login, shows the dotted Leave tile. Until it is known, or if the read fails, the Leave tile stays.
  useEffect(() => {
    if (auth.signedIn) loadMyLeave();
  }, [auth.signedIn]);
  // The email signature reads name, job title and business phone from the person's Entra record.
  useEffect(() => {
    if (!auth.signedIn) return void 0;
    mailApi.signature().then((r) => { if (r && r.ok) MAIL_ME.ent = { first: r.first || "", last: r.last || "", title: r.title || "", phone: r.phone || "" }; }).catch(() => {});
    return void 0;
  }, [auth.signedIn]);
  // Read once at sign in (and again when viewing as someone else) so Timesheets knows whether this person has overtime rates. Ordinary time only means every hour is ordinary.
  const [, setOvertimeTick] = useState(0);
  const viewName = VIEW_AS ? VIEW_AS.name : "";
  const casualNow = !!(payRates && payRates.employmentType === "CASUAL");
  useEffect(() => {
    CASUAL_STAFF = casualNow;
    setOvertimeTick((n) => n + 1);
  }, [casualNow]);
  useEffect(() => {
    if (!auth.signedIn) return void 0;
    let alive = true;
    const apply = (off) => {
      if (!alive) return;
      OVERTIME_OFF = off;
      setOvertimeTick((n) => n + 1);
    };
    if (PREVIEW_BYPASS_AUTH) {
      apply(true);
      return () => { alive = false; };
    }
    profileApi("/api/xero/pay").then((d) => {
      // A working day is 8 hours for everyone except the Plumbing and Fire Sprinklers Award, which is 7.6. The Worker decides which.
      if (d && d.found && d.dayHours > 0) { OWN_DAY_MINS = Math.round(d.dayHours * 60); ORD_MINS = OWN_DAY_MINS; }
      // Whether this person gets public holidays on their timesheet is known from sign in, before any timesheet week is opened.
      setNoPublicHolidays(!!(d && d.found && d.noPublicHolidays === true));
      apply(!!(d && d.found && d.hasOvertime === false));
    }, () => {});
    return () => { alive = false; };
  }, [auth.signedIn, viewName]);
  // Weeks the person has typed into, kept in the database as they go. dirty = changed here and not yet saved.
  const periodDirty = useRef({});
  const periodsRef = useRef({});
  periodsRef.current = periods;
  const [draftSaveFailed, setDraftSaveFailed] = useState(false);
  const flushDrafts = () => {
    const keys = Object.keys(periodDirty.current);
    keys.forEach((k) => {
      const snap = periodsRef.current[k];
      if (!snap) { delete periodDirty.current[k]; return; }
      const stamp = periodDirty.current[k];
      timesheetApi.saveDraft(k, snap).then(() => {
        if (periodDirty.current[k] === stamp) delete periodDirty.current[k];
        if (Object.keys(periodDirty.current).length === 0) setDraftSaveFailed(false);
      }, () => setDraftSaveFailed(true));
    });
  };
  useEffect(() => {
    if (!auth.signedIn || Object.keys(periodDirty.current).length === 0) return void 0;
    const t = setTimeout(flushDrafts, 400);
    return () => clearTimeout(t);
  }, [periods, auth.signedIn]);
  useEffect(() => {
    const onHide = () => { if (document.visibilityState === "hidden") flushDrafts(); };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", flushDrafts);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", flushDrafts);
    };
  }, []);
  // Timesheets are read from Reservoir as soon as the app opens, so the screen is ready before it is tapped. The saved weeks and the history land together, so no week ever moves on screen.
  useEffect(() => {
    if (!auth.signedIn) return void 0;
    let alive = true;
    Promise.allSettled([timesheetApi.drafts(), timesheetApi.me()]).then(([drafts, mine]) => {
      if (!alive) return;
      const weeks = drafts.status === "fulfilled" && drafts.value && Array.isArray(drafts.value.weeks) ? drafts.value.weeks : [];
      if (weeks.length > 0) setPeriods((cur) => {
        const next = { ...cur };
        weeks.forEach((w) => {
          if (w && w.key && w.period && !periodDirty.current[w.key]) next[w.key] = w.period;
        });
        return next;
      });
      if (mine.status === "fulfilled") {
        const d = mine.value;
        const known = !!d && typeof d.filedEnd === "string";
        setXeroSheets({ status: "ok", why: "", filedEnd: known ? d.filedEnd : void 0, items: (Array.isArray(d && d.items) ? d.items : []).map((x) => ({ ...x, filedKnown: known, filed: known && !!d.filedEnd && String(x.end || "").slice(0, 10) <= d.filedEnd })) });
      } else {
        const why = String(mine.reason && mine.reason.message || mine.reason).slice(0, 160);
        setXeroSheets((cur) => cur.status === "ok" ? cur : { status: "failed", items: [], why });
      }
    });
    return () => { alive = false; };
  }, [auth.signedIn, screen === "timesheets", screen === "menu", viewName]);
  // Timesheet notifications and approvals. Read again every 15 seconds and whenever the app comes back to the front.
  const [, setInbox] = useState({ notices: [], mine: [] });
  const [submitState, setSubmitState] = useState({ busy: false, error: "" });
  const loadInbox = () => timesheetApi.inbox().then((d) => {
    if (!d) return;
    setInbox({ notices: Array.isArray(d.notices) ? d.notices : [], mine: Array.isArray(d.mine) ? d.mine : [] });
    setPeriods((cur) => {
      let next = cur;
      (d.mine || []).forEach((m) => {
        const p = cur[m.week] || Object.values(cur).find((x) => isoKeyOf(parseKey(x.key)) === m.week);
        if (p && p.status === "submitted" && p.approval === "pending" && m.status === "sent") {
          if (next === cur) next = { ...cur };
          next[p.key] = { ...p, approval: "sent", xeroStatus: m.xeroStatus || "" };
          periodDirty.current[p.key] = Date.now() + Math.random();
        }
      });
      return next;
    });
  }, () => {});
  useEffect(() => {
    if (!auth.signedIn) return void 0;
    loadInbox();
    return void 0;
  }, [auth.signedIn, liveTick, viewName]);
  // Preview only: sample notices so the Notifications screen can be seen with something on it. The live app starts empty and loads from the database.
  const [notices, setNotices] = useState(PREVIEW_BYPASS_AUTH ? [
    { id: "d3", title: "Request approved", body: "Your Replacement Tools request has been approved.", createdAt: new Date(Date.now() - 3 * 3600e3).toISOString(), todo: false, read: false, link: "makerequest" },
    { id: "d4", title: "Receipt processed", body: "Your receipt from Bunnings was sent to Xero.", createdAt: new Date(Date.now() - 80 * 3600e3).toISOString(), todo: false, read: true },
  ] : []);
  const [mailBox, setMailBox] = useState("");
  const [mailFolder, setMailFolder] = useState("");
  const [mailReload, setMailReload] = useState(0);
  const [, setOffTick] = useState(0);
  useEffect(() => { let live = true; accessApi.mine().then((r) => { if (live) { OFF_TILES = Array.isArray(r && r.off) ? r.off : []; if (r && r.temp && accessLevelOf(r.temp.tier) && !VIEW_AS) ACCESS = accessLevelOf(r.temp.tier); setOffTick((n) => n + 1); } }, () => {}); return () => { live = false; }; }, []);
  const loadNotices = () => PREVIEW_BYPASS_AUTH ? Promise.resolve().then(() => setNotices((c) => [...noticesApi.simList().filter((n) => !c.some((x) => x.id === n.id)), ...c])) : noticesApi.list().then((d) => setNotices(Array.isArray(d && d.notices) ? d.notices : []), () => {});
  useEffect(() => {
    if (!auth.signedIn) return void 0;
    loadNotices();
    return void 0;
  }, [auth.signedIn, liveTick, viewName, screen === "notices"]);
  // What each button on the Notifications screen does. The screen itself is in Part 1 (LbdNotifications); it reads the list and these from lbdNoticesFeed.
  useEffect(() => {
    lbdNoticesFeed(notices, {
      onShow: loadNotices,
      onOpen: (link) => openPushRef.current(link, ""),
      onRead: (n) => noticesApi.read(n.id).then(() => setNotices((c) => c.map((x) => x.id === n.id ? { ...x, read: true } : x)), () => {}),
      onDelete: (n) => { setNotices((c) => c.filter((x) => x.id !== n.id)); noticesApi.remove(n.id).catch(() => loadNotices()); },
      onDone: (n) => PREVIEW_BYPASS_AUTH ? setNotices((c) => c.map((x) => x.id === n.id ? { ...x, done: true, doneBy: "Tayler" } : x)) : noticesApi.done(n.id).then(loadNotices, () => {}),
      onViewPhoto: (n) => openCardPhoto(n.data.photo, `${n.data.label}, ${String(n.data.name || "").split(" ")[0]}`).catch(() => {}),
      onReset: (n, note) => noticesApi.resetCard(n, note).then(loadNotices, (e) => console.error("Reset failed", e))
    });
  });
  // A declined leave request raises a notice. The person has to acknowledge it before carrying on, and then lands on their leave screen.
  const leaveDeclined = notices.find((n) => n.kind === "leavedecline" && !n.read);
  const ackLeaveDeclined = () => {
    if (!leaveDeclined) return;
    const id = leaveDeclined.id;
    setNotices((c) => c.map((x) => x.id === id ? { ...x, read: true } : x));
    noticesApi.read(id).then(() => {}, () => {});
    setScreen("leave");
  };
  // Summer hours: everyone has to acknowledge the start date and hours before carrying on. They stay on the screen they were on.
  const summerNotice = notices.find((n) => n.kind === "summerhours" && !n.read);
  const ackSummer = () => {
    if (!summerNotice) return;
    const id = summerNotice.id;
    setNotices((c) => c.map((x) => x.id === id ? { ...x, read: true } : x));
    noticesApi.read(id).then(() => {}, () => {});
  };
  const inboxUnread = notices.filter((n) => n.todo ? !n.done : !n.read).length;
  const submitPeriod = async () => {
    const key = activeKey;
    const p = periods[key];
    if (!p) return;
    setSubmitState({ busy: true, error: "" });
    try {
      let res = { state: "sent", xeroStatus: "", note: "" };
      if (!PREVIEW_BYPASS_AUTH) res = await timesheetApi.submit(isoKeyOf(parseKey(key)), periodXeroDays(p), Array.from({ length: 7 }, (_, i) => (p.days[i] && p.days[i].type) || "work"));
      periodDirty.current[key] = Date.now() + Math.random();
      setPeriods((cur) => ({ ...cur, [key]: { ...cur[key], status: "submitted", submittedAt: new Date().toISOString(), approval: res.state === "pending" ? "pending" : "sent", xeroStatus: res.xeroStatus || "", note: res.note || "" } }));
      setSubmitState({ busy: false, error: "" });
    } catch (e) {
      setSubmitState({ busy: false, error: String(e && e.message || e) });
    }
  };
  const leaveAvailable = !(leaveData.loaded && !leaveData.error && leaveData.balance && (leaveData.balance.found === false || leaveData.balance.hasLeave === false));
  const [fleet, setFleetState] = useState([]);
  const fleetRef = useRef([]);
  const fleetBusy = useRef(0);
  const fleetTouched = useRef(0);
  const fleetQuiet = () => fleetBusy.current === 0 && Date.now() - fleetTouched.current > 4000;
  const loadFleet = (force) => {
    if (!force && !fleetQuiet()) return Promise.resolve();
    return fleetLoad().then((list) => {
      if (!force && !fleetQuiet()) return;
      if (!force && JSON.stringify(list) === JSON.stringify(fleetRef.current)) return;
      fleetRef.current = list;
      setFleetState(list);
    }).catch((e) => console.error("Fleet load failed", e));
  };
  // Live refresh: the app reads again every 60 seconds while it is open and on screen, and the moment it comes back to the front.
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !auth.signedIn) return void 0;
    const bump = () => {
      if (!rsvFront()) return;
      setLiveTick((n) => n + 1);
      liveSubs.forEach((f) => f());
    };
    const timer = setInterval(bump, 60000);
    document.addEventListener("visibilitychange", bump);
    window.addEventListener("focus", bump);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", bump);
      window.removeEventListener("focus", bump);
    };
  }, [auth.signedIn]);
  useEffect(() => {
    if (auth.signedIn) loadFleet();
  }, [liveTick]);
  const setFleet = (change) => {
    const prev = fleetRef.current;
    const next = typeof change === "function" ? change(prev) : change;
    fleetRef.current = next;
    fleetTouched.current = Date.now();
    setFleetState(next);
    next.forEach((item) => {
      const before = prev.find((p) => p.id === item.id);
      if (before !== item) {
        fleetBusy.current += 1;
        fleetSave(item, before).then(() => { fleetBusy.current -= 1; }, (e) => {
          fleetBusy.current -= 1;
          console.error("Fleet save failed", e);
          loadFleet(true);
        });
      }
    });
  };
  const [requests, setRequests] = useState(() => PREVIEW_BYPASS_AUTH ? previewReceipts : []);
  useEffect(() => { if (PREVIEW_BYPASS_AUTH) previewReceipts.splice(0, previewReceipts.length, ...requests.filter((r) => r.kind === "receipt")); }, [requests]);
  const [reportItem, setReportItem] = useState("");
  const [reportJustSubmitted, setReportJustSubmitted] = useState(false);
  const appRootBack = useRef(() => setConfirmOut(true)).current;
  const goHome = appRoot ? appRootBack : () => setScreen(homeScreen);
  const goHomeRef = useRef(goHome);
  goHomeRef.current = goHome;
  useEffect(() => {
    // After a tap on the sleep screen the app returns to the Team Home Screen.
    const h = () => {
      // Weir Mail stays where it is after waking. Only Reservoir goes back to its home screen.
      if (!appRoot) goHomeRef.current();
    };
    window.addEventListener("reservoir-unlocked", h);
    return () => window.removeEventListener("reservoir-unlocked", h);
  }, []);
  const applyProfileValues = (who, values) => {
    const picked = profilePick(values);
    UPPER_KEYS.forEach((k) => { if (typeof picked[k] === "string") picked[k] = picked[k].toUpperCase(); });
    if (!Object.keys(picked).length) return;
    setStaff((list) => list.map((x) => normName(x.name) === normName(who) ? { ...x, ...picked } : x));
  };
  const markProcessed = (r) => setRequests((list) => list.map((x) => x.id === r.id ? { ...x, status: "processed", doneDate: nowStamp(), seen: false } : x));
  const processDetails = (r) => {
    const showHere = () => {
      const mine = PREVIEW_BYPASS_AUTH ? r.by === SIGNED_IN_AS : r.byName && normName(r.byName) === normName(SEED_USER_NAME);
      if (mine) setFileDetails((d) => {
        const v = { ...r.values };
        UPPER_KEYS.forEach((k) => { if (typeof v[k] === "string") v[k] = v[k].toUpperCase(); });
        return { ...d, ...v };
      });
      applyProfileValues(r.byName || r.by, r.values || {});
      markProcessed(r);
    };
    if (PREVIEW_BYPASS_AUTH || !r.server) {
      showHere();
      return Promise.resolve();
    }
    // Live: the Worker writes the values into the database first. Only then does the screen change.
    return profileApi(`/api/profile/requests/${encodeURIComponent(r.id)}/process`, { method: "POST" }).then(() => showHere());
  };
  const processPpe = (r, status) => {
    const apply = (order) => setRequests((list) => list.map((x) => x.id === r.id ? { ...x, ...order } : x));
    if (PREVIEW_BYPASS_AUTH || !r.server) {
      const res = ppeSimCall(`/api/ppe/orders/${r.id}/status`, { method: "POST", body: JSON.stringify({ status }) });
      if (res && res.order) {
        apply(res.order);
      }
      return Promise.resolve();
    }
    return profileApi(`/api/ppe/orders/${encodeURIComponent(r.id)}/status`, { method: "POST", body: JSON.stringify({ status }) }).then((res) => { if (res && res.order) apply(res.order); });
  };
  const saveCard = async ({ card, values }) => {
    if (PREVIEW_BYPASS_AUTH) {
      setFileDetails((d) => ({ ...d, ...values }));
      const label = { plumbReg: "Plumbing Registration", driver: "Driver Licence", truck: "Truck Licence", forklift: "Forklift Licence", excavator: "Excavator Licence" }[card];
      noticeSim.list = [{ id: `n${Date.now()}`, kind: "card", title: `${SIGNED_IN_AS} updated their ${label}`, body: Object.values(values).filter((v) => !String(v).startsWith("data:")).join(". "), todo: true, done: false, read: false, link: "", data: { card, label, email: "tayler@preview", name: SIGNED_IN_AS, photo: values[`${card}Copy`] || "" }, by: SIGNED_IN_AS, createdAt: new Date().toISOString(), office: true }, ...noticeSim.list];
      loadNotices();
      return;
    }
    const res = await profileApi("/api/profile/card", { method: "POST", body: JSON.stringify({ card, values }) });
    if (res && res.profile) setFileDetails((d) => ({ ...d, ...profilePick(res.profile) }));
    loadNotices();
  };
  const submitDetails = (r) => {
    if (PREVIEW_BYPASS_AUTH) {
      setRequests((list) => [r, ...list]);
      return Promise.resolve();
    }
    return profileApi("/api/profile/requests", { method: "POST", body: JSON.stringify({ section: r.section, sectionTitle: r.sectionTitle, fields: r.fields, values: r.values, text: r.text }) })
      .then((res) => setRequests((list) => [res.request, ...list.filter((x) => x.id !== res.request.id)]));
  };
  const profileScreen = [CID.finance, CID.culture].includes(screen) ? screen : "other";
  const requestsLive = !!hasAccess("Access2");
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !auth.signedIn) return void 0;
    let alive = true;
    (async () => {
      try {
        const mine = await profileApi("/api/profile");
        if (alive && mine.found && mine.profile) {
          const picked = profilePick(mine.profile);
          setFileDetails((d) => ({ ...d, ...picked }));
          setStaff((list) => list.map((x) => normName(x.name) === normName(SEED_USER_NAME) ? { ...x, ...picked } : x));
        }
      } catch (e) { console.error("Profile load failed", e); }
      try {
        if (hasAccess("Access2")) {
          const all = await profileApi("/api/profile/all");
          if (alive) setStaff((list) => list.map((x) => {
            const row = (all.people || []).find((q) => normName(q.name) === normName(x.name));
            return row ? { ...x, ...profilePick(row) } : x;
          }));
        }
      } catch (e) { console.error("Staff profile load failed", e); }
      try {
        const reqs = await profileApi("/api/profile/requests");
        if (alive) setRequests((list) => [...(reqs.requests || []), ...list.filter((x) => !(x.kind === "detailschange" && x.server))]);
      } catch (e) { console.error("Profile requests load failed", e); }
    })();
    return () => { alive = false; };
  }, [auth.signedIn, profileScreen, requestsLive ? liveTick : 0]);
  // Whether a pay run is waiting to be ticked off. Read on every screen, because the Finance menu line depends on it.
  const [corePay, setCorePay] = useState(null);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !auth.signedIn || !hasAccess("Access1")) return void 0;
    let alive = true;
    profileApi("/api/support/payroll").then((j) => { if (alive) setCorePay(j && j.ok ? j : { ok: false }); }, () => { if (alive) setCorePay({ ok: false }); });
    return () => { alive = false; };
  }, [auth.signedIn, liveTick]);
  // The receipt history, read from the server when the Receipts or Team Requests screen opens, and again on each live refresh while it stays open.
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !auth.signedIn || !(hasAccess("Access2") || screen === "receipts")) return void 0;
    let alive = true;
    profileApi("/api/receipt-records").then((d) => {
      if (!alive) return;
      const mine = d.receipts || [];
      const ids = new Set(mine.map((x) => x.id));
      setRequests((list) => [...mine, ...list.filter((x) => x.kind !== "receipt" || !x.server && !ids.has(x.id))]);
    }, (e) => console.error("Receipt history load failed", e));
    return () => { alive = false; };
  }, [auth.signedIn, hasAccess("Access2") ? "all" : screen, hasAccess("Access2") || screen === "receipts" ? liveTick : 0]);
  // General requests (fuel card, tools, test and tag) are kept on the server. They are read when the home, Requests or Team Requests screen opens, and any change made here is sent up.
  const reqSyncRef = useRef({});
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !auth.signedIn || !hasAccess("Access2") && !["menu", "makerequest"].includes(screen)) return void 0;
    let alive = true;
    profileApi("/api/requests").then((d) => {
      if (!alive) return;
      const got = d.requests || [];
      const ids = new Set(got.map((x) => x.id));
      const next = {};
      got.forEach((x) => { next[x.id] = JSON.stringify(x); });
      Object.keys(reqSyncRef.current).forEach((id) => { if (!ids.has(id) && reqSyncRef.current[id] === "pending") next[id] = "pending"; });
      reqSyncRef.current = next;
      setRequests((list) => [...got, ...list.filter((x) => x.kind !== "request" || !ids.has(x.id) && !x.server)]);
    }, (e) => console.error("Requests load failed", e));
    return () => { alive = false; };
  }, [auth.signedIn, hasAccess("Access2") ? "all" : screen, hasAccess("Access2") || ["menu", "makerequest"].includes(screen) ? liveTick : 0]);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !auth.signedIn) return;
    const seen = reqSyncRef.current;
    const mine = requests.filter((r) => r.kind === "request");
    const present = new Set(mine.map((r) => r.id));
    mine.forEach((r) => {
      const j = JSON.stringify(r);
      if (seen[r.id] === j) return;
      seen[r.id] = j;
      profileApi("/api/requests", { method: "POST", body: JSON.stringify(r) }).catch((e) => { delete seen[r.id]; console.error("Request save failed", e); try { window.alert(`A change to a request did not save to the server. ${String(e && e.message || e).slice(0, 160)}`); } catch (er) { /* no alert here */ } });
    });
    Object.keys(seen).forEach((id) => {
      if (present.has(id)) return;
      delete seen[id];
      profileApi(`/api/requests/${encodeURIComponent(id)}`, { method: "DELETE" }).catch(() => {});
    });
  }, [requests, auth.signedIn]);
  // The office sees every PPE order, read for Team Requests on Workplace Culture. Others see only their own, on the PPE screen.
  useEffect(() => {
    if (!auth.signedIn || !hasAccess("Access2") || screen !== CID.culture) return void 0;
    let alive = true;
    (async () => {
      try {
        const p = PREVIEW_BYPASS_AUTH ? { orders: ppeSim.orders.slice() } : await profileApi("/api/ppe/orders");
        if (alive) setRequests((list) => [...(p.orders || []), ...list.filter((x) => x.kind !== "ppe")]);
      } catch (e) { console.error("PPE orders load failed", e); }
    })();
    return () => { alive = false; };
  }, [auth.signedIn, screen, screen === CID.culture ? liveTick : 0]);
  // The office sees leave waiting on them. Read from the database on every screen, because the Workplace Culture menu line depends on it.
  const loadOfficeLeave = () => leaveApi.office().then((d) => {
    setRequests((list) => [...leaveOfficeRequests(d), ...list.filter((x) => !(x.server && LEAVE_REQUEST_KINDS.includes(x.kind)))]);
  }, (e) => console.error("Leave load failed", e));
  useEffect(() => {
    if (!auth.signedIn || !hasAccess("Access2")) return void 0;
    loadOfficeLeave();
    return void 0;
  }, [auth.signedIn, screen, liveTick]);
  // Job title is read from DFP's own table (dfp_xero): the signed in person's own at sign in, and for directors the whole team when the Staff screen is opened.
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !auth.signedIn) return void 0;
    let alive = true;
    (async () => {
      try {
        const token = await getApiToken();
        const res = await fetch(`${FLEET_API_URL}/api/xero/me`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) return;
        const data = await res.json();
        if (alive && data.found && data.employee && data.employee.title) {
          const t = data.employee.title;
          setFileDetails((d) => ({ ...d, title: t }));
          setStaff((list) => list.map((x) => normName(x.name) === normName(SEED_USER_NAME) ? { ...x, title: t } : x));
        }
      } catch (e) { console.error("Job title load failed", e); }
    })();
    return () => { alive = false; };
  }, [auth.signedIn]);
  const [, setNamesTick] = useState(0);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !auth.signedIn) return void 0;
    let alive = true;
    (async () => {
      try {
        const res = await polFetch("/api/names");
        const data = await res.json();
        if (alive) {
          PREFERRED_NAMES = Array.isArray(data.names) ? data.names : [];
          setNamesTick((t) => t + 1);
        }
      } catch (e) { console.error("Preferred names load failed", e); }
    })();
    return () => { alive = false; };
  }, [auth.signedIn]);
  const fleetAddrDone = useRef(false);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !auth.signedIn) return void 0;
    if (screen !== CID.boardroom) return void 0;
    if (fleetAddrDone.current) return void 0;
    fleetAddrDone.current = true;
    let alive = true;
    (async () => {
      try {
        const token = await getApiToken();
        const res = await fetch(`${FLEET_API_URL}/api/fleet-addresses`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) {
          if (res.status !== 403) fleetAddrDone.current = false;
          return;
        }
        const rows = (await res.json()).people || [];
        if (alive) setStaff((list) => list.map((x) => {
          const row = rows.find((q) => {
            const parts = String(q.name || "").trim().split(/\s+/);
            const alt = q.preferredName && parts.length > 1 ? `${q.preferredName} ${parts[parts.length - 1]}` : "";
            return normName(q.name) === normName(x.name) || (alt && normName(alt) === normName(x.name));
          });
          return row ? { ...x, ...row.address ? { address: row.address } : {}, mobile: row.mobile || x.mobile || "", personalEmail: row.personalEmail || "", emName: row.emName || "", emRelationship: row.emRelationship || "", emMobile: row.emMobile || "", emEmail: row.emEmail || "" } : x;
        }));
      } catch (e) { fleetAddrDone.current = false; console.error("Driver addresses load failed", e); }
    })();
    return () => { alive = false; };
  }, [auth.signedIn, screen]);
  const openNotices = () => {
    if (lbdNoticesToggle()) return;
    setScreen("notices");
  };
  // Opening a request clears the notices that pointed to that screen.
  const seenLink = (link) => {
    const ids = notices.filter((n) => !n.todo && !n.read && n.link === link).map((n) => n.id);
    if (!ids.length) return;
    setNotices((c) => c.map((x) => ids.includes(x.id) ? { ...x, read: true } : x));
    ids.forEach((id) => noticesApi.read(id).then(() => {}, () => {}));
  };
  const openNoticesRef = useRef(openNotices);
  openNoticesRef.current = openNotices;
  // A tapped push opens the screen it is about. Anything without a screen opens the notices list.
  const openPushRef = useRef(null);
  // One place decides where a notice link goes, for a tap on the list and a tap on a push. A link that cannot be opened (no such screen, or no access) opens the notices list instead of a blank screen.
  const goNotice = (link, box) => {
    const L = String(link || "");
    const mm = /^emailbox(?::([a-z0-9]+))?(?::([a-z]+))?$/.exec(L);
    // On the phone a mail notice opens the Email screen.
    if (mm && !desktop) { phonePick("email"); return; }
    if (mm) { const bx = mm[1] || (/^[a-z0-9]{1,20}$/.test(String(box || "")) ? box : ""); if (bx) { setMailBox(bx); setMailFolder(mm[2] || ""); setMailReload((n) => n + 1); setScreen("emailbox"); return; } openNotices(); return; }
    if (L === "teamrequests" && hasAccess("Access1")) { openAt(CID.culture, "requests"); return; }
    if (L === "incentives" && hasAccess("Access1")) { openAt(CID.boardroom, "incentives"); return; }
    if (L === "profile") { phonePick("profile"); return; }
    // A new task notice opens that task on the phone. A computer has no phone task list, so it opens the notices.
    if (/^task:[A-Za-z0-9_-]{1,35}$/.test(L)) { if (!desktop) phonePick("tasks:" + L.slice(5)); else openNotices(); return; }
    const sc = L;
    const gated = { teamrequests: hasAccess("Access1"), incentives: hasAccess("Access1") };
    if (!/^[a-z]+$/.test(sc) || sc === "notices" || sc === "policies" || sc === "handbook" || (sc in gated && !gated[sc])) { openNotices(); return; }
    setMailFolder("");
    setScreen(sc);
  };
  openPushRef.current = (where, box) => goNotice(where, box);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !auth.signedIn) return void 0;
    try {
      const q = new URLSearchParams(window.location.search);
      let want = q.get("open");
      let wantBox = q.get("box") || "";
      // An update can reload the app a moment after a tapped notification opens it, so the target is kept for a few seconds and used again after the reload.
      if (want) { try { sessionStorage.setItem("reservoirOpen", JSON.stringify({ want, wantBox, at: Date.now() })); } catch (e) { } }
      else { try { const k = JSON.parse(sessionStorage.getItem("reservoirOpen") || "null"); if (k && Date.now() - k.at < 15000) { want = k.want; wantBox = k.wantBox || ""; } } catch (e) { } }
      if (want) {
        window.history.replaceState(null, "", window.location.pathname);
        openPushRef.current(want, wantBox);
        setTimeout(() => { try { sessionStorage.removeItem("reservoirOpen"); } catch (e) { } }, 8000);
      }
    } catch (e) {
    }
    if (!("serviceWorker" in navigator)) return void 0;
    const onMsg = (ev) => { if (ev.data && ev.data.type === "push-open") openPushRef.current(ev.data.open, ev.data.box); };
    navigator.serviceWorker.addEventListener("message", onMsg);
    return () => navigator.serviceWorker.removeEventListener("message", onMsg);
  }, [auth.signedIn]);
  const pickWeek = (monday) => {
    const key = keyOf(monday);
    setSubmitState({ busy: false, error: "" });
    if (!periods[key]) {
      setPeriods({
        ...periods,
        [key]: {
          key,
          status: "draft",
          days: newDays(monday)
        }
      });
    }
    Object.assign(periodScroll, { key: "", top: 0 });
    setActiveKey(key);
    setScreen("period");
  };
  const updatePeriod = (changes) => {
    periodDirty.current[activeKey] = Date.now() + Math.random();
    setPeriods({ ...periods, [activeKey]: { ...periods[activeKey], ...changes } });
  };
  const updateDay = (index, fn) => updatePeriod({
    days: periods[activeKey].days.map((d, i) => i === index ? fn(d) : d)
  });
  const openAddTime = (day) => {
    if (periods[activeKey].days[day].type !== "work") {
      updateDay(day, (d) => ({
        ...d,
        type: "work"
      }));
    }
    setEntryDraft({
      day,
      id: null,
      start: bizMinutes(BIZ_HOURS.start, DEFAULT_START),
      end: bizMinutes(BIZ_HOURS.end, DEFAULT_END),
      field: null
    });
    setScreen("entry");
  };
  const openEditEntry = (day, e) => {
    setEntryDraft({
      day,
      id: e.id,
      start: e.start,
      end: e.end,
      field: null
    });
    setScreen("entry");
  };
  const saveEntry = (override) => {
    const draftNow = override || entryDraft;
    const dayIndex = draftNow.day;
    const current = periods[activeKey].days[dayIndex];
    const editId = draftNow.id || (current.type === "work" && current.entries[0] ? current.entries[0].id : null);
    const nextDay = editId ? {
      ...current,
      entries: current.entries.map(
        (x) => x.id === editId ? { ...x, start: draftNow.start, end: draftNow.end } : x
      )
    } : {
      ...current,
      entries: [
        ...current.entries,
        {
          id: `${Date.now()}-${Math.random()}`,
          start: draftNow.start,
          end: draftNow.end
        }
      ],
      breakMins: hoursOnly() ? 0 : current.entries.length === 0 ? AUTO_BREAK : current.breakMins
    };
    updatePeriod({
      days: periods[activeKey].days.map((d, i) => i === dayIndex ? nextDay : d)
    });
    setScreen("period");
  };
  const pickDayType = (day, typeId) => updateDay(day, (d) => ({
    ...d,
    type: typeId,
    entries: [],
    breakMins: 0
  }));
  // The phone footer on a screen the core owns (the Timesheets week): Email opens the personal mail, every other icon returns to the phone app on its own screen.
  const isApprentice = (fileDetails.title || (staff.find((p) => p.name === SEED_USER_NAME) || {}).title || "").toLowerCase().includes("apprentice");
  // What the Profile and Contract screens show, and how a Profile change is saved. The phone Profile uses the same three.
  const profileDetails = (() => { const sup = payRates && payRates.superMemberships && payRates.superMemberships[0] || null; return { ...fileDetails, classification: payRates ? payRates.classification || "" : "", superFund: sup ? shortFundName(sup.fundName) : fileDetails.superFund || "", superMember: sup ? sup.memberNumber : fileDetails.superMember || "", superUsi: sup ? sup.usi : fileDetails.superUsi || "" }; })();
  const contractDetails = { ...fileDetails, employmentBasis: payRates && payRates.employmentType ? EMPLOYMENT_BASIS[payRates.employmentType] || properCase(payRates.employmentType) : "", title: fileDetails.title || (staff.find((p) => p.name === SEED_USER_NAME) || {}).title || "" };
  const saveDirectDetails = async (vals) => {
      if (vals.birthTime !== void 0) {
        const v = vals.birthTime;
        if (!PREVIEW_BYPASS_AUTH) await polFetch("/api/xero/staff/birthtime", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: fileDetails.email, birthTime: v }) });
        setFileDetails((d) => ({ ...d, birthTime: v }));
      }
      const sizes = {};
      ["polo", "jumper", "jacket"].forEach((k) => { if (vals[k] !== void 0) sizes[k] = vals[k]; });
      if (Object.keys(sizes).length) {
        if (!PREVIEW_BYPASS_AUTH) {
          const token = await getApiToken();
          const res = await fetch(`${FLEET_API_URL}/api/profile/sizes`, { method: "PUT", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify(sizes) });
          if (!res.ok) throw new Error(xeroFail(res, await res.text()));
        }
        setFileDetails((d) => ({ ...d, ...sizes }));
      }
  };
  const phoneProfile = { details: profileDetails, contract: contractDetails, pay: payRates, hasLeave: leaveAvailable, requests, onSubmit: submitDetails, onSaveDirect: saveDirectDetails, onSaveCard: saveCard, jobTitle: fileDetails.title || "" };
  // What a phone Dashboard tile opens.
  const phoneTile = (id) => {
    if (id === "vehiclereport") setScreen("vehiclefleet");
    else if (["timesheets", "makerequest", "leave", "myincentives", "myemail", "receipts", "ppe"].includes(id)) setScreen(id);
  };
  const phonePick = (id) => {
    if (id === "email") { setScreen("myemail"); return; }
    setPhoneStart(id === "home" ? "" : id);
    setHomeScreen(desktop ? CID.phone : "menu");
    setScreen(desktop ? CID.phone : "menu");
  };
  // After the phone is turned, iOS can leave the page's touch map stuck on the old shape, so the header and footer stop answering. Settle the page again once the turn is finished.
  useEffect(() => {
    let timers = [];
    const settle = () => {
      timers.forEach(clearTimeout);
      timers = [120, 450, 1000].map((ms) => setTimeout(() => {
        try {
          const root = document.querySelector(".dfp-root");
          if (document.activeElement && document.activeElement.blur && document.activeElement !== document.body) document.activeElement.blur();
          window.scrollTo(0, 0);
          if (root) {
            root.style.transform = "translateZ(0)";
            void root.offsetHeight;
            root.style.transform = "";
          }
          window.dispatchEvent(new Event("resize"));
        } catch (e) { /* nothing to settle */ }
      }, ms));
    };
    window.addEventListener("orientationchange", settle);
    const mq = window.matchMedia ? window.matchMedia("(orientation: landscape)") : null;
    if (mq && mq.addEventListener) mq.addEventListener("change", settle);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("orientationchange", settle);
      if (mq && mq.removeEventListener) mq.removeEventListener("change", settle);
    };
  }, []);
  LBD_TILE_BADGES = hasAccess("Access2") || hasAccess("Access1") ? lbdTileBadges(requests, lbdPayDue(corePay), holPending, fleet) : {};
  DEPT_ALERT = hasAccess("Access2") ? { [CID.finance]: lbdBadgeTotal(LBD_TILE_BADGES[CID.finance]), [CID.culture]: lbdBadgeTotal(LBD_TILE_BADGES[CID.culture]) } : {};
  DEPT_SINCE = hasAccess("Access2") ? { [CID.finance]: lbdFinanceOldest(requests, corePay, lbdPayDue(corePay)), [CID.culture]: lbdEarliestStamp(lbdTeamWaiting(requests, fleet)) } : {};
  return { phoneTile, EmailBox, noticeSim, noticesApi, leaveOfficeRequests, LEAVE_REQUEST_KINDS, EMPLOYMENT_BASIS, openExternal, PROFILE_KEYS, UPPER_KEYS, profilePick, liveSeed, fileSeed, requesterAlerts, vehicleDriverAlerts, previewReceipts, PersonalHome, PF, xeroBack, holPending, setHolPending, holReload, screen, setScreen, appOnly, appRoot, liveTick, setLiveTick, docView, setDocView, viewerCount, closeDocView, docDesk, periods, setPeriods, xeroSheets, setXeroSheets, xeroSheetSel, setXeroSheetSel, activeKey, setActiveKey, entryDraft, setEntryDraft, company, staff, setStaff, homeScreen, setHomeScreen, phoneStart, setPhoneStart, openPane, setOpenPane, openAt, paneFor, clock, setClock, fileDetails, setFileDetails, tagWide, phoneProfileOpen, setPhoneProfileOpen, staffDataWanted, xeroMe, setXeroMe, payRates, setPayRates, leaveData, setLeaveData, leaveEditing, setLeaveEditing, leaveNotice, setLeaveNotice, loadMyLeave, setOvertimeTick, viewName, casualNow, periodDirty, periodsRef, draftSaveFailed, setDraftSaveFailed, flushDrafts, setInbox, submitState, setSubmitState, loadInbox, notices, setNotices, mailBox, setMailBox, mailFolder, setMailFolder, mailReload, setMailReload, setOffTick, loadNotices, leaveDeclined, ackLeaveDeclined, summerNotice, ackSummer, inboxUnread, submitPeriod, leaveAvailable, fleet, setFleetState, fleetRef, fleetBusy, fleetTouched, fleetQuiet, loadFleet, setFleet, requests, setRequests, reportItem, setReportItem, reportJustSubmitted, setReportJustSubmitted, appRootBack, goHome, goHomeRef, applyProfileValues, markProcessed, processDetails, processPpe, saveCard, submitDetails, profileScreen, requestsLive, corePay, setCorePay, reqSyncRef, loadOfficeLeave, setNamesTick, fleetAddrDone, openNotices, seenLink, openNoticesRef, openPushRef, goNotice, pickWeek, updatePeriod, updateDay, openAddTime, openEditEntry, saveEntry, pickDayType, isApprentice, profileDetails, contractDetails, saveDirectDetails, phoneProfile, phonePick, landscapeNow, desktop, confirmOut, setConfirmOut };
}

// =====================================================================================================
// PHONE SCREEN SWITCHING. Which phone screen shows.
// =====================================================================================================
export function phoneScreen(app) {
  const { phoneTile, requesterAlerts, vehicleDriverAlerts, screen, setScreen, periods, xeroSheets, xeroSheetSel, setXeroSheetSel, activeKey, entryDraft, setEntryDraft, staff, setHomeScreen, phoneStart, setPhoneStart, clock, setPhoneProfileOpen, leaveData, setLeaveData, leaveEditing, setLeaveEditing, leaveNotice, setLeaveNotice, loadMyLeave, draftSaveFailed, submitState, notices, inboxUnread, submitPeriod, leaveAvailable, fleet, setFleet, requests, setRequests, reportItem, setReportItem, reportJustSubmitted, setReportJustSubmitted, goHome, openNotices, seenLink, pickWeek, openAddTime, openEditEntry, saveEntry, pickDayType, isApprentice, phoneProfile, phonePick, desktop } = app;
  if (screen === "signin") {
    return jsx(SignInScreen, { onSignIn: startSignIn });
  }
  if (screen === "menu" && !desktop) {
    return jsx(LoadedComponent, { name: "phone", exportName: "BusinessPhone", props: { onPick: (id) => {
    setHomeScreen("menu");
    phoneTile(id);
  }, unread: inboxUnread, onBell: openNotices, counts: { vehiclereport: vehicleDriverAlerts(fleet, staff), makerequest: requesterAlerts(requests), timesheets: timesheetsDue(periods, clock) }, hasLeave: leaveAvailable, profile: phoneProfile, onProfileView: setPhoneProfileOpen, startView: phoneStart, onStarted: () => setPhoneStart("") } });
  }
  if (screen === "receipts") {
    return jsx(LoadedComponent, { name: "phone", exportName: "PhoneReceipts", props: {
    frame: { unread: inboxUnread, onBell: openNotices, onPick: phonePick },
    requests,
    onSubmit: (r) => setRequests((list) => [r, ...list]),
    onBack: goHome
  } });
  }
  if (screen === "makerequest") {
    return jsx(LoadedComponent, { name: "phone", exportName: "PhoneRequests", props: {
    frame: { unread: inboxUnread, onBell: openNotices, onPick: phonePick },
    requests,
    setRequests,
    fleet,
    staff,
    onBack: goHome,
    onSeen: () => seenLink("makerequest")
  } });
  }
  if (screen === "ppe") {
    return jsx(LoadedComponent, { name: "phone", exportName: "PhonePpe", props: {
    frame: { unread: inboxUnread, onBell: openNotices, onPick: phonePick },
    onBack: goHome
  } });
  }
  if (screen === "vehiclefleet" || screen === "vehiclehistory") {
    return jsx(LoadedComponent, { name: "phone", exportName: "PhoneVehicles", props: {
    frame: { unread: inboxUnread, onBell: openNotices, onPick: phonePick },
    fleet,
    setFleet,
    itemId: reportItem,
    canEdit: EDIT_ACCESS.includes(SIGNED_IN_AS),
    justSubmitted: reportJustSubmitted,
    onDismissSubmitted: () => setReportJustSubmitted(false),
    staff,
    onPick: (id) => {
      setReportItem(id);
      setReportJustSubmitted(false);
      setScreen("vehiclehistory");
    },
    onReport: (id) => {
      setReportItem(id);
      setReportJustSubmitted(false);
      setScreen("vehiclereport");
    }
  } });
  }
  if (screen === "vehiclereport") {
    return jsx(LoadedComponent, { name: "phone", exportName: "PhoneVehicleReport", props: {
    frame: { unread: inboxUnread, onBell: openNotices, onPick: phonePick },
    initialItemId: reportItem,
    onSubmit: (fid, subject, text, photos) => {
      setFleet((list) => list.map((x) => x.id === fid ? { ...x, repairs: [{ id: `r${Date.now()}`, subject, text, photos: (photos || []).map((p) => ({ name: p.file.name, thumb: p.thumb, view: p.view })), status: "pending", kind: "", notes: [], confirmed: false, officeAlert: false, driverAlert: false, by: SIGNED_IN_AS, date: nowStamp(), doneDate: "" }, ...x.repairs || []] } : x));
      setReportJustSubmitted(true);
      setScreen("vehiclehistory");
    },
    onBack: () => setScreen("vehiclehistory")
  } });
  }
  if (screen === "timesheets") {
    return jsx(LoadedComponent, { name: "phone", exportName: "PhoneTimesheets", props: {
    frame: { unread: inboxUnread, onBell: openNotices, onPick: phonePick },
    periods,
    onBack: goHome,
    onOpen: pickWeek,
    xero: xeroSheets,
    onOpenXero: (id) => {
      setXeroSheetSel(id);
      setScreen("xerosheet");
    }
  } });
  }
  if (screen === "notices") {
    return jsx(LoadedComponent, { name: "phone", exportName: "PhoneNotifications", props: {
    frame: { unread: inboxUnread, onBell: openNotices, onPick: phonePick }
  } });
  }
  if (screen === "myincentives") {
    return jsx(LoadedComponent, { name: "phone", exportName: "PhoneIncentives", props: {
    frame: { unread: inboxUnread, onBell: openNotices, onPick: phonePick },
    onBack: goHome
  } });
  }
  if (screen === "myemail") {
    return jsx(LoadedComponent, { name: "phone", exportName: "PhoneEmail", props: { frame: { onPick: phonePick } } });
  }
  if (screen === "xerosheet" && xeroSheets.items.find((t) => t.id === xeroSheetSel)) {
    return jsx(LoadedComponent, { name: "phone", exportName: "PhoneXeroSheet", props: { frame: { unread: inboxUnread, onBell: openNotices, onPick: phonePick }, sheet: xeroSheets.items.find((t) => t.id === xeroSheetSel), onBack: () => setScreen("timesheets") } });
  }
  if (screen === "drivertools") {
    return jsx(LoadedComponent, { name: "phone", exportName: "PhoneDriverTools", props: {
    frame: { unread: inboxUnread, onBell: openNotices, onPick: phonePick },
    onBack: goHome
  } });
  }
  if (screen === "leave") {
    return jsx(LoadedComponent, { name: "phone", exportName: "PhoneLeave", props: {
    frame: { unread: inboxUnread, onBell: openNotices, onPick: phonePick },
    leave: leaveData.items,
    declined: leaveData.declined || [],
    balance: leaveData.balance,
    loaded: leaveData.loaded,
    error: leaveData.error,
    notice: leaveNotice,
    onDismissNotice: () => setLeaveNotice(null),
    onBack: goHome,
    onRequest: () => {
      setLeaveEditing(null);
      setScreen("leaverequest");
    },
    onEdit: (l) => {
      setLeaveEditing(l);
      setScreen("leaverequest");
    },
    onCancel: (l) => {
      leaveApi.cancel(l).then((res) => {
        if (res && res.requested) setLeaveNotice("cancel");
        loadMyLeave();
      }, (e) => setLeaveData((x) => ({ ...x, error: `Could not cancel that. ${String(e && e.message || e).slice(0, 160)}` })));
    }
  } });
  }
  if (screen === "leaverequest") {
    return jsx(LoadedComponent, { name: "phone", exportName: "PhoneLeaveRequest", props: {
    frame: { unread: inboxUnread, onBell: openNotices, onPick: phonePick },
    editing: leaveEditing,
    onSubmit: (r) => {
      const sent = leaveEditing ? leaveApi.edit(leaveEditing, r) : leaveApi.request(r);
      return sent.then((res) => {
        if (leaveEditing && res && res.requested) setLeaveNotice("edit");
        setLeaveEditing(null);
        setScreen("leave");
      });
    },
    onBack: () => {
      setLeaveEditing(null);
      setScreen("leave");
    }
  } });
  }
  if (screen === "period" && periods[activeKey]) {
    return jsx(LoadedComponent, { name: "phone", exportName: "PhonePeriod", props: {
    frame: { unread: inboxUnread, onBell: openNotices, onPick: phonePick },
    saveFailed: draftSaveFailed,
    period: periods[activeKey],
    isApprentice,
    scroll: periodScroll,
    onBack: () => {
      Object.assign(periodScroll, { key: "", top: 0 });
      setScreen("timesheets");
    },
    onAddTime: openAddTime,
    onEditEntry: openEditEntry,
    onPickDayType: pickDayType,
    onSubmit: submitPeriod,
    submitError: submitState.error,
    submitBusy: submitState.busy
  } });
  }
  if (screen === "entry" && entryDraft && periods[activeKey]) {
    return jsx(LoadedComponent, { name: "phone", exportName: "PhoneEntry", props: {
    frame: { unread: inboxUnread, onBell: openNotices, onPick: phonePick },
    draft: entryDraft,
    setDraft: setEntryDraft,
    date: addDays(parseKey(activeKey), entryDraft.day),
    isApprentice,
    onBack: () => setScreen("period"),
    onDone: () => saveEntry(),
    onPickType: (id) => { pickDayType(entryDraft.day, id); setScreen("period"); }
  } });
  }
  return null;
}

// =====================================================================================================
// APP FRAME AND SCREEN TRANSITIONS. The frame round every screen, the dissolve from one screen to the next, the viewer and the notices that must be acknowledged.
// =====================================================================================================
// The frame every screen sits in. look is the old screens' look; a phone screen has none and paints itself.
export function useAppFrame(app, view, look) {
  const { screen, desktop, landscapeNow, docView, closeDocView, leaveDeclined, ackLeaveDeclined, summerNotice, ackSummer } = app;
  const screenKey = screen;
  const navRef = useRef({ key: screenKey, outgoing: null });
  const screenRef = useRef(null);
  const [, forceRender] = useState(0);
  CHROME.notify = () => forceRender((n) => n + 1);
  if (navRef.current.key !== screenKey) {
    navRef.current = { key: screenKey, outgoing: null, outKey: navRef.current.key, changed: true };
  }
  // The old screen is kept as a still copy of what was on the glass, taken before the new one is drawn. It is never rebuilt, so it cannot reload, flash a loading state or run its effects a second time.
  if (navRef.current.changed) {
    navRef.current.outgoing = takeScreenPicture(screenRef.current);
    navRef.current.changed = false;
  }
  useEffect(() => {
    if (!navRef.current.outgoing) return void 0;
    const t = setTimeout(() => {
      navRef.current.outgoing = null;
      forceRender((n) => n + 1);
    }, SCREEN_OUT_MS + SCREEN_FADE_MS + 40);
    return () => clearTimeout(t);
  }, [screenKey]);
  const outgoingView = navRef.current.outgoing;
  const pdfOpen = screen === "emailbox" || screen === "myemail" || (docView && docView.kind !== "image") || PDF_FLOAT.open;
  const tiltBlock = landscapeNow && !desktop && !pdfOpen;
  const outKey = outgoingView ? navRef.current.outKey : "";
  const notice = (title, text, onOk) => jsx("div", { className: "lbdp", style: { display: "contents" }, children: lbdDialog({ title, lines: text, onOk, okLabel: "Acknowledge", onCancel: null }) });
  const dialogs = look ? look.dialogs(tiltBlock) : [
    summerNotice && !leaveDeclined && !tiltBlock && notice("Summer Hours Approved", ["Summer hours begin on Monday.", "7:00am - 3:30pm", "Schedule will be updated over the weekend."], ackSummer),
    leaveDeclined && !tiltBlock && notice("Leave Request Notification", "Unfortunately, your leave request has been declined due to being outside of our annual leave policy requirements.", ackLeaveDeclined)
  ];
  const rootEl = jsx("div", { className: look ? "dfp-root" : "dfp-root lbdp-ground", style: { display: "flex", justifyContent: "center", overflow: "hidden", ...(look ? look.root : desktop ? { fontFamily: FONT, color: C.text } : null) }, children:
    jsxs("div", { style: { width: "100%", height: "100%", display: "flex", flexDirection: "column", overflow: "hidden", ...(look ? look.inner : null) }, children: [
      look ? look.side : null,
      jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", height: "100%", position: "relative", alignItems: "stretch" }, children: [
        VIEW_AS && jsx(LoadedComponent, { name: "sinajee", exportName: "ViewAsBanner", props: { person: VIEW_AS } }),
        jsx("style", { children: `
          .dfp-root { height: 100vh; height: 100dvh; }
          @keyframes dfp-slide-in {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes dfp-slide-out {
            from { opacity: 1; }
            to { opacity: 0; }
          }
          .dfp-screen-out { animation: dfp-slide-out 140ms ease-out both; }
          @keyframes dfp-blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.15; }
          }
          .dfp-blink { animation: dfp-blink 1.1s ease-in-out infinite; }
          @media (prefers-reduced-motion: reduce) {
            .dfp-screen { animation: none !important; }
            .dfp-screen-out { animation: none !important; display: none; }
            .dfp-blink { animation: none !important; }
          }
        ` }),
        jsxs("div", { style: { position: "relative", flexGrow: 1, minHeight: 0, overflow: "hidden", ...(look ? look.stage(outKey) : null) }, children: [
          outgoingView && jsx("div", { className: "dfp-screen-out", "aria-hidden": "true", ref: (host) => showScreenPicture(host, outgoingView), style: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none", overflow: "hidden", ...(look ? look.paintOut(outKey) : null) } }, `out-${outKey}`),
          jsx("div", { className: "dfp-screen", ref: screenRef, style: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflowY: "auto", overflowX: "hidden", overscrollBehavior: "none", WebkitOverflowScrolling: "touch", display: "flex", flexDirection: "column", ...(look ? look.paintScreen : null), animation: outgoingView ? `dfp-slide-in ${SCREEN_FADE_MS}ms ease ${SCREEN_OUT_MS}ms both` : "none" }, children: view }, screenKey),
          ...(look ? look.chrome : []),
          docView && jsx(Viewer, { title: docView.title || (docView.kind === "image" ? "Photo" : "Document"), blob: docView.blob, load: docView.load, url: docView.url, data: docView.data, onClose: closeDocView }, "viewer" + docView.n)
        ] }),
        look ? look.footer : null
      ] })
    ] })
  });
  return jsxs(Fragment, { children: [rootEl, ...dialogs, tiltBlock && jsxs("div", { role: "alert", style: { position: "fixed", inset: 0, zIndex: 100000, backgroundColor: "#1c1c1c", color: "#d0d0d0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, padding: 24, textAlign: "center", fontFamily: FONT }, children: [
    jsx("span", { style: { fontSize: 18, fontWeight: 700 }, children: "Only PDFs and email can be read in landscape mode." }),
    jsx("span", { style: { fontSize: 15 }, children: "Tilt your phone back to continue using the app." })
  ] })] });
}

function AppShell({ auth }) {
  const app = useAppData(auth);
  const old = useOldScreens(app);
  const menu = lbdMenuScreen(app);
  const own = menu || phoneScreen(app);
  return useAppFrame(app, own || old.view(), menu || (own && !app.desktop) ? null : old.look());
}

// =====================================================================================================
// APP START. Sign in state, sleep, view as and the error screen.
// =====================================================================================================
function ReservoirApp() {
  const [auth, setAuth] = useState({ status: "loading" });
  const [viewAs, setViewAs] = useState(null);
  const [asleep, setAsleep] = useState(() => !PREVIEW_BYPASS_AUTH && sleepRead() && !!sessionRead());
  const [onboarded, setOnboarded] = useDeviceSetupDone(auth.status);
  useAutoUpdate();
  // The Worker no longer knows this device (30 days unused, or the session was removed): back to the Microsoft sign in.
  const sessionGone = () => {
    sessionWrite(null);
    sleepWrite(false);
    idleWrite(0);
    setAsleep(false);
    setViewAs(null);
    setAuth({ status: "out" });
  };
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
    SESSION_DEAD = sessionGone;
    watchSession();
    return () => { SESSION_DEAD = null; };
  }, []);
  // A tap on the sleep screen opens the app straight away. No Microsoft.
  const wake = () => {
    sleepWrite(false);
    idleWrite(Date.now());
    setAsleep(false);
    try { window.dispatchEvent(new Event("reservoir-unlocked")); } catch (e) { /* ignore */ }
  };
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return;
    let live = true;
    (async () => {
      try {
        if (sessionStorage.getItem("reservoirSignInFailed")) {
          sessionStorage.removeItem("reservoirSignInFailed");
          if (live) setAuth({ status: "error" });
          return;
        }
        let s = sessionRead();
        if (!s) {
          // Only a device with no session meets Microsoft: finish a sign in that has just come back, or turn a Microsoft sign in the old app left behind into a session without asking again.
          const { app } = await loadMsal();
          const result = await app.handleRedirectPromise();
          const account = result && result.account || app.getAllAccounts()[0] || null;
          if (account) {
            try {
              app.setActiveAccount(account);
              await sessionBegin(account);
              s = sessionRead();
            } catch (e) {
              console.error("Session could not start", e);
              if (result && result.account) { if (live) setAuth({ status: "error" }); return; }
            }
          }
        }
        if (!s) {
          if (live) setAuth({ status: "out" });
          return;
        }
        const last = idleRead();
        if (last && Date.now() - last > SESSION_LIFE_MS) {
          sessionWrite(null);
          sleepWrite(false);
          idleWrite(0);
          if (live) setAuth({ status: "out" });
          return;
        }
        if (sleepRead() || last && Date.now() - last > SLEEP_AFTER_MS) {
          sleepWrite(true);
          if (live) setAsleep(true);
        } else if (!last) idleWrite(Date.now());
        if (live) setAuth({ status: "in", tier: s.tier, name: s.name || "", account: { username: s.email, name: s.name || "" } });
      } catch (e) {
        console.error("Sign in failed", e);
        if (live) setAuth({ status: "error" });
      }
    })();
    return () => { live = false; };
  }, []);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || auth.status !== "loading") return void 0;
    const t = setTimeout(() => setAuth((a) => a.status === "loading" ? { status: "error" } : a), 20000);
    return () => clearTimeout(t);
  }, [auth.status]);
  // Asks the Worker about this device once the app is open. A removed session is found here and not on the person's first tap.
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || auth.status !== "in") return;
    polFetch("/api/session/me").catch(() => {});
  }, [auth.status]);
  useSleepTimer(auth.status, sessionGone, setAsleep);
  if (auth.status === "loading") return jsx("div", { style: { position: "fixed", inset: 0, backgroundColor: "#000", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: ALLER_FONT, fontSize: 20, letterSpacing: 0.5 }, children: "Loading" });
  // A refused or failed sign in goes back to the sign in screen. Pressing Sign In starts again from nothing.
  if (auth.status === "error" || auth.status === "in" && !auth.tier) return signInCover({ onSignIn: () => { sessionWrite(null); startSignIn(); } });
  if (holidayLocked(auth)) return jsx(ComingSoon, {});
  const viewing = auth.status === "in" && hasAccess("Access1", accessLevelOf(auth.tier)) && viewAs ? viewAs : null;
  VIEW_AS = viewing;
  VIEW_AS_SET = setViewAs;
  applyAccess(viewing ? viewing.tier : auth.status === "in" ? auth.tier : null, viewing ? viewing.name : auth.status === "in" ? auth.name : "");
  if (auth.status === "in" && !asleep && !onboarded) return jsx(TurnOnNotificationsScreen, { onDone: () => setOnboarded(true) });
  const team = jsx(AppShell, { key: `${auth.status === "in" ? "in" : "out"}:${viewing ? viewing.email : ""}`, auth: { signedIn: auth.status === "in" } });
  const sleep = auth.status === "in" && asleep ? signInCover({ onUnlock: wake }) : null;
  if (!sleep) return team;
  return jsxs(React.Fragment, { children: [team, sleep] });
}


class AppBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { err: null };
  }
  static getDerivedStateFromError(err) {
    return { err };
  }
  render() {
    if (!this.state.err) return this.props.children;
    const msg = String(this.state.err && (this.state.err.stack || this.state.err.message || this.state.err)).slice(0, 600);
    return jsxs("div", { style: { minHeight: "100vh", boxSizing: "border-box", backgroundColor: C.dark, padding: "calc(56px + env(safe-area-inset-top, 0px)) 24px 36px", display: "flex", flexDirection: "column", gap: 16, fontFamily: FONT, color: C.white }, children: [
      jsx("span", { style: { fontSize: TYPE.hero, lineHeight: 1.1 }, children: "Could not finish that. Try again." }),
      jsx("span", { style: { fontSize: TYPE.body, lineHeight: 1.45, color: C.onDark }, children: "Close the app and open it again. If it keeps happening, send Tayler a screenshot of this screen." }),
      jsx("span", { style: { fontSize: TYPE.small, color: C.muted }, children: APP_VERSION }),
      jsx("span", { style: { fontSize: TYPE.small, color: C.muted, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }, children: msg })
    ] });
  }
}

function Reservoir() {
  if (SIGNIN_POPUP) return null;
  return jsx(AppBoundary, { children: jsx(ReservoirApp, {}) });
}

export { HEADS, LOWEST_ACCESS, MENU_COMPONENT, OFF_TILES, Reservoir, SCREEN_FADE_MS, VIEW_AS_SET, XERO_SAMPLE_STAFF, headsSet, lbdMenuItems, mailKept, signOut, bizClock };
export default Reservoir;
