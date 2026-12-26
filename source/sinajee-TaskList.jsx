// sinajee-TaskList-2026.12.26-v3
// log sinajee-TaskList-2026.12.26-v3: Next working day: one function finds the next working day and skips weekends and public holidays and the trade break; Worker calls: one function makes every call to the Worker; Live refresh: one hook loads and refreshes every dashboard screen; Budget read: one read serves all three budget loads in Finance; Popups: one popup is used for every confirm and message; Buttons: one Cancel button and one main action button are used on every dashboard; Dashboard page: one function builds the page of every dashboard; Quick Links: one Calendar tile and one set of Templates and Guides tiles and one set of safety tiles; Row parts: one chevron and one day tile and one month group and one error line are used on every dashboard; Alert line: one alert line is used in the Boardroom and Support
// log sinajee-TaskList-2026.12.26-v2: Access levels: One table of Access0 to Access3 in the core and the Worker, and every screen and server check names only the lowest level it needs, the Entra roles Access0 to Access3 replace T1 to T3 and stored levels are renamed to match; Sub accesses: Every component is gated only at its door, the access checks inside the components are removed; Action buttons: Delete, View, Repeat and Manual are global icon buttons with the line weight from the style sheet, replacing the copies in Finance and Workplace Culture; End of Month planned date: The Choose a planned date and Set planned date on every bill buttons and their functions are removed; Function tiles: The core shows the Dashboard tile and five places, a place with no icon, label or function shows blank, and the placeholder tiles are removed from every component; Dashboard Template: It opens for Access0 only
// log sinajee-TaskList-2026.12.26-v1: One hover colour: every hover in the Little Black Dress style sheets uses Hover (Grey D8); Quality accent: Quality is DFP Orange; White values: the seven typed white values in the Little Black Dress style sheet point at Snowball; No fallback colours: the Little Black Dress menu accent has no fallback colour; Menu: the Little Black Dress menu shows Operations, Quality, Support, The Boardroom, Workplace Culture and Finance, with Sinajee and Dashboard Template under More; Staff avatars: the nine staff avatars are SVG files in the icon library with a DFP Dark Gray outline; Sinajee logo: the Sinajee logo is its own SVG file; Core Part 1: Part 1 of the core holds only Little Black Dress code and the old Reservoir items moved to Part 2; The Boardroom: the Business department is now The Boardroom in the Little Black Dress and its task list is stored as The Boardroom; Task List header: the workspace task card header reads Task List; OneDrive screen: the OneDrive screen and its menu item are removed, and Weir still saves attachments to OneDrive
// log sinajee-TaskList-2026.12.25-v1: Public holidays skip: A daily task that falls due on a public holiday, weekend or trade break is due on the next working day; Reservoir icon: The Hub icon is now the Reservoir icon; Steel colour: Steel is added to the Little Black Dress colours; Driftwood colour: Driftwood is now a Little Black Dress colour and the Dashboard Template accent; Component tiles: Sinajee shows the Reservoir component tiles with their icons
// log sinajee-TaskList-2026.12.23-v2: Calendar add only in Workplace Culture, timesheet subheaders only when mixed, leave history collapsed, The Hub tile, yearly and quarterly tasks, 1:2:1 tile
// log sinajee-TaskList-2026.12.23-v1: The Hub in the core with Guides and SOPs, Handbook removed, Expectations a policy, edit icons, Add A Property removed, Available status, calendar tile gap
// log sinajee-TaskList-2026.12.20-v1: ISO date: one date function in the core, every other copy removed and pointed to it; Expenses: the date, migrate and weekly helpers moved back into the Finance code; Tasks: the Expense Transfer figure is now handed to the core by Finance
// log sinajee-TaskList-2026.12.15-v1: Expenses closed weeks and remaining, Finance Tasks daily filter and order, expense archive, monthly tasks next business day
// log sinajee-TaskList-2026.12.14-v1: Ticked tasks show the tick for one second before leaving
// log sinajee-TaskList-2026.12.08-v1: Date boxes open the calendar on a click anywhere in the box
// Task List: workspaces, task screen, task form
// CURRENT RESERVOIR. Old Reservoir code waiting to move into the Little Black Dress core and then be deleted from here. Nothing new is written in this file.
import { createPortal as rxCreatePortal } from "react-dom";
import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, Fragment } from "react";
import { ArrowUpDown as L_Sort, RefreshCw as L_Refresh, ShieldAlert as L_ShieldAlert, ShieldCheck as L_ShieldCheck, LockOpen as L_LockOpen, FolderPlus as L_FolderPlus, FolderOutput as L_FolderOut, CheckCheck as L_CheckCheck, MailX as L_MailX, Folder as L_Folder, FolderOpen as L_FolderOpen, HardDrive as L_HardDrive, File as L_File, Send as L_SendPlane, Reply as L_Reply, ReplyAll as L_ReplyAll, Forward as L_Forward, FolderInput as L_FolderInput, Archive as L_Archive, ArchiveRestore as L_ArchiveRestore, Settings as L_Cog, Flag as L_Flag, Tag as L_Tag, Contact as L_Contact, Camera as L_Camera, Download as L_Download, ChevronUp as L_ChevronUp, ChevronDown as L_ChevronDown, Check as L_Check, ChevronsUpDown as L_ChevronsUpDown, ChevronsDown as L_ChevronsDown, ChevronsLeft as L_ChevronsLeft, ChevronsRight as L_ChevronsRight, ChevronsUp as L_ChevronsUp, Search as L_Search, CloudUpload as L_CloudUpload, FolderCheck as L_FolderCheck, CalendarDays as L_CalendarDays, Clock as L_Clock, Zap as L_Zap, ExternalLink as L_ExternalLink, ReceiptText as L_ReceiptText, FileText as L_FileText, ListTodo as L_ListTodo, SquarePlus as L_SquarePlus, Share2 as L_Share2, Upload as L_Upload, Volume2 as L_Volume2, Pause as L_Pause, Square as L_Stop, Play as L_Play, ChevronLeft as L_ChevronLeft, ChevronRight as L_ChevronRight, BellOff as L_BellOff, StickyNote as L_StickyNote, FlagOff as L_FlagOff, Plus as L_Plus, Paperclip as L_Paperclip, Save as L_Save, Bold as L_Bold, Link2 as L_Link2, SquarePen as L_SquarePen, Trash2 as L_Trash2, LogOut as L_LogOut, Menu as L_Menu, Minus as L_Minus, X as L_X, Italic as L_Italic, Underline as L_Underline, Strikethrough as L_Strike, List as L_List, ListOrdered as L_ListOrdered, IndentIncrease as L_IndentIn, IndentDecrease as L_IndentOut, Palette as L_Palette, Highlighter as L_Highlighter, AlignLeft as L_AlignL, AlignCenter as L_AlignC, AlignRight as L_AlignR, RemoveFormatting as L_ClearFmt, Sparkles as L_Sparkles, Blocks as L_Blocks, Shovel as L_Shovel, FlaskConical as L_Flask, Box as L_Box } from "lucide-react";
import { hasAccess, accessLevelOf, ALLER_FONT, ActionRow, BsArrowRepeat, BsCalendarCheck, BsExclamationDiamond, BsPencilSquare, BsPersonAdd, BsPersonCheckFill, BsTrash3, C, CARD_HEIGHTS, CARD_SPACE, CARD_TEXT, CHROME, COLLAPSE_MS, ChevronsDown, ChevronsRight, ChevronsUp, Collapse, DANGER_RED, DEV_GREEN, DIALOG, DialogFrame, EDGE, ExpenseCheck, FONT, Field, HeaderButton, ICON, ICON_GAP, IconButton, ListTodo, PAGE_BODY_SCROLL, RXD, RXD_GAP, RXD_SHADOW, RXD_TP_DAYS, RXD_TP_MON, RxDAccentCtx, RxDCard, RxDCheck, RxDLabel, RxDPage, RxDSend, RxDTpNote, RxDTpTile, RxDTrash, SCREEN_COL, SIGNED_IN_AS, STAFF_SEED, SectionDivider, SquarePlus, StaffAvatar, SubmittedPopup, TYPE, TopBar, accessApi, addDays, byShown, fmtDMY, inputStyle, joinedCard, jsx, jsxs, parseISO, preferredFull, rowOf, todayISO, nextBusinessDay } from "./sinajee-Core.jsx";
import { RSV, isoDate } from "./sinajee-Core.jsx";




function todoDueLabel(t) {
  if (!t.due) return "";
  return t.due < todayISO() ? `Overdue ${fmtDMY(parseISO(t.due)).slice(0, 5)}` : fmtDMY(parseISO(t.due));
}

function todoGroupSeed() {
  const everyone = [...new Set([...STAFF_SEED.map((p) => p.name.split(" ")[0]), SIGNED_IN_AS])];
  return {
    "DFP Team": everyone,
    "Daily Operations": ["Andrew", "Tayler", "Mitch"],
    "Business Support": ["Andrew", "Tayler"],
    "Action Items": ["Andrew", "Tayler", "Mitch"]
  };
}

// Development workspaces are ordinary workspaces whose stored name starts with this prefix. They show on the Development card (Access2 and above only) with the prefix hidden.
var DEV_WS = "Dev: ";

function myTodoGroups(members) {
  return Object.keys(members).filter((g) => hasAccess("Access2") || (members[g].includes(SIGNED_IN_AS) && !g.startsWith(DEV_WS)));
}

function TodoFadeRow({ stage, appear, snap, rid, children }) {
  const [shown, setShown] = useState(!appear);
  useEffect(() => {
    if (!appear) return;
    const f = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(f);
  }, []);
  const out = stage === 2;
  return jsx("div", { "data-snap": snap ? "1" : void 0, "data-rid": rid, style: { opacity: out || !shown ? 0 : 1, maxHeight: stage ? (out ? 0 : CARD_HEIGHTS.single + 8) : void 0, marginBottom: out ? -Math.round(CARD_SPACE.gap / 2) : 0, overflow: out ? "hidden" : "visible", transition: "opacity 320ms ease, max-height 320ms ease, margin-bottom 320ms ease" }, children });
}

// The Dev List is a copy of the Task List. Its workspaces and items are the ones whose workspace name starts with DEV_WS, so the two lists never mix.
function TodoScreen(props) {
  const dev = !!props.dev;
  const isDev = (g) => String(g || "").startsWith(DEV_WS) === dev;
  const acc = DEV_ACC_();
  const todos = (props.todos || []).filter((t) => isDev(t.group));
  const groupMembers = Object.fromEntries(Object.entries(props.groupMembers || {}).filter(([g]) => isDev(g)));
  const firstWs = Object.keys(groupMembers).sort()[0] || "";
  const onSaveTodo = (data, id) => props.onSaveTodo(dev && !String(data.group || "").startsWith(DEV_WS) ? { ...data, group: firstWs } : data, id);
  return jsx(RxDAccentCtx.Provider, { value: dev ? acc : null, children: jsx(TodoScreenInner, { ...props, devMode: dev, todos, groupMembers, onSaveTodo }) });
}

function TodoScreenInner({ devMode, todos, groupMembers, canAddGroup, onNewGroup, onManageGroup, onRenameGroup, onDeleteGroup, onToggle, onSaveTodo, onOrder, onDeleteTodo, people, onBack, pane, listId, onPickList }) {
  const [openList0, setOpenList0] = useState(null);
  const openList = pane === "right" ? listId || "myday" : openList0;
  const setOpenList = pane === "left" ? (id) => { if (id && onPickList) onPickList(id); } : pane === "right" ? () => { } : setOpenList0;
  const [doneOpen, setDoneOpen] = useState(false);
  const [editWs, setEditWs] = useState(false);
  const [renaming, setRenaming] = useState(null);
  const [ordering, setOrdering] = useState(false);
  const [wsFilter, setWsFilter] = useState(null);
  const [drag, setDrag] = useState(null);
  const dragRef = useRef(null);
  const dragOn = !!drag;
  useEffect(() => {
    if (!dragOn) return void 0;
    const stop = (e) => { if (e.cancelable) e.preventDefault(); };
    window.addEventListener("touchmove", stop, { passive: false });
    return () => window.removeEventListener("touchmove", stop);
  }, [dragOn]);
  const [delAsk, setDelAsk] = useState(false);
  const prevTops = useRef(null);
  const snapTimer = useRef(null);
  const listRef = useRef(null);
  const [tail, setTail] = useState(0);
  useEffect(() => {
    const el = listRef.current;
    if (!el) { if (tail !== 0) setTail(0); return; }
    const natural = el.scrollHeight - el.clientHeight - tail;
    const top = el.getBoundingClientRect().top;
    const ys = [...el.querySelectorAll("[data-snap]")].map((r) => Math.round(r.getBoundingClientRect().top - top + el.scrollTop)).sort((a, b) => a - b);
    const next = natural > 0 ? ys.find((y) => y >= natural) : void 0;
    const want = next !== void 0 ? next - natural : 0;
    if (want !== tail) setTail(want);
  });
  const rowTops = () => {
    const el = listRef.current;
    if (!el) return {};
    const top = el.getBoundingClientRect().top;
    const out = {};
    el.querySelectorAll("[data-rid]").forEach((r) => { out[r.getAttribute("data-rid")] = r.getBoundingClientRect().top - top + el.scrollTop; });
    return out;
  };
  useLayoutEffect(() => {
    const before = prevTops.current;
    prevTops.current = null;
    const el = listRef.current;
    if (!before || !el) return;
    const now = rowTops();
    el.querySelectorAll("[data-rid]").forEach((r) => {
      const id = r.getAttribute("data-rid");
      const d = before[id] !== void 0 && now[id] !== void 0 ? before[id] - now[id] : 0;
      if (Math.abs(d) > 1 && r.animate) r.animate([{ transform: `translateY(${d}px)` }, { transform: "translateY(0)" }], { duration: 380, easing: "ease-in-out" });
    });
  });
  const onListScroll = (e) => {
    const el = e.currentTarget;
    clearTimeout(snapTimer.current);
    snapTimer.current = setTimeout(() => {
      const max = el.scrollHeight - el.clientHeight;
      if (el.scrollTop <= 1) return;
      const top = el.getBoundingClientRect().top;
      let best = null, bd = 1e9;
      el.querySelectorAll("[data-snap]").forEach((r) => {
        const y = r.getBoundingClientRect().top - top + el.scrollTop;
        const d = Math.abs(y - el.scrollTop);
        if (d < bd) { bd = d; best = y; }
      });
      if (best !== null && bd > 1) el.scrollTo({ top: Math.min(best, max), behavior: "smooth" });
    }, 110);
  };
  const [leaving, setLeaving] = useState({});
  const known = useRef(null);
  useEffect(() => { known.current = new Set(todos.map((x) => x.id)); });
  const tick = (t) => {
    if (t.done) return t.repeat && t.repeat.type ? void 0 : onToggle(t.id);
    if (leaving[t.id]) return;
    setLeaving((v) => ({ ...v, [t.id]: 1 }));
    setTimeout(() => setLeaving((v) => ({ ...v, [t.id]: 2 })), 650);
    setTimeout(() => {
      onToggle(t.id);
      setLeaving((v) => { const n = { ...v }; delete n[t.id]; return n; });
    }, 1000);
  };
  const [sub, setSub] = useState(null);
  const first = (n) => n.split(" ")[0];
  const toMe = (t) => first(t.assignedTo) === SIGNED_IN_AS;
  const involvesMe = (t) => toMe(t) || t.by === SIGNED_IN_AS;
  const today = todayISO();
  const rank = (t) => 0;
  const sortOpen = (list) => [...list].sort((a, b) => String(a.title).localeCompare(String(b.title), void 0, { sensitivity: "base", numeric: true }));
  const MY_LISTS = [
    { id: "myday", title: "Due Today", Icon: BsCalendarCheck, names: false, match: (t) => toMe(t) && !!t.due && t.due <= today, defaults: {} },
    { id: "assigned", title: "Assigned to Me", Icon: BsPersonCheckFill, names: false, match: toMe, defaults: {} },
    { id: "urgent", title: "Overdue Action Items", Icon: BsExclamationDiamond, names: true, match: (t) => toMe(t) && !!t.due && t.due < today, defaults: {} }
  ];
  const ownOnly = (g) => g === "DFP Team" && !hasAccess("Access2");
  const GROUP_LISTS = myTodoGroups(groupMembers).sort((a, b) => a.localeCompare(b, void 0, { sensitivity: "base", numeric: true })).map((g) => ({ id: g, group: true, dev: g.startsWith(DEV_WS), title: g.startsWith(DEV_WS) ? g.slice(DEV_WS.length) : g, Icon: ListTodo, names: !ownOnly(g), match: ownOnly(g) ? toMe : (t) => t.group === g, defaults: { group: g } }));
  const current = [...MY_LISTS, ...GROUP_LISTS].find((l) => l.id === openList);
  const ORG = devMode ? DEV_GREEN : RXD.orange;
  // The global back button belongs to the redesigned home view only. The list, item and form screens still draw their own top bar.
  const redesignedList = !!current && (current.id === "myday" || current.id === "assigned" || !!current.group);
  const onHomeView = (!current && !sub) || (redesignedList && !sub) || !!(sub && (sub.kind === "new" || sub.kind === "edit" || sub.kind === "view"));
  useEffect(() => {
    if (pane === "right") return void 0;
    CHROME.hide = !onHomeView;
    if (CHROME.notify) CHROME.notify();
    return () => { CHROME.hide = false; if (CHROME.notify) CHROME.notify(); };
  }, [onHomeView]);
  const iconColour = ICON.colour;
  const header = (label) => jsx(SectionDivider, { label });
  const indexRow = (l, i) => {
    const count = todos.filter((t) => !t.done && l.match(t)).length;
    const overdueN = l.group ? todos.filter((t) => !t.done && !!t.due && t.due < today && l.match(t)).length : 0;
    const isUrgent = l.id === "urgent";
    const openIn = l.group ? todos.filter((t) => !t.done && t.group === l.id).length : 0;
    const editing = editWs && l.group && canAddGroup;
    const slot = ICON.size + ICON_GAP;
    return jsxs("div", { style: { ...rowOf(i === 0), padding: `0 ${EDGE}px 0 0`, gap: 0 }, children: [
      jsxs("button", { onClick: () => { if (!editing) setOpenList(l.id); }, style: { flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 12, alignSelf: "stretch", border: 0, backgroundColor: "transparent", padding: `0 4px 0 ${EDGE}px`, cursor: editing ? "default" : "pointer", fontFamily: FONT, textAlign: "left" }, children: [
        jsx(l.Icon, { size: ICON.size, strokeWidth: ICON.stroke, color: isUrgent ? DANGER_RED : iconColour }),
        jsxs("span", { style: { position: "relative", flexShrink: 0, fontSize: TYPE.body, fontWeight: 400, lineHeight: 1.2, color: isUrgent ? DANGER_RED : ORG }, children: [
          jsx("span", { style: { visibility: "hidden" }, children: "00" }),
          count > 0 && jsx("span", { style: { position: "absolute", left: 0, top: 0, whiteSpace: "nowrap" }, children: String(count).padStart(2, "0") })
        ] }),
        jsx("span", { style: { flex: 1, minWidth: 0, fontSize: TYPE.heading, lineHeight: 1.2, color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: [l.title, overdueN > 0 && jsx("span", { style: { color: DANGER_RED }, children: ` [${overdueN}]` })] })
      ] }),
      editing ? jsx(IconButton, { Icon: BsPencilSquare, onClick: () => setRenaming(l.id), aria: `Rename ${l.title}` }) : l.group && canAddGroup && jsx(IconButton, { Icon: BsPersonAdd, onClick: () => onManageGroup(l.id), aria: `${(groupMembers[l.id] || []).length} Team Members, add team members` }),
      editing ? openIn === 0 ? jsx(IconButton, { Icon: BsTrash3, tone: "danger", onClick: () => onDeleteGroup(l.id), aria: `Delete ${l.title}` }) : jsx("span", { style: { width: slot, flexShrink: 0 } }) : jsx(IconButton, { Icon: ChevronsRight, onClick: () => setOpenList(l.id), aria: `Open ${l.title}` })
    ] }, l.id);
  };
  const listCard = joinedCard;
  const addCard = (defaults) => jsx("div", { style: joinedCard, children: jsxs("button", { onClick: () => setSub({ kind: "new", defaults }), "aria-label": "Add a Task", style: { ...rowOf(true), justifyContent: "space-between", cursor: "pointer", fontFamily: FONT }, children: [
    jsx("span", { style: { fontSize: TYPE.body, fontWeight: CARD_TEXT.weight, color: C.text, whiteSpace: "nowrap" }, children: "Add a Task" }),
    jsx(SquarePlus, { size: ICON.size, strokeWidth: ICON.stroke, color: ICON.accent })
  ] }) });
  if (sub && sub.kind === "view") {
    const t = todos.find((x) => x.id === sub.id);
    if (!t) return null;
    const rep = t.repeat && t.repeat.type ? repeatLabel(t.repeat) : "Does Not Repeat";
    const wsName = t.group || (current ? current.title : "Tasks");
    const dueTxt = !t.due ? "No Due Date" : t.due < today ? `${fmtDMY(parseISO(t.due))} (Overdue)` : fmtDMY(parseISO(t.due));
    const vRow = (label, value, i, red) => jsxs("div", { key: label, style: { borderTop: i === 0 ? 0 : `1px solid ${RXD.pale}`, padding: `${RXD_GAP}px 0`, fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
      jsx("div", { style: { fontSize: 12, lineHeight: 1.2, color: RXD.grey, marginBottom: 4 }, children: label }),
      jsx("div", { style: { fontSize: 14, lineHeight: 1.3, letterSpacing: "-0.02em", color: red ? DANGER_RED : RXD.ink, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }, children: value })
    ] });
    const vRows = [...(devMode ? [["Test Type", t.kind === "UAT" ? "UAT" : "QA"]] : []), ["Assigned To", t.assignedTo ? preferredFull(t.assignedTo) : "Not Assigned"], ["Due Date", dueTxt, !!t.due && t.due < today && !t.done], ["Recurring", rep]];
    if (t.note) vRows.unshift(["Action Details", t.note]);
    return jsxs(Fragment, { children: [
      jsxs(RxDPage, { onBack: () => setSub(null), headline: "Action\n*Item*", children: [
        jsx(RxDCard, { dark: true, strip: ORG, noRule: true, label: wsName, headline: "Your *Task*", children: jsx("div", { style: { display: "flex", alignItems: "center", minHeight: 52, borderRadius: 7, padding: "12px 18px", margin: "18px 0 0", boxSizing: "border-box", backgroundColor: RXD.white, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, lineHeight: 1.3, letterSpacing: "-0.02em", color: RXD.ink, overflowWrap: "anywhere" }, children: t.title }) }),
        jsx(RxDCard, { children: jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP }, children: vRows.map((r, i) => vRow(r[0], r[1], i, r[2])) }) }),
        hasAccess("Access2") ? jsx(RxDCard, { headline: "Edit *Task*", ruleColor: RXD.blue, corner: jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
          onDeleteTodo ? jsx(RxDTrash, { onClick: () => setDelAsk(true), aria: "Delete action item" }) : null,
          jsx(RxDTpTile, { Icon: L_SquarePen, bg: RXD.ink, onClick: () => setSub({ kind: "edit", id: t.id }), aria: "Edit action item" })
        ] }) }) : null
      ] }),
      delAsk && (() => {
        const series = !t.done && t.repeat && t.repeat.type;
        const go = (all) => { setDelAsk(false); setSub(null); onDeleteTodo(t.id, all); };
        return jsx(DialogFrame, { buttons: series ? [{ label: "Cancel", onClick: () => setDelAsk(false) }, { label: "Delete Future", onClick: () => go(false) }, { label: "Delete All", onClick: () => go(true) }] : [{ label: "Cancel", onClick: () => setDelAsk(false) }, { label: "Delete", onClick: () => go(false) }], children: [
          jsx("div", { style: DIALOG.title, children: "Delete Action Item" }),
          jsx("div", { style: DIALOG.text, children: series ? `${t.title} repeats. Delete Future removes this and every action item still to come, and keeps the completed history for 3 months. Delete All removes the completed history as well.` : `Delete ${t.title}? This cannot be undone.` })
        ] });
      })()
    ] });
  }
  if (sub && (sub.kind === "new" || sub.kind === "edit")) {
    const item = sub.kind === "edit" ? todos.find((x) => x.id === sub.id) : null;
    return jsx(TodoForm, { key: sub.kind + (sub.id || ""), green: devMode, dev: devMode, item, defaults: sub.defaults || {}, groups: GROUP_LISTS.map((g) => g.id), membersOf: groupMembers, canMove: hasAccess("Access2"), people, onBack: () => setSub(sub.kind === "edit" ? { kind: "view", id: sub.id } : null), onSave: (data) => {
      onSaveTodo(data, item ? item.id : null);
      setSub(sub.kind === "edit" ? { kind: "view", id: sub.id } : null);
    } });
  }
  if (!current) {
    // Home screen in the DFP block style. Presentation only: the lists, counts, rename, delete and member handlers are the same ones as before.
    const rxRow = (l, i, dark) => {
      const count = todos.filter((t) => !t.done && l.match(t)).length;
      const overdueN = l.group ? todos.filter((t) => !t.done && !!t.due && t.due < today && l.match(t)).length : 0;
      const openIn = l.group ? todos.filter((t) => !t.done && t.group === l.id).length : 0;
      const editing = editWs && l.group && canAddGroup;
      const fg = dark ? RXD.white : RXD.ink;
      const sub = dark ? RXD.pale : RXD.grey;
      const Icon = l.Icon;
      return jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, borderTop: i === 0 ? 0 : `1px solid ${dark ? RXD.raised : RXD.pale}`, padding: `${RXD_GAP}px 0`, boxSizing: "border-box", fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
        jsxs("button", { type: "button", onClick: () => { if (!editing) setOpenList(l.id); }, "aria-label": `Open ${l.title}`, style: { display: "flex", alignItems: "center", gap: 12, flex: "1 1 0", minWidth: 0, border: 0, background: "transparent", padding: 0, margin: 0, textAlign: "left", cursor: editing ? "default" : "pointer", fontFamily: ALLER_FONT }, children: [
          jsx(Icon, { size: ICON.size, strokeWidth: ICON.stroke, color: dark ? RXD.white : l.id === "urgent" ? DANGER_RED : RXD.grey, style: { flexShrink: 0 } }),
          jsxs("span", { style: { position: "relative", flexShrink: 0, fontSize: 14, fontWeight: 400, lineHeight: 1.2, color: dark ? RXD.white : l.id === "urgent" ? DANGER_RED : l.dev ? DEV_GREEN : ORG }, children: [
            jsx("span", { style: { visibility: "hidden" }, children: "00" }),
            (count > 0 || !l.group) && jsx("span", { style: { position: "absolute", left: 0, top: 0, whiteSpace: "nowrap" }, children: String(count).padStart(2, "0") })
          ] }),
          jsx("span", { style: { flex: "1 1 0", minWidth: 0, fontSize: 14, letterSpacing: "-0.02em", lineHeight: 1.2, color: l.id === "urgent" && !dark ? DANGER_RED : fg, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: [l.title, overdueN > 0 && jsx("span", { style: { color: dark ? RXD.white : DANGER_RED }, children: ` [${overdueN}]` })] })
        ] }),
        l.group && canAddGroup && !editing ? jsx(RxDTpTile, { size: 30, Icon: BsPersonAdd, bg: RXD.ink, onClick: () => onManageGroup(l.id), aria: `${(groupMembers[l.id] || []).length} Team Members, add team members` }) : null,
        editing && openIn === 0 ? jsx(RxDTrash, { size: 30, onClick: () => onDeleteGroup(l.id), aria: `Delete ${l.title}` }) : null,
        editing ? jsx(RxDTpTile, { size: 30, Icon: L_SquarePen, bg: RXD.ink, onClick: () => setRenaming(l.id), aria: `Rename ${l.title}` }) : null,
        editing ? null : jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: dark ? RXD.pale : l.id === "urgent" ? DANGER_RED : RXD.grey, style: { flexShrink: 0 } })
      ] }, l.id);
    };
    // Quick Views are white lines inside the charcoal card, like every other charcoal card in the app.
    const qvRow = (l, i) => {
      const count = todos.filter((t) => !t.done && l.match(t)).length;
      const red = l.id === "urgent";
      const Icon = l.Icon;
      return jsxs("button", { key: l.id, type: "button", onClick: () => setOpenList(l.id), "aria-label": `Open ${l.title}`, style: { display: "flex", alignItems: "center", gap: 12, width: "100%", height: 52, borderRadius: 7, border: 0, padding: "0 18px", margin: i === 0 ? "18px 0 0" : "10px 0 0", boxSizing: "border-box", backgroundColor: RXD.white, textAlign: "left", cursor: "pointer", fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14 }, children: [
        jsx(Icon, { size: ICON.size, strokeWidth: ICON.stroke, color: red ? DANGER_RED : RXD.grey, style: { flexShrink: 0 } }),
        jsx("span", { style: { flexShrink: 0, minWidth: 20, color: red ? DANGER_RED : ORG }, children: String(count).padStart(2, "0") }),
        jsx("span", { style: { flex: "1 1 0", minWidth: 0, color: red ? DANGER_RED : RXD.ink, letterSpacing: "-0.02em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: l.title }),
        jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: red ? DANGER_RED : RXD.blue, style: { flexShrink: 0 } })
      ] });
    };
    const rows = (arr, dark) => jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP }, children: arr.map((l, i) => rxRow(l, i, dark)) });
    const overdueMine = todos.filter((t) => !t.done && MY_LISTS[2].match(t)).length;
    const showWs = hasAccess("Access2") && (GROUP_LISTS.length > 0 || canAddGroup);

    return jsxs(Fragment, { children: [
      jsxs(RxDPage, { onBack, headline: devMode ? "Dev\n*List*" : "Tasks", children: [
        jsx(RxDCard, { dark: true, strip: ORG, label: "Quick Views", headline: "Your *Day*", noRule: true, children: MY_LISTS.filter((l) => l.id !== "urgent" || overdueMine > 0).map(qvRow) }),
        GROUP_LISTS.length > 0 ? jsx(RxDCard, { headline: "Add *New* Task", ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: () => setSub({ kind: "new", defaults: {} }), aria: "Add a Task" }) }) : null,
        showWs ? jsx(RxDCard, { label: "Workspaces", headline: "Your *Workspaces*", corner: canAddGroup ? jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
          jsx(RxDTpTile, { Icon: L_Plus, bg: RXD.ink, onClick: () => onNewGroup(devMode), aria: "New workspace" }),
          GROUP_LISTS.length > 0 ? jsx(RxDTpTile, { Icon: L_SquarePen, bg: RXD.ink, onClick: () => setEditWs((v) => !v), aria: editWs ? "Done editing workspaces" : "Edit workspaces" }) : null
        ] }) : void 0, children: GROUP_LISTS.length > 0 ? rows(GROUP_LISTS, false) : null }) : null,
      ] }),
      renaming && jsx(RenameWorkspacePopup, { name: renaming.startsWith(DEV_WS) ? renaming.slice(DEV_WS.length) : renaming, existing: GROUP_LISTS.map((g) => g.id.startsWith(DEV_WS) === renaming.startsWith(DEV_WS) ? (g.id.startsWith(DEV_WS) ? g.id.slice(DEV_WS.length) : g.id) : ""), onCancel: () => setRenaming(null), onSave: (n) => { onRenameGroup(renaming, renaming.startsWith(DEV_WS) ? DEV_WS + n : n); setRenaming(null); } })
    ] });
  }
  const mine = todos.filter(current.match);
  const openAll = sortOpen(mine.filter((t) => !t.done));
  const ranked = current.group ? openAll.filter((t) => Number(t.ord) > 0).sort((a, b) => Number(a.ord) - Number(b.ord)) : [];
  const open = current.group ? [...ranked, ...openAll.filter((t) => !(Number(t.ord) > 0))] : openAll;
  const done = sortOpen(mine.filter((t) => t.done));
  const canOrder = hasAccess("Access2") && !!current.group && !!onOrder;
  const move = (t, dir) => {
    const ids = ranked.map((x) => x.id);
    const i = ids.indexOf(t.id);
    const next = [...ids];
    if (dir < 0) {
      if (i === 0) return;
      if (i < 0) next.push(t.id);
      else [next[i - 1], next[i]] = [next[i], next[i - 1]];
    } else {
      if (i < 0) return;
      if (i === next.length - 1) next.splice(i, 1);
      else [next[i + 1], next[i]] = [next[i], next[i + 1]];
    }
    const changes = [];
    next.forEach((id, k) => { const x = open.find((y) => y.id === id); if (x && Number(x.ord) !== k + 1) changes.push({ id, ord: k + 1 }); });
    ids.forEach((id) => { if (!next.includes(id)) changes.push({ id, ord: 0 }); });
    if (!changes.length) return;
    prevTops.current = rowTops();
    onOrder(changes);
  };
  const row = (t, i) => jsx(TodoFadeRow, { rid: t.id, snap: !t.done || doneOpen, stage: leaving[t.id], appear: !!known.current && !known.current.has(t.id), children: jsx("div", { style: t.done ? { ...joinedCard, opacity: 0.5 } : joinedCard, children: jsxs("div", { style: rowOf(true, "single"), children: [
    jsx(ExpenseCheck, { checked: t.done || !!leaving[t.id], label: `Mark ${t.title} ${t.done ? "not complete" : "complete"}`, onClick: () => tick(t) }),
    jsxs("button", { onClick: () => setSub({ kind: "view", id: t.id }), "aria-label": `Open ${t.title}`, style: { flex: 1, minWidth: 0, border: 0, backgroundColor: "transparent", padding: 0, textAlign: "left", cursor: "pointer", fontFamily: FONT, display: "flex", flexDirection: "row", alignItems: "center", gap: 10 }, children: [
      !t.done && Number(t.ord) > 0 && ranked.some((x) => x.id === t.id) ? jsx("span", { style: { flexShrink: 0, fontSize: TYPE.body, fontWeight: 700, lineHeight: 1.2, color: ORG }, children: String(ranked.findIndex((x) => x.id === t.id) + 1).padStart(2, "0") }) : null,
      jsxs("span", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 0 }, children: [
      jsx("span", { style: { maxWidth: "100%", fontSize: TYPE.body, fontWeight: 700, lineHeight: 1.2, color: t.done || leaving[t.id] ? C.muted : C.text, textDecoration: t.done || leaving[t.id] ? "line-through" : "none", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: t.title }),
      t.due && jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4, fontSize: TYPE.small, lineHeight: 1.2, fontWeight: CARD_TEXT.weight, color: t.done ? C.muted : t.due < today ? DANGER_RED : C.text }, children: [t.done ? fmtDMY(parseISO(t.due)) : todoDueLabel(t), t.repeat && t.repeat.type && jsx(BsArrowRepeat, { size: 18, color: "currentColor", style: { transform: "rotate(-30deg)" } })] })
      ] })
    ] }),
    ordering && !t.done ? jsxs("div", { style: { display: "flex", alignItems: "center" }, children: [
      jsx(IconButton, { Icon: ChevronsUp, onClick: () => move(t, -1), disabled: ranked.length > 0 && ranked[0].id === t.id, aria: `Move ${t.title} up` }),
      jsx(IconButton, { Icon: ChevronsDown, onClick: () => move(t, 1), disabled: !ranked.some((x) => x.id === t.id), aria: `Move ${t.title} down` })
    ] }) : t.assignedTo ? jsx(StaffAvatar, { name: t.assignedTo, size: 32 }) : null
  ] }) }) }, t.id);
  const taskList = (list) => jsx("div", { style: { display: "flex", flexDirection: "column", gap: Math.round(CARD_SPACE.gap / 2) }, children: list.map(row) });
  if (redesignedList) {
    // Your Day (Due Today) and Assigned to Me in the DFP block style. Presentation only: the lists, ticking, opening and adding use the same handlers as before.
    const isDay = current.id === "myday";
    const isGroup = !!current.group;
    const rankedIds = new Set(ranked.map((x) => x.id));
    const people_ = (g) => [...new Set(open.map((t) => t.assignedTo).filter(Boolean))].sort((a, b) => a.localeCompare(b, void 0, { sensitivity: "base", numeric: true }));
    const nowD = parseISO(today);
    const weekEnd = isoDate(addDays(nowD, 7));
    const dateLabel = `${RXD_TP_DAYS[(nowD.getDay() + 6) % 7]} ${nowD.getDate()} ${RXD_TP_MON[nowD.getMonth()]}`;
    const byDue = (list) => [...list].sort((a, b) => (a.due || "9999") < (b.due || "9999") ? -1 : (a.due || "9999") > (b.due || "9999") ? 1 : String(a.title).localeCompare(String(b.title), void 0, { sensitivity: "base", numeric: true }));
    const wsList = isDay ? [] : isGroup ? [] : [...new Set(open.map((t) => t.group).filter(Boolean))].sort((a, b) => a.localeCompare(b, void 0, { sensitivity: "base", numeric: true }));
    const activeWs = wsList.includes(wsFilter) ? wsFilter : null;
    const keep = (t) => ordering || !activeWs || (isGroup ? t.assignedTo : t.group) === activeWs;
    const prio = isGroup && !ordering ? ranked.filter(keep) : [];
    const shown = byDue(open.filter(keep).filter((t) => !(isGroup && !ordering && rankedIds.has(t.id))));
    const doneShown = byDue(done.filter(keep));
    const list2 = isGroup ? [...ranked, ...byDue(open.filter((t) => !rankedIds.has(t.id)))] : open;
    const late = shown.filter((t) => !!t.due && t.due < today);
    const dueToday = shown.filter((t) => t.due === today);
    const soon = shown.filter((t) => !!t.due && t.due > today && t.due <= weekEnd);
    const later = shown.filter((t) => !!t.due && t.due > weekEnd);
    const noDate = shown.filter((t) => !t.due);
    const wsChip = (name, n, on) => jsxs("button", { key: name || "all", type: "button", onClick: () => setWsFilter(name), "aria-pressed": on, "aria-label": name ? `Show ${name} only` : "Show all workspaces", style: { display: "inline-flex", alignItems: "center", gap: 8, height: 34, borderRadius: 7, border: 0, padding: "0 12px", margin: 0, backgroundColor: on ? ORG : RXD.white, color: on ? RXD.white : RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 13, letterSpacing: "-0.02em", whiteSpace: "nowrap", cursor: "pointer", flexShrink: 0 }, children: [
      on ? jsx(L_Check, { size: 18, strokeWidth: ICON.stroke, color: RXD.white }) : null,
      jsx("span", { children: name ? (isGroup ? first(preferredFull(name)) : name) : "All" }),
      jsx("span", { style: { color: on ? RXD.white : ORG }, children: String(n).padStart(2, "0") })
    ] });
    const openCount = open.length;
    const lateCount = open.filter((t) => !!t.due && t.due < today).length;
    const todayCount = open.filter((t) => t.due === today).length;
    const laterCount = openCount - lateCount - todayCount;
    const heroHead = openCount === 0 ? "All *Clear*" : isDay ? `${openCount} *${openCount === 1 ? "Task" : "Tasks"}*` : `${openCount} *Open*`;
    const heroLine = isGroup ? (openCount === 0 ? "Nothing open in here." : lateCount > 0 ? `${lateCount} overdue.` : "Nothing overdue.") : isDay ? (openCount === 0 ? "Nothing due. Take the win." : lateCount > 0 ? "Clear the overdue ones first." : "Tick them off as you go.") : (openCount === 0 ? "Nothing is assigned to you." : `Across ${wsList.length} workspace${wsList.length === 1 ? "" : "s"}.`);
    const dragUpdate = () => {
      const d = dragRef.current;
      if (!d || d.pending) return;
      const sdy = d.sc ? d.sc.scrollTop - d.s0 : 0;
      const dy = d.y - d.y0 + sdy;
      const pos = d.mids[d.idx] + dy;
      let to = 0;
      d.mids.forEach((m, k) => { if (k !== d.idx && m < pos) to++; });
      d.to = to;
      setDrag({ id: d.id, from: d.idx, to, dy, h: d.h });
    };
    const dragLoop = () => {
      const d = dragRef.current;
      if (!d || d.pending) return;
      if (d.sc) {
        const r = d.sc.getBoundingClientRect();
        let v = 0;
        if (d.y < r.top + 90) v = -Math.min(14, (r.top + 90 - d.y) / 5);
        else if (d.y > r.bottom - 90) v = Math.min(14, (d.y - (r.bottom - 90)) / 5);
        if (v) { d.sc.scrollTop += v; dragUpdate(); }
      }
      d.raf = requestAnimationFrame(dragLoop);
    };
    const startDrag = (e, t) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const el = e.currentTarget;
      const y0 = e.clientY;
      try { el.setPointerCapture(e.pointerId); } catch (err) {}
      if (dragRef.current) clearTimeout(dragRef.current.timer);
      const timer = setTimeout(() => {
        const sc = el.closest(".rxd-scroll");
        const st = sc ? sc.scrollTop : 0;
        const rows = [...document.querySelectorAll("[data-orow]")];
        const mids = rows.map((r) => { const b = r.getBoundingClientRect(); return b.top + b.height / 2 + st; });
        const idx = list2.findIndex((x) => x.id === t.id);
        const h = rows[idx] ? rows[idx].getBoundingClientRect().height : 64;
        const d = { id: t.id, y0, y: y0, sc, s0: st, mids, idx, to: idx, h, raf: 0 };
        dragRef.current = d;
        try { if (navigator.vibrate) navigator.vibrate(12); } catch (err) {}
        setDrag({ id: t.id, from: idx, to: idx, dy: 0, h });
        d.raf = requestAnimationFrame(dragLoop);
      }, e.pointerType === "mouse" ? 0 : 220);
      dragRef.current = { pending: true, timer, y0 };
    };
    const moveDrag = (e) => {
      const d = dragRef.current;
      if (!d) return;
      if (d.pending) { if (Math.abs(e.clientY - d.y0) > 10) { clearTimeout(d.timer); dragRef.current = null; } return; }
      d.y = e.clientY;
      dragUpdate();
    };
    const endDrag = () => {
      const d = dragRef.current;
      dragRef.current = null;
      if (!d) return;
      if (d.pending) { clearTimeout(d.timer); return; }
      cancelAnimationFrame(d.raf);
      setDrag(null);
      const r = ranked.length;
      const wasRanked = rankedIds.has(d.id);
      const rest = list2.filter((x) => x.id !== d.id).map((x) => x.id);
      const L = [...rest.slice(0, d.to), d.id, ...rest.slice(d.to)];
      let next;
      if (wasRanked) next = d.to < r ? L.slice(0, r) : L.slice(0, r - 1);
      else if (d.to === d.idx) return;
      else { const ids = ranked.map((x) => x.id); ids.splice(Math.min(d.to, r), 0, d.id); next = ids; }
      const changes = [];
      next.forEach((id, k) => { const x = open.find((y) => y.id === id); if (x && Number(x.ord) !== k + 1) changes.push({ id, ord: k + 1 }); });
      ranked.forEach((x) => { if (!next.includes(x.id)) changes.push({ id: x.id, ord: 0 }); });
      if (changes.length) onOrder(changes);
    };
    const taskRow = (t, i, dark) => {
      const isLate = !t.done && !!t.due && t.due < today;
      const gone = t.done || !!leaving[t.id];
      const out = leaving[t.id] === 2;
      const fg = dark ? RXD.white : RXD.ink;
      const sb = dark ? RXD.pale : RXD.grey;
      const from = isGroup ? (current.names ? t.assignedTo || "" : "") : t.by && t.by !== SIGNED_IN_AS ? t.by : "";
      const reorder = isGroup && ordering && !t.done;
      const rankIdx = isGroup && !t.done ? ranked.findIndex((x) => x.id === t.id) : -1;
      let ds = {};
      if (reorder && drag) {
        if (drag.id === t.id) ds = { transform: `translateY(${drag.dy}px) scale(1.02)`, zIndex: 4, position: "relative", boxShadow: RXD_SHADOW, backgroundColor: RXD.white, borderRadius: 7, transition: "box-shadow 150ms ease" };
        else {
          const ri = list2.findIndex((x) => x.id === t.id);
          const sh = drag.from < drag.to && ri > drag.from && ri <= drag.to ? -drag.h : drag.from > drag.to && ri >= drag.to && ri < drag.from ? drag.h : 0;
          ds = { transform: `translateY(${sh}px)`, transition: "transform 180ms ease" };
        }
      }
      return jsx("div", { "data-rid": t.id, "data-orow": reorder ? "1" : void 0, style: { opacity: out ? 0 : 1, maxHeight: leaving[t.id] ? (out ? 0 : 80) : void 0, overflow: out ? "hidden" : "visible", transition: "opacity 320ms ease, max-height 320ms ease", ...ds }, children: jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12, borderTop: i === 0 ? 0 : `1px solid ${dark ? RXD.raised : RXD.pale}`, padding: `${RXD_GAP - 4}px 0`, boxSizing: "border-box", fontFamily: ALLER_FONT, fontWeight: 400, opacity: t.done ? 0.55 : 1 }, children: [
        jsx(RxDCheck, { on: gone, onToggle: () => tick(t), label: `Mark ${t.title} ${t.done ? "not complete" : "complete"}` }),
        jsxs("button", { type: "button", onClick: () => setSub({ kind: "view", id: t.id }), "aria-label": `Open ${t.title}`, style: { flex: "1 1 0", minWidth: 0, display: "flex", alignItems: "center", gap: 10, border: 0, background: "transparent", padding: 0, margin: 0, textAlign: "left", cursor: "pointer", fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
          jsxs("span", { style: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }, children: [
            jsxs("span", { style: { display: "flex", alignItems: "baseline", gap: 8, minWidth: 0 }, children: [
              rankIdx >= 0 ? jsx("span", { style: { flexShrink: 0, fontSize: 14, color: ORG }, children: String(rankIdx + 1).padStart(2, "0") }) : null,
              jsx("span", { style: { minWidth: 0, fontSize: 14, lineHeight: 1.2, letterSpacing: "-0.02em", color: fg, textDecoration: gone ? "line-through" : "none", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: t.title })
            ] }),
            t.due || (!isDay && !isGroup && t.group) ? jsxs("span", { style: { display: "flex", alignItems: "center", flexWrap: "wrap", columnGap: 10, rowGap: 2, fontSize: 12, lineHeight: 1.2, letterSpacing: "-0.01em", color: isLate && !dark ? DANGER_RED : sb }, children: [
              t.due ? jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4 }, children: [
                isLate ? jsx(BsExclamationDiamond, { size: 18, color: "currentColor" }) : null,
                t.done ? fmtDMY(parseISO(t.due)) : todoDueLabel(t),
                t.repeat && t.repeat.type ? jsx(BsArrowRepeat, { size: 18, color: "currentColor", style: { transform: "rotate(-30deg)" } }) : null
              ] }) : null,
              !isDay && !isGroup && t.group ? jsx("span", { style: { color: dark ? RXD.white : RXD.ink }, children: t.group }) : null
            ] }) : null
          ] }),
          !reorder && from ? jsx(StaffAvatar, { name: from, size: 30 }) : null,
          !reorder ? jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: sb, style: { flexShrink: 0 } }) : null
        ] }),
        reorder ? jsx("button", { type: "button", "aria-label": `Hold and drag to move ${t.title}`, onPointerDown: (e) => startDrag(e, t), onPointerMove: moveDrag, onPointerUp: endDrag, onPointerCancel: endDrag, onContextMenu: (e) => e.preventDefault(), style: { width: 40, height: 40, flexShrink: 0, border: 0, margin: 0, padding: 0, borderRadius: 7, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", touchAction: "none", cursor: "grab", WebkitUserSelect: "none", userSelect: "none", WebkitTouchCallout: "none" }, children: jsx(L_Menu, { size: 18, strokeWidth: ICON.stroke, color: RXD.grey }) }) : null
      ] }) }, t.id);
    };
    const taskCard = (key, label, headline, list, dark, strip, corner) => list.length === 0 && !corner ? null : jsx(RxDCard, { key, dark, strip, label, headline, corner, children: list.length === 0 ? null : jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -(RXD_GAP - 4), marginBottom: -(RXD_GAP - 4) }, children: list.map((t, i) => taskRow(t, i, dark)) }) });
    const orderTile = (Icon) => jsx(RxDTpTile, { Icon, bg: RXD.ink, onClick: () => setOrdering((v) => !v), aria: ordering ? "Finish ordering" : "Change the order" });
    return jsxs(RxDPage, { onBack: pane === "right" ? void 0 : () => { setOrdering(false); setWsFilter(null); setOpenList(null); }, headline: isDay ? "Due\n*Today*" : isGroup ? (() => { const w = String(current.title).split(" "); return w.length > 1 ? `${w.slice(0, -1).join(" ")}\n*${w[w.length - 1]}*` : `*${current.title}*`; })() : "Assigned\nto *Me*", children: [
      jsxs(RxDCard, { dark: true, strip: ORG, label: isDay ? dateLabel : isGroup ? "Workspace" : "Your Workload", headline: heroHead, noRule: true, children: [
        isGroup && !ordering && wsList.length > 1 ? jsxs("div", { style: { marginTop: 16 }, children: [
          jsx(RxDLabel, { color: RXD.pale, children: isGroup ? "Person" : "Workspace" }),
          jsxs("div", { style: { display: "flex", gap: 8, marginTop: 8, overflowX: "auto", paddingBottom: 2, WebkitOverflowScrolling: "touch" }, children: [
            wsChip(null, openCount, !activeWs),
            ...wsList.map((g) => wsChip(g, open.filter((t) => t.group === g).length, activeWs === g))
          ] })
        ] }) : null
      ] }),
      jsx(RxDCard, { headline: "Add *New* Task", ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: () => setSub({ kind: "new", defaults: current.defaults }), aria: "Add a Task" }) }),
      (isGroup ? list2.length : shown.length + prio.length) === 0 ? jsx(RxDTpNote, { children: isDay ? "Nice work, all tasks completed." : isGroup ? "Nothing open in this workspace." : "Nothing assigned to you right now." }) : null,
      isGroup ? taskCard("tasks", "Tasks", ordering ? "Set the *Order*" : "Open *Tasks*", list2, false, void 0, canOrder && list2.length > 0 ? orderTile(ordering ? L_Check : L_SquarePen) : void 0) : null,
      isGroup ? null : taskCard("late", "Overdue", "Past *Due*", late, true, DANGER_RED),
      isGroup ? null : taskCard("today", "Today", "Due *Today*", dueToday, false),
      isGroup ? null : taskCard("soon", "This Week", "Next *7 Days*", soon, false),
      isGroup ? null : taskCard("later", "Later", "Further *Out*", later, false),
      isGroup ? null : taskCard("nodate", "Unscheduled", "No *Date*", noDate, false),
      doneShown.length > 0 && !(isGroup && ordering) ? jsx(RxDCard, { label: "Completed", headline: "Already *Done*", corner: jsx(RxDTpTile, { Icon: doneOpen ? L_ChevronUp : L_ChevronDown, bg: RXD.ink, onClick: () => setDoneOpen((v) => !v), aria: doneOpen ? "Hide completed" : "Show completed" }), children: doneOpen ? jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -(RXD_GAP - 4), marginBottom: -(RXD_GAP - 4) }, children: doneShown.map((t, i) => taskRow(t, i, false)) }) : null }) : null
    ] });
  }
  return jsxs("div", { style: SCREEN_COL, children: [
    jsx(TopBar, { title: current.title, onBack: () => { setOrdering(false); setOpenList(null); } }),
    jsx("div", { style: { padding: "16px 16px 16px" }, children: addCard(current.defaults) }),
    jsxs("div", { ref: listRef, onScroll: onListScroll, style: { ...PAGE_BODY_SCROLL, paddingTop: 0, paddingBottom: 32 + tail }, children: [
      canOrder && open.length > 0 && jsx("div", { style: { marginBottom: 8 }, children: jsx(SectionDivider, { label: "Order", action: jsx("div", { style: { marginRight: EDGE, display: "flex" }, children: jsx(IconButton, { Icon: BsPencilSquare, onClick: () => setOrdering((v) => !v), aria: ordering ? "Finish ordering" : "Change the order" }) }) }) }),
      open.length === 0 ? null : taskList(open),
      canOrder && ordering && open.length > 0 && jsx("div", { style: { marginTop: 8 }, children: jsx(ActionRow, { buttons: [{ label: "Done", onClick: () => setOrdering(false) }] }) }),
      done.length > 0 && jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
        jsx(SectionDivider, { label: "Completed", action: jsx(HeaderButton, { Icon: ChevronsDown, iconStyle: { transform: doneOpen ? "rotate(180deg)" : "rotate(0deg)", transition: `transform ${COLLAPSE_MS}ms ease` }, onClick: () => setDoneOpen((v) => !v), aria: doneOpen ? "Hide completed" : "Show completed", color: ICON.accent }) }),
        jsx(Collapse, { open: doneOpen, children: taskList(done) })
      ] })
    ] })
  ] });
}

// Development workspaces are for Access2 and above, so their pickers list only people at Access2 or above in Access.
function useDevPeople(people, dev) {
  const [ok, setOk] = useState(null);
  useEffect(() => {
    if (!dev) return;
    let live = true;
    accessApi.people().then((r) => { if (live) setOk(r && r.ok ? r.people.filter((x) => hasAccess("Access2", accessLevelOf(x.tier))).map((x) => String(x.name || "").split(" ")[0].toLowerCase()) : []); }, () => { if (live) setOk([]); });
    return () => { live = false; };
  }, [dev]);
  if (!dev) return people;
  if (ok === null) return null;
  return people.filter((n) => ok.includes(String(n).split(" ")[0].toLowerCase()));
}

var DEV_ACC_ = () => ({ ground: "#C8C8C4", main: DEV_GREEN, light: DEV_GREEN, dark: DEV_GREEN, mid: DEV_GREEN, front: DEV_GREEN, tail: DEV_GREEN, sq: DEV_GREEN });

function NewGroupPopup({ people: allPeople, existing, onSave, onCancel, dev }) {
  const people = useDevPeople(allPeople, dev) || [];
  const [name, setName] = useState("");
  const [picked, setPicked] = useState([]);
  const others = [...people].sort(byShown);
  const clean = name.trim();
  const taken = existing.some((g) => g.toLowerCase() === clean.toLowerCase());
  const toggle = (n) => setPicked((list) => list.includes(n) ? list.filter((x) => x !== n) : [...list, n]);
  const body = jsx(DialogFrame, { stripe: dev ? DEV_GREEN : void 0, buttons: [{ label: "Cancel", onClick: onCancel }, { label: "Create Group", disabled: clean === "" || taken, onClick: () => onSave(clean, picked.map((n) => n.split(" ")[0])) }], children: [
    jsx("div", { style: DIALOG.title, children: dev ? "New Development Workspace" : "New Workspace" }),
    jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
      jsx(Field, { label: "Group Name", children: jsx("input", { "aria-label": "Group name", maxLength: 50, value: name, onChange: (e) => setName(e.target.value.slice(0, 50)), style: inputStyle }) }),
      jsx("span", { style: { fontSize: TYPE.small, color: taken ? DANGER_RED : C.muted, textAlign: taken ? "left" : "right" }, children: taken ? "A group with that name already exists." : `${name.length}/50` })
    ] }),
    jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
      jsx("span", { style: { fontSize: TYPE.body, fontWeight: CARD_TEXT.weight, color: C.text }, children: "Team Members" }),
      jsx("div", { style: joinedCard, children: others.map((n, i) => jsxs("div", { style: rowOf(i === 0), children: [
        jsx(ExpenseCheck, { checked: picked.includes(n), label: `Add ${preferredFull(n)}`, onClick: () => toggle(n) }),
        jsx("span", { style: { fontSize: TYPE.body, color: C.text }, children: preferredFull(n) })
      ] }, n)) })
    ] }),
  ] });
  return dev ? jsx(RxDAccentCtx.Provider, { value: DEV_ACC_(), children: body }) : body;
}

function RenameWorkspacePopup({ name, existing, onSave, onCancel }) {
  const [v, setV] = useState(name);
  const clean = v.trim();
  const taken = clean.toLowerCase() !== name.toLowerCase() && existing.some((g) => g.toLowerCase() === clean.toLowerCase());
  return jsx(DialogFrame, { buttons: [{ label: "Cancel", onClick: onCancel }, { label: "Save", disabled: clean === "" || taken || clean === name, onClick: () => onSave(clean) }], children: [
    jsx("div", { style: DIALOG.title, children: "Rename Workspace" }),
    jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
      jsx(Field, { label: "Workspace Name", children: jsx("input", { "aria-label": "Workspace name", maxLength: 50, value: v, onChange: (e) => setV(e.target.value.slice(0, 50)), style: inputStyle }) }),
      jsx("span", { style: { fontSize: TYPE.small, color: taken ? DANGER_RED : C.muted, textAlign: taken ? "left" : "right" }, children: taken ? "A workspace with that name already exists." : `${v.length}/50` })
    ] })
  ] });
}

function GroupMembersPopup(props) {
  const dev = String(props.group).startsWith(DEV_WS);
  const people = useDevPeople(props.people, dev);
  if (people === null) return null;
  const inner = jsx(GroupMembersPopupInner, { ...props, people });
  return dev ? jsx(RxDAccentCtx.Provider, { value: DEV_ACC_(), children: inner }) : inner;
}

function GroupMembersPopupInner({ group, people, members, onSave, onCancel }) {
  const everyone = [...people].sort(byShown);
  const [picked, setPicked] = useState(() => everyone.filter((n) => members.includes(n.split(" ")[0])));
  const toggle = (n) => setPicked((list) => list.includes(n) ? list.filter((x) => x !== n) : [...list, n]);
  return jsx(DialogFrame, { stripe: String(group).startsWith(DEV_WS) ? DEV_GREEN : void 0, buttons: [{ label: "Cancel", onClick: onCancel }, { label: "Save", onClick: () => {
    const firsts = picked.map((n) => n.split(" ")[0]);
    const kept = members.filter((m) => !everyone.some((n) => n.split(" ")[0] === m));
    onSave([...new Set([...firsts, ...kept])]);
  } }], children: [
    jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
      jsx("div", { style: DIALOG.title, children: "Team Members" }),
      jsx("div", { style: { fontSize: TYPE.small, color: C.text }, children: String(group).startsWith(DEV_WS) ? String(group).slice(DEV_WS.length) : group })
    ] }),
    jsx("div", { style: joinedCard, children: everyone.map((n, i) => jsxs("div", { style: rowOf(i === 0), children: [
      jsx(ExpenseCheck, { checked: picked.includes(n), label: `${picked.includes(n) ? "Remove" : "Add"} ${preferredFull(n)}`, onClick: () => toggle(n) }),
      jsx("span", { style: { fontSize: TYPE.body, color: C.text }, children: preferredFull(n) })
    ] }, n)) }),
  ] });
}

var REPEAT_DOW = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function todoNextDue(r, due) {
  const t = todayISO();
  const base = parseISO(due || t);
  if (r.type === "daily") {
    return nextBusinessDay(isoDate(addDays(base, 1)));
  }
  if (r.type === "weekly") {
    let d = addDays(base, 1);
    while ((d.getDay() + 6) % 7 !== (Number(r.dow) || 0)) d = addDays(d, 1);
    return isoDate(d);
  }
  if (r.type === "quarterly" || r.type === "yearly") {
    const step = r.type === "quarterly" ? 3 : 12;
    const last = new Date(base.getFullYear(), base.getMonth() + step + 1, 0).getDate();
    return nextBusinessDay(isoDate(new Date(base.getFullYear(), base.getMonth() + step, Math.min(Number(r.dom) || 1, last))));
  }
  for (let k = 0; k < 14; k++) {
    const last = new Date(base.getFullYear(), base.getMonth() + k + 1, 0).getDate();
    const d = new Date(base.getFullYear(), base.getMonth() + k, Math.min(Number(r.dom) || 1, last));
    const nd = nextBusinessDay(isoDate(d));
    if (parseISO(nd) > base) return nd;
  }
  return isoDate(addDays(base, 30));
}

function repeatLabel(r) {
  if (!r || !r.type) return "Does Not Repeat";
  if (r.type === "daily") return "Daily";
  if (r.type === "weekly") return `Weekly on ${REPEAT_DOW[Number(r.dow) || 0]}`;
  if (r.type === "quarterly") return `Quarterly on day ${r.dom || 1}`;
  if (r.type === "yearly") return `Yearly on day ${r.dom || 1}`;
  return `Monthly on day ${r.dom || 1}`;
}

function TodoForm({ green, dev, item, people, defaults, groups, membersOf, canMove, onSave, onBack }) {
  const [title, setTitle] = useState(item ? item.title : "");
  const [note, setNote] = useState(item ? item.note || "" : "");
  const [assignedTo, setAssignedTo] = useState(item ? item.assignedTo : "");
  const [kind, setKind] = useState(item ? item.kind || "QA" : "QA");
  const [date, setDate] = useState(item ? item.due : "");
  const [weekendMsg, setWeekendMsg] = useState(false);
  const pickDate = (v) => { const g = v ? parseISO(v).getDay() : 1; if ((g === 0 || g === 6) && !["monthly", "quarterly", "yearly"].includes(repeat)) setWeekendMsg(true); else setDate(v); };
  const rp = item && item.repeat ? item.repeat : {};
  const [repeat, setRepeat] = useState(item ? rp.type || "none" : "");
    const [group, setGroup] = useState(item ? item.group || "" : defaults.group || "");
  const askGroup = !!groups && groups.length > 0 && (item ? !!canMove : !defaults.group);
  const first = (n) => String(n || "").split(" ")[0];
  const memList = group && membersOf ? membersOf[group] : null;
  let assignable = askGroup && !group ? [] : memList ? people.filter((n) => memList.includes(first(n))) : [...people];
  if (item && item.assignedTo && group === item.group && !assignable.includes(item.assignedTo)) assignable = [...assignable, item.assignedTo];
  const pickGroup = (v) => {
    setGroup(v);
    const m = membersOf ? membersOf[v] : null;
    if (assignedTo && m && !m.includes(first(assignedTo))) setAssignedTo("");
  };
  const ideaOnly = !item && group === "Action Items";
  const lite = ideaOnly || !!dev && !item;
  const ready = title.trim().length > 0 && (lite || repeat !== "") && (!askGroup || group !== "") && (lite || assignedTo !== "" || !!(item && !item.assignedTo)) && (lite || date !== "" || !!(item && !item.due));
  const save = () => onSave(ideaOnly ? { title: title.trim(), assignedTo: "", group, importance: "date", due: "", note, repeat: null, ...(dev ? { kind } : {}) } : { ...(dev ? { kind } : {}), title: title.trim(), assignedTo, group, importance: "date", due: ["monthly", "quarterly", "yearly"].includes(repeat) ? nextBusinessDay(date) : date, note, repeat: repeat && repeat !== "none" ? { type: repeat, dow: (parseISO(date).getDay() + 6) % 7, dom: rp.type === repeat && ["monthly", "quarterly", "yearly"].includes(repeat) && rp.dom && date === item.due ? rp.dom : parseISO(date).getDate() } : null });
  // Task form in the DFP block style. Presentation only: the fields, rules and save payload are the ones above.
  const line = (bg) => ({ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, height: 52, borderRadius: 7, padding: "0 18px", backgroundColor: bg, color: RXD.blue, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, boxSizing: "border-box" });
  const pick = (aria, value, shown, setValue, options, bg, margin) => jsx("div", { style: { position: "relative", margin: margin || "10px 0 0" }, children: jsxs("div", { style: line(bg), children: [
    jsx("span", { style: { color: value ? RXD.blue : RXD.grey }, children: shown || "Select an Option" }),
    jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD.blue }),
    jsxs("select", { "aria-label": aria, value, onChange: (e) => setValue(e.target.value), style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer", fontSize: 16 }, children: [
      jsx("option", { value: "", disabled: true, children: "Select an Option" }),
      ...options.map(([v, l]) => jsx("option", { value: v, children: l }, v))
    ] })
  ] }) });
  const GREY_FIELD = "#ececea";
  const repeatNames = { none: "Does Not Repeat", daily: "Daily", weekly: "Weekly", monthly: "Monthly", quarterly: "Quarterly", yearly: "Yearly" };
  return jsxs(Fragment, { children: [
    jsxs(RxDPage, { onBack, headline: item ? "Edit\n*Task*" : "Add New\n*Task*", children: [
      jsx(RxDCard, { dark: true, strip: green ? DEV_GREEN : RXD.orange, label: "Task", headline: "What Needs *Doing*", noRule: true, children: jsxs("div", { style: { marginTop: 18 }, children: [
        jsxs("div", { style: line(RXD.white), children: [
          jsx("input", { "aria-label": "Title", maxLength: 30, placeholder: "Title", value: title, onChange: (e) => setTitle(e.target.value.slice(0, 30)), style: { flex: "1 1 0", minWidth: 0, height: "100%", border: 0, outline: "none", background: "transparent", padding: 0, color: RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 16 } }),
          jsx("span", { style: { flexShrink: 0, fontSize: 12, color: RXD.grey }, children: `${title.length}/30` })
        ] }),
        askGroup ? pick("Workspace", group, String(group).startsWith(DEV_WS) ? group.slice(DEV_WS.length) : group, pickGroup, [...groups].map((g) => [g, g.startsWith(DEV_WS) ? g.slice(DEV_WS.length) : g]), RXD.white, "10px 0 0") : null,
        dev ? pick("Test type", kind, kind === "UAT" ? "UAT, tested live by someone else" : "QA, tested with Claude", setKind, [["QA", "QA, tested with Claude"], ["UAT", "UAT, tested live by someone else"]], RXD.white, "10px 0 0") : null
      ] }) }),
      jsx(RxDCard, { label: "Details", headline: "Further *Details*", children: jsx("textarea", { "aria-label": "Action details", rows: 5, value: note, onChange: (e) => setNote(e.target.value), style: { display: "block", width: "100%", boxSizing: "border-box", border: 0, outline: "none", resize: "none", borderRadius: 7, padding: 14, backgroundColor: GREY_FIELD, color: RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 16, lineHeight: 1.3 } }) }),
      ideaOnly ? null : jsxs(RxDCard, { label: "Assign", headline: "Who and *When*", children: [
        pick("Assigned to", assignedTo, assignedTo ? preferredFull(assignedTo) : "", setAssignedTo, [...assignable].sort(byShown).map((n) => [n, preferredFull(n)]), GREY_FIELD, "0"),
        jsx("div", { style: { position: "relative", margin: "10px 0 0" }, children: jsxs("div", { style: line(GREY_FIELD), children: [
          jsx("span", { style: { color: date ? RXD.blue : RXD.grey }, children: date ? fmtDMY(parseISO(date)) : "Select a Date" }),
          jsx(L_CalendarDays, { size: 18, strokeWidth: ICON.stroke, color: RXD.blue }),
          jsx("input", { type: "date", "aria-label": "Due date", value: date || "", onClick: (e) => { try { e.currentTarget.showPicker(); } catch (x) {} }, onChange: (e) => pickDate(e.target.value), style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer", fontSize: 16 } })
        ] }) }),
        pick("Recurring", repeat, repeat ? repeatNames[repeat] : "", setRepeat, Object.keys(repeatNames).map((k) => [k, repeatNames[k]]), GREY_FIELD, "10px 0 0")
      ] }),
      jsx(RxDCard, { headline: item ? "Ready to *Save*" : "Ready to *Submit*", ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: save, disabled: !ready, aria: item ? "Save Task" : "Add Task" }) })
    ] }),
    weekendMsg && jsx(SubmittedPopup, { title: "Action Item Due", message: "Action items can only be set on weekdays. Please change the due date.", onClose: () => setWeekendMsg(false) })
  ] });
}

Object.assign(RSV, { todoGroupSeed, DEV_WS, TodoScreen, NewGroupPopup, GroupMembersPopup, todoNextDue });
