// sinajee
// Sinajee dashboard (The Wall): its own file, built to its own JS file (Sinajee-date-vN.js) that the core loads when the Sinajee item of the hamburger menu is opened. Only the developer sees it. It holds its own top bar and its own task cards (Today's Focus and the task card), copied from the core, so nothing here changes any other dashboard and nothing in the core changes this one. The menu bar still comes from the core.
import { useState, useEffect, useRef, Fragment } from "react";
import SJN_CSS from "./Sinajee.css";
import { jsx, jsxs, CID, RSV, lbdTodoNextDue, PREVIEW_BYPASS_AUTH, SIGNED_IN_AS, workerApi, profileApi, todayISO, nowStamp, parseISO, addDays, isoKeyOf, publicHolidayName, nextBusinessDay, fmtDMY, useCheckHold, useLbdUpdateWaiting, useLbdUpdatesOpen, lbdUpdSet, lbdDashVersion, LbdMenuBar, LbdUpdatesSlot, iconLibrary, iconLibraryNames, lbdSubhead, sxIcon, heading, lbdLeftColumn, lbdPage, LbdSignOutButton, lbdDialog, lbdChevron, lbdDateTile, getApiToken, FLEET_API_URL, accessApi, mailApi, C, FONT, TYPE, CARD_TEXT } from "./Reservoir Core.jsx";
import { fmtStamp, pickFile, mxLoadImg, useXeroStaff, staffShown, viewAsTierFor, startViewAs, SmallButton } from "./sinajee-Core.jsx";


// =====================================================================
// ICONS: every icon Sinajee uses lives in this one section, nothing else in this file draws or imports an icon.
// =====================================================================
// Library icons: asked for by name from the shared icon library.
const I_Dash = iconLibrary("LayoutDashboard"), I_Reservoir = iconLibrary("Reservoir Business Logo");
const I_Check = iconLibrary("Check"), I_Plus = iconLibrary("Plus"), I_CalendarDays = iconLibrary("CalendarDays"), I_Archive = iconLibrary("Archive"), I_Filter = iconLibrary("Funnel"), I_PencilLine = iconLibrary("PencilLine"), I_Tasks = iconLibrary("Tasks");
const I_SinajeeLogo = iconLibrary("Sinajee");
const I_Close = iconLibrary("X");

// Brand logos, one SVG file each in source/Reservoir Icons.
const I_Redbark = iconLibrary("Redbark"), I_AroFlo = iconLibrary("AroFlo"), I_Xero = iconLibrary("Xero"), I_Microsoft = iconLibrary("Microsoft"), I_ElevenLabs = iconLibrary("ElevenLabs");
const I_Geoscape = iconLibrary("Geoscape"), I_OpenMeteo = iconLibrary("OpenMeteo"), I_Cloudflare = iconLibrary("Cloudflare"), I_GitHub = iconLibrary("GitHub"), I_Traccar = iconLibrary("Traccar");
// Weir's mail icon: the library's Mail icon in Weir orange with a white fill.
const I_Mail = iconLibrary("Mail"), I_Weir = (props) => jsx(I_Mail, { ...props, fill: "#FFFFFF", style: { color: "#E5734D" } });
// ===================================================================== end of ICONS

// The name of this dashboard, shown in its header bar. The task workspace and the Updates screen know it as Sinajee.
const COMPONENT = "The Wall";
const WORKSPACE = "Sinajee";
const DASH_KEY = "sinajee";
// Every Reservoir component a scribble can be for.
const COMPONENTS = ["Core", "Finance", "Workplace Culture", "The Boardroom", "Operations", "Support", "Quality", "Dashboard Template", "Weir", "Tracking", "Home", "Personal"];
// The component dropdown lists them A to Z.
const COMPONENTS_AZ = [...COMPONENTS].sort((x, y) => x.localeCompare(y, "en-AU", { sensitivity: "base" }));
// The icon of every component, shown on its tile under Reservoir Components.
const COMPONENT_ICON = {
  "Core": iconLibrary("HeartPulse"), "Finance": iconLibrary("finance"), "Workplace Culture": iconLibrary("Users"), "The Boardroom": iconLibrary("briefcase"),
  "Operations": iconLibrary("DoubleCog"), "Support": iconLibrary("UserStar"), "Quality": iconLibrary("ShieldTick"),
  "Weir": I_Weir, "Tracking": iconLibrary("GeoAlt"), "Home": iconLibrary("Reservoir Business Logo"), "Personal": iconLibrary("User")
};


// ##################################################################################################
// # TOP BAR: Sinajee's own copy. The Sinajee logo and name, then Updates, the bell and the hamburger.#
// ##################################################################################################
function SinajeeTopBar({ nav, bell }) {
  const [more, setMore] = useState(false);
  const updOpen = useLbdUpdatesOpen();
  const updWaiting = useLbdUpdateWaiting(DASH_KEY, lbdDashVersion(DASH_KEY));
  const unread = bell && bell.unreadCount || 0;
  const pick = (id) => { setMore(false); if (id !== CID.sinajee) nav.onPick(id); };
  const moreRow = (it) => jsxs("div", { className: "sjn-top-row", children: [jsx("span", { className: "sjn-top-rowname", children: it.label }), jsx("button", { type: "button", className: "sjn-top-rowicon", disabled: !!it.noClick, "aria-label": it.label, onClick: () => pick(it.id), children: it.icon(false) })] }, it.id);
  return jsxs("header", { className: "sjn-topbar", children: [
    jsx("div", { className: "sjn-top-logo", children: jsx(I_SinajeeLogo, { size: 34 }) }),
    jsx("p", { className: "sjn-top-brand", children: "Sinajee" }),
    jsxs("div", { className: "sjn-top-actions", children: [
      jsxs("button", { type: "button", className: "sjn-top-btn sjn-top-updates" + (updWaiting ? " wait" : ""), onClick: () => lbdUpdSet(true), "aria-label": updWaiting ? "Updates, update waiting" : "Updates", "aria-pressed": updOpen, children: sxIcon("updates") }),
      jsx(LbdSignOutButton, { cls: "sjn-top-btn sjn-top-signout" }),
      jsxs("button", { type: "button", className: "sjn-top-btn", onClick: () => bell && bell.onBell && bell.onBell(), "aria-label": unread > 0 ? `Notifications, ${unread} waiting` : "Notifications", children: [sxIcon("bell"), unread > 0 ? jsx("span", { className: "sjn-top-badge", children: unread > 9 ? "9+" : unread }) : null] }),
      jsx("button", { type: "button", className: "sjn-top-btn sjn-top-more", onClick: () => setMore(!more), "aria-expanded": more, "aria-label": "More", title: "More", children: sxIcon("more") })
    ] }),
    jsxs("div", { className: "sjn-top-alerts", "aria-hidden": "true", children: [
      jsx("div", { className: "btn", children: updWaiting ? jsx("span", { className: "upd blink" }) : null }, "u"),
      jsx("div", { className: "btn" }, "o"),
      jsx("div", { className: "btn", children: unread > 0 ? jsx("span", { className: "bell" }) : null }, "b"),
      jsx("div", { className: "btn more" }, "m")
    ] }),
    more ? [jsx("div", { className: "sjn-top-shield", onClick: () => setMore(false) }, "s"), jsx("div", { className: "sjn-top-panel", role: "menu", children: nav.more.map(moreRow) }, "p")] : null
  ] });
}

// ##################################################################################################
// # TASKS: Sinajee's own copy of the task functions and the two cards (Today's Focus and the task   #
// # card), copied from the core. Sinajee tasks are the rows named Sinajee in the task table.        #
// ##################################################################################################
// TASK DURATION: a task can stay due for a number of business days before it is overdue. Business days skip weekends, public holidays and the trade break.
var TASK_BREAK = { from: "", to: "" };
var taskBreakLoaded = false;
function taskBizDay(iso) {
  const g = parseISO(iso).getDay();
  return g !== 0 && g !== 6 && !publicHolidayName(iso) && !(TASK_BREAK.from && iso >= TASK_BREAK.from && iso <= TASK_BREAK.to);
}
// The last day of the task's window: its date plus the duration in business days. A duration of 0 is the date itself.
function taskDeadline(due, duration) {
  const n = Math.floor(Number(duration) || 0);
  if (!due || n <= 0) return due || "";
  let d = parseISO(due), left = n;
  for (let i = 0; i < 1500 && left > 0; i++) {
    d = addDays(d, 1);
    if (taskBizDay(isoKeyOf(d))) left--;
  }
  return isoKeyOf(d);
}
// Business days still left in the window after today, 0 on its last day.
function taskDaysLeft(due, duration, today) {
  const end = taskDeadline(due, duration);
  let d = parseISO(today), left = 0;
  for (let i = 0; i < 1500 && isoKeyOf(d) < end; i++) {
    d = addDays(d, 1);
    if (taskBizDay(isoKeyOf(d))) left++;
  }
  return left;
}
function useComponentTasks(component) {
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
  useEffect(() => {
    load();
    const bump = () => { if (!document.hidden && Date.now() - lastWrite.current > 2000) load(true); };
    const t = setInterval(bump, 30000);
    document.addEventListener("visibilitychange", bump);
    window.addEventListener("focus", bump);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", bump); window.removeEventListener("focus", bump); };
  }, [component]);
  const put = (id, body) => PREVIEW_BYPASS_AUTH ? Promise.resolve() : (lastWrite.current = Date.now(), workerApi(itemPath(id), { method: "PUT", body: JSON.stringify(body) }).catch((e) => { console.error(`${component} task save failed`, e); load(); }));
  const bodyOf = (it) => ({ title: it.title, note: it.note || "", assignedTo: it.assignedTo || "", due: it.due || "", forComponent: it.forComponent || "", repeat: it.repeat || null, ord: Number(it.ord) || 0, created: it.created || "" });
  const newId = () => `t${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const nextDue = (r, d) => lbdTodoNextDue(r, d);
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
      const nd = nextDue(old.repeat, old.due);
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
      const nd = nextDue(old.repeat, old.due);
      drop = ref.current.find((x) => !x.done && x.id !== id && x.title === old.title && x.due === nd) || null;
    }
    setTasks((list) => list.filter((x) => !drop || x.id !== drop.id).map((x) => x.id === id ? { ...x, done: false, doneBy: "", doneOn: "" } : x));
    put(id, { done: false });
    if (drop && !PREVIEW_BYPASS_AUTH) workerApi(itemPath(drop.id), { method: "DELETE" }).catch((e) => { console.error(`${component} task save failed`, e); load(); });
  };
  const archive = (id) => {
    setTasks((list) => list.filter((x) => x.id !== id));
    put(id, { archive: true });
  };
  return { tasks, add, edit, toggle, untick, archive, reload: load };
}

const TL_I = {};


// The state and logic both cards share (the selected list, the add and edit form, ticking, the order). A dashboard calls this once with its own component name and the people a task can be given to, then hands the result to both cards.
function useLbdTaskLists(component, decorate) {
  // Who a task can be given to: the people whose status is Active in the Xero staff table, names only. Read here once for every dashboard, never kept in a dashboard and never a fixed list.
  const [people, setPeople] = useState([]);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
    let live = true;
    profileApi("/api/team/names").then((j) => { if (live && j && Array.isArray(j.names)) setPeople(j.names); }).catch((e) => console.error("Team names load failed", e));
    return () => { live = false; };
  }, []);
  const [focus, setFocus] = useState("all");
  const [taskAdd, setTaskAdd] = useState(false);
  const [compFilter, setCompFilter] = useState("");
  const [nt, setNt] = useState({ title: "", due: "", comp: "", note: "", rep: "", who: "" });
  const [, setBreakTick] = useState(0);
  useEffect(() => {
    if (taskBreakLoaded || PREVIEW_BYPASS_AUTH) return void 0;
    taskBreakLoaded = true;
    profileApi("/api/push/trade-break").then((b) => { if (b && b.from && b.to) { TASK_BREAK = { from: b.from, to: b.to }; setBreakTick((n) => n + 1); } }).catch(() => { taskBreakLoaded = false; });
    return void 0;
  }, []);
  const [editOrig, setEditOrig] = useState(null);
  const [editId, setEditId] = useState(null);
  const [delAsk, setDelAsk] = useState(false);
  const tickHoldFn = useCheckHold();
  const tickHold = tickHoldFn.held;
  const [detId, setDetId] = useState(null);
  const store = useComponentTasks(component);
  const fApi = { people, tasks: decorate ? decorate(store.tasks) : store.tasks, group: String(component).replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase()), onToggle: store.toggle, onUntick: store.untick, onEdit: store.edit, onArchive: store.archive, onAdd: store.add };
  const fTasks = fApi.tasks;
  useEffect(() => { setDetId(null); }, [focus]);
  const tdy = todayISO();
  const fOpen = fTasks ? fTasks.filter((t) => !t.done) : [];
  const byTitle = (x, y) => String(x.title).localeCompare(String(y.title), void 0, { sensitivity: "base", numeric: true });
  const fTotal = (fTasks ? fTasks.filter((t) => (!t.done || tickHold.includes(t.id)) && (!compFilter || t.forComponent === compFilter)) : fOpen).slice().sort(byTitle);
  const tickTask = (t) => { setDetId(null); tickHoldFn.hold(t.id); fApi.onToggle(t.id); };
  const untickTask = (t) => { fApi.onUntick(t.id); };
  const fDoneToday = (fTasks || []).filter((t) => t.done && !tickHold.includes(t.id));
  const startEdit = (t) => { setTaskAdd(false); setEditId(t.id); setEditOrig(t.repeat || null); setNt({ title: t.title, due: t.due || "", comp: t.forComponent || "", note: t.note || "", rep: t.repeat && t.repeat.type ? t.repeat.type : "", who: t.assignedTo || "" }); };
  const closeForm = () => { setTaskAdd(false); setEditId(null); setEditOrig(null); setNt({ title: "", due: "", comp: "", note: "", rep: "", who: "" }); };
  const addTask = () => {
    const title = nt.title.trim();
    if (!title) return;
    const dd = nt.due ? parseISO(nt.due) : null;
    const o = (editId ? editOrig : null) || {};
    const repeat = nt.rep === "daily" ? { type: "daily" } : nt.rep === "weekly" ? { type: "weekly", dow: o.type === "weekly" ? o.dow : dd ? (dd.getDay() + 6) % 7 : 0 } : ["monthly", "quarterly", "yearly"].includes(nt.rep) ? { type: nt.rep, dom: o.type === nt.rep ? o.dom : dd ? dd.getDate() : 1 } : null;
    const data = { title, note: nt.note.trim(), due: ["monthly", "quarterly", "yearly"].includes(nt.rep) && nt.due ? nextBusinessDay(nt.due) : nt.due || "", forComponent: nt.comp || "", repeat, assignedTo: nt.who || "" };
    if (editId) fApi.onEdit(editId, data); else fApi.onAdd(data);
    closeForm();
  };
  const focusList = fTasks ? (focus === "done" ? fDoneToday : fTotal) : [];
  return { focus, setFocus, taskAdd, setTaskAdd, compFilter, setCompFilter, nt, setNt, editId, setEditId, delAsk, setDelAsk, detId, setDetId, tickHold, fApi, fOpen, fDoneToday, focusList, tdy, tickTask, untickTask, startEdit, closeForm, addTask };
}

// SECTION 1, TODAY'S FOCUS: the ring, the three counts, and which list the card below shows.
function LbdTodaysFocus({ tl }) {
  const { focus, setFocus, fOpen, fDoneToday } = tl;
  // The counts hold still while tasks are ticked: Due Today is what was due today (still open plus already completed), Workspace Tasks is every task in the workspace (open plus completed today). Only Completed Today moves. The ring fills with Completed Today out of Due Today, and the number in the ring is how many are still due today, counting down as each is ticked.
  const ringBg = (() => {
    const colorOf = { "Core": "var(--lbd-driftwood)", "Finance": "var(--lbd-accent-finance)", "Workplace Culture": "var(--lbd-accent-workplace-culture)", "The Boardroom": "var(--lbd-accent-boardroom)", "Operations": "var(--lbd-accent-operations)", "Support": "var(--lbd-accent-support)", "Quality": "var(--lbd-accent-quality)", "Dashboard Template": "var(--lbd-accent-dashboard-template)" };
    const track = "var(--lbd-grey-d13)";
    const counts = [...COMPONENTS, ""].map((c) => ({ c, n: fOpen.filter((t) => (t.forComponent || "") === c).length })).filter((x) => x.n > 0);
    if (!counts.length) return track;
    const gap = counts.length > 1 ? 0.8 : 0;
    let at = 0;
    const stops = counts.map(({ c, n }) => { const from = at, to = at + n / fOpen.length * 100; at = to; return `${colorOf[c] || "var(--muted)"} ${from}% ${to - gap}%, ${track} ${to - gap}% ${to}%`; });
    return `conic-gradient(${stops.join(", ")})`;
  })();
  const wsTotal = fOpen.length;
  return jsxs("section", { className: "tasks surface lbd-blank-card", "aria-label": "Scribble List", children: [
      jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [sxIcon("LineSquiggle"), jsx("div", { children: jsx("h2", { children: "Scribble List" }) })] }) }),
      jsxs("div", { className: "task-content", children: [
        jsx("div", { className: "task-ring", style: { background: ringBg }, "aria-label": `${fOpen.length} scribbles still to do`, children: jsx("div", { children: jsx("strong", { children: fOpen.length }) }) }),
        jsx("div", { className: "task-list", children: [["all", wsTotal, "Workspace Scribbles"], ["done", fDoneToday.length, "Completed Scribbles"]].map(([k, n, l]) => jsxs("button", { type: "button", key: k, className: "task-item xfocus" + (focus === k ? " on" : ""), "aria-pressed": focus === k, onClick: () => setFocus(k), children: [jsx("span", { className: "task-num", children: n }), jsx("span", { children: l }), sxIcon("arrow")] })) })
      ] })
    ] });
}

// SECTION 2, COMPONENT TASKS: the task card itself: the three lists, ticking and unticking, the add and edit form, archive, the daily, weekly and monthly order with drag to reorder.
function LbdComponentTasks({ tl }) {
  const { focus, taskAdd, setTaskAdd, compFilter, setCompFilter, nt, setNt, editId, setEditId, delAsk, setDelAsk, detId, setDetId, tickHold, fApi, focusList, tdy, tickTask, untickTask, startEdit, closeForm, addTask } = tl;
  const enterConfirm = (e) => { if (e.key === "Enter" && nt.title.trim()) { e.preventDefault(); addTask(); } };
  const editForm = (isNew) => jsxs(Fragment, { children: [
    jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(isNew ? I_Plus : I_PencilLine, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: isNew ? "Add Scribble" : "Edit Scribble" }) })] }) }),
    jsxs("label", { className: "input-field-label", children: ["Scribble Name", jsx("input", { className: "xin", autoFocus: true, value: nt.title, onKeyDown: enterConfirm, onChange: (e) => setNt({ ...nt, title: e.target.value }) })] }),
    jsxs("label", { className: "input-field-label", children: ["Details", jsx("textarea", { className: "xin xtxt", value: nt.note, onChange: (e) => setNt({ ...nt, note: e.target.value }) })] }),
    jsxs("div", { className: "xtwo", children: [
      jsxs("div", { className: "input-field-label", children: [isNew ? "Start Date" : "Date", jsxs("div", { className: "xdate", children: [
        jsx("input", { className: "xin", "aria-label": "Due date", type: "date", value: nt.due, onKeyDown: enterConfirm, onClick: (e) => { try { e.currentTarget.showPicker && e.currentTarget.showPicker(); } catch (_) {} }, onChange: (e) => setNt({ ...nt, due: e.target.value }) }),
        jsx("span", { className: "xdtxt" + (nt.due ? "" : " ph"), children: nt.due ? fmtDMY(parseISO(nt.due)) : "Select Date" }),
        jsx(I_CalendarDays, { className: "xdico", strokeWidth: 1.4 })
      ] })] }),
      jsxs("label", { className: "input-field-label", children: ["Component", jsxs("select", { className: "xin", value: nt.comp || "", onChange: (e) => setNt({ ...nt, comp: e.target.value }), children: [
        jsx("option", { value: "", children: "Select Component" }),
        ...COMPONENTS_AZ.map((n) => jsx("option", { value: n, children: n }, n))
      ] })] })
    ] }),
    jsxs("div", { className: "xtwo", children: [
      jsxs("label", { className: "input-field-label", children: ["Frequency", jsxs("select", { className: "xin", value: nt.rep, onChange: (e) => setNt({ ...nt, rep: e.target.value }), children: [
        jsx("option", { value: "", children: "Does Not Repeat" }), jsx("option", { value: "daily", children: "Daily" }), jsx("option", { value: "weekly", children: "Weekly" }), jsx("option", { value: "monthly", children: "Monthly" }), jsx("option", { value: "quarterly", children: "Quarterly" }), jsx("option", { value: "yearly", children: "Yearly" })
      ] })] }),
      jsxs("label", { className: "input-field-label", children: ["Assigned To", jsxs("select", { className: "xin", value: nt.who || "", onChange: (e) => setNt({ ...nt, who: e.target.value }), children: [
        jsx("option", { value: "Tayler", children: "Tayler" }), jsx("option", { value: "Andrey", children: "Andrey" }), jsx("option", { value: "", children: "Not Assigned" })
      ] })] })
    ] }),
    jsxs("div", { className: "xrow", children: [
      isNew ? null : jsx("button", { type: "button", className: "abtn archive", "aria-label": "Archive scribble", onClick: () => setDelAsk(true), children: jsx(I_Archive, { className: "sx-icon", strokeWidth: 1.4 }) }),
      jsx("button", { type: "button", className: "abtn cancel", onClick: closeForm, children: "Cancel" }),
      jsx("button", { type: "button", className: "abtn main-action", disabled: !nt.title.trim(), onClick: addTask, children: isNew ? "Confirm Add" : "Confirm Edit" })
    ] }),
    delAsk ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card", role: "dialog", "aria-label": "Archive Scribble", children: [
      jsxs("div", { className: "heading-label", children: [jsx(I_Archive, { className: "sx-icon", strokeWidth: 1.2 }), jsx("h2", { children: "Archive Scribble" })] }),
      jsx("p", { children: "This scribble will stop and move to history." }),
      jsxs("div", { className: "xtiles", children: [
        jsx("button", { type: "button", className: "abtn cancel", onClick: () => setDelAsk(false), children: "Cancel" }),
        jsx("button", { type: "button", className: "abtn main-action", onClick: () => { const id = editId; setDelAsk(false); closeForm(); if (fApi && fApi.onArchive) fApi.onArchive(id); }, children: "Confirm Archive" })
      ] })
    ] }) }) : null
  ] });
  return jsxs("section", { className: "surface lbd-blank-card" + (editId || taskAdd ? " xtedit" : ""), "aria-label": focus === "done" ? "Completed scribbles" : "Workspace scribbles", children: [
      editId || taskAdd ? editForm(!editId) : null,
      editId || taskAdd ? null : jsxs("div", { className: "card-heading", children: [
        jsxs("div", { className: "heading-label", children: [jsx(I_Tasks, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: focus === "done" ? "Completed Scribbles" : "Scribbles" }) })] }),
        focus === "all" && !fApi.none ? jsxs("span", { className: "xhb", children: [jsx("button", { type: "button", className: "ibtn", "aria-label": "Add scribble", "aria-expanded": taskAdd, onClick: () => { setEditId(null); setNt({ title: "", due: "", comp: "", note: "", rep: "", who: "" }); setTaskAdd((v) => !v); }, children: jsx(I_Plus, { strokeWidth: 1.4 }) }), compFilter ? jsx("button", { type: "button", className: "ibtn on", "aria-label": "Clear the component filter", onClick: () => setCompFilter(""), children: jsx(I_Filter, { strokeWidth: 1.4 }) }) : jsxs("span", { className: "xfsel", children: [jsx("span", { className: "ibtn", "aria-hidden": "true", children: jsx(I_Filter, { strokeWidth: 1.4 }) }), jsxs("select", { className: "xfsel-pick", "aria-label": "Filter scribbles by component", ref: (el) => { if (el) el.selectedIndex = -1; }, onChange: (e) => { setCompFilter(e.target.value); }, children: COMPONENTS.slice().sort((x, y) => x.localeCompare(y)).map((c) => jsx("option", { value: c, children: c }, c)) })] })] }) : null
      ] }),
      editId || taskAdd ? null : focusList.length ? jsx("div", { className: "lbd-rows card-rows xtasklist", children: (focus === "all" && focusList.some((x) => x.id === detId) ? focusList.filter((x) => x.id === detId) : focusList).flatMap((t, ti) => [jsxs("div", { className: "lbd-row xtask", children: [
        focus === "all" ? (tickHold.includes(t.id) ? jsx("button", { type: "button", className: "xchk on", role: "checkbox", "aria-checked": true, "aria-label": `${t.title} done`, children: jsx(I_Check, {}) }) : jsx("button", { type: "button", className: "xchk", role: "checkbox", "aria-checked": false, "aria-label": `Mark ${t.title} done`, onClick: () => tickTask(t) })) : focus === "done" ? jsx("button", { type: "button", className: "xchk on", role: "checkbox", "aria-checked": true, "aria-label": `Mark ${t.title} not done`, onClick: () => untickTask(t), children: jsx(I_Check, {}) }) : null,
        focus === "all" ? [jsx("span", { className: "lbd-row-text xdnm", children: jsx("strong", { children: t.title }) }, "n"), jsx("small", { className: "lbd-row-note xtdue", children: t.forComponent || "" }, "d")] : focus === "done" ? [jsx("span", { className: "lbd-row-text xdnm", children: jsx("strong", { children: t.title }) }, "n"), t.doneBy ? jsx("small", { className: "lbd-row-note xdby", children: String(t.doneBy).split(" ")[0] }, "m") : null] : [jsx("span", { className: "xon", children: String(ti + 1).padStart(2, "0") }, "o"), jsx("span", { className: "lbd-row-text xdnm", children: jsx("strong", { children: t.title }) }, "n"), jsx("small", { className: "lbd-row-note xtdue xhd", children: t.forComponent || "" }, "d")],
        focus === "all" ? jsx("button", { type: "button", className: "xedt xdet", "aria-label": detId === t.id ? `Hide details of ${t.title}` : `Show details of ${t.title}`, "aria-expanded": detId === t.id, onClick: () => setDetId(detId === t.id ? null : t.id), style: { transform: detId === t.id ? "rotate(-90deg)" : "rotate(90deg)" }, children: sxIcon("arrow") }) : null
      ] }, t.id), ...(focus === "all" && detId === t.id ? [jsxs("div", { className: "xnote", children: [jsxs("div", { className: "xnhrow", children: [jsx("small", { className: "xnh", children: "Details" }), jsx("button", { type: "button", className: "xedt", "aria-label": `Edit ${t.title}`, onClick: () => startEdit(t), children: jsx(I_PencilLine, { className: "sx-icon" }) })] }), String(t.note || "").trim() ? jsx("p", { children: t.note }) : null] }, t.id + "n")] : [])]) }) : taskAdd ? null : jsx("h2", { className: "xempty", children: focus === "done" ? "Nothing completed yet" : "No scribbles yet" })
    ] });
}

function SinajeeTasks() {
  const tl = useLbdTaskLists(WORKSPACE);
  return jsxs(Fragment, { children: [jsx(LbdTodaysFocus, { tl }), jsx(LbdComponentTasks, { tl })] });
}


// ##################################################################################################
// # TOOLBOX AND INTEGRATIONS: the two tool tiles on the Wall, moved here from the old Reservoir.      #
// # Toolbox lists the developer tools. Integrations holds the cards that read from and write to      #
// # Xero, AroFlo and the Worker. Both are drawn in the Little Black Dress style.                    #
// ##################################################################################################

// The developer tools on the Toolbox card. Each opens its own screen in the old Reservoir and comes back to the Wall; Login As and Logo Maker open as popups here. Only the developer's own people see the full list.
const TOOLBOX_TOOLS = [
  ["appdetails", "App Details"], ["loginas", "Login As"], ["logomaker", "Logo Maker"]
];
// ICON LIBRARY SECTIONS: the icons that sit under their own subheader in the Icon Library screen. Every other icon sits under LBD Icons. A name here is the icon file name without .svg.
const ICON_SECTIONS = [
  ["Avatars", ["Andrew", "Andrey", "Chad", "Hamish", "Mark", "Mitch", "Tayler", "Tyler", "Zac"]],
  ["Safety", ["FireSafety", "FirstAid", "Hazard", "PPEBag1", "PPEBag2", "PPEBag3", "PPEBag4", "TestTag"]],
  ["Logos", ["AroFlo", "Burnetts", "Cloudflare", "DFP", "ElevenLabs", "Geoscape", "GitHub", "Microsoft", "NAB", "OneDrive", "OpenMeteo", "Redbark", "Reece", "Reservoir Business Logo", "Reservoir On-Site Logo", "Samios", "Sinajee logo", "Teleca", "Tradelink", "Traccar", "VBA", "WorkSafe", "Xero"]]
];

// One card: the heading with its icon, then its lines. A line holds one or more cells side by side (a small accent label over its text, and a note under it) and, at its right end, an optional button.
const devCell = ([label, value, note], i) => jsxs("div", { className: "xnote", children: [jsx("small", { className: "xnh", children: label }), jsx("p", { children: value }), note ? jsx("p", { children: note }) : null] }, i);
const devButton = (b) => jsx("button", { type: "button", className: "abtn main-action", "aria-label": b.aria || b.label, disabled: b.disabled, onClick: b.onClick, children: b.label }, "button");
const devCard = (title, icon, lines) => jsxs("section", { className: "surface lbd-blank-card", "aria-label": title, children: [
  jsx("div", { className: "card-heading", children: heading(title, icon) }),
  ...lines.filter(Boolean).map(({ cells, button }, i) => jsxs("div", { className: "xdevline", children: [...cells.map(devCell), button ? devButton(button) : null] }, i))
] });

function XeroCard() {
  const live = !PREVIEW_BYPASS_AUTH;
  const [status, setStatus] = useState(live ? "Checking" : "Not available in preview");
  const [connected, setConnected] = useState(false);
  const [usage, setUsage] = useState(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState(() => {
    try {
      const m = /[?&]xero=([a-z_]+)/.exec(window.location.search);
      if (!m) return "";
      window.history.replaceState(null, "", window.location.pathname);
      return { connected: "Xero is now connected.", failed: "Xero did not connect. Please try again.", not_set_up: "The Xero secret is not set on the Worker yet.", no_org: "No Xero organisation was shared. Please try again." }[m[1]] || "";
    } catch (e) {
      return "";
    }
  });
  const call = async (path) => {
    const token = await getApiToken();
    const res = await fetch(`${FLEET_API_URL}${path}`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error(String(res.status));
    return res.json();
  };
  const refresh = async () => {
    try {
      const s = await call("/api/xero/status");
      setConnected(!!s.connected);
      setStatus(s.connected ? `Connected to ${s.organisation || "Xero"}` : "Not connected");
      setUsage(s.calls || null);
    } catch (e) {
      setStatus("Could not check the connection");
    }
  };
  useEffect(() => {
    if (live) refresh();
  }, []);
  const connect = async () => {
    setBusy(true);
    try {
      const r = await call("/api/xero/connect");
      window.location.href = r.url;
    } catch (e) {
      setNote("Could not start the Xero sign in.");
      setBusy(false);
    }
  };
  return devCard("Xero", jsx(I_Xero, { className: "sx-icon" }), [
    { cells: [["Connection", status, note]], button: { label: connected ? "Reconnect Xero" : "Connect to Xero", onClick: connect, disabled: !live || busy } },
    live && usage ? { cells: [["Xero Calls Today", `Reservoir made ${usage.today} ${usage.today === 1 ? "call" : "calls"} today. ${typeof usage.dayRemaining === "number" ? `Xero says ${usage.dayRemaining.toLocaleString("en-AU")} left.` : "Xero's own figure shows after the next call."}`]] } : null
  ]);
}

function NeuronCard() {
  const [d, setD] = useState(null);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let live = true;
    if (PREVIEW_BYPASS_AUTH) return void 0;
    mailApi.act("aiusage", { id: "jobs", t: Date.now() }).then((r) => { if (live && r && r.ok) setD(r); }).catch(() => {});
    return () => { live = false; };
  }, [tick]);
  const n = (x) => Math.round(Number(x) || 0).toLocaleString("en-AU");
  const week = d ? (d.week || []).reduce((t, r) => ({ calls: t.calls + (r.calls || 0), neurons: t.neurons + (r.neurons || 0) }), { calls: 0, neurons: 0 }) : { calls: 0, neurons: 0 };
  return devCard("Neuron Counter", jsx(I_Cloudflare, { className: "sx-icon" }), [
    { cells: [
      ["Today", d ? `${n(d.today.neurons)} of ${n(d.free)} Neurons, ${n(d.today.calls)} checks` : "Reading"],
      ["Last 7 Days", d ? `${n(week.neurons)} Neurons, ${n(week.calls)} checks` : "Reading"]
    ] },
    { cells: [["Tokens Today", d ? `${n(d.today.tin)} in, ${n(d.today.tout)} out` : "Reading"]], button: { label: "Refresh", aria: "Refresh neuron counter", onClick: () => { setD(null); setTick((x) => x + 1); } } }
  ]);
}

// Logo Maker. Drop a logo picture, the plain background is removed, it is squared to 224px and filed in Client Logos Avatars.
function mxCutBackground(im) {
  const w0 = im.naturalWidth, h0 = im.naturalHeight;
  const sc = Math.min(1, 900 / Math.max(w0, h0)), W = Math.max(1, Math.round(w0 * sc)), H = Math.max(1, Math.round(h0 * sc));
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(im, 0, 0, W, H);
  const img = g.getImageData(0, 0, W, H), d = img.data;
  const r = [], gg = [], b = [];
  const take = (x, y) => { const i = (y * W + x) * 4; if (d[i + 3] > 40) { r.push(d[i]); gg.push(d[i + 1]); b.push(d[i + 2]); } };
  for (let x = 0; x < W; x++) { take(x, 0); take(x, H - 1); }
  for (let y = 0; y < H; y++) { take(0, y); take(W - 1, y); }
  const med = (a) => a.length ? a.sort((m, n) => m - n)[a.length >> 1] : 255;
  const bg = [med(r), med(gg), med(b)];
  const near = (i) => d[i + 3] < 20 || Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]) < 60;
  const seen = new Uint8Array(W * H), stack = [];
  const push = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= H) return; const k = y * W + x; if (seen[k]) return; if (!near(k * 4)) return; seen[k] = 1; stack.push(k); };
  for (let x = 0; x < W; x++) { push(x, 0); push(x, H - 1); }
  for (let y = 0; y < H; y++) { push(0, y); push(W - 1, y); }
  while (stack.length) { const k = stack.pop(), x = k % W, y = (k - x) / W; push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1); }
  let l = W, t = H, rr = -1, bb = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = y * W + x; if (seen[k]) d[k * 4 + 3] = 0; else { if (x < l) l = x; if (x > rr) rr = x; if (y < t) t = y; if (y > bb) bb = y; } }
  if (rr < l || bb < t) return "";
  g.putImageData(img, 0, 0);
  const N = 224, pad = Math.round(N * 0.1), o = document.createElement("canvas");
  o.width = N; o.height = N;
  const og = o.getContext("2d");
  og.imageSmoothingQuality = "high";
  const sw = rr - l + 1, sh = bb - t + 1, k = Math.min((N - 2 * pad) / sw, (N - 2 * pad) / sh);
  og.drawImage(c, l, t, sw, sh, (N - sw * k) / 2, (N - sh * k) / 2, sw * k, sh * k);
  return o.toDataURL("image/png");
}

function LogoMakerDialog({ onClose }) {
  const [over, setOver] = useState(false);
  const [made, setMade] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const take = async (file) => {
    if (!file) return;
    setMsg(""); setMade("");
    if (!/^image\//.test(file.type || "")) { setMsg("That is not a picture."); return; }
    let url = "";
    try {
      url = URL.createObjectURL(file);
      const im = await mxLoadImg(url);
      const out = mxCutBackground(im);
      if (!out) { setMsg("Nothing was left after the background came off."); return; }
      setMade(out);
      setName(String(file.name || "").replace(/\.[^.]*$/, "").replace(/[^A-Za-z0-9 &._-]/g, " ").replace(/\s+/g, " ").trim().slice(0, 40));
    } catch (e) { setMsg("That picture could not be opened here."); }
    finally { if (url) URL.revokeObjectURL(url); }
  };
  const save = async () => {
    if (!made || !name.trim() || busy) return;
    setBusy(true); setMsg("");
    try {
      const r = PREVIEW_BYPASS_AUTH ? { ok: true } : await mailApi.act("avatarsave", { id: "tayler", name: name.trim(), data: made });
      if (r && r.ok) { setMsg("Saved as " + name.trim() + ".png"); setMade(""); setName(""); } else setMsg((r && r.error) || "It did not save.");
    } catch (e) { setMsg("It did not save."); }
    setBusy(false);
  };
  return lbdDialog({ title: "Logo Maker", icon: iconLibrary("Upload"), body: [
    jsxs("div", { className: "lbd-drop" + (over ? " over" : ""), role: "button", tabIndex: 0, "aria-label": "Choose a logo", onClick: () => pickFile(take, "image/*"), onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pickFile(take, "image/*"); } }, onDragOver: (e) => { e.preventDefault(); setOver(true); }, onDragLeave: () => setOver(false), onDrop: (e) => { e.preventDefault(); setOver(false); take(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]); }, children: [
      jsxs("div", { children: [jsx("span", { children: made ? "Logo ready" : "Drop a logo here, or tap to choose one" }), jsx("small", { children: "The plain background comes off and it is squared to 224 pixels" })] }),
      made ? jsx("img", { src: made, alt: "Logo", width: 56, height: 56 }) : null,
      jsx(iconLibrary("Upload"), { strokeWidth: 1.2, absoluteStrokeWidth: true })
    ] }, "drop"),
    made ? jsxs("label", { className: "input-field-label", children: ["File name", jsx("input", { className: "xin", "aria-label": "File name", value: name, onChange: (e) => setName(e.target.value) })] }, "name") : null,
    msg ? jsx("p", { children: msg }, "msg") : null
  ], onCancel: onClose, okLabel: "Save", onOk: save, okOff: busy || !made || !name.trim() });
}

// Login As. Lists the current team, and choosing a person starts View As for them straight away, at the access level last used for that person.
function LoginAsDialog({ onClose }) {
  const { rows, error } = useXeroStaff();
  const [picking, setPicking] = useState(false);
  const [key, setKey] = useState("");
  const current = (rows || []).filter((x) => (x.status === "ACTIVE" || !x.status) && x.name).sort((a, b) => staffShown(a).localeCompare(staffShown(b)));
  // The list never waits on access levels. The person's level is looked up only when they are chosen, and if Entra cannot answer, the level last used for that person (Access3 if none) is used so Login As still opens.
  const choose = async () => {
    const person = current.find((e) => (e.id || e.name) === key);
    if (!person || !person.email || picking) return;
    const email = String(person.email).toLowerCase();
    let tier = viewAsTierFor(person.name);
    if (!PREVIEW_BYPASS_AUTH) {
      setPicking(true);
      try {
        const r = await profileApi("/api/access/tiers");
        if (r && r.ok && r.tiers && r.tiers[email]) tier = r.tiers[email];
      } catch (e) { /* keep the remembered level */ }
    }
    onClose();
    startViewAs({ name: person.name, display: staffShown(person), email, tier });
  };
  const status = error || (rows === null ? "Reading team" : picking ? "Opening" : "");
  return lbdDialog({ title: "Login As", icon: iconLibrary("Users"), lines: status || void 0, body: rows && !picking ? jsxs("label", { className: "input-field-label", children: ["Team Member", jsxs("select", { className: "xin", "aria-label": "Login as", value: key, onChange: (e) => setKey(e.target.value), children: [
    jsx("option", { value: "", children: "Select Team Member" }),
    ...current.map((e) => jsx("option", { value: e.id || e.name, disabled: !e.email, children: staffShown(e) }, e.id || e.name))
  ] })] }) : [], onCancel: onClose, okLabel: "Login As", onOk: choose, okOff: !key || picking });
}

// The call behind Project Siphon.
const siphonApi = { sweeps: () => profileApi("/api/aroflo/siphon-sweeps") };

// AROFLO SWEEP: what each 1am and 1pm sweep did, newest first, a projects line and a tasks line. The sweep adds new AroFlo projects and tasks to the tables and rewrites the cells of those AroFlo says changed; a sweep that was cut short says why. The card fills the right column and its rows scroll inside it.
function AroFloSweepCard() {
  const live = !PREVIEW_BYPASS_AUTH;
  const [sweeps, setSweeps] = useState(null);
  const [error, setError] = useState(live ? "" : "Not available in preview");
  useEffect(() => {
    if (!live) return void 0;
    let on = true;
    siphonApi.sweeps().then((r) => {
      if (!on) return;
      if (!r || r.ok === false) setError((r && r.error) || "The sweep results did not load.");
      else setSweeps(r.sweeps || []);
    }).catch(() => { if (on) setError("The sweep results did not load."); });
    return () => { on = false; };
  }, [live]);
  const part = (added, changed, synced, cells) => [`${added} added`, `${changed} changed in AroFlo`, `${synced} read`, `${cells} cells rewritten`].join(", ");
  const summary = (w) => ["Projects: " + part(w.added, w.changed, w.synced, w.cells), w.task_added === null || w.task_added === undefined ? "Tasks: not part of this sweep" : "Tasks: " + part(w.task_added, w.task_changed, w.task_synced, w.task_cells), w.error || "", w.problems ? "Left alone: " + w.problems : ""].filter(Boolean).join("\n");
  const rows = (sweeps || []).flatMap((w) => [
    jsxs("div", { className: "lbd-row", children: [
      lbdDateTile(w.slot.slice(0, 10)),
      jsx("span", { className: "lbd-row-text", children: jsx("span", { children: w.slot.endsWith(" 01") ? "1am sweep" : "1pm sweep" }) }),
      jsx("small", { className: "lbd-row-note", children: w.ok ? "Finished" : "Cut short" })
    ] }, "r" + w.id),
    jsxs("div", { className: "xnote", children: [jsx("small", { className: "xnh", children: fmtStamp(new Date(w.at)) }), jsx("p", { children: summary(w) })] }, "n" + w.id)
  ]);
  return jsxs("section", { className: "rc-body surface lbd-blank-card", "aria-label": "AroFlo Sweep", children: [
    jsx("div", { className: "card-heading", children: heading("AroFlo Sweep", jsx(I_AroFlo, { className: "sx-icon" })) }),
    error ? jsx("div", { className: "xempty", children: error }) : sweeps === null ? jsx("div", { className: "xempty", children: "Loading" }) : rows.length ? jsx("div", { className: "lbd-rows card-rows", children: rows }) : jsx("div", { className: "xempty", children: "No sweep has run yet. The first runs at 1am or 1pm." })
  ] });
}

// TOOLBOX: its header, then the tool list filling the rest of the column, and the two tools that open as popups.
function ToolboxView({ onTool }) {
  const [popup, setPopup] = useState("");
  const open = (id) => { if (id === "loginas" || id === "logomaker") setPopup(id); else onTool(id); };
  return jsxs("div", { className: "xcompcol xdev", children: [
    jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Toolbox", children: jsx("div", { className: "card-heading", children: heading("Toolbox", jsx(iconLibrary("BsTools"), { className: "sx-icon" })) }) }),
    jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": "Tools", children: jsx("div", { className: "lbd-rows card-rows", children: TOOLBOX_TOOLS.map(([id, label]) => jsxs("button", { type: "button", className: "lbd-row", "aria-label": label, onClick: () => open(id), children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: label }) }), lbdChevron()] }, id)) }) }),
    popup === "loginas" ? jsx(LoginAsDialog, { onClose: () => setPopup("") }) : null,
    popup === "logomaker" ? jsx(LogoMakerDialog, { onClose: () => setPopup("") }) : null
  ] });
}

// INTEGRATIONS: the cards for the outside services. The AroFlo Sweep takes the room left under the other cards and scrolls inside itself. The Xero card sits behind the Xero tile.
function DevelopmentView({ onTool }) {
  return jsxs("div", { className: "xcompcol xdev", children: [
    jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Integrations", children: jsx("div", { className: "card-heading", children: heading("Integrations", jsx(iconLibrary("Plug"), { className: "sx-icon" })) }) }),
    jsx(NeuronCard, {}),
    jsx(AroFloSweepCard, {})
  ] });
}

// XERO: the Xero connection card, behind the Xero tile.
function XeroView() {
  return jsx("div", { className: "xcompcol xdev", children: jsx(XeroCard, {}) });
}

// The sixteen function tiles: Dashboard, Icons, Components and Weir first, then the rest in their old order.
const TILES_TOP = [["Dashboard", I_Dash, "dashboard"], ["Icons", iconLibrary("grid"), "icons"], ["Reservoir", I_Reservoir, "components"], ["Weir", I_Weir]];
const TILES_REST = [["Cloudflare", I_Cloudflare], ["GitHub", I_GitHub], ["Redbark", I_Redbark], ["Microsoft", I_Microsoft], ["Xero", I_Xero, "xero"], ["AroFlo", I_AroFlo], ["ElevenLabs", I_ElevenLabs], ["Geoscape", I_Geoscape], ["Open-Meteo", I_OpenMeteo], ["Traccar", I_Traccar], ["Toolbox", iconLibrary("BsTools"), "toolbox"], ["Integrations", iconLibrary("Plug"), "development"]];
const TILES = [...TILES_TOP, ...TILES_REST];

// Which tile the Wall had open. Kept here so coming back from a tool screen opens the same tile, and the Xero sign in return (the address carries xero=) opens the Xero tile.
let WALL_VIEW = "dashboard";

function SinajeeDashboard({ nav, bell, onTool }) {
  const title = COMPONENT;

  const header = jsx(SinajeeTopBar, { nav, bell });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.sinajee });
  const [view, setView0] = useState(() => {
    try { if (/[?&]xero=/.test(window.location.search)) WALL_VIEW = "xero"; } catch (e) { /* no address to read */ }
    return WALL_VIEW;
  });
  const setView = (v) => { WALL_VIEW = v; setView0(v); };
  const [pick, setPick] = useState("");
  const tileGrid = (list, label) => jsx("section", { className: "shortcuts", "aria-label": label, children: list.map(([label, Icon, key], i) => jsxs("button", { type: "button", className: key && key === view ? "tile on" : "tile", "aria-current": key && key === view ? "page" : void 0, "aria-label": label || "Blank tile", onClick: key ? () => setView(key) : void 0, children: [jsx("span", { className: "sjbox", children: Icon ? jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }) : null }), jsx("span", { children: label })] }, i)) });
  const leftColumn = lbdLeftColumn({ title, row: tileGrid(TILES, title) });
  const rightHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Stuff 'n' Things", children: jsx("div", { className: "card-heading", children: heading("Stuff 'n' Things", sxIcon("calendar")) }) });
  const rightBody = jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": "Stuff 'n' Things" });
  const help = jsx("section", { className: "rc-help surface lbd-blank-card xf", "aria-label": "Blank card" });
  const compHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Reservoir Components", children: jsx("div", { className: "card-heading", children: heading("Reservoir Components", jsx(I_Reservoir, { className: "sx-icon" })) }) });
  const compTiles = jsx("section", { className: "shortcuts xcomp", "aria-label": "Components", children: Object.keys(COMPONENT_ICON).map((n) => jsx("button", { type: "button", className: pick === n ? "tile on" : "tile", "aria-label": n, "aria-pressed": pick === n, title: n, onClick: () => setPick(n), children: jsx("span", { className: "sjbox", children: jsx(COMPONENT_ICON[n], { strokeWidth: 1.2, absoluteStrokeWidth: true }) }) }, n)) });
  const compBody = jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": pick || "Component" });
  const compCol = jsxs("div", { className: "xcompcol", children: [compHead, compTiles, compBody] });
  // ICON LIBRARY: three cards like every right hand screen. The header card and the LBD Icons subheader stay put; only the icons scroll, inside the body card. Every icon in the Little Black Dress library, A to Z, six to a row, each with the file name it is saved under (name.svg). The icons in ICON_SECTIONS sit under their own subheader after the general icons.
  const sectioned = ICON_SECTIONS.flatMap(([, names]) => names), allIcons = iconLibraryNames();
  const iconGrid = (names) => jsx("div", { className: "shortcuts xicons", children: names.map((n) => jsxs("div", { className: "tile", title: n + ".svg", children: [jsx(iconLibrary(n), {}), jsx("span", { children: n + ".svg" })] }, n)) });
  const iconsHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Icon Library", children: jsx("div", { className: "card-heading", children: heading("Icon Library", jsx(iconLibrary("grid"), { className: "sx-icon" })) }) });
  const iconsBody = jsxs("section", { className: "rc-body xicbody surface lbd-blank-card", "aria-label": "LBD Icons", children: [
    lbdSubhead(iconLibrary("grid"), "LBD Icons"),
    jsxs("div", { className: "xiconscroll", children: [iconGrid(allIcons.filter((n) => !sectioned.includes(n))), ICON_SECTIONS.map(([title, names]) => jsxs(Fragment, { children: [lbdSubhead(iconLibrary("grid"), title), iconGrid(allIcons.filter((n) => names.includes(n)))] }, title))] })
  ] });
  const rightCards = view === "components" ? [compCol] : view === "icons" ? [iconsHead, iconsBody, help] : view === "toolbox" ? [jsx(ToolboxView, { onTool }, "toolbox")] : view === "development" ? [jsx(DevelopmentView, { onTool }, "development")] : view === "xero" ? [jsx(XeroView, {}, "xero")] : [rightHead, rightBody, help];
  return jsxs("div", { className: "sx sjn lbd-screen-background", children: [
    jsx("style", { children: SJN_CSS }),
    lbdPage(header, [
      navBar,
      leftColumn,
      jsxs("div", { className: "column xf", children: [jsx(SinajeeTasks, {})] }),
      jsx(LbdUpdatesSlot, { children: rightCards })
    ])
  ] });
}

Object.assign(RSV, { SinajeeDashboard, ViewAsBanner });

// The strip that says whose app is being looked at, with the way out. The core loads it while View As is on.
function ViewAsBanner({ person }) {
  return jsxs("div", { role: "status", style: { flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "calc(6px + env(safe-area-inset-top, 0px)) 16px 6px", backgroundColor: C.dark, color: C.white, fontFamily: FONT, fontSize: TYPE.small, fontWeight: CARD_TEXT.weight }, children: [
    jsx("span", { style: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: `Viewing as ${person.display || person.name}, ${person.tier}` }),
    jsx(SmallButton, { onClick: () => startViewAs(null), ariaLabel: "Exit View As", children: "Exit" })
  ] });
}
