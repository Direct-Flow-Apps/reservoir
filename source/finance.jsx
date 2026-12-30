// finance
// Finance dashboard: its own file, built to its own JS file (Finance-date-vN.js) that the core loads when the Finance menu item is opened. It reads only two things: the core (Core, through the import below and the RSV registry it is mounted from) and the Finance section of lbd-desktop.css. It holds no styles of its own and reads no other dashboard, so a change here or to another dashboard cannot reach across.
// It holds the dashboard itself, the Timesheets, Payroll, Expenses and Receipts panes that open in its right hand column, and the expense date rules those panes need.

import { Fragment, useEffect, useRef, useState } from "react";
import FIN_CSS from "./Finance.css";
import { useLbdLive, lbdActionBtn, lbdCancelBtn, lbdMainBtn, lbdDialog, statusLabel, statusColour, nowStamp, CID, DOW_FULL, timesheetApi, to12, xeroHours, checkHoldThen, useCheckHold, LbdCalendar, LBD_BLANK_QUICK, sxIcon, lbdIco, lbdLeftColumn, lbdPayDue, isoDate, lbdTaskDecorSet, MON_FULL, NOT_RECORDED, PREVIEW_BYPASS_AUTH, RSV, VIEW_AS, addDays, fmtDMY, iconLibrary, jsx, jsxs, openReceipt, parseISO, preferredFull, profileApi, rcItems, receiptSendXeroAll, receiptUpload, xeroPdf, loadPdfJs, rsvFront, todayISO, lbdComponentPage, lbdCalendarTile, lbdChevron, lbdDateTile, lbdMonthGroups, lbdMonthRow, lbdErr } from "./Reservoir Core.jsx";
import { byShown, fmtMoney } from "./sinajee-Core.jsx";

// Icons come from the icon library (source/Reservoir Icons), by name.
const I_Banknote = iconLibrary("CircleDollarSign"), I_Clock = iconLibrary("Clock"), I_CalendarCheck = iconLibrary("CalendarCheck"), I_CalendarDays = iconLibrary("CalendarDays"), I_Check = iconLibrary("Check"), I_CircleCheck = iconLibrary("CircleCheck"), I_Circle = iconLibrary("Circle"), I_FileText = iconLibrary("FileText"), I_Gauge = iconLibrary("Gauge"), I_Hg = iconLibrary("Hourglass"), I_Landmark = iconLibrary("Landmark"), I_Marker = iconLibrary("TriangleMarker"), I_DotMarker = iconLibrary("DotMarker"), I_LineMarker = iconLibrary("LineMarker"), I_Receipt = iconLibrary("Receipt"), I_Wallet = iconLibrary("Wallet"), I_Wl = iconLibrary("Wallet"), SxArchive = iconLibrary("Archive"), SxCal = iconLibrary("CalendarDays"), SxCalCheck = iconLibrary("CalendarCheck"), SxCheck = iconLibrary("Check"), SxPlus = iconLibrary("Plus"), SxReceipt = iconLibrary("Receipt"), SxUpload = iconLibrary("Upload"), SxWallet = iconLibrary("Wallet"), SxX = iconLibrary("X"), SxBan = iconLibrary("Ban"), SxPencilLine = iconLibrary("PencilLine");

const SX_QUICK = [["Xero", "Xero", "https://www.xero.com/au/"], ["NAB", "NAB", "https://www.nab.com.au"]];
const PAYROLL_TILE = ["payroll", "Payroll", I_Banknote, "This Week"];
const TIMESHEETS_TILE = ["timesheets", "Timesheets", I_Clock, "To Approve"];
const PAYFIN_TILES = [["expenses", "Expenses", I_Wallet, "Weekly"], ["financereceipts", "Receipts", I_Receipt, "To Check"], ["financeeom", "End Of Month", I_CalendarCheck, "Month End"]];

// Expense weeks and dates. Weeks run Tuesday to the following Monday, because the transfer is made on a Monday morning.
var EXPENSE_WEEKS_FROM = "2026-10-20";

// Every date an expense line falls due between two days, both included.
function expenseDates(e, from, to) {
  const a = parseISO(e.due);
  if (!a || isNaN(a.getTime())) return [];
  // An optional End Date stops a line appearing in any week after it. Everything already paid stays in the history.
  const endD = e.end ? parseISO(e.end) : null;
  if (endD && !isNaN(endD.getTime()) && endD < to) to = endD;
  const out = [];
  const fq = e.freq || "monthly";
  if (fq === "once") return a >= from && a <= to ? [isoDate(a)] : [];
  if (fq === "weekly" || fq === "fortnightly") {
    const step = fq === "weekly" ? 7 : 14;
    let d = new Date(a);
    if (d < from) d = addDays(a, Math.ceil(Math.round((from - a) / 864e5) / step) * step);
    for (; d <= to; d = addDays(d, step)) if (d >= a) out.push(isoDate(d));
    return out;
  }
  const stepM = fq === "monthly" ? 1 : fq === "quarterly" ? 3 : 12;
  for (let k = 0; k < 400; k++) {
    const y = a.getFullYear();
    const m = a.getMonth() + k * stepM;
    const last = new Date(y, m + 1, 0).getDate();
    const d = new Date(y, m, Math.min(a.getDate(), last));
    if (d > to) break;
    if (d >= from) out.push(isoDate(d));
  }
  return out;
}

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

// THE ONE BUDGET READ: the saved Expenses state from the Worker, or null while it holds no expenses.
const readBudget = () => profileApi("/api/budget").then((r) => { const st = r && r.state; return st && Array.isArray(st.expenses) && st.expenses.length ? st : null; });

// The Expense Transfer task shows the expense total for the week that starts the day after it is due (Tuesday to Monday), after its name. The figure is worked out here from the Expenses code and handed to the core's Tasks with lbdTaskDecorSet; the core only calls it. The expense lines are read from the budget, read only, kept fresh every ten seconds and when the window is focused; nothing is saved from here.
function useFinanceTaskFigure() {
  const [st, setSt] = useState(null);
  useLbdLive((live) => readBudget().then((b) => { if (live() && b) setSt({ expenses: b.expenses.map(expenseMigrate), amounts: b.amounts && typeof b.amounts === "object" ? b.amounts : {} }); }).catch(() => {}), { every: 10000, on: !PREVIEW_BYPASS_AUTH });
  useEffect(() => {
    if (!st) return void 0;
    lbdTaskDecorSet("finance", (list) => list.map((t) => {
      if (!/expense transfer\s*$/i.test(String(t.title || "")) || !t.due) return t;
      const from = addDays(parseISO(t.due), 1), to = addDays(from, 6);
      let tot = 0;
      st.expenses.forEach((e) => expenseDates(e, from, to).forEach((d) => { const key = `${e.id}|${d}`; tot += Number(e.fixed === false ? (st.amounts[key] != null ? st.amounts[key] : d === e.due ? e.amount : null) : e.amount) || 0; }));
      return { ...t, label: `Expense Transfer ${fmtMoney(tot)}` };
    }));
    return () => lbdTaskDecorSet("finance", void 0);
  }, [st]);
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
  const field = (label, child) => jsxs("label", { className: "input-field-label", children: [label, child] });
  const shownAmt = amtFocus ? amtRaw : amtRaw !== "" && !isNaN(Number(amtRaw)) ? fmtMoney(Number(amtRaw)) : amtRaw;
  const actions = jsxs("div", { className: "xrow", children: [
        lbdCancelBtn(onCancel),
        lbdMainBtn(isNew ? "Confirm Add" : "Confirm Edit", () => onConfirm(e, variableOcc ? (thisAmt === "" ? null : Number(thisAmt)) : void 0), !ready)
      ] });
  return jsxs("section", { className: "surface lbd-blank-card xexpform", "aria-label": isNew ? "Add New Expense" : "Edit Weekly Expense", children: [
    jsxs("h3", { className: "xh3", children: [jsx(isNew ? SxPlus : SxPencilLine, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true }), isNew ? "Add New Expense" : "Edit Weekly Expense"] }),
    jsxs("div", { className: "xexpbody", children: [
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

function SxExpenses({ expenses, paid, amounts, closed, onToggle, onClose, onArchive, onSave }) {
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
  const isHist = (w) => isDone(w) && closedSet.has(isoDate(w.start));
  const tick = (w, it) => {
    const was = !!paid[it.key];
    if (!was && w.paidN + 1 === w.items.length) { setCloseAsk({ w, it }); return; }
    onToggle(it.key);
    if (was && closedSet.has(isoDate(w.start))) onClose(isoDate(w.start), false);
  };
  const confirmClose = () => {
    const a = closeAsk;
    setCloseAsk(null);
    if (!a) return;
    onToggle(a.it.key);
    checkHoldThen(() => onClose(isoDate(a.w.start), true));
  };
  const formEl = form ? jsx(SxExpenseForm, { key: form.exp.id + (form.occ || ""), expense: form.exp, occ: form.occ, thisAmount: form.thisAmount, isNew: form.isNew, onCancel: () => setForm(null), onConfirm: (updated, tv) => { onSave(updated, form.isNew, !form.isNew && form.occ ? `${form.exp.id}|${form.occ}` : "", tv); setForm(null); } }) : null;
  const addNew = () => { setOpenRow(null); setForm({ exp: { id: `x${Date.now().toString(36)}`, name: "", details: "", amount: null, freq: "", due: "" }, occ: null, thisAmount: null, isNew: true }); };
  const editOne = (it) => { setOpenRow(null); setForm({ exp: it.e, occ: it.date, thisAmount: amounts[it.key] != null ? amounts[it.key] : null, isNew: false }); };
  const rowFor = (w, it) => {
    const done = !!paid[it.key];
    const d = parseISO(it.date);
    const amt = w.amtOf(it);
    const missing = amt == null || amt === "";
    const rowOpen = openRow === it.key;
    const freqLabel = (SX_FREQS.find((f) => f[0] === (it.e.freq || "monthly")) || ["", "Monthly"])[1];
    return jsxs("div", { className: "lbd-item", children: [
      jsxs("div", { className: "lbd-row" + (done ? " done" : ""), children: [
        jsx("button", { type: "button", className: "xchk" + (done ? " on" : "") + (isHist(w) ? " lock" : ""), disabled: isHist(w), role: "checkbox", "aria-checked": done, "aria-label": `${done ? "Unmark" : "Mark"} ${it.e.name} paid`, onClick: () => tick(w, it), children: done ? jsx(SxCheck, {}) : null }),
        jsxs("button", { type: "button", className: "lbd-row-hit", "aria-expanded": rowOpen, "aria-label": `Show options for ${it.e.name}`, onClick: () => setOpenRow(rowOpen ? null : it.key), children: [
          jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: it.e.name }), jsx("small", { children: fmtDMY(d) })] }),
          jsx("span", { className: "lbd-row-value" + (missing && it.e.fixed === false ? " acc" : ""), children: missing ? it.e.fixed === false ? "Add Amount" : NOT_RECORDED : fmtMoney(amt) })
        ] })
      ] }),
      jsx("div", { className: "xslide" + (rowOpen ? " open" : ""), children: jsx("div", { children: jsxs("div", { className: "lbd-row-sub", children: [
        jsxs("div", { className: "lbd-row-text", children: [it.e.details ? jsx("span", { children: it.e.details }) : null, jsx("small", { children: freqLabel })] }),
        jsxs("span", { className: "lbd-row-tools", children: [
          jsx("button", { type: "button", className: "abtn archive", "aria-label": `Archive ${it.e.name}`, onClick: () => setDelAsk({ id: it.e.id, date: it.date }), children: jsx(SxArchive, { strokeWidth: 1.2, absoluteStrokeWidth: true }) }),
          jsx("button", { type: "button", className: "abtn edit", "aria-label": `Edit ${it.e.name}`, onClick: () => editOne(it), children: jsx(SxPencilLine, { strokeWidth: 1.2, absoluteStrokeWidth: true }) })
        ] })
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
  const subHead = (I, t) => jsxs("h3", { className: "xh3", children: [lbdIco(I), t] });
  const weekRow = (w) => {
    const k = w.start.getTime();
    const open = effOpen === k;
    const hist = isHist(w);
    return jsxs("div", { className: "lbd-item" + (hist ? " muted" : ""), children: [
      jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": open, "aria-label": `Week ${fmtDMY(w.start)} to ${fmtDMY(w.end)}`, onClick: () => { setOpenWk(open ? null : k); setOpenRow(null); }, children: [
        jsxs("span", { className: "lbd-row-text", children: [jsx("span", { className: !hist && isThis(w) ? "acc" : "", children: `${fmtDMY(w.start)} to ${fmtDMY(w.end)}` }), jsx("small", { children: `Total ${fmtMoney(w.total)}` })] }),
        jsx("span", { className: "lbd-row-note" + (showRem(w) ? " acc" : ""), children: showRem(w) ? `Remaining ${fmtMoney(weekRemaining(w))}` : `${w.paidN} of ${w.items.length}` }),
        lbdChevron()
      ] }),
      jsx("div", { className: "xslide" + (open ? " open" : ""), children: jsx("div", { children: w.items.length ? jsx("div", { className: "lbd-row-body", children: jsx("div", { className: "lbd-rows", children: w.items.map((it) => rowFor(w, it)) }) }) : jsx("div", { className: "xempty", children: "Nothing due this week" }) }) })
    ] }, k);
  };
  const headCard = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Weekly Expenses", children: jsxs("div", { className: "card-heading", children: [
    jsxs("div", { className: "heading-label", children: [jsx(SxWallet, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Weekly Expenses" }) })] }),
    jsx("button", { type: "button", className: "ibtn", "aria-label": "New expense", onClick: addNew, children: jsx(SxPlus, { strokeWidth: 1.4 }) })
  ] }) });
  const weeksCard = jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Active Weeks", children: [
    subHead(SxCal, "Active Weeks"),
    shownWeeks.length ? jsxs("div", { className: "xelist lbd-rows", children: [
      ...shownWeeks.filter((w) => !isHist(w)).map(weekRow),
      lastDone.length ? jsxs("h3", { className: "xh3 xclh", key: "clh", children: [lbdIco(SxCalCheck), "Closed Weeks"] }) : null,
      ...lastDone.map(weekRow)
    ] }) : jsx("div", { className: "xempty", children: "No expenses yet" })
  ] });
  return jsxs("div", { className: "dates xf xovw xovt xexpc", children: [
    ...(form ? [headCard, formEl] : [headCard, weeksCard]),
    closeAsk ? lbdDialog({ title: "Week Completed", icon: SxCalCheck, lines: ["This is the last open expense in the week.", "Confirm to complete it and close off this week."], onCancel: () => setCloseAsk(null), okLabel: "Confirm Close", onOk: confirmClose }) : null,
    delAsk ? lbdDialog({ title: "Archive Expense", lines: "This expense stops after this one. This one and all past records stay.", onCancel: () => setDelAsk(null), okLabel: "Archive", onOk: () => { onArchive(delAsk.id, delAsk.date); setDelAsk(null); setOpenRow(null); } }) : null
  ] });
}

// Saves a receipt's status (paid or declined) on its record in the database. Called when a reimbursement is processed, declined, entered by hand, or when the Xero check finds the bill.
function receiptStatusSave(r, status, extra) {
  if (PREVIEW_BYPASS_AUTH || !r.server) return Promise.resolve({});
  return profileApi(`/api/receipt-records/${encodeURIComponent(r.id)}/status`, { method: "POST", body: JSON.stringify({ status, date: todayISO(), ...(extra || {}) }) });
}

// Removes a receipt for good: the SharePoint file, the saved record and the history row. Access1 and above only.
async function receiptDelete(r) {
  if (PREVIEW_BYPASS_AUTH) return;
  await profileApi(`/api/receipt-records/${encodeURIComponent(r.id)}`, { method: "DELETE" });
}

// Adding a reimbursement for a team member: drop in one or more receipts, check what was read from each, then Processed once it has been paid. Each receipt becomes its own approved bill in Xero (a draft if Xero will not approve it) and its own history record, and the person gets one notification with the total.
const RM_ACCEPT = "image/jpeg,image/png,image/webp,application/pdf";
const rmApi = {
  setup: () => PREVIEW_BYPASS_AUTH ? Promise.resolve({ team: [{ name: "Sample Person", email: "sample@example.com" }], accounts: [{ code: "000", name: "Sample Account" }] }) : profileApi("/api/reimbursements/setup"),
  read: (image) => PREVIEW_BYPASS_AUTH ? Promise.resolve({}) : profileApi("/api/reimbursements/read", { method: "POST", body: JSON.stringify({ image }) }),
  upload: (file) => receiptUpload(file, { kind: "reimbursement" }),
  create: async (query, file) => PREVIEW_BYPASS_AUTH ? {} : profileApi(`/api/reimbursements?${new URLSearchParams(query)}`, { method: "POST", headers: { "Content-Type": "application/pdf" }, body: await xeroPdf(file) }),
  notify: (email, ids) => PREVIEW_BYPASS_AUTH ? Promise.resolve({}) : profileApi("/api/reimbursements/notify", { method: "POST", body: JSON.stringify({ email, ids }) })
};
// The picture of a receipt that is read and shown as its thumbnail. A PDF gives its first three pages, one under the other.
async function rmPicture(file) {
  const sheets = [];
  if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) {
    const pdfjs = await loadPdfJs();
    const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
    for (let n = 1; n <= Math.min(doc.numPages, 3); n++) {
      const page = await doc.getPage(n);
      const view = page.getViewport({ scale: 1100 / page.getViewport({ scale: 1 }).width });
      const c = document.createElement("canvas");
      c.width = Math.round(view.width);
      c.height = Math.round(view.height);
      const x = c.getContext("2d");
      x.fillStyle = "#FFFFFF";
      x.fillRect(0, 0, c.width, c.height);
      await page.render({ canvasContext: x, viewport: view }).promise;
      sheets.push(c);
    }
  } else sheets.push(await createImageBitmap(file));
  const w = Math.max(...sheets.map((x) => x.width)), h = sheets.reduce((t, x) => t + x.height, 0);
  const draw = (max, quality) => {
    const k = Math.min(1, max / Math.max(w, h));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w * k));
    c.height = Math.max(1, Math.round(h * k));
    const x = c.getContext("2d");
    x.fillStyle = "#FFFFFF";
    x.fillRect(0, 0, c.width, c.height);
    let y = 0;
    sheets.forEach((sh) => { x.drawImage(sh, 0, y * k, sh.width * k, sh.height * k); y += sh.height; });
    return c.toDataURL("image/jpeg", quality);
  };
  return { read: draw(2200, 0.85), thumb: draw(320, 0.7) };
}
const rmName = (file, i) => {
  const now = new Date();
  const ext = (/\.([A-Za-z0-9]{2,5})$/.exec(file.name) || [0, file.type === "application/pdf" ? "pdf" : "jpg"])[1].toLowerCase();
  return `Reimbursement ${fmtDMY(now)}${i ? ` ${i + 1}` : ""} ${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}.${ext}`;
};
const rmReady = (x) => !x.reading && !!x.date && Number(x.amount) > 0 && x.gst !== "" && Number(x.gst) >= 0 && Number(x.gst) <= Number(x.amount) / 11 + 0.05 && !!x.description.trim() && !!x.account;
function SxReimbAdd({ onCancel, onDone }) {
  const [setup, setSetup] = useState({ team: [], accounts: [], why: "", ready: false });
  const [email, setEmail] = useState("");
  const [items, setItems] = useState([]);
  const [sel, setSel] = useState("");
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [ask, setAsk] = useState(false);
  const count = useRef(0);
  useEffect(() => {
    rmApi.setup().then((d) => setSetup({ team: d.team || [], accounts: d.accounts || [], why: "", ready: true }), (e) => setSetup((x) => ({ ...x, why: e.message || "The team and accounts could not be loaded." })));
  }, []);
  const patch = (key, fn) => setItems((list) => list.map((x) => x.key === key ? { ...x, ...fn(x) } : x));
  const add = (files) => {
    if (busy) return;
    const all = Array.from(files || []);
    const good = all.filter((f) => /^(image\/(jpeg|png|webp)|application\/pdf)$/.test(f.type) && f.size <= 25 * 1024 * 1024);
    setError(good.length < all.length ? "Only JPG, PNG, WEBP or PDF files up to 25 MB can be added." : "");
    good.forEach((file) => {
      const n = count.current++;
      const key = `r${Date.now().toString(36)}-${n}-${Math.random().toString(36).slice(2, 8)}`;
      setItems((list) => [...list, { key, file, fileName: rmName(file, n), thumb: "", reading: true, date: "", amount: "", gst: "", reference: "", description: "", account: "", note: "", error: "", itemId: "" }]);
      setSel((x) => x || key);
      rmPicture(file).then((pic) => {
        patch(key, () => ({ thumb: pic.thumb }));
        return rmApi.read(pic.read);
      }).then((d) => patch(key, (x) => ({ reading: false, date: x.date || d.date || "", amount: x.amount || (d.total != null ? Number(d.total).toFixed(2) : ""), gst: x.gst || (d.gst != null ? Number(d.gst).toFixed(2) : ""), reference: x.reference || d.reference || "", description: x.description || d.description || "" })), (e) => patch(key, () => ({ reading: false, note: "This receipt could not be read. Enter the details." })));
    });
  };
  const choose = () => {
    if (busy) return;
    const input = document.createElement("input");
    input.type = "file";
    input.multiple = true;
    input.accept = RM_ACCEPT;
    input.onchange = () => add(input.files);
    input.click();
  };
  const who = setup.team.find((p) => p.email === email);
  const total = items.reduce((t, x) => t + (Number(x.amount) || 0), 0);
  const cur = items.find((x) => x.key === sel) || items[0] || null;
  const ready = !busy && !!who && items.length > 0 && items.every(rmReady);
  const remove = (key) => { if (!busy) { setItems((list) => list.filter((x) => x.key !== key)); if (sel === key) setSel(""); } };
  const process = async () => {
    setAsk(false);
    setBusy(true);
    setError("");
    const sent = [];
    const warnings = [];
    let failed = 0;
    for (const x of items) {
      patch(x.key, () => ({ error: "" }));
      try {
        let itemId = x.itemId;
        if (!itemId) {
          const up = await rmApi.upload(new File([x.file], x.fileName, { type: x.file.type }));
          itemId = up.itemId;
          patch(x.key, () => ({ itemId }));
        }
        const res = await rmApi.create({ id: x.key, email, itemId, fileName: x.fileName, date: x.date, amount: x.amount, gst: x.gst, reference: x.reference, description: x.description, account: x.account }, x.file);
        if (res.warning) warnings.push(res.warning);
        sent.push(x.key);
        setItems((list) => list.filter((y) => y.key !== x.key));
      } catch (e) {
        failed++;
        patch(x.key, () => ({ error: e.message || "That did not go through. Try again." }));
        setSel(x.key);
      }
    }
    if (sent.length) {
      try { await rmApi.notify(email, sent); } catch (e) { warnings.push(`${who.name} was not notified.`); }
    }
    setBusy(false);
    if (failed) setError([sent.length ? `${sent.length} processed and ${failed} not. Press Processed to try the rest again.` : "", ...warnings].filter(Boolean).join(" "));
    else onDone(warnings.join(" "));
  };
  const field = (label, child, cls) => jsxs("label", { className: "input-field-label" + (cls ? " " + cls : ""), children: [label, child] });
  const text = (label, k, o = {}) => field(label, jsx("input", { className: "xin", "aria-label": label, value: cur[k], disabled: busy, inputMode: o.money ? "decimal" : void 0, placeholder: o.placeholder, onChange: (ev) => { const v = o.money ? ev.target.value.replace(/[^0-9.]/g, "") : ev.target.value; patch(cur.key, () => ({ [k]: v })); } }), o.cls);
  const gstHigh = cur && cur.gst !== "" && Number(cur.amount) > 0 && Number(cur.gst) > Number(cur.amount) / 11 + 0.05;
  return jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Add A Reimbursement", children: [
    jsxs("h3", { className: "xh3", children: [jsx(SxPlus, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true }), "Add A Reimbursement"] }),
    jsxs("div", { className: "xexpbody xrmform", children: [
      field("Reimbursement For", jsxs("select", { className: "xin", "aria-label": "Reimbursement for", value: email, disabled: busy, onChange: (ev) => setEmail(ev.target.value), children: [jsx("option", { value: "", disabled: true, children: "Select Team Member" }), ...setup.team.map((p) => jsx("option", { value: p.email, children: p.name }, p.email))] })),
      setup.why ? jsx("div", { className: "xrmfull", children: lbdErr(setup.why) }) : null,
      jsxs("div", { className: "lbd-drop xrmfull" + (over ? " over" : ""), role: "button", tabIndex: 0, "aria-label": "Add receipts", onClick: choose, onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(); } }, onDragOver: (e) => { e.preventDefault(); setOver(true); }, onDragLeave: () => setOver(false), onDrop: (e) => { e.preventDefault(); setOver(false); add(e.dataTransfer && e.dataTransfer.files); }, children: [
        jsxs("div", { children: [jsx("span", { children: "Drop receipts here" }), jsx("small", { children: "Or click to choose one or more" })] }),
        jsx(SxUpload, { strokeWidth: 1.2, absoluteStrokeWidth: true })
      ] }),
      items.length ? jsx("div", { className: "xrmfull xrmthumbs", children: items.map((x, i) => jsx("button", { type: "button", className: "xrmthumb" + (cur && cur.key === x.key ? " on" : "") + (x.error ? " bad" : rmReady(x) ? " ok" : ""), "aria-label": `Receipt ${i + 1}`, "aria-pressed": !!(cur && cur.key === x.key), onClick: () => setSel(x.key), children: x.thumb ? jsx("img", { src: x.thumb, alt: "" }) : jsx(SxReceipt, { strokeWidth: 1.2, absoluteStrokeWidth: true }) }, x.key)) }) : null,
      cur ? jsxs("div", { className: "xrmfull lbd-row", children: [
        jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: `Receipt ${items.indexOf(cur) + 1} of ${items.length}` }), jsx("small", { className: cur.note ? "late" : "", children: cur.reading ? "Reading the receipt" : cur.note || "Check the details" })] }),
        jsx("span", { className: "lbd-row-tools", children: lbdActionBtn("delete", "Remove this receipt", () => remove(cur.key), busy) })
      ] }) : null,
      cur ? field("Date", jsxs("div", { className: "xdate", children: [
        jsx("input", { className: "xin", "aria-label": "Date", type: "date", value: cur.date, disabled: busy, onClick: (ev) => { try { ev.currentTarget.showPicker && ev.currentTarget.showPicker(); } catch (_) {} }, onChange: (ev) => patch(cur.key, () => ({ date: ev.target.value })) }),
        jsx("span", { className: "xdtxt" + (cur.date ? "" : " ph"), children: cur.date ? fmtDMY(parseISO(cur.date)) : "Select Date" }),
        jsx(SxCal, { className: "xdico", strokeWidth: 1.4 })
      ] })) : null,
      cur ? text("Reference", "reference", { placeholder: "Blank uses Reservoir's number" }) : null,
      cur ? text("Amount", "amount", { money: true, placeholder: "$0.00" }) : null,
      cur ? text("GST", "gst", { money: true, placeholder: "$0.00" }) : null,
      cur ? text("Description", "description", { cls: "xrmfull" }) : null,
      cur ? field("Account", jsxs("select", { className: "xin", "aria-label": "Account", value: cur.account, disabled: busy, onChange: (ev) => patch(cur.key, () => ({ account: ev.target.value })), children: [jsx("option", { value: "", disabled: true, children: "Select Account" }), ...setup.accounts.map((a) => jsx("option", { value: a.code, children: `${a.code} ${a.name}` }, a.code))] }), "xrmfull") : null,
      gstHigh ? jsx("div", { className: "xrmfull", children: lbdErr("The GST cannot be more than one eleventh of the amount.") }) : null,
      cur && cur.error ? jsx("div", { className: "xrmfull", children: lbdErr(cur.error) }) : null,
      items.length > 1 ? jsxs("div", { className: "xrmfull lbd-row", children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: `Total of ${items.length} receipts` }) }), jsx("span", { className: "lbd-row-value", children: fmtMoney(total) })] }) : null,
      error ? jsx("div", { className: "xrmfull", children: lbdErr(error) }) : null,
      jsxs("div", { className: "xrow", children: [
        lbdCancelBtn(() => { if (!busy) onCancel(); }),
        lbdMainBtn(busy ? "Processing" : "Processed", () => setAsk(true), !ready)
      ] })
    ] }),
    ask ? lbdDialog({ title: "Reimbursement Processed", icon: SxCheck, lines: [`Confirm you have paid ${who.name} ${fmtMoney(total)}.`, `${items.length > 1 ? `${items.length} approved bills` : "An approved bill"} will be made in Xero and ${who.name} will be notified.`], onCancel: () => setAsk(false), onOk: process }) : null
  ] });
}

// Receipts in the Little Black Dress (Finance dashboard right column): waiting reimbursements, history by month, add form and every popup. Same data and rules as FinanceReceipts.
function SxReceipts({ requests, setRequests }) {
  const [openMon, setOpenMon] = useState(null);
  const [sel, setSel] = useState("");
  const [ask, setAsk] = useState(null);
  const [busyId, setBusyId] = useState("");
  const [errs, setErrs] = useState({});
  const [dnote, setDnote] = useState("");
  const [fin, setFin] = useState("");
  const [adding, setAdding] = useState(false);
  const [done1, setDone1] = useState("");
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
  const complete = (r) => { setFin(r.id); setTimeout(() => { patch(r.id, (x) => ({ ...x, status: "paid", doneDate: nowStamp() })); setFin(""); setSel(""); }, 1000); };
  const doPaid = (r) => run(r, async () => { await receiptSendXeroAll(r.itemId); const res = await receiptStatusSave(r, "paid"); if (res && res.status === "checking") patch(r.id, (x) => ({ ...x, status: "checking", xero: res.xero || "waiting" })); else complete(r); });
  // A processed reimbursement stays here as Sending to Xero until Xero shows the bill, then it is completed and drops into history.
  const waitingRef = useRef([]);
  waitingRef.current = waiting;
  useEffect(() => {
    const t = setInterval(() => {
      waitingRef.current.filter((x) => x.status === "checking" && x.server && x.xero === "waiting").forEach((x) => {
        receiptStatusSave(x, "paid").then((res) => {
          if (res && res.status === "checking") { if (res.xero && res.xero !== x.xero) patch(x.id, (y) => ({ ...y, xero: res.xero })); }
          else complete(x);
        }).catch(() => {});
      });
    }, 8000);
    return () => clearInterval(t);
  }, []);
  const doHand = (r) => run(r, async () => { await receiptStatusSave(r, "paid", { manual: true }); patch(r.id, (x) => ({ ...x, status: "paid", doneDate: nowStamp(), xero: "manual" })); });
  const doDecline = (r, text) => run(r, async () => { const note = String(text || "").trim(); await receiptStatusSave(r, "declined", note ? { note } : void 0); patch(r.id, (x) => ({ ...x, status: "declined", doneDate: nowStamp(), declineNote: note })); });
  const doDelete = (r) => run(r, async () => { await receiptDelete(r); setRequests((list) => list.filter((x) => x.id !== r.id)); });
  const doAgain = (r) => run(r, async () => { patch(r.id, (x) => ({ ...x, xero: "waiting" })); await receiptSendXeroAll(r.itemId); });
  const confirm = (title, lines, go, icon) => setAsk({ title, lines, icon, go: () => { setAsk(null); go(); } });
  const confirmNote = (title, lines, go, icon) => { setDnote(""); setAsk({ title, lines, icon, note: "Decline Note", go: (text) => { setAsk(null); go(text); } }); };
  const isInc = (r) => String(r.id || "").startsWith("inc-");
  const waitRow = (r) => {
    const name = preferredFull(r.by);
    const checking = r.status === "checking";
    const busy = busyId === r.id;
    const open = sel === r.id;
    const sending = checking && r.xero !== "missing" || fin === r.id;
    const mid = fin === r.id ? jsx("div", { className: "xrmsg", children: "Reimbursement Complete" })
      : checking && r.xero === "missing" ? jsxs("div", { className: "xrstep", children: [
        jsxs("div", { children: [jsx("div", { className: "xrstl bad", children: "Xero Not Seen" }), jsx("small", { className: "xrbad", children: "The bill has not appeared in Xero. It stays here and is not processed. Send it again, or tick if you entered it by hand." })] }),
        jsxs("span", { className: "lbd-row-tools", children: [
          lbdActionBtn("repeat", `Send receipt for ${name} to Xero again`, () => !busy && doAgain(r), busy),
          lbdActionBtn("manual", `Entered in Xero by hand for ${name}`, () => !busy && confirm("Entered By Hand", [`Confirm you have entered the bill for ${name} in Xero yourself.`, `${name} will see it marked as processed.`], () => doHand(r), SxCheck), busy)
        ] })
      ] })
      : sending ? jsx("div", { className: "xrmsg", children: "Sending to Xero" })
      : String(r.text || "").trim() ? jsxs("label", { className: "input-field-label xrnt", children: ["Note", jsx("textarea", { className: "xin xtxt", readOnly: true, value: r.text })] })
      : null;
    return jsxs("div", { className: "lbd-item" + (open ? " xrexp" : ""), children: [
      jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": open, "aria-label": `Reimbursement from ${name}`, onClick: () => setSel(open ? "" : r.id), children: [
        lbdDateTile(r.date),
        jsx("span", { className: "lbd-row-text", children: jsx("span", { children: name }) }),
        jsx("span", { className: "lbd-row-note", style: { color: statusColour("submitted") }, children: statusLabel("submitted") }),
        lbdChevron()
      ] }),
      open ? jsx("div", { className: "xrmid", children: [mid, lbdErr(errs[r.id], "e")] }) : null
    ] }, r.id);
  };
  const waitBtns = (r) => {
    const name = preferredFull(r.by);
    const checking = r.status === "checking";
    const busy = busyId === r.id;
    const sending = checking && r.xero !== "missing" || fin === r.id;
    return jsxs("div", { className: "xrbtns", children: [
      lbdActionBtn("delete", `Delete receipt from ${name}`, () => !busy && doDelete(r), busy || sending),
      ...rcItems(r).map((it, i, arr) => lbdActionBtn("view", arr.length > 1 ? `View file ${i + 1} of ${arr.length}` : `View receipt from ${name}`, () => view(r, i), sending)),
      lbdCancelBtn(() => setSel("")),
      jsx("button", { type: "button", className: "abtn decline", "aria-label": `Decline reimbursement for ${name}`, disabled: busy || sending, onClick: () => { if (!busy) confirmNote("Decline Reimbursement", [`Decline the reimbursement for ${name}.`], (text) => doDecline(r, text), SxBan); }, children: "Decline" }),
      jsx("button", { type: "button", className: "abtn approve", "aria-label": `Approve reimbursement for ${name}`, disabled: busy || sending, onClick: () => { if (!busy) confirm("Reimbursement Processed", [`Confirm you have processed the reimbursement for ${name}.`, `The receipt will be sent to Xero as a bill and ${name} will see it marked as processed.`], () => doPaid(r), SxCheck); }, children: "Approve" })
    ] });
  };
  const selRec = waiting.find((r) => r.id === sel);
  const shown = selRec ? [selRec] : waiting;
  const groups = lbdMonthGroups(done, (r) => r.date);
  const effMon = openMon === null && groups.length ? groups[0].key : openMon;
  const histRow = (r) => {
    const d = parseISO(r.date);
    const t = String(r.fileName || "").split("|")[0].replace(/\.[A-Za-z0-9]{2,5}$/, "").replace(/(\d{2})(\d{2})$/, "$1:$2").match(/\d{1,2}:\d{2}/);
    return jsxs("div", { className: "lbd-item", children: [
      jsxs("div", { className: "lbd-row", children: [
        lbdDateTile(d),
        jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: isInc(r) ? "Incentive reimbursement" : "Reimbursement" }), jsx("small", { className: r.status === "declined" ? "late" : "", children: `${preferredFull(r.by)}${t ? ` at ${t[0]}` : ""}${r.status === "declined" ? ", Declined" : ""}` })] }),
        jsxs("span", { className: "lbd-row-tools", children: [...rcItems(r).map((it, i, arr) => lbdActionBtn("view", arr.length > 1 ? `View file ${i + 1} of ${arr.length}` : `View receipt from ${preferredFull(r.by)}`, () => view(r, i)))] })
      ] }),
      lbdErr(r.xero === "missing" && "Not seen in Xero. Press send to try again."),
      lbdErr(errs[r.id])
    ] }, r.id);
  };
  const monRow = (g) => lbdMonthRow(g, effMon === g.key, () => setOpenMon(effMon === g.key ? "" : g.key), "Receipt", histRow);
  const headCard = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Reimbursement Receipts", children: jsxs("div", { className: "card-heading", children: [
    jsxs("div", { className: "heading-label", children: [jsx(SxReceipt, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Reimbursement Receipts" }) })] }),
    adding ? null : jsx("button", { type: "button", className: "ibtn", "aria-label": "Add reimbursement", onClick: () => { setSel(""); setDone1(""); setAdding(true); }, children: jsx(SxPlus, { strokeWidth: 1.4 }) })
  ] }) });
  // The one subheader on show stays locked to the card, outside the scrolling list. With both Pending Requests and History showing, they scroll with the list.
  const pendHead = jsxs("h3", { className: "xh3", children: [jsx(SxReceipt, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true, style: { color: statusColour("submitted") } }), "Pending Requests"] }, "ph");
  const histHead = jsxs("h3", { className: "xh3 xsub", children: [lbdIco(SxCalCheck), "History"] }, "hh");
  const loneHead = waiting.length ? (selRec ? pendHead : null) : histHead;
  const recCard = jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Reimbursement Receipts", children: [
    loneHead,
    lbdErr(done1),
    jsx("div", { className: "xelist", children: [
      waiting.length && !selRec ? pendHead : null,
      waiting.length ? jsx("div", { className: "lbd-rows", children: shown.map(waitRow) }, "pr") : null,
      selRec || !waiting.length ? null : histHead,
      selRec ? null : groups.length ? jsx("div", { className: "lbd-rows", children: groups.map(monRow) }, "hr") : jsx("div", { className: "xempty", children: "Nothing has been reimbursed yet" }, "he")
    ] }),
    selRec ? waitBtns(selRec) : null
  ] });
  const dlg = ask ? lbdDialog({ title: ask.title, icon: ask.icon, lines: ask.lines, note: ask.note, noteValue: dnote, onNote: setDnote, onCancel: () => setAsk(null), onOk: () => ask.go(dnote) }) : null;
  // What was just added is read back at once, so it is in History without waiting for the next refresh.
  const added = (warning) => { setAdding(false); setDone1(warning); if (!PREVIEW_BYPASS_AUTH) profileApi("/api/receipt-records").then((d) => setRequests(d.receipts || []), () => {}); };
  return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: adding ? [headCard, jsx(SxReimbAdd, { onCancel: () => setAdding(false), onDone: added }, "add")] : [headCard, recCard, dlg] });
}

// End of Month: check a supplier statement PDF against the bills in Xero.
function SxEom() {
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState("");
  const pick = useRef(null);
  const [stOver, setStOver] = useState(false);
  const now = new Date();
  const pm = new Date(Date.UTC(now.getFullYear(), now.getMonth() - 1, 1));
  const month = `${pm.getUTCFullYear()}-${String(pm.getUTCMonth() + 1).padStart(2, "0")}`;
  const monthName = (ym) => /^\d{4}-\d{2}$/.test(String(ym || "")) ? `${MON_FULL[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}` : "";
  const dots = (iso) => fmtDMY(parseISO(String(iso || "").slice(0, 10)));
  const run = async (file) => {
    if (!file || busy) return;
    setBusy(true); setRes(null); setName(file.name);
    try {
      const buf = new Uint8Array(await file.arrayBuffer());
      let bin = "";
      for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
      if (PREVIEW_BYPASS_AUTH) setRes({ ok: true, supplier: "Samios", account: "10080", month, stmtTotal: 16388, xeroTotal: 16388, difference: 0, balanced: true, counts: { statement: 69, matched: 69, different: 0, missing: 0, notOnStatement: 0 }, different: [], missing: [], notOnStatement: [] });
      else setRes(await profileApi("/api/eom/check", { method: "POST", body: JSON.stringify({ pdf: btoa(bin) }) }) || { ok: false, error: "No answer." });
    } catch (e) { setRes({ ok: false, error: String(e && e.message || "That did not go through.").slice(0, 240) }); }
    setBusy(false);
  };
  const r = res;
  const stLines = r && r.ok && Array.isArray(r.lines) ? r.lines : [];
  const ap = r && r.ok && r.applied ? r.applied : null;
  const tag = (x) => `${x.credit ? "Credit " : ""}${x.number}`;
  const rowEl = (a, b, k, late) => jsxs("div", { className: "lbd-row", children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { className: late ? "late" : "", children: a }) }), jsx("span", { className: "lbd-row-value" + (late ? " late" : ""), children: b })] }, k);
  const appliedRows = [];
  if (ap) {
    if (ap.paid > 0.005) appliedRows.push(rowEl("Paid in Xero", fmtMoney(ap.paid), "ap"));
    (ap.elsewhere || []).forEach((e, k) => appliedRows.push(rowEl(`Credit ${e.credit}  ${dots(e.creditDate)}  to ${e.invoice}`, fmtMoney(e.amount), `ae${k}`)));
    const rest = Math.round((ap.credit - (ap.elsewhere || []).reduce((t, e) => t + e.amount, 0)) * 100) / 100;
    if (rest > 0.005) appliedRows.push(rowEl("Credit applied in Xero", fmtMoney(rest), "ac"));
  }
  const todo = stLines.filter((x) => x.match !== "matched");
  const done = stLines.filter((x) => x.match === "matched");
  const card = (cls, label, icon, title, children) => jsxs("section", { className: "surface lbd-blank-card " + cls, "aria-label": label, children: [jsxs("h3", { className: "xh3", children: [lbdIco(icon), title] }), children] });
  const headCard = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "End of Month", children: jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(I_CalendarCheck, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "End Of Month" }) })] }) }) });
  const upCard = card("xrin", "Statement", SxUpload, res && res.ok && res.supplier ? `${res.supplier} ${monthName(res.month)}` : "Check A Statement", jsxs(Fragment, { children: [
    jsxs("div", { className: stOver ? "lbd-drop over" : "lbd-drop", role: "button", tabIndex: 0, "aria-label": "Choose the statement PDF", onClick: () => { if (!busy && pick.current) pick.current.click(); }, onKeyDown: (e) => { if ((e.key === "Enter" || e.key === " ") && !busy && pick.current) { e.preventDefault(); pick.current.click(); } }, onDragOver: (e) => { e.preventDefault(); setStOver(true); }, onDragLeave: () => setStOver(false), onDrop: (e) => { e.preventDefault(); setStOver(false); const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; if (f) run(f); }, children: [
      jsxs("div", { children: [jsx("span", { children: busy ? "Checking against Xero" : name || "Choose the statement PDF to check" }), jsx("small", { children: "Drag and drop the statement PDF here" })] }),
      jsx(SxUpload, { strokeWidth: 1.2, absoluteStrokeWidth: true })
    ] }),
    jsx("input", { ref: pick, type: "file", accept: "application/pdf,.pdf", style: { display: "none" }, onChange: (e) => { const f = e.target.files && e.target.files[0]; e.target.value = ""; run(f); } })
  ] }));
  const errCard = r && (r.ok === false || r.error) ? card("xrin", "Result", SxX, "Needs Attention", lbdErr(String(r.error || "It did not go through."))) : null;
  const balCard = r && r.ok ? card("xrin", "Balance", SxCheck, r.balanced ? `Balanced, Account ${r.account || ""}` : `Out Of Balance, Account ${r.account || ""}`, jsxs("div", { className: "lbd-rows", children: [
    rowEl("Statement", fmtMoney(r.stmtTotal), "st"), rowEl("Xero", fmtMoney(r.xeroTotal), "xe"), rowEl("Difference", fmtMoney(r.difference), "d", !r.balanced),
    rowEl("Lines on the statement", String(r.counts.statement), "s"), rowEl("Matched", String(r.counts.matched), "m")
  ] })) : null;
  const appliedCard = appliedRows.length ? card("xrin", "Applied in Xero", SxCheck, "Applied In Xero", jsx("div", { className: "lbd-rows", children: appliedRows })) : null;
  const todoCard = todo.length ? card("xrin", "To Check", SxX, "To Check", jsx("div", { className: "lbd-rows", children: todo.map((x, k) => { const d = (r.different || []).find((y) => y.number === x.number && !!y.credit === !!x.credit); return rowEl(`${tag(x)}  ${dots(x.date)}`, d ? `${fmtMoney(x.amount)} vs Xero ${fmtMoney(d.xeroAmount)}` : `${fmtMoney(x.amount)} not in Xero`, k, true); }) })) : null;
  const notCard = r && r.ok && r.notOnStatement && r.notOnStatement.length ? card("xrin", "Not on Statement", SxX, "Not On Statement", jsx("div", { className: "lbd-rows", children: r.notOnStatement.map((x, k) => rowEl(`${tag(x)}${x.date ? `  ${dots(x.date)}` : ""}`, fmtMoney(x.total), k, true)) })) : null;
  const doneCard = done.length ? card("xrch", "Matched", SxCalCheck, "Matched", jsx("div", { className: "lbd-rows", children: done.map((x, k) => jsxs("div", { className: "lbd-row done", children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: `${tag(x)}  ${dots(x.date)}` }) }), jsx("span", { className: "lbd-row-value", children: fmtMoney(x.amount) })] }, k)) })) : null;
  return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: [headCard, upCard, errCard, balCard, appliedCard, todoCard, notCard, doneCard] });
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

// Expenses (the DFP weekly budget): loaded, saved and kept in step with other devices here, not in the core.
function useFinanceExpenses(active) {
  const [expenses, setExpenses] = useState(() => EXPENSES_SEED.map(expenseMigrate));
  const [amounts, setAmounts] = useState({});
  const [paid, setPaid] = useState({});
  const [settings, setSettings] = useState({ transfer: EXPENSE_WEEKLY_TRANSFER });
  const [loaded, setLoaded] = useState(false);
  const key = useRef("");
  const editAt = useRef(0);
  const canSave = !VIEW_AS;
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
  useLbdLive((live) => readBudget().then((st) => {
    if (!live()) return;
    if (st) {
      key.current = JSON.stringify([st.expenses, st.paid, st.amounts, st.settings]);
      apply(st);
    }
    setLoaded(true);
  }).catch(() => {}), { on: !PREVIEW_BYPASS_AUTH });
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
  useLbdLive((live) => readBudget().then((st) => {
    if (!live() || !st || Date.now() - editAt.current < 4000) return;
    const k = JSON.stringify([st.expenses, st.paid, st.amounts, st.settings]);
    if (k === key.current) return;
    key.current = k;
    apply(st);
  }).catch(() => {}), { every: 4000, on: !PREVIEW_BYPASS_AUTH && loaded && active, when: () => rsvFront() && Date.now() - editAt.current >= 4000 });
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
        const from = isoDate(w.start), to = isoDate(w.end);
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
    expenses, paid, amounts, closed: settings.closed || [],
    onToggle: (id) => { setPaid((prev) => ({ ...prev, [id]: !prev[id] })); },
    onClose: (iso, on) => setSettings((st) => { const c = new Set(st.closed || []); if (on) c.add(iso); else c.delete(iso); return { ...st, closed: [...c] }; }),
    onArchive: (id, iso) => setExpenses((list) => list.map((x) => x.id === id && iso ? { ...x, end: iso } : x)),
    onSave: (updated, isNew, occKey, tv) => { if (isNew) setExpenses((list) => [...list, updated]); else setExpenses((list) => list.map((x) => x.id === updated.id ? updated : x)); if (occKey && tv !== void 0) setAmounts((m) => { const n = { ...m }; if (tv == null) delete n[occKey]; else n[occKey] = tv; return n; }); }
  };
}

// Reimbursement receipts: read from the database here, not handed over by the core.
function useFinanceReceipts() {
  const [requests, setRequests] = useState([]);
  useLbdLive((live) => profileApi("/api/receipt-records").then((d) => {
    if (!live()) return;
    const mine = d.receipts || [];
    const ids = new Set(mine.map((x) => x.id));
    setRequests((list) => [...mine, ...list.filter((x) => !x.server && !ids.has(x.id))]);
  }, (e) => console.error("Receipt history load failed", e)), { every: 60000, on: !PREVIEW_BYPASS_AUTH });
  return { requests, setRequests };
}


// Timesheets: the director's weekly view of everyone's timesheets. One card per week for the people to be paid, each name opens that person's submitted timesheet as they see it, with the time and a half and double time figures. A submitted timesheet is approved from here.
const TS_STATE = { notsubmitted: "notstarted", pending: "submitted", approved: "approved", xerodraft: "draft" };
const TS_RANK = { pending: 0, xerodraft: 1, notsubmitted: 2, approved: 3 };

function useFinanceTimesheets(on) {
  const [data, setData] = useState({ status: "loading", active: [], why: "" });
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const load = () => timesheetApi.office().then(
    (d) => setData({ status: "ok", active: Array.isArray(d && d.active) ? d.active : [], why: "" }),
    (e) => setData((c) => ({ ...c, status: c.active.length ? "ok" : "failed", why: String(e && e.message || e).slice(0, 160) }))
  );
  useLbdLive(load, { every: 60000, on });
  const approve = async (id) => {
    setBusy(id);
    setError("");
    try { await timesheetApi.approve(id); } catch (e) { setError(String(e && e.message || e)); }
    await load();
    setBusy("");
  };
  // Submits a person's week for them, the same Submit they press on their own timesheet.
  const submitFor = async (email, week) => {
    setBusy(email);
    setError("");
    try { await profileApi("/api/timesheets/office-submit", { method: "POST", body: JSON.stringify({ email, week }) }); } catch (e) { setError(String(e && e.message || e)); }
    await load();
    setBusy("");
  };
  // Puts a submitted or approved week back to draft, in Reservoir and in Xero.
  const revert = async (email, week) => {
    setBusy(email);
    setError("");
    try { await profileApi("/api/timesheets/revert", { method: "POST", body: JSON.stringify({ email, week }) }); } catch (e) { setError(String(e && e.message || e)); }
    await load();
    setBusy("");
  };
  return { data, busy, error, onApprove: approve, onSubmitFor: submitFor, onRevert: revert };
}

function SxTimesheets({ data, busy, error, onApprove, onSubmitFor, onRevert }) {
  const [pick, setPick] = useState(null);
  const headCard = (label) => jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": label, children: jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(I_Clock, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: label }) })] }) }) });
  const rangeOf = (week) => { const m = parseISO(week); return `${fmtDMY(m)} to ${fmtDMY(addDays(m, 6))}`; };
  const found = pick ? (() => { const w = data.active.find((x) => x.week === pick.week); const c = w && w.cards.find((x) => (x.email || x.name) === pick.key); return c ? { w, c } : null; })() : null;
  if (found) {
    const { w, c } = found;
    const monday = parseISO(w.week);
    const clock = (m) => `${String(to12(Math.floor(m / 60) % 24).h12).padStart(2, "0")}:${String(m % 60).padStart(2, "0")} ${to12(Math.floor(m / 60) % 24).ampm.toUpperCase()}`;
    const days = [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const d = (c.days || [])[i] || {};
      const lv = d.leave && (Number(d.ord) || 0) + (Number(d.ot15) || 0) + (Number(d.ot2) || 0) === 0 ? d.leave : null;
      const ord = lv ? Number(lv.hours) || 0 : Number(d.ord) || 0, a = Number(d.ot15) || 0, b = Number(d.ot2) || 0;
      return { i, date: addDays(monday, i), ord, a, b, h: ord + a + b, leave: lv, entries: Array.isArray(d.entries) ? d.entries : [], brk: Number(d.breakMins) || 0 };
    });
    const sum = (from, to) => days.slice(from, to).reduce((t, d) => ({ ord: t.ord + d.ord, a: t.a + d.a, b: t.b + d.b }), { ord: 0, a: 0, b: 0 });
    const hasOt = days.some((d) => d.a > 0 || d.b > 0);
    const band = (x, key, title) => jsx("div", { className: "lbd-item xtot", children: jsxs("div", { className: "lbd-row", children: [
      jsxs("span", { className: "lbd-row-text", children: [jsx("span", { className: "xstat", children: title }), jsx("small", { className: "xtotfig", children: (hasOt ? [["Ordinary", x.ord], ["< 2 Hours", x.a], ["> 2 Hours", x.b]] : [["Ordinary", x.ord]]).flatMap(([l, v], i) => [i ? jsx("i", { className: "xdot", "aria-hidden": "true" }, "d" + i) : null, jsxs("span", { children: [l + " ", jsx("span", { className: "xfig", children: xeroHours(v) })] }, "t" + i)]) })] })
    ] }) }, key);
    const detail = (d) => d.leave ? (d.leave.type === "holiday" ? `Public holiday, ${d.leave.typeName}` : d.leave.type === "trade_school" ? d.leave.typeName : `${d.leave.typeName} approved`) : d.h <= 0 ? "No time yet" : d.entries.length ? d.entries.map((e) => String(e.id).startsWith("xero-") ? `${xeroHours((e.end - e.start - d.brk) / 60)} hrs` : `${clock(e.start)} to ${clock(e.end)}`).join(", ") + (d.brk > 0 ? `, ${d.brk} min break` : "") : "";
    const rows = [];
    days.forEach((d) => {
      if (d.i === 6 && d.h <= 0) return;
      rows.push(jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
        lbdDateTile(d.date),
        jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: DOW_FULL[d.date.getDay()] }), jsx("small", { children: detail(d) })] }),
        jsx("span", { className: "lbd-row-note", children: `${xeroHours(d.h)} hrs` })
      ] }) }, d.i));
    });
    rows.push(band(sum(0, 7), "tot-week", "Week Totals"));
    const total = Number(c.total) ? Number(c.total) + (Number(c.leaveHours) || 0) : days.reduce((t, d) => t + d.h, 0);
    const stamp = c.at ? new Date(c.at) : null;
    const stampText = stamp ? `${DOW_FULL[stamp.getDay()]}, ${fmtDMY(stamp)} at ${to12(stamp.getHours()).h12}:${String(stamp.getMinutes()).padStart(2, "0")} ${to12(stamp.getHours()).ampm.toUpperCase()}` : "";
    return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: [
      headCard(preferredFull(c.name)),
      jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Daily Hours", children: [
        jsxs("h3", { className: "xh3", children: [lbdIco(I_CalendarDays), rangeOf(w.week)] }),
        jsx("div", { className: "xelist lbd-rows", children: [
          jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
            jsxs("span", { className: "lbd-row-text", children: [jsx("span", { className: "xsubline", children: [statusLabel(TS_STATE[c.state]), stampText].filter(Boolean).join(" ") }), c.auto ? jsx("small", { children: c.auto }) : null] }),
            jsxs("span", { className: "lbd-row-note", children: [jsx("span", { className: "xfig", children: xeroHours(total) }), " hrs"] })
          ] }) }, "state"),
          ...rows,

        ] }),
        lbdErr(c.error),
        lbdErr(error),
        jsxs("div", { className: "xrbtns", children: [
          lbdCancelBtn(() => setPick(null), void 0, "Back"),
          c.revert ? lbdMainBtn("Revert To Draft", () => onRevert(c.email, w.week), !!busy || c.revert === "posted") : null,
          c.state === "pending" ? lbdMainBtn("Approve", () => onApprove(c.id), !!busy) : null,
          (c.state === "notsubmitted" || c.state === "xerodraft") && c.email && !String(c.id || "").startsWith("xero:") ? lbdMainBtn("Submit", () => onSubmitFor(c.email, w.week), !!busy) : null
        ] })
      ] })
    ] });
  }
  const loading = data.status === "loading";
  const row = (c, w) => jsx("div", { className: "lbd-item", children: jsxs("button", { type: "button", className: "lbd-row", "aria-label": `Open ${preferredFull(c.name)} timesheet`, onClick: () => setPick({ week: w.week, key: c.email || c.name }), children: [
    jsx("span", { className: "lbd-row-text", children: jsx("span", { children: preferredFull(c.name) }) }),
    c.state === "pending" || c.state === "approved" ? jsx("span", { className: "lbd-row-note xthrs", children: `${((Number(c.total) || 0) + (Number(c.leaveHours) || 0)).toFixed(2)} hrs` }) : null,
    jsx("span", { className: "lbd-row-note xtsts", style: { color: statusColour(TS_STATE[c.state]) }, children: statusLabel(TS_STATE[c.state]) }),
    lbdChevron()
  ] }) }, c.email || c.name);
  return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: [
    headCard("Team Timesheets"),
    loading ? jsx("section", { className: "surface lbd-blank-card", children: jsx("div", { className: "xempty", children: "Reading the team timesheets" }) }) : null,
    data.status === "failed" ? jsx("section", { className: "surface lbd-blank-card", children: jsx("div", { className: "xempty", children: `Could not read the team timesheets. ${data.why || ""}` }) }) : null,
    lbdErr(error),
    ...(() => {
      const GROUPS = [
        { title: "Submitted", icon: I_CircleCheck, colour: statusColour("submitted"), has: (c) => c.state === "pending" },
        { title: "Not Yet Submitted", icon: I_Circle, colour: statusColour("notstarted"), has: (c) => c.state !== "pending" && c.state !== "approved" },
        { title: "Approved Timesheets", icon: I_CircleCheck, colour: null, has: (c) => c.state === "approved" }
      ];
      const cards = data.active.map((w) => {
        const sorted = w.cards.slice().sort((a, b) => (TS_RANK[a.state] ?? 4) - (TS_RANK[b.state] ?? 4) || byShown(a, b));
        return { w, groups: GROUPS.map((g) => ({ g, rows: sorted.filter(g.has) })).filter((x) => x.rows.length) };
      });
      return cards.map((k, i) => jsxs("section", { className: "surface lbd-blank-card" + "", "aria-label": `Week ${rangeOf(k.w.week)}`, children: [
        jsxs("h3", { className: "xh3", children: [lbdIco(I_CalendarDays), rangeOf(k.w.week)] }),
        jsx("div", { className: "xelist", children: k.groups.flatMap((x, j) => [
          k.groups.length > 1 ? jsxs("h3", { className: "xh3 xsub", children: [jsx(x.g.icon, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true, style: x.g.colour ? { color: x.g.colour } : void 0 }), x.g.title] }, "h" + j) : null,
          jsx("div", { className: "lbd-rows", children: x.rows.map((c) => row(c, k.w)) }, "r" + j)
        ]) })
      ] }, k.w.week));
    })()
  ] });
}


function FinanceDashboard({ nav, bell, onAvatar, counts, onChanged }) {
  useFinanceTaskFigure();
  const [expOn, setExpOn] = useState(false);
  const expensesApi = useFinanceExpenses(expOn);
  const receiptsApi = useFinanceReceipts();
  const [fin, setFin] = useState(null);
  useLbdLive((live) => profileApi("/api/support/finstats").then((j) => { if (live()) setFin(j && j.ok ? j : { ok: false }); }).catch(() => { if (live()) setFin({ ok: false }); }), { every: 1800000, when: () => true });
  const [payOn, setPayOn] = useState(false);
  const [calOn, setCalOn] = useState(false);
  const [rcpOn, setRcpOn] = useState(false);
  const [tsOn, setTsOn] = useState(false);
  const timesheetsApi = useFinanceTimesheets(tsOn);
  const [eomOn, setEomOn] = useState(false);
  const [pay, setPay] = useState(null);
  useLbdLive((live) => profileApi("/api/support/payroll").then((j) => { if (live()) setPay(j && j.ok ? j : { ok: false }); }).catch(() => { if (live()) setPay({ ok: false }); }), { deps: [payOn] });
  const payHoldFn = useCheckHold();
  const tickPay = (r) => {
    if (!pay || !pay.run) return;
    const done = !r.done;
    if (done) payHoldFn.hold(r.id);
    setPay((p) => ({ ...p, rows: p.rows.map((x) => x.id === r.id ? { ...x, done } : x) }));
    profileApi("/api/support/payroll", { method: "POST", body: JSON.stringify({ run: pay.run.id, id: r.id, done }) }).catch(() => setPay((p) => ({ ...p, rows: p.rows.map((x) => x.id === r.id ? { ...x, done: !done } : x) })));
  };


  const tileGo = (v) => { setCalOn(false); setPayOn(v === "payroll"); setExpOn(v === "expenses"); setRcpOn(v === "financereceipts"); setEomOn(v === "financeeom"); setTsOn(v === "timesheets"); };
  const leftColumn = lbdLeftColumn({
    title: "Finance",
    tiles: [...PAYFIN_TILES.slice(0, 2), TIMESHEETS_TILE, PAYROLL_TILE, ...PAYFIN_TILES.slice(2)].map(([id, label, Icon, sub]) => { const n = counts && counts[id] || 0; return [label, Icon, id, { count: n, aria: `${label}, ${n} ${sub}` }]; }),
    active: payOn ? "payroll" : tsOn ? "timesheets" : expOn ? "expenses" : rcpOn ? "financereceipts" : eomOn ? "financeeom" : !calOn && !payOn && !expOn && !rcpOn && !eomOn && !tsOn ? "home" : null,
    onPick: tileGo,
    quick: [...SX_QUICK.map(([l, g, url]) => url ? jsxs("button", { type: "button", className: "tile", "aria-label": `${l}, opens in a new tab`, onClick: () => window.open(url, "_blank", "noopener,noreferrer"), children: sxIcon(g, "sx-icon finance-logo") }, l) : jsxs("button", { type: "button", className: "tile", children: [sxIcon(g), jsx("span", { children: l })] }, l)), LBD_BLANK_QUICK[0], lbdCalendarTile(calOn, () => { const next = !calOn; tileGo("home"); setCalOn(next); })]
  });
  const monthName = new Date().toLocaleString("en-AU", { month: "long" });
  const FD = fin && fin.ok ? fin : null;
  const expStats = (() => {
    const { expenses, paid, amounts } = expensesApi;
    const td = parseISO(todayISO());
    const amtOf = (e, d, key) => e.fixed === false ? (amounts[key] != null ? amounts[key] : d === e.due ? e.amount : null) : e.amount;
    const sumRange = (from, to, unpaidOnly) => { let t = 0; expenses.forEach((e) => expenseDates(e, from, to).forEach((d) => { const key = `${e.id}|${d}`; if (unpaidOnly && paid[key]) return; t += Number(amtOf(e, d, key)) || 0; })); return t; };
    const w = expenseWeeks(td).find((x) => td >= x.start && td <= x.end);
    const ms = new Date(td.getFullYear(), td.getMonth(), 1), me = new Date(td.getFullYear(), td.getMonth() + 1, 0);
    return { range: w ? fmtDMY(w.start) + " to " + fmtDMY(w.end) : "", weekTotal: w ? sumRange(w.start, w.end, false) : 0, weekLeft: w ? sumRange(w.start, w.end, true) : 0, monthLeft: sumRange(ms, me, true) };
  })();
  const bl = FD ? FD.bills : null;
  const xh = (I, t) => jsxs("h3", { className: "xh3", children: [lbdIco(I), t] });
  const supTop = FD && FD.topSuppliers ? FD.topSuppliers : [];
  const supTotal = FD && FD.supplierTotal != null ? FD.supplierTotal : null;
  const supRow = (i) => jsxs("div", { className: "compact-row", children: [jsx("span", { className: "finance-overview-label", children: supTop[i] ? [jsx("span", { className: "supplier-percent", children: supTotal ? String(Math.round(supTop[i].v / supTotal * 100)).padStart(2, "0") + "%" : "" }), supTop[i].name.trim().split(/\s+/)[0]] : "" }), jsx("span", { className: "finance-overview-value", children: fmtMoney(supTop[i] ? supTop[i].v : null, true) })] }, i);
  const supTotalRow = jsxs("div", { className: "compact-row", children: [jsx("span", { className: "finance-overview-label", children: "Total " + monthName }), jsx("span", { className: "finance-overview-value", children: fmtMoney(supTotal, true) })] }, "total");
  const supCard = jsxs("section", { className: "surface lbd-blank-card xoc supplier-invoices-card", "aria-label": "Supplier Invoices", children: [xh(I_FileText, "Supplier Invoices"), jsx("div", { className: "xag compact-rows", children: [supTotalRow, ...[0, 1, 2, 3].map(supRow)] })] });
  const billRow = (label, amt, marker, vcls) => jsxs("div", { className: "compact-row", children: [jsxs("span", { className: "finance-overview-label", children: [marker ? jsx(I_LineMarker, { className: "marker-line " + marker }) : null, label] }), jsx("span", { className: "finance-overview-value" + (vcls ? " " + vcls : ""), children: (fmtMoney(amt, true)) })] }, label);
  const billTot = bl && bl.total ? bl.total.v : null;
  const billCard = jsxs("section", { className: "surface lbd-blank-card xoc bills-to-pay-card", "aria-label": "Bills To Pay", children: [xh(I_Wl, "Bills To Pay"), jsxs("div", { className: "xbp compact-rows", children: [billRow("Total Bills", billTot), billRow(monthName, bl ? bl.month.v : null, "marker-muted-gray"), billRow("Overdue", bl ? bl.overdue.v : null, "marker-critical-red", "value-critical-red"), billRow("Due Today", bl ? bl.today.v : null, "marker-dfp-orange", "value-dfp-orange"), billRow("End Of Week", bl ? bl.week.v : null, "marker-chartreuse", "value-chartreuse")] })] });
  const expCard = jsxs("section", { className: "surface lbd-blank-card xoc expenses-card", "aria-label": "Expenses", children: [xh(I_Wl, "Expenses"), jsxs("div", { className: "xag compact-rows", children: [jsx("div", { className: "compact-row", children: jsx("span", { className: "finance-overview-label", children: expStats ? expStats.range : "" }) }), jsxs("div", { className: "compact-row", children: [jsx("span", { className: "finance-overview-label", children: "Week Total" }), jsx("span", { className: "finance-overview-value", children: (fmtMoney(expStats ? expStats.weekTotal : null, true)) })] }), jsxs("div", { className: "compact-row", children: [jsx("span", { className: "finance-overview-label", children: "Week Remaining" }), jsx("span", { className: "finance-overview-value value-accent", children: (fmtMoney(expStats ? expStats.weekLeft : null, true)) })] }), jsx("div", { className: "compact-row", children: jsx("div", { className: "xseg", children: Array.from({ length: 22 }, (_, i) => jsx("i", { className: expStats && expStats.weekTotal > 0 && i < Math.round(expStats.weekLeft / expStats.weekTotal * 22) ? "on" : "" }, i)) }) }), jsxs("div", { className: "compact-row", children: [jsx("span", { className: "finance-overview-label", children: monthName + " Remaining" }), jsx("span", { className: "finance-overview-value", children: (fmtMoney(expStats ? expStats.monthLeft : null, true)) })] })] })] });
  const accRows = [["Operating", "operating", "marker-chartreuse"], ["Expenses", "expenses", "marker-chartreuse"], ["Team Expenses", "team", "marker-chartreuse"], ["Annual Budgets", "budgets", "marker-dfp-orange"], ["Reserve", "reserve", "marker-critical-red"], ["Amex", "amex", "marker-critical-red"]];
  const accBal = FD && FD.accounts ? FD.accounts : {};
  const accCard = jsxs("section", { className: "surface lbd-blank-card xoc xacc dfp-accounts-card", "aria-label": "DFP Accounts", children: [xh(I_Landmark, "DFP Accounts"), jsx("div", { className: "dfp-accounts-grid", children: [accRows.slice(0, 3), accRows.slice(3)].map((col, c) => jsx("div", { className: "compact-rows", children: col.map(([l, k, m]) => jsxs("div", { className: "compact-row", children: [jsxs("span", { className: "finance-overview-label", children: [jsx(I_Marker, { className: m }), l] }), jsx("span", { className: "finance-overview-value", children: fmtMoney(accBal[k]) })] }, k)) }, c)) })] });
  const agedRows = [["0 to 27 Days", FD ? FD.aged.a.v : null, "status-bar-current", "marker-chartreuse", "value-chartreuse"], ["28 to 44 Days", FD ? FD.aged.b.v : null, "status-bar-due", "marker-dfp-orange", "value-dfp-orange"], ["> 45 Days", FD ? FD.aged.c.v : null, "status-bar-late", "marker-critical-red", "value-critical-red"]];
  const recRow = (label, amt, marker, vcls) => jsxs("div", { className: "compact-row", children: [jsxs("span", { className: "finance-overview-label", children: [marker ? jsx(I_DotMarker, { className: marker }) : null, label] }), jsx("span", { className: "finance-overview-value" + (vcls ? " " + vcls : ""), children: (fmtMoney(amt, true)) })] }, label);
  const recCard = jsxs("section", { className: "surface lbd-blank-card xoc receivables-card", "aria-label": "Receivables", children: [xh(I_Hg, "Receivables"), jsxs("div", { className: "xag compact-rows", children: [recRow("Total Receivables", FD ? FD.aged.a.v + FD.aged.b.v + FD.aged.c.v : null), jsx("div", { className: "compact-row", children: jsx("div", { className: "finance-overview-status-bar", children: agedRows.map(([l, v, c]) => jsx("i", { className: v == null ? "status-bar-empty" : c, style: { flex: (v > 0 ? v : 1) + " 1 0" } }, l)) }) }), ...agedRows.slice().reverse().map(([l, v, , m, vc]) => recRow(l, v, m, vc))] })] });
  const dmyOf = (iso) => String(iso || "").slice(0, 10).split("-").reverse().join(".");
  const payRows = pay && pay.ok && pay.rows ? pay.rows : [];
  const payEff = (r) => r.done && !payHoldFn.isHeld(r.id);
  const payNextRow = payRows.find((r) => !payEff(r));
  const payNextId = payNextRow ? payNextRow.id : null;
  const payToday = new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Melbourne" });
  const payLocked = !!(pay && pay.run && String(pay.run.paymentDate).slice(0, 10) > payToday);
  // When something here changes what is waiting (a pay row ticked, a reimbursement processed), the core reads the badges again so the menu line follows.
  const rcpWaiting = receiptsApi.requests.filter((r) => r.kind === "receipt" && r.receiptType === "reimbursement" && (r.status === "submitted" || r.status === "checking")).length;
  const waitKey = (lbdPayDue(pay) ? "p" : "") + rcpWaiting;
  const waitSeen = useRef(null);
  useEffect(() => {
    if (waitSeen.current !== null && waitSeen.current !== waitKey && onChanged) onChanged();
    waitSeen.current = waitKey;
  }, [waitKey]);
  const payPending = payRows.filter((r) => !payEff(r));
  const payPaid = payRows.filter((r) => payEff(r));
  const payRowEl = (r) => jsxs("div", { className: "lbd-row" + (payEff(r) ? " done" : (!payLocked && r.id === payNextId ? " next" : "")), children: [payLocked ? null : (r.done || r.id === payNextId) ? jsx("button", { type: "button", className: "xchk" + (r.done ? " on" : "") + (payLocked ? " lock" : ""), role: "checkbox", "aria-checked": r.done, "aria-disabled": payLocked, "aria-label": `Mark ${r.name} paid`, onClick: () => { if (!payLocked) tickPay(r); }, children: r.done ? jsx(I_Check, {}) : null }) : jsx("span", { className: "xchk xsp", "aria-hidden": "true" }), jsx("span", { className: "lbd-row-text", children: jsx("span", { children: r.name }) }), jsx("span", { className: "lbd-row-value", children: fmtMoney(Number(r.net || 0)) })] }, r.id);
  const payCard = jsxs("div", { className: "dates xf xovw xovt", children: [
    jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Payroll Details", children: jsxs("div", { className: "card-heading", children: [jsxs("div", { className: "heading-label", children: [jsx(I_Banknote, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Payroll Details" }) })] })] }) }),
    jsxs("section", { className: "surface lbd-blank-card payroll-tiles", "aria-label": "Payroll Tiles", children: [
      jsxs("h3", { className: "xh3", children: [lbdIco(I_CalendarDays), pay && pay.ok && pay.run && pay.run.periodStart && pay.run.periodEnd ? dmyOf(pay.run.periodStart) + " to " + dmyOf(pay.run.periodEnd) : "Payroll Week", pay && pay.ok && pay.run && (pay.run.filed || String(pay.run.paymentDate).slice(0, 10) !== payToday) ? jsx("span", { className: "xph" + (pay.run.filed ? " filed" : ""), children: pay.run.filed ? "Week Filed" : "New Week Posted" }) : null] }),
      pay && pay.ok && pay.run ? jsx("div", { className: "payroll-tile-row", children: [["Gross", pay.totals ? fmtMoney(Number(pay.totals.gross || 0)) : "\u2014"], ["PAYG", pay.totals ? fmtMoney(Number(pay.totals.tax || 0)) : "\u2014"], ["Super", pay.totals ? fmtMoney(Number(pay.totals.super || 0)) : "\u2014"], ["Net Pay", fmtMoney(Number(pay.total || 0))], ["Payment Date", (String(pay.run.paymentDate).slice(0, 10) === payToday ? "Today" : dmyOf(pay.run.paymentDate))]].map(([l, v]) => jsxs("div", { className: "payroll-tile", children: [jsx("span", { className: "payroll-tile-label", children: l }), jsx("span", { className: "payroll-tile-value" + (v === "Today" ? " xtoday" : ""), children: v })] }, l)) }) : null,
    ] }),
    jsxs("section", { className: "surface lbd-blank-card payroll-payments", "aria-label": "Payroll Payments", children: [
      xh(I_Banknote, "Payroll Payments"),
      pay == null ? jsx("h2", { className: "xempty", children: "Loading" }) : !pay.ok ? jsx("h2", { className: "xempty", children: "Payroll could not be read" }) : !pay.run ? jsx("h2", { className: "xempty", children: "No pay run stored yet" }) : jsxs("div", { className: "card-rows xtasklist", children: [
        jsx("div", { className: "lbd-rows", children: (payPending.length ? payPending : payPaid).map(payRowEl) }, "pp"),
        payPending.length && payPaid.length ? jsxs("h3", { className: "xh3 xsub", children: [jsx(I_CircleCheck, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true, style: { color: "var(--lbd-chartreuse)" } }), "Paid"] }, "ph") : null,
        payPending.length && payPaid.length ? jsx("div", { className: "lbd-rows", children: payPaid.map(payRowEl) }, "pd") : null
      ] }),
    ] })
  ] });
  const finStats = jsxs("div", { className: "dates xf xovw xovt", children: [
    jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Overview", children: jsxs("div", { className: "card-heading", children: [jsxs("div", { className: "heading-label", children: [jsx(I_Gauge, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Finance Overview" }) })] })] }) }),
    accCard,
    jsxs("div", { className: "xovg", children: [recCard, billCard, expCard, supCard] })
  ] });
  return lbdComponentPage({
    cls: "fin", css: FIN_CSS, nav, bell, onAvatar, self: CID.finance,
    left: leftColumn,
    right: calOn ? jsx(LbdCalendar, {}) : payOn ? payCard : tsOn ? jsx(SxTimesheets, { ...timesheetsApi }) : expOn ? jsx(SxExpenses, { ...expensesApi }) : rcpOn ? jsx(SxReceipts, { ...receiptsApi }) : eomOn ? jsx(SxEom, {}) : finStats
  });
}

Object.assign(RSV, { FinanceDashboard });
