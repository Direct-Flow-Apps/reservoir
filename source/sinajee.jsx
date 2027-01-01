// sinajee
// Sinajee dashboard (The Wall): its own file, built to its own JS file (Sinajee-date-vN.js) that the core loads when the Sinajee item of the hamburger menu is opened. Only the developer sees it. It holds its own top bar and its own task cards (Today's Focus and the task card), copied from the core, so nothing here changes any other dashboard and nothing in the core changes this one. The menu bar still comes from the core.
import { useState, useEffect, useRef, Fragment } from "react";
import SJN_CSS from "./Sinajee.css";
import WEIR_ICON_FILES from "weir-icon-library";
import { jsx, jsxs, CID, RSV, lbdTodoNextDue, PREVIEW_BYPASS_AUTH, SIGNED_IN_AS, workerApi, profileApi, todayISO, nowStamp, parseISO, addDays, isoKeyOf, publicHolidayName, nextBusinessDay, fmtDMY, useCheckHold, useLbdUpdateWaiting, useLbdUpdatesOpen, lbdUpdSet, lbdDashVersion, LbdMenuBar, LbdUpdatesSlot, iconLibrary, iconLibraryNames, lbdSubhead, sxIcon, heading, lbdLeftColumn, lbdPage, LbdSignOutButton, lbdDialog, lbdChevron, lbdPaneHead, lbdIconBtn, lbdMainBtn, iconLibraryPicture, lbdDateTile, getApiToken, FLEET_API_URL, accessApi, C, FONT, TYPE, fmtStamp, pickFile, mxLoadImg, useXeroStaff, staffShown, viewAsTierFor, startViewAs, SmallButton } from "./Reservoir Core.jsx";


// =====================================================================
// ICONS: every icon Sinajee uses lives in this one section, nothing else in this file draws or imports an icon.
// =====================================================================
// Library icons: asked for by name from the shared icon library.
const I_Dash = iconLibrary("LayoutDashboard"), I_Reservoir = iconLibrary("Reservoir Central Logo");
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
  "Weir": I_Weir, "Tracking": iconLibrary("GeoAlt"), "Home": iconLibrary("Reservoir Central Logo"), "Personal": iconLibrary("User")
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
  const moreRow = (it) => {
    const label = it.id === CID.home ? "Old Weir" : it.label;
    return jsxs("div", { className: "sjn-top-row", children: [jsx("span", { className: "sjn-top-rowname", children: label }), jsx("button", { type: "button", className: "sjn-top-rowicon", disabled: !!it.noClick, "aria-label": label, onClick: () => pick(it.id === CID.home ? "oldweir" : it.id), children: it.icon(false) })] }, it.id);
  };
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
    delAsk ? lbdDialog({ title: "Archive Scribble", icon: I_Archive, lines: "This scribble will stop and move to history.", onCancel: () => setDelAsk(false), okLabel: "Confirm Archive", onOk: () => { const id = editId; setDelAsk(false); closeForm(); if (fApi && fApi.onArchive) fApi.onArchive(id); } }) : null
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

// The developer tools on the Toolbox card. Games opens in the column, the others open as popups. Only the developer's own people see the full list.
const TOOLBOX_TOOLS = [
  ["games", "Games"], ["loginas", "Login As"], ["logomaker", "Logo Maker"], ["weiricons", "Weir Icon Library"]
];
// WEIR ICON LIBRARY: every icon Weir uses, one SVG file each in source/Weir Icons, keyed by file name without .svg. Shown by the Weir Icon Library row of the Toolbox. The picture logos sit under their own subheader.
const WEIR_ICON_NAMES = Object.keys(WEIR_ICON_FILES).sort((x, y) => x.localeCompare(y, "en-AU", { sensitivity: "base" }));
const WEIR_ICON_LOGOS = ["AroFlo", "OneDrive", "Weir", "Weir Mail", "WeirFix"];
// One Weir icon, drawn from its file exactly as saved.
const weirIcon = (name) => {
  const m = /^<svg([^>]*)>([\s\S]*)<\/svg>\s*$/.exec(WEIR_ICON_FILES[name]);
  const at = (k) => { const r = new RegExp("\\s" + k + '="([^"]*)"').exec(m[1]); return r ? r[1] : void 0; };
  return jsx("svg", { width: at("width"), height: at("height"), viewBox: at("viewBox"), fill: at("fill"), stroke: at("stroke"), strokeWidth: at("stroke-width"), strokeLinecap: at("stroke-linecap"), strokeLinejoin: at("stroke-linejoin"), color: at("color"), "aria-hidden": "true", dangerouslySetInnerHTML: { __html: m[2] } });
};
// ICON LIBRARY SECTIONS: the icons that sit under their own subheader in the Icon Library screen. Every other icon sits under LBD Icons. A name here is the icon file name without .svg.
const ICON_SECTIONS = [
  ["Avatars", ["Andrew", "Andrey", "Chad", "Hamish", "Mark", "Mitch", "Tayler", "Tyler", "Zac"]],
  ["Safety", ["FireSafety", "FirstAid", "Hazard", "PPEBag1", "PPEBag2", "PPEBag3", "PPEBag4", "TestTag"]],
  ["Logos", ["AroFlo", "Burnetts", "Cloudflare", "DFP", "ElevenLabs", "Geoscape", "GitHub", "Microsoft", "NAB", "OneDrive", "OpenMeteo", "Redbark", "Reece", "Reservoir Central Logo", "Reservoir Frontline Logo", "Samios", "Sinajee logo", "Teleca", "Tradelink", "Traccar", "VBA", "WorkSafe", "Xero"]]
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
    live && usage ? { cells: [["Xero Calls Today", `Reservoir Central made ${usage.today} ${usage.today === 1 ? "call" : "calls"} today. ${typeof usage.dayRemaining === "number" ? `Xero says ${usage.dayRemaining.toLocaleString("en-AU")} left.` : "Xero's own figure shows after the next call."}`]] } : null
  ]);
}

function NeuronCard() {
  const [d, setD] = useState(null);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let live = true;
    if (PREVIEW_BYPASS_AUTH) return void 0;
    profileApi("/api/mail/aiusage", { method: "POST", body: JSON.stringify({ id: "jobs", t: Date.now() }) }).then((r) => { if (live && r && r.ok) setD(r); }).catch(() => {});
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
      const r = PREVIEW_BYPASS_AUTH ? { ok: true } : await profileApi("/api/mail/avatarsave", { method: "POST", body: JSON.stringify({ id: "tayler", name: name.trim(), data: made }) });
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

// Friday card game. One board of 25 cards (12 pairs plus a joker in a random spot that never matches), three turns of two flips, prize pairs win. Board and turns are kept per person per Friday on this device. Edit GAMES_PRIZES to change what can be won; every pair that is not a prize is a no prize pair. More prizes in the list means more matches pay out.
var GAMES_TEST = true;

var GAMES_TURNS = 3;

var GAMES_PAIRS = 12;

var GAMES_PRIZES = [
  { big: "$30", label: "KFC voucher" },
  { big: "$50", label: "Total Tools" },
  { big: "Free", label: "Lunch" }
];

var GAMES_CARD_DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<pattern id="rxbd" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.3" fill="#fff"/><circle cx="0" cy="0" r="0.6" fill="#fff"/><circle cx="5" cy="5" r="0.6" fill="#fff"/><circle cx="5" cy="0" r="0.6" fill="#fff"/><circle cx="0" cy="5" r="0.6" fill="#fff"/></pattern>
<pattern id="rxl2" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M2.5 0 L5 2.5 L2.5 5 L0 2.5Z" fill="none" stroke="#fff" stroke-width="0.5"/><circle cx="2.5" cy="2.5" r="0.7" fill="#fff"/><path d="M0 0 L5 5 M5 0 L0 5" stroke="#fff" stroke-width="0.25"/></pattern>
<g id="rxr6"><g fill="#fff"><ellipse cy="-5.5" rx="2.1" ry="5"/><ellipse cy="-5.5" rx="2.1" ry="5" transform="rotate(60)"/><ellipse cy="-5.5" rx="2.1" ry="5" transform="rotate(120)"/><ellipse cy="-5.5" rx="2.1" ry="5" transform="rotate(180)"/><ellipse cy="-5.5" rx="2.1" ry="5" transform="rotate(240)"/><ellipse cy="-5.5" rx="2.1" ry="5" transform="rotate(300)"/></g><circle r="4.4" fill="#434343"/><circle r="3" fill="#F36C34"/><circle r="1.2" fill="#fff"/></g>
<path id="rxcur" d="M0 0 C0 -5 6 -5 6 0 C6 4 1 5 -1 2" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/>
<clipPath id="rxlg"><circle cx="50" cy="70" r="10.5"/></clipPath>
<g id="rxcn"><rect x="8" y="8" width="24" height="24" rx="4" fill="#434343" stroke="#fff" stroke-width="0.9"/><g transform="translate(20 20)"><use href="#rxcur" transform="rotate(0) translate(0 -8)"/><use href="#rxcur" transform="rotate(90) translate(0 -8)"/><use href="#rxcur" transform="rotate(180) translate(0 -8)"/><use href="#rxcur" transform="rotate(270) translate(0 -8)"/><use href="#rxr6" transform="scale(0.9)"/></g></g>
<g id="rxcb"><rect width="100" height="140" rx="7" fill="#fff"/><rect x="5" y="5" width="90" height="130" rx="4" fill="#434343"/><rect x="8" y="8" width="84" height="124" rx="3" fill="none" stroke="#fff" stroke-width="0.6"/>
<path fill-rule="evenodd" fill="url(#rxbd)" d="M10 10 H90 V130 H10Z M22 22 V118 H78 V22Z"/>
<polygon points="27,22 73,22 78,27 78,113 73,118 27,118 22,113 22,27" fill="url(#rxl2)" stroke="#fff" stroke-width="1.2"/>
<polygon points="29,25 71,25 75,29 75,111 71,115 29,115 25,111 25,29" fill="none" stroke="#fff" stroke-width="0.5"/>
<use href="#rxcn"/><use href="#rxcn" transform="translate(100 0) scale(-1 1)"/><use href="#rxcn" transform="translate(0 140) scale(1 -1)"/><use href="#rxcn" transform="translate(100 140) scale(-1 -1)"/>
<g transform="translate(50 70)"><circle r="23" fill="#434343" stroke="#fff" stroke-width="1"/><circle r="20.5" fill="none" stroke="#fff" stroke-width="0.5"/><circle r="17.5" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="1.6 3"/><circle r="13.5" fill="none" stroke="#fff" stroke-width="3.5" stroke-dasharray="0.8 1.1"/><circle r="12" fill="#434343" stroke="#fff" stroke-width="1"/></g>
<image href="${iconLibraryPicture("DFP")}" x="39.5" y="59.5" width="21" height="21" clip-path="url(#rxlg)"/><circle cx="50" cy="70" r="10.5" fill="none" stroke="#fff" stroke-width="1"/></g>
<pattern id="rxcub" width="12" height="20.78" patternUnits="userSpaceOnUse"><g fill="none" stroke="#fff" stroke-width="0.55"><path d="M6 0 L12 3.46 V10.39 L6 13.86 L0 10.39 V3.46Z M0 3.46 L6 6.93 L12 3.46 M6 6.93 V13.86"/><path d="M12 10.39 L18 13.86 V20.78 L12 24.25 L6 20.78 V13.86Z M6 13.86 L12 17.32 L18 13.86 M12 17.32 V24.25"/><path d="M0 10.39 L6 13.86 V20.78 L0 24.25 L-6 20.78 V13.86Z M-6 13.86 L0 17.32 L6 13.86 M0 17.32 V24.25"/></g><path d="M0 3.46 L6 6.93 V13.86 L0 10.39Z M12 10.39 L12 17.32 L6 13.86Z" fill="#fff" fill-opacity="0.16"/></pattern>
<pattern id="rxzh2" width="6" height="18" patternUnits="userSpaceOnUse"><polygon points="0,18 3,3 6,18" fill="#fff"/><circle cx="3" cy="1.2" r="1" fill="#fff"/></pattern>
<pattern id="rxzv2" width="18" height="6" patternUnits="userSpaceOnUse"><polygon points="18,0 3,3 18,6" fill="#fff"/><circle cx="1.2" cy="3" r="1" fill="#fff"/></pattern>
<clipPath id="rxlg2"><circle cx="50" cy="70" r="11.5"/></clipPath>
<g id="rxsh"><path d="M5 5 H27 A22 22 0 0 1 5 27Z" fill="#434343" stroke="#fff" stroke-width="0.8"/><path d="M5 5 H23 A18 18 0 0 1 5 23Z" fill="#fff"/><path d="M5 5 H19 A14 14 0 0 1 5 19Z" fill="#434343"/><path d="M5 5 H15 A10 10 0 0 1 5 15Z" fill="#fff"/><path d="M5 5 H11 A6 6 0 0 1 5 11Z" fill="#F36C34"/></g>
<g id="rxcb2"><rect width="100" height="140" rx="7" fill="#fff"/><rect x="5" y="5" width="90" height="130" rx="4" fill="#434343"/><rect x="8" y="8" width="84" height="124" rx="3" fill="none" stroke="#fff" stroke-width="1.4"/><rect x="11" y="11" width="78" height="118" rx="2" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 1.6"/><rect x="14" y="14" width="72" height="112" rx="2" fill="none" stroke="#fff" stroke-width="0.6"/>
<polygon points="30,20 70,20 80,30 80,110 70,120 30,120 20,110 20,30" fill="url(#rxcub)" stroke="#fff" stroke-width="1.3"/>
<rect x="30" y="8" width="40" height="12" fill="url(#rxzh2)"/><rect x="30" y="120" width="40" height="12" fill="url(#rxzh2)" transform="rotate(180 50 126)"/><rect x="8" y="30" width="12" height="80" fill="url(#rxzv2)"/><rect x="80" y="30" width="12" height="80" fill="url(#rxzv2)" transform="rotate(180 86 70)"/>
<use href="#rxsh"/><use href="#rxsh" transform="translate(100 0) scale(-1 1)"/><use href="#rxsh" transform="translate(0 140) scale(1 -1)"/><use href="#rxsh" transform="translate(100 140) scale(-1 -1)"/>
<g transform="translate(50 70)"><circle r="24" fill="#434343" stroke="#fff" stroke-width="1.4"/><circle r="14" fill="none" stroke="#fff" stroke-width="18" stroke-dasharray="1.3 3.07"/><circle r="22" fill="none" stroke="#fff" stroke-width="0.5"/><circle r="14.5" fill="#434343" stroke="#fff" stroke-width="1.2"/><circle r="13" fill="none" stroke="#fff" stroke-width="0.5"/></g>
<image href="${iconLibraryPicture("DFP")}" x="38.5" y="58.5" width="23" height="23" clip-path="url(#rxlg2)"/><circle cx="50" cy="70" r="11.5" fill="none" stroke="#fff" stroke-width="1"/></g>
</defs></svg>`;

var GAMES_JOKER_SRC = "data:image/jpeg;base64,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";

function gamesKey() {
  const d = new Date();
  return `rxGames.${SIGNED_IN_AS || "anon"}.${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function gamesLoad() {
  try { const raw = localStorage.getItem(gamesKey()); const v = raw ? JSON.parse(raw) : null; return v && v.order && v.order.length === GAMES_PAIRS * 2 + 1 ? v : null; } catch (e) { return null; }
}

function gamesSave(s) {
  try { localStorage.setItem(gamesKey(), JSON.stringify(s)); } catch (e) {}
}

function gamesIsFriday() { return GAMES_TEST || new Date().getDay() === 5; }

function gamesNextBack() {
  const key = `rxGamesBack.${SIGNED_IN_AS || "anon"}`;
  let last = 1;
  try { const raw = localStorage.getItem(key); if (raw !== null) last = parseInt(raw, 10) || 0; } catch (e) {}
  const next = (last + 1) % 2;
  try { localStorage.setItem(key, String(next)); } catch (e) {}
  return next;
}

function gamesScatter(a) {
  const far = (i, j) => Math.hypot(Math.floor(i / 5) - Math.floor(j / 5), i % 5 - j % 5) >= 2.8;
  const bad = () => {
    let n = 0;
    for (let i = 0; i < a.length; i++) { if (a[i] < 0) continue; for (let j = i + 1; j < a.length; j++) { if (a[j] === a[i] && !far(i, j)) n++; } }
    return n;
  };
  let score = bad();
  for (let t = 0; t < 6000 && score > 0; t++) {
    const i = Math.floor(Math.random() * a.length), j = Math.floor(Math.random() * a.length);
    if (i === j) continue;
    const x = a[i]; a[i] = a[j]; a[j] = x;
    const ns = bad();
    if (ns <= score) score = ns; else { const y = a[i]; a[i] = a[j]; a[j] = y; }
  }
}

function gamesNewBoard() {
  const a = [];
  for (let p = 0; p < GAMES_PAIRS; p++) { a.push(p); a.push(p); }
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  a.splice(Math.floor(Math.random() * (a.length + 1)), 0, -1);
  gamesScatter(a);
  return { order: a, matched: [], turns: GAMES_TURNS, won: null, back: gamesNextBack() };
}

function GamesCardBack({ back }) {
  return jsx("svg", { viewBox: "0 0 100 140", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", style: { display: "block" }, "aria-hidden": "true", children: jsx("use", { href: back === 1 ? "#rxcb2" : "#rxcb" }) });
}

var GAMES_SUITS = [
  { red: false, d: "M7.184 11.246A3.5 3.5 0 0 1 1 9c0-1.602 1.14-2.633 2.66-4.008C4.986 3.792 6.602 2.33 8 0c1.398 2.33 3.014 3.792 4.34 4.992C13.86 6.367 15 7.398 15 9a3.5 3.5 0 0 1-6.184 2.246 20 20 0 0 0 1.582 2.907c.231.35-.02.847-.438.847H6.04c-.419 0-.67-.497-.438-.847a20 20 0 0 0 1.582-2.907" },
  { red: true, d: "M4 1c2.21 0 4 1.755 4 3.92C8 2.755 9.79 1 12 1s4 1.755 4 3.92c0 3.263-3.234 4.414-7.608 9.608a.513.513 0 0 1-.784 0C3.234 9.334 0 8.183 0 4.92 0 2.755 1.79 1 4 1" },
  { red: false, d: "M11.5 12.5a3.5 3.5 0 0 1-2.684-1.254 20 20 0 0 0 1.582 2.907c.231.35-.02.847-.438.847H6.04c-.419 0-.67-.497-.438-.847a20 20 0 0 0 1.582-2.907 3.5 3.5 0 1 1-2.538-5.743 3.5 3.5 0 1 1 6.708 0A3.5 3.5 0 1 1 11.5 12.5" },
  { red: true, d: "M2.45 7.4 7.2 1.067a1 1 0 0 1 1.6 0L13.55 7.4a1 1 0 0 1 0 1.2L8.8 14.933a1 1 0 0 1-1.6 0L2.45 8.6a1 1 0 0 1 0-1.2" }
];

function gamesRankCard(s, rank) {
  const col = s.red ? "var(--lbd-critical-red)" : "#434343";
  const five = rank === "5";
  const corner = [
    jsx("text", { x: 14, y: 29, textAnchor: "middle", fontSize: 15, fill: col, style: { fontFamily: "var(--lbd-font-family)" }, children: rank }, "t"),
    jsx("path", { d: s.d, fill: col, transform: "translate(10.4 33) scale(0.45)" }, "s")
  ];
  const pip = (cx, cy, flip, k) => jsx("path", { d: s.d, fill: col, transform: `translate(${cx} ${cy}) rotate(${flip ? 180 : 0}) scale(1.8) translate(-8 -8)` }, k);
  const pips = [[33, 42], [67, 42], [50, 75], [33, 108], [67, 108]].map((c, k) => pip(c[0], c[1], c[1] > 75, k));
  return jsxs("g", { children: [
    ...corner,
    five ? jsx("g", { children: pips }) : jsx("path", { d: s.d, fill: col, transform: "translate(26 51) scale(3)" }),
    jsx("g", { transform: "rotate(180 50 75)", children: corner })
  ] });
}

var GAMES_DUDS = [
  ...GAMES_SUITS.map((s) => () => gamesRankCard(s, "A")),
  ...GAMES_SUITS.map((s) => () => gamesRankCard(s, "5")),
  () => jsx("rect", { x: 32, y: 57, width: 36, height: 36 }),
  () => jsx("polygon", { points: "50,56 70,92 30,92" }),
  () => jsx("polygon", { points: "50,56 68,66 68,84 50,94 32,84 32,66" }),
  () => jsx("polygon", { points: "50,55 56,69 71,70 59,80 63,95 50,87 37,95 41,80 29,70 44,69" }),
  () => jsxs("g", { children: [jsx("rect", { x: 32, y: 57, width: 8, height: 36 }), jsx("rect", { x: 46, y: 57, width: 8, height: 36 }), jsx("rect", { x: 60, y: 57, width: 8, height: 36 })] }),
  () => jsx("path", { d: "M50 56 C50 56 34 76 34 85 a16 16 0 0 0 32 0 C66 76 50 56 50 56Z" }),
  () => jsx("path", { d: "M32 85 A18 18 0 0 1 68 85 Z" })
];

function GamesCardFace({ pair }) {
  if (pair < 0) return jsxs("svg", { viewBox: "0 0 100 140", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", style: { display: "block" }, role: "img", "aria-label": "Joker", children: [
    jsx("defs", { children: jsx("clipPath", { id: "rxjk", children: jsx("rect", { x: 3, y: 3, width: 94, height: 134, rx: 5 }) }) }),
    jsx("rect", { x: 1, y: 1, width: 98, height: 138, rx: 7, fill: "#fff", stroke: "#434343", strokeWidth: 2 }),
    jsx("image", { href: GAMES_JOKER_SRC, x: 5, y: 5, width: 90, height: 130, preserveAspectRatio: "xMidYMid meet", clipPath: "url(#rxjk)" })
  ] });
  const prize = pair < GAMES_PRIZES.length ? GAMES_PRIZES[pair] : null;
  const base = jsx("rect", { x: 1, y: 1, width: 98, height: 138, rx: 7, fill: "#fff", stroke: "#434343", strokeWidth: 2 });
  if (pair === GAMES_BONUS) return jsxs("svg", { viewBox: "0 0 100 140", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", style: { display: "block", fontFamily: "var(--lbd-font-family)" }, role: "img", "aria-label": "Extra turn", children: [
    base,
    jsx("path", { d: "M1 8 a7 7 0 0 1 7 -7 H92 a7 7 0 0 1 7 7 V34 H1Z", fill: GAMES_BONUS_COL }),
    jsx("text", { x: 50, y: 23, textAnchor: "middle", fontSize: 12, fill: "#fff", children: "Bonus" }),
    jsx("text", { x: 50, y: 83, textAnchor: "middle", fontSize: 34, fill: GAMES_BONUS_COL, children: "+1" }),
    jsx("text", { x: 50, y: 107, textAnchor: "middle", fontSize: 12, fill: "#434343", children: "Extra turn" })
  ] });
  if (prize) return jsxs("svg", { viewBox: "0 0 100 140", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", style: { display: "block", fontFamily: "var(--lbd-font-family)" }, role: "img", "aria-label": `${prize.big} ${prize.label}`, children: [
    base,
    jsx("path", { d: "M1 8 a7 7 0 0 1 7 -7 H92 a7 7 0 0 1 7 7 V34 H1Z", style: { fill: "var(--accent)" } }),
    jsx("text", { x: 50, y: 23, textAnchor: "middle", fontSize: 12, fill: "#fff", children: "Prize" }),
    jsx("text", { x: 50, y: 83, textAnchor: "middle", fontSize: 34, fill: "#434343", children: prize.big }),
    jsx("text", { x: 50, y: 107, textAnchor: "middle", fontSize: 12, fill: "#434343", children: prize.label })
  ] });
  const shape = GAMES_DUDS[(pair - GAMES_PRIZES.length) % GAMES_DUDS.length];
  return jsxs("svg", { viewBox: "0 0 100 140", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", style: { display: "block" }, "aria-hidden": "true", children: [base, jsx("g", { fill: "#434343", transform: "translate(0 -5)", children: shape() })] });
}

function GamesFlip({ up, pair, back }) {
  const face = { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };
  return jsx("div", { style: { perspective: 600, width: "100%", height: "100%" }, children: jsxs("div", { style: { position: "relative", width: "100%", height: "100%", transformStyle: "preserve-3d", transition: "transform 500ms ease", transform: up ? "rotateY(180deg)" : "rotateY(0deg)" }, children: [
    jsx("div", { style: face, children: jsx(GamesCardBack, { back }) }),
    jsx("div", { style: { ...face, transform: "rotateY(180deg)" }, children: jsx(GamesCardFace, { pair }) })
  ] }) });
}

var GAMES_DAILY_POINTS = 10;

function gamesPoints() {
  const key = `rxGamesPts.${SIGNED_IN_AS || "anon"}`;
  const d = new Date();
  const today = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  let s = { total: 0, last: "" };
  try { const raw = localStorage.getItem(key); if (raw) s = JSON.parse(raw); } catch (e) {}
  if (s.last !== today) {
    s = { total: (s.total || 0) + GAMES_DAILY_POINTS, last: today };
    try { localStorage.setItem(key, JSON.stringify(s)); } catch (e) {}
  }
  return s.total;
}

var GAMES_ACE_FIRST = GAMES_PRIZES.length;

var GAMES_ACE_POINTS = 50;

var GAMES_FIVE_FIRST = GAMES_PRIZES.length + 4;

var GAMES_FIVE_POINTS = 5;

var GAMES_BONUS = GAMES_PRIZES.length + 8;

var GAMES_BONUS_COL = "#7B3FA0";

function gamesPairPoints(f) {
  if (f >= GAMES_ACE_FIRST && f < GAMES_ACE_FIRST + 4) return GAMES_ACE_POINTS;
  if (f >= GAMES_FIVE_FIRST && f < GAMES_FIVE_FIRST + 4) return GAMES_FIVE_POINTS;
  return 0;
}

function gamesAddPoints(n) {
  const key = `rxGamesPts.${SIGNED_IN_AS || "anon"}`;
  let s = { total: 0, last: "" };
  try { const raw = localStorage.getItem(key); if (raw) s = JSON.parse(raw); } catch (e) {}
  s = { ...s, total: (s.total || 0) + n };
  try { localStorage.setItem(key, JSON.stringify(s)); } catch (e) {}
  return s.total;
}

// The Games screen inside the Toolbox: points, the Friday game and the board.
function GamesView({ onBack }) {
  const friday = gamesIsFriday();
  const [view, setView] = useState("hub");
  const [points, setPoints] = useState(() => gamesPoints());
  const [g, setG] = useState(() => {
    if (!friday) return null;
    const s = GAMES_TEST ? null : gamesLoad();
    if (s) return s;
    const n = gamesNewBoard();
    gamesSave(n);
    return n;
  });
  const [open, setOpen] = useState([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const timer = useRef(null);
  const [showAll, setShowAll] = useState(0);
  const finished = !!g && (g.turns <= 0 || !!g.won);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => {
    if (!finished || busy || view !== "play") return void 0;
    let n = 0;
    let iv = null;
    const start = setTimeout(() => {
      iv = setInterval(() => { n += 1; setShowAll(n); if (g && n >= g.order.length && iv) clearInterval(iv); }, 130);
    }, 800);
    return () => { clearTimeout(start); if (iv) clearInterval(iv); };
  }, [finished, busy, view]);
  const tap = (i) => {
    if (!g || busy || g.turns <= 0 || g.won || g.matched.includes(i) || open.includes(i)) return;
    const next = [...open, i];
    setOpen(next);
    if (next.length < 2) return;
    const a = next[0], b = next[1];
    const hit = g.order[a] === g.order[b];
    const f = g.order[a];
    const prize = hit && f < GAMES_PRIZES.length ? GAMES_PRIZES[f] : null;
    const ng = { ...g, turns: prize ? 0 : g.turns - 1 + (hit && f === GAMES_BONUS ? 1 : 0), matched: hit ? [...g.matched, a, b] : g.matched, won: prize ? `${prize.big} ${prize.label}` : g.won };
    const won = hit ? gamesPairPoints(f) : 0;
    if (won) setPoints(gamesAddPoints(won));
    gamesSave(ng);
    setG(ng);
    setBusy(true);
    setMsg(prize ? `Match. You won ${ng.won}.` : hit && f === GAMES_BONUS ? "Match. Extra turn." : won ? `Match. ${won} points.` : hit ? "Match, no prize on that pair." : g.order[a] < 0 || g.order[b] < 0 ? "Joker. No match." : "No match.");
    timer.current = setTimeout(() => { setOpen([]); setBusy(false); }, hit ? 1200 : 900);
  };
  const reset = () => { if (timer.current) clearTimeout(timer.current); const n = gamesNewBoard(); gamesSave(n); setG(n); setOpen([]); setBusy(false); setMsg(""); setShowAll(0); };
  const defs = jsx("div", { className: "xgdefs", dangerouslySetInnerHTML: { __html: GAMES_CARD_DEFS } }, "defs");
  const top = lbdPaneHead("Games", "Trophy", view === "play" ? () => setView("hub") : onBack);
  const card = (label, extra, body, cls) => jsxs("section", { className: (cls ? cls + " " : "") + "surface lbd-blank-card", "aria-label": label, children: [
    jsxs("div", { className: "card-heading", children: [heading(label, sxIcon("target")), extra || null] }),
    ...body
  ] });
  const line = (text) => jsx("div", { className: "xnote", children: jsx("p", { children: text }) }, "line");
  if (view === "play" && friday && g) {
    const mp = g.matched.filter((_, k) => k % 2 === 0).map((i) => g.order[i]);
    const mpts = mp.reduce((t, f) => t + gamesPairPoints(f), 0);
    const tally = `${mp.length} ${mp.length === 1 ? "pair" : "pairs"} matched${mpts ? `, ${mpts} points` : ""}.`;
    const status = g.won && !busy ? `You won ${g.won}. Show Tayler.${mpts ? ` Plus ${mpts} points.` : ""}` : g.turns <= 0 && !busy ? (mp.length ? tally : "No luck. See you next Friday.") : msg || `${Math.max(0, g.turns)} of ${GAMES_TURNS} turns left`;
    return jsxs("div", { className: "xcompcol xdev", children: [
      defs,
      top,
      card("Match Two", GAMES_TEST ? lbdIconBtn("Plus", "Test: new board", reset) : null, [
        jsx("div", { className: "xgwrap", children: jsx("div", { className: "xgboard", children: g.order.map((pair, i) => {
          const up = g.matched.includes(i) || open.includes(i) || finished && i < showAll;
          const faded = finished && i < showAll && g.matched.length > 0 && !g.matched.includes(i);
          return jsx("button", { type: "button", className: "xgcard" + (faded ? " faded" : ""), onClick: () => tap(i), "aria-label": up ? "Face up card" : "Face down card", children: jsx("div", { children: jsx(GamesFlip, { up, pair, back: g.back }) }) }, i);
        }) }) }, "board"),
        line(status)
      ], "rc-body")
    ] });
  }
  return jsxs("div", { className: "xcompcol xdev", children: [
    defs,
    top,
    card("Your Points", null, [jsx("strong", { className: "xgpoints", children: String(points) }, "points"), line(`You earn ${GAMES_DAILY_POINTS} points each day you open Games.`)]),
    card(friday ? "Friday Game" : "Opens Friday", null, [line(friday ? `Pick two cards. Match a prize pair and it is yours. You get ${GAMES_TURNS} turns each Friday.` : "The card game opens every Friday. Pick two cards, match a prize pair and it is yours.")]),
    card(friday ? "Today" : "Locked", null, [line(friday ? "Ready to play" : "Back soon"), friday ? jsx("div", { className: "xtiles", children: lbdMainBtn("Play", () => setView("play")) }, "play") : null], "rc-body")
  ] });
}

// TOOLBOX: its header, then the tool list filling the rest of the column, and the two tools that open as popups.
function ToolboxView({ onOpen }) {
  const [popup, setPopup] = useState("");
  if (popup === "games") return jsx(GamesView, { onBack: () => setPopup("") });
  return jsxs("div", { className: "xcompcol xdev", children: [
    jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Toolbox", children: jsx("div", { className: "card-heading", children: heading("Toolbox", jsx(iconLibrary("BsTools"), { className: "sx-icon" })) }) }),
    jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": "Tools", children: jsx("div", { className: "lbd-rows card-rows", children: TOOLBOX_TOOLS.map(([id, label]) => jsxs("button", { type: "button", className: "lbd-row", "aria-label": label, onClick: () => id === "weiricons" ? onOpen(id) : setPopup(id), children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: label }) }), lbdChevron()] }, id)) }) }),
    popup === "loginas" ? jsx(LoginAsDialog, { onClose: () => setPopup("") }) : null,
    popup === "logomaker" ? jsx(LogoMakerDialog, { onClose: () => setPopup("") }) : null
  ] });
}

// INTEGRATIONS: the cards for the outside services. The AroFlo Sweep takes the room left under the other cards and scrolls inside itself. The Xero card sits behind the Xero tile.
function DevelopmentView() {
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
const TILES_TOP = [["Dashboard", I_Dash, "dashboard"], ["Icons", iconLibrary("grid"), "icons"], ["Reservoir Central", I_Reservoir, "components"], ["Weir", I_Weir]];
const TILES_REST = [["Cloudflare", I_Cloudflare], ["GitHub", I_GitHub], ["Redbark", I_Redbark], ["Microsoft", I_Microsoft], ["Xero", I_Xero, "xero"], ["AroFlo", I_AroFlo], ["ElevenLabs", I_ElevenLabs], ["Geoscape", I_Geoscape], ["Open-Meteo", I_OpenMeteo], ["Traccar", I_Traccar], ["Toolbox", iconLibrary("BsTools"), "toolbox"], ["Integrations", iconLibrary("Plug"), "development"]];
const TILES = [...TILES_TOP, ...TILES_REST];

// Which tile the Wall had open. Kept here so coming back from a tool screen opens the same tile, and the Xero sign in return (the address carries xero=) opens the Xero tile.
let WALL_VIEW = "dashboard";

function SinajeeDashboard({ nav, bell }) {
  const title = COMPONENT;

  const header = jsx(SinajeeTopBar, { nav, bell });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.sinajee });
  const [view, setView0] = useState(() => {
    try { if (/[?&]xero=/.test(window.location.search)) WALL_VIEW = "xero"; } catch (e) { /* no address to read */ }
    return WALL_VIEW;
  });
  const setView = (v) => { WALL_VIEW = v; setView0(v); };
  const [pick, setPick] = useState("");
  // The Weir Icon Library belongs to the Toolbox, so the Toolbox tile stays lit while it shows.
  const shown = view === "weiricons" ? "toolbox" : view;
  const tileGrid = (list, label) => jsx("section", { className: "shortcuts", "aria-label": label, children: list.map(([label, Icon, key], i) => jsxs("button", { type: "button", className: key && key === shown ? "tile on" : "tile", "aria-current": key && key === shown ? "page" : void 0, "aria-label": label || "Blank tile", onClick: key ? () => setView(key) : void 0, children: [jsx("span", { className: "sjbox", children: Icon ? jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }) : null }), jsx("span", { children: label })] }, i)) });
  const leftColumn = lbdLeftColumn({ title, row: tileGrid(TILES, title) });
  const rightHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Stuff 'n' Things", children: jsx("div", { className: "card-heading", children: heading("Stuff 'n' Things", sxIcon("calendar")) }) });
  const rightBody = jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": "Stuff 'n' Things" });
  const help = jsx("section", { className: "rc-help surface lbd-blank-card xf", "aria-label": "Blank card" });
  const compHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Reservoir Central Components", children: jsx("div", { className: "card-heading", children: heading("Reservoir Central Components", jsx(I_Reservoir, { className: "sx-icon" })) }) });
  const compTiles = jsx("section", { className: "shortcuts xcomp", "aria-label": "Components", children: Object.keys(COMPONENT_ICON).map((n) => jsx("button", { type: "button", className: pick === n ? "tile on" : "tile", "aria-label": n, "aria-pressed": pick === n, title: n, onClick: () => setPick(n), children: jsx("span", { className: "sjbox", children: jsx(COMPONENT_ICON[n], { strokeWidth: 1.2, absoluteStrokeWidth: true }) }) }, n)) });
  const compBody = jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": pick || "Component" });
  const compCol = jsxs("div", { className: "xcompcol", children: [compHead, compTiles, compBody] });
  // ICON LIBRARY: three cards like every right hand screen. The header card and the LBD Icons subheader stay put; only the icons scroll, inside the body card. Every icon in the Little Black Dress library, A to Z, six to a row, each with the file name it is saved under (name.svg). The icons in ICON_SECTIONS sit under their own subheader after the general icons.
  const sectioned = ICON_SECTIONS.flatMap(([, names]) => names), allIcons = iconLibraryNames();
  const iconGrid = (names, draw = (n) => jsx(iconLibrary(n), {})) => jsx("div", { className: "shortcuts xicons", children: names.map((n) => jsxs("div", { className: "tile", title: n + ".svg", children: [draw(n), jsx("span", { children: n + ".svg" })] }, n)) });
  const iconsHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Icon Library", children: jsx("div", { className: "card-heading", children: heading("Icon Library", jsx(iconLibrary("grid"), { className: "sx-icon" })) }) });
  const iconsBody = jsxs("section", { className: "rc-body xicbody surface lbd-blank-card", "aria-label": "LBD Icons", children: [
    lbdSubhead(iconLibrary("grid"), "LBD Icons"),
    jsxs("div", { className: "xiconscroll", children: [iconGrid(allIcons.filter((n) => !sectioned.includes(n))), ICON_SECTIONS.map(([title, names]) => jsxs(Fragment, { children: [lbdSubhead(iconLibrary("grid"), title), iconGrid(allIcons.filter((n) => names.includes(n)))] }, title))] })
  ] });
  // WEIR ICON LIBRARY: the Icon Library screen again, showing the Weir icons. Opened from its row in the Toolbox.
  const weirIconsHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Weir Icon Library", children: jsx("div", { className: "card-heading", children: heading("Weir Icon Library", jsx(I_Weir, { className: "sx-icon" })) }) });
  const weirIconsBody = jsxs("section", { className: "rc-body xicbody surface lbd-blank-card", "aria-label": "Weir Icons", children: [
    lbdSubhead(iconLibrary("grid"), "Weir Icons"),
    jsxs("div", { className: "xiconscroll", children: [iconGrid(WEIR_ICON_NAMES.filter((n) => !WEIR_ICON_LOGOS.includes(n)), weirIcon), lbdSubhead(iconLibrary("grid"), "Logos"), iconGrid(WEIR_ICON_NAMES.filter((n) => WEIR_ICON_LOGOS.includes(n)), weirIcon)] })
  ] });
  const rightCards = view === "components" ? [compCol] : view === "icons" ? [iconsHead, iconsBody, help] : view === "weiricons" ? [weirIconsHead, weirIconsBody, help] : view === "toolbox" ? [jsx(ToolboxView, { onOpen: setView }, "toolbox")] : view === "development" ? [jsx(DevelopmentView, {}, "development")] : view === "xero" ? [jsx(XeroView, {}, "xero")] : [rightHead, rightBody, help];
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
  return jsxs("div", { role: "status", style: { flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "calc(6px + env(safe-area-inset-top, 0px)) 16px 6px", backgroundColor: C.dark, color: C.white, fontFamily: FONT, fontSize: TYPE.small, fontWeight: 400 }, children: [
    jsx("span", { style: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: `Viewing as ${person.display || person.name}, ${person.tier}` }),
    jsx(SmallButton, { onClick: () => startViewAs(null), ariaLabel: "Exit View As", children: "Exit" })
  ] });
}
