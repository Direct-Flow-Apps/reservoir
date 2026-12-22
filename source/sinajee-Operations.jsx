// sinajee-Operations-2026.12.22-v1
// log sinajee-Operations-2026.12.22-v1: Vehicles tile in Operations (Operations v4)
// log sinajee-Operations-2026.12.20-v1: ISO date: one date function in the core, every other copy removed and pointed to it; Expenses: the date, migrate and weekly helpers moved back into the Finance code; Tasks: the Expense Transfer figure is now handed to the core by Finance
// log sinajee-Operations-2026.12.07-v3: Material Order PDF to Weir, vertical scroll lock
// log sinajee-Operations-2026.12.07-v2: Material Order tile on Operations home, Future Leave card
// Operations: Operations home, Fleet, PPE, incidents, tools editors, quick contacts
import { createPortal as rxCreatePortal } from "react-dom";
import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, Fragment } from "react";
import { Package as L_Package, ArrowUpDown as L_Sort, RefreshCw as L_Refresh, ShieldAlert as L_ShieldAlert, ShieldCheck as L_ShieldCheck, LockOpen as L_LockOpen, FolderPlus as L_FolderPlus, FolderOutput as L_FolderOut, CheckCheck as L_CheckCheck, MailX as L_MailX, Folder as L_Folder, FolderOpen as L_FolderOpen, HardDrive as L_HardDrive, File as L_File, Send as L_SendPlane, Reply as L_Reply, ReplyAll as L_ReplyAll, Forward as L_Forward, FolderInput as L_FolderInput, Archive as L_Archive, ArchiveRestore as L_ArchiveRestore, Settings as L_Cog, Flag as L_Flag, Tag as L_Tag, Contact as L_Contact, Camera as L_Camera, Download as L_Download, ChevronUp as L_ChevronUp, ChevronDown as L_ChevronDown, Check as L_Check, ChevronsUpDown as L_ChevronsUpDown, ChevronsDown as L_ChevronsDown, ChevronsLeft as L_ChevronsLeft, ChevronsRight as L_ChevronsRight, ChevronsUp as L_ChevronsUp, Search as L_Search, CloudUpload as L_CloudUpload, FolderCheck as L_FolderCheck, CalendarDays as L_CalendarDays, Clock as L_Clock, Zap as L_Zap, ExternalLink as L_ExternalLink, ReceiptText as L_ReceiptText, FileText as L_FileText, ListTodo as L_ListTodo, SquarePlus as L_SquarePlus, Share2 as L_Share2, Upload as L_Upload, Volume2 as L_Volume2, Pause as L_Pause, Square as L_Stop, Play as L_Play, ChevronLeft as L_ChevronLeft, ChevronRight as L_ChevronRight, BellOff as L_BellOff, StickyNote as L_StickyNote, FlagOff as L_FlagOff, Plus as L_Plus, Paperclip as L_Paperclip, Save as L_Save, Bold as L_Bold, Link2 as L_Link2, Pencil as L_Pencil, Trash2 as L_Trash2, LogOut as L_LogOut, Menu as L_Menu, Minus as L_Minus, X as L_X, Italic as L_Italic, Underline as L_Underline, Strikethrough as L_Strike, List as L_List, ListOrdered as L_ListOrdered, IndentIncrease as L_IndentIn, IndentDecrease as L_IndentOut, Palette as L_Palette, Highlighter as L_Highlighter, AlignLeft as L_AlignL, AlignCenter as L_AlignC, AlignRight as L_AlignR, RemoveFormatting as L_ClearFmt, Sparkles as L_Sparkles, Blocks as L_Blocks, Shovel as L_Shovel, FlaskConical as L_Flask, Box as L_Box } from "lucide-react";
import { ACCESS, ALLER_FONT, ActionRow, BUSINESS_ROW_TILES, BsCheck, BsEye, BsPencilSquare, BsPeopleFill, BsTelephone, BsTools, C, CARD_HEIGHTS, CARD_RADIUS, CARD_ROW_HEIGHT, CARD_SPACE, CARD_TEXT, COLLAPSE_MS, COL_12, COMPLETED_ROW_TILES, CULTURE_ROW_TILES, CalendarDays, ChevronsDown, ChevronsRight, Collapse, DANGER_RED, DEVELOPMENT_ROW_TILES, DIALOG, DIV, DRIVER_NONE, DROP_ROW, DialogFrame, DropMenu, EDGE, EditField, ExternalLink, FIRE_SAFETY_ROW_TILES, FLEET_API_URL, FLEET_GROUPS, FONT, Field, FileText, Fleet, HarrisLogo, HeaderButton, ICON, ICON_HIT, IconButton, InfoRow, LICENCE_ROW_TILES, LIFT_SHADOW, LineHeader, MENU_TILES, Machines, MenuTile, NOT_RECORDED, OVERLAY, PAGE_BODY, PREVIEW_BYPASS_AUTH, PREVIEW_TEAM_TOOLS, PREVIEW_TOOLS, PartnersIcon, PpeBagIcon, RADIUS, RXD, RXD_GAP, RXD_OPS_ACCENT, RXD_SHADOW, RxDAccentCtx, RxDCard, RxDCheck, RxDFField, RxDFRow, RxDFadeIn, RxDGrid, RxDHead, RxDLabel, RxDPage, RxDSecretRow, RxDSend, RxDTpNote, RxDTpTile, RxDTrash, RxDTsNote, SENIOR_ROW_TILES, SHADOW, SIGNED_IN_AS, SamiosLogo, Search, Section, SectionDivider, SelectInput, ServiceConfirm, ServiceDateBox, SplitRow, SquarePlus, SuppliersIcon, TOP_ROW_TILES, TYPE, TelecaLogo, TopBar, Upload, VbaLogo, ViewCard, WEIGHT, X, buildImagesPdf, byShown, cardStyle, contactSearch, docDelete, docOpen, docSendXero, docUpload, expiryTag, fleetLabel, fmtDMY, fmtPhone, fullDriverName, getApiToken, imagePages, joinedCard, jsx, jsxs, mapsHref, normName, parseISO, pickFile, ppeSim, preferredFull, profileApi, properCase, renameFile, repairAdd, repairsList, sortTeamTools, sortTools, staffTextRow, teamToolsList, todayISO } from "./sinajee-Core.jsx";
import { RSV } from "./sinajee-Core.jsx";




function RxDFActions({ list, headline }) {
  return jsx(RxDCard, { label: "Actions", headline, corner: jsx("div", { style: { display: "flex", gap: RXD_GAP, alignItems: "flex-start" }, children: list.map((b, i) => jsxs("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }, children: [
    jsx(RxDTpTile, { Icon: /^Cancel/.test(b.label) ? X : L_Check, bg: i === list.length - 1 ? RXD.orange : RXD.ink, onClick: b.onClick, disabled: b.disabled, aria: b.aria || b.label }),
    jsx("div", { style: { fontFamily: ALLER_FONT, fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase", color: RXD.grey, whiteSpace: "nowrap" }, children: b.label })
  ] }, b.label)) }) });
}

// Fleet search: every recorded field on a vehicle (rego, VIN, engine number, driver, finance, service details and so on), lower case, with dates also written as DD.MM.YYYY so either form matches.
function fleetHay(f) {
  const out = [];
  Object.keys(f).forEach((k) => {
    const v = f[k];
    if (typeof v === "string" || typeof v === "number") {
      const t = String(v);
      out.push(t);
      const m = t.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (m) out.push(`${m[3]}.${m[2]}.${m[1]}`);
    }
  });
  (f.serviceHistory || []).forEach((e) => {
    out.push(String(e.notes || ""));
    if (e.date) out.push(String(e.date), String(e.date).split("-").reverse().join("."));
  });
  return out.join(" ").toLowerCase();
}

function sameDriver(driver, me, staff) {
  const clean = (x) => String(x || "").replace(/\s+[-\u2013]\s+DFP$/i, "").trim().toLowerCase();
  const d = clean(fullDriverName(driver, staff)), m = clean(me);
  if (!d || !m) return false;
  if (d === m || normName(preferredFull(d)) === normName(preferredFull(m))) return true;
  const dp = d.split(/\s+/), mp = m.split(/\s+/);
  return (dp.length === 1 || mp.length === 1) && normName(preferredFull(dp[0])) === normName(preferredFull(mp[0]));
}

function FleetList({ fleet, onPick, onBack, title = "Fleet", groups = FLEET_GROUPS, heading, assignedMode, staff = [] }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const match = (f) => !q || fleetHay(f).includes(q);
  const anyShown = groups.some((g) => fleet.some((f) => f.group === g && match(f)));
  const noun = groups.length === 1 && groups[0] === "Machinery" ? "Machinery" : "Vehicles";
  const card = (f) => jsxs(
          "button",
          {
            "aria-label": `Open ${fleetLabel(f)}`,
            onClick: () => onPick(f.id),
            style: {
              ...cardStyle,
              border: 0,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              height: CARD_HEIGHTS.single,
              boxSizing: "border-box",
              padding: "0 16px",
              width: "100%",
              textAlign: "left",
              fontFamily: FONT,
              color: C.text,
              cursor: "pointer"
            },
            children: [
              jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 0, flexGrow: 1, minWidth: 0 }, children: [
                jsx("span", { style: { fontSize: TYPE.body, fontWeight: WEIGHT.bold, lineHeight: 1.2 }, children: f.rego || NOT_RECORDED }),
                jsx(
                  "span",
                  {
                    style: {
                      fontSize: TYPE.small,
                      color: C.text,
                      lineHeight: 1.2,
                      minHeight: 16,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis"
                    },
                    children: [f.make, f.model].filter(Boolean).join(" ")
                  }
                )
              ] }),
              jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }, children: [
                jsx("span", { style: { fontSize: TYPE.body, fontWeight: CARD_TEXT.weight, whiteSpace: "nowrap" }, children: preferredFull(fullDriverName(f.driver, staff)) || (f.group === "Vehicles" ? "Unassigned" : "") }),
                jsx(ChevronsRight, { strokeWidth: ICON.stroke, size: ICON.size, style: { flexShrink: 0 } })
              ] })
            ]
          },
          f.id
        );
  const mineFirst = !!assignedMode;
  const byRego = (a, b) => String(a.rego || "").localeCompare(String(b.rego || ""));
  const vehicles = fleet.filter((f) => groups.includes(f.group)).sort(byRego);
  const mine = mineFirst ? vehicles.filter((f) => sameDriver(f.driver, assignedMode, staff)) : [];
  const rest = mineFirst ? vehicles.filter((f) => !mine.includes(f)) : [];
  if (mineFirst) {
    const list = (arr, label, headline, dark) => jsx(RxDCard, { label, headline, dark, strip: dark ? RXD.orange : void 0, children: jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP }, children: arr.map((f, i) => jsx(RxDVehRow, { f, first: i === 0, staff, onPick, dark }, f.id)) }) }, headline);
    const open = rest.filter((f) => !fullDriverName(f.driver, staff));
    const taken = rest.filter((f) => !open.includes(f));
    return jsxs(RxDPage, { onBack, headline: "DFP\n*Vehicles*", children: [
      !groups.some((g) => fleet.some((f) => f.group === g)) && jsx(RxDTpNote, { children: "Nothing to show yet. If this keeps happening, close the app and sign in again." }),
      mine.length > 0 && list(mine, "Assigned", "Your *Vehicle*", true),
      taken.length > 0 && list(taken, "Fleet", "DFP *Vehicles*"),
      open.length > 0 && list(open, "Fleet", "Unassigned *Vehicles*")
    ] });
  }
  return jsxs("div", { children: [
    jsx(TopBar, { title, onBack }),
    !groups.some((g) => fleet.some((f) => f.group === g)) && jsx("div", { style: { padding: "24px 16px", fontFamily: FONT, fontSize: TYPE.body, color: C.text }, children: "Nothing to show yet. If this keeps happening, close the app and sign in again." }),
    mineFirst ? jsxs("div", { style: PAGE_BODY, children: [
      mine.length > 0 && jsxs("div", { style: COL_12, children: [jsx(LineHeader, { label: "Assigned Vehicle" }), jsx("div", { style: { display: "flex", flexDirection: "column", gap: CARD_SPACE.gap }, children: mine.map(card) })] }, "mine"),
      rest.length > 0 && jsxs("div", { style: COL_12, children: [jsx(LineHeader, { label: "DFP Vehicles" }), jsx("div", { style: { display: "flex", flexDirection: "column", gap: CARD_SPACE.gap }, children: rest.map(card) })] }, "rest")
    ] }) : jsxs("div", { style: PAGE_BODY, children: [
    jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, height: 48, border: `1px solid ${C.field}`, backgroundColor: C.white, padding: "0 15px", boxSizing: "border-box", borderRadius: CARD_RADIUS }, children: [
      jsx(Search, { strokeWidth: ICON.stroke, size: ICON.size, color: ICON.accent }),
      jsx("input", { value: query, onChange: (e) => setQuery(e.target.value), placeholder: `Search ${noun}`, "aria-label": `Search ${noun}`, style: { flexGrow: 1, border: 0, outline: "none", backgroundColor: "transparent", fontFamily: FONT, fontSize: TYPE.input, color: C.text } })
    ] }),
    q && !anyShown && jsx("div", { style: { fontFamily: FONT, fontSize: TYPE.body, color: C.text }, children: "No Matches" }),
    ...groups.map((g) => {
      const items = fleet.filter((f) => f.group === g && match(f)).sort((a, b) => g === "Vehicles" ? String(a.rego || "").localeCompare(String(b.rego || ""), "en", { numeric: true }) : 0);
      if (!items.length) return null;
      return jsxs("div", { style: COL_12, children: [
        groups.length > 1 && jsx(LineHeader, { label: heading || g }),
        jsx("div", { style: { display: "flex", flexDirection: "column", gap: CARD_SPACE.gap }, children:         items.map(card) })
      ] }, g);
    }),
    ] })
  ] });
}

var VICROADS_REGO_CHECK = "https://www.vicroads.vic.gov.au/registration/buy-sell-or-transfer-a-vehicle/check-vehicle-registration/vehicle-registration-enquiry";

function serviceEntries(f) {
  const list = (f.serviceHistory || []).slice();
  if (f.lastService && !list.some((e) => e.date === f.lastService)) list.push({ id: "legacy", date: f.lastService, url: "" });
  return list.sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0);
}

function entryDocs(e) {
  const docs = (e.docs || []).slice();
  if (e.url && !docs.some((d) => d.url === e.url)) docs.unshift({ id: `${e.id}-link`, name: "Service Document", url: e.url });
  return docs;
}

function isServiceDoc(d) {
  return d.kind === "service" || !d.kind && (/^\d{8} Service /.test(d.name || "") || d.name === "Service Document");
}

function serviceFileName(date, f, file) {
  const ext = (file.name.match(/\.[A-Za-z0-9]+$/) || [""])[0].toLowerCase();
  const label = fleetLabel(f).replace(/[\\/:*?"<>|]/g, "").trim();
  return `${String(date || "").replace(/-/g, "")} Service ${label}${ext}`;
}

function extraFileName(date, file, taken) {
  const base = /^\d{8} /.test(file.name) ? file.name : `${String(date || "").replace(/-/g, "")} ${file.name}`;
  if (!taken.includes(base)) return base;
  const m = base.match(/^(.*?)(\.[A-Za-z0-9]+)?$/);
  let n = 2;
  while (taken.includes(`${m[1]} ${n}${m[2] || ""}`)) n++;
  return `${m[1]} ${n}${m[2] || ""}`;
}

function asPdfName(name) {
  return String(name || "document").replace(/\.[A-Za-z0-9]+$/, "") + ".pdf";
}

// Several photos become one PDF, a page or more for each photo in the order they were added.
async function imagesToPdf(files) {
  const pages = [];
  for (const f of files) pages.push(...await imagePages(f));
  return new File(buildImagesPdf(pages), asPdfName(files[0].name), { type: "application/pdf" });
}

async function imageToPdf(file) {
  return imagesToPdf([file]);
}

async function toPdf(file) {
  if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) return file;
  if ((file.type || "").startsWith("image/")) {
    try {
      return await imageToPdf(file);
    } catch (e) {
      throw new Error(`${file.name} could not be converted to a PDF.`);
    }
  }
  throw new Error(`${file.name} is not a PDF or a photo, so it could not be saved.`);
}

var NO_INFO = NOT_RECORDED;

var SVC_DOC_LABEL = "Service Document - Tax Invoice";

function FadeAway({ show, children }) {
  const ref = useRef(null);
  const first = useRef(true);
  const [h, setH] = useState(show ? "auto" : 0);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = ref.current;
    if (!el) return;
    if (show) {
      setH(el.scrollHeight);
      const t = setTimeout(() => setH("auto"), COLLAPSE_MS + 30);
      return () => clearTimeout(t);
    }
    setH(el.scrollHeight);
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setH(0)));
    return () => cancelAnimationFrame(r);
  }, [show]);
  return jsx("div", { ref, "aria-hidden": !show, style: { height: h, overflow: "hidden", margin: "-4px -12px 0", opacity: show ? 1 : 0, pointerEvents: show ? "auto" : "none", visibility: show ? "visible" : "hidden", transition: `height ${COLLAPSE_MS}ms ease, opacity ${COLLAPSE_MS}ms ease, visibility 0s linear ${show ? 0 : COLLAPSE_MS}ms` }, children: jsx("div", { style: { padding: "4px 12px 12px" }, children }) });
}

function ServiceHistory({ item, canEdit, onChange, onBack }) {
  const [screen, setScreen] = useState(null);
  const [openId, setOpenId] = useState(null);
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [nextDate, setNextDate] = useState("");
  const [nextKm, setNextKm] = useState("");
  const [svcKm, setSvcKm] = useState("");
  const [sendXeroOn, setSendXeroOn] = useState(true);
  const [done, setDone] = useState("");
  const [tried, setTried] = useState(false);
  const [svcFile, setSvcFile] = useState(null);
  const [extras, setExtras] = useState([]);
  const [ask, setAsk] = useState(null);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState("");
  const [msg, setMsg] = useState("");
  const entries = serviceEntries(item);
  const editing = screen && screen.id ? entries.find((e) => e.id === screen.id) : null;
  const existingDocs = editing ? entryDocs(editing) : [];
  const existingService = existingDocs.find(isServiceDoc);
  const existingExtras = existingDocs.filter((d) => !isServiceDoc(d));
  const canDelete = !!ACCESS.business;
  const ready = !!date && Number(svcKm) > 0 && !!nextDate && Number(nextKm) > 0 && !!(svcFile || existingService);
  const clear = () => {
    setDate("");
    setNotes("");
    setNextDate("");
    setNextKm("");
    setSvcKm("");
    setSendXeroOn(true);
    setTried(false);
    setSvcFile(null);
    setExtras([]);
    setAsk(null);
    setOver("");
  };
  const back = () => {
    setScreen(null);
    clear();
  };
  const openNew = () => {
    setMsg("");
    clear();
    setScreen({ id: null, mode: "edit" });
  };
  const openEdit = (e) => {
    setMsg("");
    clear();
    setDate(e.date);
    setNotes(e.notes || "");
    setNextDate(e.nextDate || "");
    setNextKm(e.nextKm ? String(e.nextKm) : "");
    setSvcKm(e.svcKm ? String(e.svcKm) : "");
    setScreen({ id: e.id, mode: "edit" });
  };
  const shownName = (file, kind) => {
    const pdfLike = { name: asPdfName(file.name) };
    return !date ? pdfLike.name : kind === "service" ? serviceFileName(date, item, pdfLike) : extraFileName(date, pdfLike, []);
  };
  const save = async (sendXero) => {
    setAsk(null);
    setMsg("");
    const id = editing && editing.id !== "legacy" ? editing.id : `s${Date.now()}`;
    let docs = ((editing && editing.docs) || []).slice();
    let url = editing && editing.url || "";
    const stage = [];
    setBusy(true);
    try {
      if (svcFile) {
        const pdf = await toPdf(svcFile);
        stage.push({ kind: "service", file: renameFile(pdf, serviceFileName(date, item, pdf)) });
      }
      for (const f of extras) {
        const pdf = await toPdf(f);
        stage.push({ kind: "extra", file: renameFile(pdf, extraFileName(date, pdf, docs.map((d) => d.name).concat(stage.map((x) => x.file.name)))) });
      }
    } catch (e) {
      setBusy(false);
      setMsg(e.message || "That file could not be converted to a PDF.");
      return;
    }
    const added = [];
    let failed = "";
    let xeroFailed = false;
    let xeroWhy = "";
    let sentToXero = false;
    const hadService = stage.some((x) => x.kind === "service");
    setBusy(true);
    for (const s of stage) {
      if (s.file.size > 25 * 1024 * 1024) {
        failed = `${s.file.name} is too large. The limit is 25 MB.`;
        continue;
      }
      try {
        let rec;
        if (PREVIEW_BYPASS_AUTH) {
          rec = { id: `d${Date.now()}${added.length}`, name: s.file.name, url: "", kind: s.kind };
        } else {
          const up = await docUpload(item.id, s.file, s.kind === "service");
          rec = { id: `d${Date.now()}${added.length}`, name: up.name, url: "", itemId: up.id, kind: s.kind };
        }
        if (s.kind === "service") {
          if (PREVIEW_BYPASS_AUTH && sendXero !== false) sentToXero = true;
          if (existingService) {
            if (existingService.id.endsWith("-link")) url = "";
            else if (existingService.itemId && existingService.itemId !== rec.itemId) docDelete(existingService.itemId).catch(() => {});
            docs = docs.filter((d) => d.id !== existingService.id);
          }
          if (!PREVIEW_BYPASS_AUTH && sendXero !== false) {
            try {
              await docSendXero(rec.itemId);
              sentToXero = true;
            } catch (e) {
              xeroFailed = true;
              xeroWhy = e.message || "";
            }
          }
        }
        added.push(rec);
      } catch (e) {
        failed = e.message || "The upload did not go through. Try again.";
      }
    }
    setBusy(false);
    const entry = { id, date, url, notes: notes.trim(), nextDate, nextKm: nextKm ? Number(nextKm) : 0, svcKm: svcKm ? Number(svcKm) : 0, docs: [...added, ...docs] };
    const base = item.serviceHistory || [];
    const history = base.some((x) => x.id === id) ? base.map((x) => x.id === id ? { ...x, ...entry } : x) : [entry, ...base];
    const latest = history.map((x) => x.date).sort().pop();
    onChange({ ...item, serviceHistory: history, lastService: latest });
    back();
    if (failed || xeroFailed) setMsg(failed || `Saved, but it could not be sent to Xero${xeroWhy ? ` (${xeroWhy})` : ""}.`);
    else if (hadService) setDone(sentToXero ? "Document uploaded, tax invoice sent to Xero." : "Document uploaded, tax invoice not sent to Xero.");
  };
  const askSave = () => {
    if (busy) return;
    if (!ready) {
      setTried(true);
      return;
    }
    save(sendXeroOn);
  };
  const askDelete = (d) => setAsk({ lines: [`You are about to delete ${d.name}.`, { text: "This cannot be undone.", warn: true }], onConfirm: async () => {
    setAsk(null);
    setMsg("");
    try {
      if (!PREVIEW_BYPASS_AUTH && d.itemId) await docDelete(d.itemId);
      const base = item.serviceHistory || [];
      const history = base.map((x) => x.id === editing.id ? { ...x, docs: (x.docs || []).filter((y) => y.id !== d.id), url: d.id.endsWith("-link") ? "" : x.url } : x);
      onChange({ ...item, serviceHistory: history });
    } catch (e) {
      setMsg(e.message || "Could not delete that document. Try again.");
    }
  } });
  const openDoc = (d, download) => {
    setMsg("");
    docOpen(d, download).catch((e) => setMsg(e.message));
  };
  const dropProps = (key, onFiles) => ({
    onDragOver: (ev) => {
      ev.preventDefault();
      if (over !== key) setOver(key);
    },
    onDragLeave: () => setOver(""),
    onDrop: (ev) => {
      ev.preventDefault();
      setOver("");
      const fl = Array.from(ev.dataTransfer.files || []);
      if (fl.length) onFiles(fl);
    }
  });
  const FORM_ROW_X = 33;
  const lineRow = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: `0 ${EDGE}px`, minHeight: CARD_ROW_HEIGHT, boxSizing: "border-box" };
  const fileRow = (key, name, right, onName, inForm) => jsxs("div", { style: { ...lineRow, ...(inForm ? { padding: `0 ${FORM_ROW_X}px` } : {}), ...DIV(inForm ? 18 : EDGE), minHeight: CARD_ROW_HEIGHT + 1 }, children: [
    jsx("button", { onClick: onName, disabled: !onName, style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0, border: 0, backgroundColor: "transparent", padding: 0, fontFamily: FONT, color: C.text, cursor: onName ? "pointer" : "default", textAlign: "left" }, children: [
      jsx(FileText, { size: ICON.size, strokeWidth: ICON.stroke, color: ICON.accent, style: { flexShrink: 0, marginLeft: -2 } }, "i"),
      jsx("span", { style: { fontSize: TYPE.small, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: name }, "n")
    ] }),
    right
  ] }, key);
  const removeBtn = (label, onClick, red) => jsx(IconButton, { Icon: X, onClick, aria: label, tone: red ? "danger" : void 0 });
  const viewBtn = (d) => d.itemId ? jsx(IconButton, { Icon: BsEye, onClick: () => openDoc(d, false), aria: `View ${d.name}` }) : d.url ? jsx("a", { href: d.url, target: "_blank", rel: "noreferrer", "aria-label": `View ${d.name}`, style: { width: ICON_HIT, height: ICON_HIT, display: "flex", alignItems: "center", justifyContent: "flex-end", textDecoration: "none" }, children: jsx(BsEye, { strokeWidth: ICON.stroke, size: ICON.size, color: ICON.accent }) }) : null;
  const dropBox = (label, hint, active, error, controls) => jsx("div", { style: { padding: "12px 16px" }, children: jsxs("div", { style: { height: 48, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "0 14px", border: `1px dashed ${active ? C.orange : error ? DANGER_RED : C.field}`, borderRadius: CARD_RADIUS, background: active ? C.tint : C.white, fontFamily: FONT }, children: [
    jsxs("div", { style: { display: "flex", flexDirection: "column", minWidth: 0 }, children: [
      jsx("span", { style: { fontSize: TYPE.body, fontWeight: WEIGHT.bold, lineHeight: 1.2, color: error ? DANGER_RED : C.text }, children: label }),
      jsx("span", { style: { fontSize: TYPE.small, lineHeight: 1.2, color: C.mid }, children: hint })
    ] }),
    controls
  ] }) });
  if (screen) {
    return jsxs("div", { children: [
      jsx(TopBar, { title: screen.id ? "Edit Service" : "Add Service", onBack: back }),
      jsxs("div", { style: PAGE_BODY, children: [
        jsx("div", { style: joinedCard, children: jsxs("div", { style: { padding: "16px 16px", display: "flex", flexDirection: "column", gap: 14 }, children: [
          jsx(ServiceDateBox, { label: "Service Date", value: date, onChange: setDate, error: tried && !date }),
          jsx(EditField, { label: "Service Odometer Reading (km)", aria: "Service odometer reading in kilometres", type: "number", value: svcKm, onChange: (v) => setSvcKm(v.replace(/\D/g, "")), bold: true, error: tried && !(Number(svcKm) > 0) }),
          jsx(EditField, { label: "Notes", value: notes, onChange: setNotes, multiline: true, bold: true }),
          jsx(ServiceDateBox, { label: "Next Service Due", value: nextDate, onChange: setNextDate, error: tried && !nextDate }),
          jsx(EditField, { label: "Next Service Odometer (km)", aria: "Next service odometer in kilometres", type: "number", value: nextKm, onChange: (v) => setNextKm(v.replace(/\D/g, "")), bold: true, error: tried && !(Number(nextKm) > 0) })
        ] }) }),
        jsxs("div", { ...dropProps("svc", (fl) => setSvcFile(fl[0])), style: joinedCard, children: [
          dropBox(SVC_DOC_LABEL, "Drag and drop a file here", over === "svc", tried && !(svcFile || existingService), jsxs("div", { style: { display: "flex", flexShrink: 0 }, children: [
            existingService && viewBtn(existingService),
            existingService && canDelete && existingService.itemId && removeBtn(`Delete ${existingService.name}`, () => askDelete(existingService), true),
            jsx(IconButton, { Icon: Upload, onClick: () => pickFile(setSvcFile), aria: "Upload service document" })
          ] })),
          svcFile && fileRow("new-svc", shownName(svcFile, "service"), removeBtn("Remove selected service document", () => setSvcFile(null)), void 0, true),
          svcFile && jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: CARD_ROW_HEIGHT + 1, padding: `0 ${FORM_ROW_X}px`, boxSizing: "border-box", ...DIV(18) }, children: [
            jsx("span", { style: { fontSize: TYPE.body, fontWeight: WEIGHT.bold, color: C.text, lineHeight: 1.3, textWrap: "balance" }, children: "Send to Xero" }),
            jsx("button", { role: "switch", "aria-checked": sendXeroOn, "aria-label": "Send to Xero", onClick: () => setSendXeroOn((v) => !v), style: { position: "relative", flexShrink: 0, alignSelf: "center", width: 40, height: 22, border: 0, padding: 0, borderRadius: 11, cursor: "pointer", backgroundColor: sendXeroOn ? C.orange : C.field, transition: "background-color 160ms ease" }, children: jsx("span", { style: { position: "absolute", top: 2, left: sendXeroOn ? 20 : 2, width: 18, height: 18, borderRadius: 9, backgroundColor: C.white, boxShadow: "0 1px 2px rgba(0,0,0,0.3)", transition: "left 160ms ease" } }) })
          ] }, "xero")
        ] }),
        jsxs("div", { ...dropProps("extra", (fl) => setExtras((l) => [...l, ...fl])), style: joinedCard, children: [
          dropBox("Additional Documents", "Drag and drop files here", over === "extra", false, jsx(IconButton, { Icon: Upload, onClick: () => pickFile((f) => setExtras((l) => [...l, f])), aria: "Upload additional documents" })),
          existingExtras.map((d) => fileRow(d.id, d.name, jsxs("div", { style: { display: "flex", flexShrink: 0 }, children: [viewBtn(d), canDelete && d.itemId ? removeBtn(`Delete ${d.name}`, () => askDelete(d), true) : null] }), void 0, true)),
          extras.map((f, i) => fileRow(`new-${i}`, shownName(f, "extra"), removeBtn(`Remove ${f.name}`, () => setExtras((l) => l.filter((_, j) => j !== i))), void 0, true))
        ] }),
        msg && jsx("span", { role: "alert", style: { fontSize: TYPE.small, color: C.orange, lineHeight: 1.4 }, children: msg }),
        jsx(ActionRow, { buttons: [
          { label: "Cancel", onClick: back, disabled: busy, style: { borderRadius: RADIUS.card, boxShadow: LIFT_SHADOW } },
          { label: busy ? "Saving" : "Save", onClick: askSave, disabled: busy, style: { borderRadius: RADIUS.card, boxShadow: LIFT_SHADOW } }
        ] })
      ] }),
      ask && jsx(ServiceConfirm, { lines: ask.lines, onConfirm: ask.onConfirm, confirmLabel: ask.confirmLabel, alt: ask.alt, onCancel: () => setAsk(null) })
    ] });
  }
  return jsxs("div", { children: [
    done && jsx(DialogFrame, { buttons: [{ label: "Got it", onClick: () => setDone("") }], children: jsx("span", { style: DIALOG.text, children: done }) }),
    jsx(TopBar, { title: fleetLabel(item), onBack }),
    jsxs("div", { style: PAGE_BODY, children: [
      jsx(SectionDivider, { label: "Service History", action: canEdit ? jsx(HeaderButton, { Icon: SquarePlus, onClick: openNew, aria: "Add service" }) : null }),
      msg && jsx("span", { role: "alert", style: { fontSize: TYPE.small, color: C.orange, lineHeight: 1.4 }, children: msg }),
      entries.length ? jsx("div", { children: entries.map((e) => {
        const docs = entryDocs(e);
        const dl = fmtDMY(parseISO(e.date));
        const open = openId === e.id;
        const svc = docs.find(isServiceDoc);
        const others = docs.filter((d) => !isServiceDoc(d));
        const line = { ...DIV(), minHeight: CARD_ROW_HEIGHT + 1 };
        const lineOf = (first) => first ? { minHeight: CARD_ROW_HEIGHT } : line;
        const textRow = (label, value, first) => jsx(InfoRow, { label, value, first, compact: true });
        const groupCard = (children) => jsx("div", { style: joinedCard, children });
        return jsx(FadeAway, { show: !openId || openId === e.id, children: jsxs("div", { children: [
          groupCard([jsxs("div", { key: "hd", style: { display: "flex", alignItems: "center", minHeight: CARD_ROW_HEIGHT }, children: [
            jsx("button", { onClick: () => setOpenId(open ? null : e.id), "aria-expanded": open, "aria-label": `${open ? "Collapse" : "Expand"} service ${dl}`, style: { flex: 1, minWidth: 0, height: CARD_ROW_HEIGHT, border: 0, background: "transparent", cursor: "pointer", fontFamily: FONT, fontSize: TYPE.body, fontWeight: WEIGHT.bold, color: C.text, textAlign: "left", padding: `0 ${EDGE}px` }, children: dl }),
            canEdit && jsx(HeaderButton, { Icon: BsPencilSquare, onClick: () => openEdit(e), aria: `Edit service ${dl}`, color: ICON.accent }),
            jsx(HeaderButton, { Icon: ChevronsDown, iconStyle: { transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: `transform ${COLLAPSE_MS}ms ease` }, onClick: () => setOpenId(open ? null : e.id), aria: `${open ? "Collapse" : "Expand"} service ${dl}`, color: ICON.accent })
          ] }), jsx(Collapse, { open, children: jsxs(Fragment, { children: [textRow("Service Odometer Reading", e.svcKm > 0 ? `${Number(e.svcKm).toLocaleString("en-AU")} km` : NO_INFO, false), textRow("Notes", e.notes || NO_INFO, false)] }) })]),
          jsx(Collapse, { open, children: jsxs("div", { style: { display: "flex", flexDirection: "column", gap: CARD_SPACE.gap, paddingTop: CARD_SPACE.gap }, children: [
            groupCard([
              svc ? jsxs("div", { style: { ...lineOf(true), ...lineRow }, children: [
                jsx("span", { style: { fontSize: TYPE.body, fontWeight: WEIGHT.bold }, children: SVC_DOC_LABEL }),
                viewBtn(svc)
              ] }, "svc") : jsx(Fragment, { children: textRow(SVC_DOC_LABEL, NOT_RECORDED, true) }, "svc"),
              others.length > 0 ? jsxs(Fragment, { children: [
                jsx("div", { style: { ...lineRow, ...line }, children: jsx("span", { style: { fontSize: TYPE.body, fontWeight: WEIGHT.bold }, children: "Additional Documents" }) }),
                others.map((d) => fileRow(d.id, d.name, viewBtn(d), d.itemId ? () => openDoc(d, false) : void 0))
              ] }, "oth") : null
            ]),
            groupCard(textRow("Next Service Due", [e.nextDate ? fmtDMY(parseISO(e.nextDate)) : "", e.nextKm > 0 ? `${Number(e.nextKm).toLocaleString("en-AU")} km` : ""].filter(Boolean).join(" or ") || NO_INFO, true))
          ] }) })
        ] }) }, e.id);
      }) }) : jsx("div", { style: { ...cardStyle, padding: "0 16px", minHeight: CARD_HEIGHTS.single, justifyContent: "center", boxSizing: "border-box", fontFamily: FONT, fontSize: TYPE.body, color: C.text }, children: "No Services Yet" })
    ] })
  ] });
}

function financeDocList(f) {
  try {
    const l = JSON.parse(f.financeDocs || "[]");
    return Array.isArray(l) ? l : [];
  } catch (e) {
    return [];
  }
}

function financeIsEmpty(f) {
  return !f.finance && !f.contract && !f.financeExpiry && !financeDocList(f).length;
}

function FleetFinanceCard({ f, open, onToggle, canEdit, onChange }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(null);
  const [newContract, setNewContract] = useState(null);
  const [extras, setExtras] = useState([]);
  const [removed, setRemoved] = useState([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [ask, setAsk] = useState(null);
  const docs = financeDocList(f);
  const contract = docs.find((d) => d.kind === "contract");
  const extraDocs = docs.filter((d) => d.kind !== "contract");
  const canDelete = !!ACCESS.business;
  const empty = financeIsEmpty(f);
  const label = fleetLabel(f).replace(/[\\/:*?"<>|]/g, "").trim();
  const today = () => todayISO();
  const begin = () => {
    setMsg("");
    setDraft({ finance: f.finance || "", contract: f.contract || "", financeExpiry: f.financeExpiry || "" });
    setNewContract(null);
    setExtras([]);
    setRemoved([]);
    setEditing(true);
  };
  const stop = () => {
    setEditing(false);
    setDraft(null);
    setNewContract(null);
    setExtras([]);
    setRemoved([]);
    setAsk(null);
  };
  const shown = (file, kind) => {
    const pdfName = asPdfName(file.name);
    if (kind === "contract") return `Finance Contract ${label}${(pdfName.match(/\.[A-Za-z0-9]+$/) || [""])[0].toLowerCase()}`;
    return extraFileName(today(), { name: pdfName }, []);
  };
  const save = async () => {
    if (busy) return;
    setMsg("");
    setBusy(true);
    let list = docs.filter((d) => !removed.includes(d.id));
    let failed = "";
    try {
      for (const id of removed) {
        const d = docs.find((x) => x.id === id);
        if (d && d.itemId && !PREVIEW_BYPASS_AUTH) await docDelete(d.itemId);
      }
    } catch (e) {
      failed = e.message || "Could not delete a document.";
    }
    const queue = [];
    if (newContract) queue.push({ kind: "contract", raw: newContract });
    extras.forEach((raw) => queue.push({ kind: "extra", raw }));
    for (const q of queue) {
      try {
        const pdf = await toPdf(q.raw);
        const ext = (pdf.name.match(/\.[A-Za-z0-9]+$/) || [""])[0].toLowerCase();
        const file = q.kind === "contract" ? renameFile(pdf, `Finance Contract ${label}${ext}`) : renameFile(pdf, extraFileName(today(), pdf, list.map((d) => d.name)));
        if (file.size > 25 * 1024 * 1024) {
          failed = `${file.name} is too large. The limit is 25 MB.`;
          continue;
        }
        let rec;
        if (PREVIEW_BYPASS_AUTH) rec = { id: `f${Date.now()}${list.length}`, name: file.name, itemId: "", kind: q.kind };
        else {
          const up = await docUpload(f.id, file, q.kind === "contract", "Finance");
          rec = { id: `f${Date.now()}${list.length}`, name: up.name, itemId: up.id, kind: q.kind };
        }
        if (q.kind === "contract") list = list.filter((d) => d.kind !== "contract");
        list = [rec, ...list];
      } catch (e) {
        failed = e.message || "The upload did not go through. Try again.";
      }
    }
    setBusy(false);
    onChange({ ...f, finance: draft.finance.trim(), contract: draft.contract.trim(), financeExpiry: draft.financeExpiry, financeDocs: list.length ? JSON.stringify(list) : "" });
    stop();
    if (failed) setMsg(failed);
  };
  const askRemove = (d) => setAsk({ lines: [`Remove ${d.name} when you save?`, { text: "It is deleted from SharePoint and cannot be undone.", warn: true }], onConfirm: () => {
    setAsk(null);
    setRemoved((r) => [...r, d.id]);
  } });
  const lineRow = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: `0 ${EDGE}px`, minHeight: CARD_ROW_HEIGHT + 1, boxSizing: "border-box", ...DIV(EDGE) };
  const fileRow = (key, name, right, onName) => jsxs("div", { style: lineRow, children: [
    jsxs("button", { onClick: onName, disabled: !onName, style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0, border: 0, backgroundColor: "transparent", padding: 0, fontFamily: FONT, color: C.text, cursor: onName ? "pointer" : "default", textAlign: "left" }, children: [
      jsx(FileText, { size: ICON.size, strokeWidth: ICON.stroke, color: ICON.accent, style: { flexShrink: 0 } }),
      jsx("span", { style: { fontSize: TYPE.small, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: name })
    ] }),
    right
  ] }, key);
  const openDoc = (d) => {
    setMsg("");
    docOpen(d, false).catch((e) => setMsg(e.message));
  };
  const viewBtn = (d) => d.itemId ? jsx(IconButton, { Icon: BsEye, onClick: () => openDoc(d), aria: `View ${d.name}` }) : null;
  const uploadRow = (title, hint, onPick) => jsxs("div", { style: { ...lineRow, minHeight: CARD_ROW_HEIGHT + 8 }, children: [
    jsxs("div", { style: { display: "flex", flexDirection: "column", minWidth: 0 }, children: [
      jsx("span", { style: { fontSize: TYPE.body, fontWeight: WEIGHT.bold, lineHeight: 1.2, color: C.text }, children: title }),
      jsx("span", { style: { fontSize: TYPE.small, lineHeight: 1.2, color: C.mid }, children: hint })
    ] }),
    jsx(IconButton, { Icon: Upload, onClick: onPick, aria: title })
  ] });
  const viewBody = jsxs("div", { children: [
    staffTextRow("Finance Company", f.finance, true, false),
    jsx(SplitRow, { cols: "minmax(0, 1.25fr) minmax(0, 1fr)", cells: [
      { label: "Contract Number", value: f.contract, copy: true },
      { label: "Finance Expiry", value: f.financeExpiry ? fmtDMY(parseISO(f.financeExpiry)) : "", tag: f.financeExpiry ? parseISO(f.financeExpiry) < new Date() ? "This date has passed" : expiryTag(f.financeExpiry) : null }
    ] }),
    contract && fileRow(contract.id, contract.name, viewBtn(contract), contract.itemId ? () => openDoc(contract) : void 0),
    extraDocs.map((d) => fileRow(d.id, d.name, viewBtn(d), d.itemId ? () => openDoc(d) : void 0)),
    canEdit && jsx("div", { style: { padding: "12px 16px" }, children: jsx(ActionRow, { buttons: [{ label: empty ? "Add Finance Details" : "Edit Finance Details", onClick: begin }] }) })
  ] });
  const editBody = draft && jsxs("div", { children: [
    jsxs("div", { style: { padding: "16px 16px", display: "flex", flexDirection: "column", gap: 14 }, children: [
      jsx(EditField, { label: "Finance Company", value: draft.finance, bold: true, onChange: (v) => setDraft((d) => ({ ...d, finance: v })) }),
      jsx(EditField, { label: "Contract Number", value: draft.contract, bold: true, onChange: (v) => setDraft((d) => ({ ...d, contract: v })) }),
      jsx(EditField, { label: "Finance Expiry", type: "date", value: draft.financeExpiry, bold: true, onChange: (v) => setDraft((d) => ({ ...d, financeExpiry: v })) })
    ] }),
    uploadRow("Finance Contract", newContract || (contract && !removed.includes(contract.id)) ? "Tap to replace" : "Tap to upload", () => pickFile(setNewContract)),
    contract && !removed.includes(contract.id) && !newContract && fileRow(contract.id, contract.name, jsxs("div", { style: { display: "flex" }, children: [viewBtn(contract), canDelete && contract.itemId && jsx(IconButton, { Icon: X, onClick: () => askRemove(contract), aria: `Remove ${contract.name}`, tone: "danger" })] })),
    newContract && fileRow("new-contract", shown(newContract, "contract"), jsx(IconButton, { Icon: X, onClick: () => setNewContract(null), aria: "Remove selected contract" })),
    uploadRow("Additional Documents", "Roadworthy, repairs or anything related", () => pickFile((fl) => setExtras((l) => [...l, fl]))),
    extraDocs.filter((d) => !removed.includes(d.id)).map((d) => fileRow(d.id, d.name, jsxs("div", { style: { display: "flex" }, children: [viewBtn(d), canDelete && d.itemId && jsx(IconButton, { Icon: X, onClick: () => askRemove(d), aria: `Remove ${d.name}`, tone: "danger" })] }))),
    extras.map((fl, i) => fileRow(`new-${i}`, shown(fl, "extra"), jsx(IconButton, { Icon: X, onClick: () => setExtras((l) => l.filter((_, j) => j !== i)), aria: `Remove ${fl.name}` }))),
    jsx("div", { style: { padding: "12px 16px" }, children: jsx(ActionRow, { buttons: [
      { label: "Cancel", onClick: stop, disabled: busy },
      { label: busy ? "Saving" : "Save Changes", onClick: save, disabled: busy }
    ] }) })
  ] });
  return jsxs("div", { style: joinedCard, children: [
    jsxs("button", { "aria-expanded": open, "aria-label": `${fleetLabel(f)} finance`, onClick: onToggle, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, height: CARD_HEIGHTS.single, boxSizing: "border-box", padding: "0 16px", width: "100%", border: 0, backgroundColor: "transparent", textAlign: "left", fontFamily: FONT, color: C.text, cursor: "pointer" }, children: [
      jsxs("div", { style: { display: "flex", flexDirection: "column", flexGrow: 1, minWidth: 0 }, children: [
        jsx("span", { style: { fontSize: TYPE.body, fontWeight: WEIGHT.bold, lineHeight: 1.2 }, children: f.rego || NOT_RECORDED }),
        jsx("span", { style: { fontSize: TYPE.small, lineHeight: 1.2, minHeight: 16, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: [f.make, f.model].filter(Boolean).join(" ") })
      ] }),
      jsx("span", { style: { fontSize: TYPE.small, color: C.mid, whiteSpace: "nowrap" }, children: empty ? "No finance details" : f.finance || "" }),
      jsx(open ? ChevronsDown : ChevronsRight, { strokeWidth: ICON.stroke, size: ICON.size, style: { flexShrink: 0 } })
    ] }),
    jsx(Collapse, { open, flush: true, children: jsxs("div", { children: [
      editing ? editBody : viewBody,
      msg && jsx("span", { role: "alert", style: { display: "block", padding: "0 16px 12px", fontSize: TYPE.small, color: C.orange, lineHeight: 1.4 }, children: msg })
    ] }) }),
    ask && jsx(ServiceConfirm, { lines: ask.lines, onConfirm: ask.onConfirm, confirmLabel: "Remove", onCancel: () => setAsk(null) })
  ] });
}

function FleetFinance({ fleet, canEdit, onChange }) {
  const [open, setOpen] = useState(false);
  const [openId, setOpenId] = useState(null);
  const list = fleet.slice().sort((a, b) => String(a.rego || "").localeCompare(String(b.rego || "")));
  return jsxs("div", { style: { display: "flex", flexDirection: "column", gap: CARD_SPACE.gap }, children: [
    jsx("div", { style: joinedCard, children: jsxs("button", { "aria-expanded": open, onClick: () => setOpen((v) => !v), style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, height: CARD_HEIGHTS.single, boxSizing: "border-box", padding: "0 16px", width: "100%", border: 0, backgroundColor: "transparent", textAlign: "left", fontFamily: FONT, fontSize: TYPE.body, fontWeight: WEIGHT.bold, color: C.text, cursor: "pointer" }, children: [
      jsx("span", { children: "Fleet Finance Details" }),
      jsx(open ? ChevronsDown : ChevronsRight, { strokeWidth: ICON.stroke, size: ICON.size, style: { flexShrink: 0 } })
    ] }) }),
    jsx(Collapse, { open, flush: true, children: jsx("div", { style: { display: "flex", flexDirection: "column", gap: CARD_SPACE.gap }, children: list.map((f) => jsx(FleetFinanceCard, { f, open: openId === f.id, onToggle: () => setOpenId((v) => v === f.id ? null : f.id), canEdit, onChange }, f.id)) }) })
  ] });
}

// ---- Repairs and Maintenance on the vehicle screen. The office adds a record: date, who did it (a Xero contact), notes and the tax invoice. Records are added only, not edited. ----
var REPAIR_DOC_LABEL = "Repairs and Maintenance Document - Tax Invoice";

function repairFileName(date, f, contact, file) {
  const ext = (file.name.match(/\.[A-Za-z0-9]+$/) || [""])[0].toLowerCase();
  const clean = (t) => String(t || "").replace(/[\\/:*?"<>|]/g, "").trim();
  return `${String(date || "").replace(/-/g, "")} ${clean(contact)}${ext}`.replace(/\s+/g, " ");
}

// Type a few letters of a Xero contact and pick one from the list. Only a picked contact counts.
function ContactField({ label, text, picked, onText, onPick, error }) {
  const [options, setOptions] = useState([]);
  const [failed, setFailed] = useState(false);
  const [touched, setTouched] = useState(false);
  const reqId = useRef(0);
  useEffect(() => {
    if (!touched) return void 0;
    const q = text.trim();
    if (q.length < 2 || picked && picked.name === text) {
      setOptions([]);
      return void 0;
    }
    const id = ++reqId.current;
    const timer = setTimeout(async () => {
      try {
        const items = await contactSearch(q);
        if (id === reqId.current) {
          setOptions(items);
          setFailed(false);
        }
      } catch (e) {
        if (id === reqId.current) {
          setOptions([]);
          setFailed(true);
        }
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [text, touched, picked]);
  const verified = !!picked && picked.name === text;
  let hint = null;
  if (verified) hint = "Xero contact selected";
  else if (touched && text.trim() && failed) hint = "Could not read the Xero contacts. Try again.";
  else if (touched && text.trim().length >= 2 && !options.length) hint = "No match yet. Pick a contact from the list.";
  return jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
    jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
      jsx("span", { style: { fontSize: TYPE.small, color: error ? DANGER_RED : C.text, fontWeight: WEIGHT.bold }, children: properCase(label) }),
      jsx("input", { "aria-label": label, autoComplete: "off", placeholder: "Start typing a name", value: text, onChange: (e) => {
        setTouched(true);
        onText(e.target.value);
      }, style: { height: 48, width: "100%", boxSizing: "border-box", padding: "0 12px", border: `1px solid ${error ? DANGER_RED : verified ? C.orange : C.field}`, borderRadius: CARD_RADIUS, backgroundColor: C.white, fontFamily: FONT, fontSize: TYPE.input, color: C.text } })
    ] }),
    options.length > 0 && jsx("div", { role: "listbox", "aria-label": "Xero contacts", style: { backgroundColor: C.dark, borderRadius: CARD_RADIUS, boxShadow: SHADOW.menu, overflow: "hidden" }, children: options.map((o, i) => jsx("button", { type: "button", role: "option", "aria-selected": "false", "aria-label": `Use ${o.name}`, onClick: () => {
      setOptions([]);
      onPick(o);
    }, style: { display: "flex", alignItems: "center", width: "100%", textAlign: "left", minHeight: DROP_ROW, padding: "0 14px", backgroundColor: "transparent", border: "none", borderTop: i === 0 ? "none" : `1px solid ${OVERLAY.line}`, cursor: "pointer", fontFamily: FONT, fontSize: TYPE.input, color: C.white }, children: o.name }, o.id)) }),
    hint && jsxs("span", { style: { display: "flex", alignItems: "center", gap: 6, fontSize: TYPE.small, color: verified ? C.orange : C.muted }, children: [
      verified && jsx(BsCheck, { strokeWidth: ICON.stroke, size: ICON.size, "aria-hidden": "true" }),
      hint
    ] })
  ] });
}

function RepairsMaintenance({ item, reloadKey, onAdd }) {
  const [state, setState] = useState({ status: "loading", items: [] });
  const [openId, setOpenId] = useState(null);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    let off = false;
    setState((st) => ({ ...st, status: "loading" }));
    repairsList(item.id).then((items) => {
      if (!off) setState({ status: "ok", items });
    }).catch((e) => {
      if (!off) setState({ status: "failed", items: [], why: e.message });
    });
    return () => {
      off = true;
    };
  }, [item.id, reloadKey]);
  const openDoc = (d) => {
    setMsg("");
    docOpen(d, false).catch((e) => setMsg(e.message));
  };
  const card = (e) => {
    const open = openId === e.id;
    const inv = (e.docs || []).find((d) => d.kind === "invoice") || (e.docs || [])[0];
    const dl = fmtDMY(parseISO(e.date));
    const toggle = () => setOpenId(open ? null : e.id);
    return jsx(FadeAway, { show: !openId || open, children: jsxs("div", { style: joinedCard, children: [
      jsxs("div", { style: { display: "flex", alignItems: "center", minHeight: CARD_ROW_HEIGHT }, children: [
        jsxs("button", { onClick: toggle, "aria-expanded": open, "aria-label": `${open ? "Collapse" : "Expand"} repair ${dl}`, style: { flex: 1, minWidth: 0, minHeight: CARD_ROW_HEIGHT, border: 0, background: "transparent", cursor: "pointer", fontFamily: FONT, fontSize: TYPE.body, color: C.text, textAlign: "left", padding: `6px ${EDGE}px`, display: "flex", flexDirection: "column", justifyContent: "center", lineHeight: 1.2 }, children: [
          jsx("span", { style: { fontWeight: WEIGHT.bold }, children: dl }),
          jsx("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: e.contactName })
        ] }),
        jsx(HeaderButton, { Icon: ChevronsDown, iconStyle: { transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: `transform ${COLLAPSE_MS}ms ease` }, onClick: toggle, aria: `${open ? "Collapse" : "Expand"} repair ${dl}`, color: ICON.accent })
      ] }),
      jsx(Collapse, { open, children: jsxs(Fragment, { children: [
        jsx(InfoRow, { label: "Notes", value: e.notes || NOT_RECORDED, compact: true }),
        inv && inv.itemId ? jsxs("div", { style: { ...DIV(), display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: `0 ${EDGE}px`, minHeight: CARD_ROW_HEIGHT + 1, boxSizing: "border-box" }, children: [
          jsx("span", { style: { fontSize: TYPE.body, fontWeight: WEIGHT.bold, lineHeight: 1.2 }, children: REPAIR_DOC_LABEL }),
          jsx(IconButton, { Icon: BsEye, onClick: () => openDoc(inv), aria: `View ${inv.name}` })
        ] }) : jsx(InfoRow, { label: REPAIR_DOC_LABEL, value: NOT_RECORDED, compact: true })
      ] }) })
    ] }) }, e.id);
  };
  return jsxs(Fragment, { children: [
    jsx(SectionDivider, { label: "Repairs and Maintenance", action: jsx(HeaderButton, { Icon: SquarePlus, onClick: onAdd, aria: "Add repair or maintenance" }) }),
    msg && jsx("span", { role: "alert", style: { fontSize: TYPE.small, color: C.orange, lineHeight: 1.4 }, children: msg }),
    state.status === "failed" && jsx("span", { role: "alert", style: { fontSize: TYPE.small, color: DANGER_RED, lineHeight: 1.4 }, children: state.why || "Could not read the repairs." }),
    state.items.length ? jsx("div", { children: state.items.map(card) }) : state.status === "ok" ? jsx("div", { style: { ...cardStyle, padding: "0 16px", minHeight: CARD_HEIGHTS.single, justifyContent: "center", boxSizing: "border-box", fontFamily: FONT, fontSize: TYPE.body, color: C.text }, children: "No Repairs Yet" }) : null
  ] });
}

function RepairAdd({ item, onBack, onSaved }) {
  const [date, setDate] = useState("");
  const [contactText, setContactText] = useState("");
  const [picked, setPicked] = useState(null);
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState(null);
  const [sendXeroOn, setSendXeroOn] = useState(true);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState("");
  const [msg, setMsg] = useState("");
  const contactOk = !!picked && picked.name === contactText;
  const ready = !!date && contactOk && !!file;
  const shownName = file ? repairFileName(date || todayISO(), item, contactText, { name: asPdfName(file.name) }) : "";
  const save = async () => {
    if (busy) return;
    if (!ready) {
      setTried(true);
      return;
    }
    setBusy(true);
    setMsg("");
    try {
      const pdf = await toPdf(file);
      const named = renameFile(pdf, repairFileName(date, item, picked.name, pdf));
      if (named.size > 25 * 1024 * 1024) throw new Error(`${named.name} is too large. The limit is 25 MB.`);
      let doc;
      if (PREVIEW_BYPASS_AUTH) doc = { id: `d${Date.now()}`, name: named.name, itemId: `pv-${Date.now()}`, kind: "invoice" };
      else {
        const up = await docUpload(item.id, named, false, "Repairs");
        doc = { id: `d${Date.now()}`, name: up.name, itemId: up.id, kind: "invoice" };
      }
      let sent = false;
      let xeroWhy = "";
      if (sendXeroOn && !PREVIEW_BYPASS_AUTH) {
        try {
          await docSendXero(doc.itemId);
          sent = true;
        } catch (e) {
          xeroWhy = e.message || "";
        }
      } else if (sendXeroOn) sent = true;
      await repairAdd(item.id, { date, contactId: picked.id, contactName: picked.name, notes: notes.trim(), docs: [doc] });
      onSaved(sendXeroOn && !sent ? `Saved, but the tax invoice could not be sent to Xero${xeroWhy ? ` (${xeroWhy})` : ""}.` : sent ? "Repair saved, tax invoice sent to Xero." : "Repair saved, tax invoice not sent to Xero.");
    } catch (e) {
      setBusy(false);
      setMsg(e.message || "That did not save. Try again.");
    }
  };
  const dropProps = { onDragOver: (ev) => {
    ev.preventDefault();
    if (over !== "inv") setOver("inv");
  }, onDragLeave: () => setOver(""), onDrop: (ev) => {
    ev.preventDefault();
    setOver("");
    const fl = Array.from(ev.dataTransfer.files || []);
    if (fl.length) setFile(fl[0]);
  } };
  const missing = tried && !file;
  return jsxs("div", { children: [
    jsx(TopBar, { title: "Add Repair", onBack }),
    jsxs("div", { style: PAGE_BODY, children: [
      jsx("div", { style: joinedCard, children: jsxs("div", { style: { padding: "16px 16px", display: "flex", flexDirection: "column", gap: 14 }, children: [
        jsx(ServiceDateBox, { label: "Date", value: date, onChange: setDate, error: tried && !date }),
        jsx(ContactField, { label: "Contact", text: contactText, picked, onText: (v) => {
          setContactText(v);
          if (picked && picked.name !== v) setPicked(null);
        }, onPick: (o) => {
          setPicked(o);
          setContactText(o.name);
        }, error: tried && !contactOk }),
        jsx(EditField, { label: "Notes", value: notes, onChange: setNotes, multiline: true, bold: true })
      ] }) }),
      jsxs("div", { ...dropProps, style: joinedCard, children: [
        jsx("div", { style: { padding: "12px 16px" }, children: jsxs("div", { style: { minHeight: 48, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "6px 14px", border: `1px dashed ${over ? C.orange : missing ? DANGER_RED : C.field}`, borderRadius: CARD_RADIUS, background: over ? C.tint : C.white, fontFamily: FONT }, children: [
          jsxs("div", { style: { display: "flex", flexDirection: "column", minWidth: 0 }, children: [
            jsx("span", { style: { fontSize: TYPE.body, fontWeight: WEIGHT.bold, lineHeight: 1.2, color: missing ? DANGER_RED : C.text }, children: REPAIR_DOC_LABEL }),
            jsx("span", { style: { fontSize: TYPE.small, lineHeight: 1.2, color: C.mid }, children: "Drag and drop a file here" })
          ] }),
          jsx(IconButton, { Icon: Upload, onClick: () => pickFile(setFile), aria: "Upload tax invoice" })
        ] }) }),
        file && jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "0 33px", minHeight: CARD_ROW_HEIGHT + 1, boxSizing: "border-box", ...DIV(18) }, children: [
          jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0 }, children: [
            jsx(FileText, { size: ICON.size, strokeWidth: ICON.stroke, color: ICON.accent, style: { flexShrink: 0, marginLeft: -2 } }),
            jsx("span", { style: { fontSize: TYPE.small, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: shownName })
          ] }),
          jsx(IconButton, { Icon: X, onClick: () => setFile(null), aria: "Remove selected tax invoice" })
        ] }),
        file && jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: CARD_ROW_HEIGHT + 1, padding: "0 33px", boxSizing: "border-box", ...DIV(18) }, children: [
          jsx("span", { style: { fontSize: TYPE.body, fontWeight: WEIGHT.bold, color: C.text, lineHeight: 1.3 }, children: "Send to Xero" }),
          jsx("button", { role: "switch", "aria-checked": sendXeroOn, "aria-label": "Send to Xero", onClick: () => setSendXeroOn((v) => !v), style: { position: "relative", flexShrink: 0, alignSelf: "center", width: 40, height: 22, border: 0, padding: 0, borderRadius: 11, cursor: "pointer", backgroundColor: sendXeroOn ? C.orange : C.field, transition: "background-color 160ms ease" }, children: jsx("span", { style: { position: "absolute", top: 2, left: sendXeroOn ? 20 : 2, width: 18, height: 18, borderRadius: 9, backgroundColor: C.white, boxShadow: "0 1px 2px rgba(0,0,0,0.3)", transition: "left 160ms ease" } }) })
        ] })
      ] }),
      msg && jsx("span", { role: "alert", style: { fontSize: TYPE.small, color: C.orange, lineHeight: 1.4 }, children: msg }),
      jsx(ActionRow, { buttons: [
        { label: "Cancel", onClick: onBack, disabled: busy, style: { borderRadius: RADIUS.card, boxShadow: LIFT_SHADOW } },
        { label: busy ? "Saving" : "Save", onClick: save, disabled: busy, style: { borderRadius: RADIUS.card, boxShadow: LIFT_SHADOW } }
      ] })
    ] })
  ] });
}

function FleetDetail({ item, canEdit, onChange, onBack, staff = [] }) {
  const [editingId, setEditingId] = useState(null);
  const [showService, setShowService] = useState(false);
  const [showRepair, setShowRepair] = useState(false);
  const [repairKey, setRepairKey] = useState(0);
  const [repairDone, setRepairDone] = useState("");
  const common = { company: item, canEdit, editingId, setEditingId, onChange, divider: true };
  const f = item;
  const driverName = fullDriverName(f.driver, staff);
  const driverStaff = staff.find((p) => p.name === driverName);
  const garagedAddr = driverStaff && driverStaff.address ? driverStaff.address : "";
  const isVehicle = f.group === "Vehicles";
  if (showService) {
    return jsx(ServiceHistory, { item: f, canEdit, onChange, onBack: () => setShowService(false) });
  }
  if (showRepair) {
    return jsx(RepairAdd, { item: f, onBack: () => setShowRepair(false), onSaved: (m) => {
      setShowRepair(false);
      setRepairKey((k) => k + 1);
      setRepairDone(m);
    } });
  }
  return jsxs("div", { children: [
    repairDone && jsx(DialogFrame, { buttons: [{ label: "Got it", onClick: () => setRepairDone("") }], children: jsx("span", { style: DIALOG.text, children: repairDone }) }),
    jsx(TopBar, { title: fleetLabel(f), onBack }),
    jsxs("div", { style: PAGE_BODY, children: [
      jsx(
        Section,
        {
          ...common,
          id: "fleetDetails",
          title: "Details",
          bare: true,
          view: jsxs("div", { style: { display: "flex", flexDirection: "column", gap: CARD_SPACE.gap }, children: [
            isVehicle && jsx("div", { style: joinedCard, children: jsx(SplitRow, { first: true, cells: [{ label: "Assigned Driver", value: preferredFull(driverName) }] }) }),
            jsxs("div", { style: joinedCard, children: [
              jsx(
                SplitRow,
                {
                  first: true,
                  cells: [
                    { label: "Year", value: f.year },
                    { label: "Make", value: f.make },
                    { label: "Model", value: f.model }
                  ]
                }
              ),
              jsx(
                SplitRow,
                {
                  cells: isVehicle ? [{ label: "Colour", value: f.colour }, { label: "Fuel", value: f.fuel }, { label: "Body Type", value: f.body }] : [{ label: "Colour", value: f.colour }, { label: "Body Type", value: f.body }]
                }
              )
            ] }),
            // Garaged Address is not editable: it comes from the assigned driver's home address on their staff record.
            jsx("div", { style: joinedCard, children: garagedAddr ? jsx(InfoRow, { compact: true, first: true, label: "Garaged Address", value: garagedAddr, kind: "map", href: mapsHref(garagedAddr) }) : staffTextRow("Garaged Address", "", true, false) })
          ] }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            isVehicle && jsx(Field, { label: "Assigned Driver", children: jsxs(SelectInput, { "aria-label": "Assigned driver", value: fullDriverName(d.driver, staff) || DRIVER_NONE, onChange: (e) => edit((x) => {
              x.driver = e.target.value === DRIVER_NONE ? "" : e.target.value;
            }), children: [
              ...(fullDriverName(d.driver, staff) && !staff.some((p) => p.name === fullDriverName(d.driver, staff)) ? [{ name: fullDriverName(d.driver, staff) }, ...staff] : staff).slice().sort(byShown).map((p) => jsx("option", { value: p.name, children: preferredFull(p.name) }, p.name)),
              jsx("option", { value: DRIVER_NONE, children: "Unassigned" }, DRIVER_NONE)
            ] }) }),
            jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }, children: [
              jsx(EditField, { label: "Year", value: d.year, onChange: (v) => edit((x) => {
                x.year = v;
              }) }),
              jsx(EditField, { label: "Make", value: d.make, onChange: (v) => edit((x) => {
                x.make = v;
              }) }),
              jsx(EditField, { label: "Model", value: d.model, onChange: (v) => edit((x) => {
                x.model = v;
              }) })
            ] }),
            jsxs("div", { style: { display: "grid", gridTemplateColumns: `repeat(${isVehicle ? 3 : 2}, minmax(0, 1fr))`, gap: 10 }, children: [
              jsx(EditField, { label: "Colour", value: d.colour, onChange: (v) => edit((x) => {
                x.colour = v;
              }) }),
              isVehicle && jsx(EditField, { label: "Fuel", value: d.fuel, onChange: (v) => edit((x) => {
                x.fuel = v;
              }) }),
              jsx(EditField, { label: "Body Type", value: d.body, onChange: (v) => edit((x) => {
                x.body = v;
              }) })
            ] })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "fleetRego",
          title: "Registration Details",
          view: jsxs(ViewCard, { children: [
            jsx(SplitRow, { first: true, cols: "minmax(0, 1.25fr) minmax(0, 1fr)", cells: [
              { label: "Rego", value: f.rego, copy: true },
              { label: "Expiry", value: f.expiry ? fmtDMY(parseISO(f.expiry)) : "", tag: f.expiry ? parseISO(f.expiry) < new Date() ? "This date has passed" : expiryTag(f.expiry) : null }
            ] }),
            jsx(SplitRow, { cols: "minmax(0, 1.25fr) minmax(0, 1fr)", cells: [
              { label: "Rego Serial Number", value: f.serial, copy: true },
              f.rego ? { action: { text: "Registration Check", href: VICROADS_REGO_CHECK, aria: "Open VicRoads Registration Check", Icon: ExternalLink, copyText: String(f.rego || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase() } } : { label: "Registration Check", value: "" }
            ] }),
            jsx(SplitRow, { cols: "minmax(0, 1.25fr) minmax(0, 1fr)", cells: [
              { label: "VIN / Chassis", value: f.vin, copy: true },
              { label: "Engine Number", value: f.engine, copy: true }
            ] }),
            staffTextRow("Compliance Plate / RAV Entry Date", f.compliance, false, false)
          ] }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            jsx(EditField, { label: "Rego", value: d.rego, onChange: (v) => edit((x) => {
              x.rego = v;
            }) }),
            jsx(EditField, { label: "Expiry", type: "date", value: d.expiry, onChange: (v) => edit((x) => {
              x.expiry = v;
            }) }),
            jsx(EditField, { label: "Rego Serial Number", value: d.serial, onChange: (v) => edit((x) => {
              x.serial = v;
            }) }),
            jsx(EditField, { label: "VIN / Chassis", value: d.vin, onChange: (v) => edit((x) => {
              x.vin = v;
            }) }),
            jsx(EditField, { label: "Engine Number", value: d.engine, onChange: (v) => edit((x) => {
              x.engine = v;
            }) }),
            jsx(EditField, { label: "Compliance Plate / RAV Entry Date", value: d.compliance, onChange: (v) => edit((x) => {
              x.compliance = v;
            }) })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "fleetService",
          title: "Servicing",
          bare: true,
          view: jsxs("div", { style: { display: "flex", flexDirection: "column", gap: CARD_SPACE.gap }, children: [
            jsxs("div", { style: joinedCard, children: [
            f.serviceProvider ? jsx(InfoRow, { compact: true, first: true, label: "Service Provider", value: f.serviceProvider, kind: "map", href: mapsHref(f.serviceProvider) }) : staffTextRow("Service Provider", f.serviceProvider, true, false),
            jsx(SplitRow, { cells: [
              { label: "Booking", value: f.serviceBooking ? "Book a Service" : "", href: f.serviceBooking || void 0, external: true, icon: ExternalLink },
              { label: "Phone", value: fmtPhone(f.servicePhone), href: f.servicePhone ? `tel:${f.servicePhone.replace(/[^0-9+]/g, "")}` : void 0, icon: BsTelephone }
            ] }),
            f.serviceEmail && jsx(InfoRow, { compact: true, label: "Email", value: f.serviceEmail, kind: "copy" })
            ] }),
            jsx("div", { style: joinedCard, children: jsxs("button", { onClick: () => setShowService(true), "aria-label": "Open Service History", style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, width: "100%", minHeight: 48, padding: `0 ${EDGE}px`, border: 0, backgroundColor: "transparent", boxSizing: "border-box", textAlign: "left", fontFamily: FONT, color: C.text, cursor: "pointer" }, children: [
              jsx("span", { style: { fontSize: TYPE.body, fontWeight: WEIGHT.bold, lineHeight: 1.2 }, children: "Service History" }),
              jsx(ChevronsRight, { strokeWidth: ICON.stroke, size: ICON.size, style: { flexShrink: 0 } })
            ] }) })
          ] }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            jsx(EditField, { label: "Service Provider", value: d.serviceProvider, onChange: (v) => edit((x) => {
              x.serviceProvider = v;
            }) }),
            jsx(EditField, { label: "Phone", value: d.servicePhone, onChange: (v) => edit((x) => {
              x.servicePhone = v;
            }) }),
            jsx(EditField, { label: "Email", value: d.serviceEmail, onChange: (v) => edit((x) => {
              x.serviceEmail = v;
            }) }),
            jsx(EditField, { label: "Booking Link", value: d.serviceBooking, onChange: (v) => edit((x) => {
              x.serviceBooking = v;
            }) })
          ] })
        }
      ),
      canEdit && jsx(RepairsMaintenance, { item: f, reloadKey: repairKey, onAdd: () => setShowRepair(true) })
    ] })
  ] });
}

function RxDVehRow({ f, first, staff, onPick, dark }) {
  const driver = preferredFull(fullDriverName(f.driver, staff)) || "Unassigned";
  return jsxs("button", { type: "button", onClick: () => onPick(f.id), "aria-label": `Open ${fleetLabel(f)}`, style: { display: "flex", alignItems: "center", gap: 8, width: "100%", boxSizing: "border-box", border: 0, borderTop: first ? 0 : `1px solid ${dark ? "rgba(255,255,255,0.18)" : RXD.pale}`, background: "transparent", textAlign: "left", padding: `${RXD_GAP}px 0`, margin: 0, cursor: "pointer", fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
    jsx("div", { style: { width: 40, height: 40, borderRadius: 7, backgroundColor: dark ? RXD.white : RXD.grey, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }, children: jsx(Fleet, { size: 22, strokeWidth: ICON.stroke, color: dark ? RXD.blue : RXD.white, accentColor: dark ? RXD.blue : RXD.white }) }),
    jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [
      jsx("div", { style: { fontSize: 14, letterSpacing: "-0.02em", color: dark ? RXD.white : RXD.ink, lineHeight: 1.15 }, children: f.rego || NOT_RECORDED }),
      jsx("div", { style: { fontSize: 12, color: dark ? RXD.pale : RXD.grey, marginTop: 3, lineHeight: 1.2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: [f.make, f.model].filter(Boolean).join(" ") })
    ] }),
    jsx("span", { style: { fontSize: 12, color: dark ? RXD.pale : RXD.grey, flexShrink: 0, maxWidth: 110, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: driver }),
    jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: dark ? RXD.pale : RXD.grey, style: { flexShrink: 0 } })
  ] });
}

// ---- PPE: the bag acknowledgement, replenishment orders and the four stage trail ----
// Server backed (see the Worker). In the preview an in memory copy stands in so every state can be seen.
var PPE_ITEMS_UI = [
  { id: "earmuffs", label: "Ear Muffs", kind: "stock" },
  { id: "earplugs", label: "Ear Plugs", kind: "stock" },
  { id: "masks", label: "Face Masks", kind: "stock" },
  { id: "firstaid", label: "First Aid Kit", kind: "stock", expiry: true },
  { id: "cutgloves", label: "Gloves: Cut Resistant", kind: "stock", sizes: ["S", "M", "L", "XL"] },
  { id: "silicone", label: "Gloves: Silicone", kind: "stock", sizes: ["S", "M", "L", "XL"] },
  { id: "hardhat", label: "Hard Hat", kind: "stock" },
  { id: "respirator", label: "Respirator: P2", kind: "stock" },
  { id: "glassesclear", label: "Safety Glasses: Clear", kind: "stock" },
  { id: "glassesuv", label: "Safety Glasses: UV", kind: "stock" },
  { id: "steelcap", label: "Steel Cap Boots", kind: "stock", sizes: ["AU 9", "AU 10", "AU 11", "AU 12", "AU 13"] },
  { id: "sunscreen", label: "Sunscreen", kind: "stock" }
];

(function () { const t = new Date(); t.setFullYear(t.getFullYear() + 1); ppeSim.expiry = t.toISOString().slice(0, 10); PPE_ITEMS_UI.filter((x) => x.kind === "stock").forEach((x) => { ppeSim.have[x.id] = true; }); const r = PPE_ITEMS_UI.find((x) => x.id === "respirator"); if (r) ppeSim.orders.push({ id: "pv1", kind: "ppe", type: "PPE order", by: SIGNED_IN_AS, byName: SIGNED_IN_AS, items: [{ id: r.id, label: r.label, kind: r.kind }], source: "order", status: "provided", date: todayISO(), text: r.label, server: true }); })();

function ppeSimMe() {
  const s = ppeSim;
  const open = (id) => s.orders.some((o) => ["requested", "approved", "provided"].includes(o.status) && o.items.some((x) => x.id === id));
  const missing = PPE_ITEMS_UI.filter((x) => !s.have[x.id]);
  return { status: !s.ack ? "none" : missing.length ? "partial" : "full", acknowledged: s.ack, have: { ...s.have }, firstAidExpiry: s.expiry, outstanding: PPE_ITEMS_UI.filter((x) => open(x.id)).map((x) => x.id), orders: s.orders.slice() };
}

function ppeSimMake(items, source) {
  const made = [];
  items.map((x) => [x]).forEach((group) => {
    if (!group.length) return;
    const o = { id: `pv${++ppeSim.seq}`, kind: "ppe", type: "PPE order", by: SIGNED_IN_AS, byName: SIGNED_IN_AS, items: group, source, status: "requested", date: todayISO(), text: group.map((x) => x.label + (x.size ? " " + x.size : "")).join(", "), server: true };
    ppeSim.orders.unshift(o);
    made.push(o);
  });
  return made;
}

function ppeSimCall(path, init) {
  const s = ppeSim;
  let body = {};
  try { body = init && typeof init.body === "string" ? JSON.parse(init.body) : {}; } catch (e) { body = {}; }
  if (path === "/api/ppe/me") return ppeSimMe();
  if (path === "/api/ppe/ack") {
    const t = new Set(body.ticked || []);
    s.have = {};
    PPE_ITEMS_UI.filter((x) => x.kind === "stock" && t.has(x.id)).forEach((x) => { s.have[x.id] = true; });
    s.expiry = body.firstAidExpiry || "";
    s.ack = true;
    const open = (id) => s.orders.some((o) => ["requested", "approved", "provided"].includes(o.status) && o.items.some((x) => x.id === id));
    const list = PPE_ITEMS_UI.filter((x) => x.kind === "stock" && !s.have[x.id] && !open(x.id)).map((x) => ({ id: x.id, label: x.label, kind: "stock", ...x.sizes ? { size: (body.sizes || {})[x.id] || "" } : {} }));
    const made = list.length ? ppeSimMake(list, "bag check") : [];
    return { saved: true, ordersMade: made.length, ...ppeSimMe() };
  }
  if (path === "/api/ppe/orders") {
    const list = (body.items || []).map((x) => { const it = PPE_ITEMS_UI.find((q) => q.id === x.id); return { id: it.id, label: it.label, kind: it.kind, ...it.sizes ? { size: x.size || "" } : {} }; });
    const made = ppeSimMake(list, "order");
    return { ...ppeSimMe(), made };
  }
  if (init && init.method === "DELETE") {
    const id = decodeURIComponent(path.split("/").pop());
    const o = s.orders.find((x) => x.id === id);
    if (o) { o.status = "deleted"; o.deletedDate = todayISO(); o.deleteReason = body.reason || ""; }
    return ppeSimMe();
  }
  const m = /orders\/([^/]+)\/status/.exec(path);
  if (m) {
    const o0 = s.orders.find((x) => x.id === m[1]);
    const o = { ...o0 };
    s.orders = s.orders.map((x) => x.id === o0.id ? o : x);
    if (body.status === "received") { o.status = "received"; o.receivedDate = todayISO(); o.items.forEach((x) => { if (x.kind === "stock") s.have[x.id] = true; }); }
    else o.status = body.status;
    return { order: o, ...ppeSimMe() };
  }
  return {};
}

function ppeCall(path, init) {
  if (PREVIEW_BYPASS_AUTH) return Promise.resolve(ppeSimCall(path, init));
  return profileApi(path, init);
}

function ppeStageText(o) {
  if (o.status === "requested") return "Requested. Waiting for the office.";
  if (o.status === "approved") return "Approved. The office is getting it ready.";
  if (o.status === "provided") return "Provided. It is waiting in your locker.";
  if (o.status === "received") return "Received.";
  if (o.status === "deleted") return `Deleted${o.deleteReason ? `. ${o.deleteReason}` : ""}.`;
  return "Declined.";
}

var PPE_SIZE_NAMES = { S: "Small", M: "Medium", L: "Large", XL: "Extra Large" };

function PpeScreen({ onBack, onReceipts }) {
  const [data, setData] = useState(null);
  const [fail, setFail] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [ticked, setTicked] = useState({});
  const [need, setNeed] = useState({});
  const [sizes, setSizes] = useState({});
  const [expiry, setExpiry] = useState("");
  const [askDel, setAskDel] = useState(null);
  const [pageKey, setPageKey] = useState(1);
  const [fading, setFading] = useState(false);
  const [localAck, setLocalAck] = useState(null);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [histOpen, setHistOpen] = useState(false);
  const [delReason, setDelReason] = useState("");
  const seen = useRef(null);
  const apply = (res) => {
    if (Array.isArray(res.items) && res.items.length) PPE_ITEMS_UI.splice(0, PPE_ITEMS_UI.length, ...res.items);
    setData(res);
    if (res.status === "audit") setTicked({});
    else setTicked((t) => ({ ...t, ...res.have }));
    setExpiry((e) => e || res.firstAidExpiry || "");
    seen.current = res.status;
  };
  const why = (e) => String(e && e.message || e).slice(0, 160);
  useEffect(() => {
    let alive = true;
    ppeCall("/api/ppe/me").then((res) => { if (alive) apply(res); }).catch((e) => { if (alive) setFail(`Could not load your PPE. ${why(e)}`); });
    return () => { alive = false; };
  }, []);
  if (fail) return jsx(RxDPage, { onBack, headline: "PPE\n*Bag*", children: jsx(RxDTpNote, { red: true, children: fail }) });
  if (!data) return jsx(RxDPage, { onBack, headline: " ", children: jsx(RxDTsNote, { children: "Loading your PPE" }) });
  const full = data.status === "full";
  const haveMap = data.status === "audit" ? {} : data.have || {};
  const outstanding = full ? new Set(data.outstanding || []) : new Set();
  const send = async (fn) => {
    setBusy(true);
    setNote("");
    try { await fn(); } catch (e) { setNote(`That did not go through. ${why(e)}`); }
    setBusy(false);
  };
  const submitAck = () => send(async () => {
    const res = await ppeCall("/api/ppe/ack", { method: "POST", body: JSON.stringify({ ticked: PPE_ITEMS_UI.filter((x) => x.kind === "stock" && ticked[x.id]).map((x) => x.id), sizes, firstAidExpiry: expiry || "" }) });
    setFading(true);
    await new Promise((r) => setTimeout(r, 320));
    apply(res);
    if (!res.ackAt) setLocalAck(new Date());
    setPageKey((k) => k + 1);
    setFading(false);
  });
  const placeOrder = (items, done) => send(async () => {
    const res = await ppeCall("/api/ppe/orders", { method: "POST", body: JSON.stringify({ items }) });
    apply(res);
    if (done) done();
    setNote("Order sent to the office.");
  });
  const saveExpiry = () => send(async () => {
    const res = await ppeCall("/api/ppe/ack", { method: "POST", body: JSON.stringify({ ticked: Object.keys(data.have || {}), sizes: {}, firstAidExpiry: expiry || "" }) });
    apply(res);
    setNote("First aid kit expiry saved.");
  });
  const deleteOrder = (o, reason) => send(async () => {
    const res = await ppeCall(`/api/ppe/orders/${encodeURIComponent(o.id)}`, { method: "DELETE", body: JSON.stringify({ reason }) });
    apply(res);
  });
  const markReceived = (o) => send(async () => {
    const res = await ppeCall(`/api/ppe/orders/${encodeURIComponent(o.id)}/status`, { method: "POST", body: JSON.stringify({ status: "received" }) });
    const last = !(res.orders || []).some((x) => ["requested", "approved", "provided"].includes(x.status));
    if (last) { setLeaving(true); await new Promise((r) => setTimeout(r, 580)); }
    apply(res);
    if (last) { setLeaving(false); setOrdersOpen(false); }
  });
  const expiryDays = data.firstAidExpiry ? Math.round((parseISO(data.firstAidExpiry) - parseISO(todayISO())) / 86400000) : null;
  const expirySoon = expiryDays !== null && expiryDays <= 30;
  const expiryText = data.firstAidExpiry ? `Expires ${fmtDMY(parseISO(data.firstAidExpiry))}` : "";
  const curOrders = (data.orders || []).filter((o) => ["requested", "approved", "provided"].includes(o.status));
  const histOrders = (data.orders || []).filter((o) => ["received", "declined", "deleted"].includes(o.status)).slice(0, 30);
  const histDate = (o) => o.status === "deleted" ? o.deletedDate : o.status === "received" ? o.receivedDate : o.date;
  const needItems = PPE_ITEMS_UI.filter((x) => need[x.id]).map((x) => ({ id: x.id, ...x.sizes ? { size: sizes[x.id] || "" } : {} }));
  const needReady = needItems.length > 0 && needItems.every((x) => !PPE_ITEMS_UI.find((q) => q.id === x.id).sizes || x.size);
  const sizePick = (x) => jsx(DropMenu, { options: x.sizes.map((z) => ({ value: z, label: PPE_SIZE_NAMES[z] || z })), value: sizes[x.id] || "", aria: `${x.label}, size`, onPick: (v) => { setSizes((z) => ({ ...z, [x.id]: v })); if (!v) { setTicked((t) => ({ ...t, [x.id]: false })); setNeed((n) => ({ ...n, [x.id]: false })); } }, children: () => jsxs("span", { style: { display: "inline-flex", alignItems: "center", justifyContent: "space-between", gap: 4, width: 112, boxSizing: "border-box", height: 32, padding: "0 8px", borderRadius: 7, backgroundColor: "#ececea", fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 13, color: RXD.ink, whiteSpace: "nowrap" }, children: [jsx("span", { children: sizes[x.id] ? `Size ${sizes[x.id]}` : "Select size" }), jsx(L_ChevronsUpDown, { size: 18, strokeWidth: ICON.stroke, color: RXD.grey })] }) });
  const row = (x, i, checked, toggle, sub, subTint, disabled, extra) => jsxs("div", { style: { borderTop: i ? `1px solid ${RXD.pale}` : 0, fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
    jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, minHeight: x.expiry && !full ? 0 : 56, boxSizing: "border-box", padding: x.expiry && !full ? "8px 0 0" : "8px 0" }, children: [
      jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [
        jsx("div", { style: { fontSize: 14, letterSpacing: "-0.02em", color: RXD.ink, lineHeight: 1.2 }, children: x.label }),
        sub ? jsx("div", { style: { fontSize: 12, color: subTint ? RXD.orange : RXD.grey, marginTop: 3, lineHeight: 1.25 }, children: sub }) : null
      ] }),
      x.sizes && !outstanding.has(x.id) ? sizePick(x) : null,
      !full && haveMap[x.id] ? jsx(RxDFadeIn, { children: jsx(RxDLabel, { color: RXD.orange, children: "In The Bag" }) }) : jsx(RxDCheck, { on: checked, disabled, label: x.label, onToggle: toggle })
    ] }),
    extra
  ] }, x.id);
  const datePick = jsxs("div", { style: { paddingBottom: 12, marginTop: 4 }, children: [
    jsxs("div", { style: { position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, height: 44, width: "calc(100% - 32px)", boxSizing: "border-box", padding: "0 12px", borderRadius: 7, backgroundColor: "#ececea", fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, color: expiry ? RXD.ink : RXD.grey }, children: [
      jsx("span", { children: expiry ? fmtDMY(parseISO(expiry)) : "Select expiry date" }),
      jsx(CalendarDays, { size: 20, strokeWidth: ICON.stroke, color: RXD.grey }),
      jsx("input", { type: "date", "aria-label": "First aid kit expiry date", value: expiry, onChange: (e) => setExpiry(e.target.value), style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer", fontSize: 16, border: 0, padding: 0, margin: 0 } })
    ] })
  ] });
  const dateField = (label) => jsxs("label", { style: { display: "block", padding: "0 0 12px", fontFamily: ALLER_FONT }, children: [
    jsx("span", { style: { display: "block", fontSize: 12, color: RXD.grey, marginBottom: 6 }, children: label }),
    jsx("input", { type: "date", value: expiry, onChange: (e) => setExpiry(e.target.value), style: { display: "block", width: "100%", minWidth: 0, maxWidth: "100%", boxSizing: "border-box", WebkitAppearance: "none", appearance: "none", border: 0, outline: "none", borderRadius: 7, padding: 12, backgroundColor: "#ececea", color: RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 16, height: 44, margin: 0 } })
  ] });
  const outBtn = (label, onClick, aria, red) => jsxs("button", { type: "button", onClick, "aria-label": aria || label, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flex: "1 1 0", minWidth: 0, height: 40, borderRadius: 7, border: red ? `1px solid ${DANGER_RED}` : 0, padding: "0 12px", margin: 0, boxSizing: "border-box", backgroundColor: red ? RXD.white : RXD.orange, color: red ? DANGER_RED : RXD.white, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 13, cursor: "pointer" }, children: [jsx("span", { children: label }), jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: red ? DANGER_RED : RXD.white })] });
  return jsxs(RxDPage, { onBack, fading, animKey: pageKey, headline: full ? "PPE\n*Bag*" : data.status === "audit" ? "PPE Bag\n*Audit*" : "PPE Bag\n*Handover*", children: [
    note && jsx(RxDTpNote, { children: note }),
    full && jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: "22px 18px", backgroundColor: RXD.blue, boxShadow: RXD_SHADOW, fontFamily: ALLER_FONT, boxSizing: "border-box" }, children: [
      jsx("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, bottom: 0, width: 8, backgroundColor: RXD.orange } }),
      jsxs("div", { style: { position: "relative" }, children: [
        jsx(RxDLabel, { color: RXD.pale, children: "PPE Bag" }),
        jsx(RxDHead, { text: "Full Kit Received", accent: RXD.white, color: RXD.white, size: 18, style: { marginTop: 6 } }),
        data.ackAt || localAck ? jsx("div", { style: { marginTop: 12, fontSize: 13, lineHeight: 1.4, color: RXD.pale }, children: `Confirmed by ${data.ackBy || SIGNED_IN_AS}, ${(data.ackAt ? new Date(String(data.ackAt).replace(" ", "T") + "Z") : localAck).toLocaleString("en-AU", { timeZone: "Australia/Melbourne", day: "2-digit", month: "2-digit", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true }).replace(",", "")}` }) : null
      ] })
    ] }),
    !full && jsx(RxDCard, { label: `${PPE_ITEMS_UI.filter((x) => haveMap[x.id]).length} of ${PPE_ITEMS_UI.length} in the bag`, headline: "Tick *What* You Have", children: jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP }, children: PPE_ITEMS_UI.map((x, i) => row(x, i, !!ticked[x.id], () => setTicked((t) => ({ ...t, [x.id]: !t[x.id] })), void 0, false, !!x.sizes && !sizes[x.id] && !ticked[x.id], x.expiry ? datePick : void 0)) }) }),
    !full && jsx(RxDCard, { label: data.status === "audit" ? "Audit" : "Handover", headline: "Confirm *PPE* Bag", ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: submitAck, disabled: busy || PPE_ITEMS_UI.some((x) => x.expiry) && !expiry, aria: busy ? "Saving" : "Confirm PPE bag" }) }),
    full && curOrders.length > 0 && jsx("div", { style: { display: "grid", gridTemplateRows: leaving ? "0fr" : "1fr", transition: "grid-template-rows 550ms ease, opacity 350ms ease, margin-top 550ms ease", opacity: leaving ? 0 : 1, marginTop: leaving ? -RXD_GAP : 0 }, children: jsx("div", { style: { minHeight: 0, overflow: leaving ? "hidden" : "visible" }, children: jsx(RxDCard, { label: `${curOrders.length} on order`, headline: "My *Orders*", corner: jsx("button", { type: "button", onClick: () => setOrdersOpen((v) => !v), "aria-label": ordersOpen ? "Close my orders" : "Open my orders", style: { width: 34, height: 34, border: 0, padding: 0, margin: 0, borderRadius: 7, backgroundColor: RXD.blue, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }, children: jsx(ordersOpen ? L_ChevronUp : L_ChevronDown, { size: 18, strokeWidth: ICON.stroke, color: RXD.white }) }), children: ordersOpen ? jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP }, children: curOrders.map((o, i) => jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, minHeight: 56, boxSizing: "border-box", padding: "8px 0", borderTop: i ? `1px solid ${RXD.pale}` : 0, fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
      jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [
        jsx("div", { style: { fontSize: 14, letterSpacing: "-0.02em", color: RXD.ink, lineHeight: 1.2 }, children: o.text }),
        jsx("div", { style: { fontSize: 12, color: o.status === "provided" ? RXD.orange : RXD.grey, marginTop: 3, lineHeight: 1.25 }, children: `${fmtDMY(parseISO(o.date))}. ${ppeStageText(o)}` })
      ] }),
      o.status === "provided" ? jsx(RxDCheck, { on: false, label: `${o.text}, received`, onToggle: () => markReceived(o) }) : jsx("button", { type: "button", onClick: () => { setDelReason(""); setAskDel(o); }, "aria-label": `Delete ${o.text}`, style: { width: 32, height: 32, border: 0, padding: 0, margin: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }, children: jsx(L_Trash2, { size: 18, strokeWidth: ICON.stroke, color: DANGER_RED }) })
    ] }, o.id)) }) : null }) }) }),
    full && jsx(RxDCard, { label: "Top Up", headline: "Need to *Replenish*", children: jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP }, children: PPE_ITEMS_UI.map((x, i) => row(x, i, !!need[x.id], () => setNeed((n) => ({ ...n, [x.id]: !n[x.id] })), outstanding.has(x.id) ? "On order" : x.expiry && expiryText ? expiryText : void 0, outstanding.has(x.id), outstanding.has(x.id) || !!x.sizes && !sizes[x.id])) }) }),
    full && jsx(RxDCard, { headline: "Ready to *Order*", ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: () => placeOrder(needItems, () => { setNeed({}); setSizes({}); }), disabled: busy || !needReady, aria: "Order PPE" }) }),
    full && histOrders.length > 0 && jsx(RxDCard, { label: "History", headline: "Order *History*", corner: jsx("button", { type: "button", onClick: () => setHistOpen((v) => !v), "aria-label": histOpen ? "Close order history" : "Open order history", style: { width: 34, height: 34, border: 0, padding: 0, margin: 0, borderRadius: 7, backgroundColor: RXD.blue, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }, children: jsx(histOpen ? L_ChevronUp : L_ChevronDown, { size: 18, strokeWidth: ICON.stroke, color: RXD.white }) }), children: histOpen ? jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP }, children: histOrders.map((o, i) => jsxs("div", { style: { minHeight: 56, boxSizing: "border-box", padding: "8px 0", borderTop: i ? `1px solid ${RXD.pale}` : 0, display: "flex", flexDirection: "column", justifyContent: "center", fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
      jsx("div", { style: { fontSize: 14, letterSpacing: "-0.02em", color: RXD.ink, lineHeight: 1.2 }, children: o.text }),
      jsx("div", { style: { fontSize: 12, color: RXD.grey, marginTop: 3, lineHeight: 1.25 }, children: `${fmtDMY(parseISO(histDate(o) || o.date))}. ${ppeStageText(o)}` })
    ] }, o.id)) }) : null }),
    askDel && jsx(DialogFrame, { buttons: [{ label: "Cancel", onClick: () => setAskDel(null) }, { label: "Delete", onClick: () => { if (!delReason) return; const o = askDel; setAskDel(null); deleteOrder(o, delReason); } }], children: [
      jsx("div", { style: DIALOG.title, children: "Delete Order" }, "t"),
      jsx("div", { style: DIALOG.text, children: `Why are you deleting ${askDel.text}?` }, "x"),
      ...["Not required", "Ordered by accident", "Sourced myself"].map((r) => jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, fontFamily: ALLER_FONT, fontSize: 14, color: RXD.ink }, children: [jsx("span", { children: r }), jsx(RxDCheck, { on: delReason === r, label: r, onToggle: () => setDelReason(r) })] }, r))
    ] })
  ] });
}

// ---- Incident reports. A team member lodges one from the First Aid tile, one question at a time. The office (T1 and T2) is alerted, reads it under Injury Reports, and one of them presses Assign to Me. ----
// Incident reports are switched off until the rebuilt version is ready: any route to them returns straight home.
function IncidentOff({ onBack }) {
  useEffect(() => { onBack(); }, []);
  return null;
}

function TelecaScreen({ company, canEdit, onChange, onBack }) {
  const t = company.teleca;
  const [draft, setDraft] = useState(null);
  const col = { display: "flex", flexDirection: "column", gap: RXD_GAP };
  const set = (k) => (v) => setDraft((d) => ({ ...d, [k]: v }));
  const save = () => { onChange({ ...company, teleca: { ...company.teleca, ...draft } }); setDraft(null); };
  return jsxs(RxDPage, { onBack, headline: "Quick\n*Contacts*", children: [
    jsx(RxDCard, { dark: true, strip: RXD.orange, noRule: true, label: "Phone System", headline: "1300 *Teleca*", }, "top"),
    draft ? jsx(RxDCard, { label: "Online Portal", headline: "Edit *Login*", children: jsxs("div", { style: col, children: [
      jsx(RxDFField, { label: "Provider", value: draft.provider || "", onChange: set("provider") }, "p"),
      jsx(RxDFField, { label: "Website", value: draft.website || "", onChange: set("website"), aria: "Website" }, "w"),
      jsx(RxDFField, { label: "Username", value: draft.username || "", onChange: set("username") }, "u"),
      jsx(RxDFField, { label: "Password", value: draft.password || "", onChange: set("password") }, "pw")
    ] }) }, "edit") : jsx(RxDCard, { label: "Online Portal", headline: "Portal *Login*", corner: canEdit ? jsx(RxDTpTile, { Icon: L_Pencil, bg: RXD.ink, onClick: () => setDraft({ provider: t.provider || "", website: t.website || "", username: t.username || "", password: t.password || "" }), aria: "Edit Teleca" }) : void 0, children: jsxs("div", { style: col, children: [
      jsx(RxDFRow, { first: true, label: "Website", value: String(t.website || "").replace(/^https?:\/\//, "").replace(/\/$/, ""), onLink: t.website ? () => window.open(t.website, "_blank", "noopener") : void 0 }, "w"),
      jsx(RxDFRow, { label: "Username", value: t.username || NOT_RECORDED, kind: t.username ? "copy" : void 0 }, "u"),
      jsx(RxDSecretRow, { label: "Password", value: t.password }, "pw")
    ] }) }, "login"),
    draft ? jsx(RxDFActions, { headline: "Save *Changes*", list: [{ label: "Cancel", onClick: () => setDraft(null) }, { label: "Save", onClick: save }] }, "act") : null
  ] });
}

function VbaScreen({ company, canEdit, onChange, onBack }) {
  const t = company.vba;
  const [draft, setDraft] = useState(null);
  const col = { display: "flex", flexDirection: "column", gap: RXD_GAP };
  const set = (k) => (v) => setDraft((d) => ({ ...d, [k]: v }));
  const save = () => { onChange({ ...company, vba: { ...company.vba, ...draft } }); setDraft(null); };
  return jsxs(RxDPage, { onBack, headline: "Quick\n*Contacts*", children: [
    jsx(RxDCard, { dark: true, strip: RXD.orange, noRule: true, label: "Victorian Building Authority", headline: "VBA *360*", }, "top"),
    draft ? jsx(RxDCard, { label: "Online Portal", headline: "Edit *Login*", children: jsxs("div", { style: col, children: [
      jsx(RxDFField, { label: "Website", value: draft.website || "", onChange: set("website"), aria: "Website" }, "w"),
      jsx(RxDFField, { label: "Username", value: draft.username || "", onChange: set("username") }, "u"),
      jsx(RxDFField, { label: "Password", value: draft.password || "", onChange: set("password") }, "pw")
    ] }) }, "edit") : jsx(RxDCard, { label: "Online Portal", headline: "Portal *Login*", corner: canEdit ? jsx(RxDTpTile, { Icon: L_Pencil, bg: RXD.ink, onClick: () => setDraft({ website: t.website || "", username: t.username || "", password: t.password || "" }), aria: "Edit VBA" }) : void 0, children: jsxs("div", { style: col, children: [
      jsx(RxDFRow, { first: true, label: "Website", value: String(t.website || "").replace(/^https?:\/\//, "").replace(/\/$/, ""), onLink: t.website ? () => window.open(t.website, "_blank", "noopener") : void 0 }, "w"),
      jsx(RxDFRow, { label: "Username", value: t.username || NOT_RECORDED, kind: t.username ? "copy" : void 0 }, "u"),
      jsx(RxDSecretRow, { label: "Password", value: t.password }, "pw")
    ] }) }, "login"),
    draft ? jsx(RxDFActions, { headline: "Save *Changes*", list: [{ label: "Cancel", onClick: () => setDraft(null) }, { label: "Save", onClick: save }] }, "act") : null
  ] });
}

async function toolsAdmin(body) {
  if (PREVIEW_BYPASS_AUTH) {
    if (body.action === "add") PREVIEW_TOOLS.push({ id: Date.now(), group: "Company Tool", item: body.item, spec: body.spec || "" });
    else if (body.action === "edit") PREVIEW_TOOLS.forEach((t) => { if (t.id === body.id) { t.item = body.item; t.spec = body.spec || ""; } });
    else if (body.action === "delete") { const i = PREVIEW_TOOLS.findIndex((t) => t.id === body.id); if (i >= 0) PREVIEW_TOOLS.splice(i, 1); }
    return sortTools({ items: PREVIEW_TOOLS.map((t) => ({ ...t })) });
  }
  const token = await getApiToken();
  const res = await fetch(`${FLEET_API_URL}/api/tools/items`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
  if (!res.ok) { let why = ""; try { why = (await res.json()).error; } catch (e) { why = ""; } throw new Error(why || "That did not save. Try again."); }
  return sortTools(await res.json());
}

var TEAM_TOOLS_GROUPS = ["Power Tools", "Hand Tools"];

async function teamToolsAdmin(body) {
  if (PREVIEW_BYPASS_AUTH) {
    if (body.action === "add") PREVIEW_TEAM_TOOLS.push({ id: Date.now(), group: body.group, item: body.item, spec: body.spec || "" });
    else if (body.action === "edit") PREVIEW_TEAM_TOOLS.forEach((t) => { if (t.id === body.id) { t.item = body.item; t.spec = body.spec || ""; } });
    else if (body.action === "delete") { const i = PREVIEW_TEAM_TOOLS.findIndex((t) => t.id === body.id); if (i >= 0) PREVIEW_TEAM_TOOLS.splice(i, 1); }
    return sortTeamTools({ items: PREVIEW_TEAM_TOOLS.map((t) => ({ ...t })) });
  }
  const token = await getApiToken();
  const res = await fetch(`${FLEET_API_URL}/api/team-tools`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
  if (!res.ok) { let why = ""; try { why = (await res.json()).error; } catch (e) { why = ""; } throw new Error(why || "That did not save. Try again."); }
  return sortTeamTools(await res.json());
}

async function toolsAdminList() {
  if (PREVIEW_BYPASS_AUTH) return sortTools({ items: PREVIEW_TOOLS.map((t) => ({ ...t })) });
  const token = await getApiToken();
  const res = await fetch(`${FLEET_API_URL}/api/tools/items`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error("Could not read the tools.");
  return sortTools(await res.json());
}

// Tools editor: the Tools tile in DFP Fleet. Add, reword and delete the tools every vehicle is checked against. Two lines a tool at most: the name, and a smaller detail line.
function ToolsEditorScreen({ onBack }) {
  const [state, setState] = useState({ status: "loading", items: [] });
  const [openId, setOpenId] = useState(null);
  const [name, setName] = useState("");
  const [spec, setSpec] = useState("");
  const [addName, setAddName] = useState("");
  const [addSpec, setAddSpec] = useState("");
  const [askDel, setAskDel] = useState(false);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let off = false;
    toolsAdminList().then((d) => { if (!off) setState({ status: "ok", items: d.items || [] }); }).catch((e) => { if (!off) setState({ status: "failed", items: [], why: e.message }); });
    return () => { off = true; };
  }, []);
  const field = { display: "block", width: "100%", boxSizing: "border-box", border: 0, outline: "none", borderRadius: 7, padding: 12, backgroundColor: "#ececea", color: RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 16, minHeight: 44 };
  const run = async (body, after) => {
    if (busy) return;
    setBusy(true);
    setMsg("");
    try {
      const d = await toolsAdmin(body);
      setState({ status: "ok", items: d.items || [] });
      if (after) after();
    } catch (e) { setMsg(e.message || "That did not save. Try again."); }
    setBusy(false);
  };
  const open = (t) => { setOpenId(t.id); setName(t.item); setSpec(t.spec || ""); setAskDel(false); setMsg(""); };
  const items = state.items;
  return jsx(RxDAccentCtx.Provider, { value: RXD_OPS_ACCENT, children: jsxs(RxDPage, { onBack, headline: "DFP\n*Tools* Editor", children: [
    state.status === "failed" && jsx(RxDTpNote, { red: true, children: state.why || "Could not read the tools." }),
    msg && jsx(RxDTpNote, { red: true, children: msg }),
    jsxs(RxDCard, { label: "New", headline: "Add a *Tool*", ruleColor: RXD.blue, children: [
      jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }, children: [
        jsx("input", { "aria-label": "Tool name", placeholder: "Tool name", maxLength: 80, value: addName, onChange: (e) => setAddName(e.target.value), style: field }),
        jsx("input", { "aria-label": "Detail, optional", placeholder: "Detail, optional", maxLength: 120, value: addSpec, onChange: (e) => setAddSpec(e.target.value), style: field })
      ] }),
      jsx("div", { style: { display: "flex", justifyContent: "flex-end", marginTop: RXD_GAP }, children: jsx(RxDSend, { onClick: () => addName.trim() && run({ action: "add", item: addName.trim(), spec: addSpec.trim() }, () => { setAddName(""); setAddSpec(""); }), disabled: busy || !addName.trim(), aria: "Add tool" }) })
    ] }),
    jsx(RxDCard, { label: `${items.length} tools`, headline: "DFP *Provided* Tools", children: jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP }, children: items.map((t, i) => jsxs("div", { style: { borderTop: i ? `1px solid ${RXD.pale}` : 0 }, children: [
      jsxs("button", { type: "button", onClick: () => openId === t.id ? setOpenId(null) : open(t), "aria-expanded": openId === t.id, "aria-label": `Edit ${t.item}`, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, width: "100%", height: 56, boxSizing: "border-box", padding: "8px 0", border: 0, background: "none", textAlign: "left", cursor: "pointer", fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
        jsxs("div", { style: { minWidth: 0, flex: "1 1 0" }, children: [
          jsx("div", { style: { fontSize: 14, letterSpacing: "-0.02em", color: RXD.ink, lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: t.item }),
          t.spec ? jsx("div", { style: { fontSize: 12, color: RXD.grey, marginTop: 3, lineHeight: 1.25, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: t.spec }) : null
        ] }),
        jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD_OPS_ACCENT.main, style: { transform: openId === t.id ? "rotate(90deg)" : "none", flexShrink: 0 } })
      ] }),
      openId === t.id && jsxs("div", { style: { paddingBottom: RXD_GAP }, children: [
        jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
          jsx("input", { "aria-label": "Tool name", maxLength: 80, value: name, onChange: (e) => setName(e.target.value), style: field }),
          jsx("input", { "aria-label": "Detail", placeholder: "Detail, optional", maxLength: 120, value: spec, onChange: (e) => setSpec(e.target.value), style: field })
        ] }),
        jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, marginTop: RXD_GAP }, children: [
          jsx(RxDTrash, { disabled: busy, armed: askDel, aria: askDel ? "Tap again to delete" : "Delete", onClick: () => askDel ? run({ action: "delete", id: t.id }, () => setOpenId(null)) : setAskDel(true) }),
          jsx(RxDSend, { onClick: () => name.trim() && run({ action: "edit", id: t.id, item: name.trim(), spec: spec.trim() }, () => setOpenId(null)), disabled: busy || !name.trim(), aria: "Save tool" })
        ] })
      ] })
    ] }, t.id)) }) })
  ] }) });
}

function TeamToolsEditorScreen({ onBack }) {
  const [state, setState] = useState({ status: "loading", items: [] });
  const [openId, setOpenId] = useState(null);
  const [name, setName] = useState("");
  const [spec, setSpec] = useState("");
  const [addName, setAddName] = useState("");
  const [addSpec, setAddSpec] = useState("");
  const [addGroup, setAddGroup] = useState(TEAM_TOOLS_GROUPS[0]);
  const [askDel, setAskDel] = useState(false);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let off = false;
    teamToolsList().then((d) => { if (!off) setState({ status: "ok", items: d.items || [] }); }).catch((e) => { if (!off) setState({ status: "failed", items: [], why: e.message }); });
    return () => { off = true; };
  }, []);
  const field = { display: "block", width: "100%", boxSizing: "border-box", border: 0, outline: "none", borderRadius: 7, padding: 12, backgroundColor: "#ececea", color: RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 16, minHeight: 44 };
  const run = async (body, after) => {
    if (busy) return;
    setBusy(true);
    setMsg("");
    try {
      const d = await teamToolsAdmin(body);
      setState({ status: "ok", items: d.items || [] });
      if (after) after();
    } catch (e) { setMsg(e.message || "That did not save. Try again."); }
    setBusy(false);
  };
  const open = (t) => { setOpenId(t.id); setName(t.item); setSpec(t.spec || ""); setAskDel(false); setMsg(""); };
  const items = state.items;
  return jsxs(RxDPage, { onBack, headline: "Team\n*Tools* Editor", children: [
    state.status === "failed" && jsx(RxDTpNote, { red: true, children: state.why || "Could not read the tools." }),
    msg && jsx(RxDTpNote, { red: true, children: msg }),
    jsxs(RxDCard, { label: "New", headline: "Add a *Tool*", children: [
      jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }, children: [
        jsxs("select", { "aria-label": "Group", value: addGroup, onChange: (e) => setAddGroup(e.target.value), style: field, children: TEAM_TOOLS_GROUPS.map((g) => jsx("option", { value: g, children: g }, g)) }),
        jsx("input", { "aria-label": "Tool name", placeholder: "Tool name", maxLength: 80, value: addName, onChange: (e) => setAddName(e.target.value), style: field }),
        jsx("input", { "aria-label": "Detail, optional", placeholder: "Detail, optional", maxLength: 120, value: addSpec, onChange: (e) => setAddSpec(e.target.value), style: field })
      ] }),
      jsx("div", { style: { display: "flex", justifyContent: "flex-end", marginTop: RXD_GAP }, children: jsx(RxDSend, { onClick: () => addName.trim() && run({ action: "add", group: addGroup, item: addName.trim(), spec: addSpec.trim() }, () => { setAddName(""); setAddSpec(""); }), disabled: busy || !addName.trim(), aria: "Add tool" }) })
    ] }),
    jsx(RxDCard, { label: `${items.length} tools`, headline: "*Assigned* Driver Tools", children: jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP }, children: items.map((t, i) => jsxs("div", { style: { borderTop: i ? `1px solid ${RXD.pale}` : 0 }, children: [
      jsxs("button", { type: "button", onClick: () => openId === t.id ? setOpenId(null) : open(t), "aria-expanded": openId === t.id, "aria-label": `Edit ${t.item}`, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, width: "100%", height: 56, boxSizing: "border-box", padding: "8px 0", border: 0, background: "none", textAlign: "left", cursor: "pointer", fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
        jsxs("div", { style: { minWidth: 0, flex: "1 1 0" }, children: [
          jsx("div", { style: { fontSize: 14, letterSpacing: "-0.02em", color: RXD.ink, lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: t.item }),
          t.spec ? jsx("div", { style: { fontSize: 12, color: RXD.grey, marginTop: 3, lineHeight: 1.25, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: t.spec }) : null
        ] }),
        jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD.orange, style: { transform: openId === t.id ? "rotate(90deg)" : "none", flexShrink: 0 } })
      ] }),
      openId === t.id && jsxs("div", { style: { paddingBottom: RXD_GAP }, children: [
        jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
          jsx("input", { "aria-label": "Tool name", maxLength: 80, value: name, onChange: (e) => setName(e.target.value), style: field }),
          jsx("input", { "aria-label": "Detail", placeholder: "Detail, optional", maxLength: 120, value: spec, onChange: (e) => setSpec(e.target.value), style: field })
        ] }),
        jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, marginTop: RXD_GAP }, children: [
          jsx(RxDTrash, { disabled: busy, armed: askDel, aria: askDel ? "Tap again to delete" : "Delete", onClick: () => askDel ? run({ action: "delete", id: t.id }, () => setOpenId(null)) : setAskDel(true) }),
          jsx(RxDSend, { onClick: () => name.trim() && run({ action: "edit", id: t.id, item: name.trim(), spec: spec.trim() }, () => setOpenId(null)), disabled: busy || !name.trim(), aria: "Save tool" })
        ] })
      ] })
    ] }, t.id)) }) })
  ] });
}

// PPE editor: the PPE tile on the Operations home screen. Add, reword and delete what goes in the PPE bag, and set the sizes a person picks from.
function PpeEditorScreen({ onBack }) {
  const [state, setState] = useState({ status: "loading", items: [] });
  const [openId, setOpenId] = useState(null);
  const [name, setName] = useState("");
  const [sizes, setSizes] = useState("");
  const [addName, setAddName] = useState("");
  const [addSizes, setAddSizes] = useState("");
  const [askDel, setAskDel] = useState(false);
  const [askReset, setAskReset] = useState(false);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const pushAudit = async () => {
    setAskReset(false);
    setBusy(true);
    setMsg("");
    try {
      if (!PREVIEW_BYPASS_AUTH) {
        const r = await profileApi("/api/ppe/audit", { method: "POST", body: "{}" });
        if (!r || !r.ok) throw new Error(r && r.error || "That did not go through. Try again.");
      }
      setMsg("Reset sent. Everyone with a bag ticks it again.");
    } catch (e) { setMsg(e.message || "That did not go through. Try again."); }
    setBusy(false);
  };
  const call = async (body) => {
    if (PREVIEW_BYPASS_AUTH) {
      const sz = String(body && body.sizes || "").split(",").map((z) => z.trim()).filter(Boolean);
      if (!body) return { items: PPE_ITEMS_UI.map((x) => ({ ...x })) };
      if (body.action === "add") PPE_ITEMS_UI.push({ id: `x${Date.now()}`, label: body.label, kind: "stock", ...sz.length ? { sizes: sz } : {} });
      else if (body.action === "edit") PPE_ITEMS_UI.forEach((x) => { if (x.id === body.id) { x.label = body.label; if (sz.length) x.sizes = sz; else delete x.sizes; } });
      else if (body.action === "delete") { const i = PPE_ITEMS_UI.findIndex((x) => x.id === body.id); if (i >= 0) PPE_ITEMS_UI.splice(i, 1); }
      return { items: PPE_ITEMS_UI.map((x) => ({ ...x })) };
    }
    const r = await profileApi("/api/ppe/items", body ? { method: "POST", body: JSON.stringify(body) } : void 0);
    if (!r || r.error || !Array.isArray(r.items)) throw new Error(r && r.error || "That did not save. Try again.");
    return r;
  };
  useEffect(() => {
    let off = false;
    call().then((d) => { if (!off) setState({ status: "ok", items: d.items }); }).catch((e) => { if (!off) setState({ status: "failed", items: [], why: e.message }); });
    return () => { off = true; };
  }, []);
  const field = { display: "block", width: "100%", boxSizing: "border-box", border: 0, outline: "none", borderRadius: 7, padding: 12, backgroundColor: "#ececea", color: RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 16, minHeight: 44 };
  const run = async (body, after) => {
    if (busy) return;
    setBusy(true);
    setMsg("");
    try {
      const d = await call(body);
      PPE_ITEMS_UI.splice(0, PPE_ITEMS_UI.length, ...d.items);
      setState({ status: "ok", items: d.items });
      if (after) after();
    } catch (e) { setMsg(e.message || "That did not save. Try again."); }
    setBusy(false);
  };
  const open = (x) => { setOpenId(x.id); setName(x.label); setSizes((x.sizes || []).join(", ")); setAskDel(false); setMsg(""); };
  const items = state.items;
  return jsxs(RxDPage, { onBack, headline: "PPE\n*Editor*", children: [
    state.status === "failed" && jsx(RxDTpNote, { red: true, children: state.why || "Could not read the PPE list." }),
    msg && jsx(RxDTpNote, { red: !msg.startsWith("Reset sent"), children: msg }),
    jsxs(RxDCard, { label: "New", headline: "Add *PPE*", ruleColor: RXD.blue, children: [
      jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }, children: [
        jsx("input", { "aria-label": "Item name", placeholder: "Item name", maxLength: 80, value: addName, onChange: (e) => setAddName(e.target.value), style: field }),
        jsx("input", { "aria-label": "Sizes, optional", placeholder: "Sizes, optional. Separate with commas", maxLength: 120, value: addSizes, onChange: (e) => setAddSizes(e.target.value), style: field })
      ] }),
      jsx("div", { style: { display: "flex", justifyContent: "flex-end", marginTop: RXD_GAP }, children: jsx(RxDSend, { onClick: () => addName.trim() && run({ action: "add", label: addName.trim(), sizes: addSizes }, () => { setAddName(""); setAddSizes(""); }), disabled: busy || !addName.trim(), aria: "Add item" }) })
    ] }),
    jsx(RxDCard, { label: `${items.length} items`, headline: "DFP *Provided* PPE", children: jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP }, children: items.map((x, i) => jsxs("div", { style: { borderTop: i ? `1px solid ${RXD.pale}` : 0 }, children: [
      jsxs("button", { type: "button", onClick: () => openId === x.id ? setOpenId(null) : open(x), "aria-expanded": openId === x.id, "aria-label": `Edit ${x.label}`, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, width: "100%", height: 56, boxSizing: "border-box", padding: "8px 0", border: 0, background: "none", textAlign: "left", cursor: "pointer", fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
        jsxs("div", { style: { minWidth: 0, flex: "1 1 0" }, children: [
          jsx("div", { style: { fontSize: 14, letterSpacing: "-0.02em", color: RXD.ink, lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: x.label }),
          x.sizes && x.sizes.length ? jsx("div", { style: { fontSize: 12, color: RXD.grey, marginTop: 3, lineHeight: 1.25, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: x.sizes.join(", ") }) : null
        ] }),
        jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD.orange, style: { transform: openId === x.id ? "rotate(90deg)" : "none", flexShrink: 0 } })
      ] }),
      openId === x.id && jsxs("div", { style: { paddingBottom: RXD_GAP }, children: [
        jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
          jsx("input", { "aria-label": "Item name", maxLength: 80, value: name, onChange: (e) => setName(e.target.value), style: field }),
          jsx("input", { "aria-label": "Sizes", placeholder: "Sizes, optional. Separate with commas", maxLength: 120, value: sizes, onChange: (e) => setSizes(e.target.value), style: field })
        ] }),
        jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, marginTop: RXD_GAP }, children: [
          jsx(RxDTrash, { disabled: busy, armed: askDel, aria: askDel ? "Tap again to delete" : "Delete", onClick: () => askDel ? run({ action: "delete", id: x.id }, () => setOpenId(null)) : setAskDel(true) }),
          jsx(RxDSend, { onClick: () => name.trim() && run({ action: "edit", id: x.id, label: name.trim(), sizes }, () => setOpenId(null)), disabled: busy || !name.trim(), aria: "Save item" })
        ] })
      ] })
    ] }, x.id)) }) }),
    jsx(RxDCard, { label: "Audit", headline: "Reset *PPE* Bags", ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: () => setAskReset(true), disabled: busy, aria: "Reset PPE bags" }) }),
    askReset && jsx(DialogFrame, { buttons: [{ label: "Cancel", onClick: () => setAskReset(false) }, { label: "Reset", onClick: pushAudit }], children: [
      jsx("div", { style: DIALOG.title, children: "Reset PPE Bags" }, "t"),
      jsx("div", { style: DIALOG.text, children: "Everyone who has had a handover has to tick their bag again." }, "x")
    ] })
  ] });
}

// The DFP Material Order Form (V2.2) is its own page, shown here inside the app so the back button still works.
function MaterialOrderScreen({ onBack, onMail }) {
  useEffect(() => {
    const got = (e) => {
      const m = e.data;
      if (e.origin !== window.location.origin || !m || m.type !== "dfp-order-pdf") return;
      window.__mxHandoff = { subject: m.subject, files: [{ name: m.name, type: "application/pdf", size: m.size, data: m.data }] };
      if (onMail) onMail();
    };
    window.addEventListener("message", got);
    return () => window.removeEventListener("message", got);
  }, []);
  return jsx(RxDPage, { onBack, headline: "Material\n*Order*", children: jsx("div", { style: { borderRadius: 14, overflow: "hidden", background: "#fff", boxShadow: "0 2px 10px rgba(0,0,0,.08)", touchAction: "pan-y" }, children: jsx("iframe", { src: "DFP-Material-Order-Form.html", title: "Material Order Form", style: { display: "block", width: "100%", height: "calc(100dvh - 260px)", minHeight: 560, border: 0, touchAction: "pan-y" } }) }) });
}

var OPS_ICONS = { staff: BsPeopleFill, partners: PartnersIcon, suppliers: SuppliersIcon };

function OperationsHome({ onPick, onBack, attention, business, tileIds, ppeWaiting = 0 }) {
  const tiles = MENU_TILES.filter((t) => tileIds.includes(t.id) && !SENIOR_ROW_TILES.some((r) => r.id === t.id) && !FIRE_SAFETY_ROW_TILES.some((r) => r.id === t.id) && !COMPLETED_ROW_TILES.some((r) => r.id === t.id) && t.id !== "injuries" && t.id !== "partners" && t.id !== "opsdocs" && t.id !== "fleet" && t.id !== "machinery" && !TOP_ROW_TILES.some((r) => r.id === t.id) && !CULTURE_ROW_TILES.some((r) => r.id === t.id) && !LICENCE_ROW_TILES.some((r) => r.id === t.id) && !BUSINESS_ROW_TILES.some((r) => r.id === t.id) && !(ACCESS.developer && DEVELOPMENT_ROW_TILES.some((r) => r.id === t.id)));
  const fireTiles = FIRE_SAFETY_ROW_TILES.filter((t) => t.id !== "firstaid" && (t.still || tileIds.includes(t.id)));
  const contactTiles = [{ id: "number1300", label: "", aria: "1300", Icon: () => jsx(TelecaLogo, { size: 45 }) }, { id: "vba", label: "", aria: "VBA", Icon: () => jsx(VbaLogo, { size: 45 }) }, { id: "samios", label: "", aria: "Samios Plumbing Supplies", Icon: () => jsx(SamiosLogo, { size: 45 }) }, { id: "harris", label: "", aria: "Harris", Icon: () => jsx(HarrisLogo, { size: 45 }) }].filter((t) => t.blank || t.still || t.id === "samios" || t.id === "harris" || t.id === "vba" || tileIds.includes(t.id));
  const fleetTiles = [{ id: "fleet", label: "Vehicles", Icon: (p) => jsx(Fleet, { ...p, accentColor: p.color }) }, { id: "machinery", label: "Machinery", Icon: Machines }].filter((t) => tileIds.includes(t.id));
  const asTile = (t, aria) => t.blank ? jsx(MenuTile, { blank: true }, t.id) : jsx(MenuTile, { tid: t.id, label: t.label, Icon: t.Icon || OPS_ICONS[t.id], iconSize: t.iconSize, still: t.still, oneLine: t.id === "staff", unavailable: t.unavailable, onClick: () => onPick(t.id), aria: aria || t.aria || t.label, badge: t.id === "teamrequests" ? attention : t.id === "ppeorders" ? ppeWaiting : 0, badgeAria: `${t.id === "ppeorders" ? ppeWaiting : attention} waiting` }, t.id);
  const nb = (list) => list.filter((el) => !(el.props && el.props.blank));
  const dk = (list) => nb(list).map((el) => jsx(MenuTile, { ...el.props, forceDark: true }, el.key));
  const opsTiles = [...SENIOR_ROW_TILES, ...tiles].filter((t) => t.id !== "teamrequests" && t.id !== "staff" && t.id !== "expenses").map((t) => asTile(t))
  opsTiles.push(jsx(MenuTile, { tid: "materialorder", label: "Material Order", Icon: (p) => jsx(L_Package, { size: 18, strokeWidth: 1.5, color: p.color }), onClick: () => onPick("materialorder"), aria: "Material Order" }, "materialorder"));
  const contactEls = contactTiles.filter((t) => !t.blank).map((t) => jsx(MenuTile, { label: t.label, Icon: t.Icon, still: t.still, onClick: () => onPick(t.id), aria: t.aria || t.label }, t.id));
  const fleetEls = [...fleetTiles.map((t) => jsx(MenuTile, { tid: t.id, label: t.label, Icon: t.Icon, onClick: () => onPick(t.id), aria: t.label }, t.id)), ...(ACCESS.senior ? [jsx(MenuTile, { tid: "teamtoolsedit", label: "*Team* Tools", labelAccent: RXD.orange, Icon: BsTools, onClick: () => onPick("teamtoolsedit"), aria: "Team Tools" }, "teamtoolsedit"), jsx(MenuTile, { tid: "toolsedit", label: "*DFP* Tools", labelAccent: RXD_OPS_ACCENT.main, Icon: BsTools, onClick: () => onPick("toolsedit"), aria: "DFP Tools" }, "toolsedit")] : [])];
  const fireEls = fireTiles.map((t) => t.id === "ppeorders" && ACCESS.senior ? jsx(MenuTile, { tid: "ppeedit", label: "", Icon: PpeBagIcon, iconSize: 45, onClick: () => onPick("ppeedit"), aria: "PPE editor" }, "ppeedit") : asTile(t));
  const padC = `${RXD_GAP}px 12px ${RXD_GAP}px`;
  return jsx(RxDAccentCtx.Provider, { value: RXD_OPS_ACCENT, children: jsxs(RxDPage, { onBack, home: true, headline: "Operations\n*Home* Screen", children: [
    jsxs("div", { style: { display: "flex", gap: 8, alignItems: "stretch" }, children: [
      jsxs("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }, children: [
        fleetEls.length > 0 && jsx("div", { style: { display: "flex" }, children: jsx(RxDCard, { label: "Fleet", headline: "DFP *Fleet*", align: "left", pad: padC, children: jsx(RxDGrid, { cols: 2, quiet: true, children: nb(fleetEls) }) }) }),
        fireEls.length > 0 && jsx("div", { style: { display: "flex", flex: "1 1 auto" }, children: jsx(RxDCard, { dark: true, label: "Stay Safe", headline: "OH&S and *Compliance*", align: "left", pad: padC, children: jsx(RxDGrid, { onGreen: true, cols: 2, quiet: true, children: nb(fireEls) }) }) })
      ] }),
      jsxs("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }, children: [
        jsx("div", { style: { display: "flex" }, children: jsx(RxDCard, { dark: true, label: "Shortcuts", headline: "Quick *Contacts*", align: "right", pad: padC, children: jsx(RxDGrid, { onGreen: true, cols: 2, quiet: true, children: contactEls }) }) }),
        jsx("div", { style: { display: "flex", flex: "1 1 auto" }, children: jsx(RxDCard, { label: "Network", headline: "*Operations*", align: "right", pad: padC, children: jsx(RxDGrid, { cols: 2, quiet: true, children: nb(opsTiles) }) }) })
      ] })
    ] })
  ] }) });
}

Object.assign(RSV, { serviceEntries, entryDocs, isServiceDoc, serviceFileName, extraFileName, asPdfName, toPdf, fleetHay, repairFileName, SVC_DOC_LABEL, REPAIR_DOC_LABEL, VICROADS_REGO_CHECK, MaterialOrderScreen, FleetList, FleetFinance, FleetDetail, ppeSimCall, PpeScreen, IncidentOff, TelecaScreen, VbaScreen, ToolsEditorScreen, TeamToolsEditorScreen, PpeEditorScreen, OperationsHome });
