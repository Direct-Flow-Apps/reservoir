// sinajee-PayrollFinance-2026.12.15-v4
// log sinajee-PayrollFinance-2026.12.15-v4: Receipts: delete works from the Pending Requests card
// log sinajee-PayrollFinance-2026.12.15-v3: Receipts: note box, disabled buttons while sending, Reimbursement Complete, decline reason in history, chevron
// log sinajee-PayrollFinance-2026.12.15-v2: Receipts: Pending Requests, Processed button, decline note, history eye only, empty state
// log sinajee-PayrollFinance-2026.12.15-v1: Expenses closed weeks and remaining, Finance Tasks daily filter and order, expense archive, monthly tasks next business day
// log sinajee-PayrollFinance-2026.12.14-v3: Expenses: Weekly Expenses header, Active Weeks, remaining on current week only, close week asks before ticking, checkbox 20px
// log sinajee-PayrollFinance-2026.12.14-v2: Expenses in right column as expanding weeks, global checkbox half second, Payroll circle dollar icon, tile amounts aligned right
// log sinajee-PayrollFinance-2026.12.14-v1: Leave shows on the office timesheet and leave history says Processed, Bills To Pay leaves out expenses
// log sinajee-PayrollFinance-2026.12.13-v3: Finance: tiles two rows of three, Invoices and Credits removed, finance task storage and Expense Transfer, overview order, 30 minute refresh
// log sinajee-PayrollFinance-2026.12.13-v2: changed
// log sinajee-PayrollFinance-2026.12.13-v1: Sandbox merge: live's optional expense End Date added to the new Expenses screen and the add and edit form
// log sinajee-PayrollFinance-2026.12.09-v1: Invoices history back to invoices only, credits stay in their own tile
// log sinajee-PayrollFinance-2026.12.08-v1: End of Month Xero planned date button, EOM Date tile removed
// log sinajee-PayrollFinance-2026.12.07-v3: Labour report tile on the Business home screen, Worker w455
// log sinajee-PayrollFinance-2026.12.07-v2: Expense lines with no amount are variable so the Xero bills fill them
// Payroll and Finance: payroll, expenses, receipts, invoices
import { createPortal as rxCreatePortal } from "react-dom";
import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, Fragment } from "react";
import { ArrowUpDown as L_Sort, RefreshCw as L_Refresh, ShieldAlert as L_ShieldAlert, ShieldCheck as L_ShieldCheck, LockOpen as L_LockOpen, FolderPlus as L_FolderPlus, FolderOutput as L_FolderOut, CheckCheck as L_CheckCheck, MailX as L_MailX, Folder as L_Folder, FolderOpen as L_FolderOpen, HardDrive as L_HardDrive, File as L_File, Send as L_SendPlane, Reply as L_Reply, ReplyAll as L_ReplyAll, Forward as L_Forward, FolderInput as L_FolderInput, Archive as L_Archive, ArchiveRestore as L_ArchiveRestore, Settings as L_Cog, Flag as L_Flag, Tag as L_Tag, Contact as L_Contact, Camera as L_Camera, Download as L_Download, ChevronUp as L_ChevronUp, ChevronDown as L_ChevronDown, Check as L_Check, ChevronsUpDown as L_ChevronsUpDown, ChevronsDown as L_ChevronsDown, ChevronsLeft as L_ChevronsLeft, ChevronsRight as L_ChevronsRight, ChevronsUp as L_ChevronsUp, Search as L_Search, CloudUpload as L_CloudUpload, FolderCheck as L_FolderCheck, CalendarDays as L_CalendarDays, Clock as L_Clock, Zap as L_Zap, ExternalLink as L_ExternalLink, ReceiptText as L_ReceiptText, FileText as L_FileText, ListTodo as L_ListTodo, SquarePlus as L_SquarePlus, Share2 as L_Share2, Upload as L_Upload, Volume2 as L_Volume2, Pause as L_Pause, Square as L_Stop, Play as L_Play, ChevronLeft as L_ChevronLeft, ChevronRight as L_ChevronRight, BellOff as L_BellOff, StickyNote as L_StickyNote, FlagOff as L_FlagOff, Plus as L_Plus, Paperclip as L_Paperclip, Save as L_Save, Bold as L_Bold, Link2 as L_Link2, Pencil as L_Pencil, Trash2 as L_Trash2, LogOut as L_LogOut, Menu as L_Menu, Minus as L_Minus, X as L_X, Italic as L_Italic, Underline as L_Underline, Strikethrough as L_Strike, List as L_List, ListOrdered as L_ListOrdered, IndentIncrease as L_IndentIn, IndentDecrease as L_IndentOut, Palette as L_Palette, Highlighter as L_Highlighter, AlignLeft as L_AlignL, AlignCenter as L_AlignC, AlignRight as L_AlignR, RemoveFormatting as L_ClearFmt, Sparkles as L_Sparkles, Blocks as L_Blocks, Shovel as L_Shovel, FlaskConical as L_Flask, Box as L_Box } from "lucide-react";
import { ACCESS, ALLER_FONT, ActionRow, BsArrowRepeat, BsCalendarCheck, BsCheck, BsCopy, BsEye, BsFilePdf, BsGraphUpArrow, BsPencilSquare, BsArchiveI, BsTrash3, BsXCircleFill, C, CARD_HEIGHTS, CARD_RADIUS, CARD_ROW_HEIGHT, CARD_SPACE, CARD_TEXT, CHECKBOX, CHROME, COL_12, COMPANY, ChevronsLeft, ChevronsRight, CloudBackup, CloudUpload, DANGER_RED, DIALOG, DIV, DOC_VIEW, DOW_FULL, DialogFrame, Download, EDGE, EditField, ExpenseCheck, FLEET_API_URL, FONT, Field, FileText, FolderCheck, ICON, IconButton, InfoRow, LIFT_SHADOW, MON_FULL, NOT_RECORDED, OVERLAY, PAGE_BODY, PAGE_BODY_SCROLL, PDF_FLOAT, PEOPLE_FINANCE_TILES, PREVIEW_BYPASS_AUTH, PeopleTiles, RADIUS, ROW, RXD, RXD_FIN_ACCENT, RXD_GAP, RXD_SHADOW, RXD_TP_DAYS, RXD_TS_PILL, RxDAccentCtx, RxDCard, RxDFRow, RxDFSplit, RxDGrid, RxDHead, RxDLabel, RxDPage, RxDSend, RxDTpHero, RxDTpLine, RxDTpNote, RxDTpRow, RxDTpShell, RxDTpTile, RxDTpTotals, RxDTrash, RxDTsNote, RxDTsPill, SCREEN_COL, SEED_USER_NAME, SIGNED_IN_AS, SectionDivider, SelectInput, SentNote, ServiceConfirm, TYPE, TopBar, Upload, VIEW_AS, ViewCard, WEIGHT, X, addDays, buildReceiptRecord, byShown, cardStyle, fmtDMY, fmtMoney, fmtStamp, formCard, getApiToken, joinedCard, jsx, jsxs, keyOf, mondayOf, nextPayday, openReceipt, parseISO, payDay, pickFile, polFetch, preferredFull, profileApi, rcItems, rcMonthCards, receiptSendXeroAll, receiptStatusSave, rowOf, savePayslipPdf, shortFundName, staffShown, to12, todayISO, useDesktop, useReceiptFiles, useXeroStaff, xeroFail, xeroHours } from "./sinajee-Core.jsx";
import { RSV, CHECK_HOLD_MS } from "./sinajee-Core.jsx";
import { Check as SxCheck, X as SxX, Plus as SxPlus, Pencil as SxPencil, Trash2 as SxTrash, Archive as SxArchive, Send as SxPlane, Wallet as SxWallet, CalendarDays as SxCal, CalendarCheck as SxCalCheck, ChevronDown as SxChev, Eye as SxEye, Receipt as SxReceipt, RefreshCw as SxRefresh } from "lucide-react";




function paySlipHistory() {
  const now = new Date();
  let monday = addDays(mondayOf(now), -7);
  while (payDay(monday) > now) monday = addDays(monday, -7);
  const slips = [];
  for (let i = 0; i < 52; i++) {
    const m = addDays(monday, -7 * i);
    slips.push({ key: keyOf(m), monday: m, paid: payDay(m), net: i === 0 ? 1711 : 1541 });
  }
  return slips;
}

var FY_NUM = (n) => Number(n || 0).toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// The financial year stats page: pay totals, hours and paid days off for one year (1 July to 30 June). A year still running says so.
function FinancialYearStats({ f, onBack, embedded }) {
  const sofar = f.closed ? "" : " So Far";
  const row = (label, value, i) => jsx(InfoRow, { compact: true, first: i === 0, label, value }, label);
  const pay = [
    row("Gross Pay", fmtMoney(f.gross), 0), row("Tax Withheld", fmtMoney(f.tax), 1), row("Net Pay", fmtMoney(f.net), 2), row("Super Paid", fmtMoney(f.super), 3),
    row("Pays", String(f.runs), 4), row("First Paid", fmtDMY(parseISO(f.firstPaid)), 5), row(f.closed ? "Final Paid" : "Last Paid", fmtDMY(parseISO(f.lastPaid)), 6),
    row("Total Hours Worked", FY_NUM(f.worked), 7)
  ];
  if (!embedded) {
    return jsxs(RxDPage, { onBack, headline: "Financial\n*Year*", children: [
      jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: `${RXD_GAP}px 18px ${RXD_GAP}px 18px`, backgroundColor: RXD.blue, boxShadow: RXD_SHADOW, fontFamily: ALLER_FONT, boxSizing: "border-box" }, children: [
        jsx("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, bottom: 0, width: 8, backgroundColor: RXD.spareGreen } }),
        jsxs("div", { style: { position: "relative" }, children: [
          jsx(RxDLabel, { color: RXD.pale, children: "Financial Year" }),
          jsx(RxDHead, { text: f.closed ? `${f.label}` : `${f.label} *So Far*`, accent: RXD.white, color: RXD.white, size: 18, style: { marginTop: 6 } })
        ] }),
        jsxs("div", { style: { position: "relative", display: "flex", alignItems: "baseline", gap: 8, margin: "18px 0 6px" }, children: [
          jsx("span", { style: { fontWeight: 400, fontSize: 44, lineHeight: 1, letterSpacing: "-0.04em", color: RXD.white }, children: fmtMoney(f.net) })
        ] }),
        jsx("div", { style: { position: "relative", fontSize: 14, color: RXD.pale, lineHeight: 1.25 }, children: "Net Pay" })
      ] }),
      jsx(RxDCard, { ruleColor: RXD.spareGreen, accentColor: RXD.spareGreen, label: "Financial Year", headline: "Pay *Summary*", children: jsx("div", { style: { display: "flex", flexDirection: "column", gap: RXD_GAP }, children: [jsx(RxDFSplit, { first: true, cells: [{ label: "Gross Pay", value: fmtMoney(f.gross) }, { label: "Net Pay", value: fmtMoney(f.net) }] }, "r1"), jsx(RxDFSplit, { cells: [{ label: "Tax Withheld", value: fmtMoney(f.tax) }, { label: "Super Paid", value: fmtMoney(f.super) }] }, "r2")] }) }, "fypay"),
      jsx(RxDCard, { ruleColor: RXD.spareGreen, accentColor: RXD.spareGreen, label: "Financial Year", headline: "Pay *Dates*", children: jsx("div", { style: { display: "flex", flexDirection: "column", gap: RXD_GAP }, children: [jsx(RxDFSplit, { first: true, cells: [{ label: "First Paid", value: fmtDMY(parseISO(f.firstPaid)) }, { label: f.closed ? "Final Paid" : "Last Paid", value: fmtDMY(parseISO(f.lastPaid)) }] }, "r1"), jsx(RxDFSplit, { cells: [{ label: "Pays", value: String(f.runs) }, { label: "Total Hours Worked", value: FY_NUM(f.worked) }] }, "r2")] }) }, "fydates")
    ] });
  }
  return jsxs("div", { style: embedded ? void 0 : SCREEN_COL, children: [
    embedded ? null : jsx(TopBar, { title: `Financial Year ${f.label}`, onBack }),
    jsxs("div", { style: { padding: embedded ? "0 16px 24px" : "16px 16px 24px", display: "flex", flexDirection: "column", gap: CARD_SPACE.gap, flexGrow: 1, overflowY: embedded ? "visible" : "auto" }, children: [
      embedded ? jsx(CardLines, { ariaLabel: "Back to payslips", onClick: onBack, lines: [{ text: `Financial Year ${f.label}${sofar}`, bold: true, color: C.orange }, { text: "Tap to go back to payslips" }], right: jsx(ChevronsLeft, { strokeWidth: ICON.stroke, size: ICON.size, style: { flexShrink: 0 } }) }) : null,
      jsxs("div", { style: COL_12, children: [jsx(SectionDivider, { label: `${f.label} Summary${sofar}` }), jsx(ViewCard, { children: pay })] })
    ] })
  ] });
}

function PayDaysHero() {
  const today0 = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()).getTime();

        const nd = nextPayday();
        const isToday = nd.getTime() === today0;
        return jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: `${RXD_GAP}px 18px ${RXD_GAP}px 18px`, backgroundColor: RXD.blue, boxShadow: RXD_SHADOW, fontFamily: ALLER_FONT, boxSizing: "border-box" }, children: [
          jsx("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, bottom: 0, width: 8, backgroundColor: RXD.orange } }),
          jsxs("div", { style: { position: "relative" }, children: [
            jsx(RxDLabel, { color: RXD.pale, children: "Pay Days" }),
            jsx(RxDHead, { text: "Next *Payday*", accent: RXD.orange, color: RXD.white, size: 18, style: { marginTop: 6 } })
          ] }),
          jsxs("div", { style: { position: "relative", display: "flex", alignItems: "baseline", gap: 8, margin: "18px 0 6px" }, children: [
            jsx("span", { style: { fontWeight: 400, fontSize: isToday ? 56 : 80, lineHeight: 1, letterSpacing: "-0.06em", color: RXD.white }, children: isToday ? "Today" : `${String(nd.getDate()).padStart(2, "0")}.${String(nd.getMonth() + 1).padStart(2, "0")}` })
          ] }),
          jsxs("div", { style: { position: "relative", fontSize: 14, color: RXD.pale, lineHeight: 1.25 }, children: "Paydays every Thursday" })
        ] });
      }

function PayslipList({ onBack, onReport, onOpen, employeeId, embedded, jobTitle }) {
  const [openSlip, setOpenSlip] = useState(null);
  const [state, setState] = useState({ status: "loading", slips: [], why: "", partial: false });
  const [fySel, setFySel] = useState(null);
    const [reported, setReported] = useState(false);
  useEffect(() => {
    let alive = true;
    if (PREVIEW_BYPASS_AUTH) {
      setState({ status: "ok", slips: paySlipHistory().map((s) => ({ id: s.key, start: s.monday, end: addDays(s.monday, 6), paid: s.paid, net: s.net })), why: "", fyHours: [{ label: "2025/2026", worked: 1832.5, leave: 152, runs: 52 }], fyStats: [{ fy: "2026", label: "2026/2027", closed: false, runs: 17, firstPaid: "2026-07-02", lastPaid: "2026-10-22", gross: 31200, tax: 6400, super: 3744, net: 24800, worked: 695, leave: [{ label: "Annual Leave", days: 1, hours: 8 }], leaveHours: 8, bookedDays: 1, dayHours: 8 }, { fy: "2025", label: "2025/2026", closed: true, runs: 52, firstPaid: "2025-07-03", lastPaid: "2026-06-25", gross: 98100, tax: 21300, super: 11772, net: 76800, worked: 1832.5, leave: [{ label: "Annual Leave", days: 20, hours: 160 }, { label: "Personal/Carer's Leave", days: 5, hours: 40 }, { label: "Injury Leave", days: 4, hours: 32 }], leaveHours: 232, bookedDays: 0, dayHours: 8 }] });;
      return void 0;
    }
    (async () => {
      try {
        const token = await getApiToken();
        const res = await fetch(`${FLEET_API_URL}${employeeId ? `/api/dfp/payslips/for/${encodeURIComponent(employeeId)}` : "/api/xero/payslips"}`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error(xeroFail(res, await res.text()));
        const data = await res.json();
        if (!alive) return;
        if (data.found) setState({ status: "ok", slips: (data.slips || []).map((x) => ({ id: x.id, start: parseISO(x.start), end: parseISO(x.end), paid: parseISO(x.paid), net: x.net, filed: x.filed !== false })), why: "", partial: data.partial === true, fyHours: Array.isArray(data.fyHours) ? data.fyHours : [], fyStats: Array.isArray(data.fyStats) ? data.fyStats : [] });
        else setState({ status: "failed", slips: [], why: data.reason || "No matching Xero record" });
      } catch (e) {
        if (alive) setState({ status: "failed", slips: [], why: String(e && e.message || e).slice(0, 200) });
      }
    })();
    return () => {
      alive = false;
    };
  }, []);
  if (state.status !== "ok" && embedded) return jsx("div", { style: { padding: "0 16px" }, children: jsx(ViewCard, { children: [jsx(InfoRow, { compact: true, first: true, label: "Payslips", value: state.status === "loading" ? "Loading" : state.why || NOT_RECORDED }, "pm")] }) });
  if (state.status !== "ok") return jsx(ProfileMessage, { title: "Payslips", what: "payslips", headline: !embedded && !employeeId ? "Payslip\n*History*" : void 0, why: state.why, loading: state.status === "loading", reported, onReport: () => {
    onReport && onReport(`Payslips could not be retrieved from Xero. ${state.why || "No reason given"}`);
    setReported(true);
  }, onBack });
  const groups = [];
  const nextPay = state.slips.filter((s) => s.filed === false);
  if (nextPay.length) groups.push({ label: "Next Pay", items: nextPay });
  state.slips.filter((s) => s.filed !== false).forEach((s) => {
    const label = `${MON_FULL[s.paid.getMonth()]} ${s.paid.getFullYear()}`;
    const last = groups[groups.length - 1];
    if (last && last.label === label) last.items.push(s);
    else groups.push({ label, items: [s] });
  });
  const range = (s) => `${fmtDMY(s.start)} to ${fmtDMY(s.end)}`;
  const fyCard = (f) => jsx(CardLines, {
    ariaLabel: `Financial Year ${f.label}`,
    onClick: () => setFySel(f.fy),
    lines: [{ text: f.closed ? `Financial Year ${f.label}` : `Financial Year ${f.label}, So Far`, bold: true, color: C.orange }],
    right: jsx(ChevronsRight, { strokeWidth: ICON.stroke, size: ICON.size, style: { flexShrink: 0 } })
  }, `fy${f.fy}`);
  // A finished year sits at the top of the June it ended in, as the last card of that tax year.
  (state.fyStats || []).filter((f) => f.closed).forEach((f) => {
    const g = groups.find((x) => x.label === `June ${Number(f.fy) + 1}`);
    if (g) groups.splice(groups.indexOf(g), 0, { label: `fy${f.fy}`, fyOnly: f });
  });
  const picked = fySel && (state.fyStats || []).find((f) => f.fy === fySel);
  if (picked) return jsx(FinancialYearStats, { f: picked, embedded, onBack: () => setFySel(null) });
  if (!embedded && !employeeId) {
    const body = { display: "flex", flexDirection: "column", gap: RXD_GAP };
    const slipRow = (s, i) => s.fyCard ? jsx(RxDFRow, { first: i === 0, label: "Financial Year", value: s.fyCard.closed ? s.fyCard.label : `${s.fyCard.label}, So Far`, onOpen: () => setFySel(s.fyCard.fy) }, `fy${s.fyCard.fy}`) : jsx(RxDFRow, { first: i === 0, label: `${s.filed === false ? "Due" : "Paid"} ${fmtDMY(s.paid)}`, value: `Total Pay ${s.net === null || s.net === void 0 ? NOT_RECORDED : fmtMoney(s.net)}`, note: range(s), onOpen: () => setOpenSlip(s.id) }, s.id);
    const today0 = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()).getTime();
    return jsxs("div", { style: { position: "relative", flexGrow: 1, display: "flex", flexDirection: "column", minHeight: 0 }, children: [openSlip && jsx(PayslipFloat, { id: openSlip, jobTitle, onClose: () => setOpenSlip(null) }), jsxs(RxDPage, { onBack, headline: "Payslip\n*History*", children: [
      jsx(PayDaysHero, {}, "paydays"),
      state.slips.length === 0 && jsx(RxDCard, { label: "Payslips", headline: "No *Payslips*", children: jsx("div", { style: { fontFamily: ALLER_FONT, fontSize: 14, color: RXD.ink }, children: "No Payslips Yet" }) }, "none"),
      ...(state.fyStats || []).filter((f) => !f.closed).map((f) => jsx(RxDCard, { ruleColor: RXD.spareGreen, accentColor: RXD.spareGreen, label: "Financial Year", headline: `*${f.label}* So Far`, corner: jsx(RxDTpTile, { Icon: BsEye, bg: RXD.ink, onClick: () => setFySel(f.fy), aria: `Financial Year ${f.label}` }) }, `fytop${f.fy}`)),
      ...groups.map((g) => {
        if (g.fyOnly) return jsx(RxDCard, { ruleColor: RXD.spareGreen, accentColor: RXD.spareGreen, label: "Financial Year", headline: `*${g.fyOnly.label}*`, corner: jsx(RxDTpTile, { Icon: BsEye, bg: RXD.ink, onClick: () => setFySel(g.fyOnly.fy), aria: `Financial Year ${g.fyOnly.label}` }) }, `fyc${g.fyOnly.fy}`);
        const w = g.label.split(" ");
        return jsx(RxDCard, { label: g.label === "Next Pay" ? "Payslips" : "Paid", headline: g.label === "Next Pay" ? "Next *Pay*" : `${w[0]} *${w[1]}*`, children: jsx("div", { style: body, children: g.items.map(slipRow) }) }, g.label);
      })
    ] })] });
  }
  return jsxs("div", { style: SCREEN_COL, children: [
    embedded ? null : jsx(TopBar, { title: "Payslip History", onBack }),
    jsx("div", { style: { padding: embedded ? "0 16px 24px" : "16px 16px 24px", display: "flex", flexDirection: "column", gap: CARD_SPACE.gap, flexGrow: 1, overflowY: embedded ? "visible" : "auto" }, children: [
      state.slips.length === 0 && jsx(ViewCard, { children: [jsx(InfoRow, { compact: true, first: true, label: "Payslips", value: "No Payslips Yet" }, "none")] }),
      ...(state.fyStats || []).filter((f) => !f.closed).map((f) => jsx("div", { style: COL_12, children: fyCard(f) }, `fytop${f.fy}`)),
      ...groups.map((g) => g.fyOnly ? jsx("div", { style: COL_12, children: fyCard(g.fyOnly) }, g.label) : jsxs("div", { style: COL_12, children: [
        jsx(SectionDivider, { label: g.label }),
        ...g.items.map((s) => s.fyCard ? fyCard(s.fyCard) : jsx(CardLines, {
          ariaLabel: range(s),
          onClick: () => onOpen && onOpen(s.id),
          lines: [{ text: `${s.filed === false ? "Due" : "Paid"} ${fmtDMY(s.paid)}`, bold: true, after: `, Total Pay ${s.net === null || s.net === void 0 ? NOT_RECORDED : fmtMoney(s.net)}` }, { text: range(s) }],
          right: jsx(BsEye, { strokeWidth: ICON.stroke, size: ICON.size, color: ICON.accent, style: { flexShrink: 0 } })
        }, s.id))
      ] }, g.label))
    ] })
  ] });
}

// The payslip as a real A4 PDF, drawn at A4 size in millimetres. Opened for viewing like a policy, never through a print dialog.
// The Direct Flow Plumbing main logo (wordmark). A logo uploaded on the Development tab, Files card, replaces it on every payslip.
var PAYSLIP_LOGO_SRC = "data:image/png;base64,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";

var logoFormat = (src) => /^data:image\/jpe?g/i.test(String(src || "")) ? "JPEG" : "PNG";

// The employee address over two lines: street first, then suburb, state and postcode.
function addrLines(a) {
  const parts = String(a || "").split(",").map((x) => x.trim()).filter(Boolean);
  if (parts.length < 2) return parts;
  return [parts.slice(0, -1).join(", "), parts[parts.length - 1]];
}

var BASIS_LABEL = { FULLTIME: "Full Time", PARTTIME: "Part Time", CASUAL: "Casual", LABOURHIRE: "Labour Hire" };

// Employment Details: job title and employment basis on the first line, pay frequency on the second.
function employmentLines(emp) {
  const first = [emp.jobTitle || "", BASIS_LABEL[emp.employmentType] || ""].filter(Boolean).join(", ");
  return [first, emp.frequency ? `Paid ${String(emp.frequency).toLowerCase()}` : ""].filter(Boolean);
}

function superFundLine(sup) {
  const name = shortFundName(sup && sup.fund);
  return [name || NOT_RECORDED, sup && sup.member ? String(sup.member).trim() : ""].filter(Boolean).join(" - ");
}

// jsPDF is loaded only when a payslip is opened, so the rest of the app loads (and previews) without it.
var jsPDFClass = null;

async function loadJsPDF() {
  if (!jsPDFClass) {
    const m = await import("jspdf");
    jsPDFClass = m.jsPDF || m.default;
  }
  return jsPDFClass;
}

function makePayslipPdf(p) {
  const doc = new jsPDFClass({ unit: "mm", format: "a4", orientation: "portrait" });
  const L = 12, W = 186, R = L + W;
  const INK = "#2b2b2b", DARK = "#434343", MID = "#636363", ORANGE = "#F36C34", RULE = "#d6d5d1", FILL = C.well;
  const e = p.employer || {};
  const emp = p.employee || {};
  const sup = p.super || {};
  const bank = p.bank || {};
  const ytd = p.ytd || {};
  const m = (n) => fmtMoney(Number(n) || 0);
  const mx = (n) => n === null || n === undefined ? NOT_RECORDED : m(n);
  const d = (iso) => iso ? fmtDMY(parseISO(iso)) : NOT_RECORDED;
  const y = (k) => ytd.complete === false ? "Not Complete" : m(ytd[k]);
  const txtc = (hex) => doc.setTextColor(hex);
  const put = (t, x, yy, o = {}) => {
    doc.setFont("helvetica", o.bold ? "bold" : "normal");
    doc.setFontSize(o.size || 10);
    txtc(o.color || INK);
    doc.text(String(t), x, yy, { align: o.align || "left", baseline: "alphabetic" });
  };
  const wrap = (t, w, size, bold) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    return doc.splitTextToSize(String(t), w);
  };
  const hline = (yy, x1, x2, hex, wd) => { doc.setDrawColor(hex || RULE); doc.setLineWidth(wd || 0.25); doc.line(x1, yy, x2, yy); };
  const boxAt = (x, yy, w, h, fill) => { doc.setDrawColor(RULE); doc.setLineWidth(0.25); if (fill) { doc.setFillColor(fill); doc.rect(x, yy, w, h, "FD"); } else doc.rect(x, yy, w, h); };
  // Logo, employee name and address on the left
  const logoSrc = p.logo || PAYSLIP_LOGO_SRC;
  let logoW = 26, logoH = 26;
  try { const ip = doc.getImageProperties(logoSrc); const k = Math.min(62 / ip.width, 26 / ip.height); logoW = ip.width * k; logoH = ip.height * k; } catch (err) { /* keep square */ }
  try { doc.addImage(logoSrc, logoFormat(logoSrc), L, 12, logoW, logoH); } catch (err) { /* no logo */ }
  put(emp.name || NOT_RECORDED, L, 52, { bold: true, size: 14 });
  addrLines(emp.address).forEach((t, i) => put(t, L, 58 + i * 5, { size: 10 }));
  // Paid By and Employment Details on the right
  const bx = 106, bw = R - bx;
  const paidLines = [].concat(wrap(e.name || "", bw - 8, 10), wrap(e.address || "", bw - 8, 10), e.abn ? [`ABN ${e.abn}`] : []);
  const paidH = 12 + paidLines.length * 5;
  boxAt(bx, 12, bw, paidH);
  put("Paid By", bx + 4, 18, { bold: true, size: 9, color: DARK });
  paidLines.forEach((t, i) => put(t, bx + 4, 24 + i * 5));
  const empLines = employmentLines(emp);
  const ey = 12 + paidH + 3;
  const empH = 12 + Math.max(1, empLines.length) * 5;
  boxAt(bx, ey, bw, empH);
  put("Employment Details", bx + 4, ey + 6, { bold: true, size: 9, color: DARK });
  empLines.forEach((t, i) => put(t, bx + 4, ey + 12 + i * 5));
  // Summary bar
  const sy = Math.max(ey + empH, 70) + 8;
  doc.setFillColor(FILL); doc.setDrawColor(RULE); doc.setLineWidth(0.25); doc.rect(L, sy, W, 17, "FD");
  const cells = [["PAY PERIOD", `${d(p.period && p.period.start)} to ${d(p.period && p.period.end)}`], ["PAYMENT DATE", d(p.paymentDate)], ["TOTAL EARNINGS", mx(p.gross)], ["NET PAY", mx(p.net)]];
  // Pay Period takes the width its dates need on one line, the other three share what is left equally.
  doc.setFont("helvetica", "bold"); doc.setFontSize(10.5);
  const w0 = Math.min(W * 0.5, Math.max(doc.getTextWidth(cells[0][1]) + 8, 44));
  const cwOf = (i) => i === 0 ? w0 : (W - w0) / 3;
  let cx = L;
  cells.forEach((c, i) => {
    if (i) { doc.setDrawColor(RULE); doc.line(cx, sy, cx, sy + 17); }
    put(c[0], cx + 4, sy + 6, { bold: true, size: 7.5, color: MID });
    put(c[1], cx + 4, sy + 13, { bold: true, size: i === 0 ? 10.5 : 12 });
    cx += cwOf(i);
  });
  let yy = sy + 17 + 10;
  const need = (h) => { if (yy + h > 276) { doc.addPage(); yy = 14; } };
  const section = (name) => {
    need(28);
    put(name, L, yy, { bold: true, size: 12, color: DARK });
    hline(yy + 2.2, L, R, ORANGE, 0.7);
    yy += 2.2;
  };
  // A table. cols are [x offset from L as a fraction, align]; rows are arrays of strings.
  const table = (cols, head, rows, totalRow) => {
    const xs = []; let acc = 0;
    cols.forEach((c) => { xs.push(acc); acc += c; });
    const posX = (i) => i === 0 ? L : L + W * (xs[i] + cols[i]);
    const draw = (cells, bold, h, hdr) => {
      need(h + 2);
      cells.forEach((c, i) => {
        const o = { bold, size: hdr ? 7.5 : 10, color: hdr ? MID : INK, align: i === 0 ? "left" : "right" };
        if (i === 0) wrap(c, W * cols[0] - 4, hdr ? 7.5 : 10, bold).slice(0, 2).forEach((t, k) => put(t, L, yy + 6 + k * 4.5, o));
        else put(c, posX(i), yy + 6, o);
      });
      yy += h;
      hline(yy, L, R);
    };
    draw(head, true, 8.5, true);
    rows.forEach((r) => draw(r, false, 9.5));
    if (totalRow) draw(totalRow, true, 9.5);
  };
  section("Salary and Wages");
  table([0.44, 0.14, 0.10, 0.16, 0.16], ["DESCRIPTION", "RATE", "HOURS", "THIS PAY", "YTD"],
    (p.lines || []).map((l) => [l.label, l.rate ? m(l.rate) : "", l.hours ? String(l.hours) : "", m(l.amount), ""]),
    ["TOTAL", "", "", mx(p.gross), y("gross")]);
  yy += 8;
  section("Tax");
  table([0.52, 0.24, 0.24], ["DESCRIPTION", "THIS PAY", "YTD"],
    (Array.isArray(p.taxLines) ? p.taxLines : []).map((t) => [t.label, m(t.amount), ""]),
    ["TOTAL", mx(p.tax), y("tax")]);
  yy += 8;
  if (Array.isArray(p.deductions) && p.deductions.length) {
    section("Deductions");
    table([0.76, 0.24], ["DESCRIPTION", "THIS PAY"], p.deductions.map((x) => [x.label, m(x.amount)]), ["TOTAL", m(p.deductionsTotal)]);
    yy += 8;
  }
  if (Array.isArray(p.reimbursements) && p.reimbursements.length) {
    section("Reimbursements");
    table([0.76, 0.24], ["DESCRIPTION", "THIS PAY"], p.reimbursements.map((x) => [x.label, m(x.amount)]), ["TOTAL", m(p.reimbursementsTotal)]);
    yy += 8;
  }
  section("Superannuation");
  const supLine = superFundLine(sup);
  const supWrapped = wrap(supLine, W, 10);
  supWrapped.forEach((t, i) => put(t, L, yy + 6 + i * 4.8));
  yy += 3 + supWrapped.length * 4.8 + 2;
  hline(yy, L, R);
  table([0.52, 0.24, 0.24], ["DESCRIPTION", "THIS PAY", "YTD"],
    (Array.isArray(sup.lines) ? sup.lines : []).map((x) => [x.label, m(x.amount), ""]),
    ["TOTAL", mx(sup.amount), y("super")]);
  yy += 8;
  section("Payment Details");
  table([0.27, 0.15, 0.20, 0.20, 0.18], ["ACCOUNT NAME", "BSB", "ACCOUNT NUMBER", "REFERENCE", "AMOUNT"],
    [[bank.accountName || NOT_RECORDED, bank.bsb || NOT_RECORDED, bank.masked || NOT_RECORDED, p.reference || NOT_RECORDED, mx(p.net)]]);
  if (Array.isArray(p.warnings) && p.warnings.length) {
    yy += 8;
    need(20);
    put("Check with the office", L, yy, { bold: true, size: 9, color: ORANGE });
    p.warnings.forEach((w, i) => wrap(w, W, 8.5).forEach((t, k) => put(t, L, yy + 5 + (i + k) * 4, { size: 8.5, color: MID })));
  }
  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    put([e.name, e.abn ? `ABN ${e.abn}` : "", e.address].filter(Boolean).join(", "), 105, 288, { size: 8, color: MID, align: "center" });
  }
  return doc.output("blob");
}

var PAYSLIP_SAMPLE = { employer: { name: "Direct Flow Plumbing Pty Ltd", abn: "96 626 610 900", address: "41 Seaside Parade, North Shore VIC 3214" }, employee: { name: "Mitch Saba", address: "6 Alcyone Street, Armstrong Creek VIC 3217", frequency: "Weekly", employmentType: "FULLTIME" }, period: { start: "2026-09-28", end: "2026-10-04" }, paymentDate: "2026-10-08", lines: [{ label: "Ordinary Hours", hours: 38, rate: 40, amount: 1520 }, { label: "Overtime < 2 Hours", hours: 2, rate: 60, amount: 120 }], gross: 1640, taxLines: [{ label: "PAYG Withholding", amount: 340 }], tax: 340, net: 1300, ytd: { gross: 13240, tax: 2640, super: 1564.8, net: 10600, complete: true }, super: { amount: 182.4, lines: [{ label: "Superannuation Guarantee (SGC)", amount: 182.4 }], fund: "AustralianSuper", member: "123456789", usi: "STA0100AU" }, bank: { accountName: "M Saba", bsb: "063-000", masked: "XXXX 5678" }, reference: "Wages 04.10.2026" };

function PayslipA4({ p }) {
  const m = (n) => fmtMoney(Number(n) || 0);
  const mx = (n) => n === null || n === undefined ? NOT_RECORDED : m(n);
  const d = (iso) => iso ? fmtDMY(parseISO(iso)) : NOT_RECORDED;
  const e = p.employer || {};
  const emp = p.employee || {};
  const sup = p.super || {};
  const bank = p.bank || {};
  const ytd = p.ytd || {};
  const y = (k) => ytd.complete === false ? "Not Complete" : m(ytd[k]);
  const ink = C.text;
  const hair = `0.3mm solid ${C.line}`;
  const pt = (n) => `${n}pt`;
  const th = { fontSize: pt(8), fontWeight: WEIGHT.bold, letterSpacing: "0.04em", color: C.mid, padding: "2.2mm 0", borderBottom: hair };
  const td = (strong) => ({ fontSize: pt(10), fontWeight: strong ? 700 : 400, color: ink, padding: "2.6mm 0", borderBottom: hair });
  const section = (name) => jsx("div", { style: { fontSize: pt(12), fontWeight: WEIGHT.bold, color: C.dark, borderBottom: `0.7mm solid ${C.orange}`, paddingBottom: "1.5mm", marginBottom: "0.5mm" }, children: name });
  const table = (cols, head, rows, key) => jsxs("table", { style: { width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }, children: [
    jsx("colgroup", { children: cols.map((w, i) => jsx("col", { style: { width: w } }, i)) }),
    jsx("thead", { children: jsx("tr", { children: head.map((h, i) => jsx("th", { style: { ...th, textAlign: i === 0 ? "left" : "right" }, children: h }, i)) }) }),
    jsx("tbody", { children: rows })
  ] }, key);
  const trow = (cells, strong, key) => jsx("tr", { children: cells.map((c, i) => jsx("td", { style: { ...td(strong), textAlign: i === 0 ? "left" : "right", overflowWrap: "anywhere" }, children: c }, i)) }, key);
  const box = (title, lines) => jsxs("div", { style: { border: hair, padding: "3mm 4mm", display: "flex", flexDirection: "column", gap: "0.8mm" }, children: [
    jsx("span", { style: { fontSize: pt(9), fontWeight: WEIGHT.bold, color: C.dark }, children: title }),
    ...lines.filter(Boolean).map((t, i) => jsx("span", { style: { fontSize: pt(10), color: ink }, children: t }, i))
  ] });
  const cell = (label, value, key, first) => jsxs("div", { style: { flex: first ? "0 0 auto" : 1, minWidth: 0, whiteSpace: first ? "nowrap" : "normal", padding: "3mm 4mm", borderRight: hair, display: "flex", flexDirection: "column", gap: "1mm" }, children: [
    jsx("span", { style: { fontSize: pt(8), fontWeight: WEIGHT.bold, letterSpacing: "0.04em", color: C.mid }, children: label }),
    jsx("span", { style: { fontSize: pt(12), fontWeight: WEIGHT.bold, color: ink }, children: value })
  ] }, key);
  const earn = p.lines || [];
  const taxRows = Array.isArray(p.taxLines) ? p.taxLines : [];
  const supRows = Array.isArray(sup.lines) ? sup.lines : [];
  const supLine = superFundLine(sup);
  return jsxs("div", { style: { boxSizing: "border-box", width: "100%", height: "271mm", display: "flex", flexDirection: "column", gap: "7mm", fontFamily: FONT, color: ink }, children: [
    jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "10mm" }, children: [
      jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "5mm", flex: 1, minWidth: 0 }, children: [
        jsx("img", { src: p.logo || PAYSLIP_LOGO_SRC, alt: "", style: { maxHeight: "26mm", width: "auto", maxWidth: "62mm", objectFit: "contain", alignSelf: "flex-start" } }),
        jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "1mm" }, children: [
          jsx("span", { style: { fontSize: pt(14), fontWeight: WEIGHT.bold, color: ink }, children: emp.name || NOT_RECORDED }),
          ...addrLines(emp.address).map((t, i) => jsx("span", { style: { fontSize: pt(10), color: ink }, children: t }, i))
        ] })
      ] }),
      jsxs("div", { style: { width: "92mm", display: "flex", flexDirection: "column", gap: "3mm", flexShrink: 0 }, children: [
        box("Paid By", [e.name, e.address, e.abn ? `ABN ${e.abn}` : ""]),
        box("Employment Details", employmentLines(emp))
      ] })
    ] }),
    jsxs("div", { style: { display: "flex", border: hair, borderRight: 0, background: C.well }, children: [
      cell("PAY PERIOD", `${d(p.period && p.period.start)} to ${d(p.period && p.period.end)}`, "a", true),
      cell("PAYMENT DATE", d(p.paymentDate), "b"),
      cell("TOTAL EARNINGS", mx(p.gross), "c"),
      cell("NET PAY", mx(p.net), "d")
    ] }),
    jsxs("div", { children: [
      section("Salary and Wages"),
      table(["44%", "14%", "10%", "16%", "16%"], ["DESCRIPTION", "RATE", "HOURS", "THIS PAY", "YTD"], [
        ...earn.map((l, i) => trow([l.label, l.rate ? m(l.rate) : "", l.hours ? String(l.hours) : "", m(l.amount), ""], false, i)),
        trow(["TOTAL", "", "", mx(p.gross), y("gross")], true, "t")
      ], "w")
    ] }),
    jsxs("div", { children: [
      section("Tax"),
      table(["52%", "24%", "24%"], ["DESCRIPTION", "THIS PAY", "YTD"], [
        ...taxRows.map((t, i) => trow([t.label, m(t.amount), ""], false, i)),
        trow(["TOTAL", mx(p.tax), y("tax")], true, "t")
      ], "x")
    ] }),
    Array.isArray(p.deductions) && p.deductions.length > 0 && jsxs("div", { children: [
      section("Deductions"),
      table(["76%", "24%"], ["DESCRIPTION", "THIS PAY"], [...p.deductions.map((x, i) => trow([x.label, m(x.amount)], false, i)), trow(["TOTAL", m(p.deductionsTotal)], true, "t")], "d")
    ] }),
    Array.isArray(p.reimbursements) && p.reimbursements.length > 0 && jsxs("div", { children: [
      section("Reimbursements"),
      table(["76%", "24%"], ["DESCRIPTION", "THIS PAY"], [...p.reimbursements.map((x, i) => trow([x.label, m(x.amount)], false, i)), trow(["TOTAL", m(p.reimbursementsTotal)], true, "t")], "r")
    ] }),
    jsxs("div", { children: [
      section("Superannuation"),
      jsx("div", { style: { fontSize: pt(10), padding: "2.6mm 0", borderBottom: hair }, children: supLine }),
      table(["52%", "24%", "24%"], ["DESCRIPTION", "THIS PAY", "YTD"], [
        ...supRows.map((x, i) => trow([x.label, m(x.amount), ""], false, i)),
        trow(["TOTAL", mx(sup.amount), y("super")], true, "t")
      ], "s")
    ] }),
    jsxs("div", { children: [
      section("Payment Details"),
      table(["26%", "14%", "20%", "22%", "18%"], ["ACCOUNT NAME", "BSB", "ACCOUNT NUMBER", "REFERENCE", "AMOUNT"], [
        trow([bank.accountName || NOT_RECORDED, bank.bsb || NOT_RECORDED, bank.masked || NOT_RECORDED, p.reference || NOT_RECORDED, mx(p.net)], true, "p")
      ], "pd")
    ] }),
    jsx("div", { style: { marginTop: "auto", fontSize: pt(8), color: C.mid, textAlign: "center" }, children: [e.name, e.abn ? `ABN ${e.abn}` : "", e.address].filter(Boolean).join("  ") })
  ] });
}

// Fetches one payslip for the screen and the PDF.
async function loadPayslip(id, employeeId) {
  if (PREVIEW_BYPASS_AUTH) return PAYSLIP_SAMPLE;
  const token = await getApiToken();
  const res = await fetch(`${FLEET_API_URL}${employeeId ? `/api/dfp/payslips/for/${encodeURIComponent(employeeId)}/${encodeURIComponent(id)}` : `/api/xero/payslips/${encodeURIComponent(id)}`}`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(xeroFail(res, await res.text()));
  const slip = (await res.json()).payslip;
  let logo = "";
  try {
    const lr = await fetch(`${FLEET_API_URL}/api/files/payslip-logo`, { headers: { Authorization: `Bearer ${token}` } });
    const lj = lr.ok ? await lr.json() : {};
    if (lj.found && /^data:image\/(png|jpeg);base64,/.test(lj.data || "")) logo = lj.data;
  } catch (e) { /* the built in logo is used */ }
  return { ...slip, logo, employer: { name: COMPANY.legalName, abn: COMPANY.abn, address: COMPANY.address } };
}

var payslipFileName = (p) => `DFP Payslip WE ${p.period && p.period.end ? fmtDMY(parseISO(p.period.end)) : NOT_RECORDED}.pdf`;

function PayslipFloat({ id, onClose, jobTitle, employeeId }) {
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
  const [t, setT] = useState({ s: 1, x: 0, y: 0 });
  const g = useRef({ mode: "", d: 0, s: 1, x: 0, y: 0, px: 0, py: 0 });
  const dist = (e) => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
  const tStart = (e) => {
    const k = g.current;
    if (e.touches.length === 2) { k.mode = "pinch"; k.d = dist(e); k.s = t.s; k.x = t.x; k.y = t.y; }
    else if (e.touches.length === 1) { k.mode = "pan"; k.px = e.touches[0].clientX; k.py = e.touches[0].clientY; k.x = t.x; k.y = t.y; }
  };
  const tMove = (e) => {
    const k = g.current;
    if (k.mode === "pinch" && e.touches.length === 2) {
      const sc = Math.min(4, Math.max(1, k.s * dist(e) / k.d));
      setT((c) => ({ ...c, s: sc, ...(sc === 1 ? { x: 0, y: 0 } : {}) }));
    } else if (k.mode === "pan" && e.touches.length === 1 && t.s > 1) {
      setT((c) => ({ ...c, x: k.x + e.touches[0].clientX - k.px, y: k.y + e.touches[0].clientY - k.py }));
    }
  };
  const tEnd = (e) => {
    const k = g.current;
    if (e.touches.length === 1) { k.mode = "pan"; k.px = e.touches[0].clientX; k.py = e.touches[0].clientY; k.x = t.x; k.y = t.y; }
    else if (e.touches.length === 0) k.mode = "";
  };
  const [state, setState] = useState({ status: "loading", slip: null, why: "" });
  const [scale, setScale] = useState(0.45);
  const [note, setNote] = useState("");
  const holder = useRef(null);
  const blobRef = useRef(null);
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const loaded = await loadPayslip(id, employeeId);
        const slip = { ...loaded, employee: { ...(loaded.employee || {}), jobTitle: (loaded.employee && loaded.employee.jobTitle) || jobTitle || "" } };
        await loadJsPDF();
        blobRef.current = makePayslipPdf(slip);
        if (alive) setState({ status: "ok", slip, why: "" });
      } catch (e) {
        if (alive) setState({ status: "failed", slip: null, why: String(e && e.message || e).slice(0, 200) });
      }
    })();
    return () => {
      alive = false;
    };
  }, [id]);
  useEffect(() => {
    const fit = () => {
      if (holder.current) setScale(holder.current.clientWidth / (210 * 96 / 25.4));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [state.status]);
  const download = async () => {
    setNote("");
    const blob = blobRef.current;
    if (!blob) return;
    const r = await savePayslipPdf(blob, payslipFileName(state.slip));
    if (r === "saved") setNote("Saved to your downloads.");
  };
  const pageW = 210 * 96 / 25.4;
  const pageH = 297 * 96 / 25.4;
  return jsxs("div", { role: "dialog", "aria-modal": "true", style: { position: "fixed", inset: 0, zIndex: 1000, display: "flex", flexDirection: "column", touchAction: "pan-y", backgroundColor: "rgba(216,216,213,0.35)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }, children: [
    jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "calc(env(safe-area-inset-top) + 12px) calc(env(safe-area-inset-right) + 16px) 12px calc(env(safe-area-inset-left) + 16px)", flexShrink: 0, position: "relative", zIndex: 2 }, children: [
      jsx("button", { type: "button", onClick: onClose, "aria-label": "Back", style: { width: 36, height: 36, borderRadius: 7, border: 0, padding: 0, backgroundColor: RXD.blue, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }, children: jsx(L_ChevronLeft, { size: 18, strokeWidth: ICON.stroke, color: RXD.white }) }),
      jsx(RxDTpTile, { Icon: Download, bg: RXD.ink, onClick: download, aria: "Download payslip" })
    ] }),
    jsxs("div", { style: { flexGrow: 1, minHeight: 0, overflowY: t.s > 1 ? "hidden" : "auto", overflowX: "hidden", padding: `0 10% ${RXD_GAP}px`, display: "flex", flexDirection: "column", alignItems: "stretch", gap: RXD_GAP, touchAction: t.s > 1 ? "none" : "pan-y" }, onTouchStart: tStart, onTouchMove: tMove, onTouchEnd: tEnd, children: [
      state.status === "loading" && jsx(RxDTpNote, { children: "Loading" }),
      state.status === "failed" && jsx(RxDTpNote, { red: true, children: `Could not load this payslip. ${state.why}` }),
      state.status === "ok" && jsx("div", { ref: holder, style: { width: "100%", transform: `translate(${t.x}px, ${t.y}px) scale(${t.s})`, transformOrigin: "center top" }, children: jsx("div", { style: { width: "100%", height: pageH * scale, position: "relative", boxShadow: RXD_SHADOW, background: RXD.white, borderRadius: 7, overflow: "hidden" }, children: jsx("div", { style: { position: "absolute", left: 0, top: 0, width: pageW, height: pageH, boxSizing: "border-box", padding: "12mm", transform: `scale(${scale})`, transformOrigin: "top left", background: RXD.white }, children: jsx(PayslipA4, { p: state.slip }) }) }) }),
      note && jsx(RxDTpNote, { children: note }),
      state.slip && Array.isArray(state.slip.warnings) && state.slip.warnings.length > 0 && jsx(RxDTpNote, { children: state.slip.warnings.map((w, i) => jsx("div", { children: `Check with the office: ${w}` }, i)) })
    ] })
  ] });
}

function ProfileMessage({ loading, reported, onReport, onBack, title = "Profile", what = "profile", why = "", headline }) {
  const text = loading ? `Loading your ${what}` : reported ? "This has been reported to the office. They will be in contact shortly." : `Your ${what} could not be loaded. Please report it to the office.`;
  // With a headline the message sits in the new page frame, so the frame is on screen the moment the person taps and only the cards arrive later. Without one it stays in the old frame for the screens not yet redesigned.
  if (headline) return jsx(RxDPage, { onBack, headline, children: loading ? [] : [
    jsxs(RxDCard, { label: title, headline: reported ? "*Reported*" : "Not *Loaded*", corner: !reported ? jsx(RxDSend, { onClick: onReport, aria: "Report to Office" }) : void 0, children: [
      jsx("div", { style: { fontFamily: ALLER_FONT, fontSize: 14, lineHeight: 1.3, color: RXD.ink }, children: text }),
      !reported && why ? jsx("div", { style: { fontFamily: ALLER_FONT, fontSize: 12, lineHeight: 1.3, color: RXD.grey, marginTop: 8 }, children: why }) : null
    ] }, "msg")
  ] });
  return jsxs("div", { children: [
    jsx(TopBar, { title, onBack }),
    jsxs("div", { style: PAGE_BODY, children: [
      jsx(ViewCard, { children: [jsx(InfoRow, { compact: true, first: true, label: title, value: text }, "m")] }),
      !loading && !reported && why ? jsx(ViewCard, { children: [jsx(InfoRow, { compact: true, first: true, label: "Detail", value: why }, "w")] }) : null,
      !loading && !reported && jsx(ActionRow, { buttons: [{ label: "Report to Office", onClick: onReport }] })
    ] })
  ] });
}

function CardLines({ lines, right, onClick, ariaLabel }) {
  // lines: array of { text, bold } top to bottom, snug together (no gap), auto height, centred if just one.
  const n = lines.length;
  const height = n <= 1 ? CARD_HEIGHTS.single : n === 2 ? CARD_HEIGHTS.single : CARD_HEIGHTS.oneAndHalf;
  const Tag = onClick ? "button" : "div";
  return jsxs(
    Tag,
    {
      onClick,
      "aria-label": ariaLabel,
      style: {
        ...cardStyle,
        border: 0,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 14,
        height,
        boxSizing: "border-box",
        padding: "0 16px",
        fontFamily: FONT,
        textAlign: "left",
        cursor: onClick ? "pointer" : "default",
        color: C.text,
        width: "100%"
      },
      children: [
        jsx("div", { style: { flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 0, minWidth: 0 }, children: lines.map((l, i) => jsx("span", { style: { fontSize: TYPE.body, fontWeight: l.bold ? 700 : CARD_TEXT.weight, color: l.color || C.text, lineHeight: 1.2 }, children: l.after ? [l.text, jsx("span", { style: { fontWeight: CARD_TEXT.weight }, children: l.after }, "a")] : l.text }, i)) }),
        right || null
      ]
    }
  );
}


var EXPENSE_WEEKS_FROM = "2026-10-20";

var expIso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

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

function useLandscape() {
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


// Holds the Payroll and Finance home and its screens: Timesheets, Payroll, Payslips, Expenses, Receipts, Invoices, Credits, EOM, Report. Set PAYFIN_ENABLED to false and those screens show nothing. Everything it needs from the core is listed in RSV_SHARED_PAYFIN.
var PAYFIN_ENABLED = true;

function payfinFactory(S) {
  const {
    ALLER_FONT,
    ActionRow,
    BsArrowRepeat,
    BsCalendarCheck,
    BsCheck,
    BsCopy,
    BsEye,
    BsFilePdf,
    BsGraphUpArrow,
    BsPencilSquare,
    BsTrash3,
    BsXCircleFill,
    C,
    CARD_HEIGHTS,
    CARD_RADIUS,
    CARD_ROW_HEIGHT,
    CARD_TEXT,
    CHECKBOX,
    ChevronsLeft,
    CloudBackup,
    CloudUpload,
    DANGER_RED,
    DIALOG,
    DIV,
    DOC_VIEW,
    DOW_FULL,
    DialogFrame,
    EDGE,
    EditField,
    ExpenseCheck,
    FLEET_API_URL,
    FONT,
    Field,
    FileText,
    FolderCheck,
    Fragment,
    ICON,
    IconButton,
    InfoRow,
    LIFT_SHADOW,
    L_Check,
    L_ChevronRight,
    NOT_RECORDED,
    OVERLAY,
    PAGE_BODY,
    PAGE_BODY_SCROLL,
    PEOPLE_FINANCE_TILES,
    PREVIEW_BYPASS_AUTH,
    PayslipA4,
    PayslipList,
    PeopleTiles,
    RADIUS,
    ROW,
    RXD,
    RXD_FIN_ACCENT,
    RXD_GAP,
    RXD_SHADOW,
    RXD_TP_DAYS,
    RXD_TS_PILL,
    RxDAccentCtx,
    RxDCard,
    RxDGrid,
    RxDPage,
    RxDSend,
    RxDTpHero,
    RxDTpLine,
    RxDTpNote,
    RxDTpRow,
    RxDTpShell,
    RxDTpTile,
    RxDTpTotals,
    RxDTrash,
    RxDTsNote,
    RxDTsPill,
    SCREEN_COL,
    SectionDivider,
    SelectInput,
    SentNote,
    ServiceConfirm,
    TYPE,
    TopBar,
    Upload,
    ViewCard,
    WEIGHT,
    X,
    addDays,
    buildReceiptRecord,
    byShown,
    expIso,
    expenseDates,
    expenseWeeks,
    fmtDMY,
    fmtMoney,
    fmtStamp,
    formCard,
    getApiToken,
    joinedCard,
    jsx,
    jsxs,
    loadJsPDF,
    loadPayslip,
    makePayslipPdf,
    openReceipt,
    parseISO,
    payslipFileName,
    pickFile,
    polFetch,
    preferredFull,
    profileApi,
    rcItems,
    rcMonthCards,
    receiptSendXeroAll,
    receiptStatusSave,
    rowOf,
    savePayslipPdf,
    staffShown,
    to12,
    todayISO,
    useDesktop,
    useEffect,
    useLandscape,
    useReceiptFiles,
    useRef,
    useState,
    useXeroStaff,
    xeroHours
  } = S;

// The director's timesheets for the whole team, in the DFP block style: one card per week for the people to be paid, each name opens that person's submitted timesheet exactly as they see it, with the time and a half and double time figures.
var TS_CARD_STATUS = { notsubmitted: "notstarted", pending: "submitted", approved: "approved", xerodraft: "draft" };

var TS_CARD_RANK = { pending: 0, xerodraft: 1, notsubmitted: 2, approved: 3 };

function tsInitials(name) {
  const w = String(preferredFull(name) || name || "").trim().split(/\s+/).filter(Boolean);
  return ((w[0] || "")[0] || "").toUpperCase() + ((w.length > 1 ? w[w.length - 1][0] : "") || "").toUpperCase();
}

function TeamSheetScreen({ card: c, week, busy, error, onApprove, onBack }) {
  const wide = useDesktop();
  const monday = parseISO(week);
  const status = TS_CARD_STATUS[c.state] || "notstarted";
  const tint = RXD_TS_PILL[status] || RXD.grey;
  const range = `${fmtDMY(monday)} to ${fmtDMY(addDays(monday, 6))}`;
  const days = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const d = (c.days || [])[i] || {};
    const lv = d.leave && (Number(d.ord) || 0) + (Number(d.ot15) || 0) + (Number(d.ot2) || 0) === 0 ? d.leave : null;
    const ord = lv ? Number(lv.hours) || 0 : Number(d.ord) || 0, a = Number(d.ot15) || 0, b = Number(d.ot2) || 0;
    return { i, date: addDays(monday, i), ord, a, b, h: ord + a + b, leave: lv, entries: Array.isArray(d.entries) ? d.entries : [], brk: Number(d.breakMins) || 0 };
  });
  const clock = (m) => `${String(to12(Math.floor(m / 60) % 24).h12).padStart(2, "0")}:${String(m % 60).padStart(2, "0")} ${to12(Math.floor(m / 60) % 24).ampm.toUpperCase()}`;
  const sum = (from, to) => days.slice(from, to).reduce((t, d) => ({ ord: t.ord + d.ord, a: t.a + d.a, b: t.b + d.b }), { ord: 0, a: 0, b: 0 });
  const hasOt = days.some((d) => d.a > 0 || d.b > 0);
  const band = (x, key, title) => jsx(RxDTpTotals, { title, cols: (hasOt ? [["Ordinary", xeroHours(x.ord)], ["< 2 Hours", xeroHours(x.a)], ["> 2 Hours", xeroHours(x.b)]] : [["Ordinary", xeroHours(x.ord)]]) }, key);
  const total = Number(c.total) ? Number(c.total) + (Number(c.leaveHours) || 0) : days.reduce((t, d) => t + d.h, 0);
  const items = [];
  days.forEach((d) => {
    if (d.i === 6 && d.h <= 0) return;
    const details = d.leave ? [jsx(RxDTpLine, { left: d.leave.typeName, right: `${xeroHours(d.h)} hrs` }, "lv")] : d.h > 0 ? (d.entries.length ? [
      ...d.entries.map((e, k) => jsx(RxDTpLine, { left: "Work Day", right: String(e.id).startsWith("xero-") ? `${xeroHours((e.end - e.start - d.brk) / 60)} hrs` : `${clock(e.start)} to ${clock(e.end)}` }, "w" + k)),
      ...(d.brk > 0 ? [jsx(RxDTpLine, { left: "Unpaid Break", right: `${d.brk} min` }, "brk")] : [])
    ] : [jsx(RxDTpLine, { left: "Work Day", right: `${xeroHours(d.h)} hrs` }, "w")]) : [];
    items.push(jsx(RxDTpRow, { first: items.length === 0, date: d.date, name: DOW_FULL[d.date.getDay()], sub: d.leave ? `${d.leave.typeName} approved` : d.h > 0 ? "" : "No time yet", hours: xeroHours(d.h), on: d.h > 0, details }, d.i));
    if (d.i === 4) items.push(band(sum(0, 5), "tot-wk", "Weekday Totals"));
    if (d.i === 5 && d.h > 0) items.push(band(sum(5, 6), "tot-sat", "Saturday Totals"));
    if (d.i === 6) items.push(band(sum(6, 7), "tot-sun", "Sunday Totals"));
  });
  const stamp = c.at ? new Date(c.at) : null;
  const doneTitle = c.state === "pending" ? "Timesheet Submitted" : c.state === "approved" ? "Timesheet Approved" : c.state === "xerodraft" ? "Timesheet Submitted" : "Not Submitted";
  const subLine = (t, k) => jsx("div", { style: { fontSize: 13, color: RXD.grey, marginTop: 6, lineHeight: 1.35 }, children: t }, k);
  return jsx(RxDTpShell, {
    onBack,
    headline: "Current\n*Timesheet*",
    wide,
    hero: jsx(RxDTpHero, { label: preferredFull(c.name), range, total: xeroHours(total), status, chips: days.map((d) => ({ d: RXD_TP_DAYS[d.i], h: xeroHours(d.h), on: d.h > 0 })) }),
    children: jsxs(Fragment, { children: [
      jsx(RxDCard, { label: "Day by day", headline: "Daily *Hours*", accentColor: tint, ruleColor: tint, children: jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -4, marginBottom: -6 }, children: items }) }),
      c.error ? jsx(RxDTpNote, { red: true, children: c.error }) : null,
      error ? jsx(RxDTpNote, { red: true, children: error }) : null,
      c.state === "pending" ? jsx(RxDCard, { headline: "Ready to *Approve*", accentColor: tint, ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: () => onApprove(c.id), disabled: !!busy, aria: "Approve timesheet" }) }) : null,
      jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: "12px 18px", backgroundColor: RXD.white, boxShadow: RXD_SHADOW, fontFamily: ALLER_FONT, fontWeight: 400, color: RXD.ink, boxSizing: "border-box" }, children: [
        jsx("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, bottom: 0, width: 8, backgroundColor: RXD_TS_PILL[status] || RXD.grey } }),
        jsx("div", { style: { fontSize: 18, letterSpacing: "-0.03em", lineHeight: 1.2 }, children: doneTitle }),
        c.auto && subLine(c.auto, "a"),
        stamp && subLine(`${DOW_FULL[stamp.getDay()]}, ${fmtDMY(stamp)} at ${to12(stamp.getHours()).h12}:${String(stamp.getMinutes()).padStart(2, "0")} ${to12(stamp.getHours()).ampm.toUpperCase()}`, "t")
      ] })
    ] })
  });
}

function TeamTimesheets({ data, onBack, busy, error, onApprove }) {
  const [pick, setPick] = useState(null);
  const found = pick ? (() => { const w = data.active.find((x) => x.week === pick.week); const c = w && w.cards.find((x) => (x.email || x.name) === pick.key); return c ? { w, c } : null; })() : null;
  if (found) return jsx(TeamSheetScreen, { card: found.c, week: found.w.week, busy, error, onApprove, onBack: () => setPick(null) });
  const loading = data.status === "loading";
  const row = (c, w, first) => {
    const status = TS_CARD_STATUS[c.state] || "notstarted";
    return jsxs("button", { type: "button", onClick: () => setPick({ week: w.week, key: c.email || c.name }), "aria-label": `Open ${preferredFull(c.name)} timesheet`, style: { display: "flex", alignItems: "center", gap: 8, width: "100%", boxSizing: "border-box", border: 0, borderTop: first ? 0 : `1px solid ${RXD.pale}`, padding: `${RXD_GAP}px 0`, margin: 0, backgroundColor: "transparent", textAlign: "left", cursor: "pointer", fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
      jsx("div", { style: { width: 40, height: 40, borderRadius: 7, backgroundColor: RXD.grey, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: RXD.white, fontSize: 15, letterSpacing: "0.02em" }, children: tsInitials(c.name) }),
      jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [
        jsx("div", { style: { fontSize: 14, letterSpacing: "-0.02em", color: RXD.ink, lineHeight: 1.15, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: preferredFull(c.name) }),
        jsx("div", { style: { fontSize: 13, color: RXD.grey, marginTop: 3, lineHeight: 1.2 }, children: c.state === "notsubmitted" && !c.leaveHours ? "Not submitted yet" : `${xeroHours((Number(c.total) || 0) + (Number(c.leaveHours) || 0))} hrs` })
      ] }),
      jsx(RxDTsPill, { status }),
      jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD.grey, style: { flexShrink: 0, marginLeft: -2 } })
    ] }, c.email || c.name);
  };
  return jsxs(RxDPage, { onBack, headline: "Team\n*Timesheets*", children: [
    loading && jsx(RxDTsNote, { children: "Reading the team timesheets" }),
    data.status === "failed" && jsx(RxDTsNote, { children: `Could not read the team timesheets. ${data.why || ""}` }),
    error && jsx(RxDTpNote, { red: true, children: error }),
    ...data.active.map((w) => {
      const sorted = w.cards.slice().sort((a, b) => (TS_CARD_RANK[a.state] ?? 4) - (TS_CARD_RANK[b.state] ?? 4) || byShown(a, b));
      return jsx(RxDCard, { label: "Week", headline: `${fmtDMY(parseISO(w.week))} to ${fmtDMY(addDays(parseISO(w.week), 6))}`, children: jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP }, children: sorted.map((c, k) => row(c, w, k === 0)) }) }, w.week);
    })
  ] });
}

function PayslipScreen({ id, onBack, jobTitle, employeeId }) {
  const land = useLandscape();
  const [state, setState] = useState({ status: "loading", slip: null, why: "" });
  const [scale, setScale] = useState(0.45);
  const [note, setNote] = useState("");
  const holder = useRef(null);
  const blobRef = useRef(null);
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const loaded = await loadPayslip(id, employeeId);
        const slip = { ...loaded, employee: { ...(loaded.employee || {}), jobTitle: (loaded.employee && loaded.employee.jobTitle) || jobTitle || "" } };
        await loadJsPDF();
        blobRef.current = makePayslipPdf(slip);
        if (alive) setState({ status: "ok", slip, why: "" });
      } catch (e) {
        if (alive) setState({ status: "failed", slip: null, why: String(e && e.message || e).slice(0, 200) });
      }
    })();
    return () => {
      alive = false;
    };
  }, [id]);
  useEffect(() => {
    const fit = () => {
      if (holder.current) setScale(holder.current.clientWidth / (210 * 96 / 25.4));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [state.status, land]);
  const download = async () => {
    setNote("");
    const blob = blobRef.current;
    if (!blob) return;
    const r = await savePayslipPdf(blob, payslipFileName(state.slip));
    if (r === "saved") setNote("Saved to your downloads.");
  };
  const pageW = 210 * 96 / 25.4;
  const pageH = 297 * 96 / 25.4;
  return jsxs("div", { style: SCREEN_COL, children: [
    land ? jsx("button", { onClick: onBack, "aria-label": "Back", style: { position: "fixed", top: "calc(env(safe-area-inset-top) + 8px)", left: "calc(env(safe-area-inset-left) + 8px)", zIndex: 30, width: 40, height: 40, border: 0, borderRadius: 20, background: OVERLAY.back, display: "flex", alignItems: "center", justifyContent: "center", padding: 0, cursor: "pointer" }, children: jsx(ChevronsLeft, { strokeWidth: ICON.stroke, size: ICON.size, color: C.white }) }) : jsx(TopBar, { title: "Payslip", onBack, right: null }),
    jsxs("div", { style: { ...PAGE_BODY_SCROLL, touchAction: "pan-x pan-y pinch-zoom", ...(land ? { padding: "env(safe-area-inset-top) env(safe-area-inset-right) 24px env(safe-area-inset-left)" } : {}) }, children: [
      state.status === "loading" && jsx(ViewCard, { children: [jsx(InfoRow, { compact: true, first: true, label: "Payslip", value: "Loading" }, "l")] }),
      state.status === "failed" && jsx(ViewCard, { children: [jsx(InfoRow, { compact: true, first: true, label: "Payslip", value: `Could not load this payslip. ${state.why}` }, "f")] }),
      state.status === "ok" && jsx("div", { ref: holder, style: { width: "100%" }, children: jsx("div", { style: { width: "100%", height: pageH * scale, position: "relative", boxShadow: LIFT_SHADOW, background: C.white, borderRadius: 2, overflow: "hidden" }, children: jsx("div", { style: { position: "absolute", left: 0, top: 0, width: pageW, height: pageH, boxSizing: "border-box", padding: "12mm", transform: `scale(${scale})`, transformOrigin: "top left", background: C.white }, children: jsx(PayslipA4, { p: state.slip }) }) }) }),
      note && jsx(SentNote, { children: note }),
      state.status === "ok" && jsx(ActionRow, { buttons: [{ label: "Share", aria: "Share", onClick: download }, { label: "Close", onClick: onBack }] }),
      state.slip && Array.isArray(state.slip.warnings) && state.slip.warnings.length > 0 && jsx(ViewCard, { children: state.slip.warnings.map((w, i) => jsx(InfoRow, { compact: true, first: i === 0, label: "Check With The Office", value: w }, `w${i}`)) }),
    ] }),
  ] });
}

var EXPENSE_FREQS = [["weekly", "Weekly"], ["fortnightly", "Fortnightly"], ["monthly", "Monthly"], ["quarterly", "Quarterly"], ["annually", "Annually"], ["once", "One-off Payment"]];

function ExpensesList({ expenses, paid, amounts, closed, canEdit, onToggle, onClose, onEdit, onArchive, onAdd, onBack }) {
  const today = parseISO(todayISO());
  const shortDate = (d) => fmtDMY(d).slice(0, 5);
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
  const [openMap, setOpenMap] = useState({});
  const [openRow, setOpenRow] = useState(null);
  const [delAsk, setDelAsk] = useState(null);
  const [closeAsk, setCloseAsk] = useState(null);
  const isOpen = (w) => { const o = openMap[w.start.getTime()]; const c = isHist(w); return o && o.c === c ? o.v : !c && today >= w.start && today <= w.end; };
  const flip = (w) => setOpenMap((m) => ({ ...m, [w.start.getTime()]: { c: isHist(w), v: !isOpen(w) } }));
  const tick = (w, it) => {
    const was = !!paid[it.key];
    onToggle(it.key);
    if (!was && w.paidN + 1 === w.items.length) setTimeout(() => setCloseAsk(w), CHECK_HOLD_MS);
    if (was && closedSet.has(expIso(w.start))) onClose(expIso(w.start), false);
  };
  const rowFor = (w, it, i) => {
    const done = !!paid[it.key];
    const d = parseISO(it.date);
    const passed = !done && d < today;
    const amt = w.amtOf(it);
    const mainRow = jsxs("div", { style: rowOf(i === 0), children: [
      jsx(ExpenseCheck, { checked: done, label: `${done ? "Unmark" : "Mark"} ${it.e.name} paid`, onClick: () => tick(w, it) }),
      jsxs("button", { "aria-label": `Show options for ${it.e.name}`, "aria-expanded": openRow === it.key, onClick: () => setOpenRow(openRow === it.key ? null : it.key), style: { flexGrow: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 12, height: 48, border: 0, backgroundColor: "transparent", padding: 0, textAlign: "left", fontFamily: FONT, color: done ? C.mid : C.text, cursor: "pointer" }, children: [
        jsxs("div", { style: { display: "flex", flexDirection: "column", flexGrow: 1, minWidth: 0 }, children: [
          jsx("span", { style: { fontSize: TYPE.body, fontWeight: CARD_TEXT.weight, lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textDecoration: done ? "line-through" : "none" }, children: it.e.name || "New Expense" }),
          jsx("span", { style: { fontSize: TYPE.small, lineHeight: 1.2, color: passed ? DANGER_RED : C.mid, fontWeight: CARD_TEXT.weight }, children: fmtDMY(d) })
        ] }),
        jsx("span", { style: { fontSize: TYPE.body, fontWeight: CARD_TEXT.weight, flexShrink: 0, color: (amt == null || amt === "") && it.e.fixed === false ? C.orange : void 0 }, children: amt == null || amt === "" ? it.e.fixed === false ? "Add Amount" : NOT_RECORDED : fmtMoney(amt) })
      ] })
    ] });
    const isRowOpen = openRow === it.key;
    const freqLabel = (EXPENSE_FREQS.find((f) => f[0] === (it.e.freq || "monthly")) || ["", "Monthly"])[1];
    const sub = jsx("div", { style: { display: "grid", gridTemplateRows: isRowOpen ? "1fr" : "0fr", transition: "grid-template-rows 220ms ease" }, children: jsx("div", { "aria-hidden": !isRowOpen, style: { overflow: "hidden", minHeight: 0, visibility: isRowOpen ? "visible" : "hidden", transition: `visibility 0s linear ${isRowOpen ? 0 : 220}ms` }, children: jsxs("div", { style: { ...ROW, minHeight: CARD_HEIGHTS.single + 1, justifyContent: "space-between", ...DIV() }, children: [
      jsx("span", { style: { width: CHECKBOX.size, flex: "0 0 auto" } }),
      jsxs("div", { style: { display: "flex", flexDirection: "column", flexGrow: 1, minWidth: 0 }, children: [
        it.e.details && jsx("span", { style: { fontSize: TYPE.body, fontWeight: CARD_TEXT.weight, lineHeight: 1.2, color: C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: it.e.details }),
        jsx("span", { style: { fontSize: it.e.details ? TYPE.small : TYPE.body, fontWeight: CARD_TEXT.weight, lineHeight: 1.2, color: it.e.details ? C.mid : C.text }, children: it.e.freq === "once" ? "One-off Payment" : `Recurring ${freqLabel}` })
      ] }),
      canEdit && jsxs("span", { style: { display: "flex", alignItems: "center", flexShrink: 0 }, children: [
        jsx(IconButton, { Icon: BsArchiveI, tone: "danger", onClick: () => setDelAsk({ id: it.e.id, date: it.date }), aria: `Archive ${it.e.name}` }),
        jsx(IconButton, { Icon: BsPencilSquare, onClick: () => onEdit(it.e.id, it.date), aria: `Edit ${it.e.name}` })
      ] })
    ] }) }) });
    return jsxs("div", { children: [mainRow, sub] }, it.key);
  };
  const barCard = { display: "flex", minHeight: 48, padding: "0", boxSizing: "border-box", flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, backgroundColor: "transparent" };
  const txt = { fontFamily: ALLER_FONT, fontSize: 14, fontWeight: 400, letterSpacing: "-0.02em", color: RXD.ink };
  const slide = (open, child) => jsx("div", { style: { display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: "grid-template-rows 360ms cubic-bezier(0.4, 0, 0.2, 1)" }, children: jsx("div", { "aria-hidden": !open, style: { overflow: "hidden", minHeight: 0, visibility: open ? "visible" : "hidden", transition: `visibility 0s linear ${open ? 0 : 360}ms` }, children: jsx("div", { style: { paddingTop: 12 }, children: child }) }) });
  const itemList = (w) => w.items.length ? jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: 4 }, children: w.items.map((it, i) => rowFor(w, it, i)) }) : jsx("div", { style: { padding: "12px 0", boxSizing: "border-box", display: "flex", justifyContent: "center" }, children: jsx("span", { style: { ...txt, color: C.mid }, children: "Nothing Due" }) });
  const cardLabel = (w, left, right) => jsxs("button", { type: "button", "aria-expanded": isOpen(w), "aria-label": `${isOpen(w) ? "Collapse" : "Expand"} week ${fmtDMY(w.start)}`, style: { display: "flex", width: "100%", alignItems: "baseline", justifyContent: "space-between", gap: 12, border: 0, padding: 0, margin: 0, backgroundColor: "transparent", color: "inherit", font: "inherit", letterSpacing: "inherit", textTransform: "inherit", textAlign: "left", cursor: "pointer" }, children: [
    jsx("span", { children: left }),
    jsx("span", { style: { whiteSpace: "nowrap" }, children: right })
  ] });
  const weekBlock = (w) => jsxs(RxDCard, { label: cardLabel(w, today >= w.start && today <= w.end ? "This week" : "Week", ""), headline: `${fmtDMY(w.start)} to *${fmtDMY(w.end)}*`, onClick: () => flip(w), children: [
    jsxs("div", { style: { ...txt, color: RXD.grey, marginTop: -2, display: "flex", justifyContent: "space-between", gap: 12 }, children: [jsx("span", { children: `Weekly Total ${fmtMoney(w.total)}` }), jsx("span", { style: { whiteSpace: "nowrap" }, children: `${w.paidN} of ${w.items.length}` })] }),
    today >= w.start && today <= w.end ? jsx("div", { style: { ...txt, color: RXD.orange, marginBottom: 2 }, children: `Remaining ${fmtMoney(w.items.filter((it) => !paid[it.key]).reduce((t, it) => t + (Number(w.amtOf(it)) || 0), 0))}` }) : null,
    jsx("div", { onClick: (ev) => ev.stopPropagation(), style: { cursor: "default" }, children: slide(isOpen(w), itemList(w)) })
  ] }, w.start.getTime());
  const histBlock = (w) => jsxs(RxDCard, { label: cardLabel(w, "Closed week", ""), headline: `${fmtDMY(w.start)} to *${fmtDMY(w.end)}*`, onClick: () => flip(w), children: [
    jsxs("div", { style: { ...txt, color: RXD.grey, marginTop: -2, marginBottom: 2, display: "flex", justifyContent: "space-between", gap: 12 }, children: [jsx("span", { children: `Weekly Total ${fmtMoney(w.total)}` }), jsx("span", { style: { whiteSpace: "nowrap" }, children: `${w.paidN} of ${w.items.length}` })] }),
    jsx("div", { onClick: (ev) => ev.stopPropagation(), style: { cursor: "default" }, children: slide(isOpen(w), itemList(w)) })
  ] }, w.start.getTime());
  const activeWeeks = weeks.filter((w) => !isHist(w));
  const doneWeeks = weeks.filter(isHist).reverse().slice(0, 8);
  return jsxs(Fragment, { children: [
    jsxs(RxDPage, { onBack, headline: "DFP\n*Expenses*", children: [
      canEdit ? jsx(RxDCard, { headline: "Add *New* Expense", ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: onAdd, aria: "Add an Expense" }) }) : null,
      ...activeWeeks.slice(0, 4).map(weekBlock),
      doneWeeks.length > 0 && jsx(SectionDivider, { label: "History" }),
      ...doneWeeks.map(histBlock)
    ] }),
    closeAsk && jsx("div", { style: { position: "fixed", inset: 0, zIndex: 60 }, children: jsxs(DialogFrame, { buttons: [{ label: "Confirm", onClick: () => { onClose(expIso(closeAsk.start), true); setCloseAsk(null); } }], children: [
      jsx("div", { style: DIALOG.title, children: "Week Closed" }),
      jsx("div", { style: DIALOG.text, children: "This week has now been closed off." })
    ] }) }),
    delAsk && jsx("div", { style: { position: "fixed", inset: 0, zIndex: 60 }, children: jsxs(DialogFrame, { buttons: [{ label: "Cancel", onClick: () => setDelAsk(null) }, { label: "Archive", onClick: () => { const d = delAsk; setDelAsk(null); setOpenRow(null); onArchive(d.id, d.date); } }], children: [
      jsx("div", { style: DIALOG.title, children: "Archive Expense" }),
      jsx("div", { style: DIALOG.text, children: "This expense stops after this one. This one and all past records stay." })
    ] }) })
  ] });
}

function ExpenseDetail({ expense, occ, thisAmount, canEdit, isNew, onConfirm, onCancel, onBack }) {
  const [e, setE] = useState(expense);
  const [amt, setAmt] = useState(expense.amount == null ? "" : Number(expense.amount).toFixed(2));
  const startThis = thisAmount != null ? thisAmount : occ && occ === expense.due ? expense.amount : null;
  const [thisAmt, setThisAmt] = useState(startThis == null ? "" : Number(startThis).toFixed(2));
  const set = (patch) => setE((x) => ({ ...x, ...patch }));
  const occDate = occ ? parseISO(occ) : null;
  const variableOcc = e.fixed === false && !!occDate;
  const fixedOn = e.fixed !== false;
  const [amtFocus, setAmtFocus] = useState(false);
  const amtRaw = variableOcc ? thisAmt : amt;
  const setAmtRaw = (v) => { if (variableOcc) setThisAmt(v); else { setAmt(v); set({ amount: v === "" || isNaN(Number(v)) ? null : Number(v) }); } };
  const expCard = (kids) => jsx("div", { style: { ...joinedCard, padding: 16, gap: 16, boxSizing: "border-box" }, children: kids });
  const ready = !!String(e.name || "").trim() && !!e.freq;
  return jsxs("div", { children: [
    jsx(TopBar, { title: isNew ? "Add Expense" : "Edit Expense", onBack: canEdit ? onCancel : onBack }),
    jsxs("div", { style: PAGE_BODY, children: [
      !canEdit && jsx(ViewCard, { children: [
        jsx(InfoRow, { compact: true, first: true, label: "Expense Name", value: e.name }, "n"),
        jsx(InfoRow, { compact: true, label: "Details", value: e.details || "" }, "dt"),
        jsx(InfoRow, { compact: true, label: "Amount", value: e.amount == null ? "" : fmtMoney(e.amount) }, "a"),
        jsx(InfoRow, { compact: true, label: "Due", value: fmtDMY(parseISO(e.due)) }, "d")
      ] }),
      canEdit && expCard([
        jsx(EditField, { label: "Expense Name", aria: "Expense name", value: e.name, onChange: (v) => set({ name: v }) }),
        jsx(EditField, { label: "Details", aria: "Expense details", value: e.details || "", onChange: (v) => set({ details: v }) }),
        jsx(EditField, { label: "Expense Amount", aria: "Expense amount", type: "text", inputModeProp: "decimal", value: amtFocus ? amtRaw : amtRaw !== "" && !isNaN(Number(amtRaw)) ? fmtMoney(Number(amtRaw)) : amtRaw, onFocusValue: () => setAmtFocus(true), onChange: (v) => setAmtRaw(v.replace(/[^0-9.]/g, "")), onBlurValue: () => { setAmtFocus(false); if (amtRaw !== "" && !isNaN(Number(amtRaw))) setAmtRaw(Number(amtRaw).toFixed(2)); } }),
        jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
          jsx("span", { style: { fontSize: TYPE.body, fontWeight: CARD_TEXT.weight, color: C.text, lineHeight: 1.3 }, children: "Fixed Recurring Amount" }),
          jsx("button", { type: "button", role: "switch", "aria-checked": fixedOn, "aria-label": "Fixed recurring amount", onClick: () => set({ fixed: !fixedOn }), style: { position: "relative", flexShrink: 0, width: 40, height: 22, border: 0, padding: 0, borderRadius: 11, cursor: "pointer", backgroundColor: fixedOn ? C.orange : C.field, transition: "background-color 160ms ease" }, children: jsx("span", { style: { position: "absolute", top: 2, left: fixedOn ? 20 : 2, width: 18, height: 18, borderRadius: 9, backgroundColor: C.white, boxShadow: "0 1px 2px rgba(0,0,0,0.3)", transition: "left 160ms ease" } }) })
        ] }),
        jsx(EditField, { label: "Due Date", aria: "Due date", type: "date", value: e.due, onChange: (v) => { if (v) set({ due: v }); } }),
        jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
          jsx("span", { style: { fontSize: TYPE.small, color: C.text }, children: "Frequency" }),
          jsx(SelectInput, { ordered: true, "aria-label": "Frequency", value: e.freq || "", onChange: (ev) => set({ freq: ev.target.value }), children: EXPENSE_FREQS.map(([v, l]) => jsx("option", { value: v, children: l }, v)) })
        ] })
      ]),
      canEdit && jsx(ActionRow, { buttons: [{ label: "Cancel", onClick: onCancel }, { label: "Confirm", disabled: !ready, onClick: () => onConfirm(e, variableOcc ? (thisAmt === "" ? null : Number(thisAmt)) : undefined) }] })
    ] })
  ] });
}

// Add Reimbursement, laid out like Add Service: a drop box that brings down the Send to Xero toggle once a receipt lands, then Cancel and Processed. Processed means the NAB payment is already done and this only records it.
function AddReimbursement({ onBack, onAdded }) {
  const { rows, error } = useXeroStaff();
  const { files, take, dropOne, clear } = useReceiptFiles();
  const people = (rows || []).filter((h) => (h.status === "ACTIVE" || !h.status) && h.email).sort((a, b) => String(a.name).localeCompare(String(b.name), "en-AU", { sensitivity: "base" }));
  const me = people.find((h) => h.name === S.SEED_USER_NAME) || people.find((h) => String(h.name || "").split(" ")[0] === S.SIGNED_IN_AS);
  const [email, setEmail] = useState("");
  const chosen = people.find((h) => h.email === (email || (me && me.email)));
  const [sendXeroOn, setSendXeroOn] = useState(true);
  const [tried, setTried] = useState(false);
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const ready = !!chosen && files.length > 0;
  const FORM_ROW_X = 33;
  const addFiles = (list) => {
    const ok = Array.from(list || []).filter((f) => (f.type || "").startsWith("image/") || f.type === "application/pdf" || /\.pdf$/i.test(f.name));
    if (!ok.length) { setMsg("Only photos and PDFs can be added."); return; }
    setMsg("");
    take(ok);
  };
  const process = async () => {
    if (busy) return;
    if (!ready) { setTried(true); return; }
    setBusy(true);
    setMsg("");
    try {
      const rec = await buildReceiptRecord(files, "reimbursement", { person: chosen, paid: true, xero: sendXeroOn });
      clear();
      onAdded(rec);
    } catch (e) {
      setMsg(e.message || "That did not go through. Try again.");
      setBusy(false);
    }
  };
  const lineRow = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: `0 ${EDGE}px`, minHeight: CARD_ROW_HEIGHT, boxSizing: "border-box" };
  const fileRow = (key, name, right) => jsxs("div", { style: { ...lineRow, padding: `0 ${FORM_ROW_X}px`, ...DIV(18), minHeight: CARD_ROW_HEIGHT + 1 }, children: [
    jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0 }, children: [
      jsx(FileText, { size: ICON.size, strokeWidth: ICON.stroke, color: ICON.accent, style: { flexShrink: 0, marginLeft: -2 } }, "i"),
      jsx("span", { style: { fontFamily: FONT, fontSize: TYPE.small, color: C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: name }, "n")
    ] }),
    right
  ] }, key);
  const noFile = tried && files.length === 0;
  return jsxs("div", { children: [
    jsx(TopBar, { title: "Add Reimbursement", onBack: () => { clear(); onBack(); } }),
    jsxs("div", { style: PAGE_BODY, children: [
      rows === null && jsx(ViewCard, { children: jsx(InfoRow, { compact: true, first: true, label: "Team", value: "Reading team" }) }),
      error && jsx(ViewCard, { children: jsx(InfoRow, { compact: true, first: true, label: "Team", value: error }) }),
      rows && formCard([jsx(Field, { label: "Team Member", children: jsx(SelectInput, { "aria-label": "Team member", value: chosen ? chosen.email : "", onChange: (e) => setEmail(e.target.value), children: people.map((h) => jsx("option", { value: h.email, children: preferredFull(h.name) }, h.email)) }) })]),
      jsxs("div", { onDragOver: (ev) => { ev.preventDefault(); if (!over) setOver(true); }, onDragLeave: () => setOver(false), onDrop: (ev) => { ev.preventDefault(); setOver(false); addFiles(ev.dataTransfer.files); }, style: joinedCard, children: [
        jsx("div", { style: { padding: "12px 16px" }, children: jsxs("div", { style: { height: 48, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "0 14px", border: `1px dashed ${over ? C.orange : noFile ? DANGER_RED : C.field}`, borderRadius: CARD_RADIUS, background: over ? C.tint : C.white, fontFamily: FONT }, children: [
          jsxs("div", { style: { display: "flex", flexDirection: "column", minWidth: 0 }, children: [
            jsx("span", { style: { fontSize: TYPE.body, fontWeight: WEIGHT.bold, lineHeight: 1.2, color: noFile ? DANGER_RED : C.text }, children: "Receipt" }),
            jsx("span", { style: { fontSize: TYPE.small, lineHeight: 1.2, color: C.mid }, children: "Drag and drop a file here" })
          ] }),
          jsx(IconButton, { Icon: Upload, onClick: () => pickFile((f) => addFiles([f])), aria: "Upload receipt" })
        ] }) }),
        files.map((x, i) => fileRow(`f${i}`, x.file.name, jsxs("div", { style: { display: "flex", flexShrink: 0 }, children: [
          x.url && jsx(IconButton, { Icon: BsEye, onClick: () => DOC_VIEW.open && DOC_VIEW.open({ title: x.file.name, kind: "image", url: x.url }), aria: `View ${x.file.name}` }),
          jsx(IconButton, { Icon: BsXCircleFill, onClick: () => dropOne(i), aria: `Remove ${x.file.name}`, tone: "danger" })
        ] }))),
        files.length > 0 && jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: CARD_ROW_HEIGHT + 1, padding: `0 ${FORM_ROW_X}px`, boxSizing: "border-box", ...DIV(18) }, children: [
          jsx("span", { style: { fontSize: TYPE.body, fontWeight: WEIGHT.bold, color: C.text, lineHeight: 1.3, textWrap: "balance" }, children: "Send to Xero" }),
          jsx("button", { role: "switch", "aria-checked": sendXeroOn, "aria-label": "Send to Xero", onClick: () => setSendXeroOn((v) => !v), style: { position: "relative", flexShrink: 0, alignSelf: "center", width: 40, height: 22, border: 0, padding: 0, borderRadius: 11, cursor: "pointer", backgroundColor: sendXeroOn ? C.orange : C.field, transition: "background-color 160ms ease" }, children: jsx("span", { style: { position: "absolute", top: 2, left: sendXeroOn ? 20 : 2, width: 18, height: 18, borderRadius: 9, backgroundColor: C.white, boxShadow: "0 1px 2px rgba(0,0,0,0.3)", transition: "left 160ms ease" } }) })
        ] }, "xero")
      ] }),
      msg && jsx("span", { role: "alert", style: { fontSize: TYPE.small, color: C.orange, lineHeight: 1.4 }, children: msg }),
      jsx(ActionRow, { buttons: [
        { label: "Cancel", onClick: () => { clear(); onBack(); }, disabled: busy, style: { borderRadius: RADIUS.card, boxShadow: LIFT_SHADOW } },
        { label: busy ? "Saving" : "Processed", onClick: process, disabled: busy, style: { borderRadius: RADIUS.card, boxShadow: LIFT_SHADOW } }
      ] })
    ] })
  ] });
}

// Finance, Receipts. The reimbursement inbox for the directors. Processed sends the receipt to Xero as a bill and the count on the People home returns to zero.
function EomScreen({ onBack }) {
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState("");
  const [pd, setPd] = useState(null);
  const pick = useRef(null);
  const now = new Date();
  const pm = new Date(Date.UTC(now.getFullYear(), now.getMonth() - 1, 1));
  const month = `${pm.getUTCFullYear()}-${String(pm.getUTCMonth() + 1).padStart(2, "0")}`;
  const monthName = (ym) => /^\d{4}-\d{2}$/.test(String(ym || "")) ? `${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}` : "";
  const money = (n) => `$${Number(n || 0).toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const dots = (iso) => String(iso || "").slice(0, 10).split("-").reverse().join(".");
  const run = async (file) => {
    if (!file || busy) return;
    setBusy(true); setRes(null); setPd(null); setName(file.name);
    try {
      const buf = new Uint8Array(await file.arrayBuffer());
      let bin = "";
      for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
      if (PREVIEW_BYPASS_AUTH) { setRes({ ok: true, supplier: "Samios", account: "10080", month, stmtTotal: 16388, xeroTotal: 16388, difference: 0, balanced: true, counts: { statement: 69, matched: 69, different: 0, missing: 0, notOnStatement: 0 }, different: [], missing: [], notOnStatement: [] }); }
      else setRes(await profileApi("/api/eom/check", { method: "POST", body: JSON.stringify({ pdf: btoa(bin) }) }) || { ok: false, error: "No answer." });
    } catch (e) { setRes({ ok: false, error: String(e && e.message || "That did not go through.").slice(0, 240) }); }
    setBusy(false);
  };
  const body = { display: "flex", flexDirection: "column", gap: 4, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 12, color: RXD.grey, lineHeight: 1.3 };
  const big = { fontSize: 20, fontWeight: 700, color: RXD.ink, lineHeight: 1.2 };
  const row = (a, b, k) => jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 12 }, children: [jsx("span", { children: a }), jsx("span", { style: { color: RXD.ink, fontWeight: 700, whiteSpace: "nowrap" }, children: b })] }, k);
  const tag = (x) => `${x.credit ? "Credit " : ""}${x.number}`;
  const list = (label, headline, items, f, bad) => items && items.length ? jsx(RxDCard, { label, headline, ruleColor: bad ? DANGER_RED : void 0, accentColor: bad ? DANGER_RED : void 0, children: jsx("div", { style: body, children: items.map((x, k) => row(`${tag(x)}${x.date ? `  ${dots(x.date)}` : ""}`, f(x), k)) }) }) : null;
  const r = res;
  const stLines = r && r.ok && Array.isArray(r.lines) ? r.lines : [];
  const ap = r && r.ok && r.applied ? r.applied : null;
  const appliedRows = [];
  if (ap) {
    if (ap.paid > 0.005) appliedRows.push(row("Paid in Xero", money(ap.paid), "ap"));
    (ap.elsewhere || []).forEach((e, k) => appliedRows.push(row(`Credit ${e.credit}  ${dots(e.creditDate)}  to ${e.invoice}`, money(e.amount), `ae${k}`)));
    const rest = Math.round((ap.credit - (ap.elsewhere || []).reduce((t, e) => t + e.amount, 0)) * 100) / 100;
    if (rest > 0.005) appliedRows.push(row("Credit applied in Xero", money(rest), "ac"));
  }
  const setPlanned = async () => {
    if (!pd || pd.busy || !pd.date) return;
    const ids = stLines.map((x) => x.id).filter(Boolean);
    setPd({ ...pd, busy: true, out: null });
    let out;
    try { out = PREVIEW_BYPASS_AUTH ? { ok: false, error: "Not available in preview." } : await profileApi("/api/eom/planned-date", { method: "POST", body: JSON.stringify({ date: pd.date, ids }) }); }
    catch (e) { out = { ok: false, error: String(e && e.message || "That did not go through.").slice(0, 240) }; }
    setPd({ date: pd.date, busy: false, out: out || { ok: false, error: "Xero did not answer." } });
  };
  const todo = stLines.filter((x) => x.match !== "matched");
  const done = stLines.filter((x) => x.match === "matched");
  return jsxs(RxDPage, { onBack, headline: "End of\n*Month*", children: [
    jsx(RxDCard, { label: "Statement", headline: res && res.ok && res.supplier ? `${res.supplier} *${monthName(res.month)}*` : "Check a *Statement*", corner: jsx(RxDSend, { onClick: () => pick.current && pick.current.click(), disabled: busy, aria: "Choose the statement PDF" }), children: jsx("div", { style: body, children: busy ? "Checking against Xero." : name || "Choose the statement PDF to check." }) }),
    jsx("input", { ref: pick, type: "file", accept: "application/pdf,.pdf", style: { display: "none" }, onChange: (e) => { const f = e.target.files && e.target.files[0]; e.target.value = ""; run(f); } }),
    r && (r.ok === false || r.error) && jsx(RxDCard, { label: "Result", headline: "Needs *Attention*", ruleColor: DANGER_RED, accentColor: DANGER_RED, children: jsx("div", { style: { ...body, color: DANGER_RED }, children: String(r.error || "It did not go through.") }) }),
    r && r.ok && jsx(RxDCard, { label: `Account ${r.account || ""}`, headline: r.balanced ? "*Balanced*" : "Out of *Balance*", ruleColor: r.balanced ? void 0 : DANGER_RED, accentColor: r.balanced ? void 0 : DANGER_RED, children: jsxs("div", { style: body, children: [
      jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }, children: [
        jsxs("div", { children: [jsx("div", { children: "Statement" }), jsx("div", { style: big, children: money(r.stmtTotal) })] }),
        jsxs("div", { style: { textAlign: "right" }, children: [jsx("div", { children: "Xero" }), jsx("div", { style: big, children: money(r.xeroTotal) })] })
      ] }),
      row("Difference", money(r.difference), "d"),
      row("Lines on the statement", String(r.counts.statement), "s"),
      row("Matched", String(r.counts.matched), "m")
    ] }) }),
    r && r.ok && r.balanced && jsx(RxDCard, { label: "Xero", headline: "Planned *Date*", corner: jsx(RxDSend, { onClick: pd && pd.date ? setPlanned : () => setPd({ date: "", busy: false, out: null }), disabled: !!(pd && pd.busy), aria: pd ? "Set the planned date on every bill found in Xero" : "Choose a planned date" }), children: jsxs("div", { style: body, children: [
      !pd && jsx("div", { children: "Set a planned payment date on every bill found in Xero." }),
      pd && jsx("input", { type: "date", "aria-label": "Planned date", value: pd.date, onChange: (e) => setPd({ date: e.target.value, busy: false, out: null }), style: { display: "block", width: "100%", boxSizing: "border-box", border: 0, outline: "none", borderRadius: 7, padding: 12, backgroundColor: "#ececea", color: "#434343", fontFamily: ALLER_FONT, fontSize: 16 } }),
      pd && pd.busy && jsx("div", { children: "Setting the date in Xero." }),
      pd && pd.out && pd.out.error && jsx("div", { style: { color: DANGER_RED }, children: String(pd.out.error) }),
      pd && pd.out && pd.out.total != null && jsx("div", { style: { color: pd.out.ok ? RXD.ink : DANGER_RED, fontWeight: 700 }, children: `${pd.out.set} of ${pd.out.total} bills now have ${dots(pd.date)}.` }),
      pd && pd.out && (pd.out.failed || []).map((t, k) => jsx("div", { style: { color: DANGER_RED }, children: t }, "pf" + k))
    ] }) }),
    appliedRows.length > 0 && jsx(RxDCard, { label: "Not on the statement", headline: "Applied in *Xero*", children: jsx("div", { style: body, children: appliedRows }) }),
    todo.length > 0 && jsx(RxDCard, { label: "Statement", headline: "To *Check*", ruleColor: DANGER_RED, accentColor: DANGER_RED, children: jsx("div", { style: body, children: todo.map((x, k) => { const d = (r.different || []).find((y) => y.number === x.number && !!y.credit === !!x.credit); return row(`${tag(x)}  ${dots(x.date)}`, d ? `${money(x.amount)} vs Xero ${money(d.xeroAmount)}` : `${money(x.amount)} not in Xero`, k); }) }) }),
    r && r.ok && r.notOnStatement && r.notOnStatement.length > 0 && jsx(RxDCard, { label: "Xero", headline: "Not on *Statement*", ruleColor: DANGER_RED, accentColor: DANGER_RED, children: jsx("div", { style: body, children: r.notOnStatement.map((x, k) => row(`${tag(x)}${x.date ? `  ${dots(x.date)}` : ""}`, money(x.total), k)) }) }),
    done.length > 0 && jsx(RxDCard, { label: "Statement", headline: "*Matched*", children: jsx("div", { style: { ...body, textDecoration: "line-through" }, children: done.map((x, k) => row(`${tag(x)}  ${dots(x.date)}`, money(x.amount), k)) }) })
  ] });
}

// Finance, Receipts, in the DFP block style. Reimbursement requests waiting for the office: one card each with the view, decline and delete tiles and the send plane for Processed, then the history.
function RxDRcInbox({ r, onPaid, onResent, onManual, onDecline, onDelete, canEdit }) {
  const checking = r.status === "checking";
  const [ask, setAsk] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const name = preferredFull(r.by);
  const run = async (fn) => {
    setBusy(true);
    setErr("");
    try { await fn(); } catch (e) { setErr(e.message || "That did not go through. Try again."); setBusy(false); }
  };
  const paid = () => { setAsk(null); run(async () => { await receiptSendXeroAll(r.itemId); await onPaid(); }); };
  const sendAgain = () => run(async () => { onResent(); await receiptSendXeroAll(r.itemId); setBusy(false); });
  const byHand = () => setAsk({ lines: [`Confirm you have entered the bill for ${name}${r.amount ? ` $${r.amount}` : ""} in Xero yourself.`, `${name} will see it marked as processed.`], onConfirm: () => { setAsk(null); run(async () => { await onManual(); }); } });
  const askPaid = () => !busy && setAsk({ lines: [`Confirm you have processed the reimbursement for ${name}${r.amount ? ` $${r.amount}` : ""}.`, `The receipt will be sent to Xero as a bill and ${name} will see it marked as processed.`], onConfirm: paid });
  const parts = name.split(" ");
  const items = rcItems(r);
  const dateLine = fmtDMY(parseISO(r.date));
  const head = parts.length > 1 ? `${parts.slice(0, -1).join(" ")} *${parts[parts.length - 1]} ${dateLine}*` : `*${name} ${dateLine}*`;
  const lines = [r.amount ? `$${r.amount}` : "", r.text || ""].filter(Boolean);
  const body = { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP };
  const thumb = (it, i) => {
    const shot = r.photos && r.photos[i] && r.photos[i].view;
    return jsx("button", { type: "button", key: `th${i}`, onClick: () => { setErr(""); openReceipt(r, i).catch((e) => setErr(e.message || "That could not be opened.")); }, "aria-label": items.length > 1 ? `Open file ${i + 1} of ${items.length}` : `Open receipt from ${name}`, style: { width: 64, height: 64, flexShrink: 0, boxSizing: "border-box", padding: 0, margin: 0, borderRadius: 7, border: `1px solid ${RXD.pale}`, backgroundColor: shot ? RXD.white : RXD.grey, color: RXD.white, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", cursor: "pointer", position: "relative" }, children: shot ? jsx("img", { src: shot, alt: "", style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) : jsx(BsFilePdf, { size: 26, color: "currentColor" }) });
  };
  return jsxs(Fragment, { children: [
    jsx(RxDCard, { label: String(r.id || "").startsWith("inc-") ? "Incentive Reimbursement" : "Reimbursement", headline: head, ruleColor: RXD.spareBlue, accentColor: RXD.spareBlue, children: jsxs("div", { style: body, children: [
      lines.length ? jsx("div", { style: { padding: `${RXD_GAP}px 0`, fontFamily: ALLER_FONT, fontWeight: 400, display: "flex", flexDirection: "column", gap: 3 }, children: lines.map((t, i) => jsx("div", { style: { fontSize: 12, color: RXD.grey, lineHeight: 1.25, overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: t }, i)) }) : null,
      err ? jsx("div", { style: { fontFamily: ALLER_FONT, fontSize: 12, color: DANGER_RED, paddingBottom: RXD_GAP, lineHeight: 1.3 }, children: err }) : null,
      jsxs("div", { style: { borderTop: `1px solid ${RXD.pale}`, padding: `${RXD_GAP}px 0`, display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 }, children: [
        ...items.map(thumb),
        jsxs("span", { style: { marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }, children: [
          canEdit && S.ACCESS.business && !checking ? jsx("button", { type: "button", onClick: () => !busy && run(onDecline), disabled: busy, "aria-label": `Decline reimbursement for ${name}`, style: { width: 34, height: 34, flexShrink: 0, boxSizing: "border-box", padding: 0, margin: 0, borderRadius: 7, border: `1px solid ${DANGER_RED}`, backgroundColor: RXD.white, display: "flex", alignItems: "center", justifyContent: "center", cursor: busy ? "default" : "pointer", opacity: busy ? 0.45 : 1 }, children: jsx(X, { size: 18, strokeWidth: ICON.stroke, color: DANGER_RED }) }) : null,
          onDelete ? jsx(RxDTrash, { onClick: () => !busy && run(onDelete), disabled: busy, aria: `Delete receipt from ${name}` }) : null
        ] })
      ] })
    ] }) }),
    checking && r.xero === "missing" && canEdit && S.ACCESS.business ? jsx(RxDCard, { label: "Xero", headline: "Not *Seen*", ruleColor: DANGER_RED, accentColor: DANGER_RED, corner: jsxs("span", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
      jsx(RxDTpTile, { Icon: BsCheck, bg: RXD.grey, onClick: () => !busy && byHand(), disabled: busy, aria: `Entered in Xero by hand for ${name}` }),
      jsx(RxDSend, { onClick: () => !busy && sendAgain(), disabled: busy, aria: `Send receipt for ${name} to Xero again` })
    ] }), children: jsx("div", { style: { fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 12, lineHeight: 1.3, color: DANGER_RED }, children: "The bill has not appeared in Xero. It stays here and is not processed. Send it again, or tick if you entered it by hand." }) }) : null,
    !checking && canEdit && S.ACCESS.business ? jsx(RxDCard, { label: "Ready to reimburse", headline: "Reimbursement *Processed*", ruleColor: RXD.spareBlue, accentColor: RXD.spareBlue, corner: jsx(RxDSend, { onClick: askPaid, disabled: busy, aria: `Mark reimbursement for ${name} processed` }) }) : null,
    ask && jsx(ServiceConfirm, { lines: ask.lines, onConfirm: ask.onConfirm, confirmLabel: ask.confirmLabel, alt: ask.alt, onCancel: () => setAsk(null) })
  ] });
}

function FinanceReceipts({ requests, setRequests, onBack }) {
  const [adding, setAdding] = useState(false);
  const [note, setNote] = useState("");
  const canAdd = !!S.ACCESS.developer && !S.VIEW_AS;
  const all = requests.filter((r) => r.kind === "receipt" && r.receiptType === "reimbursement");
  const waiting = all.filter((r) => r.status === "submitted" || r.status === "checking");
  const done = all.filter((r) => r.status === "paid" || r.status === "declined");
  const patch = (id, fn) => setRequests((list) => list.map((x) => x.id === id ? fn(x) : x));
  if (adding && canAdd) return jsx(AddReimbursement, { onBack: () => setAdding(false), onAdded: (rec) => { setRequests((list) => [rec, ...list]); setAdding(false); setNote(`Reimbursement added for ${preferredFull(rec.by)}.`); } });
  return jsx(RxDAccentCtx.Provider, { value: RXD_FIN_ACCENT, children: jsxs(RxDPage, { onBack, headline: "Team\n*Receipts*", children: [
    note && jsx(RxDTpNote, { children: note }, "note"),
    jsx(RxDCard, { dark: true, strip: RXD.spareGreen, noRule: true, label: "Reimbursements", headline: waiting.length ? `${waiting.length} *Waiting*` : "All *Clear*", children: jsx("div", { style: { fontFamily: ALLER_FONT, fontWeight: 400, marginTop: 6, fontSize: 12, letterSpacing: "-0.01em", color: RXD.pale }, children: waiting.length ? "Pay from the NAB, then send it on as Processed" : "Nothing is waiting to be reimbursed" }) }, "top"),
    ...waiting.map((r) => jsx(RxDRcInbox, { r, canEdit: true, onPaid: () => receiptStatusSave(r, "paid").then((res) => patch(r.id, (x) => res && res.status === "checking" ? { ...x, status: "checking", xero: "waiting" } : { ...x, status: "paid", doneDate: todayISO() })), onResent: () => patch(r.id, (x) => ({ ...x, xero: "waiting" })), onManual: () => receiptStatusSave(r, "paid", { manual: true }).then(() => patch(r.id, (x) => ({ ...x, status: "paid", doneDate: todayISO(), xero: "manual" }))), onDecline: () => receiptStatusSave(r, "declined").then(() => patch(r.id, (x) => ({ ...x, status: "declined", doneDate: todayISO() }))), onDelete: () => receiptDelete(r).then(() => setRequests((list) => list.filter((x) => x.id !== r.id))) }, r.id)),
    ...rcMonthCards(done, true, "Nothing has been reimbursed yet")
  ] }) });
}

function TeamPayslipsScreen({ onBack }) {
  const { rows, error } = useXeroStaff();
  const [pick, setPick] = useState("");
  const [openId, setOpenId] = useState(null);
  const current = (rows || []).filter((x) => x.status === "ACTIVE" || !x.status).sort((a, b) => staffShown(a).localeCompare(staffShown(b), "en-AU", { sensitivity: "base" }));
  if (openId && pick) return jsx(PayslipScreen, { id: openId, employeeId: pick, onBack: () => setOpenId(null) });
  return jsxs("div", { children: [
    jsx(TopBar, { title: "Team Payslips", onBack }),
    jsxs("div", { style: PAGE_BODY, children: [
      rows === null && jsx(ViewCard, { children: [jsx(InfoRow, { compact: true, first: true, label: "Team", value: "Reading team" }, "l")] }),
      error && jsx(ViewCard, { children: [jsx(InfoRow, { compact: true, first: true, label: "Team", value: error }, "e")] }),
      rows && jsx(Field, { label: "Team Member", children: jsxs(SelectInput, { "aria-label": "Team Member", value: pick, onChange: (e) => setPick(e.target.value), children: [
        current.map((e) => jsx("option", { value: e.id || e.name, children: staffShown(e) }, e.id || e.name))
      ] }) })
    ] }),
    pick && jsx(PayslipList, { embedded: true, employeeId: pick, onOpen: (id) => setOpenId(id) }, pick)
  ] });
}

  return { EomScreen, ExpenseDetail, ExpensesList, FinanceReceipts, TeamPayslipsScreen, TeamTimesheets };
}

var RSV_SHARED_PAYFIN = { get ACCESS() { return ACCESS; }, ALLER_FONT, ActionRow, BsArrowRepeat, BsCalendarCheck, BsCheck, BsCopy, BsEye, BsFilePdf, BsGraphUpArrow, BsPencilSquare, BsTrash3, BsXCircleFill, C, CARD_HEIGHTS, CARD_RADIUS, CARD_ROW_HEIGHT, CARD_TEXT, CHECKBOX, ChevronsLeft, CloudBackup, CloudUpload, DANGER_RED, DIALOG, DIV, DOC_VIEW, DOW_FULL, DialogFrame, EDGE, EditField, ExpenseCheck, FLEET_API_URL, FONT, Field, FileText, FolderCheck, Fragment, ICON, IconButton, InfoRow, LIFT_SHADOW, L_Check, L_ChevronRight, NOT_RECORDED, OVERLAY, PAGE_BODY, PAGE_BODY_SCROLL, PEOPLE_FINANCE_TILES, PREVIEW_BYPASS_AUTH, PayslipA4, PayslipList, PeopleTiles, RADIUS, ROW, RXD, RXD_FIN_ACCENT, RXD_GAP, RXD_SHADOW, RXD_TP_DAYS, RXD_TS_PILL, RxDAccentCtx, RxDCard, RxDGrid, RxDPage, RxDSend, RxDTpHero, RxDTpLine, RxDTpNote, RxDTpRow, RxDTpShell, RxDTpTile, RxDTpTotals, RxDTrash, RxDTsNote, RxDTsPill, SCREEN_COL, get SEED_USER_NAME() { return SEED_USER_NAME; }, get SIGNED_IN_AS() { return SIGNED_IN_AS; }, SectionDivider, SelectInput, SentNote, ServiceConfirm, TYPE, TopBar, Upload, get VIEW_AS() { return VIEW_AS; }, ViewCard, WEIGHT, X, addDays, buildReceiptRecord, byShown, expIso, expenseDates, expenseWeeks, fmtDMY, fmtMoney, fmtStamp, formCard, getApiToken, joinedCard, jsx, jsxs, loadJsPDF, loadPayslip, makePayslipPdf, openReceipt, parseISO, payslipFileName, pickFile, polFetch, preferredFull, profileApi, rcItems, rcMonthCards, receiptSendXeroAll, receiptStatusSave, rowOf, savePayslipPdf, staffShown, to12, todayISO, useDesktop, useEffect, useLandscape, useReceiptFiles, useRef, useState, useXeroStaff, xeroHours };

var PAYFIN_STUB = new Proxy({}, { get: () => () => null });

var PF = PAYFIN_ENABLED ? payfinFactory(RSV_SHARED_PAYFIN) : PAYFIN_STUB;


var SX_FREQS = [["weekly", "Weekly"], ["fortnightly", "Fortnightly"], ["monthly", "Monthly"], ["quarterly", "Quarterly"], ["annually", "Annually"], ["once", "One-off Payment"]];
// Expenses in the new dark dress (Finance dashboard, Sandbox): the whole Expenses tile as one pane, week cards, add and edit form, dialogs. Same data and rules as ExpensesList and ExpenseDetail.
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
        jsx("button", { type: "button", className: "xbtn", onClick: onCancel, children: "Cancel" }),
        jsx("button", { type: "button", className: "xbtn go", disabled: !ready, onClick: () => onConfirm(e, variableOcc ? (thisAmt === "" ? null : Number(thisAmt)) : void 0), children: isNew ? "Add Expense" : "Confirm Changes" })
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
    const el = document.querySelector(".sx");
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
    setTimeout(() => onClose(expIso(a.w.start), true), CHECK_HOLD_MS);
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
        jsx("button", { type: "button", className: "xchk" + (done ? " on" : "") + (isHist(w) ? " lock" : ""), disabled: isHist(w), role: "checkbox", "aria-checked": done, "aria-label": `${done ? "Unmark" : "Mark"} ${it.e.name} paid`, onClick: () => tick(w, it), children: done ? jsx(SxCheck, { strokeWidth: 1.6 }) : null }),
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
    closeAsk ? dlg("Week Completed", ["This is the last open expense in the week.", jsx("br", { key: "b" }), "Confirm to complete it and close off this week."], [jsx("button", { type: "button", key: "no", className: "xbtn", onClick: () => setCloseAsk(null), children: "Cancel" }), jsx("button", { type: "button", key: "ok", className: "xbtn go", onClick: confirmClose, children: "Confirm Close" })], jsx(SxCalCheck, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) : null,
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
        ...rcItems(r).map((it, i, arr) => tile("", arr.length > 1 ? `View file ${i + 1} of ${arr.length}` : `View receipt from ${name}`, SxEye, () => view(r, i), sending)),
        canAct ? tile("bad", `Decline reimbursement for ${name}`, SxX, () => { if (busy) return; setDnote(""); setDecl(decl === r.id ? "" : r.id); }, busy || sending) : null,
        canAct ? tile("bad", `Delete receipt from ${name}`, SxTrash, () => !busy && doDelete(r), busy || sending) : null,
        canAct ? (declining ? jsx("button", { type: "button", className: "xbtn go", disabled: busy, onClick: () => !busy && doDecline(r), children: "Decline" }) : jsx("button", { type: "button", className: "xbtn go", disabled: busy || sending, onClick: () => confirm("Reimbursement Processed", [`Confirm you have processed the reimbursement for ${name}.`, `The receipt will be sent to Xero as a bill and ${name} will see it marked as processed.`], () => doPaid(r), SxCheck), children: "Processed" })) : null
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
        jsxs("div", { className: "xdtile", children: [jsx("b", { children: d.getDate() }), jsx("small", { children: MON_FULL[d.getMonth()].slice(0, 3).toUpperCase() })] }),
        jsxs("span", { className: "xname", style: { flex: 1 }, children: [jsx("span", { className: "xt", children: isInc(r) ? "Incentive reimbursement" : "Reimbursement" }), jsx("small", { className: r.status === "declined" ? "late" : "", children: `${preferredFull(r.by)}${t ? ` at ${t[0]}` : ""}${r.status === "declined" ? ", Declined" : ""}` })] }),
        jsxs("span", { className: "xicons", children: [...rcItems(r).map((it, i, arr) => tile("", arr.length > 1 ? `View file ${i + 1} of ${arr.length}` : `View receipt from ${preferredFull(r.by)}`, SxEye, () => view(r, i)))] })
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
  const headCard = jsx("section", { className: "surface xovh xrhead", "aria-label": "Reimbursement Receipts", children: jsxs("div", { className: "heading-label", children: [jsx(SxReceipt, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Reimbursement Receipts" }) })] }) });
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

Object.assign(RSV, { PayslipList, ProfileMessage, expIso, expenseMigrate, expenseDates, expenseWeeks, useLandscape, PF, SxExpenses, SxReceipts });
