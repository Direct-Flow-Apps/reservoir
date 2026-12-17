// sinajee-PersonalHome-2026.12.17-v6
// log sinajee-PersonalHome-2026.12.17-v6: Team Profiles tabs, Leave Entitlements to Leave tab, classification column, licence number and expiry on one line
// log sinajee-PersonalHome-2026.12.17-v5: Leave Balances Hours and Days labels, Superannuation Statutory Rate label, HR in the top right menu, probation date in accent colour, termination date column (Worker w6)
// log sinajee-PersonalHome-2026.12.17-v4: LeavePlus add and plumbing award only, preferred name blank, red map pin, dropdown, Time with DFP label
// log sinajee-PersonalHome-2026.12.17-v3: Team Profiles tab cards and alignment, leave loading from Xero, salary sacrifice line
// log sinajee-PersonalHome-2026.12.17-v2: Component IDs, HR rename, voice guide cleanup, hamburger drop down
// log sinajee-PersonalHome-2026.12.17-v1: Top Bar in the core, menu alert line from tile badges, swoosh in the style sheet, Finance Quick Links and Resources from the template
// log sinajee-PersonalHome-2026.12.16-v1: Finance on shared task cards, checkbox hold and task lists in the core, Finance as its own file, Active staff names for task assign list
// log sinajee-PersonalHome-2026.12.15-v2: Team Profiles: Employment, Credentials, Financial, Pay and Leave tabs
// log sinajee-PersonalHome-2026.12.15-v1: Payroll payday view, department alert bars, Expense Transfer label
// log sinajee-PersonalHome-2026.12.14-v3: x
// log sinajee-PersonalHome-2026.12.14-v2: x
// log sinajee-PersonalHome-2026.12.14-v1: x
// log sinajee-PersonalHome-2026.12.08-v1: Send Notice tile, End of Month applied in Xero card, timesheet history all weeks with XeroMe card
// log sinajee-PersonalHome-2026.12.04-v2: Summer hours notice
// log sinajee-PersonalHome-2026.12.04-v1: Summer hours notice
// log sinajee-PersonalHome-2026.12.03-v1: Reason for Leave on short notice annual leave
// log sinajee-PersonalHome-2026.12.02-v4: Declined leave history shows acknowledged
// log sinajee-PersonalHome-2026.12.02-v3: Declined leave reason, acknowledge pop up, Worker number on Development
// log sinajee-PersonalHome-2026.12.02-v2: Receipts: optional Notes card for a reimbursement
// Personal Home Screen: my file, leave, timesheets, payslips, documents, requests, credentials
import { createPortal as rxCreatePortal } from "react-dom";
import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, Fragment } from "react";
import { ArrowUpDown as L_Sort, RefreshCw as L_Refresh, ShieldAlert as L_ShieldAlert, ShieldCheck as L_ShieldCheck, LockOpen as L_LockOpen, FolderPlus as L_FolderPlus, FolderOutput as L_FolderOut, CheckCheck as L_CheckCheck, MailX as L_MailX, Folder as L_Folder, FolderOpen as L_FolderOpen, HardDrive as L_HardDrive, File as L_File, Send as L_SendPlane, Reply as L_Reply, ReplyAll as L_ReplyAll, Forward as L_Forward, FolderInput as L_FolderInput, Archive as L_Archive, ArchiveRestore as L_ArchiveRestore, Settings as L_Cog, Flag as L_Flag, Tag as L_Tag, Contact as L_Contact, Camera as L_Camera, Download as L_Download, ChevronUp as L_ChevronUp, ChevronDown as L_ChevronDown, Check as L_Check, ChevronsUpDown as L_ChevronsUpDown, ChevronsDown as L_ChevronsDown, ChevronsLeft as L_ChevronsLeft, ChevronsRight as L_ChevronsRight, ChevronsUp as L_ChevronsUp, Search as L_Search, CloudUpload as L_CloudUpload, FolderCheck as L_FolderCheck, CalendarDays as L_CalendarDays, Clock as L_Clock, Zap as L_Zap, ExternalLink as L_ExternalLink, ReceiptText as L_ReceiptText, FileText as L_FileText, ListTodo as L_ListTodo, SquarePlus as L_SquarePlus, Share2 as L_Share2, Upload as L_Upload, Volume2 as L_Volume2, Pause as L_Pause, Square as L_Stop, Play as L_Play, ChevronLeft as L_ChevronLeft, ChevronRight as L_ChevronRight, BellOff as L_BellOff, StickyNote as L_StickyNote, FlagOff as L_FlagOff, Plus as L_Plus, Paperclip as L_Paperclip, Save as L_Save, Bold as L_Bold, Link2 as L_Link2, Pencil as L_Pencil, Trash2 as L_Trash2, LogOut as L_LogOut, Menu as L_Menu, Minus as L_Minus, X as L_X, Italic as L_Italic, Underline as L_Underline, Strikethrough as L_Strike, List as L_List, ListOrdered as L_ListOrdered, IndentIncrease as L_IndentIn, IndentDecrease as L_IndentOut, Palette as L_Palette, Highlighter as L_Highlighter, AlignLeft as L_AlignL, AlignCenter as L_AlignC, AlignRight as L_AlignR, RemoveFormatting as L_ClearFmt, Sparkles as L_Sparkles, Blocks as L_Blocks, Shovel as L_Shovel, FlaskConical as L_Flask, Box as L_Box } from "lucide-react";
import { isPlumbingAward, leaveLoadingText, ANNUAL_LEAVE_DAYS_PER_YEAR, PERSONAL_LEAVE_DAYS_PER_YEAR, probationEnd, XEROME_BLUE, ACCESS, ALLER_FONT, ActionRow, AddressField, BsArrowCounterclockwise, BsCreditCard2Front, BsEye, BsMortarboard, BsPencilSquare, BsPersonBoundingBoxOutline, BsPersonVcard, C, CARD_HEIGHTS, CARD_RADIUS, CARD_SLOTS, CARD_SPACE, CARD_TEXT, CHROME, COL_12, CULTURE_ROW_TILES, Clock, DANGER_RED, DEFAULT_REGION, DIALOG, DOC_VIEW, DOW, DOW_FULL, DialogFrame, Download, DropMenu, EDGE, EditField, FONT, Field, HeaderButton, ICON, ICON_GAP, ICON_HIT, InfoRow, LEAVE_TYPES, MenuTile, NOT_RECORDED, OVERLAY, OVERTIME_OFF, OWN_INBOX_SECTIONS, PAGE_BODY, PAGE_BODY_SCROLL, PDF_FLOAT, PREVIEW_BYPASS_AUTH, PolicyRow, RADIUS, REPORT_SUBJECTS, REQUEST_SUBJECTS, ROW_LABEL, RXD, RXD_GAP, RXD_SHADOW, RXD_TP_DAYS, RXD_TS_PILL, ReportDetail, RxDCard, RxDFField, RxDFRow, RxDFSplit, RxDGrid, RxDHead, RxDLabel, RxDPage, RxDRqSelect, RxDRule, RxDSend, RxDTpHero, RxDTpLine, RxDTpNote, RxDTpPill, RxDTpRow, RxDTpShell, RxDTpTile, RxDTpTotals, RxDTsHero, RxDTsHistory, RxDTsNote, RxDVrRow, SCREEN_COL, SEED_USER_NAME, SIGNED_IN_AS, STAFF_SEED, Search, SectionDivider, SelectInput, SentNote, ServiceConfirm, ServiceDateBox, SmallButton, SplitRow, SubmittedPopup, TILE, TOP_ROW_TILES, TYPE, TopBar, Upload, VOICE, ViewCard, VoiceCardCtx, WEIGHT, X, XERO_LEAVE_TYPES, ackRequired, addDays, breakOf, buildReceiptRecord, buttonStyle, cardStyle, cardSurface, compressImage, dayMinutes, dropOptions, dtBox, expiryTag, fieldRow, fmtDMY, fmtMoney, fmtTime, formCard, fullDriverName, hoursOnly, isLockedDay, isoKeyOf, joinedCard, jsx, jsxs, keyOf, leaveApi, leaveDays, leaveLabel, legacyAutoBreak, loadPdfJs, lockedDayMins, mapsHref, mondayOf, nextPayday, openCardPhoto, parseISO, payDay, pickFile, pickPhotos, polFetch, preferredFor, preferredFull, profileApi, properCase, publicHolidayName, rcMonthCards, repairActions, repairIsDriver, repairNorm, repairNow, repairStage, reqApply, reqNorm, rowOf, satRates, savePayslipPdf, shortFundName, splitMinutes, tenureParts, timesheetApi, to12, todayISO, toolsGet, trainingRow, useDesktop, useLiveTick, usePolicyHits, useReceiptFiles, useVoice, useXeroStaff, vehicleOfficeUpdates, vehicleReportsPending, viewDocument, xeroHours } from "./sinajee-Core.jsx";
import { RSV, CID } from "./sinajee-Core.jsx";




function parseKey(k) {
  const [y, m, dd] = k.split("-").map(Number);
  return new Date(y, m - 1, dd);
}

function fmtDayLong(d) {
  return `${DOW_FULL[d.getDay()]} ${fmtDMY(d)}`;
}

function fmtDay(d) {
  return `${DOW[d.getDay()]} ${fmtDMY(d)}`;
}

var DAY_TYPES = [
  { id: "work", label: "Work Day" },
  { id: "trade_school", label: "Trade School" }
];

function periodMinutes(period) {
  return period.days.reduce((sum, d) => sum + dayMinutes(d), 0);
}

function periodSplit(period, from = 0, to = period.days.length) {
  return period.days.slice(from, to).reduce(
    (t, d, k) => {
      const s = splitMinutes(dayMinutes(d), satRates(d, from + k));
      return { ord: t.ord + s.ord, ot15: t.ot15 + s.ot15, ot2: t.ot2 + s.ot2 };
    },
    { ord: 0, ot15: 0, ot2: 0 }
  );
}

function splitLabel(s) {
  const parts = [];
  if (s.ord > 0) parts.push(`${fmtHours(s.ord)} ordinary`);
  if (s.ot15 > 0) parts.push(`${fmtHours(s.ot15)} at 1.5x`);
  if (s.ot2 > 0) parts.push(`${fmtHours(s.ot2)} at 2x`);
  return parts.join(", ");
}

function fmtHours(m) {
  return (Math.round(m / 60 * 100) / 100).toString();
}

// A week reads Processed only once the pay run that paid it has been filed in Reservoir (filedEnd is the end date of the latest filed pay run). Until then it stays Approved, whatever Xero says. If the filed date is not known the old pay day rule is used.
function effectiveStatus(p, filedEnd) {
  if (p.status === "submitted" && p.approval === "pending") return "submitted";
  const known = typeof filedEnd === "string";
  const filed = known && !!filedEnd && isoKeyOf(addDays(parseKey(p.key), 6)) <= filedEnd;
  if (p.status === "submitted" && (known ? filed : new Date() >= payDay(parseKey(p.key)))) return "processed";
  if (p.status === "submitted" && p.approval === "sent" && (p.xeroStatus === "APPROVED" || p.xeroStatus === "SALARIED" || (known && p.xeroStatus === "PROCESSED"))) return "approved";
  if (p.status === "draft" && periodMinutes(p) === 0) return "notstarted";
  return p.status;
}

// The one place that says which leave covers a day, whatever its type. Both timesheet screens use it. The list comes from the server: every approved leave day of any type, plus requested personal leave days when withPending is set.
function leaveOnDay(days, iso, withPending) {
  return (days || []).find((x) => x.date === iso && (x.status === "approved" || (withPending && x.type === "personal" && x.status === "pending"))) || null;
}
function leaveRateName(x) {
  return x.type === "annual" ? "Annual Leave" : x.type === "personal" ? "Personal Leave" : String(x.typeName || "Leave");
}

function xeroDayHours(sheet, i) {
  return (sheet.lines || []).reduce((t, l) => t + (Number((l.units || [])[i]) || 0), 0);
}

// The chip for a timesheet held in Xero. Xero calls a timesheet Processed as soon as the pay run is posted, but here it reads Approved until the pay run is filed.
function xeroChipStatus(sheet) {
  const st = String(sheet.status || "").toLowerCase() || "draft";
  return st === "processed" && sheet.filedKnown && !sheet.filed ? "approved" : st;
}

// One Xero timesheet, read only: the hours for each day on each pay line, then the week totals.
function XeroSheetScreen({ sheet, onBack }) {
  const monday = parseISO(sheet.start);
  const wide = useDesktop();
  const [lvItems, setLvItems] = useState([]);
  useEffect(() => {
    let live = true;
    leaveApi.me().then((d) => { if (live) setLvItems((d && d.calendar) || []); }, () => {});
    return () => { live = false; };
  }, []);
  const baseLines = (sheet.lines || []).filter((l) => (l.units || []).some((u) => Number(u) > 0));
  const lvByName = new Map();
  [0, 1, 2, 3, 4].forEach((i) => {
    if (xeroDayHours(sheet, i) > 0) return;
    const hit = leaveOnDay(lvItems, isoKeyOf(addDays(monday, i)), false);
    if (!hit) return;
    const nm = leaveRateName(hit);
    const units = lvByName.get(nm) || [0, 0, 0, 0, 0, 0, 0];
    units[i] = Math.round(lockedDayMins() / 60 * 100) / 100;
    lvByName.set(nm, units);
  });
  const lvLines = [...lvByName.entries()].map(([rateName, units]) => ({ rateName, units }));
  const lines = [...baseLines, ...lvLines];
  const nameOf = (l) => l.rateName || "Pay line";
  const lineTotal = (l) => l.units.reduce((a, b) => a + (Number(b) || 0), 0);
  const total = lines.reduce((t, l) => t + lineTotal(l), 0);
  const status = xeroChipStatus(sheet);
  const days = [0, 1, 2, 3, 4, 5].map((i) => {
    const date = addDays(monday, i);
    const parts = lines.map((l) => [nameOf(l), Number((l.units || [])[i]) || 0]).filter(([, v]) => v > 0);
    return { date, parts, hours: parts.reduce((t, [, v]) => t + v, 0) };
  });
  const totalRow = (label, value, k) => jsxs("div", { style: { display: "flex", justifyContent: "center", alignItems: "center", gap: 12, minHeight: 48, borderTop: k ? `1px solid ${RXD.pale}` : 0, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, color: RXD.ink }, children: [
    jsx("span", { children: label }),
    jsx("span", { style: { color: RXD.grey }, children: `${xeroHours(value)} hrs` })
  ] }, label + k);
  return jsx(RxDTpShell, {
    onBack,
    headline: "Weekly\n*Timesheet*",
    wide,
    hero: jsx(RxDTpHero, { label: "Week total", range: `${fmtDMY(monday)} to ${fmtDMY(addDays(monday, 6))}`, total: xeroHours(total), status, chips: days.map((d, i) => ({ d: RXD_TP_DAYS[i], h: xeroHours(d.hours), on: d.hours > 0 })) }),
    children: jsxs(Fragment, { children: [
      jsx(RxDCard, { label: "Day by day", headline: "Daily *Hours*", children: jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -4, marginBottom: -6 }, children: days.map((d, i) => jsx(RxDTpRow, { first: i === 0, date: d.date, name: DOW_FULL[d.date.getDay()], sub: d.parts.length ? "" : "No hours", hours: xeroHours(d.hours), on: d.hours > 0 }, d.date.getTime())) }) }),
      jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: `${RXD_GAP}px 18px ${RXD_GAP}px`, backgroundColor: RXD.white, boxShadow: RXD_SHADOW, textAlign: "center" }, children: [
        jsx(RxDLabel, { color: RXD.grey, children: "Pay lines" }),
        jsx(RxDHead, { text: "Week *Totals*", accent: RXD.orange, color: RXD.ink, size: 18, style: { marginTop: 6 } }),
        jsx(RxDRule, { color: RXD.orange }),
        jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -4 }, children: lines.map((l, k) => totalRow(nameOf(l), lineTotal(l), k)) }),
        jsxs("div", { style: { display: "flex", justifyContent: "center", alignItems: "center", gap: 12, height: 52, borderRadius: 7, padding: "0 16px", marginTop: 12, backgroundColor: RXD.blue, color: RXD.white, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14 }, children: [
          jsx("span", { children: "Total" }),
          jsx("span", { children: `${xeroHours(total)} hrs` })
        ] })
      ] })
    ] })
  });
}

// One list. A new week appears at 6am Monday, and only once the week before it has been submitted. Submitted weeks stay in the list, newest first, with no limit.
function TimesheetList({ periods, onBack, onOpen, xero, onOpenXero }) {
  const now = new Date();
  const thisMonday = mondayOf(now);
  const latest = now < new Date(thisMonday.getTime() + 6 * 3600 * 1000) ? addDays(thisMonday, -7) : thisMonday;
  const todayKey = isoKeyOf(now);
  const xeroReady = !!xero && xero.status !== "loading";
  const xeroItems = xero && xero.status === "ok" ? xero.items : [];
  const entries = new Map();
  xeroItems.forEach((x) => entries.set(x.start, { key: x.start, kind: "xero", sheet: x }));
  const candidates = Array.from({ length: 156 }, (_, i) => addDays(latest, -7 * i));
  candidates.forEach((m) => {
    const k = isoKeyOf(m);
    const p = periods[keyOf(m)];
    if (!entries.has(k) && p && p.status === "submitted") entries.set(k, { key: k, kind: "local", monday: m, period: p });
  });
  // The oldest week that is still open and unpaid is the one to work on. Later weeks stay hidden until it is submitted.
  const open = candidates.filter((m) => !entries.has(isoKeyOf(m)) && isoKeyOf(payDay(m)) >= todayKey).sort((a, b) => a - b)[0];
  if (open && xeroReady) entries.set(isoKeyOf(open), { key: isoKeyOf(open), kind: "open", monday: open, period: periods[keyOf(open)] });
  const list = [...entries.values()].sort((a, b) => a.key < b.key ? 1 : a.key > b.key ? -1 : 0);
  const toItem = (e) => {
    if (e.kind === "xero") {
      const total = e.sheet.totalHours || (e.sheet.lines || []).reduce((t, l) => t + (l.units || []).reduce((a, b) => a + (Number(b) || 0), 0), 0);
      return { key: e.key, kind: e.kind, monday: parseISO(e.sheet.start), hours: xeroHours(total), status: xeroChipStatus(e.sheet), onOpen: () => onOpenXero(e.sheet.id) };
    }
    return { key: e.key, kind: e.kind, monday: e.monday, hours: fmtHours(e.period ? periodMinutes(e.period) : 0), status: e.period ? effectiveStatus(e.period, xero && xero.filedEnd) : "notstarted", onOpen: () => onOpen(e.monday) };
  };
  const items = list.map(toItem);
  const hero = items.find((it) => it.kind === "open") || items[0];
  const fromReservoir = (it) => { const p = periods[keyOf(it.monday)]; return !!p && p.status === "submitted"; };
  const rest = items.filter((it) => it !== hero && fromReservoir(it));
  const xeroOnly = items.filter((it) => it !== hero && !fromReservoir(it));
  const heroItem = hero ? { ...hero, label: hero.kind === "open" ? "This week" : "Latest week", cta: hero.status === "notstarted" || hero.status === "draft" ? "Open timesheet" : "View timesheet" } : null;
  const notes = [
    xero && xero.status === "ok" && xero.note && jsx(RxDTsNote, { children: xero.note }, "xn"),
    xero && xero.status === "failed" && jsx(RxDTsNote, { children: `Could not read your Xero timesheets. ${xero.why || ""}` }, "xf"),
    !xeroReady && jsx(RxDTsNote, { children: "Reading your timesheets" }, "xl")
  ];
  return jsxs(RxDPage, { onBack, headline: "Weekly\n*Timesheets*", children: [
      ...notes,
      heroItem && jsx(RxDTsHero, { item: heroItem }),
      rest.length > 0 && jsx(RxDTsHistory, { items: rest }),
      xeroOnly.length > 0 && jsx(RxDTsHistory, { items: xeroOnly, label: "XeroMe", headline: "Previous *Timesheets*", tone: XEROME_BLUE })
  ] });
}

// A signed document (the employment contract) opened the same way as a payslip: a full screen blurred layer with a Back tile and a Download tile, the PDF pages fitted to the screen width in portrait or landscape.
function StaffDocFloat({ id, title, blob: given, onClose }) {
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
  const [state, setState] = useState({ status: "loading", why: "" });
  const [note, setNote] = useState("");
  const [width, setWidth] = useState(() => typeof window !== "undefined" ? window.innerWidth : 360);
  const host = useRef(null);
  const blobRef = useRef(null);
  const [blobReady, setBlobReady] = useState(false);
  useEffect(() => {
    const onSize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onSize);
    window.addEventListener("orientationchange", onSize);
    return () => {
      window.removeEventListener("resize", onSize);
      window.removeEventListener("orientationchange", onSize);
    };
  }, []);
  useEffect(() => {
    let alive = true;
    if (given) { blobRef.current = given; setBlobReady(true); return () => { alive = false; }; }
    (async () => {
      try {
        const res = await polFetch(`/api/staffdocs/${encodeURIComponent(id)}/file`);
        const blob = await res.blob();
        blobRef.current = blob;
        if (alive) setBlobReady(true);
      } catch (e) {
        if (alive) setState({ status: "failed", why: String(e && e.message || e).slice(0, 200) });
      }
    })();
    return () => { alive = false; };
  }, [id]);
  useEffect(() => {
    const blob = blobRef.current;
    if (!blobReady || !blob) return void 0;
    let alive = true;
    let doc = null;
    (async () => {
      try {
        const box = host.current;
        if (!box) return;
        const type = String(blob.type || "");
        if (type.startsWith("image/")) {
          box.innerHTML = "";
          const img = document.createElement("img");
          img.src = URL.createObjectURL(blob);
          img.style.cssText = "width:100%;height:auto;display:block;background:#ffffff;border-radius:7px";
          box.appendChild(img);
          setState({ status: "ok", why: "" });
          return;
        }
        const pdfjs = await loadPdfJs();
        doc = await pdfjs.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) }).promise;
        if (!alive) return;
        box.innerHTML = "";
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
          if (n === 1) setState({ status: "ok", why: "" });
        }
      } catch (e) {
        if (alive) setState({ status: "failed", why: String(e && e.message || e).slice(0, 200) });
      }
    })();
    return () => {
      alive = false;
      try { if (doc) doc.destroy(); } catch (e) { /* already gone */ }
    };
  }, [blobReady, width]);
  const download = async () => {
    setNote("");
    const blob = blobRef.current;
    if (!blob) return;
    const r = await savePayslipPdf(blob, `${String(title || "Document").replace(/\.pdf$/i, "")}.pdf`);
    if (r === "saved") setNote("Saved to your downloads.");
  };
  return jsxs("div", { role: "dialog", "aria-modal": "true", style: { position: "fixed", inset: 0, zIndex: 1000, display: "flex", flexDirection: "column", backgroundColor: "rgba(216,216,213,0.35)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }, children: [
    jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "calc(env(safe-area-inset-top) + 12px) calc(env(safe-area-inset-right) + 16px) 12px calc(env(safe-area-inset-left) + 16px)", flexShrink: 0, position: "relative", zIndex: 2 }, children: [
      jsx("button", { type: "button", onClick: onClose, "aria-label": "Back", style: { width: 36, height: 36, borderRadius: 7, border: 0, padding: 0, backgroundColor: RXD.blue, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }, children: jsx(L_ChevronLeft, { size: 18, strokeWidth: ICON.stroke, color: RXD.white }) }),
      jsx(RxDTpTile, { Icon: Download, bg: RXD.ink, onClick: download, aria: `Download ${title}` })
    ] }),
    jsxs("div", { style: { flexGrow: 1, minHeight: 0, overflowY: t.s > 1 ? "hidden" : "auto", overflowX: "hidden", padding: `0 ${width > 700 ? "10%" : "5%"} ${RXD_GAP}px`, display: "flex", flexDirection: "column", gap: RXD_GAP, touchAction: t.s > 1 ? "none" : "pan-y" }, onTouchStart: tStart, onTouchMove: tMove, onTouchEnd: tEnd, children: [
      state.status === "loading" && jsx(RxDTpNote, { children: "Loading" }),
      state.status === "failed" && jsx(RxDTpNote, { red: true, children: `Could not load this document. ${state.why}` }),
      jsx("div", { ref: host, "data-testid": "pdf-pages", style: { width: "100%", transform: `translate(${t.x}px, ${t.y}px) scale(${t.s})`, transformOrigin: "center top" } }),
      note && jsx(RxDTpNote, { children: note })
    ] })
  ] });
}

function starSign(d) {
  const m = d.getMonth() + 1;
  const day = d.getDate();
  const signs = [
    [1, 19, "Capricorn"], [2, 18, "Aquarius"], [3, 20, "Pisces"], [4, 19, "Aries"], [5, 20, "Taurus"], [6, 20, "Gemini"],
    [7, 22, "Cancer"], [8, 22, "Leo"], [9, 22, "Virgo"], [10, 22, "Libra"], [11, 21, "Scorpio"], [12, 21, "Sagittarius"]
  ];
  for (const [sm, sd, name] of signs) {
    if (m < sm || m === sm && day <= sd) return name;
  }
  return "Capricorn";
}

// The generation a birth year falls in, short form.
function generationShort(year) {
  if (year >= 2013) return "Gen Alpha";
  if (year >= 1997) return "Gen Z";
  if (year >= 1981) return "Millennial";
  if (year >= 1965) return "Gen X";
  if (year >= 1946) return "Boomer";
  return "Silent";
}

// Age as years, months and days since the birth date. With a time of birth ("HH:MM") it runs on to hours, minutes and seconds as well.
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

var LEAVE_DAY_LABELS = { annual_leave: "Annual Leave", personal_leave: "Personal Leave" };

// Notifications and the task list. In the preview they are kept in memory.
var noticeSim = { list: PREVIEW_BYPASS_AUTH ? [{ id: "summer1", kind: "summerhours", title: "Summer hours have been approved", body: "Open Reservoir to read the start date and hours, and acknowledge.", createdAt: new Date().toISOString(), todo: false, read: false, link: "", data: null }] : [] };

var noticesApi = {
  simList() { return noticeSim.list.slice(); },
  list() { return PREVIEW_BYPASS_AUTH ? Promise.resolve({ notices: noticeSim.list.slice() }) : profileApi("/api/notices"); },
  read(id) {
    if (PREVIEW_BYPASS_AUTH) { noticeSim.list = noticeSim.list.map((n) => n.id === id ? { ...n, read: true } : n); return Promise.resolve({ ok: true }); }
    return profileApi(`/api/notices/${encodeURIComponent(id)}/read`, { method: "POST" });
  },
  remove(id) {
    if (PREVIEW_BYPASS_AUTH) { noticeSim.list = noticeSim.list.filter((n) => n.id !== id); return Promise.resolve({ ok: true }); }
    return profileApi(`/api/notices/${encodeURIComponent(id)}/delete`, { method: "POST" });
  },
  readAll(clear) {
    if (PREVIEW_BYPASS_AUTH) { noticeSim.list = noticeSim.list.map((n) => n.todo && !clear ? n : { ...n, read: true, done: n.todo ? true : n.done }); return Promise.resolve({ ok: true }); }
    return profileApi("/api/notices/read-all", { method: "POST", body: JSON.stringify({ clear: !!clear }) });
  },
  done(id) {
    if (PREVIEW_BYPASS_AUTH) { noticeSim.list = noticeSim.list.map((n) => n.id === id ? { ...n, done: true, read: true } : n); return Promise.resolve({ ok: true }); }
    return profileApi(`/api/notices/${encodeURIComponent(id)}/done`, { method: "POST" });
  },
  resetCard(n, note) {
    const d = n.data || {};
    if (PREVIEW_BYPASS_AUTH) {
      noticeSim.list = [{ id: `n${Date.now()}`, kind: "cardreset", title: `Your ${d.label} needs doing again`, body: note || "The photo was not clear enough. Please scan it again and take your time.", todo: true, done: false, read: false, link: "mylicences", data: { card: d.card }, by: "Office", createdAt: new Date().toISOString(), office: false }, ...noticeSim.list.map((x) => x.id === n.id ? { ...x, done: true, read: true } : x)];
      return Promise.resolve({ reset: true });
    }
    return profileApi("/api/profile/card/reset", { method: "POST", body: JSON.stringify({ email: d.email, card: d.card, note, noticeId: n.id }) });
  }
};

// The office's view of leave, shaped like the other requests so the Team Requests screen, and the home screen alert can use it.
function leaveOfficeRequests(data) {
  const first = (n) => String(n || "").split(" ")[0];
  const base = (x) => ({ server: true, by: first(x.name), byName: x.name, leaveType: x.actualType || x.type, typeName: x.actualType === "unpaid" ? "Personal/Carer's Leave (Unpaid)" : x.typeName, from: x.from, to: x.to, date: String(x.createdAt || todayISO()).slice(0, 10), hours: x.hours, plan: x.plan || [], dayHours: x.dayHours || 0, balance: x.balance || null, unpaidPart: !!x.unpaidPart, splitOf: x.splitOf || "", ackAt: x.acknowledgedAt === void 0 ? null : String(x.acknowledgedAt || ""), reason: x.reason || "" });
  const out = [];
  (data.items || []).forEach((x) => {
    if (x.status === "pending" || x.status === "approved" || x.status === "declined" || x.status === "cancelled") out.push({ ...base(x), id: x.id, kind: "leave", type: "Leave request", status: x.status === "pending" ? "new" : x.status });
    if (x.cancelRequested) out.push({ ...base(x), id: `${x.id}:cancel`, leaveId: x.id, kind: "leavecancel", type: "Leave cancellation", status: "new" });
    if (x.editRequested) out.push({ ...base(x), id: `${x.id}:edit`, leaveId: x.id, kind: "leaveedit", type: "Leave change", status: "new", newType: x.newType, newFrom: x.newFrom, newTo: x.newTo });
  });
  (data.away || []).forEach((x) => out.push({ ...base(x), id: `${x.id}:away`, kind: "leaveaway", status: "approved" }));
  return out;
}

var LEAVE_REQUEST_KINDS = ["leave", "leavecancel", "leaveedit", "leaveaway"];

function leavePayDay(l) {
  return payDay(mondayOf(parseISO(l.to)));
}

function leaveIsPaid(l, now) {
  return leavePayDay(l) <= now;
}

function LeaveScreen({ leave, declined, balance, loaded, error, onBack, onRequest, onEdit, onCancel, notice, onDismissNotice }) {
  const [confirm, setConfirm] = useState(null);
  const now = new Date();
  const annualHours = balance && typeof balance.annualHours === "number" ? balance.annualHours : null;
  const dayHours = balance && balance.dayHours > 0 ? Math.round(balance.dayHours * 100) / 100 : 8;
  const byFrom = (a, b) => a.from < b.from ? -1 : a.from > b.from ? 1 : 0;
  const approved = leave.filter((l) => l.status === "approved");
  const pending = leave.filter((l) => l.status === "pending").sort(byFrom);
  const comingUp = approved.filter((l) => !leaveIsPaid(l, now)).sort(byFrom);
  const history = approved.filter((l) => leaveIsPaid(l, now)).sort((a, b) => byFrom(b, a));
  const rxRow = (l, note, tag, i) => {
    const n = leaveDays(l).length;
    const range = l.from === l.to ? fmtDMY(parseISO(l.from)) : `${fmtDMY(parseISO(l.from))} to ${fmtDMY(parseISO(l.to))}`;
    const canCancel = !l.cancelRequested && !l.editRequested && (l.status === "pending" || l.status === "approved" && !leaveIsPaid(l, now) && l.from > todayISO());
    const lastLine = l.cancelRequested ? "cancellation requested" : l.editRequested ? "edit requested" : note;
    return jsx(RxDFRow, { first: i === 0, label: leaveLabel(l), value: `${range} [${n} ${n === 1 ? "day" : "days"}]`, tag: tag || void 0, note: lastLine ? properCase(lastLine) : void 0, onEdit: canCancel ? () => onEdit(l) : void 0, extra: canCancel ? [jsx(RxDTpTile, { Icon: X, bg: RXD.ink, onClick: () => setConfirm(l), aria: `Cancel ${leaveLabel(l)}` }, "x")] : void 0 }, l.id);
  };
  const rxCard = (key, label, headline, items, tag, emptyText, tint) => jsx(RxDCard, { label, headline, accentColor: tint, ruleColor: tint, children: items.length === 0 ? jsx("div", { style: { fontFamily: ALLER_FONT, fontSize: 14, color: RXD.ink }, children: emptyText }) : jsx("div", { style: { display: "flex", flexDirection: "column", gap: RXD_GAP }, children: items.map((l, i) => rxRow(l, "", tag, i)) }) }, key);
  return jsxs("div", { style: { position: "relative", flexGrow: 1, display: "flex", flexDirection: "column", minHeight: 0 }, children: [
    jsxs(RxDPage, { onBack, headline: "Leave\n*Details*", children: [
      error && jsx(RxDTpNote, { red: true, children: error }, "err"),
      jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: `${RXD_GAP}px 18px ${RXD_GAP}px 18px`, backgroundColor: RXD.blue, boxShadow: RXD_SHADOW, fontFamily: ALLER_FONT, boxSizing: "border-box" }, children: [
        jsx("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, bottom: 0, width: 8, backgroundColor: RXD.orange } }),
        jsxs("div", { style: { position: "relative" }, children: [
          jsx(RxDLabel, { color: RXD.pale, children: "Annual Leave" }),
          jsx(RxDHead, { text: "Your *Balance*", accent: RXD.orange, color: RXD.white, size: 18, style: { marginTop: 6 } })
        ] }),
        jsxs("div", { style: { position: "relative", display: "flex", alignItems: "baseline", gap: 8, margin: "18px 0 6px" }, children: [
          annualHours === null ? jsx("span", { style: { fontSize: 18, color: RXD.white }, children: loaded ? "No Balance Yet" : "Reading balance" }) : jsx("span", { style: { fontWeight: 400, fontSize: 80, lineHeight: 1, letterSpacing: "-0.06em", color: RXD.white }, children: fmtHours(annualHours * 60) }),
          annualHours !== null && jsx("span", { style: { fontWeight: 400, fontSize: 18, color: RXD.pale }, children: "hrs" })
        ] }),
        annualHours !== null && jsx("div", { style: { position: "relative", fontSize: 14, color: RXD.pale, lineHeight: 1.25 }, children: `${Math.round(annualHours / dayHours * 10) / 10} days at ${dayHours} hours a day` })
      ] }, "balance"),
      jsx(RxDCard, { label: "Leave", headline: "Request New *Leave*", corner: jsx(RxDSend, { onClick: onRequest, aria: "Request Leave" }) }, "requestnew"),
      rxCard("pending", "Waiting", "*Pending* Leave", pending, void 0, "No pending leave yet", RXD.spareBlue),
      rxCard("comingup", "Approved", "*Approved* Leave", comingUp, void 0, "No approved leave yet", RXD.spareGreen),
      rxCard("history", "History", "Leave *History*", history, "Processed", "No leave history yet"),
      (declined || []).length > 0 && jsx(RxDCard, { label: "Declined", headline: "*Declined* Leave", accentColor: RXD.orange, ruleColor: RXD.orange, children: jsx("div", { style: { display: "flex", flexDirection: "column", gap: RXD_GAP }, children: (declined || []).map((l, i) => {
        const n = leaveDays(l).length;
        const range = l.from === l.to ? fmtDMY(parseISO(l.from)) : `${fmtDMY(parseISO(l.from))} to ${fmtDMY(parseISO(l.to))}`;
        return jsx(RxDFRow, { first: i === 0, label: leaveLabel(l), value: `${range} [${n} ${n === 1 ? "day" : "days"}]`, tag: "Declined", note: l.declineNote ? `Reason: ${l.declineNote}` : void 0 }, l.id);
      }) }) }, "declined")
    ] }),
    confirm && jsx(LeaveCancelPopup, { l: confirm, onKeep: () => setConfirm(null), onConfirm: () => {
      onCancel(confirm);
      setConfirm(null);
    } }),
    notice && jsx(SubmittedPopup, { onClose: onDismissNotice, title: "Request Sent", message: notice === "edit" ? "Your leave change request has been sent to the office." : "Your leave cancellation request has been sent to the office." })
  ] });
}

function LeaveCancelPopup({ l, onKeep, onConfirm }) {
  const range = l.from === l.to ? fmtDMY(parseISO(l.from)) : `${fmtDMY(parseISO(l.from))} to ${fmtDMY(parseISO(l.to))}`;
  const pending = l.status === "pending";
  return jsx(DialogFrame, { buttons: [{ label: "Cancel", aria: "Keep my leave", onClick: onKeep }, { label: "Confirm", onClick: onConfirm }], children: [
    jsx("div", { style: DIALOG.title, children: "Cancel Leave Request" }),
    jsx("div", { style: DIALOG.text, children: range }),
    jsx("div", { style: DIALOG.text, children: pending ? "This leave request is pending. Please confirm you wish to cancel this leave request." : "This leave is approved. Please confirm you wish to cancel your original leave request." })
    ] });
}

function LeaveRequest({ editing, onSubmit, onBack }) {
  const [type, setType] = useState(editing && LEAVE_TYPES[editing.type] ? editing.type : "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [from, setFrom] = useState(editing ? editing.from : "");
  const [to, setTo] = useState(editing ? editing.to : "");
  const [reason, setReason] = useState("");
  // Annual leave needs two weeks' notice. Inside that, a reason is needed so the office can consider it.
  const shortNotice = !editing && type === "annual" && !!from && from < isoKeyOf(addDays(new Date(), 14));
  const ready = !!type && !!from && !!to && to >= from && (!shortNotice || !!reason.trim());
  const submit = () => {
    if (!ready || busy) return;
    setBusy(true);
    setErr("");
    Promise.resolve(onSubmit({ type, from, to, ...shortNotice ? { reason: reason.trim() } : null })).catch((e) => {
      setErr(String(e && e.message || e).slice(0, 200) || "That did not go through. Try again.");
      setBusy(false);
    });
  };
  return jsxs(RxDPage, { onBack, headline: editing ? "Edit\n*Leave*" : "Request\n*Leave*", children: [
    jsxs(RxDCard, { label: "Leave", headline: "Leave *Details*", children: [
      jsxs("div", { style: { display: "flex", flexDirection: "column", gap: RXD_GAP }, children: [
        jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [jsx(RxDLabel, { color: RXD.grey, children: "Leave Type" }), jsx(RxDRqSelect, { aria: "Leave type", value: type, onChange: setType, placeholder: "Select Leave Type", options: XERO_LEAVE_TYPES.map((k) => ({ value: k, label: LEAVE_TYPES[k].label })) })] }),
        jsx(ServiceDateBox, { label: "From Date", rxd: true, aria: "From date", value: from, onChange: (iso) => { setFrom(iso); if (!to || to < iso) setTo(iso); } }),
        jsx(ServiceDateBox, { label: "To Date", rxd: true, aria: "To date", min: from, value: to, onChange: setTo }),
        err && jsx("div", { role: "alert", style: { fontFamily: ALLER_FONT, fontSize: 12, color: RXD.orange, lineHeight: 1.4 }, children: err })
      ] })
    ] }),
    shortNotice && jsxs(RxDCard, { label: "Details", headline: "Reason for *Leave*", ruleColor: RXD.blue, children: [
      jsx("div", { style: { fontFamily: ALLER_FONT, fontSize: 14, color: RXD.ink, lineHeight: 1.4, marginBottom: 10 }, children: ["Annual leave requires two weeks' notice.", jsx("br", {}, "b"), "Please provide a reason for consideration."] }),
      jsx("textarea", { "aria-label": "Reason for leave", rows: 3, maxLength: 500, value: reason, onChange: (e) => setReason(e.target.value), style: { display: "block", width: "100%", boxSizing: "border-box", border: 0, outline: "none", resize: "none", borderRadius: 7, padding: 10, backgroundColor: "#ececea", color: RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 16, lineHeight: 1.35 } })
    ] }, "reason"),
    jsx(RxDCard, { headline: "Ready to *Submit*", ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: submit, disabled: !ready || busy, aria: "Submit leave request" }) }, "rd")
  ] });
}

var FAIR_WORK_LINKS = [
  { label: "Fair Work Wage Calculator", url: "https://calculate.fairwork.gov.au" },
  { label: "National Employment Standards (NES)", url: "https://www.fairwork.gov.au/employment-conditions/national-employment-standards" }
];

// Award links, chosen by the Classification text on the Xero employee record. Add a line here for each award DFP staff are classified under.
var AWARD_LINKS = [
  { match: /plumbing and fire sprinklers|MA000036/i, label: "Plumbing and Fire Sprinklers Award 2020", url: "https://awards.fairwork.gov.au/MA000036.html#viewer-page-heading" },
  { match: /clerks.{0,4}private sector|MA000002/i, label: "Clerks Private Sector Award 2020", url: "https://awards.fairwork.gov.au/MA000002.html#viewer-page-heading" }
];

function awardLinkFor(classification) {
  const c = String(classification || "");
  return AWARD_LINKS.find((a) => a.match.test(c)) || null;
}

// The award name with its Modern Award code, for example "Plumbing and Fire Sprinklers Award 2020 [MA000036]". The code comes from the Classification text if it holds one, otherwise from the matching award link.
function awardWithCode(classification) {
  const c = String(classification || "").trim();
  if (!c) return "";
  const inText = c.match(/MA\d{6}/i);
  const link = awardLinkFor(c);
  const code = inText ? inText[0].toUpperCase() : link ? (link.url.match(/MA\d{6}/) || [""])[0] : "";
  const name = c.replace(/\s*\[?\(?MA\d{6}\)?\]?\s*/i, " ").trim();
  return code ? `${name} [${code}]` : name;
}

var EMPLOYMENT_BASIS = { FULLTIME: "Full Time", PARTTIME: "Part Time", CASUAL: "Casual", LABOURHIRE: "Labour Hire", SUPERINCOMESTREAM: "Super Income Stream" };

// The pay line for someone on an annual salary. The counterclockwise arrow on the right steps through the yearly amount, the weekly gross and the hourly rate, then back to the year. Only the arrow is tappable. The weekly and hourly figures come from the salary and the weekly hours on the pay template.
function SalaryRow({ annual, weekHours, text, first }) {
  const [mode, setMode] = useState(0);
  const weekly = annual / 52;
  const views = [
    { label: "Annual Salary", value: fmtMoney(annual).replace(/\.00$/, "") },
    { label: "Weekly Gross", value: fmtMoney(weekly) },
    ...weekHours > 0 ? [{ label: "Hourly Rate", value: `${fmtMoney(weekly / weekHours)} per hour` }] : []
  ];
  const v = views[mode % views.length];
  const pad = Math.max(0, Math.round((ICON_HIT - ICON.size) / 2));
  return jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", paddingTop: first ? 0 : 12, borderTop: first ? "none" : `1px solid ${C.line}` }, children: [
    jsx("span", { style: { ...text, color: C.text }, children: v.label }),
    jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: ICON_GAP }, children: [
      jsx("span", { style: { ...text, color: C.text }, children: v.value }),
      jsx("button", { type: "button", onClick: () => setMode((m) => (m + 1) % views.length), "aria-label": `${v.label} ${v.value}. Show the next breakdown`, style: { flex: "0 0 auto", boxSizing: "content-box", width: ICON.size, height: ICON.size, padding: pad, margin: -pad, border: 0, background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }, children: jsx(BsArrowCounterclockwise, { size: ICON.size, color: ICON.accent }) })
    ] })
  ] });
}

// The wage sections: Pay Days, Pay Rates, Allowances and Superannuation. The Wages screen shows them in that order. The director's Team Details screen reuses the same pieces in its own order.
function wageSections({ pay, requests, onSubmit, onSeen, readOnly, bank }) {
  const sup = pay && pay.superMemberships && pay.superMemberships[0] || null;
  const superDetails = { ...fileSeed(), superFund: sup ? shortFundName(sup.fundName) : "", superMember: sup ? sup.memberNumber : "", superUsi: sup ? sup.usi : "" };
  const rates = pay && pay.rates;
  const overtime = !!(pay && pay.hasOvertime);
  const perHour = (v) => v === null || v === void 0 ? NOT_RECORDED : `${fmtMoney(v)} per hour`;
  const text = { fontSize: TYPE.body, fontWeight: CARD_TEXT.weight, lineHeight: 1.4 };
  const row = (label, value, first) => jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: first ? 0 : 12, borderTop: first ? "none" : `1px solid ${C.line}` }, children: [
    jsx("span", { style: { ...text, color: C.text }, children: properCase(label) }),
    jsx("span", { style: text, children: value })
  ] }, label);
  const section = (label, children) => jsxs("div", { style: COL_12, children: [
    jsx(SectionDivider, { label }),
    ...children
  ] }, label);
  return {
    payDays: (
jsxs("div", { style: COL_12, children: [
        jsx(SectionDivider, { label: "Pay Days" }),
        jsx("div", { style: { ...cardStyle, height: CARD_HEIGHTS.single, padding: "0 16px", boxSizing: "border-box", justifyContent: "center" }, children: jsxs("span", { style: text, children: [
          "Paid every Thursday. Next pay day is ",
          jsx("span", { style: { fontWeight: WEIGHT.bold, color: C.orange }, children: nextPayday().getTime() === new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()).getTime() ? "TODAY!" : fmtDMY(nextPayday()) })
        ] }) }, "paydays")
      ] })
    ),
    payRates: (
section("Pay Rates", [
        jsxs("div", { style: { ...cardStyle, gap: 12 }, children: [
          pay && pay.annualSalary > 0 ? jsx(SalaryRow, { annual: pay.annualSalary, weekHours: pay.weekHours, text, first: true }) : row("Ordinary", perHour(rates && rates.ordinary), true),
          overtime && row("Overtime < 2 Hours", perHour(rates && rates.ot15)),
          overtime && row("Overtime > 2 Hours", perHour(rates && rates.ot2)),
          pay && pay.superPct > 0 && row("Superannuation - Statutory Rate", `${Math.round(pay.superPct * 10) / 10}%`),
          pay && pay.superSacrifice > 0 && row("Superannuation - Salary Sacrifice", fmtMoney(pay.superSacrifice)),
          pay && pay.leaveLoading === true && row("Annual Leave Loading", leaveLoadingText(pay.leaveLoadingRate))
        ] }, "rates")
      ])
    ),
    allowances: (
section("Award and Allowances", [
        jsxs("div", { style: { ...cardStyle, gap: 12, padding: "12px 16px", minHeight: CARD_HEIGHTS.single, boxSizing: "border-box", justifyContent: "center" }, children: [
          jsx("div", { style: { display: "flex", alignItems: "baseline" }, children: pay && pay.classification ? awardLinkFor(pay.classification) ? jsx("a", { href: awardLinkFor(pay.classification).url, target: "_blank", rel: "noopener noreferrer", style: { ...text, color: C.orange, textDecoration: "underline" }, children: awardWithCode(pay.classification) }) : jsx("span", { style: { ...text, color: C.text }, children: awardWithCode(pay.classification) }) : jsx("span", { style: { ...text, color: C.text }, children: pay && pay.noAward ? "Position is not governed by an award." : NOT_RECORDED }) }, "awardname"),
          overtime && jsx("div", { style: { display: "flex", alignItems: "baseline", paddingTop: 12, borderTop: `1px solid ${C.line}` }, children: jsx("span", { style: { ...text, color: C.text }, children: "Eligible allowances are included in your hourly pay." }) }, "allow")
        ] }, "awardallow")
      ])
    ),
    bank: bank ? jsx(FileScreen, { embedded: true, ids: ["bank"], details: bank, requests: requests || [], onSubmit: onSubmit || (() => {}), onSeen, readOnly: !onSubmit }, "bank") : null,
    superannuation: (
jsx(FileScreen, { embedded: true, ids: ["super"], details: superDetails, requests: requests || [], onSubmit: onSubmit || (() => {}), onSeen, readOnly: readOnly || !onSubmit }, "super")
    )
  };
}

// The Wages screen: how you get paid.
function WagesScreen({ onBack, pay, requests, onSubmit, onSeen, bank }) {
  const salaried = !!(pay && pay.annualSalary > 0);
  const w = wageSections({ pay, requests, onSubmit, onSeen, bank });
  return jsxs("div", { style: SCREEN_COL, children: [
    jsx(TopBar, { title: salaried ? "Salary Details" : "Wage Details", onBack }),
    jsxs("div", { style: PAGE_BODY_SCROLL, children: [w.payDays, w.payRates, w.allowances, w.bank, w.superannuation] })
  ] });
}

// Handbook documents. They sit as cards under one Values and Expectations header, spaced like the Policies screen. Leave url empty until the document has a home; a card with no url shows but does nothing when tapped.
// Core Values and Expectations are the two documents that say what DFP stands for. Every other Handbook document is General Information. A title a letter or two out, such as "Expecations", still counts.
var HANDBOOK_VALUES_TITLES = ["core values", "expectations"];

function titleDistance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const keep = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = keep;
    }
  }
  return row[b.length];
}

var isHandbookValuesDoc = (title) => HANDBOOK_VALUES_TITLES.some((t) => titleDistance(String(title || "").trim().toLowerCase(), t) <= 2);

function HandbookScreen({ onBack, pay, policies, acks, onOpenDoc }) {
  const [query, setQuery] = useState("");
  const hits = usePolicyHits(query, "handbook");
  const links = [FAIR_WORK_LINKS[0], awardLinkFor(pay && pay.classification), FAIR_WORK_LINKS[1]].filter(Boolean);
  // Only documents that have really been uploaded are listed, the same as Policies.
  const uploaded = (policies || []).filter((p) => p.kind === "handbook" && p.hasFile !== false);
  const needsAction = (p) => ackRequired() && p.needsAck && !(acks || {})[p.id];
  const q = query.trim().toLowerCase();
  const matches = (p) => p.title.toLowerCase().includes(q) || hits[p.id] !== void 0;
  const hintOf = (p) => hits[p.id] !== void 0 && !p.title.toLowerCase().includes(q) ? "Your search word appears in this document" : "";
  const inSection = (values) => uploaded.filter((p) => isHandbookValuesDoc(p.title) === values && matches(p)).sort((a, b) => a.title.localeCompare(b.title));
  const total = uploaded.filter(needsAction).length;
  const list = (arr) => jsx("div", { style: { display: "flex", flexDirection: "column", gap: RXD_GAP }, children: arr.map((d, k) => jsx(PolicyRow, { p: d, first: k === 0, hint: hintOf(d), done: ackRequired() && !!(acks || {})[d.id], onOpen: () => onOpenDoc && onOpenDoc(d.id) }, d.id)) });
  const values = inSection(true);
  const general = inSection(false);
  const awardLink = awardLinkFor(pay && pay.classification);
  return jsxs(RxDPage, { onBack, headline: "Company\n*Handbook*", children: [
    jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: `${RXD_GAP}px 18px ${RXD_GAP}px 18px`, backgroundColor: RXD.blue, boxShadow: RXD_SHADOW, fontFamily: ALLER_FONT, boxSizing: "border-box" }, children: [
      jsx("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, bottom: 0, width: 8, backgroundColor: RXD.orange } }),
      jsxs("div", { style: { position: "relative" }, children: [
        jsx(RxDLabel, { color: RXD.pale, children: "Handbook" }),
        jsx(RxDHead, { text: total > 0 ? "To *Acknowledge*" : "DFP *Handbook*", accent: RXD.orange, color: RXD.white, size: 18, style: { marginTop: 6 } })
      ] })
    ] }, "hero"),
    jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, height: 52, borderRadius: 7, backgroundColor: RXD.white, boxShadow: RXD_SHADOW, padding: "0 16px", boxSizing: "border-box", fontFamily: ALLER_FONT }, children: [
      jsx(Search, { strokeWidth: ICON.stroke, size: 20, color: RXD.ink }),
      jsx("input", { value: query, onChange: (e) => setQuery(e.target.value), placeholder: "Search the handbook and its contents", "aria-label": "Search handbook", style: { flexGrow: 1, minWidth: 0, border: 0, outline: "none", backgroundColor: "transparent", fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, color: RXD.ink } })
    ] }, "search"),
    policies !== null && uploaded.length === 0 ? jsx(RxDTpNote, { children: "No documents yet" }, "none") : null,
    uploaded.length > 0 && values.length + general.length === 0 ? jsx(RxDTpNote, { children: "No documents match your search" }, "nomatch") : null,
    values.length ? jsx(RxDCard, { label: "What We Stand For", headline: "Values and *Expectations*", children: list(values) }, "values") : null,
    general.length ? jsx(RxDCard, { label: "Library", headline: "General *Information*", children: list(general) }, "general") : null,
    q === "" && links.length ? jsx(RxDCard, { label: "Useful", headline: "Fair Work *Links*", children: jsx("div", { style: { display: "flex", flexDirection: "column", gap: 12, fontFamily: ALLER_FONT, fontSize: 14, lineHeight: 1.3 }, children: links.map((l) => jsx("a", { href: l.url, target: "_blank", rel: "noopener noreferrer", style: { color: RXD.orange, textDecoration: "underline" }, children: awardLink === l ? awardWithCode(pay.classification) || l.label : l.label }, l.url)) }) }, "links") : null
  ] });
}

var EMPLOYMENT_DOCUMENTS = ["Employment Contract"];

var MY_DOCUMENTS = { employment: {}, additional: [], notices: [] };

function openExternal(url) {
  const safari = url.replace(/^https?:\/\//i, (m) => `x-safari-${m}`);
  let left = false;
  const onHide = () => {
    if (document.visibilityState === "hidden") left = true;
  };
  document.addEventListener("visibilitychange", onHide);
  window.location.href = safari;
  setTimeout(() => {
    document.removeEventListener("visibilitychange", onHide);
    if (!left) window.open(url, "_blank", "noopener");
  }, 1300);
}

if (typeof document !== "undefined" && typeof navigator !== "undefined" && navigator.standalone === true) {
  document.addEventListener("click", (ev) => {
    const a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!a || a.hasAttribute("download") || a.target !== "_blank") return;
    const href = a.href || "";
    if (!/^https?:\/\//i.test(href)) return;
    ev.preventDefault();
    openExternal(href);
  });
}

var EMPLOYMENT_DOC_SLOTS = { "Employment Contract": "contract" };

function isoShown(v) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(v || "")) ? fmtDMY(parseISO(v)) : "";
}

async function openStaffDoc(id, title) {
  const res = await polFetch(`/api/staffdocs/${encodeURIComponent(id)}/file`);
  await viewDocument(title || "Document", await res.blob());
}

// The Employment Documents row (the Employment Contract is the only one). The row shows the date the contract was signed, with a view button on what is on file. Filing a contract is done by the drop box on Team Contracts.
function employmentDocRows(docs, onDelete) {
  const rows = [];
  EMPLOYMENT_DOCUMENTS.forEach((label) => {
    const slot = EMPLOYMENT_DOC_SLOTS[label];
    const d = (docs || []).filter((x) => x.slot === slot)[0];
    const value = d ? isoShown(d.docDate) || "On File" : NOT_RECORDED;
    rows.push(jsx(InfoRow, { compact: true, boldLabel: true, first: rows.length === 0, label, value, ...d ? { kind: "view", onOpen: () => openStaffDoc(d.id, label).catch(() => {}), ...onDelete ? { onDelete: () => onDelete(d) } : {} } : {} }, label));
  });
  return rows;
}

var EXTRA_DOC_TYPES = [["cv", "CV"], ["details", "Employee Details"], ["tfn", "Tax File Number Declaration"], ["super", "Superannuation Form"], ["template", "Contract Template"], ["other", "Other"]];

var STAFF_DOC_ACCEPT = ".pdf,.doc,.docx,image/*,application/pdf";

// A drag and drop box. Dropping a file, or tapping the box to pick one, hands the file to onFile.
function DropBox({ label, hint, aria, onFile, busy }) {
  const [over, setOver] = useState(false);
  const take = (f) => { if (f && !busy) onFile(f); };
  return jsx("div", {
    onDragOver: (e) => { e.preventDefault(); setOver(true); },
    onDragLeave: () => setOver(false),
    onDrop: (e) => { e.preventDefault(); setOver(false); take(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]); },
    style: { ...joinedCard, padding: "12px 18px" },
    children: jsxs("div", {
      onClick: () => !busy && pickFile(take, STAFF_DOC_ACCEPT), role: "button", tabIndex: 0, "aria-label": aria || label,
      onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); !busy && pickFile(take, STAFF_DOC_ACCEPT); } },
      style: { minHeight: 48, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "0 14px", border: `1px dashed ${over ? C.orange : C.field}`, borderRadius: CARD_RADIUS, background: over ? "#fff4ec" : "#ffffff", fontFamily: FONT, cursor: busy ? "default" : "pointer" },
      children: [
        jsxs("div", { style: { display: "flex", flexDirection: "column", minWidth: 0 }, children: [
          jsx("span", { style: { fontSize: TYPE.body, fontWeight: 700, lineHeight: 1.2, color: C.text }, children: label }),
          (busy || hint) && jsx("span", { style: { fontSize: TYPE.small, lineHeight: 1.2, color: C.mid }, children: busy || hint })
        ] }),
        jsx(Upload, { strokeWidth: ICON.stroke, size: ICON.size - 2, color: ICON.accent, style: { flexShrink: 0 } })
      ]
    })
  });
}

function extraDocRows(docs, onDelete) {
  return (docs || []).filter((x) => x.slot !== "contract").sort((a, b) => String(a.label || "").localeCompare(String(b.label || ""), "en-AU", { sensitivity: "base" }) || String(b.docDate || "").localeCompare(String(a.docDate || ""))).map((d, i) => jsx(InfoRow, { compact: true, boldLabel: true, first: i === 0, label: d.label || "Document", value: isoShown(d.docDate) || "No date", kind: "view", onOpen: () => openStaffDoc(d.id, d.label || "Document").catch(() => {}), ...onDelete ? { onDelete: () => onDelete(d) } : {} }, d.id));
}

// Team Contracts (director only). Pick a person, then drop their signed Employment Contract (read for their name and dates) or any additional document. The files go to the Employment Documents folder in that person's SharePoint staff folder.
function TeamContractsScreen({ onBack }) {
  const { rows, error } = useXeroStaff();
  const [email, setEmail] = useState("");
  const [docs, setDocs] = useState([]);
  const [busy, setBusy] = useState("");
  const [problem, setProblem] = useState("");
  const [sheet, setSheet] = useState(null);
  const [del, setDel] = useState(null);
  const people = (rows || []).filter((h) => (h.status === "ACTIVE" || !h.status) && h.email);
  const person = people.find((h) => h.email === email);
  const first = person ? String(person.name || "").trim().split(/\s+/)[0] : "";
  useEffect(() => {
    setDocs([]);
    setProblem("");
    setSheet(null);
    if (!email || PREVIEW_BYPASS_AUTH) return void 0;
    let alive = true;
    polFetch(`/api/staffdocs?email=${encodeURIComponent(email)}`).then((r) => r.json()).then((d) => {
      if (alive) setDocs(d.docs || []);
    }).catch((e) => {
      if (alive) setProblem(`Could not read the documents on file. ${String(e && e.message || e).slice(0, 200)}`);
    });
    return () => { alive = false; };
  }, [email]);
  const dropContract = async (file) => {
    setProblem("");
    setSheet({ kind: "contract", file, scanning: true, readable: null, nameFound: null, commenced: "", signed: "" });
    let r = { readable: false, nameFound: false, commenced: "", signed: "" };
    try {
      if (PREVIEW_BYPASS_AUTH) r = { readable: true, nameFound: true, commenced: "2026-10-19", signed: "" };
      else if (/\.pdf$/i.test(file.name) || file.type === "application/pdf") r = await (await polFetch(`/api/staffdocs/scan?email=${encodeURIComponent(email)}`, { method: "POST", headers: { "Content-Type": "application/pdf" }, body: file })).json();
    } catch (e) {
    }
    setSheet((s) => s && s.file === file ? { ...s, scanning: false, readable: !!r.readable, nameFound: !!r.nameFound, commenced: r.commenced || "", signed: r.signed || "" } : s);
  };
  const dropExtra = (file) => { setProblem(""); setSheet({ kind: "extra", file, type: "", label: "", docDate: "" }); };
  const fileIt = async (s, query, slot, docDate, label) => {
    setBusy("Filing the document");
    try {
      let doc;
      if (PREVIEW_BYPASS_AUTH) doc = { id: `p${Date.now()}`, slot, name: s.file.name, uploadedAt: todayISO(), docDate: docDate || "", label: label || "" };
      else doc = (await (await polFetch(`/api/staffdocs?email=${encodeURIComponent(email)}&slot=${slot}&name=${encodeURIComponent(s.file.name)}${query}`, { method: "POST", headers: { "Content-Type": s.file.type || "application/octet-stream" }, body: s.file })).json()).doc;
      setDocs((l) => [doc, ...slot === "contract" ? l.filter((x) => x.slot !== slot) : l]);
    } catch (e) {
      setProblem(`Could not file that document. ${String(e && e.message || e).slice(0, 200)}`);
    }
    setBusy("");
  };
  const save = () => {
    const s = sheet;
    setSheet(null);
    if (!s) return;
    if (s.kind === "contract") fileIt(s, `${s.signed ? `&signed=${s.signed}` : ""}${s.commenced ? `&commenced=${s.commenced}` : ""}`, "contract", s.signed);
    else {
      const name = s.type === "other" ? s.label.trim() : (EXTRA_DOC_TYPES.find((t) => t[0] === s.type) || [])[1];
      fileIt(s, `&kind=${s.type}${s.type === "other" ? `&label=${encodeURIComponent(s.label.trim())}` : ""}${s.docDate ? `&docDate=${s.docDate}` : ""}`, "additional", s.docDate, name);
    }
  };
  const remove = async () => {
    const d = del;
    setDel(null);
    if (!d) return;
    setBusy("Deleting the document");
    setProblem("");
    try {
      if (!PREVIEW_BYPASS_AUTH) {
        const j = await (await polFetch(`/api/staffdocs/${encodeURIComponent(d.id)}`, { method: "DELETE" })).json();
        if (j && j.fileRemoved === false) setProblem("The document is removed from Reservoir, but its file is still in the SharePoint folder.");
      }
      setDocs((l) => l.filter((x) => x.id !== d.id));
    } catch (e) {
      setProblem(`Could not delete that document. ${String(e && e.message || e).slice(0, 200)}`);
    }
    setBusy("");
  };
  const set = (p) => setSheet((s) => s && { ...s, ...p });
  const sheetView = !sheet ? null : sheet.kind === "contract" ? jsxs(DialogFrame, { buttons: [{ label: "Cancel", onClick: () => setSheet(null) }, { label: "Save", disabled: sheet.scanning, onClick: sheet.scanning ? () => {} : save }], children: [
    jsx("span", { style: { fontSize: TYPE.body, fontWeight: 700, lineHeight: 1.3 }, children: `Confirm this is the contract for ${first}` }, "t"),
    jsx("span", { style: { fontSize: TYPE.small, lineHeight: 1.3, overflowWrap: "anywhere" }, children: sheet.file.name }, "f"),
    jsx("span", { style: { fontSize: TYPE.small, lineHeight: 1.3, fontWeight: sheet.scanning || sheet.nameFound ? CARD_TEXT.weight : 700, color: sheet.scanning || sheet.nameFound ? C.text : C.orange }, children: sheet.scanning ? "Reading the contract" : sheet.readable ? sheet.nameFound ? `The name ${first} was found in the contract.` : `The name ${first} was not found in the contract. Check it is the right one.` : "This file could not be read, so enter the dates by hand." }, "s"),
    jsx(EditField, { label: "Commencement Date", type: "date", value: sheet.commenced, onChange: (v) => set({ commenced: v }) }, "c"),
    jsx(EditField, { label: "Contract Signed Date", type: "date", value: sheet.signed, onChange: (v) => set({ signed: v }) }, "g")
  ] }) : jsxs(DialogFrame, { buttons: [{ label: "Cancel", onClick: () => setSheet(null) }, { label: "Save", disabled: !sheet.type || sheet.type === "other" && !sheet.label.trim(), onClick: !sheet.type || sheet.type === "other" && !sheet.label.trim() ? () => {} : save }], children: [
    jsx("span", { style: { fontSize: TYPE.body, fontWeight: 700, lineHeight: 1.3 }, children: `Additional document for ${first}` }, "t"),
    jsx("span", { style: { fontSize: TYPE.small, lineHeight: 1.3, overflowWrap: "anywhere" }, children: sheet.file.name }, "f"),
    jsx(Field, { label: "Document Type", children: jsxs(SelectInput, { "aria-label": "Document Type", value: sheet.type, onChange: (e) => set({ type: e.target.value }), children: [
      jsx("option", { value: "", children: "Select Document Type" }),
      ...EXTRA_DOC_TYPES.map((t) => jsx("option", { value: t[0], children: t[1] }, t[0]))
    ] }) }, "y"),
    sheet.type === "other" && jsx(EditField, { label: "Document Name", value: sheet.label, onChange: (v) => set({ label: v }) }, "n"),
    jsx(EditField, { label: "Document Date", type: "date", value: sheet.docDate, onChange: (v) => set({ docDate: v }) }, "d")
  ] });
  const extras = docs.filter((x) => x.slot !== "contract");
  return jsxs("div", { children: [
    jsx(TopBar, { title: "Team Contracts", onBack }),
    jsxs("div", { style: PAGE_BODY, children: [
      rows === null && jsx(ViewCard, { children: jsx(InfoRow, { compact: true, first: true, label: "Team", value: "Reading team" }) }),
      error && jsx(ViewCard, { children: jsx(InfoRow, { compact: true, first: true, label: "Team", value: error }) }),
      rows && jsx(Field, { label: "Employee", children: jsxs(SelectInput, { "aria-label": "Employee", value: email, onChange: (e) => setEmail(e.target.value), children: [
        jsx("option", { value: "", children: "Select an Employee" }),
        ...people.map((h) => jsx("option", { value: h.email, children: h.name }, h.email))
      ] }) }),
      problem && jsx(ViewCard, { children: jsx(InfoRow, { compact: true, first: true, label: "Problem", value: problem }) }),
      person && jsxs("div", { style: COL_12, children: [
        jsx(SectionDivider, { label: "Employment Contract" }),
        jsx("div", { style: joinedCard, children: employmentDocRows(docs, (d) => setDel(d)) }),
        jsx(DropBox, { label: "Drag and drop a file here", aria: "Upload the original employment contract", onFile: dropContract, busy })
      ] }),
      person && jsxs("div", { style: COL_12, children: [
        jsx(SectionDivider, { label: "Additional Documents" }),
        extras.length > 0 && jsx("div", { style: joinedCard, children: extraDocRows(docs, (d) => setDel(d)) }),
        jsx(DropBox, { label: "Additional Documents", hint: "Drag and drop a file here", aria: "Upload an additional document", onFile: dropExtra, busy })
      ] })
    ] }),
    sheetView,
    del && jsx(ServiceConfirm, { lines: [`Delete ${del.slot === "contract" ? "the Employment Contract" : del.label || "this document"}${del.docDate ? ` dated ${isoShown(del.docDate)}` : ""}?`, del.name ? del.name : ""].filter(Boolean), confirmLabel: "Delete", onConfirm: remove, onCancel: () => setDel(null) })
  ] });
}

function MyDocumentsScreen({ onBack, embedded }) {
  const [docs, setDocs] = useState([]);
  const tick = useLiveTick();
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
    let alive = true;
    polFetch("/api/staffdocs/me").then((r) => r.json()).then((d) => {
      if (alive) setDocs(d.docs || []);
    }).catch(() => {
    });
    return () => {
      alive = false;
    };
  }, [tick]);
  const section = (label, children) => jsxs("div", { style: COL_12, children: [
    jsx(SectionDivider, { label }),
    ...children
  ] }, label);
  const listCard = (items) => items.map((d) => jsx("div", { style: cardStyle, children: jsx("span", { style: { fontSize: TYPE.body, fontWeight: CARD_TEXT.weight, lineHeight: 1.4 }, children: d.name }) }, d.id));
  return jsxs("div", { style: embedded ? { display: "flex", flexDirection: "column", gap: CARD_SPACE.gap } : { flexGrow: 1, display: "flex", flexDirection: "column", minHeight: 0 }, children: [
    embedded ? null : jsx(TopBar, { title: "Documents", onBack }),
    jsxs("div", { style: embedded ? { display: "flex", flexDirection: "column", gap: CARD_SPACE.gap } : PAGE_BODY_SCROLL, children: [
      section("Employment Contract", [
        jsx("div", { style: cardSurface, children: employmentDocRows(docs, null) }, "employment")
      ]),
      MY_DOCUMENTS.notices.length > 0 ? section("Formal Notices", listCard(MY_DOCUMENTS.notices)) : null
    ] })
  ] });
}

// The Contract screen in the DFP block style. Read only: the contract details, pay rates, award, leave entitlements and the signed contract on file.
function ContractScreen({ onBack, details, pay, hasLeave = true }) {
  const [docs, setDocs] = useState([]);
  const [openDoc, setOpenDoc] = useState(null);
  const tick = useLiveTick();
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
    let alive = true;
    polFetch("/api/staffdocs/me").then((r) => r.json()).then((d) => { if (alive) setDocs(d.docs || []); }).catch(() => {});
    return () => { alive = false; };
  }, [tick]);
  const rates = pay && pay.rates;
  const overtime = !!(pay && pay.hasOvertime);
  const salaried = !!(pay && pay.annualSalary > 0);
  const perHour = (v) => v === null || v === void 0 ? NOT_RECORDED : `${fmtMoney(v)} per hour`;
  const end = probationEnd(details.commenced);
  const rateCells = salaried ? [
    { label: "Annual Salary", value: fmtMoney(pay.annualSalary).replace(/\.00$/, "") },
    { label: "Weekly Gross", value: fmtMoney(pay.annualSalary / 52) },
    ...pay.weekHours > 0 ? [{ label: "Hourly Rate", value: perHour(pay.annualSalary / 52 / pay.weekHours) }] : []
  ] : [
    { label: "Ordinary", value: perHour(rates && rates.ordinary) },
    ...overtime ? [{ label: "Overtime < 2 Hours", value: perHour(rates && rates.ot15) }, { label: "Overtime > 2 Hours", value: perHour(rates && rates.ot2) }] : []
  ];
  if (pay && pay.superPct > 0) rateCells.push({ label: "Superannuation - Statutory Rate", value: `${Math.round(pay.superPct * 10) / 10}%` });
  if (pay && pay.superSacrifice > 0) rateCells.push({ label: "Superannuation - Salary Sacrifice", value: fmtMoney(pay.superSacrifice) });
  if (pay && pay.leaveLoading === true) rateCells.push({ label: "Annual Leave Loading", value: leaveLoadingText(pay.leaveLoadingRate) });
  const col = { display: "flex", flexDirection: "column", gap: RXD_GAP };
  const award = pay && pay.classification ? awardLinkFor(pay.classification) : null;
  return jsxs(Fragment, { children: [openDoc && jsx(StaffDocFloat, { id: openDoc.id, title: openDoc.title, onClose: () => setOpenDoc(null) }, "docfloat"), jsxs(RxDPage, { onBack, headline: "Employment\n*Contract*", children: [
    jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: `${RXD_GAP}px 18px ${RXD_GAP}px 18px`, backgroundColor: RXD.blue, boxShadow: RXD_SHADOW, fontFamily: ALLER_FONT, boxSizing: "border-box" }, children: [
      jsx("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, bottom: 0, width: 8, backgroundColor: RXD.orange } }),
      jsxs("div", { style: { position: "relative" }, children: [
        jsx(RxDLabel, { color: RXD.pale, children: "Documents" }),
        jsx(RxDHead, { text: "Signed *Documents*", accent: RXD.orange, color: RXD.white, size: 18, style: { marginTop: 6 } })
      ] }),
      jsxs("div", { style: { position: "relative", display: "flex", flexDirection: "column", gap: 8, marginTop: 18 }, children: [
        ...EMPLOYMENT_DOCUMENTS.map((label) => {
          const d = (docs || []).filter((x) => x.slot === EMPLOYMENT_DOC_SLOTS[label])[0];
          return jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: 52, borderRadius: 7, padding: "0 8px 0 16px", boxSizing: "border-box", backgroundColor: RXD.white, color: RXD.blue, fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
            jsxs("div", { style: { minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }, children: [
              jsx("span", { style: { fontSize: 11, lineHeight: 1.2, color: RXD.grey }, children: label }),
              jsx("span", { style: { fontSize: 14, lineHeight: 1.25 }, children: d ? isoShown(d.docDate) || "On File" : NOT_RECORDED })
            ] }),
            d ? jsx(RxDTpTile, { Icon: BsEye, bg: RXD.ink, onClick: () => setOpenDoc({ id: d.id, title: label }), aria: `Open ${label}` }) : null
          ] }, label);
        }),
        ...(docs || []).filter((x) => !Object.values(EMPLOYMENT_DOC_SLOTS).includes(x.slot)).map((d) => jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: 52, borderRadius: 7, padding: "0 8px 0 16px", boxSizing: "border-box", backgroundColor: RXD.white, color: RXD.blue, fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
          jsxs("div", { style: { minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }, children: [
            jsx("span", { style: { fontSize: 11, lineHeight: 1.2, color: RXD.grey }, children: d.label || d.name || "Document" }),
            jsx("span", { style: { fontSize: 14, lineHeight: 1.25 }, children: isoShown(d.docDate) || "On File" })
          ] }),
          jsx(RxDTpTile, { Icon: BsEye, bg: RXD.ink, onClick: () => setOpenDoc({ id: d.id, title: d.label || d.name || "Document" }), aria: `Open ${d.label || d.name || "document"}` })
        ] }, d.id)),
        ...MY_DOCUMENTS.notices.map((d) => jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 3, minHeight: 52, justifyContent: "center", borderRadius: 7, padding: "0 16px", backgroundColor: RXD.white, color: RXD.blue, fontFamily: ALLER_FONT, boxSizing: "border-box" }, children: [
          jsx("span", { style: { fontSize: 11, lineHeight: 1.2, color: RXD.grey }, children: "Formal Notice" }),
          jsx("span", { style: { fontSize: 14, lineHeight: 1.25 }, children: d.name })
        ] }, d.id))
      ] })
    ] }, "hero"),
    jsx(RxDCard, { label: "Contract", headline: "Employment *Details*", children: jsxs("div", { style: col, children: [
      jsx(RxDFSplit, { first: true, cells: [{ label: "Job Title", value: details.title }, { label: "Employment Basis", value: details.employmentBasis }] }, "e1"),
      jsx(RxDFSplit, { cells: [{ label: "Date Commenced", value: details.commenced ? fmtDMY(parseISO(details.commenced)) : "" }, { label: end && todayISO() > end ? "Probation Completed" : "Probation Completion Date", value: end ? fmtDMY(parseISO(end)) : "" }] }, "e2"),
      jsx(TenureFlip, { iso: details.commenced || "", first: false, plain: true }, "tenure")
    ] }) }, "employment"),
    jsx(RxDCard, { label: "Contract", headline: "Pay *Rates*", children: jsx("div", { style: col, children: rateCells.map((r, i) => jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: i === 0 ? 0 : `${RXD_GAP}px 0 0`, borderTop: i === 0 ? 0 : `1px solid ${RXD.pale}`, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, lineHeight: 1.25, color: RXD.ink }, children: [jsx("span", { style: { textAlign: "left" }, children: r.label }), jsx("span", { style: { textAlign: "right", flexShrink: 0 }, children: r.value })] }, r.label)) }) }, "rates"),
    pay && (pay.classification || overtime) ? jsx(RxDCard, { label: "Contract", headline: "Award and *Allowances*", children: jsxs("div", { style: col, children: [
      pay.classification ? jsx(RxDFRow, { first: true, label: "Award", value: pay.classification, onOpen: award ? () => window.open(award.url, "_blank", "noopener") : void 0 }, "award") : null,
      overtime ? jsx(RxDFRow, { first: !pay.classification, label: "Allowances", value: "Eligible allowances are included in your hourly pay." }, "allow") : null
    ] }) }, "award") : null,
    !hasLeave ? null : jsx(RxDCard, { label: "Contract", headline: "Leave *Entitlements*", children: jsx(RxDFSplit, { first: true, cells: [{ label: "Annual Leave", value: `${ANNUAL_LEAVE_DAYS_PER_YEAR} days a year` }, { label: "Personal Leave", value: `${PERSONAL_LEAVE_DAYS_PER_YEAR} days a year` }] }) }, "leave")
  ] })] });
}

// Profile details that are DFP's own live in Reservoir's database (Worker tables staff_profile and profile_requests), not in this file. Job title is kept in dfp_xero and reaches the app through the profile and Team Members routes.
var PROFILE_KEYS = ["dayHours", "polo", "jumper", "jacket", "whiteCard", "usi", "leavePlus", "wwccNo", "wwccExpiry", "firstAidExpiry", "cprExpiry", "driverNo", "driverExpiry", "truckClass", "truckNo", "truckExpiry", "forkliftNo", "forkliftExpiry", "excavatorNo", "excavatorExpiry", "plumbRegNo", "plumbRegExpiry", "driverCopy", "truckCopy", "forkliftCopy", "excavatorCopy", "plumbRegCopy", "training"];

// Short codes and sizes are always kept in capitals: N/A, XL, card and licence numbers.
var NUMERIC_KEYS = ["driverNo", "truckNo", "forkliftNo", "excavatorNo", "plumbRegNo", "bsb", "accountNumber", "emMobile", "mobile", "superMember"];

var UPPER_KEYS = ["polo", "jumper", "jacket", "whiteCard", "usi", "leavePlus", "wwccNo", "driverNo", "truckClass", "truckNo", "forkliftNo", "excavatorNo", "plumbRegNo"];

function profilePick(o) {
  const r = {};
  PROFILE_KEYS.forEach((k) => {
    if (o && o[k] !== void 0 && o[k] !== null) r[k] = k === "training" ? (Array.isArray(o[k]) ? o[k].map((t) => ({ ...t })) : []) : o[k];
  });
  return r;
}

// The sample staff in this file are only for the preview. In the live app these fields start empty and are filled from the database.
function liveSeed(p) {
  if (!p || PREVIEW_BYPASS_AUTH) return p;
  const c = { ...p };
  PROFILE_KEYS.forEach((k) => { c[k] = k === "training" ? [] : ""; });
  c.title = "";
  return c;
}

function fileSeed() {
  const p = liveSeed(STAFF_SEED.find((x) => x.name.split(" ")[0] === SIGNED_IN_AS));
  const copies = p ? Object.fromEntries(Object.entries(p).filter(([k]) => k.endsWith("Copy"))) : {};
  return {
    name: p ? p.name : SIGNED_IN_AS,
    address: p && p.address ? p.address : "",
    dob: p ? p.dob : "",
    mobile: "",
    email: "",
    accountName: "",
    bsb: "",
    accountNumber: "",
    emName: "",
    emRelationship: "",
    emMobile: "",
    emEmail: "",
    personalEmail: "",
    commenced: p && p.joined ? p.joined : "",
    title: p ? p.title : "",
    polo: p ? p.polo : "",
    jumper: p ? p.jumper : "",
    jacket: p ? p.jacket : "",
    whiteCard: p ? p.whiteCard : "",
    usi: p ? p.usi : "",
    leavePlus: p ? p.leavePlus : "",
    wwccNo: p ? p.wwccNo : "",
    wwccExpiry: p ? p.wwccExpiry : "",
    firstAidExpiry: p ? p.firstAidExpiry : "",
    cprExpiry: p ? p.cprExpiry : "",
    driverNo: p ? p.driverNo : "",
    driverExpiry: p ? p.driverExpiry : "",
    truckClass: p ? p.truckClass : "",
    truckNo: p ? p.truckNo : "",
    truckExpiry: p ? p.truckExpiry : "",
    forkliftNo: p ? p.forkliftNo : "",
    forkliftExpiry: p ? p.forkliftExpiry : "",
    excavatorNo: p ? p.excavatorNo : "",
    excavatorExpiry: p ? p.excavatorExpiry : "",
    plumbRegNo: p ? p.plumbRegNo : "",
    plumbRegExpiry: p ? p.plumbRegExpiry : "",
    training: p ? p.training.map((x) => ({ ...x })) : [],
    ...copies
  };
}

// CARD-SCAN-BEGIN
// Straightens a photographed licence or registration card. The person lines the card up in a frame, so the card is known to be near that frame. The four edges are found by looking for the strongest change in brightness near each side of the frame, a straight line is fitted to each edge, the four corners are where those lines cross, and the card is stretched flat into a rectangle. No outside library is used. If any edge cannot be found with confidence the framed area is used as it is.
var CARD_OUT_W = 1026;

var CARD_OUT_H = 647;

function cardSolveHomography(src, dst) {
  const A = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i], [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u]);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y, v]);
  }
  for (let c = 0; c < 8; c++) {
    let p = c;
    for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    if (Math.abs(A[p][c]) < 1e-12) return null;
    [A[c], A[p]] = [A[p], A[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const f = A[r][c] / A[c][c];
      for (let k = c; k < 9; k++) A[r][k] -= f * A[c][k];
    }
  }
  return A.map((row, i) => row[8] / row[i]);
}

function cardFitLine(pts) {
  // Robust straight line through points [t, v] as v = a * t + b. Tries many pairs of points and keeps the line most points agree with, then refines with every point that agrees.
  if (pts.length < 5) return null;
  let best = null;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dt = pts[j][0] - pts[i][0];
      if (Math.abs(dt) < 1e-6) continue;
      const a = (pts[j][1] - pts[i][1]) / dt, b = pts[i][1] - a * pts[i][0];
      if (Math.abs(a) > 0.6) continue;
      let n = 0;
      for (const p of pts) if (Math.abs(p[1] - (a * p[0] + b)) <= 2.2) n++;
      if (!best || n > best.n) best = { a, b, n };
    }
  }
  if (!best || best.n < Math.max(5, pts.length * 0.5)) return null;
  const inl = pts.filter((p) => Math.abs(p[1] - (best.a * p[0] + best.b)) <= 2.2);
  const mt = inl.reduce((s, p) => s + p[0], 0) / inl.length, mv = inl.reduce((s, p) => s + p[1], 0) / inl.length;
  let sxx = 0, sxy = 0;
  for (const p of inl) { sxx += (p[0] - mt) * (p[0] - mt); sxy += (p[0] - mt) * (p[1] - mv); }
  if (sxx < 1e-6) return null;
  const a = sxy / sxx;
  return { a, b: mv - a * mt, n: inl.length };
}

function cardFindCorners(canvas, hint, bandScale = 1) {
  // Work on a small copy so it is quick on a phone.
  const scale = Math.min(1, 520 / Math.max(canvas.width, canvas.height));
  const W = Math.max(8, Math.round(canvas.width * scale)), H = Math.max(8, Math.round(canvas.height * scale));
  const small = document.createElement("canvas");
  small.width = W; small.height = H;
  small.getContext("2d").drawImage(canvas, 0, 0, W, H);
  const px = small.getContext("2d").getImageData(0, 0, W, H).data;
  const g = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) g[i] = 0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2];
  // A light blur so print and glare do not count as edges.
  const b = new Float32Array(W * H);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    let s = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += g[(y + dy) * W + x + dx];
    b[y * W + x] = s / 9;
  }
  const gx = (x, y) => (b[y * W + x + 1] - b[y * W + x - 1]) * 0.5 + 0.25 * ((b[(y - 1) * W + x + 1] - b[(y - 1) * W + x - 1]) + (b[(y + 1) * W + x + 1] - b[(y + 1) * W + x - 1]));
  const gy = (x, y) => (b[(y + 1) * W + x] - b[(y - 1) * W + x]) * 0.5 + 0.25 * ((b[(y + 1) * W + x - 1] - b[(y - 1) * W + x - 1]) + (b[(y + 1) * W + x + 1] - b[(y - 1) * W + x + 1]));
  const hx = hint.x * scale, hy = hint.y * scale, hw = hint.w * scale, hh = hint.h * scale;
  const bandX = hw * 0.2 * bandScale, bandY = hh * 0.22 * bandScale;
  const N = 17;
  const clampI = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(v)));
  // Strongest edge along one scan line. dir 1 means look for brightness that rises going inwards, -1 falling, so a light card on a dark table and a dark card on a light table are both found: the sign that wins is taken once from the whole side.
  const scanSide = (side) => {
    const horiz = side === "top" || side === "bottom";
    const pts = { pos: [], neg: [] };
    for (let k = 0; k < N; k++) {
      const f = 0.12 + 0.76 * (k / (N - 1));
      let best = { pos: null, neg: null };
      const start = horiz ? (side === "top" ? hy - bandY : hy + hh - bandY) : (side === "left" ? hx - bandX : hx + hw - bandX);
      const len = horiz ? bandY * 2 : bandX * 2;
      for (let s = 0; s <= len; s++) {
        const x = clampI(horiz ? hx + hw * f : start + s, 1, W - 2), y = clampI(horiz ? start + s : hy + hh * f, 1, H - 2);
        const v = horiz ? gy(x, y) : gx(x, y);
        const dist = Math.abs(s - len / 2) / (len / 2);
        const w = 1 - 0.35 * dist;
        // inward direction: for top and left, brightness change going down or right.
        const inward = side === "top" || side === "left" ? v : -v;
        if (inward > 0 && (!best.pos || inward * w > best.pos.m)) best.pos = { m: inward * w, raw: inward, t: horiz ? x : y, p: horiz ? y : x };
        if (inward < 0 && (!best.neg || -inward * w > best.neg.m)) best.neg = { m: -inward * w, raw: -inward, t: horiz ? x : y, p: horiz ? y : x };
      }
      const inside = (q) => q.p > 3 && q.p < (horiz ? H : W) - 4 && q.t > 3 && q.t < (horiz ? W : H) - 4;
      if (best.pos && best.pos.raw > 6 && inside(best.pos)) pts.pos.push([best.pos.t, best.pos.p, best.pos.m]);
      if (best.neg && best.neg.raw > 6 && inside(best.neg)) pts.neg.push([best.neg.t, best.neg.p, best.neg.m]);
    }
    return pts;
  };
  const sides = {};
  for (const side of ["top", "bottom", "left", "right"]) sides[side] = scanSide(side);
  // Light card on a darker table or dark card on a lighter one: whichever direction gives the stronger edges over all four sides, used for every side.
  const total = (key) => ["top", "bottom", "left", "right"].reduce((s, side) => s + sides[side][key].reduce((q, p) => q + p[2], 0), 0);
  const key = total("pos") >= total("neg") ? "pos" : "neg";
  const lines = {};
  for (const side of ["top", "bottom", "left", "right"]) {
    const l = cardFitLine(sides[side][key].map((p) => [p[0], p[1]]));
    if (!l) return null;
    lines[side] = l;
  }
  const cross = (h, v) => {
    const d = 1 - h.a * v.a;
    if (Math.abs(d) < 1e-6) return null;
    const y = (h.a * v.b + h.b) / d;
    return [v.a * y + v.b, y];
  };
  const tl = cross(lines.top, lines.left), tr = cross(lines.top, lines.right), br = cross(lines.bottom, lines.right), bl = cross(lines.bottom, lines.left);
  if (!tl || !tr || !br || !bl) return null;
  const quad = [tl, tr, br, bl];
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const topW = dist(tl, tr), botW = dist(bl, br), lefH = dist(tl, bl), rigH = dist(tr, br);
  const area = 0.5 * Math.abs((tl[0] * tr[1] - tr[0] * tl[1]) + (tr[0] * br[1] - br[0] * tr[1]) + (br[0] * bl[1] - bl[0] * br[1]) + (bl[0] * tl[1] - tl[0] * bl[1]));
  const ratio = ((topW + botW) / 2) / ((lefH + rigH) / 2);
  const expected = hw * hh;
  if (area < expected * 0.55 || area > expected * 1.45) return null;
  if (ratio < 1.586 * 0.8 || ratio > 1.586 * 1.2) return null;
  if (Math.abs(topW - botW) / Math.max(topW, botW) > 0.25 || Math.abs(lefH - rigH) / Math.max(lefH, rigH) > 0.25) return null;
  for (const p of quad) if (p[0] < -W * 0.02 || p[1] < -H * 0.02 || p[0] > W * 1.02 || p[1] > H * 1.02) return null;
  return quad.map((p) => [p[0] / scale, p[1] / scale]);
}

function cardWarp(canvas, quad) {
  // Stretches the four corners of the card out to a flat rectangle.
  const H = cardSolveHomography([[0, 0], [CARD_OUT_W, 0], [CARD_OUT_W, CARD_OUT_H], [0, CARD_OUT_H]], quad);
  const out = document.createElement("canvas");
  out.width = CARD_OUT_W; out.height = CARD_OUT_H;
  if (!H) return null;
  const sw = canvas.width, sh = canvas.height;
  const sp = canvas.getContext("2d").getImageData(0, 0, sw, sh).data;
  const oc = out.getContext("2d");
  const od = oc.createImageData(CARD_OUT_W, CARD_OUT_H);
  for (let v = 0; v < CARD_OUT_H; v++) for (let u = 0; u < CARD_OUT_W; u++) {
    const d = H[6] * u + H[7] * v + 1;
    const x = (H[0] * u + H[1] * v + H[2]) / d, y = (H[3] * u + H[4] * v + H[5]) / d;
    const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
    const o = (v * CARD_OUT_W + u) * 4;
    if (x0 < 0 || y0 < 0 || x0 >= sw - 1 || y0 >= sh - 1) { od.data[o] = od.data[o + 1] = od.data[o + 2] = 255; od.data[o + 3] = 255; continue; }
    const i00 = (y0 * sw + x0) * 4, i10 = i00 + 4, i01 = i00 + sw * 4, i11 = i01 + 4;
    for (let c = 0; c < 3; c++) od.data[o + c] = sp[i00 + c] * (1 - fx) * (1 - fy) + sp[i10 + c] * fx * (1 - fy) + sp[i01 + c] * (1 - fx) * fy + sp[i11 + c] * fx * fy;
    od.data[o + 3] = 255;
  }
  oc.putImageData(od, 0, 0);
  return out;
}

// Takes a picture (canvas) and where the card is expected to be in it. Gives back a flat card, and whether the edges were found (straightened) or the framed area was used as it was.
function cardStraighten(canvas, hint) {
  let quad;
  try { quad = hint ? cardFindCorners(canvas, hint) : null; } catch (e) { quad = null; }
  if (!hint) {
    // A picked photo has no frame, so the card could be anywhere in it. Try cards of a few sizes around the middle with a wider search.
    for (const sc of [0.62, 0.8, 0.48]) {
      const w = Math.min(canvas.width * sc, canvas.height * sc * 856 / 540), h = w * 540 / 856;
      try { quad = cardFindCorners(canvas, { x: (canvas.width - w) / 2, y: (canvas.height - h) / 2, w, h }, 1.7); } catch (e) { quad = null; }
      if (quad) break;
    }
    if (!quad) {
      const k = Math.min(1, CARD_OUT_W / canvas.width);
      const flat = document.createElement("canvas");
      flat.width = Math.round(canvas.width * k); flat.height = Math.round(canvas.height * k);
      flat.getContext("2d").drawImage(canvas, 0, 0, flat.width, flat.height);
      return { canvas: flat, ok: false };
    }
  }
  const ok = !!quad;
  if (!quad) quad = [[hint.x, hint.y], [hint.x + hint.w, hint.y], [hint.x + hint.w, hint.y + hint.h], [hint.x, hint.y + hint.h]];
  return { canvas: cardWarp(canvas, quad), ok };
}

// CARD-SCAN-END
function cardCanvasOut(res, name) {
  const small = (maxW, q) => {
    const c = document.createElement("canvas");
    c.width = maxW; c.height = Math.round(maxW * res.height / res.width);
    c.getContext("2d").drawImage(res, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", q);
  };
  return new Promise((resolve) => res.toBlob((blob) => resolve({ file: new File([blob], name, { type: "image/jpeg", lastModified: Date.now() }), thumb: small(240, 0.7), view: small(900, 0.6) }), "image/jpeg", 0.82));
}

// Full screen camera with a card shaped frame. The person holds the card inside the frame and takes the picture. If the camera cannot be used a photo can be chosen instead.
// Drawn fixed over the whole phone screen, including the top bar.
function CardScanner(props) {
  return jsx(CardScannerBody, props);
}

function CardScannerBody({ side, onDone, onCancel }) {
  const videoRef = useRef(null);
  const boxRef = useRef(null);
  const streamRef = useRef(null);
  const [mode, setMode] = useState("starting");
  const [shot, setShot] = useState(null);
  const [busy, setBusy] = useState(false);
  // The footer menu is never covered: the scanner stops where the footer starts.
  const [foot] = useState(() => {
    const nav = document.querySelector('nav[aria-label="Quick options"]');
    return nav ? Math.max(0, window.innerHeight - nav.getBoundingClientRect().top) : 0;
  });
  const stop = () => { if (streamRef.current) { streamRef.current.getTracks().forEach((t) => t.stop()); streamRef.current = null; } };
  const start = () => {
    setMode("starting");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { setMode("nocam"); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false }).then((stream) => {
      streamRef.current = stream;
      if (videoRef.current) { videoRef.current.srcObject = stream; videoRef.current.play().catch(() => {}); }
      setMode("live");
    }, () => setMode("nocam"));
  };
  useEffect(() => { start(); return stop; }, []);
  const finish = (canvas, hint) => {
    setBusy(true);
    setTimeout(() => {
      const r = cardStraighten(canvas, hint);
      cardCanvasOut(r.canvas, `${side}.jpg`).then((out) => { setShot({ ...out, straight: r.ok }); setBusy(false); setMode("review"); stop(); });
    }, 30);
  };
  const capture = () => {
    const v = videoRef.current, box = boxRef.current;
    if (!v || !box || !v.videoWidth) return;
    const cw = box.clientWidth, ch = box.clientHeight, vw = v.videoWidth, vh = v.videoHeight;
    const s = Math.max(cw / vw, ch / vh);
    const ox = (vw * s - cw) / 2, oy = (vh * s - ch) / 2;
    const fw = cw * 0.86, fh = fw * 540 / 856, fx = (cw - fw) / 2, fy = (ch - fh) / 2;
    // The frame in the camera's own pixels, with room around it so the card edges are inside the picture.
    const m = fw * 0.14 / s;
    const x0 = Math.max(0, (fx + ox) / s - m), y0 = Math.max(0, (fy + oy) / s - m);
    const x1 = Math.min(vw, (fx + fw + ox) / s + m), y1 = Math.min(vh, (fy + fh + oy) / s + m);
    const c = document.createElement("canvas");
    c.width = Math.round(x1 - x0); c.height = Math.round(y1 - y0);
    c.getContext("2d").drawImage(v, x0, y0, c.width, c.height, 0, 0, c.width, c.height);
    finish(c, { x: (fx + ox) / s - x0, y: (fy + oy) / s - y0, w: fw / s, h: fh / s });
  };
  const word = side === "back" ? "back" : "front";
  const fill = { position: "fixed", top: 0, right: 0, bottom: foot, left: 0, zIndex: 1100, background: C.black, display: "flex", flexDirection: "column", boxSizing: "border-box" };
  const bar = { background: C.white, padding: "12px 16px" };
  const say = (t) => jsx("div", { style: { color: C.white, fontFamily: FONT, fontSize: TYPE.body, textAlign: "center", padding: "calc(env(safe-area-inset-top) + 14px) 20px 10px" }, children: t });
  if (mode === "review" && shot) return jsxs("div", { role: "dialog", "aria-label": `Check the ${word} photo`, style: { ...fill, justifyContent: "center" }, children: [
    say(`Check the ${word} of the card`),
    jsxs("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", padding: "0 16px 16px", gap: 12 }, children: [
      jsx("img", { src: shot.view, alt: `${word} of the card`, style: { width: "100%", maxHeight: "55vh", objectFit: "contain", borderRadius: 8, background: C.white } }),
      !shot.straight && jsx("div", { style: { color: C.onDark, fontFamily: FONT, fontSize: TYPE.small, textAlign: "center" }, children: "The edges of the card could not be found, so the framed area was used. Retake it if any of the card is cut off." }),
      jsx("div", { style: { ...bar, width: "100%", boxSizing: "border-box", borderRadius: 8 }, children: jsx(ActionRow, { buttons: [{ label: "Retake", aria: "Retake", onClick: () => { setShot(null); start(); } }, { label: "Use Photo", aria: "Use photo", onClick: () => onDone(shot) }] }) })
    ] })
  ] });
  return jsxs("div", { role: "dialog", "aria-label": `Photograph the ${word} of the card`, style: fill, children: [
    say(mode === "nocam" ? "The camera could not be used. Close this and choose Upload Photo instead." : `Fit the ${word} of the card inside the frame, then take the picture`),
    jsxs("div", { ref: boxRef, style: { position: "relative", flexGrow: 1, overflow: "hidden", minHeight: 0 }, children: [
      jsx("video", { ref: videoRef, playsInline: true, muted: true, autoPlay: true, style: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover", display: mode === "nocam" ? "none" : "block" } }),
      mode !== "nocam" && jsx("div", { style: { position: "absolute", top: "50%", left: "50%", width: "86%", aspectRatio: "856 / 540", transform: "translate(-50%, -50%)", border: `3px solid ${C.white}`, borderRadius: 12, boxShadow: "0 0 0 3000px rgba(0,0,0,0.55)", pointerEvents: "none", boxSizing: "border-box" } }),
      mode === "live" && jsx("button", { onClick: capture, disabled: busy, "aria-label": "Take the picture", style: { position: "absolute", bottom: 16, left: "50%", transform: "translateX(-50%)", width: 68, height: 68, borderRadius: 34, border: "4px solid #fff", background: "rgba(255,255,255,0.35)", cursor: "pointer", padding: 0 } }),
      busy && jsx("div", { style: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, display: "flex", alignItems: "center", justifyContent: "center", color: C.white, fontFamily: FONT, fontSize: TYPE.body, background: "rgba(0,0,0,0.5)" }, children: "Straightening the card" })
    ] }),
    jsx("div", { style: bar, children: jsx(ActionRow, { buttons: [{ label: "Cancel", aria: "Cancel", onClick: () => { stop(); onCancel(); } }] }) })
  ] });
}

// Photo of one card: a choice between scanning it with the camera and uploading a photo or screenshot. The front comes first, then the back if there is one.
function CardPhotoField({ title, noun = "Licence", value, onChange, rx }) {
  const [scanning, setScanning] = useState(null);
  const [err, setErr] = useState("");
  const [uploading, setUploading] = useState(false);
  const [busy, setBusy] = useState(false);
  const v = value || {};
  const side = !v.front ? "front" : !v.back ? "back" : null;
  const add = (key, r) => onChange({ ...v, [key]: r });
  const choose = (e) => {
    const pick = e.target.value;
    setErr("");
    if (!side) return;
    if (pick === "scan") setScanning(side);
    if (pick === "upload") setUploading(true);
  };
  // The file chooser is a real control on the page that the person taps, so the phone always opens it.
  const picked = (e) => {
    const files = Array.from(e.target.files || []).slice(0, 2);
    e.target.value = "";
    if (!files.length || !side) return;
    // Two photos chosen at once fill the front and then the back. One photo fills the side that is next.
    const sides = side === "front" ? ["front", "back"] : ["back"];
    const used = files.slice(0, sides.length);
    setBusy(true);
    Promise.all(used.map((f) => compressImage(f, 1600, 0.8))).then((rs) => {
      setBusy(false);
      if (rs.some((r) => !r.thumb)) { setErr("A file could not be read as a photo. Choose images or screenshots."); return; }
      setUploading(false);
      const next = { ...v };
      rs.forEach((r, i) => { next[sides[i]] = { ...r, file: new File([r.file], `${sides[i]}.jpg`, { type: r.file.type || "image/jpeg" }) }; });
      onChange(next);
    }, () => { setBusy(false); setErr("That photo could not be read. Try another."); });
  };
  const tile = (key, label) => v[key] && jsxs("div", { style: { position: "relative", aspectRatio: "856 / 540", border: `1px solid ${C.field}`, overflow: "hidden", background: C.well }, children: [
    jsx("img", { src: v[key].thumb, alt: `${label} of the card`, style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }),
    jsx("button", { onClick: () => { const n = { ...v }; delete n[key]; if (key === "front") delete n.back; onChange(n.front ? n : null); }, "aria-label": `Remove the ${label.toLowerCase()} photo`, style: { position: "absolute", top: 3, right: 3, width: ICON.size + 10, height: ICON.size + 10, border: 0, borderRadius: RADIUS.round, background: OVERLAY.chip, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }, children: jsx(X, { strokeWidth: ICON.stroke, size: ICON.size, color: ICON.accent }) })
  ] });
  if (rx) {
    const rxTile = (key, label) => v[key] && jsxs("div", { style: { position: "relative", aspectRatio: "856 / 540", borderRadius: 7, overflow: "hidden", backgroundColor: RXD.pale }, children: [
      jsx("img", { src: v[key].thumb, alt: `${label} of the card`, style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }),
      jsx("button", { type: "button", onClick: () => { const n = { ...v }; delete n[key]; if (key === "front") delete n.back; onChange(n.front ? n : null); }, "aria-label": `Remove the ${label.toLowerCase()} photo`, style: { position: "absolute", top: 4, right: 4, width: 24, height: 24, boxSizing: "border-box", border: `1px solid ${DANGER_RED}`, borderRadius: 7, backgroundColor: RXD.white, display: "flex", alignItems: "center", justifyContent: "center", padding: 0, cursor: "pointer" }, children: jsx(X, { size: 14, color: DANGER_RED }) })
    ] });
    const rxRow = (text, children) => jsxs("div", { style: { position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, height: 52, borderRadius: 7, padding: "0 18px", backgroundColor: RXD.pale, color: RXD.blue, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, cursor: "pointer" }, children: [jsx("span", { children: text }), jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD.blue }), children] });
    return jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
      jsx("span", { style: { fontFamily: ALLER_FONT, fontSize: 11, lineHeight: 1.2, color: RXD.grey }, children: side ? `${title}${side === "back" ? ", back of the card (optional)" : ""}` : `${title}, front and back added` }),
      side ? rxRow(busy ? "Reading" : "Take photo or choose file", jsx("input", { type: "file", accept: "image/*", multiple: true, "aria-label": `Choose photos for the ${side} of the card`, onChange: picked, disabled: busy, style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer", fontSize: 16 } })) : null,
      side ? jsxs("div", { style: { position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, height: 52, borderRadius: 7, padding: "0 18px", backgroundColor: RXD.pale, color: RXD.blue, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, cursor: "pointer" }, onClick: () => { setErr(""); setScanning(side); }, children: [jsx("span", { children: `Scan ${noun}` }), jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD.blue })] }) : null,
      err && jsx("div", { style: { fontFamily: ALLER_FONT, fontSize: 12, color: DANGER_RED }, children: err }),
      (v.front || v.back) && jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }, children: [rxTile("front", "Front"), rxTile("back", "Back")] }),
      scanning && jsx(CardScanner, { side: scanning, onDone: (r) => { add(scanning, r); setScanning(null); }, onCancel: () => setScanning(null) })
    ] });
  }
  return jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
    jsx("span", { style: { fontSize: TYPE.small, color: C.text, fontFamily: FONT, fontWeight: CARD_TEXT.weight }, children: side ? `${title}${side === "back" ? ", back of the card (optional)" : ""}` : `${title}, front and back added` }),
    side && uploading && jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
      jsxs("label", { style: { ...buttonStyle("Choose Photo"), flex: "0 0 auto", alignSelf: "center", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }, children: [
        busy ? "Reading" : "Choose",
        jsx("input", { type: "file", accept: "image/*", multiple: true, "aria-label": `Choose photos for the ${side} of the card`, onChange: picked, disabled: busy, style: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer", fontSize: TYPE.input } })
      ] }),
      jsx("div", { style: { display: "flex", justifyContent: "center" }, children: jsx(SmallButton, { onClick: () => { setUploading(false); setErr(""); }, ariaLabel: "Back to the options", children: "Back To Options" }) })
    ] }),
    side && !uploading && jsxs(SelectInput, { "aria-label": `${title} ${side}`, value: "", onChange: choose, children: [
      jsx("option", { value: "upload", children: "Upload Photo" }),
      jsx("option", { value: "scan", children: `Scan ${noun}` })
    ] }),
    err && jsx("div", { style: { fontSize: TYPE.small, color: DANGER_RED, fontFamily: FONT }, children: err }),
    (v.front || v.back) && jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }, children: [tile("front", "Front"), tile("back", "Back")] }),
    scanning && jsx(CardScanner, { side: scanning, onDone: (r) => { add(scanning, r); setScanning(null); }, onCancel: () => setScanning(null) })
  ] });
}

async function uploadCardPhoto(slot, set) {
  const one = async (p) => {
    if (PREVIEW_BYPASS_AUTH) return p.view || "preview";
    const res = await polFetch(`/api/profile/photo?slot=${encodeURIComponent(slot)}&name=${encodeURIComponent(p.file.name || "card.jpg")}`, { method: "POST", headers: { "Content-Type": p.file.type || "image/jpeg" }, body: p.file });
    return (await res.json()).id;
  };
  const ids = [await one(set.front)];
  if (set.back) ids.push(await one(set.back));
  return ids.join("|");
}

var UPLOAD_SECTIONS = {
  whiteCard: ["numbers", "Identification Numbers"],
  wwcc: ["wwcc", "Working With Children"],
  firstAid: ["tickets", "First Aid and CPR"],
  cpr: ["tickets", "First Aid and CPR"],
  driver: ["licences", "Licences"],
  truck: ["licences", "Licences"],
  forklift: ["licences", "Licences"],
  excavator: ["licences", "Licences"],
  plumbReg: ["registrations", "Registrations"]
};

// Edit form fields flagged pair sit two to a line (licence number and expiry always share one line); every other field keeps its own line.
function pairFields(specs, fields) {
  if (!specs.some((f) => f.pair)) return fields;
  const out = [];
  for (let i = 0; i < fields.length; i++) {
    if (specs[i].pair && specs[i + 1] && specs[i + 1].pair) {
      out.push(jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10 }, children: [fields[i], fields[i + 1]] }, `pair${i}`));
      i++;
    } else out.push(fields[i]);
  }
  return out;
}

function fileSections(d, onUpload, onView, onEditCard, rx) {
  const RowC = rx ? RxDFRow : InfoRow;
  const SplitC = rx ? RxDFSplit : SplitRow;
  const real = (v) => !!v && !String(v).startsWith("[");
  const info = (label, v, first, extra) => jsx(RowC, { compact: true, first, label, value: v || NOT_RECORDED, ...real(v) ? extra : {} }, label);
  const copy = { kind: "copy" };
  const call = (v) => ({ kind: "call", href: `tel:${String(v).replace(/[^0-9+]/g, "")}` });
  const dateOf = (iso) => iso ? fmtDMY(parseISO(iso)) : NOT_RECORDED;
  const copyNote = (upKey) => d[`${upKey}Copy`] ? `Copy on file: ${d[`${upKey}Copy`]}` : void 0;
  const idRow = (label, v, first, upKey, cardId) => CARD_SLOTS.includes(upKey) ? jsx(RowC, { compact: true, first, label, value: v || NOT_RECORDED, kind: v ? "copy" : d[`${upKey}Copy`] ? "view" : void 0, onOpen: d[`${upKey}Copy`] ? () => onView(upKey, label) : void 0, onEdit: onEditCard && !rx ? onEditCard(cardId) : void 0 }, label) : jsx(RowC, { compact: true, first, label, value: v || NOT_RECORDED, kind: v ? "copy" : void 0, onUpload: upKey && !rx ? () => onUpload(upKey, label) : void 0, note: upKey ? copyNote(upKey) : void 0 }, label);
  const expiry = (label, iso, first, upKey) => jsx(RowC, { compact: true, first, label, value: dateOf(iso), tag: expiryTag(iso), onUpload: upKey && !rx ? () => onUpload(upKey, label) : void 0, note: upKey ? copyNote(upKey) : void 0 }, label);
  const training = d.training || [];
  return [
    { id: "personal", title: "Personal Details", edit: [{ key: "preferredName", label: "Preferred Name" }, ...d.dob ? [{ key: "birthTime", label: "Time of Birth", direct: true, time: true, clearable: true }] : [], { key: "address", label: "Home Address" }, { key: "mobile", label: "Mobile Number" }, { key: "personalEmail", label: "Personal Email", type: "email" }], rows: [
      { keys: ["preferredName"], group: "who", render: (f) => jsx(SplitC, { first: f, cols: "minmax(0, 2fr) minmax(0, 1fr)", cells: [{ label: "Name", value: d.fullName || d.name || "", wrap: true }, { label: "Preferred Name", value: d.preferredName || "", blank: true }] }, "names"), alt: (f) => info("Name", d.fullName || d.name, f) },
      { keys: [], group: "born", render: (f) => {
        const b = d.dob ? parseISO(d.dob) : null;
        const ok = b && !isNaN(b.getTime());
        return jsx(SplitC, { first: f, inset: true, cols: "minmax(0, 1.9fr) minmax(0, 1fr) minmax(0, 1fr)", cells: [{ label: "Date of Birth", value: ok ? fmtDayLong(b) : "", padL: 0, padR: 6 }, { label: "Zodiac", value: ok ? starSign(b) : "", pad: 6 }, { label: "Generation", value: ok ? generationShort(b.getFullYear()) : "", padL: 6, padR: 0 }] }, "dob");
      } },
      ...(d.dob ? [{ keys: [], group: "age", render: (f) => jsx(TenureFlip, { iso: d.dob, first: f, head: "Age", age: true, birthTime: d.birthTime || "", plain: rx }, "age") }] : []),
      { keys: ["address"], group: "contact", render: (f) => info("Home Address", d.address, f, { kind: "map", href: mapsHref(d.address || "") }) },
      { keys: ["mobile"], group: "contact", render: (f) => info("Mobile Number", d.mobile, f, call(d.mobile)) },
      { keys: ["personalEmail"], group: "contact", render: (f) => info("Personal Email", d.personalEmail, f, d.personalEmail ? { kind: "email", href: `mailto:${d.personalEmail}` } : void 0) }
    ] },
    { id: "commenced", title: "Date Commenced", edit: [], rows: [
      { keys: [], render: (f) => jsx(TenureFlip, { iso: d.commenced || "", first: f, head: d.commenced ? `${fmtDayLong(parseISO(d.commenced))} ${fmtTime(450)}` : NOT_RECORDED, plain: rx }, "tenure") }
    ] },
    { id: "probation", title: "Probation", edit: [], rows: [
      { keys: [], render: (f) => {
        const end = probationEnd(d.commenced);
        return info(end && todayISO() > end ? "Probation Completed" : "Probation Completion Date", end ? fmtDMY(parseISO(end)) : "", f);
      } }
    ] },
    { id: "employment", title: "Current Employment Details", edit: [], rows: [
      { keys: [], render: (f) => info("Job Title", d.title, f) },
      { keys: [], render: (f) => info("Employment Basis", d.employmentBasis, f) }
    ] },
    { id: "bank", title: "Bank Details", edit: [{ key: "accountName", label: "Account Name" }, { key: "bsb", label: "BSB" }, { key: "accountNumber", label: "Account Number" }], valid: (dr) => {
      const bsb = String(dr.bsb || "").replace(/\D/g, ""), num = String(dr.accountNumber || "").replace(/\D/g, "");
      const changed = ["accountName", "bsb", "accountNumber"].some((k) => String(dr[k] || "").trim() !== String(d[k] || ""));
      return changed && bsb.length === 6 && num.length >= 6 && num.length <= 9 && String(dr.accountName || "").trim() !== "";
    }, rows: [
      { keys: ["accountName"], render: (f) => info("Account Name", d.accountName, f) },
      { keys: ["bsb"], render: (f) => info("BSB", d.bsb, f, copy) },
      { keys: ["accountNumber"], render: (f) => info("Account Number", d.accountNumber, f, copy) }
    ] },
    { id: "emergency", title: "Emergency Contact", edit: [{ key: "emName", label: "Name" }, { key: "emRelationship", label: "Relationship" }, { key: "emMobile", label: "Phone Number" }, { key: "emEmail", label: "Email", type: "email" }], rows: [
      { keys: ["emName"], render: (f) => info("Name", d.emName, f) },
      { keys: ["emRelationship"], render: (f) => info("Relationship", d.emRelationship, f) },
      { keys: ["emMobile"], render: (f) => info("Phone Number", d.emMobile, f, call(d.emMobile)) },
      { keys: ["emEmail"], render: (f) => info("Email", d.emEmail, f, { kind: "email", href: `mailto:${d.emEmail}` }) }
    ] },
    { id: "work", title: "Work Details", edit: [], rows: [
      { keys: [], render: (f) => info("Work Email", d.email, f, { kind: "email", href: `mailto:${d.email}`, avatar: d.name }) }
    ] },
    { id: "uniform", title: "Uniform Sizes", edit: [{ key: "polo", label: "Polo", half: true, direct: true }, { key: "jumper", label: "Jumper", half: true, direct: true }, { key: "jacket", label: "Jacket/Vest", half: true, direct: true }], rows: [
      { keys: ["polo", "jumper", "jacket"], render: (f) => jsx(SplitC, { first: f, cells: [{ label: "Polo", value: d.polo }, { label: "Jumper", value: d.jumper }, { label: "Jacket/Vest", value: d.jacket }] }, "uniform") }
    ] },
    { id: "numbers", title: "White Card", uploads: [["whiteCard", "White Card Copy"]], edit: [{ key: "whiteCard", label: "White Card" }], rows: [
      { keys: ["whiteCard"], render: (f) => idRow("White Card", d.whiteCard, f, "whiteCard") }
    ] },
    { id: "leaveplus", heading: "Leave", title: "LeavePlus", edit: [], rows: [
      { keys: [], render: (f) => idRow("LeavePlus", d.leavePlus, f) }
    ] },
    { id: "usi", title: "USI", headline: "Unique *Student* Identifier", edit: [{ key: "usi", label: "USI" }], rows: [
      { keys: ["usi"], render: (f) => idRow("USI", d.usi, f) }
    ] },
    { id: "wwcc", title: "Working With Children", uploads: [["wwcc", "Working With Children Copy"]], edit: [{ key: "wwccNo", label: "Card Number" }, { key: "wwccExpiry", label: "Expiry", date: true }], rows: [
      { keys: ["wwccNo"], render: (f) => idRow("Card Number", d.wwccNo, f, "wwcc") },
      { keys: ["wwccExpiry"], render: (f) => expiry("Expiry", d.wwccExpiry, f) }
    ] },
    { id: "tickets", title: "First Aid and CPR", uploads: [["firstAid", "First Aid Copy"], ["cpr", "CPR Copy"]], edit: [{ key: "firstAidExpiry", label: "First Aid Expiry", date: true }, { key: "cprExpiry", label: "CPR Expiry", date: true }], rows: [
      { keys: ["firstAidExpiry"], render: (f) => expiry("First Aid Expiry", d.firstAidExpiry, f, "firstAid") },
      { keys: ["cprExpiry"], render: (f) => expiry("CPR Expiry", d.cprExpiry, f, "cpr") }
    ] },
    { id: "super", title: "Superannuation", edit: [{ key: "superFund", label: "Fund Name" }, { key: "superMember", label: "Member Number" }, { key: "superUsi", label: "USI" }], valid: (dr) => {
      const changed = ["superFund", "superMember", "superUsi"].some((k) => String(dr[k] || "").trim() !== String(d[k] || "").trim());
      return changed && ["superFund", "superMember", "superUsi"].every((k) => String(dr[k] || "").trim() !== "");
    }, rows: [
      { keys: ["superFund"], render: (f) => info("Fund Name", d.superFund, f) },
      { keys: ["superMember", "superUsi"], render: (f) => jsx(SplitC, { first: f, cells: [{ label: "Member Number", value: d.superMember }, { label: "USI", value: d.superUsi }] }, "superids") }
    ] },
    { id: "plumbReg", heading: "Registrations", cardEdit: true, title: "Plumbing Registration", edit: [{ key: "plumbRegNo", pair: true, label: "Plumbing Registration Number" }, { key: "plumbRegExpiry", pair: true, label: "Plumbing Registration Expiry", date: true }, { key: "plumbRegCopy", label: "Plumbing Registration Photo", photo: true, slot: "plumbReg", noun: "Card" }], rows: [
      { keys: ["plumbRegNo"], render: (f) => idRow("Plumbing Registration Number", d.plumbRegNo, f, "plumbReg", "plumbReg") },
      { keys: ["plumbRegExpiry"], render: (f) => expiry("Plumbing Registration Expiry", d.plumbRegExpiry, f) }
    ] },
    { id: "driver", heading: "Licences", cardEdit: true, title: "Driver Licence", edit: [{ key: "driverNo", pair: true, label: "Driver Licence Number" }, { key: "driverExpiry", pair: true, label: "Driver Licence Expiry", date: true }, { key: "driverCopy", label: "Driver Licence Photo", photo: true, slot: "driver", noun: "Licence" }], rows: [
      { keys: ["driverNo"], render: (f) => idRow("Driver Licence Number", d.driverNo, f, "driver", "driver") },
      { keys: ["driverExpiry"], render: (f) => expiry("Driver Licence Expiry", d.driverExpiry, f) }
    ] },
    { id: "truck", cardEdit: true, title: "Truck Licence", edit: [{ key: "truckClass", label: "Truck Licence Class" }, { key: "truckNo", pair: true, label: "Truck Licence Number" }, { key: "truckExpiry", pair: true, label: "Truck Licence Expiry", date: true }, { key: "truckCopy", label: "Truck Licence Photo", photo: true, slot: "truck", noun: "Licence" }], rows: [
      { keys: ["truckClass"], render: (f) => info("Truck Licence Class", d.truckClass, f) },
      { keys: ["truckNo"], render: (f) => idRow("Truck Licence Number", d.truckNo, f, "truck", "truck") },
      { keys: ["truckExpiry"], render: (f) => expiry("Truck Licence Expiry", d.truckExpiry, f) }
    ] },
    { id: "forklift", cardEdit: true, title: "Forklift Licence", edit: [{ key: "forkliftNo", pair: true, label: "Forklift Licence Number" }, { key: "forkliftExpiry", pair: true, label: "Forklift Expiry", date: true }, { key: "forkliftCopy", label: "Forklift Licence Photo", photo: true, slot: "forklift", noun: "Licence" }], rows: [
      { keys: ["forkliftNo"], render: (f) => idRow("Forklift Licence Number", d.forkliftNo, f, "forklift", "forklift") },
      { keys: ["forkliftExpiry"], render: (f) => expiry("Forklift Expiry", d.forkliftExpiry, f) }
    ] },
    { id: "excavator", cardEdit: true, title: "Excavator Licence", edit: [{ key: "excavatorNo", pair: true, label: "Excavator Licence Number" }, { key: "excavatorExpiry", pair: true, label: "Excavator Expiry", date: true }, { key: "excavatorCopy", label: "Excavator Licence Photo", photo: true, slot: "excavator", noun: "Licence" }], rows: [
      { keys: ["excavatorNo"], render: (f) => idRow("Excavator Licence Number", d.excavatorNo, f, "excavator", "excavator") },
      { keys: ["excavatorExpiry"], render: (f) => expiry("Excavator Expiry", d.excavatorExpiry, f) }
    ] },
    { id: "training", title: "Training", headline: "*Additional* Training", edit: [{ key: "trainName", label: "Training Name" }, { key: "trainCompleted", label: "Date Completed", date: true }, { key: "trainExpiry", label: "Expiry (If Any)", date: true }], valid: (dr) => !!(dr.trainName || "").trim() && !!dr.trainCompleted, build: (dr, det) => ({ training: [...det.training || [], { name: dr.trainName.trim(), completed: dr.trainCompleted, expiry: dr.trainExpiry || "" }] }), rows: training.length ? training.map((t, i) => ({ keys: [], render: (f) => trainingRow(t, i, f, rx ? void 0 : () => onUpload(`train${i}`, t.name), d[`train${i}Copy`]) })) : [{ keys: [], render: (f) => info("Training", "", f) }] }
  ].filter((x) => x.id !== "leaveplus" || isPlumbingAward(d.classification));
}

// Time of birth, picked on the same wheel as the timesheet times. It is optional: until one is chosen the age counter stays at years, months and days.
function BirthTimeField({ label, value, onChange }) {
  const [open, setOpen] = useState(false);
  const mins = /^\d{2}:\d{2}$/.test(value) ? Number(value.slice(0, 2)) * 60 + Number(value.slice(3, 5)) : 720;
  const toValue = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  return jsx(TimeBox, { label, display: value ? fmtTime(mins) : "", open, onToggle: () => setOpen((v) => !v), children: [
    jsx(TimePicker, { value: mins, onChange: (m) => onChange(toValue(m)) }, "wheel"),
    jsx("div", { style: { display: "flex", justifyContent: "center", paddingTop: 6 }, children: jsx(SmallButton, { onClick: () => value ? onChange("") : onChange(toValue(mins)), children: value ? "Clear" : "Use This Time" }) }, "act")
  ] });
}

function FileScreen({ details, requests, onSubmit, onSaveDirect, onSaveCard, onSeen, onBack, title, ids, embedded, readOnly }) {
  const rx = !embedded && ["Profile", "Licences", "Compliance", "Training"].includes(title);
  const [editing, setEditing] = useState(null);
  const [saveNote, setSaveNote] = useState("");
  const [draft, setDraft] = useState({});
  const [photoDraft, setPhotoDraft] = useState({});
  // Sections whose "details updated" banner is showing on this visit. The server is told it has been seen, so it will not come back next time.
  const [doneShown, setDoneShown] = useState({});
  useEffect(() => {
    const fresh = (requests || []).filter((r) => r.kind === "detailschange" && r.by === SIGNED_IN_AS && r.status === "processed" && r.seen === false && DONE_BANNER[r.section] && ids.includes(r.section));
    if (!fresh.length) return;
    setDoneShown((prev) => { const next = { ...prev }; fresh.forEach((r) => { next[r.section] = true; }); return next; });
    fresh.forEach((r) => { if (onSeen) onSeen(r.id); });
  }, [requests]);
  const box = cardSurface;
  const shown = (f, v) => f.date ? v ? fmtDMY(parseISO(v)) : NOT_RECORDED : v || NOT_RECORDED;
  const startEdit = (sec) => {
    const dr = {};
    sec.edit.forEach((f) => {
      if (!f.photo) dr[f.key] = details[f.key] || "";
    });
    setDraft(dr);
    setPhotoDraft({});
    setEditing(sec.id);
    setSaveNote("");
  };
  const changedFields = (sec) => sec.edit.filter((f) => !f.photo && (draft[f.key] || "").trim() !== (details[f.key] || "") && ((draft[f.key] || "").trim() !== "" || f.clearable));
  const photosFor = (sec) => sec.edit.filter((f) => f.photo && photoDraft[f.slot] && photoDraft[f.slot].front);
  const ready = (sec) => sec.valid ? sec.valid(draft) : changedFields(sec).length > 0 || photosFor(sec).length > 0;
  const send = (sec, fields, values) => {
    const res = onSubmit({
      id: `d${Date.now()}`,
      kind: "detailschange",
      type: "Details Change",
      section: sec.id,
      sectionTitle: sec.title,
      fields,
      values,
      text: fields.map((f) => `${f.label}: ${f.to}`).join(". "),
      status: "new",
      by: SIGNED_IN_AS,
      date: todayISO()
    });
    if (res && typeof res.then === "function") {
      setSaveNote("Saving");
      res.then(() => {
        setSaveNote("");
        setEditing(null);
      }, (e) => setSaveNote(`Could not send the change request. ${String(e && e.message || e).slice(0, 160)}`));
      return;
    }
    setEditing(null);
  };
  const submit = (sec) => {
    if (!ready(sec)) return;
    let changed = changedFields(sec);
    const direct = onSaveDirect ? changed.filter((f) => f.direct) : [];
    if (direct.length) {
      changed = changed.filter((f) => !f.direct);
      setSaveNote("Saving");
      const directVals = {};
      direct.forEach((f) => { directVals[f.key] = (draft[f.key] || "").trim(); });
      Promise.resolve(onSaveDirect(directVals)).then(() => {
        if (changed.length) {
          setSaveNote("");
          submitRest(sec, changed);
        } else {
          setEditing(null);
          setSaveNote("Saved.");
        }
      }, (e) => setSaveNote(`Could not save. ${String(e && e.message || e).slice(0, 160)}`));
      return;
    }
    submitRest(sec, changed);
  };
  const submitRest = (sec, changed) => {
    const values = {};
    changed.forEach((f) => {
      values[f.key] = draft[f.key].trim();
    });
    const fields = changed.map((f) => ({ key: f.key, label: f.label, from: shown(f, details[f.key]), to: shown(f, draft[f.key].trim()) }));
    const photos = photosFor(sec);
    if (sec.cardEdit && onSaveCard) {
      // Cards are self managed: saved straight away, and the office is told.
      setSaveNote("Saving");
      Promise.all(photos.map((f) => uploadCardPhoto(f.slot, photoDraft[f.slot]))).then((ids) => {
        photos.forEach((f, i) => { values[f.key] = ids[i]; });
        return onSaveCard({ card: sec.id, values });
      }).then(() => { setSaveNote(""); setEditing(null); }, (e) => setSaveNote(`Could not save. ${String(e && e.message || e).slice(0, 160)}`));
      return;
    }
    if (!photos.length) {
      send(sec, fields, sec.build ? sec.build(draft, details) : values);
      return;
    }
    setSaveNote("Saving");
    Promise.all(photos.map((f) => uploadCardPhoto(f.slot, photoDraft[f.slot]))).then((ids) => {
      photos.forEach((f, i) => {
        values[f.key] = ids[i];
        fields.push({ key: f.key, label: f.label, from: details[f.key] ? "On File" : NOT_RECORDED, to: photoDraft[f.slot].back ? "Front and back photos attached" : "Front photo attached" });
      });
      send(sec, fields, values);
    }, (e) => setSaveNote(`Could not send the photo. ${String(e && e.message || e).slice(0, 160)}`));
  };
  // Each licence and registration card is edited on its own, from the pencil on its number row. The pencil is not offered while any card is being edited or waiting for the office.
  let secs = [];
  const cardEdit = (id) => {
    if (editing !== null || readOnly || (requests || []).some((r) => r.kind === "detailschange" && r.by === SIGNED_IN_AS && r.section === id && r.status === "new")) return void 0;
    return () => { const sec = secs.find((x) => x.id === id); if (sec) startEdit(sec); };
  };
  const view = (key, label) => openCardPhoto(details[`${key}Copy`], label).catch((e) => setSaveNote(`Could not open the photo. ${String(e && e.message || e).slice(0, 160)}`));
  const upload = (key, label) => pickFile((file) => {
    const [id, title] = key.startsWith("train") ? ["training", "Training"] : UPLOAD_SECTIONS[key];
    send({ id, title }, [{ key: `${key}Copy`, label: `${label} Copy`, from: NOT_RECORDED, to: file.name }], { [`${key}Copy`]: file.name });
  });
  const section = (sec) => {
    const pending = requests.some((r) => r.kind === "detailschange" && r.by === SIGNED_IN_AS && r.section === sec.id && r.status === "new");
    const isEditing = editing === sec.id;
    const editKeys = isEditing && !sec.build ? sec.edit.map((f) => f.key) : [];
    const visible = sec.rows.filter((r) => r.alt || !r.keys.some((k) => editKeys.includes(k)));
    const half = sec.edit.length > 0 && sec.edit.every((f) => f.half);
    const editFields = sec.edit.map((f) => f.photo ? jsx(CardPhotoField, { title: f.label, noun: f.noun, value: photoDraft[f.slot] || null, onChange: (v) => setPhotoDraft((cur) => { const o = { ...cur }; if (v) o[f.slot] = v; else delete o[f.slot]; return o; }) }, f.key) : f.time ? jsx(BirthTimeField, { label: f.label, value: draft[f.key] || "", onChange: (v) => setDraft({ ...draft, [f.key]: v }) }, f.key) : f.key === "address" ? jsx(AddressField, { label: f.label, aria: f.label, value: draft[f.key] || "", onChange: (v) => setDraft({ ...draft, [f.key]: v }) }, f.key) : jsx(EditField, { label: f.label, aria: f.label, type: f.date ? "date" : f.type || "text", inputModeProp: NUMERIC_KEYS.includes(f.key) ? "numeric" : void 0, upper: UPPER_KEYS.includes(f.key), value: draft[f.key] || "", onChange: (v) => setDraft({ ...draft, [f.key]: v }) }, f.key));
    const canEdit = sec.edit.length > 0 && !isEditing && !pending && editing === null && !readOnly;
    return jsxs("div", { style: COL_12, children: [
      sec.cardEdit ? (isEditing || sec.heading ? jsx(SectionDivider, { label: properCase(isEditing ? sec.title : sec.heading) }) : null) : jsx(SectionDivider, { label: properCase(sec.title), action: canEdit ? jsx(HeaderButton, { Icon: BsPencilSquare, onClick: () => startEdit(sec), aria: `Edit ${sec.title}` }) : null }),
      pending && !isEditing && jsx(SentNote, { orange: true, children: SENT_BANNER }),
      !pending && !isEditing && doneShown[sec.id] && DONE_BANNER[sec.id] && jsx(SentNote, { orange: true, children: DONE_BANNER[sec.id] }),
      ...(() => {
        const boxes = [];
        visible.forEach((r) => {
          const g = r.group || "_";
          const last = boxes[boxes.length - 1];
          if (last && last.g === g) last.rows.push(r);
          else boxes.push({ g, rows: [r] });
        });
        return boxes.map((b) => jsx("div", { style: box, children: b.rows.map((r, i) => (isEditing && r.alt ? r.alt : r.render)(i === 0)) }, b.g));
      })(),
      isEditing && (half ? jsx("div", { style: joinedCard, children: jsx("div", { style: fieldRow(0), children: jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }, children: editFields }) }) }) : formCard(pairFields(sec.edit, editFields))),
      isEditing && jsx(ActionRow, { buttons: [
        { label: "Cancel", aria: `Cancel ${sec.title} change`, onClick: () => setEditing(null) },
        { label: sec.build ? "Submit Training" : sec.cardEdit && onSaveCard ? "Save" : "Submit Change Request", onClick: () => submit(sec), disabled: !ready(sec) || saveNote === "Saving" }
      ] }),
    ] }, sec.id);
  };
  const sectionRx = (sec) => {
    const pending = requests.some((r) => r.kind === "detailschange" && r.by === SIGNED_IN_AS && r.section === sec.id && r.status === "new");
    const isEditing = editing === sec.id;
    const editKeys = isEditing && !sec.build ? sec.edit.map((f) => f.key) : [];
    const visible = sec.rows.filter((r) => r.alt || !r.keys.some((k) => editKeys.includes(k)));
    const half = sec.edit.length > 0 && sec.edit.every((f) => f.half);
    const canEdit = sec.edit.length > 0 && !isEditing && !pending && editing === null && !readOnly;
    const words = String(sec.title).split(/\s+/);
    const headline = sec.headline ? sec.headline : words.length > 1 ? `${words.slice(0, -1).join(" ")} *${words[words.length - 1]}*` : `*${sec.title}*`;
    const editFields = sec.edit.map((f) => f.photo ? jsx(CardPhotoField, { rx: true, title: f.label, noun: f.noun, value: photoDraft[f.slot] || null, onChange: (v) => setPhotoDraft((cur) => { const o = { ...cur }; if (v) o[f.slot] = v; else delete o[f.slot]; return o; }) }, f.key) : f.time ? jsx(BirthTimeField, { label: f.label, value: draft[f.key] || "", onChange: (v) => setDraft({ ...draft, [f.key]: v }) }, f.key) : f.key === "address" ? jsx(AddressField, { label: f.label, aria: f.label, value: draft[f.key] || "", onChange: (v) => setDraft({ ...draft, [f.key]: v }) }, f.key) : f.date ? jsx(EditField, { label: f.label, aria: f.label, type: "date", value: draft[f.key] || "", onChange: (v) => setDraft({ ...draft, [f.key]: v }) }, f.key) : jsx(RxDFField, { label: f.label, aria: f.label, type: f.type || "text", numeric: NUMERIC_KEYS.includes(f.key), upper: UPPER_KEYS.includes(f.key), value: draft[f.key] || "", onChange: (v) => setDraft({ ...draft, [f.key]: v }) }, f.key));
    return jsxs(Fragment, { children: [
      jsxs(RxDCard, { label: sec.heading || ({ bank: "Wages", super: "Retirement", emergency: "I.C.E.", work: "DFP", uniform: "Clothing" })[sec.id] || (title === "Profile" ? "Your Details" : title), headline, corner: canEdit ? jsx(RxDTpTile, { Icon: L_Pencil, bg: RXD.ink, onClick: () => startEdit(sec), aria: `Edit ${sec.title}` }) : isEditing ? jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center" }, children: [jsx(RxDTpTile, { Icon: X, bg: RXD.ink, onClick: () => setEditing(null), aria: `Cancel ${sec.title} change` }), jsx(RxDSend, { onClick: () => submit(sec), disabled: !ready(sec) || saveNote === "Saving", aria: sec.build ? "Submit Training" : sec.cardEdit && onSaveCard ? "Save" : "Submit Change Request" })] }) : void 0, children: [
        jsxs("div", { style: { display: "flex", flexDirection: "column", gap: RXD_GAP }, children: [
          pending && !isEditing && jsx("div", { style: { fontFamily: ALLER_FONT, fontSize: 12, color: RXD.orange, lineHeight: 1.3 }, children: SENT_BANNER }, "pend"),
          !pending && !isEditing && doneShown[sec.id] && DONE_BANNER[sec.id] && jsx("div", { style: { fontFamily: ALLER_FONT, fontSize: 12, color: RXD.orange, lineHeight: 1.3 }, children: DONE_BANNER[sec.id] }, "done"),
          ...(() => { const pn = isEditing && sec.id === "personal" && sec.edit[0] && sec.edit[0].key === "preferredName"; const vis = visible.map((r, i) => (isEditing && r.alt ? r.alt : r.render)(i === 0)); return pn ? [vis[0], editFields[0], ...vis.slice(1)] : vis; })(),
          ...(isEditing ? (sec.id === "training" ? (details.training || []).map((t, i) => [`train${i}`, `${t.name} Copy`]) : sec.uploads || []).map(([k, lab]) => jsxs("div", { style: { position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, height: 52, borderRadius: 7, padding: "0 18px", backgroundColor: RXD.pale, color: RXD.blue, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, cursor: "pointer" }, onClick: () => upload(k, lab), children: [jsx("span", { children: details[`${k}Copy`] ? `Replace ${lab}` : `Add ${lab}` }), jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD.blue })] }, `up${k}`)) : []),
          isEditing && jsx("div", { style: half ? { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: RXD_GAP } : { display: "flex", flexDirection: "column", gap: RXD_GAP }, children: isEditing && sec.id === "personal" && sec.edit[0] && sec.edit[0].key === "preferredName" ? editFields.slice(1) : pairFields(sec.edit, editFields) }, "fields")
        ] })
      ] })
    ] }, sec.id);
  };
  const heroName = (() => { const full = String(details.name || SIGNED_IN_AS || "").trim(); const first = full.split(/\s+/)[0] || ""; return preferredFor(full) || first; })();
  const rxAll = rx ? (secs = fileSections(details, upload, view, cardEdit, true), ids.map((id) => secs.find((x) => x.id === id)).filter(Boolean)) : [];
  const rxWords = { Licences: ["Add a *Licence*", "Choose licence to add"], Compliance: ["Add a *Card*", "Choose compliance type to add"], Training: ["Add *Training*", "Choose training details to add"] }[title] || ["Add *Details*", "Choose what to add"];
  const rxHidden = (x) => (x.cardEdit || ["numbers", "wwcc", "usi", "tickets", "training"].includes(x.id)) && !(x.id === "training" ? (details.training || []).some((t) => t && t.name) : x.edit.some((f) => !!details[f.key])) && editing !== x.id;
  const rxMissing = rxAll.filter(rxHidden);
  if (rx) return jsxs(RxDPage, { onBack, headline: `Your\n*${title}*`, children: [
    title !== "Profile" ? jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: `${RXD_GAP}px 18px ${RXD_GAP}px 18px`, backgroundColor: RXD.blue, boxShadow: RXD_SHADOW, fontFamily: ALLER_FONT, boxSizing: "border-box" }, children: [jsx("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, bottom: 0, width: 8, backgroundColor: RXD.orange } }), jsxs("div", { style: { position: "relative" }, children: [jsx(RxDLabel, { color: RXD.pale, children: title }), jsx(RxDHead, { text: rxMissing.length && !readOnly ? rxWords[0] : `${title} *on File*`, accent: RXD.orange, color: RXD.white, size: 18, style: { marginTop: 6 } })] }), rxMissing.length && !readOnly ? jsxs("div", { style: { position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, height: 52, borderRadius: 7, padding: "0 18px", margin: "18px 0 8px", backgroundColor: RXD.white, color: RXD.blue, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14 }, children: [jsx("span", { children: rxWords[1] }), jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD.blue }), jsxs("select", { "aria-label": rxWords[1], value: "", disabled: editing !== null, onChange: (e) => { const sec = rxMissing.find((x) => x.id === e.target.value); if (sec) startEdit(sec); }, style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer", fontSize: 16 }, children: [jsx("option", { value: "", disabled: true, children: "Choose" }), ...rxMissing.map((x) => jsx("option", { value: x.id, children: x.headline ? x.headline.replace(/\*/g, "") : x.title }, x.id))] })] }) : null] }, "hero") : null,
    saveNote && saveNote !== "Saving" && jsx(RxDTpNote, { children: saveNote }),
    ...rxAll.filter((x) => !rxHidden(x)).map(sectionRx)
  ] });
  return jsxs("div", { style: embedded ? {} : { flexGrow: 1, display: "flex", flexDirection: "column", minHeight: 0 }, children: [
    !embedded && jsx(TopBar, { title, onBack }),
    jsxs("div", { style: embedded ? { display: "flex", flexDirection: "column", gap: CARD_SPACE.gap } : PAGE_BODY_SCROLL, children: [
      saveNote && saveNote !== "Saving" && jsx(SentNote, { children: saveNote }),
      ...(secs = fileSections(details, upload, view, cardEdit)).filter((x) => ids.includes(x.id)).map(section)
    ] })
  ] });
}

var periodScroll = { key: "", top: 0 };

function PeriodDetail({
  period: periodIn,
  isApprentice,
  onBack,
  onAddTime,
  onEditEntry,
  onPickDayType,
  onSubmit,
  saveFailed,
  submitError,
  submitBusy
}) {
  // Leave the person has asked for, so a requested day shows as leave and not as an empty work day.
  const [leaveItems, setLeaveItems] = useState([]);
  useEffect(() => {
    let live = true;
    leaveApi.me().then((d) => { if (live) setLeaveItems((d && d.calendar) || []); }, () => {});
    return () => { live = false; };
  }, []);
  // Once Xero has approved the week, the hours shown are the ones Xero holds (read from the database), never Reservoir's own draft.
  const [xeroSheet, setXeroSheet] = useState(null);
  useEffect(() => {
    let live = true;
    const wk = isoKeyOf(parseKey(periodIn.key));
    timesheetApi.me().then((d) => {
      const m = ((d && d.items) || []).find((x) => String(x.start || "").slice(0, 10) === wk && !["DRAFT", "REJECTED", ""].includes(String(x.status || "").toUpperCase()));
      if (live) setXeroSheet(m || null);
    }, () => {});
    return () => { live = false; };
  }, [periodIn.key]);
  // A week opened from an older draft still shows its public holidays.
  const periodMid = periodIn.status === "draft" ? { ...periodIn, days: periodIn.days.map((d, i) => d.holiday ? d : { ...d, holiday: publicHolidayName(isoKeyOf(addDays(parseKey(periodIn.key), i)), DEFAULT_REGION) || null }) }
    : xeroSheet && periodIn.status === "submitted" ? { ...periodIn, days: periodIn.days.map((d, i) => {
      const lv = (xeroSheet.lines || []).filter((l) => /leave|sick|carer/i.test(String(l.rateName || ""))), lvMin = Math.round(lv.reduce((t, l) => t + (Number((l.units || [])[i]) || 0), 0) * 60);
      const m = Math.round(xeroDayHours(xeroSheet, i) * 60) - lvMin;
      const wasLeave = d.type === "annual_leave" || d.type === "personal_leave";
      const lvType = lvMin > 0 ? (lv.some((l) => /personal|sick|carer/i.test(String(l.rateName || "")) && (Number((l.units || [])[i]) || 0) > 0) ? "personal_leave" : "annual_leave") : wasLeave && m === 0 ? d.type : "work";
      return { ...d, type: m > 0 ? "work" : lvType, holiday: d.holiday && m === 0 && lvType === "work" ? d.holiday : null, breakMins: 0, entries: m > 0 ? [{ id: `xero-${i}`, start: 450, end: 450 + m }] : [] };
    }) } : periodIn;
  // Approved annual and personal leave counts as a standard day in the day, the week total and the ordinary hours, the same as a public holiday, so every figure on the screen agrees.
  const period = { ...periodMid, days: periodMid.days.map((d, i) => {
    if (d.holiday || d.type !== "work" || (d.entries || []).length) return d;
    const hit = leaveOnDay(leaveItems, isoKeyOf(addDays(parseKey(periodMid.key), i)), false);
    if (!hit || (hit.type !== "annual" && hit.type !== "personal")) return d;
    return { ...d, type: hit.type === "annual" ? "annual_leave" : "personal_leave", leaveNote: `${hit.type === "annual" ? "Annual leave" : "Personal leave"} approved` };
  }) };
  const monday = parseKey(period.key);
  const isDraft = period.status === "draft";
  const total = periodMinutes(period);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const scrollRef = useRef(null);
  const wide = useDesktop();
  // The week list is replaced by the Add Time screen and rebuilt on return, so the place the person had scrolled to is kept and put back.
  useLayoutEffect(() => {
    if (scrollRef.current && periodScroll.key === period.key) scrollRef.current.scrollTop = periodScroll.top;
  }, []);
  const sent = period.approval === "sent" && (period.xeroStatus === "APPROVED" || period.xeroStatus === "SALARIED");
  const status = period.status === "draft" ? (total === 0 ? "notstarted" : "draft") : period.status === "submitted" ? (period.approval === "pending" ? "submitted" : sent ? "approved" : "submitted") : RXD_TS_PILL[period.status] ? period.status : "submitted";
  const totalsBand = (x, key, title) => jsx(RxDTpTotals, { title, cols: (OVERTIME_OFF ? [["Ordinary", x.ord]] : [["Ordinary", x.ord], ["< 2 Hours", x.ot15], ["> 2 Hours", x.ot2]]).map(([l, v]) => [l, fmtHours(v)]) }, key);
  const tint = RXD_TS_PILL[status] || RXD.grey;
  const items = [];
  const chips = [];
  period.days.forEach((day, i) => {
    const date = addDays(monday, i);
    const holidayName = day.holiday;
    const isHoliday = !!holidayName;
    const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    const lv = !isHoliday && day.type === "work" && day.entries.length === 0 ? leaveOnDay(leaveItems, iso, true) : null;
    const lvPersonal = !!lv && lv.type !== "annual";
    const hasContent = day.type !== "work" || day.entries.length > 0;
    const locked = isLockedDay(day);
    const mins = lv ? (lvPersonal ? 0 : lockedDayMins()) : dayMinutes(day);
    const daySplit = splitMinutes(mins, satRates(day, i));
    const sorted = [...day.entries].sort((a, b) => a.start - b.start);
    const typeLabel = isHoliday ? `Public holiday, ${holidayName}` : LEAVE_DAY_LABELS[day.type] || (DAY_TYPES.find((t) => t.id === day.type) || DAY_TYPES[0]).label;
    chips.push({ d: RXD_TP_DAYS[i], h: fmtHours(mins), on: mins > 0 });
    const details = [];
    if (isHoliday || day.type !== "work") details.push(jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
      jsx(RxDTpPill, { children: typeLabel }),
      mins > 0 ? jsx("span", { style: { fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 12, color: RXD.grey }, children: splitLabel(daySplit) }) : null
    ] }, "type"));
    if (!locked) sorted.forEach((e) => details.push(jsx(RxDTpLine, { left: "Work Day", right: hoursOnly() || String(e.id).startsWith("xero-") ? `${fmtHours(e.end - e.start - legacyAutoBreak(day))} hrs` : `${fmtTime(e.start)} to ${fmtTime(e.end)}` }, e.id)));
    if (!locked && breakOf(day) > 0) details.push(jsx(RxDTpLine, { left: "Unpaid Break", right: `${day.breakMins} min` }, "brk"));
    const actions = [];
    if ((lv || day.leaveNote) && isDraft) actions.push(jsx(RxDTpTile, { Icon: L_Plus, bg: tint, onClick: () => {}, aria: `Leave on ${fmtDay(date)}`, disabled: true }, "go"));
    else if (isDraft && !isHoliday) {
      const openDay = () => day.type === "work" && sorted.length > 0 ? onEditEntry(i, sorted[0]) : onAddTime(i);
      const aria = `${hasContent ? "Edit" : "Add time on"} ${fmtDay(date)}`;
      const icon = hasContent ? L_Pencil : L_Plus;
      if (!isApprentice) actions.push(jsx(RxDTpTile, { Icon: icon, bg: tint, onClick: openDay, aria }, "go"));
      else actions.push(jsx(DropMenu, { options: dropOptions(DAY_TYPES.map((t) => ({ value: t.id, label: t.label }))), value: "", aria: `Entry type for ${fmtDay(date)}`, onPick: (id) => {
        if (id === "") return;
        if (id === "work") openDay();
        else onPickDayType(i, id);
      }, children: ({ toggle, anchor }) => jsx(RxDTpTile, { Icon: icon, bg: tint, onClick: toggle, aria, refEl: anchor }) }, "go"));
    }
    items.push(jsx(RxDTpRow, { first: items.length === 0, date, name: DOW_FULL[date.getDay()], sub: day.leaveNote ? day.leaveNote : lv ? `${lv.type === "annual" ? "Annual leave" : lv.type === "personal" ? "Personal leave" : String(lv.typeName || "Leave")} ${lv.status === "approved" ? "approved" : "requested"}` : hasContent ? (locked ? "Standard day" : "") : "No time yet", hours: fmtHours(mins), on: mins > 0, actions, details, hideHours: lvPersonal }, i));
    if (i === 4) items.push(totalsBand(periodSplit(period, 0, 5), "tot-wk", "Weekday Totals"));
    else if (i === 5 && hasContent) items.push(totalsBand(periodSplit(period, 5, 6), "tot-sat", "Saturday Totals"));
  });
  const stamp = period.submittedAt ? new Date(period.submittedAt) : null;
  const doneTitle = period.approval === "pending" ? "Timesheet Submitted" : sent ? "Timesheet Approved" : "Timesheet Submitted";
  const subLine = (t, k) => jsx("div", { style: { fontSize: 13, color: RXD.grey, marginTop: 6, lineHeight: 1.35 }, children: t }, k);
  return jsx(RxDTpShell, {
    onBack,
    headline: "Current\n*Timesheet*",
    wide,
    scrollRef,
    onScroll: (e) => {
      Object.assign(periodScroll, { key: period.key, top: e.currentTarget.scrollTop });
    },
    after: jsxs(Fragment, { children: [
      confirmSubmit && jsx(DialogFrame, { buttons: [{ label: "Cancel", onClick: () => setConfirmSubmit(false) }, { label: "Confirm", onClick: () => { setConfirmSubmit(false); onSubmit(); } }], children: [
        jsx("div", { style: DIALOG.title, children: "Submit Timesheet" }),
        jsx("span", { style: DIALOG.text, children: "You are about to submit your timesheet. You can not edit it once you have submitted." })
      ] })
    ] }),
    hero: jsx(RxDTpHero, { label: "Week total", range: `${fmtDMY(monday)} to ${fmtDMY(addDays(monday, 6))}`, total: fmtHours(total), status, chips }),
    children: jsxs(Fragment, { children: [
      jsx(RxDCard, { label: "Day by day", headline: "Daily *Hours*", accentColor: tint, ruleColor: tint, children: jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -4, marginBottom: -6 }, children: items }) }),
      submitError ? jsx(RxDTpNote, { red: true, children: submitError }) : null,
      saveFailed ? jsx(RxDTpNote, { red: true, children: "This week could not be saved just now. Keep the app open and check your signal, it will try again on your next change." }) : null,
      isDraft ? jsx(RxDCard, { headline: "Ready to *Submit*", accentColor: tint, ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: () => setConfirmSubmit(true), disabled: total <= 0 || submitBusy, aria: "Submit Timesheet" }) }) : jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: "12px 18px", backgroundColor: RXD.white, boxShadow: RXD_SHADOW, fontFamily: ALLER_FONT, fontWeight: 400, color: RXD.ink }, children: [
        jsx("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, bottom: 0, width: 8, backgroundColor: RXD_TS_PILL[status] || RXD.grey } }),
        jsx("div", { style: { fontSize: 18, letterSpacing: "-0.03em", lineHeight: 1.2 }, children: doneTitle }),
        period.approval === "pending" && subLine("It goes to Xero once it is approved.", "p"),
        period.approval === "sent" && period.xeroStatus === "DRAFT" && subLine("Sent to Xero as a draft.", "s"),
        period.approval === "sent" && period.xeroStatus === "SALARIED" && subLine("On an annual salary, so nothing goes to Xero.", "s"),
        period.autoLeave && subLine("Submitted automatically from approved annual leave.", "a"),
        stamp && subLine(`${DOW_FULL[stamp.getDay()]}, ${fmtDMY(stamp)} at ${to12(stamp.getHours()).h12}:${String(stamp.getMinutes()).padStart(2, "0")} ${to12(stamp.getHours()).ampm.toUpperCase()}`, "t")
      ] })
    ] })
  });
}

var ITEM = 44;

var MINUTE_ITEMS = Array.from({ length: 60 }, (_, i) => ({
  value: i,
  label: String(i).padStart(2, "0")
}));

var HOUR12_ITEMS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((v) => ({
  value: v,
  label: String(v).padStart(2, "0")
}));

var AMPM_ITEMS = [
  { value: "am", label: "AM" },
  { value: "pm", label: "PM" }
];

function to24(h12, ampm) {
  let h = h12 % 12;
  if (ampm === "pm") h += 12;
  return h;
}

function Wheel({ items, selected, onPick, label, loop = false }) {
  const ref = useRef(null);
  const REPEAT = loop ? 9 : 1;
  const baseIdx = Math.max(0, items.findIndex((i) => i.value === selected));
  const mid = Math.floor(REPEAT / 2);
  const list = loop ? Array.from({ length: items.length * REPEAT }, (_, n) => items[n % items.length]) : items;
  const settledRef = useRef(mid * items.length + baseIdx);
  const scrollToIndex = (n, behavior = "auto") => {
    if (ref.current) ref.current.scrollTo({ top: n * ITEM, behavior });
  };
  useEffect(() => {
    scrollToIndex(settledRef.current);
  }, []);
  const onScroll = (e) => {
    const raw = e.currentTarget.scrollTop / ITEM;
    const n = Math.min(list.length - 1, Math.max(0, Math.round(raw)));
    settledRef.current = n;
    const value = list[n].value;
    if (value !== selected) onPick(value);
    if (loop) {
      const period = items.length;
      const distanceFromMid = n - mid * period;
      if (Math.abs(distanceFromMid) >= period * Math.floor(REPEAT / 2)) {
        const recentred = mid * period + (n % period + period) % period;
        settledRef.current = recentred;
        scrollToIndex(recentred);
      }
    }
  };
  return jsx("div", { style: { position: "relative", width: 72, alignSelf: "center" }, children: jsxs(
    "div",
    {
      ref,
      className: "dfp-wheel",
      "aria-label": label,
      onScroll,
      style: {
        position: "relative",
        height: ITEM * 3,
        overflowY: "auto",
        scrollSnapType: "y mandatory",
        scrollbarWidth: "none"
      },
      children: [
        jsx("div", { style: { height: ITEM } }),
        list.map((it, n) => {
          const on = it.value === selected;
          return jsx(
            "button",
            {
              onClick: () => {
                settledRef.current = n;
                scrollToIndex(n, "smooth");
                onPick(it.value);
              },
              style: {
                display: "block",
                width: "100%",
                height: ITEM,
                border: 0,
                backgroundColor: "transparent",
                scrollSnapAlign: "center",
                fontFamily: ALLER_FONT,
                fontSize: on ? TYPE.display : TYPE.title,
                fontWeight: 400,
                color: on ? RXD.ink : RXD.grey,
                cursor: "pointer"
              },
              children: it.label
            },
            n
          );
        }),
        jsx("div", { style: { height: ITEM } })
      ]
    }
  ) });
}

function TimePicker({ value, onChange }) {
  const h24raw = Math.floor(value / 60);
  const m = value % 60;
  const { h12, ampm } = to12((h24raw % 24 + 24) % 24);
  const set = (newH12, newAmpm, newM) => onChange(to24(newH12, newAmpm) * 60 + newM);
  const onHour = (newH12) => {
    const crossedUp = h12 === 12 && newH12 === 1;
    const crossedDown = h12 === 1 && newH12 === 12;
    const flip = crossedUp || crossedDown ? ampm === "am" ? "pm" : "am" : ampm;
    set(newH12, flip, m);
  };
  return jsxs("div", { style: { position: "relative", border: `1px solid ${C.field}`, borderRadius: CARD_RADIUS, backgroundColor: C.white, overflow: "hidden" }, children: [
    jsx(
      "div",
      {
        "aria-hidden": "true",
        style: {
          position: "absolute",
          left: 4,
          right: 4,
          top: ITEM,
          height: ITEM,
          borderRadius: CARD_RADIUS,
          backgroundColor: C.line,
          pointerEvents: "none"
        }
      }
    ),
    jsxs("div", { style: { display: "flex", justifyContent: "center", gap: 4 }, children: [
      jsx("style", { children: ".dfp-wheel::-webkit-scrollbar{display:none}" }),
      jsx(Wheel, { label: "Hour", items: HOUR12_ITEMS, selected: h12, onPick: onHour, loop: true }),
      jsx(Wheel, { label: "Minutes", items: MINUTE_ITEMS, selected: m, onPick: (v) => set(h12, ampm, v), loop: true }),
      jsx(Wheel, { label: "AM or PM", items: AMPM_ITEMS, selected: ampm, onPick: (v) => set(h12, v, m) })
    ] })
  ] });
}

function EntryEditor({ draft, setDraft, dayLabel, onBack, onDone, onPickType, isApprentice }) {
  const clerical = hoursOnly();
  const mins = draft.end - draft.start;
  const valid = mins > 0;
  const [first, ...rest] = String(dayLabel).split(" ");
  const date = rest.join(" ");
  const total = Math.max(0, mins);
  const setDur = (h, m) => setDraft({ ...draft, end: draft.start + h * 60 + m });
  useEffect(() => { if (clerical && !draft.id && draft.end - draft.start !== 480) setDraft({ ...draft, end: draft.start + 480 }); }, []);
  const HOURS_ITEMS = Array.from({ length: 17 }, (_, i) => ({ value: i, label: String(i) }));
  const field = (label, key) => {
    const open = draft.field === key;
    return jsxs("div", { style: { fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
      jsx("div", { style: { fontSize: 12, color: RXD.grey, marginBottom: 6 }, children: label }),
      jsxs("button", { type: "button", onClick: () => setDraft({ ...draft, field: open ? null : key }), "aria-label": label, "aria-expanded": open, style: { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", height: 44, boxSizing: "border-box", padding: "0 12px", margin: 0, border: 0, borderRadius: 7, backgroundColor: "#ececea", fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, color: RXD.ink, cursor: "pointer" }, children: [
        jsx("span", { children: fmtTime(draft[key]) }),
        jsx(Clock, { size: 20, strokeWidth: ICON.stroke, color: RXD.grey })
      ] }),
      jsx("div", { style: { display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: "grid-template-rows 320ms ease" }, children: jsx("div", { "aria-hidden": !open, style: { overflow: "hidden", minHeight: 0, visibility: open ? "visible" : "hidden" }, children: jsx("div", { style: { paddingTop: 8 }, children: jsx(TimePicker, { value: draft[key], onChange: (v) => setDraft({ ...draft, [key]: v }) }) }) }) })
    ] });
  };
  const typeField = !isApprentice ? null : jsxs("div", { style: { fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
    jsx("div", { style: { fontSize: 12, color: RXD.grey, marginBottom: 6 }, children: "Day Type" }),
    jsx(DropMenu, { block: true, options: DAY_TYPES.map((t) => ({ value: t.id, label: t.label })), value: "work", aria: "Day type", onPick: (v) => { if (v && v !== "work") onPickType(v); }, children: () => jsxs("span", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", height: 44, boxSizing: "border-box", padding: "0 12px", borderRadius: 7, backgroundColor: "#ececea", fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, color: RXD.ink }, children: [jsx("span", { children: "Work Day" }), jsx(L_ChevronsUpDown, { size: 18, strokeWidth: ICON.stroke, color: RXD.grey })] }) })
  ] });
  const TEN_ITEMS = [0, 10, 20, 30, 40, 50].map((v) => ({ value: v, label: String(v).padStart(2, "0") }));
  const wheelWith = (t, wheel) => jsxs("div", { style: { position: "relative", width: 120, display: "flex", justifyContent: "center" }, children: [
    wheel,
    jsx("span", { "aria-hidden": "true", style: { position: "absolute", top: ITEM, left: "50%", marginLeft: 24, height: ITEM, lineHeight: `${ITEM}px`, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 10, letterSpacing: "0.08em", color: RXD.grey, pointerEvents: "none" }, children: t })
  ] });
  return jsxs(RxDPage, { onBack, headline: `Timesheet\n*${first}*`, children: [
    !valid && jsx(RxDTpNote, { red: true, children: clerical ? "Add some time for the day." : "Invalid time. Finish must be after start." }),
    clerical ? jsxs(RxDCard, { label: date, headline: "Hours *Worked*", children: [typeField, jsxs("div", { style: { position: "relative", display: "flex", justifyContent: "center", alignItems: "flex-start", gap: 0, marginTop: 12 }, children: [
      jsx("div", { "aria-hidden": "true", style: { position: "absolute", left: 0, right: 0, top: ITEM, height: ITEM, borderRadius: 7, backgroundColor: "#ececea" } }),
      wheelWith("HOURS", jsx(Wheel, { label: "Hours", items: HOURS_ITEMS, selected: Math.floor(total / 60), onPick: (h) => setDur(h, total % 60) })),
      wheelWith("MINS", jsx(Wheel, { label: "Minutes", items: TEN_ITEMS, selected: (Math.round((total % 60) / 10) * 10) % 60, onPick: (m) => setDur(Math.floor(total / 60), m), loop: true }))
    ] })] }) : jsx(RxDCard, { label: date, headline: "Start and *Finish*", children: jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, children: [typeField, field("Start Time", "start"), field("Finish Time", "end")] }) }),
    jsx(RxDCard, { headline: "Save *Times*", ruleColor: RXD.blue, corner: jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
      jsx(RxDSend, { onClick: onDone, disabled: !valid, aria: "Save times" })
    ] }) })
  ] });
}

function FlipTile({ value, label, digit, w = 45 }) {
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
  return jsxs("div", { style: { flex: `0 0 ${w}px`, width: w, textAlign: "center" }, children: [
    jsxs("div", { className: "dfp-flip", style: w < 45 ? { width: w, fontSize: Math.max(11, Math.floor(w * 0.5)) } : void 0, role: "img", "aria-label": `${Number(text)} ${label}`, children: [
      jsx("div", { className: "dfp-flip-half dfp-flip-top", children: face(shown) }),
      jsx("div", { className: "dfp-flip-half dfp-flip-bot", children: face(prev !== null ? prev : shown) }),
      prev !== null && jsx("div", { className: "dfp-flip-flap dfp-flip-front", children: face(prev) }, `f${shown}`),
      prev !== null && jsx("div", { className: "dfp-flip-flap dfp-flip-back", children: face(shown) }, `b${shown}`)
    ] }),
    label && jsx("div", { style: { marginTop: 4, whiteSpace: "nowrap", fontSize: TILE.labelSize, color: C.text, fontWeight: WEIGHT.bold, lineHeight: 1.1 }, children: label })
  ] });
}

// One height for the age tiles in every view (years to seconds, or the long days, hours and minutes alive numbers), so tapping round the views never moves the card: tile 45, gap 4, label line.
var AGE_TILES_H = 45 + 4 + Math.ceil(TILE.labelSize * 1.1);

function TenureFlip({ iso, first, label = "Time with DFP", head, startH = 7, startM = 30, age, birthTime, plain }) {
  const calc = () => age ? ageParts(iso, birthTime) : tenureParts(iso, startH, startM);
  const [p, setP] = useState(calc);
  // Age can be tapped round four views: years, months and days, then days alive, hours alive and minutes alive.
  const [view, setView] = useState(0);
  const next = () => setView((v) => (v + 1) % 4);
  const totalDays = view > 0;
  const ALIVE = [null, "Days Alive", "Hours Alive", "Minutes Alive"];
  const live = !age || !!birthTime;
  useEffect(() => {
    setP(calc());
    const id = setInterval(() => setP(calc()), live ? 500 : 60000);
    return () => clearInterval(id);
  }, [iso, startH, startM, age, birthTime]);
  const base = p && age ? [[p.y, "Years"], [p.m, "Months"], [p.d, "Days"], ...(p.timed ? [[p.h, "Hours"], [p.n, "Minutes"], [p.s, "Seconds"]] : [])] : [];
  const tiles = p ? age ? totalDays ? String([null, p.days, p.hoursAlive, p.minsAlive][view]).split("").map((ch, i, all) => [Number(ch), "", `${all.length - i}`]) : base : [[p.y, "Years"], [p.m, "Months"], [p.d, "Days"], [p.h, "Hours"], [p.n, "Minutes"], [p.s, "Seconds"]] : [];
  return jsxs("div", { style: { ...rowOf(first, head ? "double" : "single"), height: "auto", flexDirection: "column", alignItems: head ? "center" : "stretch", justifyContent: "center", gap: head ? (age ? 4 : 12) : 8, padding: plain ? (first ? 0 : `${RXD_GAP}px 0 0`) : head ? `6px ${EDGE}px 8px` : `8px ${EDGE}px 10px`, ...plain ? { minHeight: 0, borderTop: first ? 0 : `1px solid ${RXD.pale}`, borderBottom: 0, boxShadow: "none", background: "none" } : {}, ...age && p ? { cursor: "pointer" } : {} }, ...age && p ? { onClick: next, role: "button", tabIndex: 0, "aria-label": view === 0 ? "Age, tap for days alive" : `${ALIVE[view]}, tap for the next view`, onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); } } } : {}, children: [
    jsx("span", { style: head ? { fontSize: TYPE.body, fontWeight: WEIGHT.bold, lineHeight: 1.2, textAlign: "center" } : ROW_LABEL, children: age && totalDays ? ALIVE[view] : head || label }),
    p ? jsx("div", { style: { display: "flex", gap: 4, justifyContent: "center", ...age ? { height: AGE_TILES_H, alignItems: "center" } : {} }, children: tiles.flatMap(([v, l, k], i, all) => {
      const dotsN = Math.floor((all.length - 1) / 3);
      const tw = age && totalDays ? Math.max(14, Math.min(45, Math.floor((300 - 4 * (all.length - 1) - dotsN * 10) / all.length))) : 45;
      const out = [jsx(FlipTile, { value: v, label: l, digit: age && totalDays, w: tw }, k || l)];
      // Days, hours and minutes alive are long numbers, so a grey dot, the colour of the hinge pegs, sits where a comma would go, every three digits from the right.
      if (age && totalDays && i < all.length - 1 && (all.length - 1 - i) % 3 === 0) out.push(jsx("div", { "aria-hidden": "true", style: { flex: "0 0 6px", display: "flex", justifyContent: "center", alignItems: "flex-start", paddingTop: 20 }, children: jsx("span", { style: { width: 5, height: 5, borderRadius: RADIUS.round, backgroundColor: "#8a8a8a" } }) }, `dot${i}`));
      return out;
    }) }) : jsx("span", { style: { fontSize: TYPE.body, fontWeight: CARD_TEXT.weight }, children: NOT_RECORDED })
  ] });
}

// THE one time field. Same box as the date field. Tap it and the wheel opens underneath.
function TimeBox({ label, display, open, onToggle, error, bold, children }) {
  return jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
    jsx("span", { style: { fontSize: TYPE.small, color: error ? DANGER_RED : C.text, fontWeight: bold ? WEIGHT.bold : void 0 }, children: properCase(label) }),
    jsxs("button", { type: "button", onClick: onToggle, "aria-label": label, "aria-expanded": open, style: dtBox(error, !!display), children: [
      jsx("span", { children: display || "Select Time" }),
      jsx(Clock, { size: ICON.size, strokeWidth: ICON.stroke, color: ICON.accent, style: { flexShrink: 0 } })
    ] }),
    jsx("div", { style: { display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: "grid-template-rows 320ms ease" }, children: jsx("div", { "aria-hidden": !open, style: { overflow: "hidden", minHeight: 0, visibility: open ? "visible" : "hidden", transition: open ? "none" : "visibility 0s linear 320ms" }, children: jsx("div", { style: { padding: "4px 0" }, children }) }) })
  ] });
}

var REQUEST_CHOICES = { "Fuel Card": ["Lost", "Damaged", "Stolen"], "Test and Tag": ["New", "Retag"] };

function requestOfficeUpdates(requests) {
  return (requests || []).filter((r) => r.kind === "request").map(reqNorm).filter((r) => r.status === "approved" && r.officeAlert);
}

function requesterAlerts(requests) {
  return (requests || []).filter((r) => r.kind === "request" && r.by === SIGNED_IN_AS).map(reqNorm).filter((r) => r.driverAlert).length;
}

function vehicleDriverAlerts(fleet, staff) {
  let n = 0;
  (fleet || []).forEach((f) => (f.repairs || []).forEach((r0) => {
    const r = repairNorm(r0);
    if (r.driverAlert && repairIsDriver(f, r, staff)) n += 1;
  }));
  return n;
}

function timesheetsDue(periods, now) {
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

function requestsAttention(requests, fleet) {
  const a = (requests || []).filter(
    (r) => r.kind === "request" && (reqNorm(r).status === "pending" || r.status === "approved" && !r.officeAlert) || r.kind === "injury" && r.status === "new" || r.kind === "detailschange" && r.status === "new" && !OWN_INBOX_SECTIONS.includes(r.section) || r.kind === "receipt" && r.receiptType === "reimbursement" && r.status === "submitted" || r.kind === "ppe" && r.status === "requested"
  ).length;
  return a + vehicleReportsPending(fleet).length + vehicleOfficeUpdates(fleet).length + requestOfficeUpdates(requests).length;
}

// What is waiting for the office, split by the department that works it. The menu draws a flashing bar under that department's icon.
function deptAlerts(requests, fleet) {
  const R = requests || [];
  return {
    operations: R.filter((r) => r.kind === "injury" && r.status === "new" || r.kind === "ppe" && r.status === "requested").length + vehicleReportsPending(fleet).length + vehicleOfficeUpdates(fleet).length,
    [CID.business]: R.filter((r) => r.kind === "request" && (reqNorm(r).status === "pending" || r.status === "approved" && !r.officeAlert)).length + requestOfficeUpdates(R).length
  };
}

// Bank and super changes go to their own tiles on the Workplace Culture and Payroll screen, so they are kept out of Team Requests.
var PROFILE_CHANGE_SECTIONS = ["personal", "emergency"];

// The banner under a section header. It shows from the moment a change is sent until the office processes it, then once more, the first time the person opens the screen afterwards.
var SENT_BANNER = "Your changes have gone through to the office for processing.";

var DONE_BANNER = {};

function MakeRequest({ requests, setRequests, onBack, onSeen, fleet, staff }) {
  const [subject, setSubject] = useState("");
  const [text, setText] = useState("");
  const [photos, setPhotos] = useState([]);
  const [sent, setSent] = useState(false);
  const [choice, setChoice] = useState("");
  const [item, setItem] = useState("");
  const [tools, setTools] = useState([]);
  const [adding, setAdding] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [fading, setFading] = useState(false);
  const [myTools, setMyTools] = useState({ status: "idle", names: [] });
  const myVehicle = (fleet || []).find((f) => fullDriverName(f.driver, staff) === SEED_USER_NAME);
  const myVehicleId = myVehicle ? myVehicle.id : "";
  useEffect(() => {
    if (subject !== "Replacement Tools") return void 0;
    if (!myVehicleId) {
      setMyTools({ status: "none", names: [] });
      return void 0;
    }
    let off = false;
    setMyTools({ status: "loading", names: [] });
    toolsGet(myVehicleId).then((d) => {
      if (!off) setMyTools({ status: "ok", names: (d.items || []).map((t) => t.item) });
    }).catch(() => {
      if (!off) setMyTools({ status: "failed", names: [] });
    });
    return () => {
      off = true;
    };
  }, [subject, myVehicleId]);
  const nav = (fn) => {
    setFading(true);
    setTimeout(() => {
      fn();
      setFading(false);
    }, 300);
  };
  const fadeBox = (k, kids) => jsx("div", { style: { display: "flex", flexDirection: "column", flexGrow: 1, minHeight: 0, opacity: fading ? 0 : 1, transition: "opacity 300ms ease", animation: "dfp-slide-in 350ms ease-in both" }, children: kids }, k);
  useEffect(() => { if (openId && onSeen) onSeen(); }, [openId]);
  const mine = requests.filter((r) => r.kind === "request" && r.by === SIGNED_IN_AS).map(reqNorm);
  const ready = !!subject && (subject === "Fuel Card" ? !!choice && !!text.trim() : subject === "Replacement Tools" ? tools.length > 0 && !!text.trim() : subject === "Test and Tag" ? !!choice && photos.length > 0 : !!text.trim());
  const patch = (id, fn) => setRequests((list) => list.map((x) => x.id === id && x.kind === "request" ? reqApply(x, fn(reqNorm(x))) : x));
  const drop = (id) => setRequests((list) => list.filter((x) => x.id !== id));
  const reset = () => {
    setSubject("");
    setText("");
    setPhotos([]);
    setChoice("");
    setItem("");
    setTools([]);
    setAdding(false);
  };
  const submit = () => {
    if (!ready) return;
    setRequests((list) => [{
      id: `q${Date.now()}`,
      kind: "request",
      type: subject,
      text: text.trim(),
      photos: photos.map((x) => ({ name: x.file.name, thumb: x.thumb, view: x.view })),
      choice,
      item: item.trim(),
      tools,
      status: "pending",
      notes: [],
      officeAlert: false,
      driverAlert: false,
      by: SIGNED_IN_AS,
      date: todayISO(),
      time: repairNow()
    }, ...list]);
    nav(() => {
      reset();
      setSent(true);
    });
  };
  const open = mine.find((r) => r.id === openId);
  if (open) return fadeBox("detail", jsx(ReportDetail, { r: open, canEdit: false, isDriver: true, simple: true, ...repairActions(open, patch, drop, null, null, false), onBack: () => nav(() => setOpenId(null)) }));
  const rowBox = { position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, height: 52, borderRadius: 7, padding: "0 18px", backgroundColor: RXD.white, color: RXD.blue, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, boxSizing: "border-box" };
  const darkSection = (children) => jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: `${RXD_GAP}px 18px ${RXD_GAP}px 18px`, backgroundColor: RXD.blue, boxShadow: RXD_SHADOW, fontFamily: ALLER_FONT, boxSizing: "border-box" }, children: [
    jsx("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, bottom: 0, width: 8, backgroundColor: RXD.orange } }),
    jsx(VoiceCorner, {}),
    ...children
  ] });
  const pickRow = (aria, value, setValue, options, margin) => jsx("div", { style: { position: "relative", margin: margin || "10px 0 0" }, children: jsxs("div", { style: rowBox, children: [
    jsx("span", { children: value || "Select an Option" }),
    jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD.blue }),
    jsxs("select", { "aria-label": aria, value, onChange: (e) => setValue(e.target.value), style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer", fontSize: 16 }, children: [
      jsx("option", { value: "", disabled: true, children: "Select an Option" }),
      ...options.map((x) => jsx("option", { value: x, children: x }, x))
    ] })
  ] }) });
  const tagging = subject === "Test and Tag";
  const addPhoto = () => pickPhotos((results) => setPhotos((list) => [...list, ...results]));
  const dropPhoto = (i) => setPhotos((list) => list.filter((_, idx) => idx !== i));
  const sorted = (arr) => [...arr].sort((x, y) => x === "Other" ? 1 : y === "Other" ? -1 : x.localeCompare(y, "en-AU", { sensitivity: "base" }));
  const pend = mine.filter((r) => repairStage(r) === "pending");
  const appr = mine.filter((r) => repairStage(r) === "approved");
  const hist = mine.filter((r) => repairStage(r) === "history");
  const none = (t) => jsx("div", { style: { padding: `${RXD_GAP}px 0`, display: "flex", alignItems: "center", fontFamily: ALLER_FONT, fontSize: 14, color: RXD.grey }, children: t });
  const card = (lbl, headline, arr, text, tint, del) => jsx(RxDCard, { label: lbl, headline, accentColor: tint, ruleColor: tint, children: jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP }, children: arr.length ? arr.map((r, i) => del ? jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
    jsx("div", { style: { flexGrow: 1, minWidth: 0 }, children: jsx(RxDVrRow, { r, first: i === 0, flag: r.driverAlert, onOpen: (id) => nav(() => setOpenId(id)) }) }),
    jsx("button", { type: "button", onClick: () => drop(r.id), "aria-label": `Delete request ${r.type || ""}`, style: { width: 24, height: 24, flexShrink: 0, boxSizing: "border-box", border: `1px solid ${DANGER_RED}`, borderRadius: 7, backgroundColor: RXD.white, display: "flex", alignItems: "center", justifyContent: "center", padding: 0, cursor: "pointer" }, children: jsx(X, { size: 14, strokeWidth: ICON.stroke, color: DANGER_RED }) })
  ] }, r.id) : jsx(RxDVrRow, { r, first: i === 0, flag: r.driverAlert, onOpen: (id) => nav(() => setOpenId(id)) }, r.id)) : none(text) }) });
  if (subject) {
    return jsxs(Fragment, { children: [false, jsxs(RxDPage, { onBack: () => nav(reset), headline: "New\n*Request*", fading, animKey: "form", children: [
      darkSection([
        jsxs("div", { style: { position: "relative", minWidth: 0 }, children: [
          jsx(RxDLabel, { color: RXD.pale, children: "Request" }),
          jsx(RxDHead, { text: `*${subject}*`, accent: RXD.white, color: RXD.white, size: 18, style: { marginTop: 6 } })
        ] }, "h"),
        REQUEST_CHOICES[subject] && pickRow(subject === "Fuel Card" ? "Replacement type" : "Re-tag type", choice, setChoice, sorted(REQUEST_CHOICES[subject]), "18px 0 0"),
        tagging && jsxs("button", { key: "photo", type: "button", onClick: addPhoto, "aria-label": "Add a photo", style: { ...rowBox, width: "100%", border: 0, margin: "10px 0 0", textAlign: "left", cursor: "pointer" }, children: [
          jsx("span", { children: photos.length ? "Add more photos" : "Take photo or choose file" }),
          jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD.blue })
        ] })
      ].filter(Boolean)),
      subject === "Replacement Tools" && jsx(RxDCard, { label: "Tools", headline: "Tools *Needed*", children: myTools.status !== "ok" || !myTools.names.length ? jsx("div", { style: { padding: `${RXD_GAP}px 0`, display: "flex", alignItems: "center", fontFamily: ALLER_FONT, fontSize: 14, color: RXD.grey }, children: myTools.status === "loading" ? "Reading your tools" : myTools.status === "none" ? "No vehicle is assigned to you." : myTools.status === "failed" ? "Could not read your tools." : "No tools listed." }) : jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP }, children: [...myTools.names].sort((x, y) => x.localeCompare(y, "en-AU", { sensitivity: "base" })).map((t, i) => jsxs("button", { type: "button", role: "checkbox", "aria-checked": tools.includes(t), "aria-label": t, onClick: () => setTools((list) => list.includes(t) ? list.filter((x) => x !== t) : [...list, t]), style: { display: "flex", alignItems: "center", gap: 12, width: "100%", padding: `${RXD_GAP}px 0`, boxSizing: "border-box", border: 0, borderTop: i ? `1px solid ${RXD.pale}` : 0, background: "transparent", textAlign: "left", padding: "8px 0", margin: 0, cursor: "pointer", fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
        jsx("div", { style: { flexGrow: 1, minWidth: 0, fontSize: 14, letterSpacing: "-0.02em", color: RXD.ink, lineHeight: 1.2 }, children: t }),
        jsx("div", { style: { width: 22, height: 22, borderRadius: 5, flexShrink: 0, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: tools.includes(t) ? RXD.blue : RXD.white, border: `2px solid ${RXD.blue}` }, children: tools.includes(t) ? jsx(L_Check, { size: 18, strokeWidth: ICON.stroke, color: RXD.white }) : null })
      ] }, t)) }) }),
      !tagging && jsx(RxDCard, { label: subject === "Fuel Card" ? "What Happened" : subject === "Replacement Tools" ? "Reason" : "Description", headline: "Further *Details*", children: jsx("textarea", { "aria-label": "Request details", rows: 5, value: text, onChange: (e) => setText(e.target.value), style: { display: "block", width: "100%", boxSizing: "border-box", border: 0, outline: "none", resize: "none", borderRadius: 7, padding: 14, backgroundColor: "#ececea", color: RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 16, lineHeight: 1.35 } }) }),
      jsxs(Fragment, { children: [(!(!tagging || !photos.length)) && jsx(RxDCard, { label: "Selection", headline: "Your *Uploads*", children: jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }, children: photos.map((x, i) => {
        const shown = x.view || x.thumb;
        return jsxs("div", { style: { position: "relative", aspectRatio: "3 / 4", borderRadius: 7, backgroundColor: RXD.pale, overflow: "hidden" }, children: [
          jsx("button", { type: "button", onClick: () => shown && DOC_VIEW.open && DOC_VIEW.open({ title: "Photo", kind: "image", float: true, url: shown }), "aria-label": `Open photo ${i + 1}`, style: { display: "block", width: "100%", height: "100%", border: 0, padding: 0, background: "transparent", cursor: "pointer" }, children: shown ? jsx("img", { src: shown, alt: `Photo ${i + 1}`, style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) : null }),
          jsx("button", { type: "button", onClick: () => dropPhoto(i), "aria-label": `Remove photo ${i + 1}`, style: { position: "absolute", top: 4, right: 4, width: 24, height: 24, boxSizing: "border-box", border: `1px solid ${DANGER_RED}`, borderRadius: 7, backgroundColor: RXD.white, display: "flex", alignItems: "center", justifyContent: "center", padding: 0, cursor: "pointer" }, children: jsx(X, { size: 14, strokeWidth: ICON.stroke, color: DANGER_RED }) })
        ] }, i);
      }) }) }, "ph"), jsx(RxDCard, { headline: "Ready to *Submit*", ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: submit, disabled: !ready, aria: "Submit Request" }) }, "rd")] })
    ] }) ] });
  }
  return jsxs(Fragment, { children: [
    sent && jsx(SubmittedPopup, { onClose: () => setSent(false) }),
    jsxs(RxDPage, { onBack, headline: "My\n*Requests*", fading, animKey: "list", children: [
      darkSection([
        jsxs("div", { style: { position: "relative", minWidth: 0 }, children: [
          jsx(RxDLabel, { color: RXD.pale, children: "Request" }),
          jsx(RxDHead, { text: "What *Do* You Need", accent: RXD.white, color: RXD.white, size: 18, style: { marginTop: 6 } })
        ] }, "h"),
        pickRow("Request subject", "", (v) => nav(() => { setSubject(v); setChoice(""); setTools([]); }), sorted(REQUEST_SUBJECTS), "18px 0 0")
      ]),
      card("Waiting", "*Pending* Requests", pend, "No pending requests yet", RXD.spareBlue),
      card("Approved", "*Approved* Requests", appr, "No approved requests yet", RXD.spareGreen),
      card("History", "Request *History*", hist, "No history yet", void 0, true)
    ] })
  ] });
}

// Puts the Voice Guide speaker in the top right of a hand built charcoal section. The first one on the page claims it.
function VoiceCorner() {
  const vctx = useContext(VoiceCardCtx);
  const me = useRef({}).current;
  const box = useRef(null);
  useVoice();
  useEffect(() => () => { if (vctx && vctx.owner === me) { vctx.owner = null; vctx.el = null; } }, []);
  let mine = false;
  if (vctx && VOICE.key && (!vctx.owner || vctx.owner === me)) { vctx.owner = me; mine = true; }
  useEffect(() => { if (mine && vctx && box.current) vctx.el = box.current.parentElement; });
  return jsx("div", { ref: box, style: { position: "absolute", top: 12, right: 12, zIndex: 2 }, children: null });
}

function VehicleReport({ onSubmit, onBack, initialItemId }) {
  const [subject, setSubject] = useState("");
  const [text, setText] = useState("");
  const [photos, setPhotos] = useState([]);
  const ready = !!subject && !!text.trim();
  const submit = () => {
    if (!ready) return;
    onSubmit(initialItemId, subject, text.trim(), photos);
  };
  const addPhoto = () => pickPhotos((results) => setPhotos((list) => [...list, ...results]));
  const dropPhoto = (i) => setPhotos((list) => list.filter((_, idx) => idx !== i));
  const rowBox = { position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, height: 52, borderRadius: 7, padding: "0 18px", backgroundColor: RXD.white, color: RXD.blue, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, boxSizing: "border-box" };
  return jsxs(RxDPage, { onBack, headline: "New\n*Request*", children: [
    jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: `${RXD_GAP}px 18px ${RXD_GAP}px 18px`, backgroundColor: RXD.blue, boxShadow: RXD_SHADOW, fontFamily: ALLER_FONT, boxSizing: "border-box" }, children: [
      jsx("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, bottom: 0, width: 8, backgroundColor: RXD.orange } }),
      jsxs("div", { style: { position: "relative", minWidth: 0 }, children: [
        jsx(RxDLabel, { color: RXD.pale, children: "Vehicle Request" }),
        jsx(RxDHead, { text: "What *Needs* Attention", accent: RXD.white, color: RXD.white, size: 18, style: { marginTop: 6 } })
      ] }),
      jsxs("div", { style: { position: "relative", margin: "18px 0 8px" }, children: [
        jsxs("div", { style: rowBox, children: [
          jsx("span", { children: subject || "Select an Option" }),
          jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD.blue }),
          jsxs("select", { "aria-label": "Request subject", value: subject, onChange: (e) => setSubject(e.target.value), style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer", fontSize: 16 }, children: [
            jsx("option", { value: "", disabled: true, children: "Select an Option" }),
            ...REPORT_SUBJECTS.map((x) => jsx("option", { value: x, children: x }, x))
          ] })
        ] })
      ] }),
      jsxs("button", { type: "button", onClick: addPhoto, "aria-label": "Add a photo", style: { ...rowBox, width: "100%", border: 0, margin: 0, textAlign: "left", cursor: "pointer" }, children: [
        jsx("span", { children: photos.length ? "Add more photos" : "Take photo or choose file" }),
        jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD.blue })
      ] })
    ] }),
    jsx(RxDCard, { label: "Description", headline: "Further *Details*", children: jsx("textarea", { "aria-label": "What is wrong", rows: 5, value: text, onChange: (e) => setText(e.target.value), style: { display: "block", width: "100%", boxSizing: "border-box", border: 0, outline: "none", resize: "none", borderRadius: 7, padding: 14, backgroundColor: "#ececea", color: RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 16, lineHeight: 1.35 } }) }),
    jsxs(Fragment, { children: [(!(!photos.length)) && jsx(RxDCard, { label: "Selection", headline: "Your *Uploads*", children: jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }, children: photos.map((x, i) => {
      const shown = x.view || x.thumb;
      return jsxs("div", { style: { position: "relative", aspectRatio: "3 / 4", borderRadius: 7, backgroundColor: RXD.pale, overflow: "hidden" }, children: [
        jsx("button", { type: "button", onClick: () => shown && DOC_VIEW.open && DOC_VIEW.open({ title: "Photo", kind: "image", float: true, url: shown }), "aria-label": `Open photo ${i + 1}`, style: { display: "block", width: "100%", height: "100%", border: 0, padding: 0, background: "transparent", cursor: "pointer" }, children: shown ? jsx("img", { src: shown, alt: `Photo ${i + 1}`, style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) : null }),
        jsx("button", { type: "button", onClick: () => dropPhoto(i), "aria-label": `Remove photo ${i + 1}`, style: { position: "absolute", top: 4, right: 4, width: 24, height: 24, boxSizing: "border-box", border: `1px solid ${DANGER_RED}`, borderRadius: 7, backgroundColor: RXD.white, display: "flex", alignItems: "center", justifyContent: "center", padding: 0, cursor: "pointer" }, children: jsx(X, { size: 14, strokeWidth: ICON.stroke, color: DANGER_RED }) })
      ] }, i);
    }) }) }, "ph"), jsx(RxDCard, { headline: "Ready to *Submit*", ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: submit, disabled: !ready, aria: "Submit Request" }) }, "rd")] })
  ] });
}

// Preview only: a reimbursement already processed for Mitch, and every receipt added while testing, kept across View As switches so the history can be checked from his side.
var previewReceipts = [{ id: "rcseed1", kind: "receipt", receiptType: "reimbursement", amount: "", text: "", itemId: "", fileName: "20261020 Reimbursement Mitch 1105.pdf", photos: [], preview: "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="420"><rect width="300" height="420" fill="#fff"/><text x="150" y="60" font-family="sans-serif" font-size="20" text-anchor="middle" fill="#333">SAMPLE RECEIPT</text><text x="150" y="110" font-family="sans-serif" font-size="14" text-anchor="middle" fill="#555">Tax invoice</text></svg>'), status: "paid", by: "Mitch", date: "2026-10-20", doneDate: "2026-10-21", server: true }];

function ReceiptsScreen({ requests, onSubmit, onBack }) {
  const { files, take, dropOne, clear } = useReceiptFiles();
  const [kind, setKind] = useState("");
  const [ask, setAsk] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [note, setNote] = useState("");
  const wide = useDesktop();
  const mine = requests.filter((r) => r.kind === "receipt" && r.by === SIGNED_IN_AS);
  const ready = files.length > 0 && !!kind;
  const reset = () => {
    clear();
    setKind("");
    setNote("");
    setAsk(null);
  };
  const send = async () => {
    setAsk(null);
    setBusy(true);
    setMsg("");
    try {
      onSubmit(await buildReceiptRecord(files, kind, kind === "reimbursement" && note.trim() ? { text: note.trim().slice(0, 300) } : {}));
      reset();
    } catch (e) {
      setMsg(e.message || "That did not go through. Try again.");
    } finally {
      setBusy(false);
    }
  };
  const askSend = () => {
    if (!ready || busy) return;
    const lines = kind === "company" ? ["You are about to send this receipt to Xero as a bill."] : ["You are about to send this receipt to the office to be reimbursed."];
    setAsk({ lines, onConfirm: send });
  };
  const types = [ACCESS.senior ? ["company", "Company"] : null, ["reimbursement", "Reimbursement"]].filter(Boolean);
  const tone = RXD.orange;
  return jsxs(Fragment, { children: [
    jsxs(RxDPage, { onBack, headline: "Your\n*Receipts*", children: [
      msg && jsx(RxDTpNote, { red: true, children: msg }),
      jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: `${RXD_GAP}px 18px ${RXD_GAP}px 18px`, backgroundColor: RXD.blue, boxShadow: RXD_SHADOW, fontFamily: ALLER_FONT, boxSizing: "border-box" }, children: [
        jsx("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, bottom: 0, width: 8, backgroundColor: tone } }),
        jsx(VoiceCorner, {}),
        jsxs("div", { style: { position: "relative", minWidth: 0 }, children: [
          jsx(RxDLabel, { color: RXD.pale, children: "Add a Receipt" }),
          jsx(RxDHead, { text: "Snap *it* Now", accent: RXD.white, color: RXD.white, size: 18, style: { marginTop: 6 } })
        ] }),
        jsxs("div", { style: { position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, height: 52, borderRadius: 7, padding: "0 18px", margin: "18px 0 8px", backgroundColor: RXD.white, color: RXD.blue, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14 }, children: [
          jsx("span", { children: kind ? (kind === "company" ? "Company receipt" : "Reimbursement") : types.length > 1 ? "Company receipt or reimbursement" : "Choose receipt type" }),
          jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD.blue }),
          jsxs("select", { "aria-label": "Receipt type", value: kind, onChange: (e) => setKind(e.target.value), style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer", fontSize: 16 }, children: [
            jsx("option", { value: "", disabled: true, children: "Choose" }),
            ...types.map(([id, text]) => jsx("option", { value: id, children: id === "company" ? "Company receipt" : "Reimbursement" }, id))
          ] })
        ] }),
        jsxs("div", { style: { position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, height: 52, borderRadius: 7, padding: "0 18px", backgroundColor: RXD.white, color: RXD.blue, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14 }, children: [
          jsx("span", { children: files.length ? "Add more photos" : "Take photo or choose file" }),
          jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD.blue }),
          jsx("input", { type: "file", multiple: true, accept: "image/*,application/pdf", "aria-label": "Add receipt", onChange: (e) => { take(e.target.files); setMsg(""); e.target.value = ""; }, style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer", fontSize: 16 } })
        ] })
      ] }),
      files.length > 0 && jsxs(Fragment, { children: [jsx(RxDCard, { label: "Selection", headline: "Your *Uploads*", children: jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }, children: files.map((x, i) => jsxs("div", { style: { position: "relative", aspectRatio: "3 / 4", borderRadius: 7, backgroundColor: RXD.pale, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }, children: [
        x.url ? jsx("img", { src: x.url, alt: `Receipt photo ${i + 1}`, style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) : jsx("span", { style: { fontFamily: ALLER_FONT, fontSize: 11, color: RXD.ink, padding: 6, textAlign: "center", overflowWrap: "anywhere" }, children: x.file.name }),
        jsx("button", { type: "button", onClick: () => dropOne(i), "aria-label": `Remove photo ${i + 1}`, style: { position: "absolute", top: 4, right: 4, width: 24, height: 24, boxSizing: "border-box", border: `1px solid ${DANGER_RED}`, borderRadius: 7, backgroundColor: RXD.white, display: "flex", alignItems: "center", justifyContent: "center", padding: 0, cursor: "pointer" }, children: jsx(X, { size: 14, strokeWidth: ICON.stroke, color: DANGER_RED }) })
      ] }, i)) }) }, "ph"), kind === "reimbursement" && jsx(RxDCard, { label: "Optional", headline: "*Notes*", ruleColor: RXD.blue, children: jsx("textarea", { "aria-label": "Notes for the office", rows: 2, maxLength: 300, value: note, onChange: (e) => setNote(e.target.value), style: { display: "block", width: "100%", boxSizing: "border-box", border: 0, outline: "none", resize: "none", borderRadius: 7, padding: 10, backgroundColor: "#ececea", color: RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 16, lineHeight: 1.35 } }) }, "nt"), jsx(RxDCard, { headline: "Ready to *Submit*", ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: askSend, disabled: !ready || busy, aria: busy ? "Sending" : "Send Receipt" }) }, "rd")] }),
      ...rcMonthCards(mine, false, "No receipts yet")
    ] }),
    ask && jsx(ServiceConfirm, { lines: ask.lines, onConfirm: ask.onConfirm, confirmLabel: ask.confirmLabel, alt: ask.alt, onCancel: () => setAsk(null) })
  ] });
}

function PersonalHome({ onPick, onBack, hasLeave = true, salaried = false }) {
  const wageWord = salaried ? "Salary" : "Wages";
  const name = preferredFull(SEED_USER_NAME) || SIGNED_IN_AS || "";
  const words = String(name).split(/\s+/).filter(Boolean);
  const headName = words.length > 1 ? `${words.slice(0, -1).join(" ")} *${words[words.length - 1]}*` : `*${name}*`;
  const tile = ({ id, label, Icon: Icon2, aria: ariaIn }) => jsx(MenuTile, { tid: id, forceDark: true, label, Icon: Icon2, aria: ariaIn || label, onClick: () => onPick(id) }, id);
  const pay = ["payslips", "leave"].map((id) => TOP_ROW_TILES.find((r) => r.id === id)).filter(Boolean).map((raw) => {
    const t = raw.id === "wages" ? { ...raw, label: wageWord } : raw;
    return t.id === "leave" && !hasLeave ? null : tile(t);
  }).filter(Boolean);
  const payTiles = pay;
  const cult = (id) => CULTURE_ROW_TILES.find((t) => t.id === id);
  const contractTile = cult("paydetails") ? tile({ id: "paydetails", label: cult("paydetails").label, Icon: cult("paydetails").Icon }) : null;
  const dark = (id, label, Icon2) => jsx(MenuTile, { tid: id, label, Icon: Icon2, aria: label, onClick: () => onPick(id) }, id);
  const picks = [dark("mylicences", "Licences", BsPersonVcard), dark("myquals", "Compliance", BsCreditCard2Front), jsx(MenuTile, { blank: true, quiet: true }, "pickblank"), dark("mytraining", "Training", BsMortarboard)];
  const cultById = (id) => { const t = cult(id); return t ? tile({ id: t.id, label: t.label, Icon: t.Icon }) : null; };
  const culture = [cultById("company"), jsx(MenuTile, { blank: true, quiet: true }, "cultblank"), cultById("handbook"), cultById("policies")].filter(Boolean);
  const padC = `${RXD_GAP}px 12px ${RXD_GAP}px`;
  return jsxs(RxDPage, { onBack, home: true, headline: "Personal\n*Home* Screen", children: [
    jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
    jsxs("div", { style: { display: "flex", gap: 8, alignItems: "stretch" }, children: [
      jsx("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex" }, children: jsx(RxDCard, { label: "Personal", headline: headName, align: "left", pad: padC, ruleColor: RXD.spareBlue, accentColor: RXD.spareBlue, children: jsx(RxDGrid, { cols: 2, quiet: true, children: [tile({ id: "myfile", label: "Profile", Icon: BsPersonBoundingBoxOutline }), contractTile, ...pay].filter(Boolean) }) }) }),
      jsx("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex" }, children: jsx(RxDCard, { dark: true, label: "Personal", headline: "My *Credentials*", align: "right", pad: padC, children: jsx(RxDGrid, { onGreen: true, cols: 2, quiet: true, children: picks }) }) })
    ] }),
    jsx(RxDCard, { label: "Company", headline: "Workplace *Culture*", ruleColor: RXD.spareGreen, accentColor: RXD.spareGreen, children: jsx(RxDGrid, { cols: 4, quiet: true, children: culture }) })
    ] })
  ] });
}

Object.assign(RSV, { TenureFlip, deptAlerts, parseKey, fmtDayLong, XeroSheetScreen, TimesheetList, StaffDocFloat, noticeSim, noticesApi, leaveOfficeRequests, LEAVE_REQUEST_KINDS, LeaveScreen, LeaveRequest, EMPLOYMENT_BASIS, WagesScreen, HandbookScreen, openExternal, TeamContractsScreen, MyDocumentsScreen, ContractScreen, PROFILE_KEYS, UPPER_KEYS, profilePick, liveSeed, fileSeed, FileScreen, periodScroll, PeriodDetail, EntryEditor, requesterAlerts, vehicleDriverAlerts, timesheetsDue, requestsAttention, PROFILE_CHANGE_SECTIONS, MakeRequest, VehicleReport, previewReceipts, ReceiptsScreen, PersonalHome });
