// finance
// Finance dashboard: its own file, built to its own JS file (Finance-date-vN.js) that the core loads when the Finance menu item is opened. It reads only two things: the core (Core, through the import below and the RSV registry it is mounted from) and the Finance section of little-black-dress.css. It holds no styles of its own and reads no other dashboard, so a change here or to another dashboard cannot reach across.
// It holds the dashboard itself, the Payroll, Expenses and Receipts panes that open in its right hand column, and the expense date rules those panes need.

import { Fragment, useEffect, useRef, useState } from "react";
import { ACCESS, checkHoldThen, useCheckHold, useLbdTaskLists, LbdTodaysFocus, LbdComponentTasks, DEPT_ALERT, EDIT_ACCESS, DFP_LOGO_SRC, MON_FULL, NOT_RECORDED, PREVIEW_BYPASS_AUTH, RSV, SEED_USER_NAME, SIGNED_IN_AS,  VIEW_AS, StaffAvatar, addDays, fmtDMY, fmtMoney, iconLibrary, jsx, jsxs, navAccentColour, openReceipt, parseISO, preferredFull, profileApi, rcItems, receiptSendXeroAll, receiptStatusSave, rsvFront, todayISO } from "./sinajee-Core.jsx";

// Shown when hovering the dashboard header word. The build writes the file's date and version into it, so it changes only when this file is deployed.
var COMPONENT_VERSION = typeof __COMPONENT_VERSION__ !== "undefined" ? __COMPONENT_VERSION__ : "Finance";

// Icons come from the icon library (source/icons), by name.
const I_Banknote = iconLibrary("CircleDollarSign"), I_CalendarCheck = iconLibrary("CalendarCheck"), I_CalendarDays = iconLibrary("CalendarDays"), I_Check = iconLibrary("Check"), I_Dash = iconLibrary("LayoutDashboard"), I_FileText = iconLibrary("FileText"), I_Gauge = iconLibrary("Gauge"), I_Hg = iconLibrary("Hourglass"), I_Landmark = iconLibrary("Landmark"), I_Marker = iconLibrary("TriangleMarker"), I_Receipt = iconLibrary("Receipt"), I_Wallet = iconLibrary("Wallet"), I_Wl = iconLibrary("Wallet"), SxArchive = iconLibrary("Archive"), SxCal = iconLibrary("CalendarDays"), SxCalCheck = iconLibrary("CalendarCheck"), SxCheck = iconLibrary("Check"), SxChev = iconLibrary("ChevronDown"), SxEye = iconLibrary("Eye"), SxPencil = iconLibrary("Pencil"), SxPlus = iconLibrary("Plus"), SxReceipt = iconLibrary("Receipt"), SxRefresh = iconLibrary("RefreshCw"), SxTrash = iconLibrary("Trash2"), SxWallet = iconLibrary("Wallet"), SxX = iconLibrary("X");

const SX_RIBBON = `
<symbol id="sx-corner-ribbon" viewBox="0 0 532 442" preserveAspectRatio="none"><defs>
<linearGradient id="sx-flow-sweep" gradientUnits="userSpaceOnUse" x1="445" y1="409" x2="525" y2="168"><stop stop-color="currentColor" stop-opacity="0"/><stop offset=".38" stop-color="currentColor" stop-opacity=".26"/><stop offset=".76" stop-color="currentColor" stop-opacity=".65"/><stop offset="1" stop-color="currentColor" stop-opacity=".94"/></linearGradient>
<linearGradient id="sx-flow-fold" gradientUnits="userSpaceOnUse" x1="460" y1="457" x2="377" y2="340"><stop stop-color="currentColor" stop-opacity="0"/><stop offset=".45" stop-color="currentColor" stop-opacity=".16"/><stop offset="1" stop-color="currentColor" stop-opacity=".28"/></linearGradient>
<radialGradient id="sx-flow-line" gradientUnits="userSpaceOnUse" cx="405" cy="363" r="163"><stop stop-color="currentColor" stop-opacity=".93"/><stop offset=".55" stop-color="currentColor" stop-opacity=".6"/><stop offset="1" stop-color="currentColor" stop-opacity=".08"/></radialGradient>
<filter id="sx-flow-glow" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="4"/></filter>
<path id="sx-flow-seams" d="M335 442C359 418 382 390 405 363C456 304 492 243 532 166M205 442C279 427 350 397 405 363C451 338 492 311 532 286"/></defs>
<path fill="url(#sx-flow-sweep)" d="M335 442C359 418 382 390 405 363C456 304 492 243 532 166V442Z"/>
<path fill="url(#sx-flow-fold)" d="M205 442C279 427 350 397 405 363C451 338 492 311 532 286V442Z"/>
<use href="#sx-flow-seams" fill="none" stroke="url(#sx-flow-line)" stroke-width="5" opacity=".56" filter="url(#sx-flow-glow)"/>
<use href="#sx-flow-seams" fill="none" stroke="url(#sx-flow-line)" stroke-width="1.5"/></symbol>
`;
const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });
const SX_QUICK = [["Document Library", "policies"], ["Forms", "checklist"], ["Support", "help"]];
const SX_RES = [["Templates", "policies"], ["Guides", "book"], ["SOPs", "resources"]];
const NAV_ICON = { home: "home", operations: "cogs", support: "headset", company: "briefcase", audit: "checklist", culture: "people", payfin: "finance" };
const PAYROLL_TILE = ["payroll", "Payroll", I_Banknote, "This Week"];
const PAYFIN_TILES = [["expenses", "Expenses", I_Wallet, "Weekly"], ["financereceipts", "Receipts", I_Receipt, "To Check"], ["financeeom", "End Of Month", I_CalendarCheck, "Month End"]];

// Expense weeks and dates. Weeks run Tuesday to the following Monday, because the transfer is made on a Monday morning.
var EXPENSE_WEEKS_FROM = "2026-10-20";

var expIso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// Every date a line falls due between two days, both included.
function expenseDates(e, from, to) {
  const a = parseISO(e.due);
  if (!a || isNaN(a.getTime())) return [];
  // An optional End Date stops a line appearing in any week after it. Everything already paid stays in the history.
  const endD = e.end ? parseISO(e.end) : null;
  if (endD && !isNaN(endD.getTime()) && endD < to) to = endD;
  const out = [];
  const f = e.freq || "monthly";
  if (f === "once") return a >= from && a <= to ? [expIso(a)] : [];
  if (f === "weekly" || f === "fortnightly") {
    const step = f === "weekly" ? 7 : 14;
    let d = new Date(a);
    if (d < from) d = addDays(a, Math.ceil(Math.round((from - a) / 864e5) / step) * step);
    for (; d <= to; d = addDays(d, step)) if (d >= a) out.push(expIso(d));
    return out;
  }
  const stepM = f === "monthly" ? 1 : f === "quarterly" ? 3 : 12;
  for (let k = 0; k < 400; k++) {
    const y = a.getFullYear();
    const m = a.getMonth() + k * stepM;
    const last = new Date(y, m + 1, 0).getDate();
    const d = new Date(y, m, Math.min(a.getDate(), last));
    if (d > to) break;
    if (d >= from) out.push(expIso(d));
  }
  return out;
}

// Weeks run Tuesday to the following Monday, because the transfer is made on a Monday morning.
function expenseWeeks(today) {
  const weeks = [];
  const horizon = addDays(today, 42);
  for (let s = parseISO(EXPENSE_WEEKS_FROM); s <= horizon; s = addDays(s, 7)) weeks.push({ start: s, end: addDays(s, 6) });
  return weeks;
}

var SX_FREQS = [["weekly", "Weekly"], ["fortnightly", "Fortnightly"], ["monthly", "Monthly"], ["quarterly", "Quarterly"], ["annually", "Annually"], ["once", "One-off Payment"]];
// Expenses in the right hand column: the whole Expenses tile as one pane, week cards, add and edit form, dialogs.
function SxExpenseForm({ expense, occ, thisAmount, isNew, onConfirm, onCancel }) {
  const [e, setE] = useState(expense);
  const [amt, setAmt] = useState(expense.amount == null ? "" : Number(expense.amount).toFixed(2));
  const startThis = thisAmount != null ? thisAmount : occ && occ === expense.due ? expense.amount : null;
  const [thisAmt, setThisAmt] = useState(startThis == null ? "" : Number(startThis).toFixed(2));
  const [amtFocus, setAmtFocus] = useState(false);
  const set = (patch) => setE((x) => ({ ...x, ...patch }));
  const occDate = occ ? parseISO(occ) : null;
  const variableOcc = e.fixed === false && !!occDate;
  const fixedOn = e.fixed !== false;
  const amtRaw = variableOcc ? thisAmt : amt;
  const setAmtRaw = (v) => { if (variableOcc) setThisAmt(v); else { setAmt(v); set({ amount: v === "" || isNaN(Number(v)) ? null : Number(v) }); } };
  const ready = isNew ? !!String(e.name || "").trim() && !!e.freq && !!e.due && amt !== "" : !!String(e.name || "").trim() && !!e.freq;
  const field = (label, child) => jsxs("label", { className: "xfield", children: [jsx("span", { children: label }), child] });
  const shownAmt = amtFocus ? amtRaw : amtRaw !== "" && !isNaN(Number(amtRaw)) ? fmtMoney(Number(amtRaw)) : amtRaw;
  const actions = jsxs("div", { className: "xactions", children: [
        jsx("button", { type: "button", className: "xbtn cancel", onClick: onCancel, children: "Cancel" }),
        jsx("button", { type: "button", className: "xbtn main-action", disabled: !ready, onClick: () => onConfirm(e, variableOcc ? (thisAmt === "" ? null : Number(thisAmt)) : void 0), children: isNew ? "Add Expense" : "Confirm Changes" })
      ] });
  return jsxs("div", { className: "xform" + (isNew ? "" : " xinline"), children: [
    jsxs("section", { className: "surface xhead", children: [
      isNew
        ? jsxs("div", { className: "heading-label", children: [jsx(SxWallet, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("h2", { children: "Add New Expense" })] })
        : jsxs("div", { className: "heading-label", children: [jsx(SxWallet, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("h2", { children: `Edit ${expense.name || "Expense"}` })] })
    ] }),
    jsxs("section", { className: "surface xfields" + (isNew ? "" : " xeditcard"), children: [
      field("Expense Name", jsx("input", { className: "xin", "aria-label": "Expense name", value: e.name || "", onChange: (ev) => set({ name: ev.target.value }) })),
      field("Details", jsx("input", { className: "xin", "aria-label": "Expense details", value: e.details || "", onChange: (ev) => set({ details: ev.target.value }) })),
      field("Amount Type", jsxs("select", { className: "xin", "aria-label": "Amount type", value: fixedOn ? "fixed" : "varies", onChange: (ev) => set({ fixed: ev.target.value === "fixed" }), children: [jsx("option", { value: "fixed", children: "Fixed Recurring" }), jsx("option", { value: "varies", children: "Varies" })] })),
      field("Expense Amount", jsx("input", { className: "xin", "aria-label": "Expense amount", placeholder: "$0.00", type: "text", inputMode: "decimal", value: shownAmt, onFocus: () => setAmtFocus(true), onBlur: () => setAmtFocus(false), onChange: (ev) => setAmtRaw(ev.target.value.replace(/[^0-9.]/g, "")) })),
      field("Frequency", jsxs("select", { className: "xin", "aria-label": "Frequency", value: e.freq || "", onChange: (ev) => set({ freq: ev.target.value }), children: [jsx("option", { value: "", disabled: true, children: "Select Frequency" }), ...SX_FREQS.map(([v, l]) => jsx("option", { value: v, children: l }, v))] })),
      field("Next Due Date", isNew
        ? jsxs("div", { className: "xdate", children: [
            jsx("input", { className: "xin", "aria-label": "Due date", type: "date", value: e.due || "", onClick: (ev) => { try { ev.currentTarget.showPicker && ev.currentTarget.showPicker(); } catch (_) {} }, onChange: (ev) => { if (ev.target.value) set({ due: ev.target.value }); } }),
            jsx("span", { className: "xdtxt" + (e.due ? "" : " ph"), children: e.due ? fmtDMY(parseISO(e.due)) : "Select Date" }),
            jsx(SxCal, { className: "xdico", strokeWidth: 1.4 })
          ] })
        : jsx("input", { className: "xin", "aria-label": "Due date", type: "date", value: e.due || "", onChange: (ev) => { if (ev.target.value) set({ due: ev.target.value }); } })),
      field("End Date", jsx("input", { className: "xin", "aria-label": "End date", type: "date", value: e.end || "", onChange: (ev) => set({ end: ev.target.value || "" }) })),
      actions
    ] })
  ] });
}

function SxExpenses({ expenses, paid, amounts, closed, canEdit, onToggle, onClose, onArchive, onSave }) {
  const today = parseISO(todayISO());
  const [form, setForm] = useState(null);
  const [openWk, setOpenWk] = useState(void 0);
  const [openRow, setOpenRow] = useState(null);
  const [delAsk, setDelAsk] = useState(null);
  const [closeAsk, setCloseAsk] = useState(null);
  const editing = !!(form && !form.isNew);
  useEffect(() => {
    const el = document.querySelector(".sx.fin");
    if (!el) return void 0;
    el.classList.toggle("xediting", editing);
    return () => el.classList.remove("xediting");
  }, [editing]);
  const weeks = expenseWeeks(today).map((w) => {
    const items = [];
    expenses.forEach((e) => expenseDates(e, w.start, w.end).forEach((d) => items.push({ e, date: d, key: `${e.id}|${d}` })));
    items.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : String(a.e.name).localeCompare(String(b.e.name)));
    const amtOf = (it) => it.e.fixed === false ? (amounts[it.key] != null ? amounts[it.key] : it.date === it.e.due ? it.e.amount : null) : it.e.amount;
    const total = items.reduce((t, it) => t + (Number(amtOf(it)) || 0), 0);
    const paidN = items.filter((it) => paid[it.key]).length;
    return { ...w, items, amtOf, total, paidN };
  }).filter((w) => w.items.length > 0 || w.end >= today);
  const closedSet = new Set(closed || []);
  const isDone = (w) => w.items.length > 0 && w.paidN === w.items.length;
  const isHist = (w) => isDone(w) && closedSet.has(expIso(w.start));
  const tick = (w, it) => {
    const was = !!paid[it.key];
    if (!was && w.paidN + 1 === w.items.length) { setCloseAsk({ w, it }); return; }
    onToggle(it.key);
    if (was && closedSet.has(expIso(w.start))) onClose(expIso(w.start), false);
  };
  const confirmClose = () => {
    const a = closeAsk;
    setCloseAsk(null);
    if (!a) return;
    onToggle(a.it.key);
    checkHoldThen(() => onClose(expIso(a.w.start), true));
  };
  const formEl = form ? jsx(SxExpenseForm, { key: form.exp.id + (form.occ || ""), expense: form.exp, occ: form.occ, thisAmount: form.thisAmount, isNew: form.isNew, onCancel: () => setForm(null), onConfirm: (updated, tv) => { onSave(updated, form.isNew, !form.isNew && form.occ ? `${form.exp.id}|${form.occ}` : "", tv); setForm(null); } }) : null;
  if (form && form.isNew) return formEl;
  const addNew = () => { setOpenRow(null); setForm({ exp: { id: `x${Date.now().toString(36)}`, name: "", details: "", amount: null, freq: "", due: "" }, occ: null, thisAmount: null, isNew: true }); };
  const editOne = (it) => { setOpenRow(null); setForm({ exp: it.e, occ: it.date, thisAmount: amounts[it.key] != null ? amounts[it.key] : null, isNew: false }); };
  const rowFor = (w, it) => {
    const done = !!paid[it.key];
    const d = parseISO(it.date);
    const passed = !done && d < today;
    const amt = w.amtOf(it);
    const missing = amt == null || amt === "";
    const rowOpen = openRow === it.key;
    const freqLabel = (SX_FREQS.find((f) => f[0] === (it.e.freq || "monthly")) || ["", "Monthly"])[1];
    return jsxs("div", { className: "xrw", children: [
      jsxs("div", { className: "xrow" + (done ? " done" : ""), children: [
        jsx("button", { type: "button", className: "xchk" + (done ? " on" : "") + (isHist(w) ? " lock" : ""), disabled: isHist(w), role: "checkbox", "aria-checked": done, "aria-label": `${done ? "Unmark" : "Mark"} ${it.e.name} paid`, onClick: () => tick(w, it), children: done ? jsx(SxCheck, {}) : null }),
        jsxs("button", { type: "button", className: "xmain", "aria-expanded": rowOpen, "aria-label": `Show options for ${it.e.name}`, onClick: () => setOpenRow(rowOpen ? null : it.key), children: [
          jsxs("span", { className: "xname", children: [jsx("span", { className: "xt", children: it.e.name }), jsx("small", { className: passed ? "late" : "", children: fmtDMY(d) })] }),
          jsx("span", { className: "xamt" + (missing && it.e.fixed === false ? " miss" : ""), children: missing ? it.e.fixed === false ? "Add Amount" : NOT_RECORDED : fmtMoney(amt) })
        ] })
      ] }),
      jsx("div", { className: "xslide" + (rowOpen ? " open" : ""), children: jsx("div", { children: jsxs("div", { className: "xsub", children: [
        jsxs("div", { className: "xsubtxt", children: [it.e.details ? jsx("span", { children: it.e.details }) : null, jsx("small", { children: freqLabel })] }),
        canEdit ? jsxs("span", { className: "xicons", children: [
          jsx("button", { type: "button", className: "xtile sm bad", "aria-label": `Archive ${it.e.name}`, onClick: () => setDelAsk({ id: it.e.id, date: it.date }), children: jsx(SxArchive, { strokeWidth: 1.2, absoluteStrokeWidth: true }) }),
          jsx("button", { type: "button", className: "xtile sm", "aria-label": `Edit ${it.e.name}`, onClick: () => editOne(it), children: jsx(SxPencil, { strokeWidth: 1.2, absoluteStrokeWidth: true }) })
        ] }) : null
      ] }) }) })
    ] }, it.key);
  };
  const activeWeeks = weeks.filter((w) => !isHist(w));
  const lastDone = weeks.filter(isHist).slice(-2);
  const shownWeeks = [...activeWeeks.slice(0, 4), ...lastDone];
  const isThis = (w) => today >= w.start && today <= w.end;
  const defWk = shownWeeks.find((w) => !isHist(w) && isThis(w)) || shownWeeks[0] || null;
  const effOpen = openWk === void 0 ? (defWk ? defWk.start.getTime() : null) : openWk;
  const weekRemaining = (w) => w.items.filter((it) => !paid[it.key]).reduce((t, it) => t + (Number(w.amtOf(it)) || 0), 0);
  const showRem = (w) => !isHist(w) && (isThis(w) || w.end < today) && w.items.some((it) => !paid[it.key]);
  const ico = (I) => jsx(I, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true });
  const subHead = (I, t) => jsxs("h3", { className: "xh3", children: [ico(I), t] });
  const weekRow = (w) => {
    const k = w.start.getTime();
    const open = effOpen === k;
    const hist = isHist(w);
    return jsxs("div", { className: "xwr2" + (open ? " open" : "") + (hist ? " xclosed" : ""), children: [
      jsxs("button", { type: "button", className: "xwh", "aria-expanded": open, "aria-label": `Week ${fmtDMY(w.start)} to ${fmtDMY(w.end)}`, onClick: () => { setOpenWk(open ? null : k); setOpenRow(null); }, children: [
        jsxs("span", { className: "xwn", children: [jsx("span", { className: "xt" + (!hist && isThis(w) ? " xcur" : ""), children: `${fmtDMY(w.start)} to ${fmtDMY(w.end)}` }), jsx("small", { children: `Total ${fmtMoney(w.total)}` })] }),
        jsx("span", { className: "xwm" + (showRem(w) ? " acc" : ""), children: showRem(w) ? `Remaining ${fmtMoney(weekRemaining(w))}` : `${w.paidN} of ${w.items.length}` }),
        jsx(SxChev, { className: "xchev", strokeWidth: 1.4 })
      ] }),
      jsx("div", { className: "xslide" + (open ? " open" : ""), children: jsx("div", { children: w.items.length ? jsx("div", { className: "xwb", children: w.items.map((it) => rowFor(w, it)) }) : jsx("div", { className: "xempty", children: "Nothing due this week" }) }) })
    ] }, k);
  };
  const headCard = jsx("section", { className: "surface xovh", "aria-label": "Weekly Expenses", children: jsxs("div", { className: "card-heading xbhd", children: [
    jsxs("div", { className: "heading-label", children: [jsx(SxWallet, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Weekly Expenses" }) })] }),
    canEdit ? jsx("button", { type: "button", className: "xplus", "aria-label": "New expense", onClick: addNew, children: jsx(SxPlus, { strokeWidth: 1.4 }) }) : null
  ] }) });
  const weeksCard = jsxs("section", { className: "updates surface xtl xpay", "aria-label": "Active Weeks", children: [
    subHead(SxCal, "Active Weeks"),
    shownWeeks.length ? jsxs("div", { className: "xelist", children: [
      ...shownWeeks.filter((w) => !isHist(w)).map(weekRow),
      lastDone.length ? jsxs("h3", { className: "xh3 xclh", key: "clh", children: [ico(SxCalCheck), "Closed Weeks"] }) : null,
      ...lastDone.map(weekRow)
    ] }) : jsx("div", { className: "xempty", children: "No expenses yet" })
  ] });
  const dlg = (title, text, kids, icon) => jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface", role: "dialog", "aria-label": title, children: [icon ? jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: title })] }) : jsx("h2", { children: title }), jsx("p", { children: text }), jsx("div", { className: "xtiles", children: kids })] }) });
  return jsxs("div", { className: "dates xf xovw xovt xexpc", children: [
    ...(form && !form.isNew ? [formEl] : [headCard, weeksCard]),
    closeAsk ? dlg("Week Completed", ["This is the last open expense in the week.", jsx("br", { key: "b" }), "Confirm to complete it and close off this week."], [jsx("button", { type: "button", key: "no", className: "xbtn cancel", onClick: () => setCloseAsk(null), children: "Cancel" }), jsx("button", { type: "button", key: "ok", className: "xbtn main-action", onClick: confirmClose, children: "Confirm Close" })], jsx(SxCalCheck, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) : null,
    delAsk ? dlg("Archive Expense", "This expense stops after this one. This one and all past records stay.", [jsx("button", { type: "button", key: "no", className: "xtile", "aria-label": "Cancel", onClick: () => setDelAsk(null), children: jsx(SxX, { strokeWidth: 1.2 }) }), jsx("button", { type: "button", key: "ok", className: "xtile go", "aria-label": "Archive", onClick: () => { onArchive(delAsk.id, delAsk.date); setDelAsk(null); setOpenRow(null); }, children: jsx(SxArchive, { strokeWidth: 1.2 }) })]) : null
  ] });
}

// Removes a receipt for good: the SharePoint file, the saved record and the history row. T1 only.
async function receiptDelete(r) {
  if (PREVIEW_BYPASS_AUTH) return;
  await profileApi(`/api/receipt-records/${encodeURIComponent(r.id)}`, { method: "DELETE" });
}

// Receipts in the Little Black Dress (Finance dashboard right column): waiting reimbursements, history by month, add form and every popup. Same data and rules as FinanceReceipts.
function SxReceipts({ requests, setRequests, canAct }) {
  const [openMon, setOpenMon] = useState(null);
  const [sel, setSel] = useState("");
  const [ask, setAsk] = useState(null);
  const [busyId, setBusyId] = useState("");
  const [errs, setErrs] = useState({});
  const [decl, setDecl] = useState("");
  const [dnote, setDnote] = useState("");
  const [fin, setFin] = useState("");
  const all = (requests || []).filter((r) => r.kind === "receipt" && r.receiptType === "reimbursement");
  const waiting = all.filter((r) => r.status === "submitted" || r.status === "checking");
  const done = all.filter((r) => r.status === "paid" || r.status === "declined");
  const patch = (id, fn) => setRequests((list) => list.map((x) => x.id === id ? fn(x) : x));
  const setErr = (id, m) => setErrs((e) => ({ ...e, [id]: m }));
  const run = async (r, fn) => {
    setBusyId(r.id);
    setErr(r.id, "");
    try { await fn(); } catch (e) { setErr(r.id, e.message || "That did not go through. Try again."); }
    setBusyId("");
  };
  const view = (r, i) => { setErr(r.id, ""); openReceipt(r, i).catch((e) => setErr(r.id, e.message || "That could not be opened.")); };
  const complete = (r) => { setFin(r.id); setTimeout(() => { patch(r.id, (x) => ({ ...x, status: "paid", doneDate: todayISO() })); setFin(""); setSel(""); }, 1000); };
  const doPaid = (r) => run(r, async () => { await receiptSendXeroAll(r.itemId); const res = await receiptStatusSave(r, "paid"); if (res && res.status === "checking") patch(r.id, (x) => ({ ...x, status: "checking", xero: res.xero || "waiting" })); else complete(r); });
  // A processed reimbursement stays here as Sending to Xero until Xero shows the bill, then it is completed and drops into history.
  const waitingRef = useRef([]);
  waitingRef.current = waiting;
  useEffect(() => {
    if (!canAct) return void 0;
    const t = setInterval(() => {
      waitingRef.current.filter((x) => x.status === "checking" && x.server && x.xero === "waiting").forEach((x) => {
        receiptStatusSave(x, "paid").then((res) => {
          if (res && res.status === "checking") { if (res.xero && res.xero !== x.xero) patch(x.id, (y) => ({ ...y, xero: res.xero })); }
          else complete(x);
        }).catch(() => {});
      });
    }, 8000);
    return () => clearInterval(t);
  }, [canAct]);
  const doHand = (r) => run(r, async () => { await receiptStatusSave(r, "paid", { manual: true }); patch(r.id, (x) => ({ ...x, status: "paid", doneDate: todayISO(), xero: "manual" })); });
  const doDecline = (r) => run(r, async () => { const note = dnote.trim(); await receiptStatusSave(r, "declined", note ? { note } : void 0); patch(r.id, (x) => ({ ...x, status: "declined", doneDate: todayISO(), declineNote: note })); setDecl(""); setDnote(""); });
  const doDelete = (r) => run(r, async () => { await receiptDelete(r); setRequests((list) => list.filter((x) => x.id !== r.id)); });
  const doAgain = (r) => run(r, async () => { patch(r.id, (x) => ({ ...x, xero: "waiting" })); await receiptSendXeroAll(r.itemId); });
  const confirm = (title, lines, go, icon) => setAsk({ title, lines, icon, go: () => { setAsk(null); go(); } });
  const tile = (cls, label, Ico, onClick, disabled) => jsx("button", { type: "button", className: "xtile sm" + (cls ? " " + cls : ""), "aria-label": label, disabled, onClick, children: jsx(Ico, { strokeWidth: 1.2, absoluteStrokeWidth: true }) }, label);
  const ico = (I) => jsx(I, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true });
  const isInc = (r) => String(r.id || "").startsWith("inc-");
  const waitRow = (r) => {
    const name = preferredFull(r.by);
    const checking = r.status === "checking";
    const busy = busyId === r.id;
    const open = sel === r.id;
    const sending = checking && r.xero !== "missing" || fin === r.id;
    const declining = decl === r.id && !sending;
    const mid = fin === r.id ? jsx("div", { className: "xrmsg", children: "Reimbursement Complete" })
      : checking && r.xero === "missing" && canAct ? jsxs("div", { className: "xrstep", children: [
        jsxs("div", { children: [jsx("div", { className: "xrstl bad", children: "Xero Not Seen" }), jsx("small", { className: "xrbad", children: "The bill has not appeared in Xero. It stays here and is not processed. Send it again, or tick if you entered it by hand." })] }),
        jsxs("span", { className: "xicons", children: [
          tile("", `Send receipt for ${name} to Xero again`, SxRefresh, () => !busy && doAgain(r), busy),
          tile("go", `Entered in Xero by hand for ${name}`, SxCheck, () => !busy && confirm("Entered By Hand", [`Confirm you have entered the bill for ${name} in Xero yourself.`, `${name} will see it marked as processed.`], () => doHand(r), SxCheck), busy)
        ] })
      ] })
      : sending ? jsx("div", { className: "xrmsg", children: "Sending to Xero" })
      : declining ? jsxs("label", { className: "xfield xrnt", children: ["Decline Note", jsx("textarea", { className: "xin xtxt", autoFocus: true, value: dnote, onChange: (e) => setDnote(e.target.value) })] })
      : String(r.text || "").trim() ? jsxs("label", { className: "xfield xrnt", children: ["Note", jsx("textarea", { className: "xin xtxt", readOnly: true, value: r.text })] })
      : null;
    return jsxs("div", { className: "xrw" + (open ? " xrexp" : ""), children: [
      jsxs("button", { type: "button", className: "xrsel", "aria-expanded": open, "aria-label": `Reimbursement from ${name}`, onClick: () => { setDecl(""); setDnote(""); setSel(open ? "" : r.id); }, children: [
        jsx("span", { className: "xt", children: name }),
        jsxs("span", { className: "xrr", children: [jsx("span", { className: "xrd", children: fmtDMY(parseISO(r.date)) }), jsx(SxChev, { className: "xchev", strokeWidth: 1.4 })] })
      ] }),
      open ? jsx("div", { className: "xrmid", children: [mid, errs[r.id] ? jsx("div", { className: "xerr", key: "e", children: errs[r.id] }) : null] }) : null,
      open ? jsxs("div", { className: "xrbtns", children: [
        ...rcItems(r).map((it, i, arr) => tile("view", arr.length > 1 ? `View file ${i + 1} of ${arr.length}` : `View receipt from ${name}`, SxEye, () => view(r, i), sending)),
        canAct ? tile("decline", `Decline reimbursement for ${name}`, SxX, () => { if (busy) return; setDnote(""); setDecl(decl === r.id ? "" : r.id); }, busy || sending) : null,
        canAct ? tile("delete", `Delete receipt from ${name}`, SxTrash, () => !busy && doDelete(r), busy || sending) : null,
        canAct ? (declining ? jsx("button", { type: "button", className: "xbtn main-action", disabled: busy, onClick: () => !busy && doDecline(r), children: "Decline" }) : jsx("button", { type: "button", className: "xbtn main-action", disabled: busy || sending, onClick: () => confirm("Reimbursement Processed", [`Confirm you have processed the reimbursement for ${name}.`, `The receipt will be sent to Xero as a bill and ${name} will see it marked as processed.`], () => doPaid(r), SxCheck), children: "Processed" })) : null
      ] }) : null
    ] }, r.id);
  };
  const selRec = waiting.find((r) => r.id === sel);
  const shown = selRec ? [selRec] : waiting;
  const groups = [];
  [...done].sort((a, b) => String(b.date).localeCompare(String(a.date))).forEach((r) => {
    const d = parseISO(r.date);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    let g = groups.find((x) => x.key === key);
    if (!g) { g = { key, label: `${MON_FULL[d.getMonth()]} ${d.getFullYear()}`, rows: [] }; groups.push(g); }
    g.rows.push(r);
  });
  const effMon = openMon === null && groups.length ? groups[0].key : openMon;
  const histRow = (r) => {
    const d = parseISO(r.date);
    const t = String(r.fileName || "").split("|")[0].replace(/\.[A-Za-z0-9]{2,5}$/, "").replace(/(\d{2})(\d{2})$/, "$1:$2").match(/\d{1,2}:\d{2}/);
    return jsxs("div", { className: "xrw", children: [
      jsxs("div", { className: "xrow", children: [
        jsxs("div", { className: "date-tile", children: [jsx("strong", { children: d.getDate() }), jsx("small", { children: MON_FULL[d.getMonth()].slice(0, 3) })] }),
        jsxs("span", { className: "xname", children: [jsx("span", { className: "xt", children: isInc(r) ? "Incentive reimbursement" : "Reimbursement" }), jsx("small", { className: r.status === "declined" ? "late" : "", children: `${preferredFull(r.by)}${t ? ` at ${t[0]}` : ""}${r.status === "declined" ? ", Declined" : ""}` })] }),
        jsxs("span", { className: "xicons", children: [...rcItems(r).map((it, i, arr) => tile("view", arr.length > 1 ? `View file ${i + 1} of ${arr.length}` : `View receipt from ${preferredFull(r.by)}`, SxEye, () => view(r, i)))] })
      ] }),
      r.xero === "missing" ? jsx("div", { className: "xerr", children: "Not seen in Xero. Press send to try again." }) : null,
      errs[r.id] ? jsx("div", { className: "xerr", children: errs[r.id] }) : null
    ] }, r.id);
  };
  const monRow = (g) => {
    const open = effMon === g.key;
    return jsxs("div", { className: "xwr2" + (open ? " open" : ""), children: [
      jsxs("button", { type: "button", className: "xwh", "aria-expanded": open, "aria-label": g.label, onClick: () => setOpenMon(open ? "" : g.key), children: [
        jsx("span", { className: "xwn", children: jsx("span", { className: "xt", children: g.label }) }),
        jsx("span", { className: "xwm", children: `${g.rows.length} ${g.rows.length === 1 ? "Receipt" : "Receipts"}` }),
        jsx(SxChev, { className: "xchev", strokeWidth: 1.4 })
      ] }),
      jsx("div", { className: "xslide" + (open ? " open" : ""), children: jsx("div", { children: jsx("div", { className: "xwb", children: g.rows.map(histRow) }) }) })
    ] }, g.key);
  };
  const headCard = jsx("section", { className: "rc-head surface", "aria-label": "Reimbursement Receipts", children: jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(SxReceipt, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Reimbursement Receipts" }) })] }) }) });
  const inCard = jsxs("section", { className: "updates surface xrin", "aria-label": "Pending Requests", children: [
    jsxs("h3", { className: "xh3", children: [ico(SxReceipt), "Pending Requests"] }),
    waiting.length ? jsx("div", { className: "xrlist", children: shown.map(waitRow) }) : jsx("div", { className: "xempty", children: "No pending requests" })
  ] });
  const histCard = jsxs("section", { className: "updates surface xtl xpay xrch", "aria-label": "Receipt History", children: [
    jsxs("h3", { className: "xh3", children: [ico(SxCalCheck), "History"] }),
    groups.length ? jsx("div", { className: "xelist", children: groups.map(monRow) }) : jsx("div", { className: "xempty", children: "Nothing has been reimbursed yet" })
  ] });
  const dlg = ask ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface", role: "dialog", "aria-label": ask.title, children: [
    jsxs("div", { className: "heading-label", children: [jsx(ask.icon, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("h2", { children: ask.title })] }),
    jsx("p", { children: ask.lines.map((t, i) => jsx(Fragment, { children: [i ? jsx("br", {}) : null, t] }, i)) }),
    jsxs("div", { className: "xtiles", children: [
      jsx("button", { type: "button", className: "xtile", "aria-label": "Cancel", onClick: () => setAsk(null), children: jsx(SxX, { strokeWidth: 1.2 }) }),
      jsx("button", { type: "button", className: "xtile go", "aria-label": "Confirm", onClick: ask.go, children: jsx(SxCheck, { strokeWidth: 1.2 }) })
    ] })
  ] }) }) : null;
  return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: [headCard, inCard, histCard, dlg] });
}

// The Finance dashboard.
// ---- Finance data. Finance reads and writes its own data from the database. The core fetches nothing for it. ----
var EXPENSE_WEEKLY_TRANSFER = 5e3;

var EXPENSES_SEED = [
  { id: "x01", name: "Momentum Electricity", amount: 115.94, dueDay: 2 },
  { id: "x02", name: "Microsoft Licences", amount: null, dueDay: 3 },
  { id: "x03", name: "Microsoft Licences", amount: null, dueDay: 3 },
  { id: "x04", name: "Teleca 1300", amount: 44, dueDay: 4 },
  { id: "x05", name: "Equity Trustees - Iveco Truck", amount: 1593.87, dueDay: 6 },
  { id: "x06", name: "FleetCard", amount: 2e3, dueDay: 7 },
  { id: "x07", name: "Attvest - Insurance Premiums", amount: 3151.95, dueDay: 8 },
  { id: "x08", name: "Optus - Director's Phone", amount: 70, dueDay: 8 },
  { id: "x09", name: "Tradify", amount: 41, dueDay: 8 },
  { id: "x10", name: "AroFlo", amount: 254.1, dueDay: 11 },
  { id: "x11", name: "VentraIP - Domain Hosting", amount: 27, dueDay: 11 },
  { id: "x12", name: "Superloop NBN", amount: 85, dueDay: 13 },
  { id: "x13", name: "PMFA - Office Printers", amount: 255.74, dueDay: 16 },
  { id: "x14", name: "JJs Waste Removal", amount: 150.5, dueDay: 16 },
  { id: "x15", name: "617516 Equity Trustees 344253 - Excavator", amount: 1409.46, dueDay: 18 },
  { id: "x16", name: "Lease Pay 001-1421042-005 - Hilux 1ZR4BY", amount: 702.18, dueDay: 20 },
  { id: "x17", name: "Xero Subscription", amount: 174, dueDay: 23 },
  { id: "x18", name: "Adobe", amount: 24, dueDay: 24 },
  { id: "x19", name: "EstimateOne", amount: 77, dueDay: 24 },
  { id: "x20", name: "Adamsons Accounting Fees", amount: 679, dueDay: 26 },
  { id: "x21", name: "Tax Bill", amount: 3e3, dueDay: 26 },
  { id: "x22", name: "Capital Finance - 2023 Yanmar SV 100 Excavator", amount: 1950.14, dueDay: 26 },
  { id: "x23", name: "Geelong Commercial - Rent", amount: 2291.67, dueDay: 26 },
  { id: "x24", name: "Toyota Finance - Hilux 1XK2VN", amount: 730.55, dueDay: 28 }
];

// Older lines only knew a day of the month. They become monthly lines with a real date.
function expenseMigrate(e) {
  let x = e;
  if (!(x && x.due && x.freq)) {
    const day = Math.min(Math.max(Number(x && x.dueDay) || 1, 1), 31);
    x = { ...x, freq: "monthly", due: `2026-10-${String(day).padStart(2, "0")}` };
  }
  // A line with no amount has nothing to be fixed at, so it is a variable line and takes its amount from the Xero bill.
  if (x.fixed !== false && (x.amount === null || x.amount === void 0 || x.amount === "")) x = { ...x, fixed: false };
  if (x.details === void 0) {
    const parts = String(x.name || "").split(" - ");
    x = parts.length > 1 ? { ...x, name: parts[0].trim(), details: parts.slice(1).join(" - ").trim() } : { ...x, details: "" };
  }
  return x;
}

// Who a Finance task can be given to: the people whose status is Active in the team table, names only, read from the database here.
function useFinancePeople() {
  const [people, setPeople] = useState([]);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
    let live = true;
    profileApi("/api/team/names").then((j) => { if (live && j && Array.isArray(j.names)) setPeople(j.names); }).catch((e) => console.error("Team names load failed", e));
    return () => { live = false; };
  }, []);
  return people;
}

// Expenses (the DFP weekly budget): loaded, saved and kept in step with other devices here, not in the core.
function useFinanceExpenses(active) {
  const [expenses, setExpenses] = useState(() => EXPENSES_SEED.map(expenseMigrate));
  const [amounts, setAmounts] = useState({});
  const [paid, setPaid] = useState({});
  const [settings, setSettings] = useState({ transfer: EXPENSE_WEEKLY_TRANSFER });
  const [loaded, setLoaded] = useState(false);
  const key = useRef("");
  const editAt = useRef(0);
  const canEdit = EDIT_ACCESS.includes(SIGNED_IN_AS);
  const canSave = canEdit && !VIEW_AS;
  // When every line is ticked paid the ticks clear after a moment, ready for the next round.
  useEffect(() => {
    if (!expenses.length || !expenses.every((x) => paid[x.id])) return void 0;
    const t = setTimeout(() => setPaid({}), 1200);
    return () => clearTimeout(t);
  }, [paid, expenses]);
  const apply = (st) => {
    setExpenses(st.expenses.map(expenseMigrate));
    if (st.settings && typeof st.settings === "object") setSettings((s) => ({ ...s, ...st.settings }));
    if (st.paid && typeof st.paid === "object") setPaid(st.paid);
    if (st.amounts && typeof st.amounts === "object") setAmounts(st.amounts);
  };
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !(ACCESS.tiles || []).includes("expenses")) return void 0;
    let live = true;
    profileApi("/api/budget").then((r) => {
      if (!live) return;
      const st = r && r.state;
      if (st && Array.isArray(st.expenses) && st.expenses.length) {
        key.current = JSON.stringify([st.expenses, st.paid, st.amounts, st.settings]);
        apply(st);
      }
      setLoaded(true);
    }).catch(() => {});
    return () => { live = false; };
  }, []);
  useEffect(() => {
    if (!loaded || !canSave) return void 0;
    editAt.current = Date.now();
    const t = setTimeout(() => {
      const k = JSON.stringify([expenses, paid, amounts, settings]);
      if (k === key.current) return;
      profileApi("/api/budget", { method: "PUT", body: JSON.stringify({ expenses, paid, amounts, settings, month: todayISO().slice(0, 7) }) }).then(() => { key.current = k; editAt.current = Date.now(); }).catch((e) => console.error("Budget save failed", e));
    }, 600);
    return () => clearTimeout(t);
  }, [loaded, expenses, paid, amounts, settings]);
  // Ticks and edits made on another device show here within a few seconds while the Expenses pane is open.
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !loaded || !active) return void 0;
    let live = true;
    const pull = () => {
      if (!rsvFront() || Date.now() - editAt.current < 4000) return;
      profileApi("/api/budget").then((r) => {
        const st = r && r.state;
        if (!live || !st || !Array.isArray(st.expenses) || !st.expenses.length || Date.now() - editAt.current < 4000) return;
        const k = JSON.stringify([st.expenses, st.paid, st.amounts, st.settings]);
        if (k === key.current) return;
        key.current = k;
        apply(st);
      }).catch(() => {});
    };
    const timer = setInterval(pull, 4000);
    pull();
    window.addEventListener("focus", pull);
    return () => { live = false; clearInterval(timer); window.removeEventListener("focus", pull); };
  }, [loaded, active]);
  // Any expense line still showing Add Amount is filled from the Awaiting Payment bills in Xero once its week is payable. The line name matches the Xero contact name, and a bill due within a few days of the line's date counts as that week.
  const [sweepAt, setSweepAt] = useState(0);
  const now = useRef(expenses);
  now.current = expenses;
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !active || !loaded || !canSave) return void 0;
    if (Date.now() - sweepAt < 15e3) return void 0;
    setSweepAt(Date.now());
    profileApi("/api/budget/bills").then((r) => {
      if (!r || !r.ok || !Array.isArray(r.bills) || !r.bills.length) return;
      const today = parseISO(todayISO());
      const norm = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
      const days = (iso) => Math.round(parseISO(iso).getTime() / 864e5);
      const fills = {};
      for (const w of expenseWeeks(today)) {
        if (addDays(w.start, -1) > today || w.end < today) continue;
        const from = expIso(w.start), to = expIso(w.end);
        const groups = {};
        for (const e of now.current) {
          if (e.fixed !== false) continue;
          const names = [norm(e.name), norm(e.details ? `${e.name} - ${e.details}` : e.name)];
          const same = (n, c) => !!n && !!c && (n === c || (" " + c + " ").includes(" " + n + " ") || (" " + n + " ").includes(" " + c + " ") || (n.split(" ")[0].length >= 3 && n.split(" ")[0] === c.split(" ")[0]));
          const hitBill = r.bills.find((b) => names.some((n) => same(n, norm(b.contact))));
          if (!hitBill) continue;
          const k = norm(hitBill.contact);
          for (const d of expenseDates(e, addDays(w.start, -4), addDays(w.end, 4))) {
            const kk = `${e.id}|${d}`;
            if (amounts[kk] != null) continue;
            if (d < from || d > to) { if (e.freq === "weekly") continue; }
            (groups[k] = groups[k] || []).push({ k: kk, d });
          }
        }
        for (const k in groups) {
          const bills = r.bills.filter((b) => norm(b.contact) === k && (b.due >= from && b.due <= to || groups[k].some((s) => Math.abs(days(b.due) - days(s.d)) <= 4))).sort((a, b) => a.number < b.number ? -1 : 1);
          const slots = groups[k].filter((s, i, arr) => arr.findIndex((o) => o.k === s.k) === i);
          if (!bills.length || !slots.length) continue;
          if (slots.length === 1) fills[slots[0].k] = Math.round(bills.reduce((t, b) => t + b.amount, 0) * 100) / 100;
          else slots.forEach((s, i) => { if (bills[i]) fills[s.k] = bills[i].amount; });
        }
      }
      if (Object.keys(fills).length) setAmounts((m) => { const n = { ...m }; for (const k in fills) if (n[k] == null) n[k] = fills[k]; return n; });
    }).catch(() => {});
    return void 0;
  }, [loaded, active]);
  return {
    expenses, paid, amounts, closed: settings.closed || [], canEdit,
    onToggle: (id) => { setPaid((prev) => ({ ...prev, [id]: !prev[id] })); },
    onClose: (iso, on) => setSettings((st) => { const c = new Set(st.closed || []); if (on) c.add(iso); else c.delete(iso); return { ...st, closed: [...c] }; }),
    onArchive: (id, iso) => setExpenses((list) => list.map((x) => x.id === id && iso ? { ...x, end: iso } : x)),
    onSave: (updated, isNew, occKey, tv) => { if (isNew) setExpenses((list) => [...list, updated]); else setExpenses((list) => list.map((x) => x.id === updated.id ? updated : x)); if (occKey && tv !== void 0) setAmounts((m) => { const n = { ...m }; if (tv == null) delete n[occKey]; else n[occKey] = tv; return n; }); }
  };
}

// Reimbursement receipts: read from the database here, not handed over by the core.
function useFinanceReceipts() {
  const [requests, setRequests] = useState([]);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH || !ACCESS.developer) return void 0;
    let alive = true;
    const load = () => profileApi("/api/receipt-records").then((d) => {
      if (!alive) return;
      const mine = d.receipts || [];
      const ids = new Set(mine.map((x) => x.id));
      setRequests((list) => [...mine, ...list.filter((x) => !x.server && !ids.has(x.id))]);
    }, (e) => console.error("Receipt history load failed", e));
    load();
    const bump = () => { if (rsvFront()) load(); };
    const timer = setInterval(bump, 60000);
    document.addEventListener("visibilitychange", bump);
    window.addEventListener("focus", bump);
    return () => { alive = false; clearInterval(timer); document.removeEventListener("visibilitychange", bump); window.removeEventListener("focus", bump); };
  }, []);
  return ACCESS.developer ? { requests, setRequests, canAct: !!ACCESS.business } : void 0;
}


function FinanceDashboard({ nav, bell, onAvatar }) {
  const [expOn, setExpOn] = useState(false);
  const expensesApi = useFinanceExpenses(expOn);
  const receiptsApi = useFinanceReceipts();
  const counts = { financereceipts: receiptsApi ? receiptsApi.requests.filter((r) => r.kind === "receipt" && r.receiptType === "reimbursement" && (r.status === "submitted" || r.status === "checking")).length : 0 };
  const people = useFinancePeople();
  // The Expense Transfer task shows the total of the expenses for the week that starts the day after it is due (Tuesday to Monday), after its name.
  const labelTasks = (list) => list.map((t) => {
    if (!/expense transfer\s*$/i.test(String(t.title || "")) || !t.due) return t;
    const from = addDays(parseISO(t.due), 1), to = addDays(from, 6);
    let tot = 0;
    expensesApi.expenses.forEach((e) => expenseDates(e, from, to).forEach((d) => { const key = `${e.id}|${d}`; tot += Number(e.fixed === false ? (expensesApi.amounts[key] != null ? expensesApi.amounts[key] : d === e.due ? e.amount : null) : e.amount) || 0; }));
    return { ...t, label: `Expense Transfer $${tot.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` };
  });
  const [fin, setFin] = useState(null);
  useEffect(() => {
    let live = true;
    const load = () => profileApi("/api/support/finstats").then((j) => { if (live) setFin(j && j.ok ? j : { ok: false }); }).catch(() => { if (live) setFin({ ok: false }); });
    load();
    const t = setInterval(load, 1800000);
    return () => { live = false; clearInterval(t); };
  }, []);
  const [payOn, setPayOn] = useState(false);
  const [rcpOn, setRcpOn] = useState(false);
  const [pay, setPay] = useState(null);
  useEffect(() => {
    let live = true;
    profileApi("/api/support/payroll").then((j) => { if (live) setPay(j && j.ok ? j : { ok: false }); }).catch(() => { if (live) setPay({ ok: false }); });
    return () => { live = false; };
  }, [payOn]);
  const payHoldFn = useCheckHold();
  const tickPay = (r) => {
    if (!pay || !pay.run) return;
    const done = !r.done;
    if (done) payHoldFn.hold(r.id);
    setPay((p) => ({ ...p, rows: p.rows.map((x) => x.id === r.id ? { ...x, done } : x) }));
    profileApi("/api/support/payroll", { method: "POST", body: JSON.stringify({ run: pay.run.id, id: r.id, done }) }).catch(() => setPay((p) => ({ ...p, rows: p.rows.map((x) => x.id === r.id ? { ...x, done: !done } : x) })));
  };
  const tl = useLbdTaskLists("finance", people, labelTasks);
  // Payroll amounts are hidden (asterisks) until Show is pressed, and stay shown until the screen is left.
  const [payShow, setPayShow] = useState(false);
  const [more, setMore] = useState(false);
  const [modal, setModal] = useState(null);
  const pick = (id) => { setMore(false); if (id !== "payfin") nav.onPick(id); };
  const sample = (label) => setModal({ title: label, body: jsx("p", { className: "note", children: "Module preview. Connect your intranet data to populate this view." }) });
  const unread = bell && bell.unreadCount || 0;
  const navButton = (it) => jsxs("button", { type: "button", onClick: () => pick(it.id), "aria-label": it.label, title: it.label, "aria-current": it.id === "payfin" ? "page" : void 0, className: it.id === "payfin" ? "selected" : "", children: [sxIcon(NAV_ICON[it.id] || "grid")] }, it.id);
  const moreRow = (it) => jsxs("button", { type: "button", className: "morerow", disabled: !!it.noClick, onClick: () => pick(it.id), children: [it.icon(false), jsx("span", { children: it.label })] }, it.id);
  const onSearch = (e) => {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get("query") || "").trim().toLowerCase();
    if (!q) return;
    const hits = [];
    [...nav.main, ...nav.more].filter((it) => !it.noClick && it.label.toLowerCase().includes(q)).forEach((it) => hits.push([it.label, () => { setModal(null); pick(it.id); }]));
    setModal({ title: "Search results", body: hits.length ? hits.map(([label, go]) => jsxs("button", { type: "button", className: "menu-row", onClick: go, children: [jsx("span", { children: label }), sxIcon("arrow")] }, label)) : jsx("p", { className: "note", children: "No matching items." }) });
  };

  const header = jsxs("header", { className: "topbar surface", children: [
    jsx("button", { type: "button", className: "launcher", "aria-label": "Finance home", children: jsx("img", { src: DFP_LOGO_SRC, alt: "" }) }),
    jsx("p", { className: "brand", children: "Reservoir" }),
    jsxs("form", { className: "search-form", role: "search", onSubmit: onSearch, children: [sxIcon("search"), jsx("label", { className: "sx-sr", htmlFor: "sx-search", children: "Search Reservoir" }), jsx("input", { id: "sx-search", type: "search", name: "query", placeholder: "Search People, Resources, Forms…", required: true })] }),
    jsxs("div", { className: "topact", children: [
      jsxs("button", { type: "button", className: "notification", onClick: () => bell && bell.onBell && bell.onBell(), "aria-label": unread > 0 ? `Notifications, ${unread} waiting` : "Notifications", children: [sxIcon("bell"), unread > 0 ? jsx("span", { className: "badge", children: unread > 9 ? "9+" : unread }) : null] }),
      jsx("button", { type: "button", className: "profile", onClick: () => onAvatar && onAvatar(), "aria-label": "Profile", children: jsx(StaffAvatar, { name: SEED_USER_NAME || "Tayler", size: 38 }) }),
      jsxs("button", { type: "button", className: "notification hdrmore", onClick: () => setMore(!more), "aria-expanded": more, "aria-label": "More", title: "More", children: sxIcon("more") })
    ] }),
    more ? jsxs("div", { children: [jsx("div", { style: { position: "fixed", inset: 0, zIndex: 20 }, onClick: () => setMore(false) }), jsx("div", { className: "morepanel surface", role: "menu", children: nav.more.map(moreRow) })] }) : null
  ] });
  const navBar = (home) => jsxs("div", { className: home ? "navwrap" : "navwrap narrow", children: [
    jsxs("nav", { className: "topnav surface", "aria-label": "Main menu", children: [
      ...nav.main.map(navButton)
    ] }),
    jsx("div", { className: "navalert", "aria-hidden": "true", children: nav.main.map((it) => jsx("div", { children: DEPT_ALERT[it.id] > 0 ? jsx("span", { style: { backgroundColor: navAccentColour(it.id) } }) : null }, it.id)) })
  ] });
  const modalEl = modal ? jsx("div", { className: "modalback", onClick: () => setModal(null), children: jsxs("div", { className: "modal", role: "dialog", "aria-label": modal.title, onClick: (e) => e.stopPropagation(), children: [jsx("button", { type: "button", className: "modalclose", "aria-label": "Close", onClick: () => setModal(null), children: "×" }), jsx("h2", { children: modal.title }), modal.body] }) }) : null;
  const heading = (label, icon2) => jsxs("div", { className: "heading-label", children: [icon2, jsx("h2", { children: label })] });

  const blankTile = (i) => jsx("button", { type: "button", className: "tile blank", disabled: true, "aria-hidden": "true", tabIndex: -1 }, `b${i}`);
  const rowBtn = (label, inner, cls) => jsx("button", { type: "button", className: cls, onClick: () => sample(label), children: inner }, label);
  const tileOn = (v) => v === "payroll" ? payOn : v === "expenses" && expensesApi ? expOn : v === "financereceipts" && receiptsApi ? rcpOn : v === "home" ? !payOn && !expOn && !rcpOn : false;
  const tileGo = (v) => v === "payroll" ? (setExpOn(false), setRcpOn(false), setPayOn(true)) : v === "expenses" && expensesApi ? (setPayOn(false), setRcpOn(false), setExpOn(true)) : v === "financereceipts" && receiptsApi ? (setPayOn(false), setExpOn(false), setRcpOn(true)) : (setPayOn(false), setExpOn(false), setRcpOn(false));
  const tileEl = ([label, Icon, n, sub, v]) => jsxs("button", { type: "button", className: tileOn(v) ? "tile on" : "tile", onClick: v === "financeeom" ? void 0 : () => tileGo(v), "aria-label": v === "home" ? "Dashboard Home" : `${label}, ${n} ${sub}`, "aria-current": tileOn(v) ? "page" : void 0, children: [n > 0 ? jsx("span", { className: "count", children: n }) : null, jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label);
  const welcome = jsxs("section", { className: "welcome surface xfin", children: [jsx("svg", { className: "corner-ribbon", "aria-hidden": "true", focusable: "false", dangerouslySetInnerHTML: { __html: '<use href="#sx-corner-ribbon" width="100%" height="100%"/>' } }), jsx("div", { children: jsx("h1", { title: COMPONENT_VERSION, children: "Finance" }) })] });
  const tasks = jsx(LbdTodaysFocus, { tl });
  const updates = jsx(LbdComponentTasks, { tl });
  const quick = jsxs("section", { className: "quick-links surface", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "card-rows", children: SX_QUICK.map(([l]) => rowBtn(l, [jsx("strong", { children: l }, "l"), sxIcon("external")], "quick-row")) })
  ] });
  const resources = jsxs("section", { className: "resources surface xf", "aria-label": "Resources", children: [
    jsx("div", { className: "card-heading", children: heading("Resources", sxIcon("resources")) }),
    jsx("div", { className: "resources-grid", children: SX_RES.map(([l, g]) => rowBtn(l, [sxIcon(g), jsx("span", { children: l }, "l")], "tile")) })
  ] });
  const aud = (n) => n == null ? "\u2014" : "$" + Math.round(n).toLocaleString("en-AU");
  const monthName = new Date().toLocaleString("en-AU", { month: "long" });
  const FD = fin && fin.ok ? fin : null;
  const expStats = (() => {
    if (!expensesApi) return null;
    const { expenses, paid, amounts } = expensesApi;
    const td = parseISO(todayISO());
    const amtOf = (e, d, key) => e.fixed === false ? (amounts[key] != null ? amounts[key] : d === e.due ? e.amount : null) : e.amount;
    const sumRange = (from, to, unpaidOnly) => { let t = 0; expenses.forEach((e) => expenseDates(e, from, to).forEach((d) => { const key = `${e.id}|${d}`; if (unpaidOnly && paid[key]) return; t += Number(amtOf(e, d, key)) || 0; })); return t; };
    const w = expenseWeeks(td).find((x) => td >= x.start && td <= x.end);
    const ms = new Date(td.getFullYear(), td.getMonth(), 1), me = new Date(td.getFullYear(), td.getMonth() + 1, 0);
    return { range: w ? fmtDMY(w.start) + " to " + fmtDMY(w.end) : "", weekTotal: w ? sumRange(w.start, w.end, false) : 0, weekLeft: w ? sumRange(w.start, w.end, true) : 0, monthLeft: sumRange(ms, me, true) };
  })();
  const sup = FD ? [["Galvins", FD.suppliers.galvins], ["Samios", FD.suppliers.samios], ["Burnetts", FD.suppliers.burnetts]] : [["Galvins", null], ["Samios", null], ["Burnetts", null]];
  const bl = FD ? FD.bills : null;
  const ico = (I) => jsx(I, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true });
  const xh = (I, t) => jsxs("h3", { className: "xh3", children: [ico(I), t] });
  const supW = (v) => (v > 0 ? v : 1);
  const supSorted = sup.map(([n, v]) => [n, v]).sort((x, y) => supW(y[1]) - supW(x[1]));
  const supBlk = (x) => jsxs("div", { className: "xtb", style: { flex: supW(x[1]) + " 1 0" }, children: [jsx("small", { children: x[0] }), jsx("b", { children: aud(x[1]) })] }, x[0]);
  const supCard = jsxs("section", { className: "surface xoc", "aria-label": "Supplier Invoices", children: [xh(I_FileText, "Supplier Invoices"), jsxs("div", { className: "xtm", children: [jsx("div", { className: "xtc", style: { flex: "1 1 0" }, children: supBlk(supSorted[0]) }), jsx("div", { className: "xtc", style: { flex: "1 1 0" }, children: supSorted.slice(1).map(supBlk) })] })] });
  const billRow = (label, amt, col) => jsxs("div", { className: "xbr", style: { "--rc": col }, children: [jsx("small", { children: label }), jsx("b", { children: aud(amt) })] }, label);
  const billTot = bl && bl.total ? bl.total.v : null;
  const billCard = jsxs("section", { className: "surface xoc", "aria-label": "Bills To Pay", children: [xh(I_Wl, "Bills To Pay"), jsxs("div", { className: "xbp", children: [billRow("Total Bills", billTot, "var(--lbd-snowball)"), billRow("Overdue", bl ? bl.overdue.v : null, "var(--lbd-critical-red)"), billRow("Due Today", bl ? bl.today.v : null, "var(--fin-accent)"), billRow("End Of Week", bl ? bl.week.v : null, "var(--lbd-dfp-orange)"), billRow(monthName, bl ? bl.month.v : null, "var(--lbd-grey-l5)")] })] });
  const expCard = jsxs("section", { className: "surface xoc", "aria-label": "Expenses", children: [xh(I_Wl, "Expenses"), jsxs("div", { className: "xlv", children: [jsxs("div", { className: "xlt", children: [jsx("small", { children: expStats ? expStats.range : "" }), jsxs("div", { className: "xer", children: [jsx("small", { children: "Week Total" }), jsx("span", { children: aud(expStats ? expStats.weekTotal : null) })] }), ] }), jsxs("div", { className: "xmid", children: [jsxs("div", { className: "xer", children: [jsx("small", { children: "Week Remaining" }), jsx("b", { children: aud(expStats ? expStats.weekLeft : null) })] }), jsx("div", { className: "xseg", children: Array.from({ length: 22 }, (_, i) => jsx("i", { className: expStats && expStats.weekTotal > 0 && i < Math.round((expStats.weekTotal - expStats.weekLeft) / expStats.weekTotal * 22) ? "on" : "" }, i)) })] }), jsxs("div", { className: "xrws", children: [jsxs("div", { className: "xln", children: [jsx("small", { children: monthName + " Remaining" }), jsx("span", { children: aud(expStats ? expStats.monthLeft : null) })] })] })] })] });
  const accRows = [["Operating", "operating", "var(--fin-accent)"], ["Expenses", "expenses", "var(--fin-accent)"], ["Team Expenses", "team", "var(--fin-accent)"], ["Annual Budgets", "budgets", "var(--lbd-dfp-orange)"], ["Reserve", "reserve", "var(--lbd-critical-red)"], ["Amex", "amex", "var(--fin-accent)"]];
  const accBal = FD && FD.accounts ? FD.accounts : {};
  const accMoney = (n) => n == null ? "\u2014" : (n < 0 ? "-" : "") + "$" + Math.abs(n).toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const accCard = jsxs("section", { className: "surface xoc xacc", "aria-label": "DFP Accounts", children: [xh(I_Landmark, "DFP Accounts"), jsx("div", { className: "xaccg", children: accRows.map(([l, k, c]) => jsxs("div", { className: "xar", children: [jsxs("small", { children: [jsx(I_Marker, { className: "xac", style: { color: c } }), l] }), jsx("b", { style: k === "operating" ? { color: "var(--accent)" } : void 0, children: accMoney(accBal[k]) })] }, k)) })] });
  const agedRows = [["0 to 27 Days", FD ? FD.aged.a.v : null, "var(--fin-accent)"], ["28 to 44 Days", FD ? FD.aged.b.v : null, "var(--lbd-dfp-orange)"], ["> 45 Days", FD ? FD.aged.c.v : null, "var(--lbd-critical-red)"]];
  const recCard = jsxs("section", { className: "surface xoc", "aria-label": "Receivables", children: [xh(I_Hg, "Receivables"), jsxs("div", { className: "xag", children: [jsxs("div", { className: "xrt", style: { "--rc": "var(--lbd-snowball)" }, children: [jsx("span", { className: "xdt" }), jsx("small", { children: "Total Receivables" }), jsx("b", { children: aud(FD ? FD.aged.a.v + FD.aged.b.v + FD.aged.c.v : null) })] }), jsx("div", { className: "xagb", children: agedRows.map(([l, v, c]) => jsx("i", { className: v == null ? "xnone" : void 0, style: v == null ? { flex: (v > 0 ? v : 1) + " 1 0" } : { flex: (v > 0 ? v : 1) + " 1 0", background: c } }, l)) }), jsx("div", { className: "xagk", children: agedRows.slice().reverse().map(([l, v, c]) => jsxs("div", { children: [jsx("span", { className: "xdt", style: { background: c } }), jsx("small", { children: l }), jsx("b", { style: { color: c }, children: aud(v) })] }, l)) })] })] });
  const dmyOf = (iso) => String(iso || "").slice(0, 10).split("-").reverse().join(".");
  const payMoney = (n) => payShow ? "$" + Number(n || 0).toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "*****";
  const payRows = pay && pay.ok && pay.rows ? pay.rows : [];
  const payEff = (r) => r.done && !payHoldFn.isHeld(r.id);
  const payNextRow = payRows.find((r) => !payEff(r));
  const payNextId = payNextRow ? payNextRow.id : null;
  const payToday = new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Melbourne" });
  const payLocked = !!(pay && pay.run && String(pay.run.paymentDate).slice(0, 10) > payToday);
  const payDue = !!(pay && pay.ok && pay.run && !payLocked && payRows.some((r) => !r.done));
  const payShown = [...payRows.filter((r) => !payEff(r)), ...payRows.filter((r) => payEff(r))];
  const payCard = jsxs("div", { className: "dates xf xovw xovt", children: [
    jsx("section", { className: "surface xovh", "aria-label": "Payroll Details", children: jsxs("div", { className: "card-heading", children: [jsxs("div", { className: "heading-label", children: [jsx(I_Banknote, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Payroll Details" }) })] }), jsx("button", { type: "button", className: "xshow", "aria-pressed": payShow, onClick: () => setPayShow(!payShow), children: payShow ? "Hide" : "Show" })] }) }),
    jsxs("section", { className: "updates surface xtl xpay xpayTop", "aria-label": "Payroll Totals", children: [
      jsxs("h3", { className: "xh3", children: [ico(I_CalendarDays), pay && pay.ok && pay.run && pay.run.periodStart && pay.run.periodEnd ? dmyOf(pay.run.periodStart) + " to " + dmyOf(pay.run.periodEnd) : "Payroll Week", pay && pay.ok && pay.run && (pay.run.filed || String(pay.run.paymentDate).slice(0, 10) !== payToday) ? jsx("span", { className: "xph" + (pay.run.filed ? " filed" : ""), children: pay.run.filed ? "Week Filed" : "New Week Posted" }) : null] }),
      pay && pay.ok && pay.run ? jsx("div", { className: "ptiles", children: [["Gross", pay.totals ? payMoney(pay.totals.gross) : "\u2014"], ["PAYG", pay.totals ? payMoney(pay.totals.tax) : "\u2014"], ["Super", pay.totals ? payMoney(pay.totals.super) : "\u2014"], ["Net Pay", payMoney(pay.total)], ["Payment Date", String(pay.run.paymentDate).slice(0, 10) === payToday ? "Today" : dmyOf(pay.run.paymentDate)]].map(([l, v]) => jsxs("div", { children: [jsx("small", { children: l }), jsx("b", { className: v === "Today" ? "xtoday" : void 0, children: v })] }, l)) }) : null,
    ] }),
    jsxs("section", { className: "updates surface xtl xpay", "aria-label": "Payroll Payments", children: [
      xh(I_Banknote, "Payroll Payments"),
      pay == null ? jsx("h2", { className: "xempty", children: "Loading" }) : !pay.ok ? jsx("h2", { className: "xempty", children: "Payroll could not be read" }) : !pay.run ? jsx("h2", { className: "xempty", children: "No pay run stored yet" }) : jsxs("div", { className: "card-rows xtasklist", children: [
        ...payShown.map((r) => jsxs("div", { className: "update-row xtask xpr" + (r.done ? " done" : (!payLocked && r.id === payNextId ? " next" : "")) + (payLocked ? " xpre" : ""), children: [payLocked ? null : (r.done || r.id === payNextId) ? jsx("button", { type: "button", className: "xchk" + (r.done ? " on" : "") + (payLocked ? " lock" : ""), role: "checkbox", "aria-checked": r.done, "aria-disabled": payLocked, "aria-label": `Mark ${r.name} paid`, onClick: () => { if (!payLocked) tickPay(r); }, children: r.done ? jsx(I_Check, {}) : null }) : jsx("span", { className: "xchk xsp", "aria-hidden": "true" }), jsx("span", { className: "row-copy", children: jsx("strong", { children: r.name }) }), jsx("b", { className: "xpa", children: payMoney(r.net) })] }, r.id))
      ] }),
    ] })
  ] });
  const finStats = jsxs("div", { className: "dates xf xovw xovt", children: [
    jsx("section", { className: "surface xovh", "aria-label": "Overview", children: jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(I_Gauge, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Finance Overview" }) })] }) }) }),
    accCard,
    jsxs("div", { className: "xovg", children: [expCard, supCard, recCard, billCard] })
  ] });
  return jsxs("div", { className: "sx fin", style: { "--accent": "var(--fin-accent)" }, children: [
    jsx("svg", { "aria-hidden": "true", width: 0, height: 0, style: { position: "absolute", overflow: "hidden", color: "var(--fin-accent)" }, dangerouslySetInnerHTML: { __html: `<defs>${SX_RIBBON}</defs>` } }),
    jsxs("div", { className: "sx-shell", children: [header, jsxs("main", { children: [
      jsxs("div", { className: "desktop-main", children: [
        navBar(true),
        jsxs("div", { className: "column", children: [welcome, jsx("section", { className: "shortcuts", "aria-label": "Finance", children: [["home", "Dashboard", I_Dash, "Home"], ...PAYFIN_TILES.slice(0, 2), PAYROLL_TILE, null, ...PAYFIN_TILES.slice(2)].map((t, i) => t ? tileEl([t[1], t[2], t[0] === "payroll" ? (payDue ? 1 : 0) : counts && counts[t[0]] || 0, t[3], t[0]]) : blankTile(i)) })] }),
        quick,
        jsxs("div", { className: "column xf", children: [tasks, updates] }),
        resources,
        payOn ? payCard : expOn && expensesApi ? jsx(SxExpenses, { ...expensesApi }) : rcpOn && receiptsApi ? jsx(SxReceipts, { ...receiptsApi }) : finStats
      ] })
    ] })] }),
    modalEl
  ] });
}

Object.assign(RSV, { FinanceDashboard });
