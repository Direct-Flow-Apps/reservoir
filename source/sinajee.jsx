// sinajee
// Sinajee dashboard (The Wall): its own file, built to its own JS file (Sinajee-date-vN.js) that the core loads when the Sinajee item of the hamburger menu is opened. Only the developer sees it. It holds its own top bar and its own task cards (Today's Focus and the task card), copied from the core, so nothing here changes any other dashboard and nothing in the core changes this one. The menu bar still comes from the core.
import { useState, useEffect, useRef, Fragment } from "react";
import SJN_CSS from "./Sinajee.css";
import { jsx, jsxs, CID, RSV, ACCESS, PREVIEW_BYPASS_AUTH, SIGNED_IN_AS, workerApi, profileApi, todayISO, nowStamp, parseISO, addDays, isoKeyOf, publicHolidayName, nextBusinessDay, fmtDMY, preferredFull, useCheckHold, useLbdUpdateWaiting, useLbdUpdatesOpen, lbdUpdSet, lbdDashVersion, LbdMenuBar, LbdUpdatesSlot, iconLibrary } from "./sinajee-Core.jsx";

const I_Tile = iconLibrary("Square"), I_Dash = iconLibrary("LayoutDashboard");

// The name of this dashboard, shown in its header bar. The task workspace and the Updates screen know it as Sinajee.
const COMPONENT = "The Wall";
const WORKSPACE = "Sinajee";
const DASH_KEY = "sinajee";
// Every Reservoir component a scribble can be for.
const COMPONENTS = ["Core", "Finance", "Workplace Culture", "The Boardroom", "Operations", "Support", "Quality", "Dashboard Template", "Sinajee"];

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });

// ##################################################################################################
// # TOP BAR: Sinajee's own copy. The Sinajee logo and name, then Updates, the bell and the hamburger.#
// ##################################################################################################
function SinajeeTopBar({ nav, bell }) {
  const [more, setMore] = useState(false);
  const updOpen = useLbdUpdatesOpen();
  const updWaiting = useLbdUpdateWaiting(DASH_KEY, lbdDashVersion(DASH_KEY));
  const unread = bell && bell.unreadCount || 0;
  const icon = (name) => jsx(iconLibrary(name), { className: "sx-icon" });
  const pick = (id) => { setMore(false); if (id !== CID.sinajee) nav.onPick(id); };
  const moreRow = (it) => jsxs("div", { className: "sjn-top-row", children: [jsx("span", { className: "sjn-top-rowname", children: it.label }), jsx("button", { type: "button", className: "sjn-top-rowicon", disabled: !!it.noClick, "aria-label": it.label, onClick: () => pick(it.id), children: it.icon(false) })] }, it.id);
  return jsxs("header", { className: "sjn-topbar", children: [
    jsx("div", { className: "sjn-top-logo", children: jsx(iconLibrary("Sinajee"), { size: 34 }) }),
    jsx("p", { className: "sjn-top-brand", children: "Sinajee" }),
    jsxs("div", { className: "sjn-top-actions", children: [
      jsxs("button", { type: "button", className: "sjn-top-btn sjn-top-updates" + (updWaiting ? " wait" : ""), onClick: () => lbdUpdSet(true), "aria-label": updWaiting ? "Updates, update waiting" : "Updates", "aria-pressed": updOpen, children: icon("updates") }),
      jsxs("button", { type: "button", className: "sjn-top-btn", onClick: () => bell && bell.onBell && bell.onBell(), "aria-label": unread > 0 ? `Notifications, ${unread} waiting` : "Notifications", children: [icon("bell"), unread > 0 ? jsx("span", { className: "sjn-top-badge", children: unread > 9 ? "9+" : unread }) : null] }),
      ACCESS.developer ? jsx("button", { type: "button", className: "sjn-top-btn sjn-top-more", onClick: () => setMore(!more), "aria-expanded": more, "aria-label": "More", title: "More", children: icon("more") }) : null
    ] }),
    jsxs("div", { className: "sjn-top-alerts", "aria-hidden": "true", children: [
      jsx("div", { className: "btn", children: updWaiting ? jsx("span", { className: "upd blink" }) : null }, "u"),
      jsx("div", { className: "btn", children: unread > 0 ? jsx("span", { className: "bell" }) : null }, "b"),
      ACCESS.developer ? jsx("div", { className: "btn more" }, "m") : null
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
  const nextDue = (r, d) => RSV.todoNextDue(r, d);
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

const TL_I = {};


// The state and logic both cards share (the selected list, the add and edit form, ticking, the order). A dashboard calls this once with its own component name and the people a task can be given to, then hands the result to both cards.
function useLbdTaskLists(component, decorate) {
  // Who a task can be given to: the people whose status is Active in the Xero staff table, names only. Read here once for every dashboard, never kept in a dashboard and never a fixed list.
  const [people, setPeople] = useState([]);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !ACCESS.senior) return void 0;
    let live = true;
    profileApi("/api/team/names").then((j) => { if (live && j && Array.isArray(j.names)) setPeople(j.names); }).catch((e) => console.error("Team names load failed", e));
    return () => { live = false; };
  }, []);
  const [focus, setFocus] = useState("today");
  const [taskAdd, setTaskAdd] = useState(false);
  const [orderKind, setOrderKind] = useState("");
  const [dragO, setDragO] = useState(null);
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
  const [tickedIds, setTickedIds] = useState([]);
  const tickHoldFn = useCheckHold();
  const tickHold = tickHoldFn.held;
  const [detId, setDetId] = useState(null);
  const store = useComponentTasks(component);
  const fApi = { people, tasks: decorate ? decorate(store.tasks) : store.tasks, group: String(component).replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase()), onToggle: store.toggle, onUntick: store.untick, onEdit: store.edit, onArchive: store.archive, onOrder: store.order, onAdd: store.add };
  const fTasks = fApi.tasks;
  useEffect(() => { setDetId(null); }, [focus]);
  const tdy = todayISO();
  const fOpen = fTasks ? fTasks.filter((t) => !t.done) : [];
  const fOpenToday = fOpen.filter((t) => t.due && t.due <= tdy);
  const byTitle = (x, y) => String(x.title).localeCompare(String(y.title), void 0, { sensitivity: "base", numeric: true });
  const kindRank = (t) => { const k = t.repeat && t.repeat.type; return k === "daily" ? 0 : k === "weekly" ? 1 : k === "monthly" ? 2 : 3; };
  const ordOf = (t) => Number(t.ord) > 0 ? Number(t.ord) : 1e9;
  const fToday = (fTasks ? fTasks.filter((t) => (!t.done && t.due && t.due <= tdy) || tickHold.includes(t.id)) : fOpenToday).slice().sort((x, y) => (kindRank(x) - kindRank(y)) || (kindRank(x) < 3 ? ordOf(x) - ordOf(y) : 0) || byTitle(x, y));
  const fTotal = fOpen.slice().sort(byTitle);
  const dailyList = fOpen.filter((t) => !!(t.repeat && t.repeat.type === (orderKind || "daily"))).map((t, i) => ({ t, i })).sort((a, b) => ((Number(a.t.ord) > 0 ? Number(a.t.ord) : 1e9) - (Number(b.t.ord) > 0 ? Number(b.t.ord) : 1e9)) || a.i - b.i).map((o) => o.t);
  const tickTask = (t) => { setDetId(null); setTickedIds((l) => l.includes(t.id) ? l : [...l, t.id]); tickHoldFn.hold(t.id); fApi.onToggle(t.id); };
  const untickTask = (t) => { setTickedIds((l) => l.filter((x) => x !== t.id)); fApi.onUntick(t.id); };
  const fDoneToday = (fTasks || []).filter((t) => t.done && (tickedIds.includes(t.id) || String(t.doneOn || "").slice(0, 10) === tdy));
  const doneToday = fDoneToday.length > 0;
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

// SECTION 1, TODAY'S FOCUS: the ring, the three counts, and which list the card below shows.
function LbdTodaysFocus({ tl }) {
  const { focus, setFocus, fOpen, fOpenToday, fDoneToday } = tl;
  // The counts hold still while tasks are ticked: Due Today is what was due today (still open plus already completed), Workspace Tasks is every task in the workspace (open plus completed today). Only Completed Today moves. The ring fills with Completed Today out of Due Today, and the number in the ring is how many are still due today, counting down as each is ticked.
  const dueTotal = fOpenToday.length + fDoneToday.length;
  const wsTotal = fOpen.length + fDoneToday.length;
  const ringPct = dueTotal ? Math.min(100, Math.round(fDoneToday.length / dueTotal * 100)) : 0;
  const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });
  return jsxs("section", { className: "tasks surface lbd-blank-card", "aria-label": "Scribble List", children: [
      jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [sxIcon("LineSquiggle"), jsx("div", { children: jsx("h2", { children: "Scribble List" }) })] }) }),
      jsxs("div", { className: "task-content", children: [
        jsx("div", { className: "task-ring", style: { background: `conic-gradient(var(--accent) 0 ${ringPct}%,var(--lbd-grey-d13) 0)` }, "aria-label": `${fOpenToday.length} due today still to do`, children: jsx("div", { children: jsx("strong", { children: fOpenToday.length }) }) }),
        jsx("div", { className: "task-list", children: [["all", wsTotal, "Workspace Scribbles"], ["today", dueTotal, "Due Today"], ["done", fDoneToday.length, "Completed Today"]].map(([k, n, l]) => jsxs("button", { type: "button", key: k, className: "task-item xfocus" + (focus === k ? " on" : ""), "aria-pressed": focus === k, onClick: () => setFocus(k), children: [jsx("span", { className: "task-num", children: n }), jsx("span", { children: l }), sxIcon("arrow")] })) })
      ] })
    ] });
}

// SECTION 2, COMPONENT TASKS: the task card itself: the three lists, ticking and unticking, the add and edit form, archive, the daily, weekly and monthly order with drag to reorder.
function LbdComponentTasks({ tl }) {
  const { focus, taskAdd, setTaskAdd, orderKind, setOrderKind, dragO, setDragO, nt, setNt, editId, setEditId, delAsk, setDelAsk, detId, setDetId, tickHold, fApi, doneToday, focusList, dailyView, tdy, rowShift, dragStart, dragMove, dragEnd, tickTask, untickTask, startEdit, closeForm, addTask } = tl;
  const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });
  const I_Check = iconLibrary("Check"), I_Plus = iconLibrary("Plus"), I_CalendarDays = iconLibrary("CalendarDays"), I_Archive = iconLibrary("Archive"), I_Filter = iconLibrary("Funnel"), I_PencilLine = iconLibrary("PencilLine"), I_Tasks = iconLibrary("Tasks"), I_Grip = iconLibrary("Grip");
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
        ...COMPONENTS.map((n) => jsx("option", { value: n, children: n }, n))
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
  return jsxs("section", { className: "surface lbd-blank-card" + (editId || taskAdd ? " xtedit" : ""), "aria-label": focus === "today" ? "Scribbles due today" : "All scribbles", children: [
      editId || taskAdd ? editForm(!editId) : null,
      editId || taskAdd ? null : jsxs("div", { className: "card-heading", children: [
        jsxs("div", { className: "heading-label", children: [jsx(I_Tasks, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: focus === "today" ? "Due Today" : focus === "done" ? "Completed Today" : orderKind ? `${orderKind[0].toUpperCase()}${orderKind.slice(1)} Scribbles` : "Scribbles" }) })] }),
        focus === "all" && !fApi.none ? jsxs("span", { className: "xhb", children: [jsx("button", { type: "button", className: "ibtn", "aria-label": "Add scribble", "aria-expanded": taskAdd, onClick: () => { setEditId(null); setNt({ title: "", due: "", comp: "", note: "", rep: "", who: "" }); setTaskAdd((v) => !v); }, children: jsx(I_Plus, { strokeWidth: 1.4 }) }), orderKind ? jsx("button", { type: "button", className: "ibtn on", "aria-label": "Clear the daily, weekly or monthly filter", onClick: () => { setDragO(null); setOrderKind(""); }, children: jsx(I_Filter, { strokeWidth: 1.4 }) }) : jsxs("span", { className: "xfsel", children: [jsx("span", { className: "ibtn", "aria-hidden": "true", children: jsx(I_Filter, { strokeWidth: 1.4 }) }), jsxs("select", { className: "xfsel-pick", "aria-label": "Put daily, weekly or monthly scribbles in order", ref: (el) => { if (el) el.selectedIndex = -1; }, onChange: (e) => { setDragO(null); setOrderKind(e.target.value); }, children: [jsx("option", { value: "daily", children: "Daily" }), jsx("option", { value: "weekly", children: "Weekly" }), jsx("option", { value: "monthly", children: "Monthly" })] })] })] }) : null
      ] }),
      editId || taskAdd ? null : focusList.length ? jsx("div", { className: "lbd-rows card-rows xtasklist", children: (focus === "today" && focusList.some((x) => x.id === detId) ? focusList.filter((x) => x.id === detId) : focusList).flatMap((t, ti) => [jsxs("div", { className: "lbd-row xtask" + (dragO && dragO.from === ti ? " dragging" : ""), ...(dailyView ? { "data-xo": "1", style: rowShift(ti) } : {}), children: [
        focus === "today" ? (tickHold.includes(t.id) ? jsx("button", { type: "button", className: "xchk on", role: "checkbox", "aria-checked": true, "aria-label": `${t.label || t.title} done`, children: jsx(I_Check, {}) }) : jsx("button", { type: "button", className: "xchk", role: "checkbox", "aria-checked": false, "aria-label": `Mark ${t.label || t.title} done`, onClick: () => tickTask(t) })) : focus === "done" ? jsx("button", { type: "button", className: "xchk on", role: "checkbox", "aria-checked": true, "aria-label": `Mark ${t.title} not done`, onClick: () => untickTask(t), children: jsx(I_Check, {}) }) : null,
        focus === "today" ? [jsx("span", { className: "lbd-row-text xdnm", children: jsx("strong", { children: t.label || t.title }) }, "n"), jsx("small", { className: "lbd-row-note xtdue" + (String(t.note || "").trim() ? " xhd" : "") + (t.due && taskDeadline(t.due, t.duration) < tdy ? " xover" : ""), children: !t.due ? "No Due Date" : Number(t.duration) > 0 && taskDeadline(t.due, t.duration) >= tdy ? (taskDaysLeft(t.due, t.duration, tdy) === 0 ? "Last Day" : `${taskDaysLeft(t.due, t.duration, tdy)} ${taskDaysLeft(t.due, t.duration, tdy) === 1 ? "Day" : "Days"} Left`) : fmtDMY(parseISO(t.due)) }, "d")] : focus === "done" ? [jsx("span", { className: "lbd-row-text xdnm", children: jsx("strong", { children: t.label || t.title }) }, "n"), t.doneBy ? jsx("small", { className: "lbd-row-note xdby", children: String(t.doneBy).split(" ")[0] }, "m") : null] : focus === "all" ? [dailyView ? jsx("span", { className: "xon", children: String(ti + 1).padStart(2, "0") }, "o") : null, jsx("span", { className: "lbd-row-text xdnm", children: jsx("strong", { children: t.label || t.title }) }, "n"), jsx("small", { className: "lbd-row-note xtdue xhd" + (!t.done && t.due && t.due < tdy ? " xover" : ""), children: t.due ? fmtDMY(parseISO(t.due)) : "No Due Date" }, "d")] : jsxs("span", { className: "lbd-row-text", children: [jsx("strong", { children: t.label || t.title }), jsx("small", { className: !t.done && t.due && t.due < tdy ? "xover" : undefined, children: t.due ? fmtDMY(parseISO(t.due)) : "No Due Date" })] }),
        focus === "all" ? (dailyView ? jsx("button", { type: "button", className: "xgrip", "aria-label": `Hold and drag to move ${t.title}`, onPointerDown: (e) => dragStart(e, t, ti), onPointerMove: dragMove, onPointerUp: dragEnd, onPointerCancel: dragEnd, onContextMenu: (e) => e.preventDefault(), children: jsx(I_Grip, { className: "sx-icon" }) }) : jsx("button", { type: "button", className: "xedt", "aria-label": `Edit ${t.title}`, onClick: () => startEdit(t), children: jsx(I_PencilLine, { className: "sx-icon" }) })) : null,
        focus === "today" && String(t.note || "").trim() ? jsx("button", { type: "button", className: "xedt xdet", "aria-label": detId === t.id ? `Hide details of ${t.title}` : `Show details of ${t.title}`, "aria-expanded": detId === t.id, onClick: () => setDetId(detId === t.id ? null : t.id), style: { transform: detId === t.id ? "rotate(-90deg)" : "rotate(90deg)" }, children: sxIcon("arrow") }) : null
      ] }, t.id), ...(focus === "today" && detId === t.id && String(t.note || "").trim() ? [jsxs("div", { className: "xnote", children: [jsx("small", { className: "xnh", children: "Details" }), jsx("p", { children: t.note })] }, t.id + "n")] : [])]) }) : taskAdd ? null : jsx("h2", { className: "xempty", children: focus === "today" ? (doneToday ? "All scribbles completed" : "No scribbles due today") : focus === "done" ? "Nothing completed today" : `No ${String(fApi.group).toLowerCase()} tasks` })
    ] });
}

function SinajeeTasks() {
  const tl = useLbdTaskLists(WORKSPACE);
  return jsxs(Fragment, { children: [jsx(LbdTodaysFocus, { tl }), jsx(LbdComponentTasks, { tl })] });
}

const TILE_NUMBERS = ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen"];
const TILES = [["Dashboard", I_Dash, true], ...TILE_NUMBERS.map((n) => ["Tile " + n, I_Tile])];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

function SinajeeDashboard({ nav, bell }) {
  const title = COMPONENT;

  const header = jsx(SinajeeTopBar, { nav, bell });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.sinajee });
  const dashboardHeaderBar = jsxs("section", { className: "dashboard-header-bar", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, on]) => jsxs("button", { type: "button", className: on ? "tile on" : "tile", "aria-current": on ? "page" : void 0, "aria-label": label, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label)) });
  const rightHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Stuff 'n' Things", children: jsx("div", { className: "card-heading", children: heading("Stuff 'n' Things", sxIcon("calendar")) }) });
  const rightBody = jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": "Stuff 'n' Things" });
  const help = jsx("section", { className: "rc-help surface lbd-blank-card xf", "aria-label": "Blank card" });
  return jsxs("div", { className: "sx sjn lbd-screen-background", children: [
    jsx("style", { children: SJN_CSS }),
    jsxs("div", { className: "sx-shell", children: [header, jsx("main", { children: jsxs("div", { className: "desktop-main", children: [
      navBar,
      jsxs("div", { className: "column", children: [dashboardHeaderBar, tiles] }),
      jsxs("div", { className: "column xf", children: [jsx(SinajeeTasks, {})] }),
      jsx(LbdUpdatesSlot, { children: [rightHead, rightBody, help] })
    ] }) })] })
  ] });
}

Object.assign(RSV, { SinajeeDashboard });
