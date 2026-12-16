// dashboard-template
// Dashboard template: a flat template dashboard with no sub screens and no functions. It copies nothing from another dashboard and draws no styles of its own: every style comes from little-black-dress.css. Only Core (jsx, logo, avatar, the menu) is shared.
import React, { useState } from "react";
import { DFP_LOGO_SRC, SEED_USER_NAME, StaffAvatar, jsx, jsxs, RSV, CHECK_HOLD_MS, fmtDMY, parseISO, nextBusinessDay, preferredFull, todayISO, useComponentTasks, iconLibrary } from "./sinajee-Core.jsx";
const I_Tile = iconLibrary("Square"), I_Dash = iconLibrary("LayoutDashboard"), I_Plus = iconLibrary("Plus"), I_Check = iconLibrary("Check"), I_CalendarDays = iconLibrary("CalendarDays"), I_Archive = iconLibrary("Archive"), I_Filter = iconLibrary("Funnel"), I_SquarePen = iconLibrary("SquarePen"), I_Tasks = iconLibrary("Tasks"), I_Grip = iconLibrary("Grip");

// The name this dashboard keeps its tasks under (the component column of the task table). Change it here, in the one place, when this template is copied for a new dashboard.
const COMPONENT = "Dashboard Template";

const SX_RIBBON = `
<symbol id="sx-corner-ribbon" viewBox="0 0 532 442" preserveAspectRatio="none"><defs>
<linearGradient id="sx-flow-sweep" gradientUnits="userSpaceOnUse" x1="445" y1="409" x2="525" y2="168"><stop class="dh-sweep-0"/><stop offset=".38" class="dh-sweep-1"/><stop offset=".76" class="dh-sweep-2"/><stop offset="1" class="dh-sweep-3"/></linearGradient>
<linearGradient id="sx-flow-fold" gradientUnits="userSpaceOnUse" x1="460" y1="457" x2="377" y2="340"><stop class="dh-fold-0"/><stop offset=".45" class="dh-fold-1"/><stop offset="1" class="dh-fold-2"/></linearGradient>
<radialGradient id="sx-flow-line" gradientUnits="userSpaceOnUse" cx="405" cy="363" r="163"><stop class="dh-line-0"/><stop offset=".55" class="dh-line-1"/><stop offset="1" class="dh-line-2"/></radialGradient>
<filter id="sx-flow-glow" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="4"/></filter>
<path id="sx-flow-seams" d="M335 442C359 418 382 390 405 363C456 304 492 243 532 166M205 442C279 427 350 397 405 363C451 338 492 311 532 286"/></defs>
<path class="dh-sweep" fill="url(#sx-flow-sweep)" d="M335 442C359 418 382 390 405 363C456 304 492 243 532 166V442Z"/>
<path class="dh-fold" fill="url(#sx-flow-fold)" d="M205 442C279 427 350 397 405 363C451 338 492 311 532 286V442Z"/>
<use class="dh-glow" href="#sx-flow-seams" fill="none" stroke="url(#sx-flow-line)" filter="url(#sx-flow-glow)"/>
<use class="dh-seam" href="#sx-flow-seams" fill="none" stroke="url(#sx-flow-line)"/></symbol>
`;
const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const SX_RES = [["Document Library", "policies"], ["Forms", "checklist"], ["Support", "help"]];
const SX_QUICK = [["Templates", "policies"], ["Guides", "book"], ["SOPs", "resources"], ["Links", "link"]];
const NAV_ICON = { home: "home", operations: "cogs", support: "headset", company: "briefcase", audit: "checklist", culture: "people", payfin: "finance" };
const TILES = [["Dashboard", I_Dash, true], ["Tile One", I_Tile], ["Tile Two", I_Tile], ["Tile Three", I_Tile], ["Tile Four", I_Tile], ["Tile Five", I_Tile]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

function DashboardTemplate({ nav, bell, onAvatar, people }) {
  const title = COMPONENT;
  const [focus, setFocus] = useState("today");
  const [taskAdd, setTaskAdd] = useState(false);
  const [orderKind, setOrderKind] = useState("");
  const [kindMenu, setKindMenu] = useState(false);
  const [dragO, setDragO] = useState(null);
  const [nt, setNt] = useState({ title: "", due: "", note: "", rep: "", who: "" });
  const [editOrig, setEditOrig] = useState(null);
  const [editId, setEditId] = useState(null);
  const [delAsk, setDelAsk] = useState(false);
  const [tickedIds, setTickedIds] = useState([]);
  const [tickHold, setTickHold] = useState([]);
  const [detId, setDetId] = useState(null);
  const store = useComponentTasks(COMPONENT);
  const fApi = { people: people || [], tasks: store.tasks, group: COMPONENT, onToggle: store.toggle, onUntick: store.untick, onEdit: store.edit, onArchive: store.archive, onOrder: store.order, onAdd: store.add };
  const fTasks = fApi.tasks;

  const unread = bell && bell.unreadCount || 0;
  const header = jsxs("header", { className: "topbar surface", children: [
    jsx("button", { type: "button", className: "launcher", "aria-label": "Home", children: jsx("img", { src: DFP_LOGO_SRC, alt: "" }) }),
    jsx("p", { className: "brand", children: "Reservoir" }),
    jsxs("form", { className: "search-form", role: "search", onSubmit: (e) => e.preventDefault(), children: [sxIcon("search"), jsx("label", { className: "sx-sr", htmlFor: "sx-search", children: "Search Reservoir" }), jsx("input", { id: "sx-search", type: "search", name: "query", placeholder: "Search People, Resources, Forms…" })] }),
    jsxs("div", { className: "topact", children: [
      jsxs("button", { type: "button", className: "notification", onClick: () => bell && bell.onBell && bell.onBell(), "aria-label": unread > 0 ? `Notifications, ${unread} waiting` : "Notifications", children: [sxIcon("bell"), unread > 0 ? jsx("span", { className: "badge", children: unread > 9 ? "9+" : unread }) : null] }),
      jsx("button", { type: "button", className: "profile", onClick: () => onAvatar && onAvatar(), "aria-label": "Profile", children: jsx(StaffAvatar, { name: SEED_USER_NAME || "Tayler", size: 38 }) }),
      jsx("button", { type: "button", className: "notification hdrmore", "aria-label": "More", title: "More", children: sxIcon("more") })
    ] })
  ] });
  const items = nav && nav.main ? nav.main : [];
  const navBar = jsxs("div", { className: "navwrap", children: [
    jsx("nav", { className: "topnav surface", "aria-label": "Main menu", children: items.map((it) => jsx("button", { type: "button", onClick: () => nav.onPick(it.id), "aria-label": it.label, title: it.label, "aria-current": it.id === "dashtemplate" ? "page" : void 0, className: it.id === "dashtemplate" ? "selected" : "", children: it.id === "dashtemplate" ? jsx(I_Dash, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) : sxIcon(NAV_ICON[it.id] || "grid") }, it.id)) }),
    jsx("div", { className: "navalert", "aria-hidden": "true", children: items.map((it) => jsx("div", {}, it.id)) })
  ] });
  const welcome = jsxs("section", { className: "welcome surface xfin", children: [jsx("svg", { className: "corner-ribbon", "aria-hidden": "true", focusable: "false", dangerouslySetInnerHTML: { __html: '<use href="#sx-corner-ribbon" width="100%" height="100%"/>' } }), jsx("div", { children: jsx("h1", { children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, on]) => jsxs("button", { type: "button", className: on ? "tile on" : "tile", "aria-current": on ? "page" : void 0, "aria-label": label, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label)) });
  const quick = jsxs("section", { className: "quick-links surface", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "quick-grid", children: SX_QUICK.map(([l, g]) => jsxs("button", { type: "button", className: "tile", children: [sxIcon(g), jsx("span", { children: l })] }, l)) })
  ] });
  const tdy = todayISO();
  const fOpen = fTasks ? fTasks.filter((t) => !t.done) : [];
  const fOpenToday = fOpen.filter((t) => t.due && t.due <= tdy);
  const byTitle = (x, y) => String(x.title).localeCompare(String(y.title), void 0, { sensitivity: "base", numeric: true });
  const isDaily = (t) => !!(t.repeat && t.repeat.type === "daily");
  const kindRank = (t) => { const k = t.repeat && t.repeat.type; return k === "daily" ? 0 : k === "weekly" ? 1 : k === "monthly" ? 2 : 3; };
  const ordOf = (t) => Number(t.ord) > 0 ? Number(t.ord) : 1e9;
  const fToday = (fTasks ? fTasks.filter((t) => (!t.done && t.due && t.due <= tdy) || tickHold.includes(t.id)) : fOpenToday).slice().sort((x, y) => (kindRank(x) - kindRank(y)) || (kindRank(x) < 3 ? ordOf(x) - ordOf(y) : 0) || byTitle(x, y));
  const fTotal = fOpen.slice().sort(byTitle);
  const dailyList = fOpen.filter((t) => !!(t.repeat && t.repeat.type === (orderKind || "daily"))).map((t, i) => ({ t, i })).sort((a, b) => ((Number(a.t.ord) > 0 ? Number(a.t.ord) : 1e9) - (Number(b.t.ord) > 0 ? Number(b.t.ord) : 1e9)) || a.i - b.i).map((o) => o.t);
  const tickTask = (t) => { setDetId(null); setTickedIds((l) => l.includes(t.id) ? l : [...l, t.id]); setTickHold((l) => l.includes(t.id) ? l : [...l, t.id]); setTimeout(() => setTickHold((l) => l.filter((x) => x !== t.id)), CHECK_HOLD_MS); fApi.onToggle(t.id); };
  const untickTask = (t) => { setTickedIds((l) => l.filter((x) => x !== t.id)); fApi.onUntick(t.id); };
  const fDoneToday = (fTasks || []).filter((t) => t.done && (tickedIds.includes(t.id) || t.doneOn === tdy));
  const doneToday = fDoneToday.length > 0;
  const startEdit = (t) => { setTaskAdd(false); setEditId(t.id); setEditOrig(t.repeat || null); setNt({ title: t.title, due: t.due || "", note: t.note || "", rep: t.repeat && t.repeat.type ? t.repeat.type : "", who: t.assignedTo || "" }); };
  const closeForm = () => { setTaskAdd(false); setEditId(null); setEditOrig(null); setNt({ title: "", due: "", note: "", rep: "", who: "" }); };
  const addTask = () => {
    const title = nt.title.trim();
    if (!title) return;
    const dd = nt.due ? parseISO(nt.due) : null;
    const o = (editId ? editOrig : null) || {};
    const repeat = nt.rep === "daily" ? { type: "daily" } : nt.rep === "weekly" ? { type: "weekly", dow: o.type === "weekly" ? o.dow : dd ? (dd.getDay() + 6) % 7 : 0 } : nt.rep === "monthly" ? { type: "monthly", dom: o.type === "monthly" ? o.dom : dd ? dd.getDate() : 1 } : null;
    const data = { title, note: nt.note.trim(), due: nt.rep === "monthly" && nt.due ? nextBusinessDay(nt.due) : nt.due || "", repeat, assignedTo: nt.who || "" };
    if (editId) fApi.onEdit(editId, data); else fApi.onAdd(data);
    closeForm();
  };
  const editForm = (isNew) => jsxs("form", { className: "xtedit", onSubmit: (e) => { e.preventDefault(); addTask(); }, children: [
    jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(isNew ? I_Plus : I_SquarePen, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: isNew ? "Add Task" : "Edit Task" }) })] }) }),
    jsxs("label", { className: "xfield", children: ["Task Name", jsx("input", { className: "xin", autoFocus: true, value: nt.title, onChange: (e) => setNt({ ...nt, title: e.target.value }) })] }),
    jsxs("label", { className: "xfield", children: ["Details", jsx("textarea", { className: "xin xtxt", value: nt.note, onChange: (e) => setNt({ ...nt, note: e.target.value }) })] }),
    jsxs("div", { className: "xtwo", children: [
      jsxs("div", { className: "xfield", children: [isNew ? "Start Date" : "Date", jsxs("div", { className: "xdate", children: [
        jsx("input", { className: "xin", "aria-label": "Due date", type: "date", value: nt.due, onClick: (e) => { try { e.currentTarget.showPicker && e.currentTarget.showPicker(); } catch (_) {} }, onChange: (e) => setNt({ ...nt, due: e.target.value }) }),
        jsx("span", { className: "xdtxt" + (nt.due ? "" : " ph"), children: nt.due ? fmtDMY(parseISO(nt.due)) : "Select Date" }),
        jsx(I_CalendarDays, { className: "xdico", strokeWidth: 1.4 })
      ] })] }),
      jsxs("label", { className: "xfield", children: ["Frequency", jsxs("select", { className: "xin", value: nt.rep, onChange: (e) => setNt({ ...nt, rep: e.target.value }), children: [
        jsx("option", { value: "", children: "Does Not Repeat" }), jsx("option", { value: "daily", children: "Daily" }), jsx("option", { value: "weekly", children: "Weekly" }), jsx("option", { value: "monthly", children: "Monthly" })
      ] })] })
    ] }),
    jsxs("label", { className: "xfield", children: ["Assigned To", jsxs("select", { className: "xin", value: nt.who || "", onChange: (e) => setNt({ ...nt, who: e.target.value }), children: [
      jsx("option", { value: "", children: "Not Assigned" }),
      ...[...new Set([...((fApi && fApi.people) || []), ...(nt.who ? [nt.who] : [])])].sort((a, b) => preferredFull(a).localeCompare(preferredFull(b), "en-AU", { sensitivity: "base" })).map((n) => jsx("option", { value: n, children: preferredFull(n) }, n))
    ] })] }),
    jsxs("div", { className: "xrow", children: [
      isNew ? null : jsx("button", { type: "button", className: "xbtn xdel", "aria-label": "Archive task", onClick: () => setDelAsk(true), children: jsx(I_Archive, { className: "sx-icon", strokeWidth: 1.4 }) }),
      jsx("button", { type: "button", className: "xbtn", onClick: closeForm, children: "Cancel" }),
      jsx("button", { type: "submit", className: "xbtn go", disabled: !nt.title.trim(), children: "Confirm Changes" })
    ] }),
    delAsk ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface", role: "dialog", "aria-label": "Archive Task", children: [
      jsxs("div", { className: "heading-label", children: [jsx(I_Archive, { className: "sx-icon", strokeWidth: 1.2 }), jsx("h2", { children: "Archive Task" })] }),
      jsx("p", { children: "This task will stop and move to history." }),
      jsxs("div", { className: "xtiles", children: [
        jsx("button", { type: "button", className: "xbtn", onClick: () => setDelAsk(false), children: "Cancel" }),
        jsx("button", { type: "button", className: "xbtn go", onClick: () => { const id = editId; setDelAsk(false); closeForm(); if (fApi && fApi.onArchive) fApi.onArchive(id); }, children: "Confirm Archive" })
      ] })
    ] }) }) : null
  ] });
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
    if (i === dragO.from) return { transform: `translateY(${dragO.dy}px)`, position: "relative", zIndex: 3, background: "#34353a", boxShadow: "0 4px 14px #0008", borderRadius: 8 };
    const sh = dragO.from < dragO.to && i > dragO.from && i <= dragO.to ? -dragO.h : dragO.from > dragO.to && i >= dragO.to && i < dragO.from ? dragO.h : 0;
    return { transform: `translateY(${sh}px)`, transition: "transform 180ms ease" };
  };
  const tasks = jsxs("section", { className: "tasks surface", "aria-label": "Today's Focus", children: [
      jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [sxIcon("target"), jsx("div", { children: jsx("h2", { children: "Today’s Focus" }) })] }) }),
      jsxs("div", { className: "task-content", children: [
        jsx("div", { className: "task-ring", style: { background: `conic-gradient(var(--accent) 0 ${fOpen.length ? Math.round(fOpenToday.length / fOpen.length * 100) : 0}%,#53545a 0)` }, "aria-label": `${fOpenToday.length} due today`, children: jsx("div", { children: jsx("strong", { children: fOpenToday.length }) }) }),
        jsx("div", { className: "task-list", children: [["all", fOpen.length, "Workspace Tasks"], ["today", fOpenToday.length, "Due Today"], ["done", fDoneToday.length, "Completed Today"]].map(([k, n, l]) => jsxs("button", { type: "button", key: k, className: "task-item xfocus" + (focus === k ? " on" : ""), "aria-pressed": focus === k, onClick: () => setFocus(k), children: [jsx("span", { className: "task-num", children: n }), jsx("span", { children: l }), sxIcon("arrow")] })) })
      ] })
    ] });
  const updates = jsxs("section", { className: "updates surface xtl", "aria-label": focus === "today" ? "Tasks due today" : "All tasks", children: [
      editId || taskAdd ? editForm(!editId) : null,
      editId || taskAdd ? null : jsxs("div", { className: "card-heading", children: [
        jsxs("div", { className: "heading-label", children: [jsx(I_Tasks, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: focus === "today" ? "Due Today" : focus === "done" ? "Completed Today" : orderKind ? `${orderKind[0].toUpperCase()}${orderKind.slice(1)} Tasks` : `${fApi.group} Tasks` }) })] }),
        focus === "all" && !fApi.none ? jsxs("span", { className: "xhb", children: [jsx("button", { type: "button", className: "xplus", "aria-label": "Add task", "aria-expanded": taskAdd, onClick: () => { setEditId(null); setNt({ title: "", due: "", note: "", rep: "", who: "" }); setTaskAdd((v) => !v); }, children: jsx(I_Plus, { strokeWidth: 1.4 }) }), jsx("button", { type: "button", className: "xplus" + (orderKind || kindMenu ? " on" : ""), "aria-label": "Put daily, weekly or monthly tasks in order", "aria-pressed": !!orderKind, onClick: () => { setDragO(null); if (orderKind) { setOrderKind(""); setKindMenu(false); } else setKindMenu((v) => !v); }, children: jsx(I_Filter, { strokeWidth: 1.4 }) })] }) : null
      ] }),
      kindMenu && !orderKind && !editId && !taskAdd ? jsx("div", { className: "xkinds", role: "group", "aria-label": "Choose which tasks to put in order", children: [["daily", "Daily"], ["weekly", "Weekly"], ["monthly", "Monthly"]].map(([k, l]) => jsx("button", { type: "button", key: k, onClick: () => { setOrderKind(k); setKindMenu(false); }, children: l })) }) : null,
      editId || taskAdd ? null : focusList.length ? jsx("div", { className: "card-rows xtasklist", children: (focus === "today" && focusList.some((x) => x.id === detId) ? focusList.filter((x) => x.id === detId) : focusList).flatMap((t, ti) => [jsxs("div", { className: "update-row xtask", ...(dailyView ? { "data-xo": "1", style: rowShift(ti) } : {}), children: [
        focus === "today" ? (tickHold.includes(t.id) ? jsx("button", { type: "button", className: "xchk on", role: "checkbox", "aria-checked": true, "aria-label": `${t.label || t.title} done`, children: jsx(I_Check, { strokeWidth: 2 }) }) : jsx("button", { type: "button", className: "xchk", role: "checkbox", "aria-checked": false, "aria-label": `Mark ${t.label || t.title} done`, onClick: () => tickTask(t) })) : focus === "done" ? jsx("button", { type: "button", className: "xchk on", role: "checkbox", "aria-checked": true, "aria-label": `Mark ${t.title} not done`, onClick: () => untickTask(t), children: jsx(I_Check, { strokeWidth: 2 }) }) : null,
        focus === "today" ? [jsx("span", { className: "row-copy xdnm", children: jsx("strong", { children: t.label || t.title }) }, "n"), jsx("small", { className: "xtdue" + (String(t.note || "").trim() ? " xhd" : "") + (t.due && t.due < tdy ? " xover" : ""), children: t.due ? fmtDMY(parseISO(t.due)) : "No Due Date" }, "d")] : focus === "done" ? [jsx("span", { className: "row-copy xdnm", children: jsx("strong", { children: t.label || t.title }) }, "n"), t.doneBy ? jsx("small", { className: "xdby", children: String(t.doneBy).split(" ")[0] }, "m") : null] : focus === "all" ? [dailyView ? jsx("span", { className: "xon", children: String(ti + 1).padStart(2, "0") }, "o") : null, jsx("span", { className: "row-copy xdnm", children: jsx("strong", { children: t.label || t.title }) }, "n"), jsx("small", { className: "xtdue xhd" + (!t.done && t.due && t.due < tdy ? " xover" : ""), children: t.due ? fmtDMY(parseISO(t.due)) : "No Due Date" }, "d")] : jsxs("span", { className: "row-copy", children: [jsx("strong", { children: t.label || t.title }), jsx("small", { className: !t.done && t.due && t.due < tdy ? "xover" : undefined, children: t.due ? fmtDMY(parseISO(t.due)) : "No Due Date" })] }),
        focus === "all" ? (dailyView ? jsx("button", { type: "button", className: "xgrip", "aria-label": `Hold and drag to move ${t.title}`, onPointerDown: (e) => dragStart(e, t, ti), onPointerMove: dragMove, onPointerUp: dragEnd, onPointerCancel: dragEnd, onContextMenu: (e) => e.preventDefault(), children: jsx(I_Grip, { className: "sx-icon" }) }) : jsx("button", { type: "button", className: "xedt", "aria-label": `Edit ${t.title}`, onClick: () => startEdit(t), children: jsx(I_SquarePen, { className: "sx-icon" }) })) : null,
        focus === "today" && String(t.note || "").trim() ? jsx("button", { type: "button", className: "xedt xdet", "aria-label": detId === t.id ? `Hide details of ${t.title}` : `Show details of ${t.title}`, "aria-expanded": detId === t.id, onClick: () => setDetId(detId === t.id ? null : t.id), style: { transform: detId === t.id ? "rotate(-90deg)" : "rotate(90deg)" }, children: sxIcon("arrow") }) : null
      ] }, t.id), ...(focus === "today" && detId === t.id && String(t.note || "").trim() ? [jsxs("div", { className: "xnote", children: [jsx("small", { className: "xnh", children: "Details" }), jsx("p", { children: t.note })] }, t.id + "n")] : [])]) }) : taskAdd ? null : jsx("h2", { className: "xempty", children: focus === "today" ? (doneToday ? "Tasks Completed Today" : "No Tasks Due Today") : focus === "done" ? "Nothing Completed Today" : `No ${fApi.group} Tasks` })
    ] });
  const resources = jsxs("section", { className: "resources surface xf", "aria-label": "Resources", children: [
    jsx("div", { className: "card-heading", children: heading("Resources", sxIcon("resources")) }),
    jsx("div", { className: "card-rows", children: SX_RES.map(([l]) => jsxs("button", { type: "button", className: "quick-row", children: [jsx("strong", { children: l }), sxIcon("external")] }, l)) })
  ] });
  const rightHead = jsx("section", { className: "rc-head surface", "aria-label": "Key Dates", children: jsxs("div", { className: "card-heading", children: [heading("Key Dates", sxIcon("calendar")), jsxs("button", { type: "button", className: "rc-link", children: ["View Calendar ", sxIcon("arrow")] })] }) });
  const rightBody = jsx("section", { className: "rc-body surface", "aria-label": "Dates", children: jsx("div", { className: "rc-rows", children: SX_DATES.map(([d, m, l, t]) => jsxs("button", { type: "button", className: "rc-row", children: [jsxs("span", { className: "rc-badge", children: [jsx("strong", { children: d }), jsx("small", { children: m })] }), jsxs("span", { children: [jsx("strong", { children: l }), jsx("small", { children: t })] }), sxIcon("arrow")] }, l)) }) });
  const help = jsxs("section", { className: "rc-help surface xf", "aria-label": "Need Help?", children: [
    jsx("div", { className: "card-heading", children: heading("Need Help?", sxIcon("help")) }),
    jsx("p", { children: "Find answers, submit a request or contact support." }),
    jsxs("button", { type: "button", className: "rc-btn", children: ["Get Support ", sxIcon("arrow")] })
  ] });
  return jsxs("div", { className: "sx dt", children: [
    jsx("svg", { className: "dt-defs", "aria-hidden": "true", width: 0, height: 0, dangerouslySetInnerHTML: { __html: `<defs>${SX_RIBBON}</defs>` } }),
    jsxs("div", { className: "sx-shell", children: [header, jsx("main", { children: jsxs("div", { className: "desktop-main", children: [
      navBar,
      jsxs("div", { className: "column", children: [welcome, tiles, quick] }),
      jsxs("div", { className: "column xf", children: [tasks, updates] }),
      resources,
      rightHead,
      rightBody,
      help
    ] }) })] })
  ] });
}

Object.assign(RSV, { DashboardTemplate });
