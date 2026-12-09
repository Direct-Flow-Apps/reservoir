// sinajee-Quality-2026.12.09-v3
// log sinajee-Quality-2026.12.09-v3: Quality: details screen reads AroFlo (client, address, labour, status), To Invoice card removed
// log sinajee-Quality-2026.12.09-v2: Quality: job details screen reworked, audit and skip at top, refresh tile removed
// log sinajee-Quality-2026.12.09-v1: Quality: Audit a Job list as cards with job details screen, Add By Job Number at top
// log sinajee-Quality-2026.12.03-v1: Weir speed: folder counts out, no refetch on click, 30 second refresh, Pull Out Photos right click, After Hours Emails, Quality opens without a sweep, sample data left out of live builds
// Quality: audits, AroFlo sweep, To Invoice
import { createPortal as rxCreatePortal } from "react-dom";
import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, Fragment } from "react";
import { ArrowUpDown as L_Sort, RefreshCw as L_Refresh, ShieldAlert as L_ShieldAlert, ShieldCheck as L_ShieldCheck, LockOpen as L_LockOpen, FolderPlus as L_FolderPlus, FolderOutput as L_FolderOut, CheckCheck as L_CheckCheck, MailX as L_MailX, Folder as L_Folder, FolderOpen as L_FolderOpen, HardDrive as L_HardDrive, File as L_File, Send as L_SendPlane, Reply as L_Reply, ReplyAll as L_ReplyAll, Forward as L_Forward, FolderInput as L_FolderInput, Archive as L_Archive, ArchiveRestore as L_ArchiveRestore, Settings as L_Cog, Flag as L_Flag, Tag as L_Tag, Contact as L_Contact, Camera as L_Camera, Download as L_Download, ChevronUp as L_ChevronUp, ChevronDown as L_ChevronDown, Check as L_Check, ChevronsUpDown as L_ChevronsUpDown, ChevronsDown as L_ChevronsDown, ChevronsLeft as L_ChevronsLeft, ChevronsRight as L_ChevronsRight, ChevronsUp as L_ChevronsUp, Search as L_Search, CloudUpload as L_CloudUpload, FolderCheck as L_FolderCheck, CalendarDays as L_CalendarDays, Clock as L_Clock, Zap as L_Zap, ExternalLink as L_ExternalLink, ReceiptText as L_ReceiptText, FileText as L_FileText, ListTodo as L_ListTodo, SquarePlus as L_SquarePlus, Share2 as L_Share2, Upload as L_Upload, Volume2 as L_Volume2, Pause as L_Pause, Square as L_Stop, Play as L_Play, ChevronLeft as L_ChevronLeft, ChevronRight as L_ChevronRight, BellOff as L_BellOff, StickyNote as L_StickyNote, FlagOff as L_FlagOff, Plus as L_Plus, Paperclip as L_Paperclip, Save as L_Save, Bold as L_Bold, Link2 as L_Link2, Pencil as L_Pencil, Trash2 as L_Trash2, LogOut as L_LogOut, Menu as L_Menu, Minus as L_Minus, X as L_X, Italic as L_Italic, Underline as L_Underline, Strikethrough as L_Strike, List as L_List, ListOrdered as L_ListOrdered, IndentIncrease as L_IndentIn, IndentDecrease as L_IndentOut, Palette as L_Palette, Highlighter as L_Highlighter, AlignLeft as L_AlignL, AlignCenter as L_AlignC, AlignRight as L_AlignR, RemoveFormatting as L_ClearFmt, Sparkles as L_Sparkles, Blocks as L_Blocks, Shovel as L_Shovel, FlaskConical as L_Flask, Box as L_Box } from "lucide-react";
import { ACCESS, ALLER_FONT, DANGER_RED, DIALOG, DialogFrame, RXD, RXD_GAP, RXD_SHADOW, RxDCard, RxDPage, RxDTpNote, RxDTpTile, inputStyle, jsx, jsxs, profileApi, useDesktop } from "./sinajee-Core.jsx";
import { RSV } from "./sinajee-Core.jsx";




function qcStamp(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d)) return "";
  const day = d.toLocaleDateString("en-AU", { timeZone: "Australia/Melbourne", day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, ".");
  const t = d.toLocaleTimeString("en-AU", { timeZone: "Australia/Melbourne", hour: "numeric", minute: "2-digit", hour12: true }).replace(/\s/g, "").toLowerCase();
  return `${day} ${t}`;
}

// Saved addresses from before the fix are AroFlo order (postcode, state, suburb, street). Shown as street, suburb, state, postcode.
function qcAddr(a) { return String(a || "").replace(/^(\d{4}),\s*([A-Za-z]{2,3}),\s*([^,]+),\s*(.+)$/, "$4, $3, $2, $1"); }

function qcPosition() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) { resolve(null); return; }
    navigator.geolocation.getCurrentPosition((p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }), () => resolve(null), { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 });
  });
}

function QualityScreen({ onBack }) {
  const wideQc = useDesktop();
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState("");
  const [skip, setSkip] = useState(null);
  const [openId, setOpenId] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailBusy, setDetailBusy] = useState(false);
  const [view, setView] = useState(null);
  const [qcStage, setQcStage] = useState("Fit Off");
  const [qcRange, setQcRange] = useState("Last 30 Days");
  const [num, setNum] = useState("");
  const [addErr, setAddErr] = useState("");
  const load = (fresh) => {
    setBusy("sweep");
    return profileApi("/api/quality/jobs" + (fresh ? "?refresh=1" : "")).then((j) => { if (j && j.ok) { setData(j); setErr(""); } else setErr(String(j && j.error || "Quality could not be read.")); }).catch((e) => setErr(String(e && e.message || "Quality could not be read.").slice(0, 200))).then(() => setBusy(""));
  };
  useEffect(() => { load(false); }, []);
  useEffect(() => {
    setDetail(null);
    if (!openId) return;
    let live = true;
    setDetailBusy(true);
    profileApi("/api/quality/detail?id=" + encodeURIComponent(openId)).then((d) => { if (live) setDetail(d && d.ok ? d : { ok: false, notes: (d && Array.isArray(d.notes) && d.notes.length ? d.notes : [String(d && d.error || "AroFlo could not be read.")]) }); }).catch((e) => { if (live) setDetail({ ok: false, notes: [String(e && e.message || e)] }); }).finally(() => { if (live) setDetailBusy(false); });
    return () => { live = false; };
  }, [openId]);
  const act = (path, body, id) => {
    if (busy && busy !== "sweep") return Promise.resolve();
    setBusy(id || "act");
    return profileApi(path, { method: "POST", body: JSON.stringify(body) }).then((j) => { if (!j || !j.ok) setErr(String(j && j.error || "That did not go through.")); else setErr(""); }).catch((e) => setErr(String(e && e.message || "That did not go through.").slice(0, 200))).then(() => load(false));
  };
  const start = async (job) => {
    if (busy && busy !== "sweep") return;
    setBusy(job.id);
    const pos = await qcPosition();
    setBusy("");
    act("/api/quality/start", { id: job.id, ...(pos || {}) }, job.id);
  };
  const add = () => {
    const n = num.trim().replace(/^JN/i, "");
    if (!n) return;
    setAddErr("");
    setBusy("add");
    profileApi("/api/quality/add", { method: "POST", body: JSON.stringify({ number: n }) }).then((j) => { if (j && j.ok) setNum(""); else setAddErr(String(j && j.error || "That did not go through.")); }).catch((e) => setAddErr(String(e && e.message || "That did not go through.").slice(0, 200))).then(() => load(false));
  };
  const jobs = data ? data.jobs : [];
  const by = (st) => jobs.filter((j) => j.status === st);
  const waiting = by("waiting"), drafts = by("drafting"), recheck = by("recheck"), rectify = by("rectify");
  const lists = {
    waiting: { label: "AroFlo", headline: "To *Invoice*", rows: waiting, empty: "Nothing waiting." },
    drafts: { label: "Control", headline: "Drafts In *Progress*", rows: drafts, empty: "No audits started." },
    recheck: { label: "Control", headline: "Awaiting *Recheck*", rows: recheck, empty: "Nothing waiting for recheck." },
    rectify: { label: "Control", headline: "Rectifications *Open*", rows: rectify, empty: "No rectifications open." }
  };
  const small = { fontSize: 12, color: RXD.grey, lineHeight: 1.25, marginTop: 3, overflowWrap: "anywhere" };
  const widget = (key, title, count, dark) => jsxs("button", { type: "button", onClick: () => setView(key), "aria-label": `${title}, ${count}`, style: { flex: "1 1 0", minWidth: 0, minHeight: 150, margin: 0, padding: 16, boxSizing: "border-box", borderRadius: 7, border: 0, cursor: "pointer", textAlign: "left", display: "flex", flexDirection: "column", justifyContent: "space-between", backgroundColor: dark ? RXD.ink : RXD.white, color: dark ? RXD.white : RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, boxShadow: RXD_SHADOW }, children: [
    jsx("div", { style: { fontSize: 13, letterSpacing: "0.04em", color: dark ? RXD.pale : RXD.grey }, children: title }),
    jsx("div", { style: { fontSize: 64, lineHeight: 1, letterSpacing: "-0.04em", color: count > 0 ? RXD.orange : dark ? RXD.pale : RXD.grey }, children: data ? count : "" })
  ] }, key);
  const sweepLog = data && data.sweep && data.sweep.steps ? data.sweep : null;
  const jobTitle = (j) => `${j.id} - ${qcAddr(j.address) || j.name || ""}`;
  const statusLabel = { waiting: "Waiting To Audit", drafting: "Draft In Progress", recheck: "Awaiting Recheck", rectify: "Rectification Open", skipped: "Not Audited" };
  const openJob = openId ? jobs.find((x) => x.id === openId) : null;
  const addCard = jsxs(RxDCard, { label: "AroFlo", headline: "Add By *Job Number*", children: [
    jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
      jsx("input", { "aria-label": "AroFlo job number", inputMode: "numeric", maxLength: 20, placeholder: "AroFlo job number", value: num, onChange: (e) => setNum(e.target.value.slice(0, 20)), onKeyDown: (e) => { if (e.key === "Enter") add(); }, style: { ...inputStyle, flexGrow: 1, minWidth: 0 } }),
      jsx(RxDTpTile, { Icon: L_Plus, bg: RXD.orange, onClick: add, disabled: !!busy || !num.trim(), aria: "Add this job" })
    ] }),
    addErr ? jsx("div", { style: { ...small, color: DANGER_RED }, children: addErr }) : null
  ] });
  const skipDialog = skip ? jsx(DialogFrame, { buttons: [{ label: "Cancel", onClick: () => setSkip(null) }, { label: "Skip", onClick: () => { const j = skip; setSkip(null); setOpenId(null); act("/api/quality/skip", { id: j.id }, j.id); } }], children: [
    jsx("div", { style: DIALOG.title, children: "Skip Audit" }),
    jsx("div", { style: DIALOG.text, children: `Skip job ${skip.id}? It is recorded as Not Audited.` })
  ] }) : null;
  if (openJob) {
    const j = openJob;
    const row = (label, value) => value ? jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2, padding: "8px 0", borderTop: `1px solid ${RXD.pale}`, fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
      jsx("span", { style: { fontSize: 12, color: RXD.grey }, children: label }),
      jsx("span", { style: { fontSize: 15, color: RXD.ink, overflowWrap: "anywhere" }, children: value })
    ] }, label) : null;
    const d = detail && detail.ok ? detail : null;
    const dm = (iso) => { const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}.${m[2]}.${m[1]}` : ""; };
    const lab = d && d.labour ? d.labour : null;
    const rows = [
      row("Task Name", d ? d.taskName : (detailBusy ? "Reading AroFlo" : j.name)),
      !detailBusy && detail && detail.notes && detail.notes.length ? row("AroFlo Said", detail.notes.join(" ")) : null,
      row("Job Number", j.id),
      row("Client", d ? d.client : (detailBusy ? "Reading AroFlo" : "Not available from AroFlo")),
      row("Status", d ? d.aroStatus : (detailBusy ? "Reading AroFlo" : "Not available from AroFlo")),
      row("Audit Status", statusLabel[j.status] || j.status),
      row("Last Labour By", d && d.lastLabour ? `${d.lastLabour.who} on ${dm(d.lastLabour.when)}` : (d ? "No labour entered" : detailBusy ? "Reading AroFlo" : "Not available from AroFlo")),
      row("Moved To Invoice By", d && d.statusBy ? `${d.statusBy.who}${d.statusBy.when ? ` on ${dm(d.statusBy.when)}` : ""}` : (d ? "Not available from AroFlo" : detailBusy ? "Reading AroFlo" : "")),
      row("Found In AroFlo", j.found_at ? `${qcStamp(j.found_at)}${j.source === "manual" ? " (added by number)" : ""}` : ""),
      row("Audit Started", j.started_at ? `${qcStamp(j.started_at)}${j.started_by ? ` by ${j.started_by}` : ""}` : "")
    ].filter(Boolean);
    const waiting = detailBusy ? "Reading AroFlo" : "Not available from AroFlo";
    const labourRows = !d ? [row("Team Member", waiting), row("Total Labour", waiting)].filter(Boolean) : !lab ? [row("Total Labour", "Not available from AroFlo")] : lab.length === 0 ? [row("Team Member", "No labour entered"), row("Total Labour", "No labour entered")] : [
      row("Team Member", lab.map((g) => g.who).join(", ")),
      row("Total Labour", `${d.totalHours} hours, ${lab.length} ${lab.length === 1 ? "person" : "people"}`),
      ...lab.map((g) => jsxs("div", { style: { padding: "8px 0", borderTop: `1px solid ${RXD.pale}`, fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
        jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 12, fontSize: 15, color: RXD.ink }, children: [jsx("span", { children: g.who }), jsx("span", { children: `${g.hours} hours` })] }),
        ...g.entries.map((e, i) => jsx("div", { style: { fontSize: 12, color: RXD.grey, marginTop: 2 }, children: [dm(e.day), e.start && e.end ? `${e.start} to ${e.end}` : "", e.hours !== null && e.hours !== undefined ? `${e.hours} hours` : ""].filter(Boolean).join(", ") }, i))
      ] }, g.who))
    ];
    return jsxs(RxDPage, { onBack: () => setOpenId(null), headline: "Quality\n*Control*", children: [
      err && jsx(RxDTpNote, { red: true, children: err }, "err"),
      jsx(RxDCard, { dark: true, noRule: true, pad: "12px 18px", children: jsx("div", { style: { fontFamily: ALLER_FONT, fontWeight: 400, WebkitFontSmoothing: "antialiased", MozOsxFontSmoothing: "grayscale", fontSize: 13, letterSpacing: "-0.02em", color: RXD.white, lineHeight: 1.2, overflowWrap: "anywhere" }, children: qcAddr((d && d.address) || j.address) || j.name || "" }) }),
      j.status === "waiting" ? jsx(RxDCard, { label: "Control", headline: "Audit Or *Skip*", children: jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12, fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
        jsx(RxDTpTile, { Icon: L_Play, bg: RXD.orange, onClick: async () => { await start(j); setOpenId(null); }, disabled: !!busy && busy !== "sweep", aria: `Start audit on job ${j.id}` }),
        jsx("span", { style: { fontSize: 13, color: RXD.ink, flexGrow: 1 }, children: "Start The Audit" }),
        jsx("span", { style: { fontSize: 13, color: RXD.ink }, children: "Skip" }),
        jsx(RxDTpTile, { Icon: L_X, bg: RXD.ink, onClick: () => setSkip(j), disabled: !!busy && busy !== "sweep", aria: `Skip job ${j.id}` })
      ] }) }) : null,
      jsx(RxDCard, { label: "AroFlo", headline: "Job *Details*", children: jsx("div", { style: { marginTop: -RXD_GAP / 2 }, children: [...rows, ...labourRows] }) }),
      skipDialog
    ] });
  }
  if (view && lists[view]) {
    const L = lists[view];
    return jsxs(RxDPage, { onBack: () => setView(null), headline: "Quality\n*Control*", children: [
      err && jsx(RxDTpNote, { red: true, children: err }, "err"),
      view === "waiting" ? addCard : null,
      L.rows.length === 0 ? jsx(RxDCard, { label: L.label, headline: L.headline, children: jsx("div", { style: small, children: L.empty }) }) : null,
      ...L.rows.map((j) => jsx(RxDCard, { noRule: true, pad: "14px 18px", onClick: () => setOpenId(j.id), children: jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12, fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
        jsx("div", { style: { flexGrow: 1, minWidth: 0, fontSize: 13, letterSpacing: "-0.02em", color: RXD.ink, lineHeight: 1.15, overflowWrap: "anywhere" }, children: jobTitle(j) }),
        jsx(RxDTpTile, { Icon: L_ChevronRight, bg: RXD.ink, onClick: () => setOpenId(j.id), aria: `Open job ${j.id}` })
      ] }) }, j.id))
    ] });
  }
  const chip = (on, label, onClick) => jsx("button", { type: "button", onClick, "aria-pressed": on, style: { height: 34, borderRadius: 7, border: 0, padding: "0 14px", margin: 0, backgroundColor: on ? RXD.orange : RXD.pale, color: on ? RXD.white : RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 13, cursor: "pointer" }, children: label }, label);
  const stat = (title, sub, value, orange) => jsxs("div", { style: { flex: "1 1 0", minWidth: 0, padding: "14px 0", fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
    jsx("div", { style: { fontSize: 13, color: RXD.grey }, children: title }),
    jsx("div", { style: { fontSize: 44, lineHeight: 1.1, letterSpacing: "-0.04em", color: orange ? RXD.orange : RXD.ink, margin: "4px 0" }, children: value }),
    jsx("div", { style: { fontSize: 12, color: RXD.grey }, children: sub })
  ] });
  const th = { textAlign: "left", fontSize: 12, color: RXD.grey, fontWeight: 400, padding: "6px 8px 6px 0" };
  const td = { fontSize: 15, color: RXD.ink, padding: "9px 8px 9px 0", borderTop: `1px solid ${RXD.pale}` };
  return jsxs(RxDPage, { home: wideQc, headline: "Quality\n*Control*", children: [
    err && jsx(RxDTpNote, { red: true, children: err }, "err"),
    jsxs("div", { style: { display: "flex", gap: 8 }, children: [widget("waiting", "Audit a Job", waiting.length, false), widget("drafts", "Continue a Saved Job", drafts.length, true), widget("rectify", "Rectification Jobs", rectify.length + recheck.length, false)] }),
    jsxs(RxDCard, { label: "Team Quality", headline: "Scores *Overview*", children: [
      jsx("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }, children: [["Rough In"], ["Fit Off"], ["Appliances"]].map(([l]) => chip(qcStage === l, l, () => setQcStage(l))).concat([jsx("div", { key: "sp", style: { width: 16 } })], [["All Dates"], ["Last 30 Days"]].map(([l]) => chip(qcRange === l, l, () => setQcRange(l)))) }),
      jsxs("div", { style: { display: "flex", gap: 24 }, children: [stat("Workmanship / 100", "2 completed audits", "90.0%"), stat("Cleanliness / 100", "Our installation mess only", "100.0%"), stat("Rectifications Open", `${recheck.length} ready for verification`, String(rectify.length + recheck.length), true)] }),
      jsx("div", { style: small, children: "Sample scores until audits are completed." })
    ] }),
    jsxs("div", { style: { display: "flex", gap: 8, alignItems: "stretch" }, children: [
      jsx("div", { style: { flex: "3 1 0", minWidth: 0, display: "flex" }, children: jsx(RxDCard, { align: "left", label: qcStage, headline: "Team *Leaderboard*", children: jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
        jsx("thead", { children: jsxs("tr", { children: [jsx("th", { style: th, children: "Rank" }), jsx("th", { style: th, children: "Technician" }), jsx("th", { style: th, children: "Workmanship" }), jsx("th", { style: th, children: "Audits" })] }) }),
        jsx("tbody", { children: [["1", "Mark", "90.0%", "2"], ["", "Chad", "N/A", "0"], ["", "Hamish", "N/A", "0"], ["", "Sam", "N/A", "0"]].map((r, i) => jsx("tr", { children: r.map((c, k) => jsx("td", { style: td, children: c || "-" }, k)) }, i)) })
      ] }) }) }),
      jsx("div", { style: { flex: "2 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }, children: [
        jsxs(RxDCard, { label: "Needs Attention", headline: `${recheck.length} Ready To *Verify*`, children: [
          jsx("div", { style: { fontFamily: ALLER_FONT, fontSize: 13, color: RXD.grey, marginBottom: 6 }, children: "Repeated faults" }),
          jsx("div", { style: { fontFamily: ALLER_FONT, fontSize: 15, color: RXD.ink }, children: "Waste or trap loose, 2 jobs" })
        ] }, "na"),
        jsxs(RxDCard, { label: "Rectification Jobs", headline: "*Stages*", children: [
          jsx("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [["To Rectify", rectify.length], ["In Progress", 0], ["Awaiting Site Recheck", recheck.length], ["Verified Complete", 0]].map(([l, n]) => chip(false, `${l} (${n})`, () => setView(l === "Awaiting Site Recheck" ? "recheck" : "rectify"))) })
        ] }, "st")
      ] })
    ] }),
    sweepLog && ACCESS.developer ? jsxs(RxDCard, { label: "Last Sweep", headline: qcStamp(sweepLog.at) || "Not *Yet Run*", children: [
      jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: sweepLog.steps.map((s, i) => jsx("div", { style: small, children: s }, i)) }),
      data && data.hidden ? jsx("div", { style: small, children: `${data.hidden} older To Invoice ${data.hidden === 1 ? "job is" : "jobs are"} kept out of the list. Add one by its job number.` }) : null
    ] }) : null
  ] });
}

Object.assign(RSV, { QualityScreen });
