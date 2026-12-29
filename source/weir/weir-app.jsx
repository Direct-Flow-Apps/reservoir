// WEIR APP. What the Weir page shows: sign in, the lock screen, the notification setup, then the mailboxes. Weir is for everyone; the Worker decides which mailboxes each person sees (their own, DFP Jobs from Access2, Accounts from Access1).
import { Component, Fragment, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { createPortal } from "react-dom";
import { ChevronLeft as L_ChevronLeft, LogOut as L_LogOut } from "lucide-react";
import {
  APP_VERSION, AccessMessage, C, CHROME, DANGER_RED, DIALOG, DialogFrame, ICON, PREVIEW_BYPASS_AUTH, RXD, SESSION_LIFE_MS, SIGNIN_POPUP, SLEEP_AFTER_MS, TYPE, TurnOnNotificationsScreen, WeirSignIn,
  applyAccess, idleRead, idleWrite, jsx, jsxs, loadMsal, mailKept, onSessionDead, polFetch, sessionBegin, sessionRead, sessionWrite, signOut, sleepRead, sleepWrite, startSignIn, useAutoUpdate, useDeviceSetupDone, useSleepTimer, watchSession,
  FRAMED, reservoirSession, tellReservoir
} from "./weir-base.jsx";
import { EmailBox } from "./weir-mail.jsx";

// =====================================================================================================
// THE SCREEN. One full page: the mailboxes, the corner button some mail screens ask for, and the sign out question.
// =====================================================================================================

function WeirScreen({ personalOnly, onLeave }) {
  const [, redraw] = useState(0);
  const [confirmOut, setConfirmOut] = useState(false);
  // A tapped notification names the mailbox to open. It arrives in the address (Weir was closed) or as a message from the service worker (Weir was open).
  const [opened, setOpened] = useState(() => ({ box: new URLSearchParams(window.location.search).get("box") || "", n: 0 }));
  CHROME.notify = () => redraw((n) => n + 1);
  useEffect(() => {
    if (window.location.search) window.history.replaceState(null, "", window.location.pathname);
    if (!("serviceWorker" in navigator)) return void 0;
    const onMsg = (ev) => { if (ev.data && ev.data.type === "push-open" && /^[a-z0-9]{0,20}$/.test(String(ev.data.box || ""))) setOpened((o) => ({ box: ev.data.box || "", n: o.n + 1 })); };
    navigator.serviceWorker.addEventListener("message", onMsg);
    return () => navigator.serviceWorker.removeEventListener("message", onMsg);
  }, []);
  const kept = mailKept() || {};
  const showCorner = CHROME.owner && !CHROME.hide && CHROME.onBack;
  return jsxs("div", { className: "weir-root", children: [
    jsx("div", { className: "weir-screen", children: jsx(EmailBox, { key: "mail" + opened.n, initial: personalOnly ? "" : /^[a-z0-9]{1,20}$/.test(opened.box) ? opened.box : kept.id || "", initialFolder: personalOnly || opened.box ? "" : kept.folder || "", personalOnly, onBack: onLeave || (() => setConfirmOut(true)) }) }),
    showCorner && jsx("button", { type: "button", className: "weir-corner", onClick: () => CHROME.onBack && CHROME.onBack(), "aria-label": "Back", style: { left: `max(16px, calc(50% - ${(CHROME.half || 360) - 16}px))` }, children: jsx(L_ChevronLeft, { size: ICON.size, strokeWidth: ICON.stroke, color: RXD.white }) }, "corner"),
    confirmOut && jsx(DialogFrame, { stripe: DANGER_RED, onDismiss: () => setConfirmOut(false), buttons: [], submit: { headline: "Confirm to *Sign Out*", aria: "Confirm sign out", onClick: () => { setConfirmOut(false); signOut(); } }, children: [
      jsx("div", { style: DIALOG.title, children: "Sign Out" }),
      jsx("span", { style: DIALOG.text, children: "You are about to sign out of Weir." })
    ] }, "signout")
  ] });
}

// =====================================================================================================
// THE APP. Decides what shows: loading, sign in, no access, the lock screen, the notification setup or the mailboxes.
// =====================================================================================================

function WeirApp() {
  const [auth, setAuth] = useState(PREVIEW_BYPASS_AUTH ? { status: "in", tier: "Access0", name: "Tayler Reid" } : { status: "loading" });
  const [asleep, setAsleep] = useState(() => !PREVIEW_BYPASS_AUTH && sleepRead() && !!sessionRead());
  const [onboarded, setOnboarded] = useDeviceSetupDone(auth.status);
  useAutoUpdate();
  // The Worker no longer knows this device (30 days unused, or the session was removed): back to the Microsoft sign in.
  const sessionGone = () => {
    sessionWrite(null);
    sleepWrite(false);
    idleWrite(0);
    setAsleep(false);
    setAuth({ status: "out" });
  };
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
    onSessionDead(sessionGone);
    watchSession();
    return () => onSessionDead(null);
  }, []);
  // A tap on the lock screen opens the app straight away. No Microsoft.
  const wake = () => {
    sleepWrite(false);
    idleWrite(Date.now());
    setAsleep(false);
  };
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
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
          // Only a device with no session meets Microsoft: finish a sign in that has just come back.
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
        if (live) setAuth({ status: "in", tier: s.tier, name: s.name || "" });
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
  if (auth.status === "loading") return jsx("div", { className: "weir-loading", children: "Loading" });
  if (auth.status === "in" && !auth.tier) return jsx(AccessMessage, { title: "No access yet.", text: "Your account is signed in but has not been given access to Weir. Ask Tayler to assign you a role.", onSignOut: () => signOut() });
  if (auth.status === "error") return jsx(AccessMessage, { title: "Sign in problem.", text: "Could not sign in. Close the app, open it again and try once more." });
  applyAccess(auth.status === "in" ? auth.tier : null, auth.status === "in" ? auth.name : "");
  if (auth.status === "out") return jsx(WeirSignIn, { onSignIn: startSignIn });
  if (!asleep && !onboarded) return jsx(TurnOnNotificationsScreen, { onDone: () => setOnboarded(true) });
  // The mailboxes stay open under the lock screen, so a tap puts the person back exactly where they were.
  return jsxs(Fragment, { children: [jsx(WeirScreen, {}), asleep && jsx("div", { className: "weir-lock", children: jsx(WeirSignIn, { onUnlock: wake }) })] });
}

// WEIR INSIDE RESERVOIR. The signed in person's own mailbox, on the session Reservoir hands over. Back and a session the Worker no longer knows both return to Reservoir.
function WeirInReservoir() {
  const [session, setSession] = useState(null);
  useAutoUpdate();
  useEffect(() => {
    onSessionDead(() => tellReservoir("weir-close"));
    watchSession();
    const stop = reservoirSession(setSession);
    return () => { stop(); onSessionDead(null); };
  }, []);
  if (!session) return jsx("div", { className: "weir-loading", children: "Loading" });
  applyAccess(session.tier, session.name);
  return jsx(WeirScreen, { personalOnly: true, onLeave: () => tellReservoir("weir-close") });
}

// Catches a crash so the person sees a message and not a blank page.
class AppBoundary extends Component {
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
    return jsxs("div", { className: "weir-crash", children: [
      jsx("span", { style: { fontSize: TYPE.hero, lineHeight: 1.1 }, children: "Could not finish that. Try again." }),
      jsx("span", { style: { fontSize: TYPE.body, lineHeight: 1.45, color: C.onDark }, children: "Close the app and open it again. If it keeps happening, send Tayler a screenshot of this screen." }),
      jsx("span", { style: { fontSize: TYPE.small, color: C.muted }, children: APP_VERSION }),
      jsx("span", { style: { fontSize: TYPE.small, color: C.muted, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }, children: msg })
    ] });
  }
}

function Weir() {
  if (SIGNIN_POPUP) return null;
  return jsx(AppBoundary, { children: jsx(FRAMED ? WeirInReservoir : WeirApp, {}) });
}

// What the compose and contact windows draw into.
window.__rxPortal = (t, e, n) => createPortal(t, e, n);
createRoot(document.getElementById("root")).render(jsx(Weir, {}));
