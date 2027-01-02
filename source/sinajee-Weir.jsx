// sinajee-Weir-2027.01.02-v1
// log sinajee-Weir-2027.01.02-v1: Reservoir Central reads Reservoir everywhere
// log sinajee-Weir-2027.01.01-v1: Reservoir renamed Reservoir Central, On-Site renamed Reservoir Frontline, Central logo in the top bar
// log sinajee-Weir-2026.12.31-v2: Old Weir mail: all old Weir mail code moved from sinajee-Core into its own section at the bottom of Reservoir Core; Startup: cache clear and date picker moved into Reservoir Core
// log sinajee-Weir-2026.12.31-v1: Old home screens removed: the Team Home Screen and the Personal Home file are deleted, a computer now opens the Email Box, and unused old code and the sample receipt are gone
// log sinajee-Weir-2026.12.30-v4: Components: the shared tools for Boardroom, Finance, Workplace Culture, Sinajee and Business Phone moved into the Reservoir core, so no component takes anything from Sinajee Core
// log sinajee-Weir-2026.12.30-v3: Operations: the AroFlo connection and the business partners list moved into the Reservoir core, so Operations takes nothing from Sinajee Core
// log sinajee-Weir-2026.12.30-v2: Team Requests: one tile on Workplace Culture for everything the team sends the office, replacing Leave, with bank, super and profile changes moved in from the old screens; Removed: App Details, Team Bank, Team Super, Team Profile, OHS, Injuries and Injury Report screens and their code
// log sinajee-Weir-2026.12.30-v1: Core split: Reservoir Core holds the new app and sinajee-Core the current one; Old tests removed: the AroFlo screens, Xero Probe and Link Test are deleted
// log sinajee-Weir-2026.12.28-v1: Weir removed from the left menu: the Weir entry, its footer item and its right click menu are gone from the current Reservoir; My Email on the phone moved into the phone component; Bell removed: the notifications bell in the top right of the current Reservoir screens is gone; Material Order: saving the order PDF only saves it and no longer opens Weir
// log sinajee-Weir-2026.12.27-v1: Dev List removed: the Dev List menu item and all the code behind it are deleted; Administration removed: the Administration label and icon are deleted from the side menu; Sign out: the sign out button and its code are in Part 1 of the core with a sign out icon next to Updates in the top bar on desktop and phone; Sinajee Wall: Sandbox and Development are tiles on the Sinajee Wall in the Little Black Dress style; Contract screen: rowOf and buttonStyle are imported again so the Contract screen and Choose Photo no longer crash; Payslip landscape: the Back button imports its icon again; Weir reply menu: the removed Send to Xero and Process remittance entries are deleted
// log sinajee-Weir-2026.12.26-v2: Access levels: One table of Access0 to Access3 in the core and the Worker, and every screen and server check names only the lowest level it needs, the Entra roles Access0 to Access3 replace T1 to T3 and stored levels are renamed to match; Sub accesses: Every component is gated only at its door, the access checks inside the components are removed; Action buttons: Delete, View, Repeat and Manual are global icon buttons with the line weight from the style sheet, replacing the copies in Finance and Workplace Culture; End of Month planned date: The Choose a planned date and Set planned date on every bill buttons and their functions are removed; Function tiles: The core shows the Dashboard tile and five places, a place with no icon, label or function shows blank, and the placeholder tiles are removed from every component; Dashboard Template: It opens for Access0 only
// log sinajee-Weir-2026.12.26-v1: One hover colour: every hover in the Little Black Dress style sheets uses Hover (Grey D8); Quality accent: Quality is DFP Orange; White values: the seven typed white values in the Little Black Dress style sheet point at Snowball; No fallback colours: the Little Black Dress menu accent has no fallback colour; Menu: the Little Black Dress menu shows Operations, Quality, Support, The Boardroom, Workplace Culture and Finance, with Sinajee and Dashboard Template under More; Staff avatars: the nine staff avatars are SVG files in the icon library with a DFP Dark Gray outline; Sinajee logo: the Sinajee logo is its own SVG file; Core Part 1: Part 1 of the core holds only Little Black Dress code and the old Reservoir items moved to Part 2; The Boardroom: the Business department is now The Boardroom in the Little Black Dress and its task list is stored as The Boardroom; Task List header: the workspace task card header reads Task List; OneDrive screen: the OneDrive screen and its menu item are removed, and Weir still saves attachments to OneDrive
// log sinajee-Weir-2026.12.23-v1: The Hub in the core with Guides and SOPs, Handbook removed, Expectations a policy, edit icons, Add A Property removed, Available status, calendar tile gap
// log sinajee-Weir-2026.12.18-v1: Updates reset: only Update Now and midnight reload, 30 second component list check drives the Updates tile badge, Worker push setting removed
// log sinajee-Weir-2026.12.17-v1: Weir shows own mailbox tile inside Reservoir
// log sinajee-Weir-2026.12.14-v4: Fiskil Test button in Need Help card, Copy Log and Save As Text File on the Microsoft Log
// log sinajee-Weir-2026.12.14-v3: Weir mailbox tiles always show; Microsoft refusals recorded with a Microsoft Log; Recycled Water swoosh blue
// log sinajee-Weir-2026.12.14-v2: Weir copy email address works, tax office left out of due today and end of week
// log sinajee-Weir-2026.12.14-v1: Timesheet new days use company hours; Weir Add Note in email options; dashboard tiles fixed size
// log sinajee-Weir-2026.12.11-v2: Weir pictures cached and capped, counts asked once, old bundles pruned, unused code removed
// log sinajee-Weir-2026.12.11-v1: Weir compose: select all works in new, reply and forward windows
// log sinajee-Weir-2026.12.10-v1: Weir: importance flag shows red when on; replies to emaildelivery@console.com.au go to the other Geelong Commercial contact
// log sinajee-Weir-2026.12.09-v6: Weir email frame: pictures keep their set height so spacer pictures no longer stretch long emails
// log sinajee-Weir-2026.12.09-v5: Weir signature avatar blocked by the email frame, blob pictures now allowed
// log sinajee-Weir-2026.12.09-v4: Weir replaces the Plumbhaus signature banner with the sender avatar
// log sinajee-Weir-2026.12.09-v3: Weir hides inline pictures in emails from Plumbhaus so the signature banner is gone and the avatar shows
// log sinajee-Weir-2026.12.09-v2: Weir hides inline pictures in emails from Plumbhaus so the signature banner is gone and the avatar shows
// log sinajee-Weir-2026.12.09-v1: Weir move to mailbox button removed; supplier invoices and credits lines show Invoice or Credit after the supplier name
// log sinajee-Weir-2026.12.08-v4: Weir signature name, phone and title 9.5pt; Supplier Invoices and Credits title
// log sinajee-Weir-2026.12.08-v3: Weir: manual Xero and Xero plus AroFlo buttons removed; desktop bell in header
// log sinajee-Weir-2026.12.08-v2: Weir: swipe left on the app shows Note in place of Move
// log sinajee-Weir-2026.12.08-v1: Christmas signature: closure line, banner picture at 58 high, 30 gap, cell 64
// log sinajee-Weir-2026.12.07-v1: Material Order PDF to Weir, vertical scroll lock
// log sinajee-Weir-2026.12.04-v1: Mailbox tiles show the inbox total again
// log sinajee-Weir-2026.12.03-v3: Weir speed: folder counts out, no refetch on click, 30 second refresh, Pull Out Photos right click, After Hours Emails, Quality opens without a sweep, sample data left out of live builds
// log sinajee-Weir-2026.12.03-v2: Weir: every email in an inbox, 40 elsewhere; reading pane shows text first with pictures loading after
// log sinajee-Weir-2026.12.03-v1: Weir: no attachment size or number limit, bundle can read window.RSV_API for Sandbox
// log sinajee-Weir-2026.12.02-v8: Weir: 100 emails per page so small mailboxes show no Show more; Worker w413 loads inline images in parallel for faster reply and forward
// log sinajee-Weir-2026.12.02-v7: Weir desktop search: red cross replaces magnifier while a search is active, stops search
// log sinajee-Weir-2026.12.02-v6: Weir search: red cross replaces magnifier while a search is active, stops search
// log sinajee-Weir-2026.12.02-v5: Weir Send applies the writing corrections and sends
// log sinajee-Weir-2026.12.02-v4: Weir email view: text wraps inside the email, shrink never below 0.73
// log sinajee-Weir-2026.12.02-v3: WeirFix keeps each line's answer; search status on two lines
// log sinajee-Weir-2026.12.02-v2: Bundle named Reservoir-date-vN, update check follows
// Weir Mail: mail API, shell, list, reading pane, compose, EmailBox
// CURRENT RESERVOIR. Old Reservoir code waiting to move into the Little Black Dress core and then be deleted from here. Nothing new is written in this file.
import { createPortal as rxCreatePortal } from "react-dom";
import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, Fragment } from "react";
import { ArrowUpDown as L_Sort, RefreshCw as L_Refresh, ShieldAlert as L_ShieldAlert, ShieldCheck as L_ShieldCheck, LockOpen as L_LockOpen, FolderPlus as L_FolderPlus, FolderOutput as L_FolderOut, CheckCheck as L_CheckCheck, MailX as L_MailX, Folder as L_Folder, FolderOpen as L_FolderOpen, HardDrive as L_HardDrive, File as L_File, Send as L_SendPlane, Reply as L_Reply, ReplyAll as L_ReplyAll, Forward as L_Forward, FolderInput as L_FolderInput, Archive as L_Archive, ArchiveRestore as L_ArchiveRestore, Settings as L_Cog, Flag as L_Flag, Tag as L_Tag, Contact as L_Contact, Camera as L_Camera, Download as L_Download, ChevronUp as L_ChevronUp, ChevronDown as L_ChevronDown, Check as L_Check, ChevronsUpDown as L_ChevronsUpDown, ChevronsDown as L_ChevronsDown, ChevronsLeft as L_ChevronsLeft, ChevronsRight as L_ChevronsRight, ChevronsUp as L_ChevronsUp, Search as L_Search, CloudUpload as L_CloudUpload, FolderCheck as L_FolderCheck, CalendarDays as L_CalendarDays, Clock as L_Clock, Zap as L_Zap, ExternalLink as L_ExternalLink, ReceiptText as L_ReceiptText, FileText as L_FileText, ListTodo as L_ListTodo, SquarePlus as L_SquarePlus, Share2 as L_Share2, Upload as L_Upload, Volume2 as L_Volume2, Pause as L_Pause, Square as L_Stop, Play as L_Play, ChevronLeft as L_ChevronLeft, ChevronRight as L_ChevronRight, BellOff as L_BellOff, StickyNote as L_StickyNote, FlagOff as L_FlagOff, Plus as L_Plus, Paperclip as L_Paperclip, Save as L_Save, Bold as L_Bold, Link2 as L_Link2, SquarePen as L_SquarePen, Trash2 as L_Trash2, LogOut as L_LogOut, Menu as L_Menu, Minus as L_Minus, X as L_X, Italic as L_Italic, Underline as L_Underline, Strikethrough as L_Strike, List as L_List, ListOrdered as L_ListOrdered, IndentIncrease as L_IndentIn, IndentDecrease as L_IndentOut, Palette as L_Palette, Highlighter as L_Highlighter, AlignLeft as L_AlignL, AlignCenter as L_AlignC, AlignRight as L_AlignR, RemoveFormatting as L_ClearFmt, Sparkles as L_Sparkles, Blocks as L_Blocks, Shovel as L_Shovel, FlaskConical as L_Flask, Box as L_Box } from "lucide-react";
import { hasAccess, ALLER_FONT, APP_VERSION, C, DANGER_RED, FLEET_API_URL, ICON, MAIL_ME, PREVIEW_BYPASS_AUTH, PUSH_B64, SEED_USER_NAME, SIGNED_IN_AS, TYPE, getApiToken, jsx, jsxs, mailApi, mailPhotos, profileApi, pushRegistration, pushSupported, rsvFront, rsvStart, useDesktop, weirUpdateNow, arofloApi, mxLoadImg } from "./Reservoir Core.jsx";
import { BsArchiveI, BsArrowRepeatI, BsAt, BsCopy, BsDraftI, BsEnvelope, BsEnvelopeOpen, BsFolderI, BsInboxI, BsPaperclip, BsPencilSquare, BsPersonAdd, BsReply, BsSearch, BsSend, BsSendI, BsShieldExclI, BsShieldFillCheck, BsTrash3, BsTrashI, CARD_GAP, DEV_GREEN, DIALOG, DialogFrame, ICON_BG_STYLE, L_AroA, MAIL_LABELS, MX_IMG_RE, MX_URGENT_BG, MxFileIcon, MxThumb, OneDriveLogo, PUSH_MODE_LABELS, RXD, SCREEN_COL, WEIRFIX_LOGO, mxFitRef, useChrome } from "./Reservoir Core.jsx";
import { fmtPhone } from "./Reservoir Core.jsx";
import { RSV } from "./Reservoir Core.jsx";




// After a contact is saved or its photo changes, every remembered picture for it is dropped and every picture on screen asks again.
function mxPhotoRefresh(owner, cid, emails) {
  for (const k of Object.keys(mailPhotos)) { if (k === owner + ":" + cid || (emails || []).some((e) => k === "s:" + e)) delete mailPhotos[k]; }
  window.dispatchEvent(new Event("mx-logo"));
}

var MX_DRAG = {};

// Gets a short-lived web link for an attachment ready, so it can be dragged out of the window into another program.
function mxPrepDrag(box, msg, a) {
  const k = `${msg}:${a.id}`;
  const cur = MX_DRAG[k];
  if (cur && (cur.busy || cur.exp > Date.now() + 20000)) return;
  MX_DRAG[k] = { busy: true, exp: 0 };
  (async () => {
    try {
      const token = await getApiToken();
      const res = await fetch(`${FLEET_API_URL}/api/mail/attlink?id=${encodeURIComponent(box)}&msg=${encodeURIComponent(msg)}&att=${encodeURIComponent(a.id)}&n=${encodeURIComponent(a.name || "attachment")}`, { headers: { Authorization: `Bearer ${token}` } });
      const j = await res.json();
      if (!j || !j.url) { delete MX_DRAG[k]; return; }
      const mime = a.contentType || a.type || "application/octet-stream";
      MX_DRAG[k] = { url: j.url, mime, exp: Date.now() + 110000 };
      // The real file is fetched ahead too, so a web page drop zone (AroFlo in the browser) gets an actual file, not a link.
      if (!(Number(a.size) > 15000000)) {
        try { const fr = await fetch(j.url); if (fr.ok) { const bl = await fr.blob(); if (MX_DRAG[k]) MX_DRAG[k].file = new File([bl], String(a.name || "attachment"), { type: mime }); } else if (MX_DRAG[k]) MX_DRAG[k].why = "the file link answered " + fr.status; } catch (e2) { if (MX_DRAG[k]) MX_DRAG[k].why = "the file could not be fetched (" + String(e2 && e2.message || e2).slice(0, 80) + ")"; }
      }
    } catch (e) { delete MX_DRAG[k]; }
  })();
}

// Switched off for now. Set to true to show the Send to AroFlo icon again.
var MX_AROFLO_SEND = false;

async function mxAttFile(box, msg, a) {
  const token = await getApiToken();
  const res = await fetch(`${FLEET_API_URL}/api/mail/attlink?id=${encodeURIComponent(box)}&msg=${encodeURIComponent(msg)}&att=${encodeURIComponent(a.id)}&n=${encodeURIComponent(a.name || "attachment")}`, { headers: { Authorization: `Bearer ${token}` } });
  const j = await res.json();
  if (!j || !j.url) throw new Error("The attachment link could not be made.");
  const fr = await fetch(j.url);
  if (!fr.ok) throw new Error("The attachment could not be fetched.");
  const bl = await fr.blob();
  return new File([bl], String(a.name || "attachment"), { type: a.contentType || a.type || bl.type || "application/octet-stream" });
}

function MxAroFloSend({ box, msgId, atts, onClose }) {
  const [num, setNum] = useState("");
  const [sel, setSel] = useState(() => atts.map((a) => a.id));
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState("");
  const [bad, setBad] = useState(false);
  const [done, setDone] = useState(false);
  const [job, setJob] = useState(null);
  const many = atts.length > 1;
  const find = async () => {
    const n = num.trim();
    if (!n || busy) return;
    setBusy(true); setBad(false); setOut("Finding the task");
    try {
      const pm = /^p\s*(\d+)$/i.exec(n);
      const j = await arofloApi.job(pm ? pm[1] : n, pm ? "/projects" : "");
      if (!j || j.ok === false || !j.id) { setBad(true); setOut(pm ? "AroFlo has no project " + pm[1] : "AroFlo has no task " + n); } else { setJob(j); setOut(""); }
    } catch (e) { setBad(true); setOut(String(e && e.message || e).slice(0, 160)); }
    setBusy(false);
  };
  const go = async () => {
    if (!job) return find();
    const n = num.trim();
    if (busy) return;
    const chosen = atts.filter((a) => sel.includes(a.id));
    if (chosen.length === 0) return;
    setBusy(true); setBad(false); setOut("Sending");
    try {
      let sent = 0;
      const failed = [];
      const why = [];
      for (let i = 0; i < chosen.length; i++) {
        setOut(`Sending ${i + 1} of ${chosen.length}`);
        try {
          const f = await mxAttFile(box, msgId, chosen[i]);
          const r = await arofloApi.pushFile(job.collection, job.id, f);
          if (r && r.ok) sent++; else { failed.push(chosen[i].name); const at = (r && r.attempts || []).filter((x) => x.label !== "options").slice(-3).map((x) => `${x.label} ${x.status} ${String(x.body || "").slice(0, 70)}`).join(" | "); why.push(`${chosen[i].name}: ${at || "AroFlo gave no answer"} (${Math.round(f.size / 1024)} KB)`); }
        } catch (e) { failed.push(chosen[i].name); why.push(`${chosen[i].name}: ${String(e && e.message || e).slice(0, 120)}`); }
      }
      setBusy(false);
      if (failed.length === 0) { setDone(true); setOut(`Sent ${sent} to ${job.number || n}`); }
      else { setBad(true); setOut(`Sent ${sent} of ${chosen.length}. ${why.join("  ")}`); }
    } catch (e) { setBad(true); setOut(String(e && e.message || e).slice(0, 160)); setBusy(false); }
  };
  const buttons = done ? [{ label: "Close", onClick: onClose }] : [{ label: "Cancel", onClick: onClose }, { label: job ? "Send" : "Find", onClick: go, disabled: busy || !num.trim() || (!!job && sel.length === 0) }];
  return jsx("div", { style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 60 }, children: jsxs(DialogFrame, { buttons, children: [
    jsx("span", { style: { fontSize: TYPE.body, fontWeight: 700, color: C.text }, children: "Send to AroFlo" }),
    !done && jsx("input", { type: "text", inputMode: "text", autoFocus: true, value: num, placeholder: "Task number, or P739 for a project", onChange: (e) => { setNum(e.target.value); setJob(null); setOut(""); }, onKeyDown: (e) => { if (e.key === "Enter") go(); }, style: { boxSizing: "border-box", width: "100%", height: 44, padding: "0 12px", fontSize: 16, fontFamily: ALLER_FONT, border: `1px solid ${RXD.pale}`, borderRadius: 7, outline: "none", color: RXD.ink, backgroundColor: "#fff" } }),
    !done && job && jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2, padding: "8px 10px", borderRadius: 7, backgroundColor: "#F6F3F1", fontSize: 13, color: RXD.ink, lineHeight: 1.35 }, children: [
      jsx("span", { style: { fontWeight: 700 }, children: [job.number || num.trim(), job.taskName].filter(Boolean).join("  ") }),
      job.client ? jsx("span", { children: job.client }) : null,
      job.address ? jsx("span", { children: job.address }) : null,
      job.description ? jsx("span", { style: { opacity: 0.8 }, children: job.description }) : null
    ] }),
    !done && job && many && jsx("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: atts.map((a) => jsxs("label", { style: { display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 14, color: RXD.ink, minWidth: 0 }, children: [
      jsx("input", { type: "checkbox", checked: sel.includes(a.id), onChange: () => setSel((c) => c.includes(a.id) ? c.filter((x) => x !== a.id) : [...c, a.id]), style: { width: 18, height: 18, margin: 0, flexShrink: 0, accentColor: "#F36C34" } }),
      jsx("span", { style: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 }, children: a.name })
    ] }, a.id)) }),
    out ? jsx("span", { style: { fontSize: 13, color: bad ? DANGER_RED : RXD.ink, lineHeight: 1.35 }, children: out }) : null
  ] }) });
}

function MxCatManager({ box, onClose }) {
  const [list, setList] = useState(null);
  const [name, setName] = useState("");
  const [color, setColor] = useState(7);
  const [pick, setPick] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const load = () => mailApi.categories(box).then((r) => { if (r && r.ok) setList(r.categories || []); else setErr((r && r.error) || "The categories could not be loaded."); }).catch((e) => setErr(String(e && e.message || e).slice(0, 160)));
  useEffect(() => { load(); }, [box]);
  const idx = (c) => { const n = /^preset(\d+)$/.exec(String(c || "")); return n ? Number(n[1]) : -1; };
  const run = async (name2, payload) => { setBusy(true); setErr(""); try { const r = await mailApi.act(name2, { id: box, ...payload }); if (r && r.ok === false) setErr(r.error || "That did not save."); else { await load(); window.dispatchEvent(new CustomEvent("mx-catsrefresh")); } } catch (e) { setErr(String(e && e.message || e).slice(0, 160)); } setBusy(false); };
  const grid = (cur, onPick) => jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8, padding: "8px 0" }, children: MX_PRESET.map((hex, n) => jsx("button", { type: "button", "aria-label": "Colour " + (n + 1), onClick: () => onPick(n), style: { height: 30, borderRadius: 6, border: cur === n ? "3px solid " + RXD.ink : "1px solid " + RXD.pale, backgroundColor: hex, cursor: "pointer", padding: 0 } }, n)) });
  const add = () => { const n = name.trim(); if (!n || busy) return; run("catadd", { name: n, color: "preset" + color }).then(() => setName("")); };
  return jsx("div", { style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 60 }, children: jsxs(DialogFrame, { scroll: true, buttons: [{ label: "Close", onClick: onClose }], children: [
    jsx("span", { style: { fontSize: TYPE.body, fontWeight: 700, color: C.text }, children: "Categories" }),
    list === null && !err ? jsx("span", { style: { fontSize: 13, color: RXD.ink }, children: "Loading" }) : null,
    list && list.length === 0 ? jsx("span", { style: { fontSize: 13, color: RXD.ink }, children: "No categories yet." }) : null,
    list && list.map((c) => jsxs("div", { children: [
      jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0 }, children: [
        jsx("button", { type: "button", "aria-label": "Change colour of " + c.name, onClick: () => setPick(pick === c.id ? null : c.id), style: { width: 26, height: 26, borderRadius: 6, border: "1px solid " + RXD.pale, backgroundColor: MX_PRESET[idx(c.color)] || "#636363", cursor: "pointer", padding: 0, flexShrink: 0 } }),
        jsx("span", { style: { flexGrow: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontSize: 15, color: RXD.ink }, children: c.name }),
        jsx("button", { type: "button", "aria-label": "Delete " + c.name, disabled: busy, onClick: () => run("catdel", { catid: c.id }), style: { width: 36, height: 36, border: 0, background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }, children: jsx(BsTrash3, { size: 18, color: DANGER_RED }) })
      ] }),
      pick === c.id ? grid(idx(c.color), (n) => { setPick(null); run("catcolor", { catid: c.id, color: "preset" + n }); }) : null
    ] }, c.id)),
    jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, borderTop: "1px solid " + RXD.pale, paddingTop: 12 }, children: [
      jsx("button", { type: "button", "aria-label": "New category colour", onClick: () => setPick(pick === "new" ? null : "new"), style: { width: 26, height: 26, borderRadius: 6, border: "1px solid " + RXD.pale, backgroundColor: MX_PRESET[color], cursor: "pointer", padding: 0, flexShrink: 0 } }),
      jsx("input", { type: "text", value: name, placeholder: "New category", maxLength: 40, onChange: (e) => setName(e.target.value), onKeyDown: (e) => { if (e.key === "Enter") add(); }, style: { boxSizing: "border-box", flexGrow: 1, minWidth: 0, height: 40, padding: "0 10px", fontSize: 16, fontFamily: ALLER_FONT, border: "1px solid " + RXD.pale, borderRadius: 7, outline: "none" } }),
      jsx("button", { type: "button", "aria-label": "Add category", disabled: busy || !name.trim(), onClick: add, style: { width: 40, height: 40, borderRadius: 7, border: "1px solid " + RXD.pale, background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, opacity: !name.trim() ? 0.4 : 1 }, children: jsx(L_Plus, { size: 18, color: RXD.orange }) })
    ] }),
    pick === "new" ? grid(color, (n) => { setColor(n); setPick(null); }) : null,
    err ? jsx("span", { style: { fontSize: 13, color: DANGER_RED, lineHeight: 1.35 }, children: err }) : null
  ] }) });
}

function mxCatClearBtn(has, onClear, small) {
  if (!has) return null;
  return jsxs("button", { key: "clear", type: "button", onClick: onClear, style: { display: "flex", alignItems: "center", gap: small ? 8 : 10, width: "100%", height: small ? 38 : 42, padding: small ? "0 12px" : "0 10px", margin: 0, border: 0, borderTop: "1px solid rgba(0,0,0,0.08)", borderRadius: 0, backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, fontSize: small ? 14 : 15, textAlign: "left", cursor: "pointer" }, children: [jsx(L_X, { size: 18, strokeWidth: ICON.stroke }), "Clear categories"] });
}

function mxCatManageBtn(after, small) {
  return jsxs("button", { key: "manage", type: "button", onClick: () => { if (after) after(); window.dispatchEvent(new CustomEvent("mx-catmgr")); }, style: { display: "flex", alignItems: "center", gap: small ? 8 : 10, width: "100%", height: small ? 38 : 42, padding: small ? "0 12px" : "0 10px", margin: 0, border: 0, borderTop: "1px solid rgba(0,0,0,0.08)", borderRadius: 0, backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, fontSize: small ? 14 : 15, textAlign: "left", cursor: "pointer" }, children: [jsx(L_SquarePen, { size: 18, strokeWidth: ICON.stroke }), "Manage categories"] });
}

function mailSize(n) {
  return n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
}

var MAIL_ADDRESS = { tayler: "tayler@directflow.com.au", jobs: "dfpjobs@directflow.com.au", maintenance: "maintenance@directflow.com.au", accounts: "accounts@directflow.com.au" };

// The email body in a locked frame: no scripts, nothing sent out except the pictures the email itself carries, links open in a new tab.
function mailFrameDoc(html, hidePics, pic) {
  if (hidePics) {
    try {
      const d = new DOMParser().parseFromString(String(html || ""), "text/html");
      const imgs = Array.from(d.querySelectorAll("img"));
      imgs.forEach((im, i) => { if (i === 0 && pic) { im.setAttribute("src", pic); im.removeAttribute("srcset"); im.removeAttribute("width"); im.removeAttribute("height"); im.setAttribute("data-av", "1"); } else im.remove(); });
      html = d.body ? d.body.innerHTML : html;
    } catch (e) { /* the style rule below still hides the pictures */ }
  }
  const csp = "default-src 'none'; img-src https: http: data: blob:; style-src 'unsafe-inline'; font-src https: data:";
  return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${csp}"><meta name="viewport" content="width=device-width, initial-scale=1"><base target="_blank"><style>html,body{margin:0;padding:0;background:#fff;color:#222;font-family:-apple-system,Segoe UI,Arial,sans-serif;font-size:15px;line-height:1.4;overflow-wrap:anywhere;word-break:break-word;-webkit-text-size-adjust:100%;text-size-adjust:100%}img{max-width:100%!important}body *{max-width:100%!important;min-width:0!important;box-sizing:border-box;white-space:normal!important}table{table-layout:auto;width:auto!important}td,th{white-space:normal!important}pre,pre *{white-space:pre-wrap!important}${hidePics ? "img:not([data-av]){display:none!important}img[data-av]{width:46px!important;height:46px!important;border-radius:10px;object-fit:contain;display:block}" : ""}</style></head><body><div style="padding:18px;box-sizing:border-box">${html}</div></body></html>`;
}

// Mailbox. Its own look, not the Reservoir block style: soft red, rounded cards, circle buttons. Every call to mailApi and every rule stays as it was.
var MX = { red: "#F36C34", red2: "#F8905F", deep: "#C9531F", ink: "#434343", grey: "#7A706A", line: "#F8E8DF", shadow: "none" };
// The mailbox tiles are part of the screen. The last good list is kept on this device (one list per person), so a failed count call can never take them away.
var mxBoxKey = () => "rsvMailBoxes_" + String((MAIL_ME && (MAIL_ME.email || MAIL_ME.fullName || MAIL_ME.name)) || "").toLowerCase();
var mxBoxesLoad = () => { try { const v = JSON.parse(localStorage.getItem(mxBoxKey()) || "null"); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
var mxBoxesSave = (list) => { try { if (list && list.length) localStorage.setItem(mxBoxKey(), JSON.stringify(list)); } catch (e) { /* storage is only a convenience */ } };
// A mailbox whose count failed keeps the last counts it had; the tile stays.
var mxBoxesMerge = (old, fresh) => fresh.map((b) => { if (!b.error) return b; const o = (old || []).find((x) => x.id === b.id); return o && !o.error ? { ...b, unread: o.unread, total: o.total } : b; });

// Teleca voicemail emails: the caller's number in the subject shows as the contact's name. The match is on digits only, so any way a number is stored finds the same contact.
var MX_VM = { map: null, loading: false, subs: [] };

function mxVmKey(v) { let d = String(v || "").replace(/\D/g, ""); if (d.startsWith("61") && d.length === 11) d = "0" + d.slice(2); else if (d.length === 9 && !d.startsWith("0")) d = "0" + d; return d; }

function mxIsVm(addr, subject) { return /@([\w-]+\.)*teleca\.[a-z.]+$/i.test(String(addr || "").trim()) || /^\s*(re:\s*|fw:\s*|fwd:\s*)?voice\s*mail\b/i.test(String(subject || "")); }

function mxVmLoad(box) {
  if (MX_VM.map || MX_VM.loading) return;
  MX_VM.loading = true;
  mailApi.contactList(box).then((r) => {
    const m = {};
    ((r && r.contacts) || []).forEach((c) => { if (!c.name) return; (c.phones || [c.phone]).forEach((n) => { const k = mxVmKey(n); if (k.length >= 8 && !m[k]) m[k] = c.name; }); });
    MX_VM.map = m; MX_VM.loading = false; MX_VM.subs.forEach((f) => f());
  }).catch(() => { MX_VM.loading = false; });
}

function mxVmSubject(subject, addr) {
  if (!mxIsVm(addr, subject) || !MX_VM.map) return subject;
  return String(subject).replace(/^(\s*voicemail from\s+)(\+?[\d\s()]{6,}?)(\s*-\s*\d+:\d+.*|\s*)$/i, (all, a, num, rest) => { const n = MX_VM.map[mxVmKey(num)]; return n ? a + n + rest : all; });
}

function useMxVm(addr, subject, box) {
  const [, tick] = useState(0);
  const need = mxIsVm(addr, subject);
  useEffect(() => {
    if (!need) return void 0;
    const f = () => tick((n) => n + 1);
    MX_VM.subs.push(f);
    mxVmLoad(box);
    return () => { MX_VM.subs = MX_VM.subs.filter((x) => x !== f); };
  }, [need, box]);
  return need ? mxVmSubject(subject, addr) : subject;
}

// Who a sender is: the saved contact for an email address. One contact list is read for each mailbox and shared by every row and Reading pane, so the contact's name shows in place of the address. mxConReset makes every lookup read the list again, after a contact is saved.
var MX_CON = { maps: {}, loading: {}, subs: [] };

function mxConLoad(box) {
  if (MX_CON.maps[box] || MX_CON.loading[box]) return;
  MX_CON.loading[box] = true;
  mailApi.contactList(box).then((r) => {
    const m = {};
    ((r && r.contacts) || []).forEach((c) => { if (!c.name) return; (c.emails || []).forEach((e) => { const k = String(e || "").trim().toLowerCase(); if (k && !m[k]) m[k] = c; }); });
    MX_CON.maps[box] = m; MX_CON.loading[box] = false; MX_CON.subs.forEach((f) => f());
  }).catch(() => { MX_CON.loading[box] = false; });
}

function mxConReset() { MX_CON.maps = {}; MX_CON.loading = {}; MX_CON.subs.forEach((f) => f()); }

function useMxContact(addr, box) {
  const [, tick] = useState(0);
  useEffect(() => { const f = () => tick((n) => n + 1); MX_CON.subs.push(f); return () => { MX_CON.subs = MX_CON.subs.filter((x) => x !== f); }; }, []);
  useEffect(() => { if (box && !MX_CON.maps[box]) mxConLoad(box); });
  const m = MX_CON.maps[box];
  return (m && m[String(addr || "").trim().toLowerCase()]) || null;
}

// Copies text to the clipboard. The browser's own copy is tried first; if it is refused (Safari does this in web apps) a hidden text box and the older copy command do it, inside the same click.
function mxCopy(text) {
  const old = () => { try { const t = document.createElement("textarea"); t.value = text; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;top:0;left:0;opacity:0;"; document.body.appendChild(t); t.focus(); t.select(); t.setSelectionRange(0, text.length); const ok = document.execCommand("copy"); t.remove(); return ok; } catch (e) { return false; } };
  if (old()) return;
  try { const pr = navigator.clipboard && navigator.clipboard.writeText(text); if (pr && pr.catch) pr.catch(() => {}); } catch (e) { /* nothing left to try */ }
}

// Right click on a sender: copy the address, and for someone who is not a contact, make them one.
function MxSenderMenu({ x, y, addr, known, onNew, onClose }) {
  const btn = { display: "flex", alignItems: "center", justifyContent: "flex-start", gap: 10, width: "100%", textAlign: "left", border: 0, margin: 0, padding: "8px 12px", borderRadius: 8, backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, fontSize: 13, cursor: "pointer" };
  const item = (t, fn, I) => jsxs("button", { type: "button", role: "menuitem", onClick: () => { onClose(); fn(); }, style: btn, onMouseEnter: (e) => { e.currentTarget.style.backgroundColor = "#EBEBEB"; }, onMouseLeave: (e) => { e.currentTarget.style.backgroundColor = "transparent"; }, children: [jsx(I, { size: 18, strokeWidth: ICON.stroke, color: MX.ink, style: { flexShrink: 0 } }), jsx("span", { children: t })] }, t);
  const rows = [item("Copy email address", () => mxCopy(addr), BsCopy), !onNew ? null : item(known ? "Edit contact" : "Create contact from email", onNew, BsPersonAdd)].filter(Boolean);
  return jsx("div", { onClick: onClose, onContextMenu: (e) => { e.preventDefault(); onClose(); }, style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 60 }, children: jsx("div", { role: "menu", ref: mxFitRef, onClick: (e) => e.stopPropagation(), style: { position: "fixed", left: Math.min(x, window.innerWidth - 230), top: Math.min(y, window.innerHeight - 120), width: 216, boxSizing: "border-box", padding: 6, borderRadius: 12, backgroundColor: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,0.22)" }, children: rows }) });
}

// The voicemail pill reads "VM <voicemail name> - Caller ID: <who called>". The voicemail name is in the email body, and the caller is the contact's name when the number is saved, else the number.
function mxVmLabel(body, subject) {
  const text = String(body || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
  const nm = /Voicemail name:\s*([A-Za-z][A-Za-z &]*?)\s*(?:Caller ID|Kind Regards|$)/i.exec(text);
  const who = /^\s*(?:re:\s*|fw:\s*|fwd:\s*)?voicemail from\s+(.+?)\s*(?:-\s*\d+:\d+.*)?$/i.exec(String(subject || ""));
  return ["VM", nm ? nm[1].trim() : "", who ? "- From: " + who[1].trim() : ""].filter(Boolean).join(" ");
}

function mxVmDur(subject) {
  const m = /-\s*(\d+):(\d{2})\s*$/.exec(String(subject || ""));
  return m ? String(m[1]).padStart(2, "0") + ":" + m[2] : "";
}

// A contact started from an email: the name, company and phone are read from the sender's name, the signature and the web address, and shown in the card with an orange border because they are only a guess.
function mxGuessFromMail(res, addr) {
  const out = { name: "", company: "", phone: "" };
  try {
    const html = String(res && res.html ? res.body : "");
    const doc = new DOMParser().parseFromString(html || "<div></div>", "text/html");
    let text = html ? (doc.body.innerText || doc.body.textContent || "") : String(res && res.body || "");
    if (html) { doc.querySelectorAll("br,p,div,tr,li").forEach((n) => n.append("\n")); text = doc.body.textContent || ""; }
    let lines = text.replace(/ /g, " ").split(/\r?\n/).map((l) => l.replace(/\s+/g, " ").trim());
    const cut = lines.findIndex((l) => /^(from|sent|on .+ wrote|-+ ?original message)/i.test(l) || /^>/.test(l));
    if (cut > 0) lines = lines.slice(0, cut);
    lines = lines.filter(Boolean).slice(-30);
    const local = String(addr || "").split("@")[0], dom = String(addr || "").split("@")[1] || "";
    const label = dom.split(".")[0].toLowerCase();
    const fromName = res && res.from && res.from.name && res.from.name !== addr ? res.from.name : "";
    if (fromName) out.name = fromName;
    else {
      const si = lines.findIndex((l) => /^(kind regards|regards|best regards|warm regards|thanks|thank you|cheers|many thanks|sincerely)[,.!]?$/i.test(l));
      const cand = si >= 0 ? lines[si + 1] : "";
      if (cand && /^[A-Za-z][A-Za-z'’-]+( [A-Za-z][A-Za-z'’-]+){0,3}$/.test(cand)) out.name = cand;
      else if (/^[A-Za-z]+([._-][A-Za-z]+)*$/.test(local) && !/^(info|admin|accounts|sales|office|enquiries|noreply|no-reply|reception|orders|service|support)$/i.test(local)) out.name = local.split(/[._-]/).map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(" ");
    }
    const ph = /(?:\+?61[\s-]?|0)[2-478](?:[\s-]?\d){8}|1[38]00(?:[\s-]?\d){6}|\b13(?:[\s-]?\d){4}\b/g;
    const found = [];
    lines.forEach((l) => { (l.match(ph) || []).forEach((n) => found.push(n)); });
    const digits = (n) => n.replace(/\D/g, "");
    const mob = found.find((n) => /^(04|614)/.test(digits(n)));
    const pick = mob || found[0];
    if (pick) out.phone = fmtPhone(pick.trim());
    const generic = /^(gmail|outlook|hotmail|yahoo|icloud|bigpond|live|msn|me|optusnet|tpg|iinet)$/i.test(label);
    if (label && !generic) {
      const hit = lines.find((l) => l.length <= 40 && !/@|https?:|www\./i.test(l) && !new RegExp(ph.source).test(l) && l.toLowerCase().replace(/[^a-z0-9]/g, "").includes(label));
      out.company = hit ? hit.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9.)&]+$/g, "") : label[0].toUpperCase() + label.slice(1);
    }
  } catch (e) { /* nothing is guessed */ }
  return out;
}

function mxViewable(a) { const t = String(a && a.type || "").toLowerCase(); return t === "application/pdf" || t.startsWith("image/") || /\.(pdf|png|jpe?g|gif|webp|heic)$/i.test(String(a && a.name || "")); }

// The voicemail card: the normal attachment pill at twice the width, play icon on the left (no tile), download on the right, a thin bar along the bottom while it plays.
function MxVmCard({ box, msgId, a, label, dur, setErr }) {
  const au = useRef(null);
  const [state, setState] = useState("idle");
  const [pct, setPct] = useState(0);
  useEffect(() => () => { try { if (au.current) { au.current.pause(); URL.revokeObjectURL(au.current.src); } } catch (e) { } }, []);
  const toggle = async () => {
    setErr("");
    try {
      if (au.current) { if (au.current.paused) { await au.current.play(); } else { au.current.pause(); au.current.currentTime = 0; setState("idle"); setPct(0); } return; }
      setState("loading");
      const blob = await mailApi.attachmentBlob(box, msgId, a);
      const el = new Audio(URL.createObjectURL(new Blob([blob], { type: "audio/wav" })));
      au.current = el;
      el.onplay = () => setState("play");
      el.onpause = () => setState("pause");
      el.onended = () => { setState("idle"); setPct(0); el.currentTime = 0; };
      el.ontimeupdate = () => setPct(el.duration ? Math.min(100, el.currentTime / el.duration * 100) : 0);
      await el.play();
    } catch (e) { setState("idle"); setErr("The voicemail could not be played."); }
  };
  const Ic = state === "play" ? L_Stop : L_Play;
  const BLUE = "#629CCE";
  return jsxs("div", { style: { position: "relative", display: "flex", alignItems: "center", flex: "0 0 auto", width: 320, maxWidth: "100%", minWidth: 0, boxSizing: "border-box", borderRadius: 10, backgroundColor: "transparent", overflow: "hidden", fontFamily: MX_FONT, color: MX.ink, userSelect: "none", WebkitUserSelect: "none", WebkitTouchCallout: "none" }, onContextMenu: (e) => e.preventDefault(), onDragStart: (e) => e.preventDefault(), children: [
    jsxs("button", { type: "button", "aria-label": state === "play" ? "Stop voicemail" : "Play voicemail", onClick: toggle, style: { display: "flex", alignItems: "center", gap: 8, flexGrow: 1, minWidth: 0, boxSizing: "border-box", margin: 0, padding: "6px 4px 6px 8px", border: 0, backgroundColor: "transparent", textAlign: "left", cursor: "pointer", fontFamily: MX_FONT, color: MX.ink, opacity: state === "loading" ? 0.5 : 1 }, children: [
      jsx(Ic, { size: 20, strokeWidth: ICON.stroke, color: BLUE, fill: BLUE, style: { flexShrink: 0 } }),
      jsxs("div", { style: { flexGrow: 0, minWidth: 0 }, children: [jsx("div", { style: { fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: label || a.name }), jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, marginTop: 3 }, children: [jsx("span", { style: { fontSize: 10.5, color: MX.grey, flexShrink: 0 }, children: dur || "" }), jsx("div", { style: { flexGrow: 1, height: 3, borderRadius: 2, backgroundColor: "rgba(98,156,206,0.30)", overflow: "hidden" }, children: jsx("div", { style: { height: "100%", width: pct + "%", backgroundColor: BLUE, transition: "width 0.25s linear" } }) })] })] })
    ] }),
  ] });
}

var MX_FONT = "-apple-system, 'SF Pro Text', 'Helvetica Neue', Inter, Arial, sans-serif";

var MX_PRESET = ["#E74856", "#F7630C", "#8E562E", "#FFB900", "#10893E", "#00B7C3", "#847545", "#0078D4", "#8764B8", "#C30052", "#6E8CA8", "#2D4A6B", "#8A8A8A", "#4A4A4A", "#1F1F1F", "#A4262C", "#CA5010", "#603D1F", "#986F0B", "#0B6A0B", "#007A7C", "#4D4429", "#004E8C", "#5C2E91", "#8A1F4E"];

function mxCatMap(list) { const m = {}; (list || []).forEach((c) => { const n = /^preset(\d+)$/.exec(String(c.color || "")); m[c.name] = n && MX_PRESET[Number(n[1])] || "#636363"; }); return m; }

function mxTime(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return "";
  const mel = (x, o) => x.toLocaleString("en-AU", { timeZone: "Australia/Melbourne", ...o });
  const day = (x) => mel(x, { year: "numeric", month: "numeric", day: "numeric" });
  if (day(d) === day(new Date())) return mel(d, { hour: "numeric", minute: "2-digit", hour12: true }).replace(/\s/g, " ").toLowerCase();
  return mel(d, { weekday: "short" }) + " " + mel(d, { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, ".") + ", " + mel(d, { hour: "numeric", minute: "2-digit", hour12: true }).replace(/\s/g, " ").toLowerCase();
}

// The list shows only the time for today's emails and the plain date for anything older.
function mxRowDate(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return "";
  const mel = (x, o) => x.toLocaleString("en-AU", { timeZone: "Australia/Melbourne", ...o });
  const day = (x) => mel(x, { year: "numeric", month: "numeric", day: "numeric" });
  if (day(d) === day(new Date())) return mel(d, { hour: "numeric", minute: "2-digit", hour12: true }).replace(/\s/g, " ").toLowerCase();
  return mel(d, { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, ".");
}

function mxStamp(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return "";
  const mel = (o) => d.toLocaleString("en-AU", { timeZone: "Australia/Melbourne", ...o });
  return mel({ day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, ".") + " " + mel({ hour: "numeric", minute: "2-digit", hour12: true }).replace(/\s/g, " ").toLowerCase();
}

function mxDayLabel(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return "Earlier";
  const mel = (x, o) => x.toLocaleString("en-AU", { timeZone: "Australia/Melbourne", ...o });
  const key = (x) => mel(x, { year: "numeric", month: "numeric", day: "numeric" });
  if (key(d) === key(new Date())) return "Today";
  if (key(d) === key(new Date(Date.now() - 86400000))) return "Yesterday";
  return mel(d, { weekday: "short" }) + " " + mel(d, { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, ".");
}

var DFP_STAFF_AVATAR = "data:image/png;base64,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";

var DFP_AROFLO_AVATAR = "data:image/png;base64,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";

var MX_ICON_AVATARS = [
"data:image/png;base64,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",
"data:image/png;base64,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",
"data:image/png;base64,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",
"data:image/png;base64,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",
"data:image/png;base64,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",
"data:image/png;base64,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",
"data:image/png;base64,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",
"data:image/png;base64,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",
"data:image/png;base64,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",
"data:image/png;base64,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",
"data:image/png;base64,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",
"data:image/png;base64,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",
"data:image/png;base64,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"
];

var MX_POO_AVATAR = "data:image/png;base64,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";

var mxUnknownIcon = () => { try { return localStorage.getItem("mxUnknownIcon") || ""; } catch (e) { return ""; } };

var mxSetUnknownIcon = (v) => { try { if (v) localStorage.setItem("mxUnknownIcon", v); else localStorage.removeItem("mxUnknownIcon"); } catch (e) {} try { window.dispatchEvent(new Event("mx-unknown-icon")); } catch (e) {} };

var MX_EMOJI_ALL = ["😀grinning face", "😁grinning face with smiling eyes", "😂face with tears of joy", "😃smiling face with open mouth", "😄smiling face with open mouth and smiling eyes", "😅smiling face with open mouth and cold sweat", "😆smiling face with open mouth and tightly-closed eyes", "😇smiling face with halo", "😈smiling face with horns", "😉winking face", "😊smiling face with smiling eyes", "😋face savouring delicious food", "😌relieved face", "😍smiling face with heart-shaped eyes", "😎smiling face with sunglasses", "😏smirking face", "😐neutral face", "😑expressionless face", "😒unamused face", "😓face with cold sweat", "😔pensive face", "😕confused face", "😖confounded face", "😗kissing face", "😘face throwing a kiss", "😙kissing face with smiling eyes", "😚kissing face with closed eyes", "😛face with stuck-out tongue", "😜face with stuck-out tongue and winking eye", "😝face with stuck-out tongue and tightly-closed eyes", "😞disappointed face", "😟worried face", "😠angry face", "😡pouting face", "😢crying face", "😣persevering face", "😤face with look of triumph", "😥disappointed but relieved face", "😦frowning face with open mouth", "😧anguished face", "😨fearful face", "😩weary face", "😪sleepy face", "😫tired face", "😬grimacing face", "😭loudly crying face", "😮face with open mouth", "😯hushed face", "😰face with open mouth and cold sweat", "😱face screaming in fear", "😲astonished face", "😳flushed face", "😴sleeping face", "😵dizzy face", "😶face without mouth", "😷face with medical mask", "😸grinning cat face with smiling eyes", "😹cat face with tears of joy", "😺smiling cat face with open mouth", "😻smiling cat face with heart-shaped eyes", "😼cat face with wry smile", "😽kissing cat face with closed eyes", "😾pouting cat face", "😿crying cat face", "🙀weary cat face", "🙁slightly frowning face", "🙂slightly smiling face", "🙃upside-down face", "🙄face with rolling eyes", "🙅face with no good gesture", "🙆face with ok gesture", "🙇person bowing deeply", "🙈see-no-evil monkey", "🙉hear-no-evil monkey", "🙊speak-no-evil monkey", "🙋happy person raising one hand", "🙌person raising both hands in celebration", "🙍person frowning", "🙎person with pouting face", "🙏person with folded hands", "🤐zipper-mouth face", "🤑money-mouth face", "🤒face with thermometer", "🤓nerd face", "🤔thinking face", "🤕face with head-bandage", "🤖robot face", "🤗hugging face", "🤘sign of the horns", "🤙call me hand", "🤚raised back of hand", "🤛left-facing fist", "🤜right-facing fist", "🤝handshake", "🤞hand with index and middle fingers crossed", "🤟i love you hand sign", "🤠face with cowboy hat", "🤡clown face", "🤢nauseated face", "🤣rolling on the floor laughing", "🤤drooling face", "🤥lying face", "🤦face palm", "🤧sneezing face", "🤨face with one eyebrow raised", "🤩grinning face with star eyes", "🤪grinning face with one large and one small eye", "🤫face with finger covering closed lips", "🤬serious face with symbols covering mouth", "🤭smiling face with smiling eyes and hand covering mouth", "🤮face with open mouth vomiting", "🤯shocked face with exploding head", "🥰smiling face with smiling eyes and three hearts", "🥱yawning face", "🥲smiling face with tear", "🥳face with party horn and party hat", "🥴face with uneven eyes and wavy mouth", "🥵overheated face", "🥶freezing face", "🧐face with monocle", "🧑adult", "🧒child", "🧓older adult", "🧔bearded person", "🧕person with headscarf", "🧖person in steamy room", "🧗person climbing", "🧘person in lotus position", "🧙mage", "🧚fairy", "🧛vampire", "🧜merperson", "🧝elf", "🧞genie", "🧟zombie", "🐀rat", "🐁mouse", "🐂ox", "🐃water buffalo", "🐄cow", "🐅tiger", "🐆leopard", "🐇rabbit", "🐈cat", "🐉dragon", "🐊crocodile", "🐋whale", "🐌snail", "🐍snake", "🐎horse", "🐏ram", "🐐goat", "🐑sheep", "🐒monkey", "🐓rooster", "🐔chicken", "🐕dog", "🐖pig", "🐗boar", "🐘elephant", "🐙octopus", "🐚spiral shell", "🐛bug", "🐜ant", "🐝honeybee", "🐞lady beetle", "🐟fish", "🐠tropical fish", "🐡blowfish", "🐢turtle", "🐣hatching chick", "🐤baby chick", "🐥front-facing baby chick", "🐦bird", "🐧penguin", "🐨koala", "🐩poodle", "🐪dromedary camel", "🐫bactrian camel", "🐬dolphin", "🐭mouse face", "🐮cow face", "🐯tiger face", "🐰rabbit face", "🐱cat face", "🐲dragon face", "🐳spouting whale", "🐴horse face", "🐵monkey face", "🐶dog face", "🐷pig face", "🐸frog face", "🐹hamster face", "🐺wolf face", "🐻bear face", "🐼panda face", "🐽pig nose", "🐾paw prints", "🦀crab", "🦁lion face", "🦂scorpion", "🦃turkey", "🦄unicorn face", "🦅eagle", "🦆duck", "🦇bat", "🦈shark", "🦉owl", "🦊fox face", "🦋butterfly", "🦌deer", "🦍gorilla", "🦎lizard", "🦏rhinoceros", "🦐shrimp", "🦑squid", "🦒giraffe face", "🦓zebra face", "🦔hedgehog", "🦕sauropod", "🦖t-rex", "🦗cricket", "🦘kangaroo", "🦙llama", "🦚peacock", "🦛hippopotamus", "🦜parrot", "🦝raccoon", "🦞lobster", "🦟mosquito", "🦠microbe", "🦡badger", "🦢swan", "🦣mammoth", "🦤dodo", "🦥sloth", "🦦otter", "🦧orangutan", "🦨skunk", "🦩flamingo", "🦪oyster", "🦫beaver", "🦬bison", "🦭seal", "🦮guide dog", "🌰chestnut", "🌱seedling", "🌲evergreen tree", "🌳deciduous tree", "🌴palm tree", "🌵cactus", "🌶hot pepper", "🌷tulip", "🌸cherry blossom", "🌹rose", "🌺hibiscus", "🌻sunflower", "🌼blossom", "🌽ear of maize", "🌾ear of rice", "🌿herb", "🍀four leaf clover", "🍁maple leaf", "🍂fallen leaf", "🍃leaf fluttering in wind", "🍄mushroom", "🍅tomato", "🍆aubergine", "🍇grapes", "🍈melon", "🍉watermelon", "🍊tangerine", "🍋lemon", "🍌banana", "🍍pineapple", "🍎red apple", "🍏green apple", "🍐pear", "🍑peach", "🍒cherries", "🍓strawberry", "🍔hamburger", "🍕slice of pizza", "🍖meat on bone", "🍗poultry leg", "🍘rice cracker", "🍙rice ball", "🍚cooked rice", "🍛curry and rice", "🍜steaming bowl", "🍝spaghetti", "🍞bread", "🍟french fries", "🍠roasted sweet potato", "🍡dango", "🍢oden", "🍣sushi", "🍤fried shrimp", "🍥fish cake with swirl design", "🍦soft ice cream", "🍧shaved ice", "🍨ice cream", "🍩doughnut", "🍪cookie", "🍫chocolate bar", "🍬candy", "🍭lollipop", "🍮custard", "🍯honey pot", "🍰shortcake", "🍱bento box", "🍲pot of food", "🍳cooking", "🍴fork and knife", "🍵teacup without handle", "🍶sake bottle and cup", "🍷wine glass", "🍸cocktail glass", "🍹tropical drink", "🍺beer mug", "🍻clinking beer mugs", "🍼baby bottle", "🍽fork and knife with plate", "🍾bottle with popping cork", "🍿popcorn", "🥐croissant", "🥑avocado", "🥒cucumber", "🥓bacon", "🥔potato", "🥕carrot", "🥖baguette bread", "🥗green salad", "🥘shallow pan of food", "🥙stuffed flatbread", "🥚egg", "🥛glass of milk", "🥜peanuts", "🥝kiwifruit", "🥞pancakes", "🥟dumpling", "🥠fortune cookie", "🥡takeout box", "🥢chopsticks", "🥣bowl with spoon", "🥤cup with straw", "🥥coconut", "🥦broccoli", "🥧pie", "🥨pretzel", "🥩cut of meat", "🥪sandwich", "🥫canned food", "🎀ribbon", "🎁wrapped present", "🎂birthday cake", "🎃jack-o-lantern", "🎄christmas tree", "🎅father christmas", "🎆fireworks", "🎇firework sparkler", "🎈balloon", "🎉party popper", "🎊confetti ball", "🎋tanabata tree", "🎌crossed flags", "🎍pine decoration", "🎎japanese dolls", "🎏carp streamer", "🎐wind chime", "🎑moon viewing ceremony", "🎒school satchel", "🎓graduation cap", "🎠carousel horse", "🎡ferris wheel", "🎢roller coaster", "🎣fishing pole and fish", "🎤microphone", "🎥movie camera", "🎦cinema", "🎧headphone", "🎨artist palette", "🎩top hat", "🎪circus tent", "🎫ticket", "🎬clapper board", "🎭performing arts", "🎮video game", "🎯direct hit", "🎰slot machine", "🎱billiards", "🎲game die", "🎳bowling", "🎴flower playing cards", "🎵musical note", "🎶multiple musical notes", "🎷saxophone", "🎸guitar", "🎹musical keyboard", "🎺trumpet", "🎻violin", "🎼musical score", "🎽running shirt with sash", "🎾tennis racquet and ball", "🎿ski and ski boot", "🏀basketball and hoop", "🏁chequered flag", "🏂snowboarder", "🏃runner", "🏄surfer", "🏆trophy", "🏇horse racing", "🏈american football", "🏉rugby football", "🏊swimmer", "🚀rocket", "🚁helicopter", "🚂steam locomotive", "🚃railway car", "🚄high-speed train", "🚅high-speed train with bullet nose", "🚆train", "🚇metro", "🚈light rail", "🚉station", "🚊tram", "🚋tram car", "🚌bus", "🚍oncoming bus", "🚎trolleybus", "🚏bus stop", "🚐minibus", "🚑ambulance", "🚒fire engine", "🚓police car", "🚔oncoming police car", "🚕taxi", "🚖oncoming taxi", "🚗automobile", "🚘oncoming automobile", "🚙recreational vehicle", "🚚delivery truck", "🚛articulated lorry", "🚜tractor", "🚝monorail", "🚞mountain railway", "🚟suspension railway", "🚠mountain cableway", "🚡aerial tramway", "🚢ship", "🚣rowboat", "🚤speedboat", "💡electric light bulb", "💢anger symbol", "💣bomb", "💤sleeping symbol", "💥collision symbol", "💦splashing sweat symbol", "💧droplet", "💨dash symbol", "💩pile of poo", "💪flexed biceps", "💫dizzy symbol", "💬speech balloon", "💭thought balloon", "💮white flower", "💯hundred points symbol", "💰money bag", "💱currency exchange", "💲heavy dollar sign", "💳credit card", "💴banknote with yen sign", "💵banknote with dollar sign", "💶banknote with euro sign", "💷banknote with pound sign", "💸money with wings", "💹chart with upwards trend and yen sign", "💺seat", "💻personal computer", "💼briefcase", "💽minidisc", "💾floppy disk", "💿optical disc", "📀dvd", "📁file folder", "📂open file folder", "📃page with curl", "📄page facing up", "📅calendar", "📆tear-off calendar", "📇card index", "📈chart with upwards trend", "📉chart with downwards trend", "📊bar chart", "📋clipboard", "📌pushpin", "📍round pushpin", "📎paperclip", "📏straight ruler", "📐triangular ruler", "📑bookmark tabs", "📒ledger", "📓notebook", "📔notebook with decorative cover", "📕closed book", "📖open book", "📗green book", "📘blue book", "📙orange book", "📚books", "📛name badge", "📜scroll", "📝memo", "📞telephone receiver", "📟pager", "📠fax machine", "📡satellite antenna", "📢public address loudspeaker", "📣cheering megaphone", "📤outbox tray", "📥inbox tray", "📦package", "📧e-mail symbol", "📨incoming envelope", "📩envelope with downwards arrow above", "📪closed mailbox with lowered flag", "📫closed mailbox with raised flag", "📬open mailbox with raised flag", "📭open mailbox with lowered flag", "📮postbox", "📯postal horn", "📰newspaper", "📱mobile phone", "📲mobile phone with rightwards arrow at left", "📳vibration mode", "📴mobile phone off", "📵no mobile phones", "📶antenna with bars", "📷camera", "📸camera with flash", "📹video camera", "📺television", "📻radio", "📼videocassette", "🔥fire", "🔦electric torch", "🔧wrench", "🔨hammer", "🔩nut and bolt", "🔪hocho", "🔫pistol", "🔬microscope", "🔭telescope", "🔮crystal ball", "🔯six pointed star with middle dot", "🔰japanese symbol for beginner", "🔱trident emblem", "🔲black square button", "🔳white square button", "🔴large red circle", "🔵large blue circle", "🔶large orange diamond", "🔷large blue diamond", "🔸small orange diamond", "🔹small blue diamond", "🔺up-pointing red triangle", "🔻down-pointing red triangle", "🔼up-pointing small red triangle", "🔽down-pointing small red triangle", "🔾lower right shadowed white circle", "🔿upper right shadowed white circle", "🕀circled cross pommee", "🕁cross pommee with half-circle below", "🕂cross pommee", "🕃notched left semicircle with three dots", "🕄notched right semicircle with three dots", "🕅symbol for marks chapter", "🕆white latin cross", "🕇heavy latin cross", "🕈celtic cross", "🕉om symbol", "🕊dove of peace", "☀black sun with rays", "☁cloud", "☂umbrella", "☃snowman", "☄comet", "⚽soccer ball", "⚾baseball", "⭐white medium star"].map((t) => { const c = String.fromCodePoint(t.codePointAt(0)); return [c, t.slice(c.length)]; });

var MX_AV_SEEN = new Map();

function MxAvatar({ name, size = 44, alt }) {
  const [, setIc] = useState(0);
  useEffect(() => { const f = () => setIc((n) => n + 1); window.addEventListener("mx-unknown-icon", f); return () => window.removeEventListener("mx-unknown-icon", f); }, []);
  const em = mxUnknownIcon();
  if (!em) return jsx("div", { "aria-hidden": "true", style: { width: size, height: size, borderRadius: 10, backgroundColor: "#fff", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }, children: jsx(BsAt, { size: Math.round(size * 0.62), color: "#636363" }) });
  if (em !== "poo") return jsx("div", { "aria-hidden": "true", style: { width: size, height: size, borderRadius: 10, backgroundColor: "#fff", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: Math.round(size * 0.62), lineHeight: 1 }, children: em });
  const key = String(name || "?").toLowerCase();
  if (!MX_AV_SEEN.has(key)) {
    const n = MX_AV_SEEN.size + 1;
    let h = 0; for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    MX_AV_SEEN.set(key, true ? MX_POO_AVATAR : MX_ICON_AVATARS[h % MX_ICON_AVATARS.length]);
  }
  return jsx("img", { alt: "", "aria-hidden": "true", src: MX_AV_SEEN.get(key), style: { width: size, height: size, borderRadius: 10, backgroundColor: "#fff", flexShrink: 0, display: "block" } });
}

function MxPhoto({ name, owner, cid, email, boxId, alt, size = 44, white, onAdd }) {
  const [src, setSrc] = useState("");
  const [bump, setBump] = useState(0);
  useEffect(() => { const f = () => setBump((b) => b + 1); window.addEventListener("mx-logo", f); return () => window.removeEventListener("mx-logo", f); }, []);
  const dfpOwn = /aroflo/i.test(String(email || "")) ? DFP_AROFLO_AVATAR : /@(\w+\.)*directflow\.com\.au$/i.test(String(email || "")) ? DFP_STAFF_AVATAR : "";
  useEffect(() => { let live = true; (cid ? mailApi.photo(boxId, owner, cid).then((u) => u || (email ? mailApi.senderPhoto(boxId, email) : "")) : email ? mailApi.senderPhoto(boxId, email) : Promise.resolve("")).then((u) => { if (live && u) setSrc(u); }).catch(() => {}); return () => { live = false; }; }, [cid, owner, boxId, email, bump]);
  if (dfpOwn) return jsx("img", { alt: "", src: dfpOwn, style: { width: size, height: size, borderRadius: 10, flexShrink: 0, display: "block" } });
  return src ? jsx("img", { alt: "", src, style: { width: size, height: size, borderRadius: 10, objectFit: white ? "contain" : "cover", backgroundColor: "#fff", flexShrink: 0, display: "block" } }) : onAdd ? jsx("button", { type: "button", "data-nohover": "1", title: "Add a logo", "aria-label": "Add a logo", onClick: (e) => { e.stopPropagation(); onAdd(); }, style: { padding: 0, margin: 0, border: 0, background: "transparent", cursor: "pointer", flexShrink: 0, display: "block", lineHeight: 0 }, children: jsx(MxAvatar, { name, size, alt }) }) : jsx(MxAvatar, { name, size, alt });
}

function MxCats({ list, flag, map, where, ans, onAns, noTags, top = 5, left }) {
  return (!noTags && list && list.length) || flag || where || ans ? jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: left ? "flex-start" : "flex-end", gap: 6, marginTop: top, overflow: "hidden" }, children: [
    where ? jsx("span", { style: { display: "inline-flex", alignItems: "center", height: 13, padding: 0, width: 45, justifyContent: "center", textOverflow: "ellipsis", overflow: "hidden", flexShrink: 0, borderRadius: 7, fontSize: 8, fontWeight: 600, whiteSpace: "nowrap", color: /archive/i.test(where) ? MX.red : MX.grey, border: `1px solid ${/archive/i.test(where) ? MX.red : MX.grey}`, boxSizing: "border-box", }, children: where }) : null,
    flag === "complete" ? jsx(L_Check, { size: 16, strokeWidth: ICON.stroke, color: "#2E9E4F", style: { marginRight: 2, flexShrink: 0 } }) : flag ? jsx(L_Flag, { size: 16, color: MX.red, fill: MX.red, style: { marginRight: 2, flexShrink: 0 } }) : null,
    ...(noTags ? [] : (list || [])).map((c) => jsx("span", { style: { display: "inline-flex", alignItems: "center", height: 13, padding: 0, width: 45, justifyContent: "center", textOverflow: "ellipsis", overflow: "hidden", flexShrink: 0, borderRadius: 7, fontSize: 8, fontWeight: 600, whiteSpace: "nowrap", color: "#fff", backgroundColor: map && map[c] || "#636363" }, children: c }, c)),
    ans ? (() => { const ic = jsx(ans === "forward" ? L_Forward : BsReply, { size: 18, strokeWidth: ICON.stroke, color: MX.grey, style: { display: "block" }, "aria-label": ans === "forward" ? "Forwarded" : "Replied" }); return onAns ? jsx("button", { type: "button", title: "Show replies and forwards", "aria-label": "Show replies and forwards", onClick: () => onAns(), style: { display: "flex", alignItems: "center", justifyContent: "center", margin: 0, marginLeft: 2, padding: 0, border: 0, backgroundColor: "transparent", cursor: "pointer", flexShrink: 0 }, children: ic }) : jsx("span", { style: { display: "flex", marginLeft: 2, flexShrink: 0 }, children: ic }); })() : null
  ] }) : null;
}

// The wider outlined buttons in the desktop header rows (New Email, Reply all, Forward). One width so they match.
var MX_TOPBTN_W = 124;

function MxTopBtn({ label, Icon, after, onClick }) {
  const ic = jsx(Icon, { size: 18, strokeWidth: ICON.stroke, color: MX.ink });
  return jsxs("button", { type: "button", "aria-label": label, onClick, style: { display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: MX_TOPBTN_W, height: 36, flexShrink: 0, boxSizing: "border-box", padding: 0, margin: 0, borderRadius: 10, border: "1px solid #434343", backgroundColor: "#fff", color: MX.ink, fontFamily: MX_FONT, fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", cursor: "pointer" }, children: after ? [label, ic] : [ic, label] });
}

function MxCircle({ Icon, onClick, aria, dark, danger, on, tone, bg, fill, size = 36, keep, flat, soft, heavy, edge, children }) {
  return jsxs("button", { type: "button", onClick, onMouseDown: keep ? (e) => e.preventDefault() : void 0, "aria-label": aria, title: aria, style: { position: "relative", boxSizing: "border-box", width: size, height: size, borderRadius: soft ? 6 : flat ? 8 : 10, border: edge ? "1px solid " + edge : dark || bg || flat ? 0 : "1px solid #434343", padding: 0, margin: 0, flexShrink: 0, backgroundColor: soft ? (on ? "#E6DFD9" : "#F6F3F1") : flat ? "transparent" : bg || (dark ? "rgba(255,255,255,0.10)" : "#fff"), boxShadow: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }, children: [jsx(Icon, { size: soft ? 14 : flat ? 16 : 18, strokeWidth: heavy && on ? 3 : ICON.stroke, color: danger ? "#E0243A" : on ? tone || MX.red : dark ? "#fff" : "#434343", fill: fill ? tone || MX.red : on && !tone ? MX.red : "none" }), children] });
}

// On desktop the back button sits 72px down, so the mail header starts lower and its 36px icons line up level with it.
var MX_HEAD_TOP_WIDE = 12;

// Desktop mail with a view panel: the email list is this wide on the left, the open email takes the rest, and the two together never go wider than this.
var MX_SPLIT_W = 1284;

// The folder list and the email list can be dragged wider or narrower. Their widths are kept on this device and read through useMxW, so every part that depends on them redraws while a gap is dragged.
var MX_W_LIMITS = { rail: [214, 420], list: [320, 760] };

var mxWStore = (() => {
  let w = { rail: 236, list: 440 };
  try { if (localStorage.getItem("mxWidthsReset") !== "2026.11.20b") { localStorage.removeItem("mxWidths"); localStorage.setItem("mxWidthsReset", "2026.11.20b"); } } catch (e) {}
  try { const o = JSON.parse(localStorage.getItem("mxWidths") || "{}"); ["rail", "list"].forEach((k) => { const n = Number(o[k]); if (n >= MX_W_LIMITS[k][0] && n <= MX_W_LIMITS[k][1]) w[k] = n; }); } catch (e) {}
  const subs = new Set();
  return {
    get: () => w,
    sub: (f) => { subs.add(f); return () => subs.delete(f); },
    set: (k, v, keep) => { const n = Math.max(MX_W_LIMITS[k][0], Math.min(MX_W_LIMITS[k][1], Math.round(v))); if (n !== w[k]) { w = { ...w, [k]: n }; subs.forEach((f) => f()); } if (keep) { try { localStorage.setItem("mxWidths", JSON.stringify(w)); } catch (e) {} } }
  };
})();

function useMxW() { return useSyncExternalStore(mxWStore.sub, mxWStore.get); }

// A thin grab handle over the gap between two panes. It shows only when the pointer is over it. k is the width it changes.
function MxGapHandle({ k, left, container }) {
  const [hot, setHot] = useState(false);
  const [drag, setDrag] = useState(false);
  const st = useRef(null);
  const total = () => { const el = container.current; return el ? el.clientWidth : 1400; };
  return jsx("div", { role: "separator", "aria-orientation": "vertical", "aria-label": k === "rail" ? "Drag to resize the folder list" : "Drag to resize the email list", onPointerEnter: () => setHot(true), onPointerLeave: () => setHot(false),
    onPointerDown: (e) => { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); st.current = { x: e.clientX, w: mxWStore.get()[k] }; setDrag(true); },
    onPointerMove: (e) => { if (!st.current) return; const o = mxWStore.get(); const other = k === "rail" ? o.list : o.rail; const room = total() - other - 380; mxWStore.set(k, Math.min(st.current.w + e.clientX - st.current.x, room)); },
    onPointerUp: (e) => { if (!st.current) return; st.current = null; setDrag(false); try { e.currentTarget.releasePointerCapture(e.pointerId); } catch (x) {} mxWStore.set(k, mxWStore.get()[k], true); },
    onDoubleClick: () => mxWStore.set(k, k === "rail" ? 236 : 440, true),
    style: { position: "absolute", top: 0, bottom: 0, left: left - 7, width: 14, zIndex: 30, cursor: "col-resize", touchAction: "none", display: "flex", justifyContent: "center", alignItems: "center" },
    children: jsx("div", { style: { width: 3, height: "46%", borderRadius: 2, backgroundColor: "#434343", opacity: drag ? 0.5 : hot ? 0.3 : 0, transition: "opacity 120ms" } }) });
}

function mxFolderIcon(f) { const k = (String(f.id) + " " + String(f.name)).toLowerCase(); if (/inbox/.test(k) && !/junk/.test(k)) return BsInboxI; if (/draft/.test(k)) return BsDraftI; if (/sent|outbox/.test(k)) return BsSendI; if (/delet|trash/.test(k)) return BsTrashI; if (/archive/.test(k)) return BsArchiveI; if (/junk|spam/.test(k)) return BsShieldExclI; return BsFolderI; }

var WEIR_LOGO_SRC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAMAAADVRocKAAAAYFBMVEWiRiL1eBCxYybJXDKwTynXZDqjORDJWzC3UityKBGqVVV9eATlcEX/f3/kcUn6gFnhbUIrGAz//wCQPhz/Pz9/f3//qlX///8AAADlc03ebUjhbke/Pz//AADaZjr/VVVusXaCAAAAIHRSTlNxBwz0s6cRdOANAwKiAuD/YgcBXwQCAwEA/v36BAH8A+U55BYAAAPySURBVHja7ZnZdqMwDIa9sBNoknZmjB3D+7/lSGy2wSQ0cc7M6UG9SRuqz9IvywKIeLORA3AADsAPA+hg5gFQ2oVcd8FKB1Ci95Imu4wx88l8Hn/t/0R/gbuuNABwT8+nulGhrI5TCmFMgE7QU/PRhLU2ZrhwBDBxftm9s34pZa0AkYobAphIm+CGlIYjgXTv8Y+BNJyIglzpm/wjoWVXIk7v8g/WRII4AcgnJF2ZlMoKgTgKZOR1++SNnAEqItxZW4DedzYRQizZAiDZld2et5zlkHJp9oPipF1swKTKn1/9taL15F9KL6CJcfs9axRq0vbvA4AMdwgVZdU9/2c7PxuAlg1t0Ot/cLN1CIhZgAY6hQuQ2UzgrNL+DGNXxz5c+r8uWD37z1YakPiRDBAX7noVX/whGgFkE5FmBUja+zIwwU5DV4dO7/0+beYNnKdrgCB3ZaCC1h9zEtdCGAEg+0TEa4AWJkk8KfTSv91TWjxGHNOd2QHQ4rQvAnrhWzLo39gBaouQik5vCZDluJw1AJI8y6AcGao/KK/Tanns1Cseu5MAPOn1WANutw0ZOnE5rQ/tuDRXVK4A+QYAfnwygKIn31DA52LS3bQDIMoI/roF0F2+lsEuH4hMOYQvRwDwCALAwrYAcOVKhkX5RBF3iuk27oBm9N8LsA3AMUNZMlS6w/Kx/AsRtaacoJgqPQmA/i2kH+DKUFLhzAT8U8CMbM4oOBKxmJJ68q+iwcsdwEIGW16VfeI1N0NATaFv2AIMffIOACrOyNCmjv9kCjLhahwupIL5bU7QIMADgC2DstOf5SKfrsgzNfcFhf6lJYANkB6AI4Ml78W0HyYukRlOJv+TAI8iELpK+GpTRc4xU/bFJJV9PKIA+S6A05TG9EMrdHqbZr3UFsAI4Ac43c0qFKt8XMNrVDOf7pYAfg3c9unIoEBezwk2FNMIqC0B9gA0ZdxTPktCjlIPqYAzIP8GwJIBuwPzjylskHopwC7ALMOifFwrr2L4/3bx3zsAcJgQzjnIy/T2KKe74arlEb0HAOu+JMlmeqw0JcllGeQuwHAgskfzLvNdtQ8AtVTuGalLqsVzgOftAByAA/BvAPwHAHRIgF5rED3uzN95ZjHeZcpsnos4jA5dIPsSuRznomy+wVdxyAhOH+O0EZHU3HDEwUyNCZItIeN4gkNsQJPTuJTgTf/yuXA4a/GxJsxw9x5RvmIw75UE7mg2CfJV/zDv4chkDeIh3at+HiP4pIBxvn60+6r/NuvnVTKMTYS3e8po9yuQFsfJvjeQ8Y4IkhUFNJKMbqe3UEX4F2jF4j0aPFEuaCArbjd2vMs8AAfgAPxPgL91dC9fQebTLgAAAABJRU5ErkJggg==";

// One column of a mail screen: the icon row, an optional fixed head, the scrolling body, and whatever is pinned to its foot. lead is the room left for the back button, padL the left edge of the content.
function MxColumn({ rightGrow, title, right, fab, bottom, head, children, wide, bar, lead = 64, padL = 20, padR = 20, lift = 0, left, style }) {
  const barPhone = bar && !wide;
  const leftEl = left ? jsx("div", { style: { display: "flex", gap: 10, flexShrink: 0 }, children: left }) : null;
  const titleEl = rightGrow ? null : jsx("div", { style: { flexGrow: 1, minWidth: 0, fontSize: 15, fontWeight: 600, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", opacity: title ? 1 : 0 }, children: title || "" });
  const rightEl = jsx("div", { style: rightGrow ? { display: "flex", gap: 10, flexGrow: 1, minWidth: 0, justifyContent: "flex-end" } : { display: "flex", gap: 10, flexShrink: 0 }, children: right });
  // On a phone the transparent card is the header row itself: equal padding on every side, so the gap above and below the icons is always the same.
  const barHeader = jsx("div", { style: { flexShrink: 0, boxSizing: "border-box", padding: `calc(env(safe-area-inset-top, 0px) + ${CARD_GAP}px) 20px ${CARD_GAP}px 20px` }, children: jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, boxSizing: "border-box", padding: 8, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.45)" }, children: [leftEl, titleEl, rightEl] }) });
  return jsxs("div", { style: { position: "relative", minHeight: 0, display: "flex", flexDirection: "column", boxSizing: "border-box", ...style }, children: [
    barPhone ? barHeader : jsxs("div", { style: { position: "relative", isolation: "isolate", display: "flex", alignItems: "center", gap: 10, flexShrink: 0, padding: `calc(${wide ? MX_HEAD_TOP_WIDE : 10}px + env(safe-area-inset-top, 0px)) ${wide && lead <= 20 ? padR + 8 : bar && !wide ? padR + 8 : padR}px ${wide ? 12 : 8}px ${wide && lead <= 20 ? padL + 8 : bar && !wide ? lead + 8 : lead}px`, minHeight: 44, boxSizing: wide ? "content-box" : "border-box" }, children: [
      bar && !wide ? jsx("div", { "aria-hidden": "true", style: { position: "absolute", left: 20, right: 20, top: "calc(env(safe-area-inset-top, 0px) + 6px)", height: 43, zIndex: -1, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.45)", pointerEvents: "none" } }) : null,
      wide ? jsx("div", { "aria-hidden": "true", style: { position: "absolute", left: wide && lead <= 20 ? padL : Math.max(0, lead - 8), right: wide && lead <= 20 ? padR : Math.max(0, padR - 8), top: MX_HEAD_TOP_WIDE, height: 44, zIndex: -1, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.45)", pointerEvents: "none" } }) : null,
      left ? jsx("div", { style: { display: "flex", gap: 10, flexShrink: 0 }, children: left }) : null,
      rightGrow ? null : jsx("div", { style: { flexGrow: 1, minWidth: 0, fontSize: 15, fontWeight: 600, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", opacity: title ? 1 : 0 }, children: title || "" }),
      jsx("div", { style: rightGrow ? { display: "flex", gap: 10, flexGrow: 1, minWidth: 0, justifyContent: "flex-end" } : { display: "flex", gap: 10, flexShrink: 0 }, children: right })
    ] }),
    head ? jsx("div", { style: { flexShrink: 0, marginTop: -lift, padding: `0 ${padR}px 0 ${padL}px` }, children: head }) : null,
    jsx("div", { "data-mxbody": "1", style: { marginTop: head ? 12 : 0, flexGrow: 1, minHeight: 0, overflowY: "auto", overflowX: "hidden", overscrollBehavior: "none", WebkitOverflowScrolling: "touch", padding: `${head || barPhone ? 0 : 4}px ${padR}px ${bottom ? 100 : 28}px ${padL}px` }, children }),
    bottom ? jsx("div", { style: { position: "absolute", left: padL, right: padR, bottom: 18 }, children: bottom }) : null,
    fab
  ] });
}

// The second pane on desktop: the open email, or a card saying nothing is open yet.
var MX_POPUP = { wide: false, lead: 0, padL: 0, padR: 0, lift: 0, style: { flexGrow: 1, minWidth: 0 } };

var MX_PANE = { wide: true, lead: 4, padL: 4, lift: -2, style: { flexGrow: 1, minWidth: 0 } };

// A mail screen. side is only used on desktop: when given, the main column becomes the list on the left and side sits beside it.
function MxShell({ rightGrow, bar, noBack, onBack, title, right, left, fab, bottom, head, children, side, rail }) {
  const wide = useDesktop();
  const split = wide && side !== void 0;
  const mw = useMxW();
  const rowRef = useRef(null);
  const total = MX_SPLIT_W + (split && rail ? mw.rail : 0);
  // Weir Mail draws its own back button inside the header row, in line with the other header buttons. It does not use the app wide back button.
  const ownBack = !wide && !noBack && !!onBack;
  const useBar = bar || !wide;
  useChrome(split || noBack || ownBack ? null : onBack, "back", split ? total / 2 : 0);
  const backBtn = ownBack ? jsx("button", { type: "button", onClick: onBack, "aria-label": "Back", style: { boxSizing: "border-box", width: 36, height: 36, borderRadius: 10, border: 0, padding: 0, margin: 0, flexShrink: 0, backgroundColor: RXD.blue, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }, children: jsx(L_ChevronLeft, { size: 18, strokeWidth: ICON.stroke, color: "#fff" }) }, "wback") : null;
  const leftAll = backBtn ? [backBtn, ...(left || [])] : left;
  const main = jsx(MxColumn, { rightGrow, bar: useBar, title, right, left: leftAll, fab, bottom, head, wide, ...(split ? { lead: 20 } : useBar ? { lead: 20, padL: 20, padR: 20 } : null), style: split ? { width: mw.list, flexShrink: 0 } : { flexGrow: 1, width: "100%", maxWidth: wide ? 720 : "none", margin: "0 auto" }, children });
  return jsx("div", { style: { ...SCREEN_COL, position: "relative", overflow: "hidden", backgroundColor: C.bg, ...ICON_BG_STYLE, color: MX.ink, fontFamily: MX_FONT }, children: split ? jsxs("div", { ref: rowRef, style: { position: "relative", display: "flex", flexGrow: 1, minHeight: 0, width: "100%", maxWidth: "none", margin: 0, boxSizing: "border-box" }, children: [split && rail ? rail : null, main, side, split && rail ? jsx(MxGapHandle, { k: "rail", left: mw.rail, container: rowRef }, "gap1") : null, split ? jsx(MxGapHandle, { k: "list", left: (rail ? mw.rail : 0) + mw.list, container: rowRef }, "gap2") : null] }) : main });
}

var MX_SWIPE_W = 270;

function MxCatMenu({ cats, mine, onToggle, onClear, onClose, top, right = 16 }) {
  const droid = /Android/i.test(navigator.userAgent);
  return jsxs(Fragment, { children: [
    jsx("div", { onClick: onClose, style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 40 } }),
    jsx("div", { role: "menu", ref: mxFitRef, style: { position: "fixed", top, right, zIndex: 41, width: 190, maxHeight: 340, overflowY: "auto", boxSizing: "border-box", padding: 6, borderRadius: droid ? 6 : 14, backgroundColor: droid ? "#fff" : "rgba(255,255,255,0.86)", backdropFilter: "blur(24px) saturate(1.6)", WebkitBackdropFilter: "blur(24px) saturate(1.6)", boxShadow: "0 8px 30px rgba(0,0,0,0.18)", fontFamily: MX_FONT }, children: [(Object.keys(cats).length ? Object.keys(cats).map((c) => { const on = mine.includes(c); return jsxs("button", { type: "button", role: "menuitemcheckbox", "aria-checked": on, onClick: () => onToggle(c), style: { display: "flex", alignItems: "center", gap: 10, width: "100%", height: 42, padding: "0 10px", margin: 0, border: 0, borderRadius: 10, backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, fontSize: 15, textAlign: "left", cursor: "pointer" }, children: [jsx("span", { style: { width: 14, height: 14, borderRadius: 4, backgroundColor: cats[c], flexShrink: 0 } }), jsx("span", { style: { flexGrow: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: c }), on ? jsx(L_Check, { size: 18, strokeWidth: ICON.stroke, color: MX.red }) : null] }, c); }) : jsx("div", { style: { padding: "10px 12px", fontSize: 13, color: MX.grey }, children: "No categories set up in Outlook yet." })), mxCatClearBtn(mine.length > 0, () => { onClear(); onClose(); }), mxCatManageBtn(onClose)] })
  ] });
}

var MX_CUR = "";

function MxCtxMenu({ x, y, m, canContact, hasContact, draft, junk, cats, targets, boxId, canArchive, canRestore, onClose, onAct }) {
  const [sub, setSub] = useState(null);
  const [mine, setMine] = useState(m.categories || []);
  const btn = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, width: "100%", textAlign: "left", border: 0, margin: 0, padding: "8px 12px", borderRadius: 8, backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, fontSize: 13, cursor: "pointer" };
  const hov = { onMouseEnter: (e) => { e.currentTarget.style.backgroundColor = "#EBEBEB"; }, onMouseLeave: (e) => { e.currentTarget.style.backgroundColor = "transparent"; } };
  const ic = (I) => I ? jsx(I, { size: 18, strokeWidth: ICON.stroke, color: MX.ink, style: { flexShrink: 0 } }) : null;
  const item = (t, fn, keep, I) => jsx("button", { type: "button", role: "menuitem", onClick: () => { onClose(); fn(); }, style: I ? { ...btn, justifyContent: "flex-start" } : btn, onMouseEnter: (e) => { e.currentTarget.style.backgroundColor = "#EBEBEB"; if (!keep) setSub(null); }, onMouseLeave: (e) => { e.currentTarget.style.backgroundColor = "transparent"; }, children: I ? [ic(I), jsx("span", { children: t }, "t")] : t });
  const flag = m.flag || (mxUrgent(m) ? "flagged" : "");
  const nextFlag = flag === "" ? "flagged" : flag === "flagged" ? "complete" : "";
  const tg = (targets || []).filter((t) => t.id !== boxId);
  const catNames = Object.keys(cats || {});
  const left = x + 216 + 232 > window.innerWidth;
  const fly = (kind, label, kids, I) => jsxs("div", { style: { position: "relative" }, onMouseEnter: () => setSub(kind), children: [
    jsxs("button", { type: "button", role: "menuitem", "aria-haspopup": "true", "aria-expanded": sub === kind, onClick: () => setSub(kind), style: { ...btn, backgroundColor: sub === kind ? "#F6F3F1" : "transparent" }, children: [jsxs("span", { style: { display: "flex", alignItems: "center", gap: 10 }, children: [ic(I), label] }), jsx(left ? L_ChevronLeft : L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: MX.grey })] }),
    sub === kind ? jsx("div", { role: "menu", ref: mxFitRef, style: { position: "absolute", top: -6, [left ? "right" : "left"]: "100%", width: 220, maxHeight: 320, overflowY: "auto", boxSizing: "border-box", padding: 6, borderRadius: 12, backgroundColor: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,0.22)" }, children: kids }) : null
  ] }, kind);
  let rows;
  if (junk) rows = [item("Report as Phishing", () => onAct("phishing", m), false, L_ShieldAlert), item("Not Junk", () => onAct("notjunk", m), false, L_ShieldCheck)];
  else rows = [
    draft ? null : item("Reply all", () => onAct("compose", m, "replyall"), false, L_ReplyAll),
    draft ? null : item("Forward", () => onAct("compose", m, "forward"), false, L_Forward),
    draft ? item("Discard", () => onAct("discard", m), false, BsTrash3) : canArchive ? item("Archive", () => onAct("archive", m), false, L_Archive) : canRestore ? item("Move to Inbox", () => onAct("movefolder", m, { id: "inbox" }), false, L_ArchiveRestore) : null,
    draft ? null : item(flag === "" ? "Flag" : flag === "flagged" ? "Mark flag complete" : "Clear flag", () => onAct("flag", m, nextFlag), false, flag === "complete" ? L_Check : L_Flag),
    !draft && m.imid ? item("Add Note to Email", () => onAct("note", m), false, L_StickyNote) : null,
    !draft ? item("Pull Out Photos", () => onAct("pullphotos", m), false, L_Camera) : null,
    draft ? null : fly("cats", "Categories", [...(catNames.length ? catNames.map((c) => { const on = mine.includes(c); return jsxs("button", { type: "button", role: "menuitemcheckbox", "aria-checked": on, onClick: () => { const nx = on ? mine.filter((k) => k !== c) : [...mine, c]; setMine(nx); onAct("categories", m, nx); }, style: btn, ...hov, children: [jsxs("span", { style: { display: "flex", alignItems: "center", gap: 8, minWidth: 0 }, children: [jsx("span", { style: { width: 12, height: 12, borderRadius: 3, backgroundColor: cats[c], flexShrink: 0 } }), jsx("span", { style: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: c })] }), on ? jsx(L_Check, { size: 18, strokeWidth: ICON.stroke, color: MX.red }) : null] }, c); }) : [jsx("div", { style: { padding: "8px 12px", fontSize: 12.5, color: MX.grey }, children: "No categories set up in Outlook yet." }, "none")]), mxCatClearBtn(mine.length > 0, () => { setMine([]); onAct("categories", m, []); onClose(); }, true), mxCatManageBtn(onClose, true)], L_Tag),
    item(m.read ? "Mark as unread" : "Mark as read", () => onAct("read", m, !m.read), false, m.read ? BsEnvelope : BsEnvelopeOpen),
    canContact && !draft ? item(hasContact ? "Edit Contact" : "Create Contact", () => onAct("newcontact", m), false, BsPersonAdd) : null,
    !draft && tg.length ? fly("move", "Move to", tg.map((t) => item(t.label, () => onAct("moveto", m, t), true, L_Folder)), L_FolderInput) : null
  ].filter(Boolean);
  return jsx("div", { onClick: onClose, onContextMenu: (e) => { e.preventDefault(); onClose(); }, style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 60 }, children: jsx("div", { role: "menu", ref: mxFitRef, onClick: (e) => e.stopPropagation(), style: { position: "fixed", left: Math.min(x, window.innerWidth - 230), top: Math.min(y, window.innerHeight - 260), width: 216, boxSizing: "border-box", padding: 6, borderRadius: 12, backgroundColor: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,0.22)" }, children: rows }) });
}

function MxRow({ m, selected, first, out, draft, junk, alt, cats, boxId, targets, onOpen, onDouble, swipeOpen, setSwipe, onAct, canArchive, canRestore }) {
  const W = MX_SWIPE_W;
  // On desktop there is no swipe, so resting the mouse on the line brings the same five icons in over the time.
  const wide = useDesktop();
  const [pos, setPos] = useState(null);
  const [menu, setMenu] = useState(0);
  const [ctx, setCtx] = useState(null);
  const [edge, setEdge] = useState(16);
  const [hov, setHov] = useState(false);
  const drop = (e, set) => { e.stopPropagation(); const r = e.currentTarget.getBoundingClientRect(); setEdge(wide ? Math.max(16, window.innerWidth - r.right) : 16); set(r.bottom + 6); };
  const ease = wide ? "0.2s ease" : "0.55s cubic-bezier(0.25, 0.1, 0.25, 1)";
  useEffect(() => { if (!swipeOpen) { setMenu(0); } }, [swipeOpen]);
  const st = useRef(null);
  const moved = useRef(false);
  const base = swipeOpen ? -W : 0;
  const x = pos === null ? base : pos;
  const touch = (e) => e.touches[0];
  const onStart = (e) => { const t = touch(e); st.current = { x: t.clientX, y: t.clientY, lock: "" }; moved.current = false; };
  const onMove = (e) => {
    const g = st.current; if (!g) return;
    const t = touch(e), dx = t.clientX - g.x, dy = t.clientY - g.y;
    if (!g.lock && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) g.lock = Math.abs(dx) > Math.abs(dy) * 1.2 ? "h" : "v";
    if (g.lock === "h") { moved.current = true; setPos(Math.max(-W - 24, Math.min(0, base + dx))); }
  };
  const onEnd = () => {
    const g = st.current; st.current = null;
    if (g && g.lock === "h") { const fin = pos === null ? base : pos; setSwipe(fin < -W / 2 ? m.id : null); }
    setPos(null);
  };
  const con = useMxContact(out ? m.toAddr : m.fromAddr, boxId);
  const who = (con && con.name) || (out ? m.to : m.from) || "Unknown";
  const vmSubj = useMxVm(m.fromAddr, m.subject, boxId);
  const hot = !m.read;
  const mine = m.categories || [];
  const wrap = useRef(null);
  const act = (e, kind, v) => {
    e.stopPropagation();
    if (kind !== "archive") return onAct(kind, m, v);
    const el = wrap.current;
    if (!el) return onAct(kind, m, v);
    setSwipe(null);
    el.style.boxSizing = "border-box";
    el.style.overflow = "hidden";
    el.style.height = el.offsetHeight + "px";
    el.style.transition = "height 0.6s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.45s ease";
    void el.offsetHeight;
    el.style.height = "0px";
    el.style.opacity = "0";
    setTimeout(() => {
      onAct("archive", m);
      setTimeout(() => { if (el.isConnected) { el.style.height = ""; el.style.opacity = ""; el.style.transition = ""; el.style.overflow = ""; } }, 80);
    }, 620);
  };
  const sq = { width: 38, height: 38, borderRadius: 10, border: `1px solid #434343`, boxSizing: "border-box", margin: 0, padding: 0, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#fff", cursor: "pointer", flexShrink: 0, pointerEvents: swipeOpen ? "auto" : "none" };
  const flagState = m.flag || (mxUrgent(m) ? "flagged" : "");
  const FlagIcon = flagState === "complete" ? L_Check : L_Flag;
  const urgentRow = mxUrgent(m);
  const row = jsxs("button", { type: "button", onDoubleClick: () => { if (onDouble) onDouble(m); }, onMouseDown: (e) => { if (e.shiftKey) e.preventDefault(); }, onClick: (e) => { if (moved.current) { moved.current = false; return; } if (swipeOpen && !wide) setSwipe(null); else onOpen(m, e); }, "aria-label": `${who}${hot ? ", unread" : ""}, ${m.subject}`, style: { display: "flex", alignItems: "center", gap: 12, textAlign: "left", border: 0, ...(wide ? { width: "calc(100% + 12px)", padding: "10px 12px", margin: "2px -6px", borderRadius: 14 } : { width: "calc(100% + 20px)", padding: "12px 10px", margin: "0 -10px", borderRadius: 14 }), backgroundColor: urgentRow ? (selected ? MX_URGENT_SEL : MX_URGENT_BG) : selected ? "rgba(0,0,0,0.06)" : wide && hov ? "rgba(0,0,0,0.035)" : "transparent", cursor: "pointer", fontFamily: MX_FONT, color: MX.ink }, children: [
    jsx(MxPhoto, { name: who, alt, email: out ? (m.toAddr || "") : m.fromAddr, boxId }),
    jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [
      jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, minWidth: 0 }, children: [
        jsx("div", { style: { flex: "1 1 0", minWidth: 0, fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: jsx("span", { style: { fontWeight: 500, color: hot ? MX.ink : MX.grey }, children: who }) }),
        m.note ? jsx("button", { type: "button", "aria-label": m.noteFlash ? "Note waiting to be acknowledged" : "Add note", title: m.noteFlash ? "Note waiting to be acknowledged" : "Add note", onClick: (e) => { e.stopPropagation(); onAct("note", m); }, onPointerDown: (e) => e.stopPropagation(), onMouseDown: (e) => e.stopPropagation(), onTouchStart: (e) => e.stopPropagation(), style: { border: 0, background: "none", padding: 0, margin: 0, display: "flex", cursor: "pointer", flexShrink: 0 }, children: jsx(MxNoteIcon, { flash: !!m.noteFlash, size: 16 }) }) : null,
        wide && hov && !draft && !junk ? jsxs("span", { style: { display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }, children: [
          jsx("button", { type: "button", "aria-label": "Reply all", title: "Reply all", onClick: (e) => act(e, "compose", "replyall"), style: { ...sq, pointerEvents: "auto", width: 20, height: 20, border: 0, borderRadius: 4, backgroundColor: "transparent", margin: "-3px 0" }, children: jsx(L_ReplyAll, { size: 16, strokeWidth: ICON.stroke, color: MX.ink }) }),
          jsx("button", { type: "button", "aria-label": "Forward", title: "Forward", onClick: (e) => act(e, "compose", "forward"), style: { ...sq, pointerEvents: "auto", width: 20, height: 20, border: 0, borderRadius: 4, backgroundColor: "transparent", margin: "-3px 0" }, children: jsx(L_Forward, { size: 16, strokeWidth: ICON.stroke, color: MX.ink }) }),
          canArchive ? jsx("button", { type: "button", "aria-label": "Archive", title: "Archive", onClick: (e) => act(e, "archive"), style: { ...sq, pointerEvents: "auto", width: 20, height: 20, border: 0, borderRadius: 4, backgroundColor: "transparent", margin: "-3px 0" }, children: jsx(L_Archive, { size: 16, strokeWidth: ICON.stroke, color: MX.ink }) }) : canRestore ? jsx("button", { type: "button", "aria-label": "Move to Inbox", title: "Move to Inbox", onClick: (e) => act(e, "movefolder", { id: "inbox" }), style: { ...sq, pointerEvents: "auto", width: 20, height: 20, border: 0, borderRadius: 4, backgroundColor: "transparent", margin: "-3px 0" }, children: jsx(L_ArchiveRestore, { size: 16, strokeWidth: ICON.stroke, color: MX.ink }) }) : null
        ] }) : null,
        m.attach ? jsx(BsPaperclip, { size: 16, color: MX.grey, style: { flexShrink: 0 } }) : null
      ] }),
      jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, marginTop: 2, minWidth: 0 }, children: [
        jsx("div", { style: { flex: "1 1 0", minWidth: 0, fontSize: 12, fontWeight: hot ? 600 : 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: vmSubj }),
        jsxs("span", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0, fontSize: 11, fontWeight: hot ? 700 : 500, color: hot ? MX.deep : MX.grey }, children: [mxRowDate(m.at), hot ? jsx("span", { "aria-hidden": "true", style: { width: 8, height: 8, borderRadius: 10, backgroundColor: MX.red } }) : null] })
      ] }),
      jsx("div", { style: { opacity: 1 - Math.min(1, Math.max(0, -x / W)), transition: pos === null ? `opacity ${ease}` : "none", maxWidth: "100%", overflow: "hidden", marginTop: 3, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }, children: [m.marker ? jsx("span", { title: "Came from " + m.marker, style: { display: "inline-flex", alignItems: "center", justifyContent: "center", height: 13, padding: "0 8px", flexShrink: 0, borderRadius: 7, fontSize: 8, fontWeight: 600, whiteSpace: "nowrap", color: "#fff", backgroundColor: MX_DFP_COLOURS[0] }, children: m.marker }) : jsx("span", {}), jsx(MxCats, { list: m.categories, flag: urgentRow && !m.flag ? "flagged" : m.flag, map: cats, where: m.folder, ans: m.ans, onAns: () => onAct("replies", m), top: 0 })] })
    ] })
  ] });
  return jsxs("div", { ref: wrap, draggable: wide || void 0, onDragStart: wide ? (e) => { e.dataTransfer.setData("text/plain", m.id); e.dataTransfer.effectAllowed = "move"; } : void 0, onContextMenu: wide ? (e) => { e.preventDefault(); setCtx({ x: e.clientX, y: e.clientY }); } : void 0, onMouseEnter: wide ? () => setHov(true) : void 0, onMouseLeave: wide ? () => setHov(false) : void 0, onTouchStart: onStart, onTouchMove: onMove, onTouchEnd: onEnd, onTouchCancel: onEnd, style: { position: "relative", borderTop: first ? 0 : "1px solid #E2E2E2", touchAction: "pan-y" }, children: [
    ctx ? jsx(MxCtxMenu, { x: ctx.x, y: ctx.y, m, canContact: !!(out ? m.toAddr : m.fromAddr), hasContact: !!con, draft, junk, cats, targets, boxId, canArchive, canRestore, onClose: () => setCtx(null), onAct }) : null,
    jsxs("div", { style: { position: "relative", overflow: "hidden" }, children: [
      jsx("div", { style: { position: "relative", opacity: wide ? 1 : 1 - 0.78 * Math.min(1, Math.max(0, -x / W)), transition: pos === null ? `opacity ${ease}` : "none" }, children: row }),
      wide ? null : jsxs("div", { onClick: () => setSwipe(null), style: { position: "absolute", top: 0, right: 0, bottom: 0, left: wide ? "auto" : 0, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, paddingRight: 4, ...(wide ? { paddingLeft: 36, background: "linear-gradient(to right, rgba(255,255,255,0), #fff 28px)" } : null), boxSizing: "border-box", opacity: Math.min(1, Math.max(0, -x / W)), transform: `translateX(${(1 - Math.min(1, Math.max(0, -x / W))) * (wide ? 24 : 110)}px)`, visibility: x === 0 ? "hidden" : "visible", pointerEvents: wide ? "none" : -x / W > 0.5 ? "auto" : "none", transition: pos === null ? `opacity ${ease}, transform ${ease}, visibility 0s linear ${wide ? "0.2s" : "0.55s"}` : "none" }, children: [
        canArchive ? jsx("button", { type: "button", "data-mxkeep": "1", "aria-label": "Archive", onClick: (e) => act(e, "archive"), style: sq, children: jsx(L_Archive, { size: 18, strokeWidth: ICON.stroke, color: MX.ink }) }) : canRestore ? jsx("button", { type: "button", "data-mxkeep": "1", "aria-label": "Move to Inbox", onClick: (e) => act(e, "movefolder", { id: "inbox" }), style: sq, children: jsx(L_ArchiveRestore, { size: 18, strokeWidth: ICON.stroke, color: MX.ink }) }) : null,
        jsx("button", { type: "button", "data-mxkeep": "1", "aria-label": "Flag", onClick: (e) => act(e, "flag", flagState === "" ? "flagged" : flagState === "flagged" ? "complete" : ""), style: sq, children: jsx(FlagIcon, { size: 17, strokeWidth: flagState === "complete" ? 3 : 1.8, color: flagState === "complete" ? "#2E9E4F" : flagState ? MX.red : MX.ink, fill: flagState === "flagged" ? MX.red : "none" }) }),
        jsx("button", { type: "button", "data-mxkeep": "1", "aria-label": "Categories", onClick: (e) => drop(e, setMenu), style: sq, children: jsx(L_Tag, { size: 18, strokeWidth: ICON.stroke, color: mine.length ? MX.red : MX.ink }) }),
        jsx("button", { type: "button", "data-mxkeep": "1", "aria-label": m.read ? "Mark as unread" : "Mark as read", onClick: (e) => act(e, "read", !m.read), style: sq, children: jsx(m.read ? BsEnvelope : BsEnvelopeOpen, { size: 18, color: MX.ink }) }),
        !draft && m.imid ? jsx("button", { type: "button", "data-mxkeep": "1", "aria-label": "Add Note to Email", onClick: (e) => act(e, "note"), style: { ...sq, border: "1px solid rgba(243,108,52,0.22)", backgroundColor: MX_URGENT_SEL }, children: jsx(MxNoteIcon, { flash: !!m.noteFlash, size: 18 }) }) : null
      ] })
    ] }),
    menu ? jsx(MxCatMenu, { cats, mine, top: menu, right: edge, onClose: () => setMenu(0), onToggle: (c) => onAct("categories", m, mine.includes(c) ? mine.filter((n) => n !== c) : [...mine, c]), onClear: () => onAct("categories", m, []) }) : null,
  ] });
}

// Folders in the usual Outlook order, without Conversation History or the duplicate names Outlook keeps behind the scenes.
function mxOrderFolders(list) {
  const rank = ["inbox", "drafts", "sent items", "deleted items", "archive", "junk email"];
  const best = new Map();
  (list || []).forEach((f) => {
    const k = String(f.name || "").trim().toLowerCase() + "|" + String(f.parent || "");
    if (k.startsWith("conversation history")) return;
    const have = best.get(k);
    if (!have || String(f.id).length < String(have.id).length) best.set(k, f);
  });
  const keep = [...best.values()];
  const at = (f) => { const i = rank.indexOf(String(f.name || "").trim().toLowerCase()); return i < 0 ? 99 : i; };
  return keep.map((f, i) => ({ f, i })).sort((a, b) => at(a.f) - at(b.f) || a.i - b.i).map((x) => x.f);
}

// The folder list on the far left on desktop. Its top lines up with the first email card in the list.
// Weir settings. Add a line to MX_SETTINGS for each new setting and read it with mxPref(key). Saved on this device.
var MX_SETTINGS = [
  { key: "markRead", label: "Mark as Read When Selected", hint: "An email is marked read when you click it in the list. Marking it unread keeps it unread until you click it again.", def: true },
  { key: "dblOpen", label: "Double Click Opens Email", hint: "Double click an email to open it in its own window. It is marked read.", def: true },
  { key: "thumbs", label: "View Attachments as Thumbnails", hint: "Show a picture preview for photo attachments (JPG, PNG and so on) in the attachments card.", def: false },
  { key: "mailNotify", label: "Mail Notifications", hint: "Show a notification on this device when new mail arrives.", def: true, push: true },
  { key: "mailSound", label: "Notification Sound", hint: "Play the notification sound when new mail arrives. Turn it off to still get the notification quietly.", def: true, push: true }
];

// The two mail notification switches are saved on this device and also sent to the Worker, which keeps them against this device's push subscription.
// Weir Mail registers this device for notifications as Weir Mail. It runs when Weir opens with notifications already allowed, and when the Mail Notifications switch is turned on (that tap is what lets the phone ask for permission).
async function mxRegisterPush(ask) {
  if (PREVIEW_BYPASS_AUTH || rsvStart() !== "mail" || !pushSupported()) return;
  try {
    if (Notification.permission === "denied") return;
    if (Notification.permission !== "granted") { if (!ask) return; if (await Notification.requestPermission() !== "granted") return; }
    const reg = await pushRegistration();
    const { key } = await profileApi("/api/push/key");
    const sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: PUSH_B64(key) });
    await profileApi("/api/push/subscribe", { method: "POST", body: JSON.stringify({ subscription: sub.toJSON(), ua: navigator.userAgent, app: "mail" }) });
    await mxSyncPush();
  } catch (e) { /* tried again the next time Weir opens */ }
}

async function mxSyncPush() {
  if (PREVIEW_BYPASS_AUTH) return;
  try {
    const reg = await pushRegistration();
    const sub = await reg.pushManager.getSubscription();
    if (!sub) return;
    await profileApi("/api/push/mailprefs", { method: "POST", body: JSON.stringify({ endpoint: sub.endpoint, on: mxPref("mailNotify"), sound: mxPref("mailSound"), off: mxMuted() }) });
  } catch (e) { /* the switch is kept on the device and sent again the next time it is changed */ }
}

// Mailboxes switched off for notifications on this device. Saved here and sent to the Worker with the other mail switches.
var mxMuted = () => { try { const o = JSON.parse(localStorage.getItem("mxMuted") || "[]"); return Array.isArray(o) ? o : []; } catch (e) { return []; } };

var mxSetMuted = (id, off) => { try { const o = mxMuted().filter((x) => x !== id); if (off) o.push(id); localStorage.setItem("mxMuted", JSON.stringify(o)); } catch (e) {} };

var MX_URGENT_SEL = "rgba(243,108,52,0.22)";

var mxUrgent = (o) => !!o && o.flag !== "complete" && (o.flag === "flagged" || (!o.uoff && (!!o.ub || /\burgent\b/i.test(`${o.subject || ""} ${o.preview || ""}`))));

// The note icon on a line: DFP orange. While a note is waiting to be acknowledged it blinks between a red outline and a red filled page with the folded corner left clear, for everyone, until it is acknowledged.
var MX_ALERT_RED = "#E10600";

function MxNoteBtnIcon({ size }) { return jsx(MxNoteIcon, { flash: false, size }); }

function MxNoteIcon({ flash, size }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!flash) { setOn(false); return void 0; }
    const t = setInterval(() => setOn((v) => !v), 600);
    return () => clearInterval(t);
  }, [flash]);
  if (flash && on) return jsxs("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: MX_ALERT_RED, strokeWidth: ICON.stroke, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
    jsx("path", { d: "M15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9h-4a2 2 0 0 1-2-2Z", fill: MX_ALERT_RED }),
    jsx("path", { d: "M15 3v4a2 2 0 0 0 2 2h4M15 3l6 6" })
  ] });
  return jsx(L_StickyNote, { size, strokeWidth: ICON.stroke, color: flash ? MX_ALERT_RED : MX.red });
}

// A change made here is held for 10 seconds, so a refresh that was already on its way cannot put the old flag, read state or tag back before the server has the new one.
var MX_HOLD = {};

var MX_HOLD_KEYS = ["flag", "read", "categories", "uoff", "note", "noteFlash"];

var mxHold = (msg, patch) => { const h = {}; MX_HOLD_KEYS.forEach((k) => { if (k in patch) h[k] = patch[k]; }); if (Object.keys(h).length) MX_HOLD[msg] = { h, t: Date.now() }; };

// Emails that have left a list (archived, moved, discarded). A list fetched from Microsoft can still carry them: a fetch already on its way when the email was moved, or a fetch made before Microsoft has finished the move (moving to another mailbox copies first, then archives the original, which takes seconds). So the id stays hidden from every incoming list from the moment it leaves until the move is confirmed done, plus a short grace for Microsoft to catch up. A move that fails is dropped from here straight away so the email returns at once.
var MX_GONE = {};

var mxGoneAdd = (id) => { if (id) MX_GONE[id] = { t: Date.now(), done: 0 }; };

var mxGoneDone = (id, ok) => { const e = MX_GONE[id]; if (!e) return; if (ok === false) delete MX_GONE[id]; else e.done = Date.now(); };

var mxHeld = (r) => {
  if (!r || !r.messages) return r;
  const now = Date.now();
  r = { ...r, messages: r.messages.filter((m) => {
    const g = MX_GONE[m.id];
    if (!g) return true;
    if (g.done ? now - g.done > 8000 : now - g.t > 120000) { delete MX_GONE[m.id]; return true; }
    return false;
  }) };
  return { ...r, messages: r.messages.map((m) => {
    const e = MX_HOLD[m.id];
    if (!e) return m;
    if (now - e.t > 10000) { delete MX_HOLD[m.id]; return m; }
    return { ...m, ...e.h };
  }) };
};

var mxPref = (k) => { const d = (MX_SETTINGS.find((x) => x.key === k) || {}).def; try { const o = JSON.parse(localStorage.getItem("mxPrefs") || "{}"); return o[k] === void 0 ? d : !!o[k]; } catch (e) { return d; } };

var mxSetPref = (k, v) => { try { const o = JSON.parse(localStorage.getItem("mxPrefs") || "{}"); o[k] = v; localStorage.setItem("mxPrefs", JSON.stringify(o)); } catch (e) {} };

function mxCid(c) { const i = String(c.id || "").indexOf(":"); return i > 0 ? { owner: c.id.slice(0, i), cid: c.id.slice(i + 1) } : { owner: "", cid: "" }; }

// The contacts screen: it fills the whole screen from the New Email row down, beside the rail.
function MxContactsView({ box, tick, onOpen, onNew, compact }) {
  const [list, setList] = useState(null);
  const [q, setQ] = useState("");
  const [err, setErr] = useState("");
  const [pick, setPick] = useState("");
  useEffect(() => { let live = true; mailApi.contactList(box).then((r) => { if (!live) return; if (r && r.ok) { setErr(""); setList(r.contacts || []); } else setErr((r && r.error) || "Contacts could not be loaded."); }).catch(() => { if (live) setErr("Contacts could not be loaded."); }); return () => { live = false; }; }, [box, tick]);
  const ql = q.trim().toLowerCase();
  const shown = (list || []).filter((c) => !ql || (c.name + " " + c.company + " " + (c.emails || []).join(" ") + " " + (c.phone || "") + " " + (c.address || "")).toLowerCase().includes(ql));
  return jsxs("div", { style: compact ? { boxSizing: "border-box", paddingBottom: 12 } : { flexGrow: 1, minWidth: 0, minHeight: 0, display: "flex", flexDirection: "column", boxSizing: "border-box", padding: `${MX_HEAD_TOP_WIDE}px 20px 28px 8px` }, children: [
    jsxs("div", { style: { flexShrink: 0, height: 44, boxSizing: "border-box", borderRadius: 10, backgroundColor: "rgba(255,255,255,0.45)", display: "flex", alignItems: "center", gap: 10, padding: compact ? "0 0 0 0" : "0 4px 0 12px" }, children: [
      jsx("input", { "aria-label": "Search contacts", placeholder: "Search contacts", value: q, onChange: (e) => setQ(e.target.value), style: { flexGrow: 1, minWidth: 0, height: 36, boxSizing: "border-box", borderRadius: 10, border: "1px solid #434343", padding: "0 12px", fontSize: 14, fontFamily: MX_FONT, outline: "none", backgroundColor: "#fff" } }),
      compact ? null : jsx(MxTopBtn, { label: "New Contact", Icon: BsPersonAdd, onClick: onNew })
    ] }),
    jsx("div", { style: compact ? { marginTop: 8 } : { flex: "1 1 auto", minHeight: 0, overflowY: "auto", overscrollBehavior: "none", marginTop: 8 }, children: jsx(MxCard, { style: { padding: "4px 6px" }, children: err ? jsx(MxAlert, { text: err, onOk: () => setErr("") }) : !list ? jsx("div", { style: { padding: 16, fontSize: 13, color: MX.grey }, children: "Loading" }) : !shown.length ? jsx("div", { style: { padding: 16, fontSize: 13, color: MX.grey }, children: "No contacts" }) : shown.map((c) => { const k = mxCid(c); return jsxs("div", { onClick: () => { setPick(c.id); if (compact) onOpen(c); }, onDoubleClick: () => { if (!compact) onOpen(c); }, style: { display: "flex", alignItems: "center", gap: 12, padding: "8px 10px", margin: "2px 0", borderRadius: 12, cursor: "pointer", backgroundColor: pick === c.id ? "rgba(0,0,0,0.06)" : "transparent", userSelect: "none" }, children: [
      jsx(MxPhoto, { name: c.name || (c.emails || [])[0] || "?", owner: k.owner, cid: k.cid, email: (c.emails || [])[0] || "", boxId: box, white: true }),
      jsx("div", { style: { flex: "1.2 1 0", minWidth: 0, fontSize: 14, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: [c.name || (c.emails || [])[0], c.company ? jsx("div", { style: { fontSize: 12, fontWeight: 500, color: MX.grey, marginTop: 1, overflow: "hidden", textOverflow: "ellipsis" }, children: c.company }) : null] }),
      compact ? jsx("div", { style: { flex: "1 1 0", minWidth: 0, fontSize: 12, textAlign: "right", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: [jsx("div", { style: { overflow: "hidden", textOverflow: "ellipsis" }, children: (c.emails || [])[0] || "" }, "e"), jsx("div", { style: { color: MX.grey, marginTop: 1 }, children: c.phone || "\u00A0" }, "p")] }) : jsx("div", { style: { flex: "1.2 1 0", minWidth: 0, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: (c.emails || [])[0] || "" }),
      compact ? null : jsx("div", { style: { flex: "0.8 1 0", minWidth: 0, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: c.phone || "" }),
      compact ? null : jsx("div", { style: { flex: "1.2 1 0", minWidth: 0, fontSize: 13, color: MX.grey, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: c.address || "" })
    ] }, c.id); }) }) })
  ] });
}

// One contact in its own window: read first, an Edit button turns it into the form, the photo saves into the Microsoft contact.
function MxContactCard({ box, contact, onChanged, onClose, onMail, startEdit }) {
  const [c, setC] = useState(contact || {});
  const [edit, setEdit] = useState(!!startEdit || !!(contact && contact.startEdit) || !(contact && contact.id));
  const locked = !!(contact && contact.startEdit && (contact.emails || [])[0]);
  const [gs, setGs] = useState(() => (contact && contact.guess) || {});
  const [f, setF] = useState({ name: "", company: "", email: "", phone: "", address: "", ...(contact ? { name: contact.name || "", company: contact.company || "", email: (contact.emails || [])[0] || "", phone: contact.phone ? fmtPhone(contact.phone) : "", address: contact.address || "" } : null) });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [shot, setShot] = useState("");
  const [pend, setPend] = useState("");
  const file = useRef(null);
  const [pickOpen, setPickOpen] = useState(false);
  const [avs, setAvs] = useState(null);
  const [avq, setAvq] = useState("");
  const k = mxCid(c);
  const save = () => {
    setBusy(true); setErr("");
    mailApi.act("contactsave", { id: box, cid: c.id || "", name: f.name, company: f.company, email: f.email, phone: fmtPhone(f.phone), address: f.address }).then((r) => {
      setBusy(false);
      if (!r || r.ok === false) return setErr((r && r.error) || "The contact was not saved.");
      if (pend && r.contact && r.contact.id) mailApi.act("contactphoto", { id: box, cid: r.contact.id, data: pend }).catch(() => {});
      setC(r.contact || { ...c, name: f.name, company: f.company, emails: f.email ? [f.email] : [], phone: f.phone, address: f.address }); setEdit(false); { const kk = mxCid(r.contact || c); mxPhotoRefresh(kk.owner, kk.cid, [...(c.emails || []), f.email].filter(Boolean)); } setShot(pend || ""); setPend(""); onChanged();
    }).catch(() => { setBusy(false); setErr("The contact was not saved."); });
  };
  const del = () => {
    setBusy(true); setErr("");
    mailApi.act("contactdelete", { id: box, cid: c.id }).then((r) => {
      setBusy(false);
      if (!r || r.ok === false) return setErr((r && r.error) || "The contact was not deleted.");
      onChanged(); onClose();
    }).catch(() => { setBusy(false); setErr("The contact was not deleted."); });
  };
  const savePhotoImg = (img) => {
    const S = 256, cv = document.createElement("canvas"); cv.width = S; cv.height = S;
    const m = Math.min(img.width, img.height), ctx = cv.getContext("2d");
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, S, S); ctx.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, S, S);
    const data = cv.toDataURL("image/jpeg", 0.85);
    if (!c.id) { setShot(data); setPend(data); return; }
    setBusy(true); setErr("");
    mailApi.act("contactphoto", { id: box, cid: c.id, data }).then((r) => {
      setBusy(false);
      if (!r || r.ok === false) return setErr((r && r.error) || "The photo was not saved.");
      mxPhotoRefresh(k.owner, k.cid, c.emails || []); setShot(data); onChanged();
    }).catch(() => { setBusy(false); setErr("The photo was not saved."); });
  };
  const pickPhoto = (e) => {
    const fl = e.target.files && e.target.files[0]; e.target.value = "";
    if (!fl) return;
    const img = new Image(), url = URL.createObjectURL(fl);
    img.onload = () => { URL.revokeObjectURL(url); savePhotoImg(img); };
    img.onerror = () => { URL.revokeObjectURL(url); setErr("That picture could not be read."); };
    img.src = url;
  };
  // The camera button first offers the logos kept in the Client Logos Avatars folder, so a phone that is not signed in to SharePoint can still use them.
  const openPick = () => {
    setPickOpen(true); setAvq("");
    if (avs || PREVIEW_BYPASS_AUTH) return;
    mailApi.act("avataropts", { id: box }).then((r) => setAvs(r && r.ok ? (r.items || []) : [])).catch(() => setAvs([]));
  };
  const useAvatar = (a) => {
    setPickOpen(false);
    const img = new Image();
    img.onload = () => savePhotoImg(img);
    img.onerror = () => setErr("That picture could not be read.");
    img.src = a.data;
  };
  const inp = { height: 38, boxSizing: "border-box", borderRadius: 10, border: "1px solid #434343", padding: "0 12px", fontSize: 14, fontFamily: MX_FONT, outline: "none", width: "100%", marginBottom: 8, backgroundColor: "#fff" };
  const fld = (key, ph) => jsxs("div", { style: { position: "relative" }, children: [
    gs[key] ? jsx("span", { "aria-hidden": "true", style: { position: "absolute", left: 12, top: 0, height: 38, display: "flex", alignItems: "center", color: C.orange, fontSize: 16, lineHeight: 1, pointerEvents: "none" }, children: "\u2605" }) : null,
    jsx("input", { "aria-label": ph, placeholder: ph, value: f[key], onChange: (e) => { setF({ ...f, [key]: e.target.value }); if (gs[key]) setGs((x) => ({ ...x, [key]: false })); }, onBlur: key === "phone" ? () => setF((x) => ({ ...x, phone: fmtPhone(x.phone) })) : void 0, readOnly: key === "email" && locked, style: { ...(gs[key] ? { ...inp, paddingLeft: 34 } : inp), ...(key === "email" && locked ? { backgroundColor: "#F0EDEA", color: MX.grey } : null) } })
  ] }, key);
  const anyGuess = Object.values(gs).some(Boolean);
  const line = (label, v) => v ? jsxs("div", { style: { marginBottom: 10 }, children: [jsx("div", { style: { fontSize: 11, color: MX.grey, marginBottom: 2 }, children: label }), jsx("div", { style: { fontSize: 15, wordBreak: "break-word" }, children: v })] }) : null;
  const nm = c.name || (c.emails || [])[0] || "New contact";
  return jsxs("div", { style: { minHeight: "100vh", boxSizing: "border-box", padding: "20px 24px", backgroundColor: C.bg, ...ICON_BG_STYLE, fontFamily: MX_FONT, color: MX.ink }, children: [
    jsxs("div", { style: { display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }, children: [
      jsxs("div", { onClick: edit ? openPick : void 0, style: { position: "relative", width: 96, height: 96, flexShrink: 0, cursor: edit ? "pointer" : "default" }, children: [
        shot ? jsx("img", { alt: "", src: shot, style: { width: 96, height: 96, borderRadius: 18, objectFit: "contain", backgroundColor: "#fff", display: "block" } }) : c.id ? jsx(MxPhoto, { name: nm, owner: k.owner, cid: k.cid, email: (c.emails || [])[0] || "", boxId: box, size: 96, white: true }) : jsx(MxPhoto, { name: nm, email: (c.emails || [])[0] || "", boxId: box, size: 96, white: true }),
        edit ? jsx("button", { type: "button", "aria-label": "Add photo", onClick: openPick, style: { position: "absolute", right: -6, bottom: -6, width: 30, height: 30, borderRadius: 8, border: "1px solid #434343", backgroundColor: "#fff", display: "flex", alignItems: "center", justifyContent: "center", padding: 0, margin: 0, cursor: "pointer" }, children: jsx(L_Camera, { size: 18, strokeWidth: ICON.stroke, color: "#434343" }) }) : null,
        jsx("input", { ref: file, type: "file", accept: "image/*", onChange: pickPhoto, style: { display: "none" } })
      ] }),
      jsxs("div", { style: { minWidth: 0 }, children: [jsx("div", { style: { fontSize: 22, fontWeight: 700, wordBreak: "break-word" }, children: nm }), c.company ? jsx("div", { style: { fontSize: 14, color: MX.grey, marginTop: 2 }, children: c.company }) : null] })
    ] }),
    err ? jsx(MxAlert, { text: err, onOk: () => setErr("") }) : null,
    edit ? jsxs("div", { children: [fld("name", "Name"), fld("company", "Company"), fld("phone", "Phone"), fld("email", "Email"), jsx("div", { style: { height: 38, marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontSize: 12.5, fontWeight: 700, lineHeight: 1.25, color: C.orange } , children: anyGuess ? "\u2605 Possible information from the email. Check before saving." : "" })] }) : jsxs("div", { children: [line("Email", (c.emails || [])[0]), line("Phone", c.phone ? fmtPhone(c.phone) : c.phone)] }),
    jsxs("div", { style: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, marginTop: 8 }, children: [
      edit ? jsx(MxTopBtn, { label: busy ? "Saving" : "Save", Icon: L_Check, onClick: busy ? () => {} : save }) : jsx(MxTopBtn, { label: "Edit", Icon: L_SquarePen, onClick: () => { setErr(""); setEdit(true); } }),
      !edit && (c.emails || [])[0] ? jsx(MxTopBtn, { label: "Email", Icon: BsEnvelope, onClick: () => onMail((c.emails || [])[0]) }) : null,
      c.id ? jsx(MxTopBtn, { label: "Delete", Icon: BsTrashI, onClick: busy ? () => {} : del }) : null,
      edit && c.id ? jsx(MxTopBtn, { label: "Cancel", Icon: L_X, onClick: () => { setErr(""); setEdit(false); } }) : null
    ] }),
    pickOpen ? jsx("div", { onClick: () => setPickOpen(false), style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 410, backgroundColor: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, boxSizing: "border-box" }, children: jsxs("div", { onClick: (e) => e.stopPropagation(), style: { width: "100%", maxWidth: 400, backgroundColor: "#fff", borderRadius: 14, padding: 16, boxSizing: "border-box", fontFamily: MX_FONT, color: MX.ink }, children: [
      jsx("div", { style: { fontSize: 18, fontWeight: 700, marginBottom: 10 }, children: "Choose a logo" }),
      jsx("input", { type: "search", value: avq, onChange: (e) => setAvq(e.target.value), placeholder: "Search, for example reece", "aria-label": "Search logos", style: { width: "100%", boxSizing: "border-box", height: 38, borderRadius: 10, border: "1px solid #434343", padding: "0 12px", fontSize: 14, marginBottom: 8, outline: "none" } }),
      jsx("div", { style: { height: 3 * 76 + 2 * 8 + 12, overflowY: "auto", WebkitOverflowScrolling: "touch", border: "1px solid #E1DCD7", borderRadius: 12, padding: 6, boxSizing: "border-box" }, children: avs === null ? jsx("div", { style: { fontSize: 13, color: MX.grey, padding: 8 }, children: "Looking." }) : (() => {
        const ws = avq.toLowerCase().split(/\s+/).filter(Boolean);
        const shown = avs.filter((a) => ws.every((w) => a.name.toLowerCase().includes(w)));
        return shown.length ? jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }, children: shown.map((a) => jsx("button", { type: "button", "aria-label": a.name, title: a.name, onClick: () => useAvatar(a), style: { padding: 0, border: "1px solid #E1DCD7", borderRadius: 12, backgroundColor: "#fff", cursor: "pointer", height: 76, overflow: "hidden" }, children: jsx("img", { alt: "", src: a.data, style: { width: "100%", height: "100%", objectFit: "contain", display: "block" } }) }, a.name)) }) : jsx("div", { style: { fontSize: 13, color: MX.grey, padding: 8 }, children: "No logos found." });
      })() }),
      jsx("div", { style: { display: "flex", gap: 10, marginTop: 10 }, children: [jsx(MxTopBtn, { label: "From this device", Icon: BsEnvelope, onClick: () => { setPickOpen(false); file.current && file.current.click(); } }, "dev"), jsx(MxTopBtn, { label: "Cancel", Icon: L_X, onClick: () => setPickOpen(false) }, "cx")] })
    ] }) }) : null
  ] });
}

function mxTripleOf(o) {
  const full = o.find((q) => q.kind === "full"), icon = o.find((q) => q.kind === "icon"), text = o.find((q) => q.kind === "text");
  const out = [];
  if (full) out.push({ kind: "full", label: "Full logo", url: full.url });
  if (text) out.push({ kind: "text", label: "Text only", url: text.url });
  if (icon) out.push({ kind: "icon", label: "Icon only", url: icon.url });
  return out;
}

async function mxSigLogo(box, msg, out) {
  try {
    const r = await mailApi.message(box, msg);
    if (!r || !r.ok || !r.html) return "";
    const doc = new DOMParser().parseFromString(String(r.body || ""), "text/html");
    const srcs = [...doc.querySelectorAll("img")].map((i) => i.getAttribute("src") || "").filter((s) => /^(data:image|https:)/i.test(s));
    const uniq = []; for (const s of srcs) if (!uniq.includes(s)) uniq.push(s);
    let fallback = "";
    for (const src of uniq.slice(-8)) {
      try {
        let data = src;
        if (!/^data:/i.test(data)) { const x = await mailApi.act("imgproxy", { id: box, url: data }); if (!x || !x.ok) continue; data = x.data; }
        const im = await mxLoadImg(data);
        const o = mxLogoOptions(im);
        // Only the picture of the logo, never the words: the icon is what is used.
        const icon = o.find((q) => q.kind === "icon");
        if (icon) { if (out) out.tri = [icon]; return icon.url; }
        if (!fallback && o.length) fallback = o[0].url;
      } catch (e) {}
    }
    return fallback;
  } catch (e) {}
  return "";
}

// The record of every Microsoft refusal, slow call and failed connection, newest first. Tayler only.
function MxMicrosoftLog({ state, onClose, onBack }) {
  const fmt = (iso) => { try { return new Date(iso).toLocaleString("en-AU", { timeZone: "Australia/Melbourne", day: "2-digit", month: "2-digit", year: "numeric", hour: "numeric", minute: "2-digit", second: "2-digit" }).replace(/\//g, ".").replace(",", ""); } catch (e) { return String(iso); } };
  const rows = state.rows;
  const [said, setSaid] = useState("");
  // The whole log as plain text, so it can be copied into a chat or saved as a file.
  const asText = () => "Microsoft Log, read " + fmt(new Date().toISOString()) + "\n\n" + (rows || []).map((x) => [fmt(x.at) + ", " + x.kind, x.path, `First answer ${x.first_status || "none"}, final ${x.final_status || "none"}, ${x.tries} tries, waited ${Math.round((x.waited_ms || 0) / 1000)} seconds, took ${Math.round((x.took_ms || 0) / 1000)} seconds, calls in the minute ${x.calls_minute}` + (x.retry_after ? `, Microsoft asked for ${x.retry_after} seconds` : ""), x.request_id ? "Request id " + x.request_id : "", x.reply ? "Microsoft said: " + String(x.reply).slice(0, 400) : ""].filter(Boolean).join("\n")).join("\n\n") + "\n";
  const doCopy = () => { mxCopy(asText()); setSaid("Copied"); setTimeout(() => setSaid(""), 2500); };
  const doSave = () => { try { const b = new Blob([asText()], { type: "text/plain" }); const u = URL.createObjectURL(b); const a = document.createElement("a"); a.href = u; a.download = "Microsoft Log.txt"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); setSaid("Saved"); setTimeout(() => setSaid(""), 2500); } catch (e) { setSaid("Could not save"); } };
  const tb = { height: 32, padding: "0 14px", margin: 0, border: `1px solid ${MX.line}`, borderRadius: 8, backgroundColor: "#fff", color: MX.ink, fontFamily: MX_FONT, fontSize: 13, cursor: "pointer" };
  return jsx("div", { onClick: onClose, style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 400, fontFamily: MX_FONT, backgroundColor: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }, children: jsxs("div", { role: "dialog", "aria-label": "Microsoft Log", onClick: (e) => e.stopPropagation(), style: { width: "100%", maxWidth: 560, maxHeight: "86vh", overflowY: "auto", backgroundColor: "#fff", borderRadius: 14, padding: "18px 20px", boxSizing: "border-box", fontFamily: MX_FONT, color: MX.ink, boxShadow: "0 12px 40px rgba(0,0,0,0.3)" }, children: [
    jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }, children: [
      jsx("div", { style: { fontSize: 17, fontWeight: 700 }, children: "Microsoft Log" }),
      jsx(MxCircle, { Icon: L_X, aria: "Back to settings", onClick: onBack })
    ] }),
    jsx("div", { style: { fontSize: 12, color: MX.grey, marginBottom: 10 }, children: "Newest first. Calls in the minute is how many calls Reservoir made to Microsoft in the minute before, on the server that handled it." }),
    rows && rows.length ? jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }, children: [
      jsx("button", { type: "button", onClick: doCopy, style: tb, children: "Copy Log" }),
      jsx("button", { type: "button", onClick: doSave, style: tb, children: "Save As Text File" }),
      said ? jsx("span", { style: { fontSize: 12, color: MX.grey }, children: said }) : null
    ] }) : null,
    state.err ? jsx("div", { style: { fontSize: 13, color: MX.deep, marginBottom: 8 }, children: state.err }) : null,
    rows === null ? jsx("div", { style: { fontSize: 13, color: MX.grey }, children: "Loading" }) : rows.length === 0 && !state.err ? jsx("div", { style: { fontSize: 13, color: MX.grey }, children: "Nothing recorded yet. Microsoft has not refused or delayed a call since this log started." }) : rows.map((x, i) => jsxs("div", { style: { padding: "10px 0", borderTop: i ? `1px solid ${MX.line}` : "none", fontSize: 12, lineHeight: "17px" }, children: [
      jsx("div", { style: { fontSize: 13, fontWeight: 600 }, children: `${fmt(x.at)}, ${x.kind}` }),
      jsx("div", { style: { color: MX.grey, wordBreak: "break-all" }, children: x.path }),
      jsx("div", { children: `First answer ${x.first_status || "none"}, final ${x.final_status || "none"}, ${x.tries} tries, waited ${Math.round((x.waited_ms || 0) / 1000)} seconds, took ${Math.round((x.took_ms || 0) / 1000)} seconds. Calls in the minute: ${x.calls_minute}.` + (x.retry_after ? ` Microsoft asked for ${x.retry_after} seconds.` : "") }),
      x.request_id ? jsx("div", { style: { color: MX.grey, wordBreak: "break-all" }, children: `Request id ${x.request_id}` }) : null,
      x.reply ? jsx("div", { style: { color: MX.grey, wordBreak: "break-word" }, children: `Microsoft said: ${String(x.reply).slice(0, 300)}` }) : null
    ] }, i))
  ] }) });
}

function MxApprovals({ onClose, onBack }) {
  const [items, setItems] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState("");
  const fileRef = useRef(null);
  const [pick, setPick] = useState("");
  const [scan, setScan] = useState("");
  const [sug, setSug] = useState({});
  const load = () => mailApi.act("approvalscan", { id: "tayler" }).catch(() => null).then((sc) => { setScan(sc && sc.info ? sc.info.map((x) => `${x.box}: ${x.senders} senders, ${x.contacts} contacts, ${x.added} added${x.note ? " (" + x.note.trim() + ")" : ""}`).join(". ") : "The scan did not run."); return mailApi.act("approvals", { id: "tayler" }); }).then((r) => { if (r && r.ok) setItems(r.items || []); else { setItems([]); setErr((r && r.error) || "Could not load."); } }).catch(() => { setItems([]); setErr("Could not load."); });
  useEffect(() => { if (PREVIEW_BYPASS_AUTH) { setItems([{ email: "maintenance@vestbuild.com", name: "", logo: true, count: 1 }, { email: "hello@foxbuildinggroup.com.au", name: "Fox Building Group", logo: false, count: 1 }]); return; } load(); }, []);
  useEffect(() => {
    let live = true;
    (async () => {
      for (const x of items || []) {
        if (!live) return;
        if (x.logo || !x.msg || sug[x.email] !== undefined) continue;
        const hold = {};
        const u = await mxSigLogo(x.box, x.msg, hold);
        if (live) { if (hold.tri) setSugTri((t) => ({ ...t, [x.email]: hold.tri })); setSug((s) => ({ ...s, [x.email]: u })); }
      }
    })();
    return () => { live = false; };
  }, [items]);
  const done = (email) => setItems((l) => (l || []).filter((x) => x.email !== email));
  const go = async (email, op) => {
    setBusy(email); setErr("");
    try {
      if (PREVIEW_BYPASS_AUTH) { done(email); return; }
      if (op === "approve" && sug[email]) { const sv = await mailApi.act("logosave", { id: "tayler", email, data: sug[email] }); if (sv && sv.ok) window.dispatchEvent(new Event("mx-logo")); }
      const r = await mailApi.act("approvalact", { id: "tayler", email, op });
      if (r && r.ok) { done(email); if (op === "approve" && r.contact) setCard(r.contact); } else setErr((r && r.error) || "That did not save.");
    } catch (e) { setErr("That did not save."); }
    setBusy("");
  };
  const [card, setCard] = useState(null);
  const [avFor, setAvFor] = useState("");
  const [avSig, setAvSig] = useState(null);
  const [sugTri, setSugTri] = useState({});
  const [tapFor, setTapFor] = useState("");
  const [tapOpts, setTapOpts] = useState(null);
  const [avList, setAvList] = useState(null);
  const [avQ, setAvQ] = useState("");
  const openTap = async (email, src) => {
    if (sugTri[email] && sugTri[email].length) { setTapFor(email); setTapOpts(sugTri[email]); return; }
    if (!src) { openAv(email); return; }
    setTapFor(email); setTapOpts(null);
    try {
      const im = await mxLoadImg(src);
      const o = mxTripleOf(mxLogoOptions(im));
      if (o.length > 1) setTapOpts(o); else { setTapFor(""); openAv(email); }
    } catch (e) { setTapFor(""); openAv(email); }
  };
  const useTap = (url) => { const email = tapFor; setTapFor(""); setAvFor(email); useAvFor(email, url); };
  const openAv = async (email) => {
    setAvFor(email); setAvQ(""); setAvSig(null);
    const row = (items || []).find((q) => q.email === email);
    if (row && row.msg && !PREVIEW_BYPASS_AUTH) mxSigOptions(row.box, row.msg).then((o) => setAvSig(o)).catch(() => setAvSig([]));
    else setAvSig([]);
    if (avList || PREVIEW_BYPASS_AUTH) return;
    try {
      const r = await mailApi.act("avataropts", { id: "tayler" });
      setAvList(r && r.ok ? r.items : []);
      if (!r || !r.ok) setErr((r && r.error) || "The avatars could not be read.");
    } catch (e) { setAvList([]); setErr("The avatars could not be read."); }
  };
  const useAv = (data) => useAvFor(avFor, data);
  const useAvFor = async (email, data) => {
    setAvFor("");
    if (!email) return;
    setBusy(email); setErr("");
    try {
      if (!PREVIEW_BYPASS_AUTH) {
        const sv = await mailApi.act("logosave", { id: "tayler", email, data });
        if (!sv || !sv.ok) { setErr((sv && sv.error) || "That logo did not save."); setBusy(""); return; }
        window.dispatchEvent(new Event("mx-logo"));
      }
      await go(email, "approve");
    } catch (e) { setErr("That did not save."); setBusy(""); }
  };
  const change = async (file) => {
    const email = pick; setPick("");
    if (!file || !email) return;
    setBusy(email); setErr("");
    try {
      let im = null, why = "";
      const ou = URL.createObjectURL(file);
      try { im = await mxLoadImg(ou); } catch (e) { why = "load"; }
      if (!im) {
        try { const bm = await createImageBitmap(file); const cv0 = document.createElement("canvas"); cv0.width = bm.width; cv0.height = bm.height; cv0.getContext("2d").drawImage(bm, 0, 0); im = await mxLoadImg(cv0.toDataURL("image/png")); } catch (e) { why = "decode"; }
      }
      URL.revokeObjectURL(ou);
      if (!im) { setErr(file.size === 0 ? "That file is empty. It is probably still in the cloud, not downloaded to this Mac. Download it first, then try again." : "That picture cannot be opened (" + (file.type || "no type") + ", " + Math.round(file.size / 1024) + " KB, " + why + ")."); setBusy(""); return; }
      const iw = im.naturalWidth || im.width || 512, ih = im.naturalHeight || im.height || 512;
      const side = Math.min(iw, ih);
      const data = mxSquare(im, (iw - side) / 2, (ih - side) / 2, side, side);
      if (!PREVIEW_BYPASS_AUTH) {
        const sv = await mailApi.act("logosave", { id: "tayler", email, data });
        if (!sv || !sv.ok) { setErr((sv && sv.error) || "That logo did not save."); setBusy(""); return; }
        window.dispatchEvent(new Event("mx-logo"));
      }
      await go(email, "approve");
    } catch (e) { setErr("That did not save. " + String(e && e.message || e).slice(0, 80)); setBusy(""); }
  };
  return jsxs(Fragment, { children: [jsx("div", { onClick: onClose, style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 400, fontFamily: MX_FONT, backgroundColor: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }, children: jsxs("div", { role: "dialog", "aria-label": "Contact Approvals", onClick: (e) => e.stopPropagation(), style: { width: "100%", maxWidth: 440, maxHeight: "86vh", overflowY: "auto", backgroundColor: "#fff", borderRadius: 14, padding: "18px 20px", boxSizing: "border-box", fontFamily: MX_FONT, color: MX.ink, boxShadow: "0 12px 40px rgba(0,0,0,0.3)" }, children: [
    jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }, children: [
      jsxs("button", { type: "button", "aria-label": "Back to settings", onClick: onBack, style: { display: "flex", alignItems: "center", gap: 8, border: 0, margin: 0, padding: "8px 0", backgroundColor: "transparent", cursor: "pointer", color: MX.ink, fontFamily: MX_FONT, fontSize: 17, fontWeight: 700 }, children: [jsx(L_ChevronLeft, { size: 18, strokeWidth: ICON.stroke, color: MX.ink }), "Contact Approvals"] }),
      jsx(MxCircle, { Icon: L_X, aria: "Close", onClick: onClose })
    ] }),
    jsx("input", { ref: fileRef, type: "file", accept: "image/*", style: { display: "none" }, onChange: (e) => { const f = e.target.files && e.target.files[0]; e.target.value = ""; change(f); } }),
    tapFor ? jsx("div", { onClick: () => setTapFor(""), style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 410, backgroundColor: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }, children: jsxs("div", { role: "dialog", "aria-label": "Pick a version", onClick: (e) => e.stopPropagation(), style: { width: "100%", maxWidth: 440, backgroundColor: "#fff", borderRadius: 14, padding: "18px 20px", boxSizing: "border-box", fontFamily: MX_FONT, color: MX.ink, boxShadow: "0 12px 40px rgba(0,0,0,0.3)" }, children: [
      jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }, children: [
        jsx("div", { style: { fontSize: 17, fontWeight: 700 }, children: "Pick a version" }),
        jsx(MxCircle, { Icon: L_X, aria: "Close", onClick: () => setTapFor("") })
      ] }),
      tapOpts === null ? jsx("div", { style: { fontSize: 13, color: MX.grey, padding: "12px 0" }, children: "Looking." }) : jsx("div", { style: { display: "flex", gap: 12, justifyContent: "center" }, children: tapOpts.map((o) => jsxs("button", { key: o.kind, type: "button", "aria-label": o.label, onClick: () => useTap(o.url), style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 6, border: 0, background: "transparent", padding: 0, margin: 0, cursor: "pointer", fontFamily: MX_FONT, color: MX.ink }, children: [
        jsx("img", { alt: "", src: o.url, style: { width: 92, height: 92, borderRadius: 12, border: "1px solid #E1DCD7", backgroundColor: "#fff", display: "block" } }),
        jsx("span", { style: { fontSize: 12 }, children: o.label })
      ] })) })
    ] }) }) : null,
    avFor ? jsx("div", { onClick: () => setAvFor(""), style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 410, backgroundColor: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }, children: jsxs("div", { role: "dialog", "aria-label": "Choose a logo", onClick: (e) => e.stopPropagation(), style: { width: "100%", maxWidth: 440, backgroundColor: "#fff", borderRadius: 14, padding: "18px 20px", boxSizing: "border-box", fontFamily: MX_FONT, color: MX.ink, boxShadow: "0 12px 40px rgba(0,0,0,0.3)" }, children: [
      jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }, children: [
        jsx("div", { style: { fontSize: 17, fontWeight: 700 }, children: "Choose a logo" }),
        jsx(MxCircle, { Icon: L_X, aria: "Close", onClick: () => setAvFor("") })
      ] }),
      avSig === null || avSig.length ? jsxs("div", { style: { marginBottom: 12 }, children: [
        jsx("div", { style: { fontSize: 12, color: MX.grey, marginBottom: 6 }, children: "From this email" }),
        avSig === null ? jsx("div", { style: { fontSize: 13, color: MX.grey }, children: "Looking." }) : jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: avSig.map((o, k) => jsx("button", { key: k, type: "button", "aria-label": o.kind === "icon" ? "Icon only" : "Whole logo", title: o.kind === "icon" ? "Icon only" : "Whole logo", onClick: () => useAv(o.url), style: { width: 64, height: 64, borderRadius: 12, border: "1px solid #E1DCD7", backgroundColor: "#fff", padding: 0, margin: 0, cursor: "pointer", overflow: "hidden" }, children: jsx("img", { alt: "", src: o.url, style: { width: "100%", height: "100%", display: "block" } }) })) })
      ] }) : null,
      jsx("input", { type: "search", value: avQ, onChange: (e) => setAvQ(e.target.value), placeholder: "Search, for example reece", "aria-label": "Search logos", style: { width: "100%", boxSizing: "border-box", height: 38, borderRadius: 10, border: "1px solid #E1DCD7", padding: "0 12px", fontSize: 16, fontFamily: MX_FONT, color: MX.ink, marginBottom: 10, outline: "none" } }),
      jsx("div", { style: { height: 3 * 76 + 2 * 8 + 12, overflowY: "auto", WebkitOverflowScrolling: "touch", border: "1px solid #E1DCD7", borderRadius: 12, padding: 6, boxSizing: "border-box" }, children: avList === null ? jsx("div", { style: { fontSize: 13, color: MX.grey, padding: 12 }, children: "Loading." }) : (() => {
        const ws = avQ.toLowerCase().split(/\s+/).filter(Boolean);
        const shown = avList.filter((a) => ws.every((w) => a.name.toLowerCase().includes(w)));
        return shown.length ? jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(4, 76px)", gap: 8, justifyContent: "center" }, children: shown.map((a) => jsx("button", { key: a.name, type: "button", "aria-label": a.name, title: a.name, onClick: () => useAv(a.data), style: { width: 76, height: 76, borderRadius: 12, border: "1px solid #E1DCD7", backgroundColor: "#fff", padding: 0, margin: 0, cursor: "pointer", overflow: "hidden" }, children: jsx("img", { alt: "", src: a.data, style: { width: "100%", height: "100%", display: "block" } }) })) }) : jsx("div", { style: { fontSize: 13, color: MX.grey, padding: 12 }, children: "No logos match." });
      })() }),
      jsx("button", { type: "button", onClick: () => { const e = avFor; setAvFor(""); setPick(e); fileRef.current && fileRef.current.click(); }, style: { marginTop: 12, border: 0, background: "transparent", padding: "6px 0", cursor: "pointer", fontFamily: MX_FONT, fontSize: 13, fontWeight: 700, color: MX.grey }, children: "Choose from this computer" })
    ] }) }) : null,
    items === null ? jsx("div", { style: { fontSize: 13, color: MX.grey, padding: "12px 0" }, children: "Loading." }) : null,
    items && !items.length ? jsx("div", { style: { fontSize: 13, color: MX.grey, padding: "12px 0" }, children: "Nothing waiting." + (scan ? " " + scan : "") }) : null,
    err ? jsx("div", { style: { fontSize: 12, color: "#B3261E", padding: "4px 0" }, children: err }) : null,
    ...(items || []).map((x, i) => jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "10px 0", borderTop: i ? `1px solid ${MX.line}` : 0, opacity: busy === x.email ? 0.5 : 1 }, children: [
      jsx("button", { type: "button", "aria-label": "Choose a logo for " + (x.name || x.email), onClick: () => { if (busy) return; openAv(x.email); }, style: { border: 0, margin: 0, padding: 0, background: "transparent", cursor: "pointer", flexShrink: 0, display: "flex" }, children: sug[x.email] ? jsx("img", { alt: "", src: sug[x.email], style: { width: 36, height: 36, borderRadius: 8, backgroundColor: "#fff", objectFit: "contain", flexShrink: 0 } }) : jsx(MxPhoto, { name: x.name || x.email, email: x.email, boxId: x.box, size: 36 }) }),
      jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [
        jsx("div", { style: { fontSize: 13, fontWeight: 600, wordBreak: "break-all", lineHeight: 1.25 }, children: x.email }),
        x.name ? jsx("div", { style: { fontSize: 12, color: MX.ink, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: x.name }) : null,
        jsx("div", { style: { fontSize: 12, color: MX.grey }, children: x.logo ? "Logo found" : sug[x.email] ? "Logo from signature" : "No logo found" })
      ] }),
      jsx(MxCircle, { Icon: L_Check, size: 30, aria: "Approve", onClick: () => busy ? null : go(x.email, "approve") }),
      jsx(MxCircle, { Icon: L_SquarePen, size: 30, aria: "Change logo", onClick: () => { if (busy) return; openAv(x.email); } }),
      jsx(MxCircle, { Icon: L_X, size: 30, aria: "Skip", onClick: () => busy ? null : go(x.email, "skip") })
    ] }, x.email))
  ] }) }), card ? jsx("div", { style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 420, overflowY: "auto", backgroundColor: C.bg, ...ICON_BG_STYLE }, children: jsx(MxContactCard, { box: "tayler", contact: card, startEdit: true, onChanged: () => {}, onClose: () => setCard(null), onMail: () => {} }) }) : null] });
}

function MxIconPicker({ onClose, onBack }) {
  const [cur, setCur] = useState(mxUnknownIcon());
  const [q, setQ] = useState("");
  const pick = (v) => { mxSetUnknownIcon(v); setCur(v); };
  const cell = (key, on, onClick, children, label) => jsx("button", { key, type: "button", "aria-label": label, "aria-pressed": on, onClick, style: { width: 44, height: 44, borderRadius: 10, border: on ? "2px solid #F36C34" : "1px solid #E1DCD7", backgroundColor: "#fff", padding: 0, margin: 0, cursor: "pointer", fontSize: 24, lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }, children });
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = MX_EMOJI_ALL.filter((x) => words.every((w) => x[1].includes(w)));
  return jsx("div", { onClick: onClose, style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 400, fontFamily: MX_FONT, backgroundColor: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }, children: jsxs("div", { role: "dialog", "aria-label": "Unknown Sender Icon", onClick: (e) => e.stopPropagation(), style: { width: "100%", maxWidth: 440, maxHeight: "86vh", overflowY: "auto", backgroundColor: "#fff", borderRadius: 14, padding: "18px 20px", boxSizing: "border-box", fontFamily: MX_FONT, color: MX.ink, boxShadow: "0 12px 40px rgba(0,0,0,0.3)" }, children: [
    jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }, children: [
      jsxs("button", { type: "button", "aria-label": "Back to settings", onClick: onBack, style: { display: "flex", alignItems: "center", gap: 8, border: 0, margin: 0, padding: "8px 0", backgroundColor: "transparent", cursor: "pointer", color: MX.ink, fontFamily: MX_FONT, fontSize: 17, fontWeight: 700 }, children: [jsx(L_ChevronLeft, { size: 18, strokeWidth: ICON.stroke, color: MX.ink }), "Unknown Sender Icon"] }),
      jsx(MxCircle, { Icon: L_X, aria: "Close", onClick: onClose })
    ] }),
    jsx("div", { style: { fontSize: 12, color: MX.grey, marginBottom: 10 }, children: "Shown for emails from senders with no logo." }),
    jsx("input", { type: "search", value: q, onChange: (e) => setQ(e.target.value), placeholder: "Search, for example pizza", "aria-label": "Search icons", style: { width: "100%", boxSizing: "border-box", height: 38, borderRadius: 10, border: "1px solid #E1DCD7", padding: "0 12px", fontSize: 16, fontFamily: MX_FONT, color: MX.ink, marginBottom: 10, outline: "none" } }),
    jsx("div", { style: { height: 5 * 44 + 4 * 8 + 12, overflowY: "auto", WebkitOverflowScrolling: "touch", border: "1px solid #E1DCD7", borderRadius: 12, padding: 6, boxSizing: "border-box" }, children: jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(5, 44px)", gap: 8, justifyContent: "center" }, children: [
      !words.length ? cell("at", !cur, () => pick(""), jsx(BsAt, { size: 26, color: "#636363" }), "At sign") : null,
      !words.length ? cell("poo", cur === "poo", () => pick("poo"), jsx("img", { alt: "", src: MX_POO_AVATAR, style: { width: 30, height: 30 } }), "Poo") : null,
      ...list.map((x) => cell(x[0], cur === x[0], () => pick(x[0]), x[0], x[1]))
    ] }) })
  ] }) });
}

function MxSettingsPanel({ onClose, onChange }) {
  const [, bump] = useState(0);
  const [pickIc, setPickIc] = useState(false);
  const [sub, setSub] = useState(false);
  const [apv, setApv] = useState(false);
  const [bxs, setBxs] = useState([]);
  const [lg, setLg] = useState(null);
  useEffect(() => { let live = true; mailApi.boxes().then((r) => { if (live && r && r.boxes) setBxs(r.boxes.filter((b) => (rsvStart() === "mail" ? !b.reservoirOnly : true))); }).catch(() => {}); return () => { live = false; }; }, []);
  // Notification time: the same three choices as Reservoir. The picked one is kept on this device's registration. Only the senior levels can change it.
  const [hrs, setHrs] = useState(PREVIEW_BYPASS_AUTH ? "24" : "");
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
    let live = true;
    (async () => {
      try {
        const reg = await pushRegistration();
        const sub = await reg.pushManager.getSubscription();
        if (!sub) return;
        const st = await profileApi(`/api/push/status?endpoint=${encodeURIComponent(sub.endpoint)}`);
        if (live && st && st.subscribed) setHrs(st.mode === "0600-1800" || st.mode === "24" ? st.mode : "default");
      } catch (e) { /* the row stays hidden until the device is registered */ }
    })();
    return () => { live = false; };
  }, []);
  const pickHrs = async (pick) => {
    setHrs(pick);
    if (PREVIEW_BYPASS_AUTH) return;
    try {
      const reg = await pushRegistration();
      const sub = await reg.pushManager.getSubscription();
      if (sub) await profileApi("/api/push/hours", { method: "POST", body: JSON.stringify({ endpoint: sub.endpoint, mode: pick }) });
    } catch (e) { /* the list shows the choice again the next time settings open */ }
  };
  if (lg) return jsx(MxMicrosoftLog, { state: lg, onClose, onBack: () => setLg(null) });
  if (apv) return jsx(MxApprovals, { onClose, onBack: () => setApv(false) });
  if (pickIc) return jsx(MxIconPicker, { onClose, onBack: () => setPickIc(false) });
  return jsx("div", { onClick: onClose, style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 400, fontFamily: MX_FONT, backgroundColor: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }, children: jsxs("div", { role: "dialog", "aria-label": "Weir Email Settings", onClick: (e) => e.stopPropagation(), style: { width: "100%", maxWidth: 440, maxHeight: "86vh", overflowY: "auto", backgroundColor: "#fff", borderRadius: 14, padding: "18px 20px", boxSizing: "border-box", fontFamily: MX_FONT, color: MX.ink, boxShadow: "0 12px 40px rgba(0,0,0,0.3)" }, children: [
    jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }, children: [
      jsx("div", { style: { fontSize: 17, fontWeight: 700 }, children: "Weir Email Settings" }),
      jsx(MxCircle, { Icon: L_X, aria: "Close settings", onClick: onClose })
    ] }),
    ...(sub ? [
      jsxs("button", { type: "button", "aria-label": "Back to settings", onClick: () => setSub(false), style: { display: "flex", alignItems: "center", gap: 8, border: 0, margin: "0 0 4px", padding: "8px 0", backgroundColor: "transparent", cursor: "pointer", color: MX.ink, fontFamily: MX_FONT, fontSize: 14, fontWeight: 600 }, children: [jsx(L_ChevronLeft, { size: 18, strokeWidth: ICON.stroke, color: MX.ink }), "Mailbox Notifications"] }),
      ...bxs.map((b, i) => { const lab = b.label || MAIL_LABELS[b.id] || b.id; const on = !mxMuted().includes(b.id); return jsxs("button", { type: "button", role: "switch", "aria-checked": on, "aria-label": `${lab} notifications`, onClick: () => { mxSetMuted(b.id, on); bump((t) => t + 1); onChange && onChange(); mxSyncPush(); }, style: { display: "flex", alignItems: "center", gap: 12, width: "100%", border: 0, margin: 0, padding: "12px 0", textAlign: "left", cursor: "pointer", backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, borderTop: i ? `1px solid ${MX.line}` : 0 }, children: [
        jsx("div", { style: { flexGrow: 1, minWidth: 0, fontSize: 14, fontWeight: 600 }, children: lab }),
        jsx("span", { style: { width: 42, height: 24, borderRadius: 12, backgroundColor: on ? MX.deep : "#C9C4BF", position: "relative", flexShrink: 0, transition: "background-color 150ms" }, children: jsx("span", { style: { position: "absolute", top: 2, left: on ? 20 : 2, width: 20, height: 20, borderRadius: 10, backgroundColor: "#fff", transition: "left 150ms" } }) })
      ] }, b.id); })
    ] : []),
    ...(sub ? [] : MX_SETTINGS.map((x, i) => { const on = mxPref(x.key); return jsxs("button", { type: "button", role: "switch", "aria-checked": on, onClick: () => { mxSetPref(x.key, !on); bump((t) => t + 1); onChange && onChange(); if (x.push) { if (x.key === "mailNotify" && !on) mxRegisterPush(true); else mxSyncPush(); } }, style: { display: "flex", alignItems: "center", gap: 12, width: "100%", border: 0, margin: 0, padding: "12px 0", textAlign: "left", cursor: "pointer", backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, borderTop: i ? `1px solid ${MX.line}` : 0 }, children: [
      jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [jsx("div", { style: { fontSize: 14, fontWeight: 600 }, children: x.label }), jsx("div", { style: { fontSize: 12, color: MX.grey, marginTop: 2 }, children: x.hint })] }),
      jsx("span", { style: { width: 42, height: 24, borderRadius: 12, backgroundColor: on ? MX.deep : "#C9C4BF", position: "relative", flexShrink: 0, transition: "background-color 150ms" }, children: jsx("span", { style: { position: "absolute", top: 2, left: on ? 20 : 2, width: 20, height: 20, borderRadius: 10, backgroundColor: "#fff", transition: "left 150ms" } }) })
    ] }, x.key); })),
    sub || bxs.length < 2 || !mxPref("mailNotify") ? null : jsxs("button", { type: "button", "aria-label": "Notifications for each mailbox", onClick: () => setSub(true), style: { display: "flex", alignItems: "center", gap: 12, width: "100%", border: 0, margin: 0, padding: "12px 0", textAlign: "left", cursor: "pointer", backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, borderTop: `1px solid ${MX.line}` }, children: [
      jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [jsx("div", { style: { fontSize: 14, fontWeight: 600 }, children: "Mailbox Notifications" }), jsx("div", { style: { fontSize: 12, color: MX.grey, marginTop: 2 }, children: mxMuted().length ? `${mxMuted().length} mailbox${mxMuted().length === 1 ? "" : "es"} switched off` : "Choose which mailboxes send notifications." })] }),
      jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: MX.ink, style: { flexShrink: 0 } })
    ] }, "mbn"),
    sub ? null : hrs && (PREVIEW_BYPASS_AUTH || hasAccess("Access2")) ? jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, width: "100%", boxSizing: "border-box", padding: "10px 0", fontFamily: MX_FONT, color: MX.ink }, children: [
      jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [jsx("div", { style: { fontSize: 14, fontWeight: 600 }, children: "Notification Time" }), jsx("div", { style: { fontSize: 12, color: MX.grey, marginTop: 2 }, children: PUSH_MODE_LABELS[hrs] || PUSH_MODE_LABELS["default"] })] }),
      jsxs("span", { style: { position: "relative", display: "flex", alignItems: "center", justifyContent: "center", width: 36, height: 36, flexShrink: 0 }, children: [
        jsx(BsShieldFillCheck, { size: 18, color: DEV_GREEN }),
        jsxs("select", { "aria-label": "Change notification time", value: hrs, onChange: (e) => e.target.value && pickHrs(e.target.value), style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer", fontSize: 16 }, children: [
          jsx("option", { value: "default", children: "Business hours, Monday to Friday" }, "d"),
          jsx("option", { value: "0600-1800", children: "6:00am to 6:00pm, Monday to Friday" }, "s"),
          jsx("option", { value: "24", children: "All hours, 24/7" }, "a")
        ] })
      ] })
    ] }, "nt") : null,
    sub ? null : jsxs("button", { type: "button", "aria-label": "Unknown Sender Icon", onClick: () => setPickIc(true), style: { display: "flex", alignItems: "center", gap: 12, width: "100%", border: 0, margin: 0, padding: "12px 0", textAlign: "left", cursor: "pointer", backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, borderTop: `1px solid ${MX.line}` }, children: [
      jsx(BsAt, { size: 18, color: MX.ink, style: { flexShrink: 0 } }),
      jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [jsx("div", { style: { fontSize: 14, fontWeight: 600 }, children: "Unknown Sender Icon" }), jsx("div", { style: { fontSize: 12, color: MX.grey, marginTop: 2 }, children: "Shown when an email has no logo" })] }),
      jsx(MxAvatar, { name: "~", size: 28 }),
      jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: MX.ink, style: { flexShrink: 0 } })
    ] }, "uic"),
    sub || !mxIsMe() ? null : jsxs("button", { type: "button", "aria-label": "Contact Approvals", onClick: () => setApv(true), style: { display: "flex", alignItems: "center", gap: 12, width: "100%", border: 0, margin: 0, padding: "12px 0", textAlign: "left", cursor: "pointer", backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, borderTop: `1px solid ${MX.line}` }, children: [
      jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [jsx("div", { style: { fontSize: 14, fontWeight: 600 }, children: "Contact Approvals" }), jsx("div", { style: { fontSize: 12, color: MX.grey, marginTop: 2 }, children: "New senders waiting for you to approve, change or skip." })] }),
      jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: MX.ink, style: { flexShrink: 0 } })
    ] }, "apv"),
    sub || !mxIsMe() ? null : jsxs("button", { type: "button", "aria-label": "Microsoft Log", onClick: () => { setLg({ rows: null, err: "" }); profileApi("/api/mail/graphlog").then((r) => setLg({ rows: (r && r.rows) || [], err: r && r.error ? String(r.error) : "" })).catch((e) => setLg({ rows: [], err: String(e && e.message || e).slice(0, 160) })); }, style: { display: "flex", alignItems: "center", gap: 12, width: "100%", border: 0, margin: 0, padding: "12px 0", textAlign: "left", cursor: "pointer", backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, borderTop: `1px solid ${MX.line}` }, children: [
      jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [jsx("div", { style: { fontSize: 14, fontWeight: 600 }, children: "Microsoft Log" }), jsx("div", { style: { fontSize: 12, color: MX.grey, marginTop: 2 }, children: "Every time Microsoft refused, delayed or dropped a call" })] }),
      jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: MX.ink, style: { flexShrink: 0 } })
    ] }, "mlog"),
    sub ? null : jsx("div", { key: "ver", style: { fontSize: 12, color: MX.grey, marginTop: 10, paddingTop: 10, textAlign: "center" }, children: String(APP_VERSION).replace(/^Reservoir-/, "").replace("-", " ") })
  ] }) });
}

var MX_OPEN = { key: "", map: {} };

var MX_KEEP = {};

function MxSearchTop({ q, onChange, run, onFull, asked }) {
  const inp = useRef(null);
  return jsxs("div", { style: { position: "relative", width: "100%", height: 36, flexShrink: 0 }, children: [
    jsx("input", { ref: inp, "aria-label": "Search email", enterKeyHint: "search", value: q, onChange: (e) => onChange(e.target.value), onKeyDown: (e) => { if (e.key === "Enter") run(); if (e.key === "Escape") onChange(""); }, placeholder: "Search mail", style: { position: "absolute", right: 0, top: 0, display: "block", width: "100%", boxSizing: "border-box", height: 36, margin: 0, border: "1px solid #434343", outline: "none", borderRadius: 10, padding: "0 40px 0 14px", backgroundColor: "#fff", fontFamily: MX_FONT, fontSize: 14, color: MX.ink } }),
    jsx("button", { type: "button", "data-nohover": "1", "aria-label": asked ? "Stop search" : "Search", onClick: () => { if (asked) onChange(""); else if (q.trim()) run(); else if (inp.current) inp.current.focus(); }, style: { position: "absolute", right: 0, top: 0, width: 36, height: 36, margin: 0, padding: 0, borderRadius: 10, border: 0, backgroundColor: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }, children: asked ? jsx(L_X, { size: 18, strokeWidth: ICON.stroke, color: DANGER_RED }) : jsx(BsSearch, { size: 18, color: MX.ink }) })
  ] });
}

function MxSortBtn({ k, rev, onKey, onRev, showTo, byFolder }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ left: 0, top: 0 });
  const btn = useRef(null);
  const opts = [...(byFolder ? [["folder", "By Folder"]] : []), ["date", "Sort by date"], ["from", "Sort by from"], ...(showTo ? [["to", "Sort by to"]] : []), ["subject", "Sort by subject"], ["mine", "Show my emails"]];
  const kk = k === "to" && !showTo ? "date" : k;
  const toggle = () => { if (!open && btn.current) { const r = btn.current.getBoundingClientRect(); setPos({ left: Math.max(8, Math.min(r.left, window.innerWidth - 222)), top: r.bottom + 8 }); } setOpen((o) => !o); };
  const item = { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", height: 34, margin: 0, padding: "0 10px", border: 0, borderRadius: 7, backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, fontSize: 14, cursor: "pointer", textAlign: "left" };
  const menu = open ? rxCreatePortal(jsxs(Fragment, { children: [
    jsx("div", { onClick: () => setOpen(false), style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 9998 } }),
    jsxs("div", { role: "menu", ref: mxFitRef, style: { position: "fixed", left: pos.left, top: pos.top, zIndex: 9999, width: 210, boxSizing: "border-box", padding: 6, borderRadius: 10, border: "1px solid #434343", backgroundColor: "#ffffff", boxShadow: "0 6px 24px rgba(0,0,0,0.18)", fontFamily: MX_FONT }, children: [
      ...opts.map(([v, t]) => jsxs("button", { type: "button", role: "menuitem", onClick: () => onKey(v), style: { ...item, fontWeight: kk === v ? 700 : 500 }, onMouseEnter: (e) => { e.currentTarget.style.backgroundColor = "#EBEBEB"; }, onMouseLeave: (e) => { e.currentTarget.style.backgroundColor = "transparent"; }, children: [t, kk === v ? jsx(L_Check, { size: 16, strokeWidth: ICON.stroke, color: MX.ink }) : null] }, v))

    ] })
  ] }), document.body) : null;
  return jsxs("div", { ref: btn, style: { position: "relative", flexShrink: 0 }, children: [
    jsx(MxCircle, { Icon: L_Sort, aria: "Sort emails", onClick: toggle, on: open }),
    menu
  ] });
}

function MxRail({ list, folder, onPick, onNewFolder, onRenameFolder, onDeleteFolder, onMoveFolder, onMarkAll, onSettings, onRefresh, onDropMsg, onLogout, onContacts, contactsOn, onContactsClose, menuOn, onUpdate }) {
  const MX_RAIL_W = useMxW().rail;
  const [mopen0, setMopen] = useState(false);
  const mopen = mopen0 || !!contactsOn;
  useEffect(() => {
    if (!mopen0 || contactsOn) return;
    const close = () => setMopen(false);
    let t = setTimeout(close, 10000);
    const bump = () => { clearTimeout(t); t = setTimeout(close, 10000); };
    const arm = setTimeout(() => document.addEventListener("click", close), 0);
    document.addEventListener("mousemove", bump); document.addEventListener("keydown", bump);
    return () => { clearTimeout(t); clearTimeout(arm); document.removeEventListener("click", close); document.removeEventListener("mousemove", bump); document.removeEventListener("keydown", bump); };
  }, [mopen0, contactsOn]);
  const mtile = { width: 36, height: 36, borderRadius: 7, border: "1px solid #434343", boxSizing: "border-box", margin: 0, padding: 0, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#fff", cursor: "pointer" };
  const mbtn = (label, Icon, fn, dim) => jsx("button", { type: "button", "aria-label": label, tabIndex: mopen ? 0 : -1, onClick: () => { setMopen(false); fn(); }, style: { ...mtile, opacity: dim ? 0.4 : 1 }, children: jsx(Icon, { size: 18, strokeWidth: ICON.stroke, color: "#434343" }) }, label);
  const ref = useRef(null);
  const [dropF, setDropF] = useState("");
  const [hovF, setHovF] = useState("");
  const dragFolder = useRef("");
  const [top, setTop] = useState(190);
  const mbKey = list[0] ? String(list[0].id) : "";
  if (MX_OPEN.key !== mbKey && list.length) MX_OPEN = { key: mbKey, map: {} };
  const [, setTickOpen] = useState(0);
  const openMap = MX_OPEN.map;
  const setOpenMap = (fn) => { const n = typeof fn === "function" ? fn(MX_OPEN.map) : fn; MX_OPEN = { key: MX_OPEN.key, map: n }; setTickOpen((t) => t + 1); };
  const [menu, setMenu] = useState(null);
  const [name, setName] = useState("");
  useLayoutEffect(() => {
    const el = document.querySelector("[data-mxfirst]");
    const me = ref.current;
    if (!el || !me) return;
    const body = el.closest("[data-mxbody]");
    if (!body) return;
    const t = Math.round(body.getBoundingClientRect().top - me.getBoundingClientRect().top + (el.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop));
    if (t > 0 && Math.abs(t - top) > 1) setTop(t);
  });
  useEffect(() => {
    if (!menu) return;
    const esc = (e) => { if (e.key === "Escape") setMenu(null); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [menu]);
  const isKid = (f) => !!f.parent || /^Inbox: /.test(f.name);
  const kidParent = (f) => f.parent || "inbox";
  const kidsOf = (id) => list.filter((f) => isKid(f) && kidParent(f) === id);
  const main = list.filter((f) => !isKid(f));
  const byId = new Map(list.map((x) => [x.id, x]));
  const underInbox = (f) => { let c = f, n = 0; while (c && n++ < 12) { if (/^inbox$/i.test(String(c.id)) || /^inbox$/i.test(String(c.name))) return c !== f; c = c.parent ? byId.get(c.parent) : null; } return false; };
  const row = (f, depth) => {
    const sub = depth > 0;
    const on = f.id === folder;
    const mine = kidsOf(f.id);
    const has = mine.length > 0;
    const show = openMap[f.id] === void 0 ? !sub && (/^inbox$/i.test(String(f.id)) || /^inbox$/i.test(String(f.name))) : !!openMap[f.id];
    const flip = (v) => setOpenMap((c) => ({ ...c, [f.id]: v }));
    const canTake = () => { const d = dragFolder.current; if (!d || d === f.id) return false; let c = f, n = 0; while (c && n++ < 12) { if (c.id === d) return false; c = c.parent ? byId.get(c.parent) : null; } return true; };
    return jsxs("button", { type: "button", onMouseEnter: () => setHovF(f.id), onMouseLeave: () => setHovF((c) => c === f.id ? "" : c), draggable: onMoveFolder && !isSys(f) ? true : void 0, onDragStart: onMoveFolder && !isSys(f) ? (e) => { dragFolder.current = f.id; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("application/x-mxfolder", f.id); } : void 0, onDragEnd: () => { dragFolder.current = ""; setDropF(""); }, onDragOver: (e) => { if (dragFolder.current ? !(onMoveFolder && canTake()) : !(onDropMsg && !on)) return; e.preventDefault(); e.dataTransfer.dropEffect = "move"; if (dropF !== f.id) setDropF(f.id); }, onDragLeave: () => setDropF((c) => c === f.id ? "" : c), onDrop: (e) => { if (dragFolder.current) { if (!(onMoveFolder && canTake())) return; e.preventDefault(); setDropF(""); const mine = byId.get(dragFolder.current); dragFolder.current = ""; if (mine) onMoveFolder(mine, f); return; } if (!(onDropMsg && !on)) return; e.preventDefault(); setDropF(""); const id = e.dataTransfer.getData("text/plain"); if (id) onDropMsg(f, id); }, onClick: () => { onPick(f.id); }, onContextMenu: (e) => { e.preventDefault(); setName(""); setMenu({ x: Math.min(e.clientX, window.innerWidth - 230), y: Math.min(e.clientY, window.innerHeight - 260), f, mode: "menu" }); }, "aria-label": `${f.name}${f.unread ? `, ${f.unread} unread` : ""}`, "aria-current": on ? "true" : void 0, "aria-expanded": has ? show : void 0, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, width: "100%", height: 38, margin: "1px 0", padding: sub ? `0 10px 0 ${10 + 28 * depth}px` : "0 10px", border: 0, borderRadius: 10, backgroundColor: on ? MX.ink : dropF === f.id ? "#F3D9CC" : hovF === f.id ? "#EBEBEB" : "transparent", color: on ? "#fff" : MX.ink, fontFamily: MX_FONT, fontSize: 13, fontWeight: on ? 600 : 500, textAlign: "left", cursor: "pointer" }, children: [
      jsxs("span", { style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0, flexGrow: 1 }, children: [sub ? (/^weir\s*sweep$/i.test(String(f.name).replace(/^[^:]*: /, "")) ? jsx(L_Cog, { size: 18, strokeWidth: ICON.stroke, color: MX.red, style: { flexShrink: 0 } }) : null) : jsx(mxFolderIcon(f), { size: 18, color: on ? "#fff" : f.id === "outbox" && f.total > 0 ? MX.red : MX.ink, style: { flexShrink: 0 } }), jsx("span", { style: { minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", ...(f.id === "outbox" && f.total > 0 && !on ? { color: MX.red, fontWeight: 600 } : null) }, children: sub ? f.name.replace(/^[^:]*: /, "") : f.name })] }),
      jsxs("span", { style: { display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }, children: [f.unread && (/^inbox$/i.test(String(f.id)) || underInbox(f)) ? jsx("span", { style: { fontSize: 12, fontWeight: 700, color: on ? "#fff" : MX.deep }, children: f.unread }) : null, has ? jsx("span", { role: "button", "aria-label": show ? "Hide subfolders" : "Show subfolders", onClick: (e) => { e.stopPropagation(); flip(!show); }, style: { display: "flex", alignItems: "center", justifyContent: "center", width: 24, height: 24, borderRadius: 6 }, children: jsx(show ? L_ChevronDown : L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: on ? "#fff" : MX.grey }) }) : null] })
    ] }, f.id);
  };
  // A folder shows its subfolders when open, and every subfolder does the same for its own, at any depth. Only the Inbox starts open.
  const tree = (f, depth) => {
    const kids = kidsOf(f.id);
    const open = openMap[f.id] === void 0 ? kids.length > 0 && depth === 0 && (/^inbox$/i.test(String(f.id)) || /^inbox$/i.test(String(f.name))) : !!openMap[f.id];
    return [row(f, depth), ...(open ? kids.flatMap((k) => tree(k, depth + 1)) : [])];
  };
  const item = (label, fn, Ic) => jsxs("button", { type: "button", role: "menuitem", onClick: fn, style: { display: "flex", alignItems: "center", gap: 10, width: "100%", height: 40, padding: "0 12px", margin: 0, border: 0, borderRadius: 8, backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, fontSize: 14, textAlign: "left", cursor: "pointer" }, children: [Ic ? jsx(Ic, { size: 18, strokeWidth: ICON.stroke, color: MX.ink, style: { flexShrink: 0 } }) : null, jsx("span", { children: label })] }, label);
  const make = () => { const n = name.trim(); if (!n || !menu) return; const f = menu.f; setMenu(null); if (menu.mode === "rename") { onRenameFolder && onRenameFolder(f, n); return; } setOpenMap((c) => ({ ...c, [f.id]: true })); onNewFolder(f.id, n); };
  // Outlook's own folders (Inbox, Drafts and the rest) keep their names and cannot be deleted.
  const isSys = (f) => !f || /^(inbox|drafts|sentitems|deleteditems|archive|junkemail|outbox)$/i.test(String(f.id)) || /^(inbox|drafts|sent items|deleted items|archive|junk email|junk|outbox)$/i.test(String(f.name || ""));
  return jsxs("div", { ref, style: { position: "relative", width: MX_RAIL_W, flexShrink: 0, boxSizing: "border-box", padding: `${top}px 0 28px 20px`, display: "flex", flexDirection: "column", overflow: "hidden" }, children: [
    jsxs("div", { style: { position: "absolute", left: 20, top: MX_HEAD_TOP_WIDE, width: MX_RAIL_W - 20, height: 44, boxSizing: "border-box", borderRadius: 10, backgroundColor: "rgba(255,255,255,0.45)", display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "0 0 0 8px", gap: 10, fontFamily: ALLER_FONT, fontSize: 16, fontWeight: 700, color: MX.ink }, children: [menuOn ? jsx("button", { type: "button", "aria-label": "Weir Mail menu", "aria-expanded": mopen, onClick: () => setMopen((o) => !o), style: { ...mtile, border: "none", backgroundColor: "transparent", width: 30, height: 30 }, children: jsx("img", { src: WEIR_LOGO_SRC, alt: "", draggable: false, style: { width: 26, height: 26, display: "block" } }) }) : jsx("img", { src: WEIR_LOGO_SRC, alt: "", draggable: false, style: { width: 26, height: 26, display: "block" } }), jsx("span", { children: "Weir" })] }),
    menuOn ? jsx("div", { "aria-hidden": !mopen, style: { position: "absolute", left: 20, top: MX_HEAD_TOP_WIDE + 52, width: MX_RAIL_W - 20, height: 44, boxSizing: "border-box", borderRadius: 10, backgroundColor: "rgba(255,255,255,0.45)", display: "flex", alignItems: "center", justifyContent: "center", gap: 14, opacity: mopen ? 1 : 0, transform: mopen ? "translateY(0)" : "translateY(-12px)", pointerEvents: mopen ? "auto" : "none", transition: "opacity 220ms ease, transform 260ms cubic-bezier(.2,.8,.2,1)" }, children: [mbtn("Settings", L_Cog, onSettings), mbtn("Check For Updates", BsArrowRepeatI, onUpdate), mbtn("Contacts", L_Contact, onContacts), mbtn("Log Out", L_LogOut, onLogout)] }) : null,

    menuOn ? jsxs("div", { "aria-hidden": !contactsOn, style: { position: "absolute", left: 20, top: MX_HEAD_TOP_WIDE + 104, width: MX_RAIL_W - 20, height: 44, boxSizing: "border-box", borderRadius: 10, backgroundColor: "rgba(255,255,255,0.45)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 4px 0 14px", fontFamily: ALLER_FONT, fontSize: 15, fontWeight: 700, color: MX.ink, opacity: contactsOn ? 1 : 0, transform: contactsOn ? "translateY(0)" : "translateY(-24px)", pointerEvents: contactsOn ? "auto" : "none", transition: "opacity 220ms ease, transform 260ms cubic-bezier(.2,.8,.2,1)" }, children: [
      jsx("span", { children: "Contacts" }),
      jsx("button", { type: "button", "aria-label": "Close contacts", tabIndex: contactsOn ? 0 : -1, onClick: () => { if (onContactsClose) onContactsClose(); }, style: { ...mtile, border: "1px solid #434343" }, children: jsx(L_X, { size: 18, strokeWidth: ICON.stroke, color: "#434343" }) })
    ] }, "contactsbar") : null,
    contactsOn ? null : jsx("div", { style: { flex: "1 1 auto", minHeight: 0, overflowY: "auto", overscrollBehavior: "none", paddingRight: 0 }, children: jsx(MxCard, { style: { padding: "4px 6px" }, children: main.flatMap((f) => tree(f, 0)) }) }),
    menu ? jsx("div", { onClick: () => setMenu(null), onContextMenu: (e) => { e.preventDefault(); setMenu(null); }, style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 60 } }) : null,
    menu ? jsx("div", { role: "menu", ref: mxFitRef, style: { position: "fixed", left: menu.x, top: menu.y, zIndex: 61, width: 220, boxSizing: "border-box", padding: 6, borderRadius: 12, backgroundColor: "#fff", boxShadow: "0 8px 30px rgba(0,0,0,0.22)", fontFamily: MX_FONT }, children: menu.mode === "menu" ? [
      item("New Folder", () => setMenu({ ...menu, mode: "name" }), L_FolderPlus),
      isSys(menu.f) ? null : item("Rename Folder", () => { setName(menu.f.name.replace(/^[^:]*: /, "")); setMenu({ ...menu, mode: "rename" }); }, L_SquarePen),
      isSys(menu.f) || !onMoveFolder ? null : item("Move to Archive", () => { const f = menu.f; setMenu(null); onMoveFolder(f, { id: "archive" }); }, L_Archive),
      isSys(menu.f) || !onMoveFolder || !menu.f.parent ? null : item("Move to top level", () => { const f = menu.f; setMenu(null); onMoveFolder(f, { id: "msgfolderroot" }); }, L_FolderOut),
      isSys(menu.f) ? null : item("Delete Folder", () => setMenu({ ...menu, mode: "delete" }), L_Trash2),
      item("Mark all as read", () => { const f = menu.f; setMenu(null); onMarkAll(f.id, true); }, L_CheckCheck),
      item("Mark all as unread", () => { const f = menu.f; setMenu(null); onMarkAll(f.id, false); }, BsEnvelope),
      item("Weir Email Settings", () => { setMenu(null); onSettings && onSettings(); }, L_Cog),
      item("Refresh mailboxes", () => { setMenu(null); onRefresh && onRefresh(); }, L_Refresh)
    ] : menu.mode === "delete" ? jsxs("div", { style: { padding: 6 }, children: [
      jsx("div", { style: { fontSize: 13, color: MX.ink, marginBottom: 10, lineHeight: 1.3 }, children: `Delete ${menu.f.name.replace(/^[^:]*: /, "")} and everything in it? It moves to Deleted Items.` }),
      jsxs("div", { style: { display: "flex", justifyContent: "center", gap: 14 }, children: [
        jsx("button", { type: "button", "aria-label": "Cancel", onClick: () => setMenu(null), style: { ...mtile, border: "1px solid #434343" }, children: jsx(L_X, { size: 18, strokeWidth: ICON.stroke, color: "#434343" }) }),
        jsx("button", { type: "button", "aria-label": "Delete folder", onClick: () => { const f = menu.f; setMenu(null); onDeleteFolder && onDeleteFolder(f); }, style: { ...mtile, border: 0, backgroundColor: "#C0392B" }, children: jsx(L_Check, { size: 18, strokeWidth: ICON.stroke, color: "#fff" }) })
      ] })
    ] }) : jsxs("div", { style: { padding: 6 }, children: [
      jsx("div", { style: { fontSize: 12, color: MX.grey, marginBottom: 6 }, children: menu.mode === "rename" ? `Rename ${menu.f.name.replace(/^[^:]*: /, "")}` : `New folder in ${menu.f.name.replace(/^[^:]*: /, "")}` }),
      jsx("input", { "aria-label": "Folder name", autoFocus: true, value: name, onChange: (e) => setName(e.target.value), onKeyDown: (e) => { if (e.key === "Enter") make(); }, placeholder: "Folder name", style: { display: "block", width: "100%", boxSizing: "border-box", height: 38, padding: "0 10px", border: "1px solid #D9D3CF", borderRadius: 8, outline: "none", fontFamily: MX_FONT, fontSize: 14, color: MX.ink } }),
      jsx("button", { type: "button", onClick: make, disabled: !name.trim(), style: { display: "block", width: "100%", height: 38, marginTop: 8, border: 0, borderRadius: 8, backgroundColor: MX.ink, color: "#fff", fontFamily: MX_FONT, fontSize: 14, fontWeight: 600, opacity: name.trim() ? 1 : 0.5, cursor: name.trim() ? "pointer" : "default" }, children: menu.mode === "rename" ? "Rename" : "Create" })
    ] }) }) : null
  ] });
}

function MxCard({ children, style, ...rest }) {
  return jsx("section", { ...rest, style: { borderRadius: 10, backgroundColor: "#fff", boxShadow: "none", padding: "4px 16px", ...style }, children });
}

function MxPill({ label, onClick, disabled, primary, dark }) {
  return jsx("button", { type: "button", onClick, disabled, style: { flex: "1 1 0", minWidth: 0, height: 52, borderRadius: 10, border: 0, margin: 0, padding: "0 12px", fontFamily: MX_FONT, fontWeight: 600, fontSize: 14, cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.5 : 1, color: primary ? "#fff" : dark ? "#fff" : MX.ink, background: primary ? "#F36C34" : dark ? "rgba(255,255,255,0.10)" : "#FBEAE0", boxShadow: "none" }, children: label });
}

var mxIsAndrew = () => /andrew\s+wowk/i.test(`${(MAIL_ME.ent && MAIL_ME.ent.first) || ""} ${(MAIL_ME.ent && MAIL_ME.ent.last) || ""} ${MAIL_ME.fullName || ""} ${MAIL_ME.name || ""}`);

var mxIsMe = () => /tayler\s+reid/i.test(`${(MAIL_ME.ent && MAIL_ME.ent.first) || ""} ${(MAIL_ME.ent && MAIL_ME.ent.last) || ""} ${MAIL_ME.fullName || ""} ${MAIL_ME.name || ""}`);

function mxSquare(im, sx, sy, sw, sh) {
  const N = 224, pad = Math.round(N * 0.1), c = document.createElement("canvas");
  c.width = N; c.height = N;
  const g = c.getContext("2d");
  g.fillStyle = "#fff"; g.fillRect(0, 0, N, N);
  const k = Math.min((N - 2 * pad) / sw, (N - 2 * pad) / sh);
  const w = sw * k, h = sh * k;
  g.drawImage(im, sx, sy, sw, sh, (N - w) / 2, (N - h) / 2, w, h);
  return c.toDataURL("image/png");
}

function mxLogoOptions1(im, gapFrac, gapMin) {
  const out = [];
  const w0 = im.naturalWidth, h0 = im.naturalHeight;
  if (w0 < 12 || h0 < 8) return out;
  // Small email logos are enlarged first so the gap between icon and words can be found.
  const sc = w0 < 900 ? Math.min(8, 900 / w0) : Math.min(1, 1200 / w0), W = Math.round(w0 * sc), H = Math.round(h0 * sc);
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(im, 0, 0, W, H);
  let d = null;
  try { d = g.getImageData(0, 0, W, H).data; } catch (e) { d = null; }
  // Background colour from the picture's border, so an off-white or noisy background is not mistaken for ink.
  const bgc = (() => { if (!d) return [255, 255, 255]; const r = [], g2 = [], b = []; const add = (x, y) => { const i = (y * W + x) * 4; if (d[i + 3] > 40) { r.push(d[i]); g2.push(d[i + 1]); b.push(d[i + 2]); } }; for (let x = 0; x < W; x += 2) { add(x, 0); add(x, H - 1); } for (let y = 0; y < H; y += 2) { add(0, y); add(W - 1, y); } if (!r.length) return [255, 255, 255]; const med = (a) => a.sort((m, n) => m - n)[a.length >> 1]; return [med(r), med(g2), med(b)]; })();
  const isInk = (i) => d[i + 3] > 40 && !(d[i] > 238 && d[i + 1] > 238 && d[i + 2] > 238) && (Math.abs(d[i] - bgc[0]) + Math.abs(d[i + 1] - bgc[1]) + Math.abs(d[i + 2] - bgc[2]) > 90);
  if (d) {
    const ink = (x, y) => isInk((y * W + x) * 4);
    const col = new Array(W).fill(0);
    for (let x = 0; x < W; x++) for (let y = 0; y < H; y += 1) if (ink(x, y)) { col[x] = 1; break; }
    const first = col.indexOf(1);
    if (first >= 0) {
      let x = first; while (x < W && col[x]) x++;
      const gap = Math.max(gapMin, Math.round(W * gapFrac));
      let y2 = x; while (y2 < W && !col[y2]) y2++;
      if (x < W * 0.6 && y2 - x >= gap && y2 < W) {
        let top = H, bot = 0;
        for (let xx = first; xx < x; xx++) for (let yy = 0; yy < H; yy++) if (ink(xx, yy)) { if (yy < top) top = yy; if (yy > bot) bot = yy; }
        if (bot > top && x - first > 20) {
          out.push({ kind: "icon", url: mxSquare(im, first / sc, top / sc, (x - first) / sc, (bot - top + 1) / sc) });
          let l2 = W, r2 = 0, t2 = H, b2 = 0;
          for (let xx = y2; xx < W; xx++) for (let yy = 0; yy < H; yy++) if (ink(xx, yy)) { if (xx < l2) l2 = xx; if (xx > r2) r2 = xx; if (yy < t2) t2 = yy; if (yy > b2) b2 = yy; }
          if (r2 > l2 && b2 > t2) out.push({ kind: "text", url: mxSquare(im, l2 / sc, t2 / sc, (r2 - l2 + 1) / sc, (b2 - t2 + 1) / sc) });
        }
      }
    }
  }
  if (d && !out.length) {
    const ink2 = (x, y) => isInk((y * W + x) * 4);
    const row = new Array(H).fill(0);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (ink2(x, y)) { row[y] = 1; break; }
    const fy = row.indexOf(1);
    if (fy >= 0) {
      let y = fy; while (y < H && row[y]) y++;
      const gy = Math.max(gapMin, Math.round(H * gapFrac));
      let n2 = y; while (n2 < H && !row[n2]) n2++;
      if (y < H * 0.75 && n2 - y >= gy && n2 < H) {
        let l = W, r = 0;
        for (let yy = fy; yy < y; yy++) for (let xx = 0; xx < W; xx++) if (ink2(xx, yy)) { if (xx < l) l = xx; if (xx > r) r = xx; }
        if (r > l && y - fy > 20) {
          out.push({ kind: "icon", url: mxSquare(im, l / sc, fy / sc, (r - l + 1) / sc, (y - fy) / sc) });
          let l2 = W, r2 = 0, t2 = H, b2 = 0;
          for (let yy = n2; yy < H; yy++) for (let xx = 0; xx < W; xx++) if (ink2(xx, yy)) { if (xx < l2) l2 = xx; if (xx > r2) r2 = xx; if (yy < t2) t2 = yy; if (yy > b2) b2 = yy; }
          if (r2 > l2 && b2 > t2) out.push({ kind: "text", url: mxSquare(im, l2 / sc, t2 / sc, (r2 - l2 + 1) / sc, (b2 - t2 + 1) / sc) });
        }
      }
    }
  }
  out.push({ kind: "full", url: mxSquare(im, 0, 0, w0, h0) });
  return out;
}

// Every way of lifting the icon away from the words (loose to tight), then the whole picture last. Duplicates are dropped.
function mxLogoOptions(im) {
  const out = [], seen = new Set();
  let full = null;
  for (const [f, m] of [[0.025, 6], [0.012, 3], [0.005, 1]]) {
    for (const o of mxLogoOptions1(im, f, m)) {
      if (o.kind === "full") { full = o; continue; }
      if (!seen.has(o.url)) { seen.add(o.url); out.push(o); }
    }
  }
  if (!full) full = { kind: "full", url: mxSquare(im, 0, 0, im.naturalWidth, im.naturalHeight) };
  out.push(full);
  return out;
}

// All the picture options found in one email's signature, for the Contact Approvals chooser.
async function mxSigOptions(box, msg) {
  const found = [], seen = new Set();
  try {
    const r = await mailApi.message(box, msg);
    if (!r || !r.ok || !r.html) return found;
    const doc = new DOMParser().parseFromString(String(r.body || ""), "text/html");
    const srcs = [...doc.querySelectorAll("img")].map((i) => i.getAttribute("src") || "").filter((u) => /^(data:image|https:)/i.test(u));
    const uniq = []; for (const u of srcs) if (!uniq.includes(u)) uniq.push(u);
    for (const src of uniq.slice(-6)) {
      try {
        let data = src;
        if (!/^data:/i.test(data)) { const x = await mailApi.act("imgproxy", { id: box, url: data }); if (!x || !x.ok) continue; data = x.data; }
        const im = await mxLoadImg(data);
        for (const o of mxLogoOptions(im)) if (!seen.has(o.url)) { seen.add(o.url); found.push(o); }
      } catch (e) {}
      if (found.length >= 9) break;
    }
  } catch (e) {}
  return found;
}

function MxLogoPicker({ box, html, email, onClose }) {
  const [opts, setOpts] = useState(null);
  const [pick, setPick] = useState(-1);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const dom = String(email || "").split("@")[1] || "";
  useEffect(() => {
    let live = true;
    (async () => {
      const found = [];
      try {
        const doc = new DOMParser().parseFromString(String(html || ""), "text/html");
        const srcs = [...doc.querySelectorAll("img")].map((i) => ({ src: i.getAttribute("src") || "", w: Number(i.getAttribute("width") || 0), h: Number(i.getAttribute("height") || 0) })).filter((i) => /^(data:image|https:)/i.test(i.src) && !/spacer|pixel|track|beacon|open\.|\.gif(\?|$)/i.test(i.src.slice(0, 200)) && !(i.w && i.w < 40) && !(i.h && i.h < 40));
        const uniq = []; for (const i of srcs) if (!uniq.some((u) => u.src === i.src)) uniq.push(i);
        for (const it of uniq.slice(-8)) {
          if (!live) return;
          try {
            let data = it.src;
            if (!/^data:/i.test(data)) { const r = await mailApi.act("imgproxy", { id: box, url: data }); if (!r || !r.ok) continue; data = r.data; }
            const im = await mxLoadImg(data);
            for (const o of mxLogoOptions(im)) found.push(o);
          } catch (e) {}
          if (found.length >= 8) break;
        }
      } catch (e) {}
      if (live) { setOpts(found); setPick(found.length ? 0 : -1); }
    })();
    return () => { live = false; };
  }, []);
  const save = async () => {
    if (busy || pick < 0 || !opts[pick]) return;
    setBusy(true); setMsg("");
    try {
      const r = await mailApi.act("logosave", { id: box, email, data: opts[pick].url });
      if (r && r.ok) {
        for (const k of Object.keys(mailPhotos)) if (k.startsWith("s:") && String(k).split("@")[1] && String(k).split("@")[1].endsWith(dom.split(".").slice(-3).join(".").replace(/^(com|net|org|co)\./, ""))) delete mailPhotos[k];
        for (const k of Object.keys(mailPhotos)) if (k.startsWith("s:") && k.split("@")[1] === dom) delete mailPhotos[k];
        window.dispatchEvent(new Event("mx-logo"));
        onClose();
      } else setMsg((r && r.error) || "That did not save.");
    } catch (e) { setMsg(String(e && e.message || e).slice(0, 120)); }
    setBusy(false);
  };
  return jsx("div", { style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 60 }, children: jsxs(DialogFrame, { scroll: true, onDismiss: onClose, buttons: [{ label: "Cancel", onClick: onClose }, { label: "Save", onClick: save, disabled: busy || pick < 0 }], children: [
    jsx("span", { style: { fontSize: TYPE.body, fontWeight: 700, color: C.text }, children: `Logo for ${dom}` }),
    opts === null ? jsx("span", { style: { fontSize: TYPE.small, color: C.mid }, children: "Looking through the signature" }) : opts.length === 0 ? jsx("span", { style: { fontSize: TYPE.small, color: C.mid }, children: "No logo found in this email." }) : jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: 10 }, children: opts.map((o, i) => jsx("button", { key: i, type: "button", "data-nohover": "1", "aria-label": o.kind === "icon" ? "Icon only" : "Whole logo", onClick: () => setPick(i), style: { width: 84, height: 84, padding: 0, margin: 0, borderRadius: 12, backgroundColor: "#fff", cursor: "pointer", border: `${i === pick ? 3 : 1}px solid ${i === pick ? "#F36C34" : "#d9d9d9"}`, boxSizing: "border-box", overflow: "hidden" }, children: jsx("img", { alt: "", src: o.url, style: { width: "100%", height: "100%", display: "block" } }) })) }),
    msg ? jsx("span", { style: { fontSize: TYPE.small, color: DANGER_RED }, children: msg }) : null
  ] }) });
}


function MxAlert({ text, onOk, onDismiss, head = "Notice", action = "Ready to *Continue*" }) {
  return jsx("div", { role: "alertdialog", "aria-modal": "true", style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 90 }, children: jsx(DialogFrame, { head, onDismiss, submit: { headline: action === "Ready to *Continue*" && typeof text === "string" && text.includes("{logo}") ? "Return to *Email*" : action, onClick: onOk, aria: "OK" }, children: jsx("span", { style: { ...DIALOG.text, display: "block", whiteSpace: "pre-line", wordBreak: "break-word", maxHeight: "50vh", overflowY: "auto" }, children: typeof text === "string" && text.includes("{logo}") ? text.split("{logo}").flatMap((t, i) => i ? [jsx("img", { src: WEIRFIX_LOGO, alt: "", width: 22, height: 22, style: { display: "inline-block", verticalAlign: "middle", margin: "-3px 0 0 3px" } }, "l" + i), t] : [t]) : text }) }) });
}

// Spacing tidy for an email being written: exactly one blank line under the greeting and one before the signature, and never two blank lines in a row anywhere in the message. Works from what is on screen, so pasted or retyped text is fixed too.
function mxTidy(root) {
  if (!root) return;
  const d = root.ownerDocument;
  const blankDiv = () => { const b = d.createElement("div"); b.appendChild(d.createElement("br")); return b; };
  const BLK = /^(DIV|P|UL|OL|LI|BLOCKQUOTE|TABLE|H[1-6])$/;
  const isWs = (n) => n.nodeType === 3 && !String(n.nodeValue).replace(/\u00a0/g, " ").trim();
  const isEmptyBlock = (n) => n.nodeType === 1 && /^(DIV|P)$/.test(n.tagName) && !n.querySelector("img, table, ul, ol") && !String(n.textContent || "").replace(/\u00a0/g, " ").trim() && !Array.from(n.children).some((c) => c.tagName !== "BR" && !isEmptyBlock(c));
  const skip = (n) => n.nodeType === 1 && (n.id === "dfp-sig" || n.id === "dfp-trail");
  const tidy = (c, trim) => {
    let b = 0, sawBr = false, seen = false;
    Array.from(c.childNodes).forEach((n) => {
      if (isWs(n) || skip(n)) return;
      if (n.nodeType === 1 && n.tagName === "BR") {
        if (!seen) { if (trim) n.remove(); return; }
        if (sawBr) { b++; if (b > 1) n.remove(); } else sawBr = true;
        return;
      }
      if (isEmptyBlock(n)) {
        if (!seen) { if (trim) n.remove(); return; }
        b++; if (b > 1) n.remove(); else sawBr = true;
        return;
      }
      seen = true; b = 0;
      if (n.nodeType === 1 && BLK.test(n.tagName) && n.tagName !== "TABLE") { tidy(n, n.id === "dfp-start"); sawBr = true; } else sawBr = false;
    });
    if (trim) { while (c.lastChild && (isWs(c.lastChild) || isEmptyBlock(c.lastChild) || (c.lastChild.nodeType === 1 && c.lastChild.tagName === "BR")) && c.childNodes.length > 1) c.removeChild(c.lastChild); }
  };
  tidy(root, false);
  const kids = () => Array.from(root.childNodes).filter((n) => !isWs(n));
  // one blank line under the greeting (the first line), when body text follows it directly
  const k = kids();
  const g = k.findIndex((n) => !isEmptyBlock(n) && !(n.nodeType === 1 && n.tagName === "BR"));
  if (g >= 0 && k[g].id !== "dfp-start" && !skip(k[g])) {
    const nx = k[g + 1];
    if (nx && !skip(nx) && !isEmptyBlock(nx) && !(nx.nodeType === 1 && nx.tagName === "BR")) root.insertBefore(blankDiv(), nx);
    else if (!nx || (isEmptyBlock(nx) && k[g + 2] === void 0)) { /* nothing follows */ }
  }
  // exactly one blank line before the signature
  const sig = root.querySelector("#dfp-sig");
  if (sig && sig.parentNode) {
    let p = sig.previousSibling;
    while (p && (isEmptyBlock(p) || isWs(p) || (p.nodeType === 1 && p.tagName === "BR"))) { const q = p.previousSibling; p.remove(); p = q; }
    // Blank lines tucked inside the last block of writing (trailing breaks or empty blocks) count too.
    const trimEnd = (el) => {
      for (let g = 0; g < 40; g++) {
        const lc = el.lastChild;
        if (!lc) break;
        if (isWs(lc) || (lc.nodeType === 1 && lc.tagName === "BR")) { lc.remove(); continue; }
        if (lc.nodeType === 1 && /^(DIV|P)$/.test(lc.tagName) && !lc.querySelector("img, table")) { trimEnd(lc); if (isEmptyBlock(lc)) { lc.remove(); continue; } }
        break;
      }
    };
    if (p && p.nodeType === 1 && /^(DIV|P)$/.test(p.tagName) && !skip(p)) trimEnd(p);
    sig.parentNode.insertBefore(blankDiv(), sig);
  }
}

// Blank lines really showing between two lines of the message, read from the screen, so breaks, empty blocks and margins all count the same way.
function mxGapCount(root, a, b) {
  try {
    const d = root.ownerDocument;
    const rect = (l, last) => { const r = d.createRange(); r.setStartBefore(l.nodes[0]); r.setEndAfter(l.nodes[l.nodes.length - 1]); const rs = Array.from(r.getClientRects()).filter((x) => x.height > 0); return rs.length ? (last ? rs[rs.length - 1] : rs[0]) : null; };
    const ra = rect(a, true), rb = rect(b, false);
    if (!ra || !rb) return null;
    const cs = d.defaultView.getComputedStyle(root);
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.25 || 18;
    return Math.max(0, Math.floor((rb.top - ra.bottom + lh * 0.3) / lh));
  } catch (e) { return null; }
}

// Never more than one blank line between two lines of writing, wherever it is in the message.
function mxSingleGaps(root) {
  if (!root) return;
  const blankBlk = (n) => n.nodeType === 1 && /^(DIV|P)$/.test(n.tagName) && !n.querySelector("img, table, ul, ol") && !String(n.textContent || "").replace(/\u00a0/g, " ").trim();
  for (let guard = 0; guard < 60; guard++) {
    const ls = mxLines(root);
    let did = false;
    for (let i = 0; i < ls.length - 1 && !did; i++) {
      const g = mxGapCount(root, ls[i], ls[i + 1]);
      if (g === null || g < 2) continue;
      const A = ls[i].nodes[ls[i].nodes.length - 1], B = ls[i + 1].nodes[0];
      const between = Array.from(root.querySelectorAll("br, div, p")).filter((n) => (A.compareDocumentPosition(n) & 4) && (n.compareDocumentPosition(B) & 4) && !n.contains(A) && !n.contains(B) && !n.closest("#dfp-sig, #dfp-trail"));
      const blanks = between.filter((n) => blankBlk(n) && !between.some((o) => o !== n && o.contains(n) && blankBlk(o)));
      const brs = between.filter((n) => n.tagName === "BR" && !blanks.some((o) => o.contains(n)));
      const cand = blanks.concat(brs).sort((x, y) => (x.compareDocumentPosition(y) & 4 ? -1 : 1));
      if (!cand.length) continue;
      const t = cand[cand.length - 1], par = t.parentNode, nx = t.nextSibling;
      t.remove();
      const g2 = mxGapCount(root, ls[i], ls[i + 1]);
      if (g2 !== null && g2 < 1) { par.insertBefore(t, nx); continue; }
      did = true;
    }
    if (!did) break;
  }
}

// Correction tool helpers. The lines of the message being written (never the signature or the trail below it), so only the current email is checked and fixed.
function mxLines(root) {
  const lines = [];
  let cur = null;
  const flush = () => { if (cur && cur.nodes.length) { const t = cur.nodes.map((n) => n.nodeValue).join("").replace(/\u00a0/g, " "); if (t.trim()) lines.push({ nodes: cur.nodes, text: t }); } cur = null; };
  const BLOCK = /^(DIV|P|LI|UL|OL|BLOCKQUOTE|H[1-6]|TABLE|TR)$/;
  const walk = (n) => {
    if (n.nodeType === 3) { if (!cur) cur = { nodes: [] }; cur.nodes.push(n); return; }
    if (n.nodeType !== 1) return;
    if (n.id === "dfp-trail" || n.id === "dfp-sig") { flush(); return; }
    if (n.tagName === "BR") { flush(); return; }
    const blk = BLOCK.test(n.tagName);
    if (blk) flush();
    n.childNodes.forEach(walk);
    if (blk) flush();
  };
  if (root) root.childNodes.forEach(walk);
  flush();
  return lines;
}

// Puts the corrected lines back. A line that has several pieces of formatting keeps the formatting of its first piece.
function mxSetLines(lines, fixed) {
  lines.forEach((l, i) => {
    const f = fixed[i];
    if (typeof f !== "string" || !f.trim() || f.trim() === l.text.trim()) return;
    const lead = (l.text.match(/^\s*/) || [""])[0];
    const parts = f.trim().split("\n").filter((x) => x.trim());
    l.nodes[0].nodeValue = lead + parts[0].trim();
    for (let k = 1; k < l.nodes.length; k++) l.nodes[k].nodeValue = "";
    // Paragraphs: each further part goes in after a blank line.
    let at = l.nodes[0];
    const doc = at.ownerDocument;
    for (let k = 1; k < parts.length; k++) {
      const b1 = doc.createElement("br"), b2 = doc.createElement("br"), tx = doc.createTextNode(parts[k].trim());
      at.parentNode.insertBefore(b1, at.nextSibling); b1.parentNode.insertBefore(b2, b1.nextSibling); b2.parentNode.insertBefore(tx, b2.nextSibling);
      at = tx;
    }
  });
}

// The very first word of the email always starts with a capital letter.
function mxCapFirst(root) {
  const first = mxLines(root)[0];
  if (!first) return;
  for (const n of first.nodes) {
    const m = n.nodeValue.match(/^(\s*)([a-z])/);
    if (m) { n.nodeValue = m[1] + m[2].toUpperCase() + n.nodeValue.slice(m[0].length); return; }
    if (/\S/.test(n.nodeValue)) return;
  }
}

function MxNote({ children, bad }) {
  return jsx("div", { style: { borderRadius: 10, padding: "12px 16px", margin: "8px 0", fontSize: 13, backgroundColor: bad ? "#FDE7EA" : "#fff", color: bad ? "#E0243A" : MX.ink, boxShadow: "none" }, children });
}


// Several attachments saved to the Mac are packed into one zip, so Downloads gets one file and not a pile. Stored without squeezing, which is all that is needed.
var MX_CRC = null;

function mxCrc32(u8) {
  if (!MX_CRC) { MX_CRC = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; MX_CRC[n] = c >>> 0; } }
  let c = 0xFFFFFFFF;
  for (let i = 0; i < u8.length; i++) c = MX_CRC[(c ^ u8[i]) & 255] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}

function mxZip(files) {
  const enc = new TextEncoder(), now = new Date();
  const dosT = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1), dosD = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const parts = [], central = [], used = new Set();
  let offset = 0;
  for (const f of files) {
    let nm = String(f.name || "file").replace(/[\\/:*?"<>|]/g, "_"), k = 2;
    const dot = nm.lastIndexOf("."), stem = dot > 0 ? nm.slice(0, dot) : nm, ext = dot > 0 ? nm.slice(dot) : "";
    while (used.has(nm.toLowerCase())) nm = `${stem} (${k++})${ext}`;
    used.add(nm.toLowerCase());
    const nb = enc.encode(nm), crc = mxCrc32(f.data), size = f.data.length;
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true); lh.setUint16(10, dosT, true); lh.setUint16(12, dosD, true);
    lh.setUint32(14, crc, true); lh.setUint32(18, size, true); lh.setUint32(22, size, true); lh.setUint16(26, nb.length, true); lh.setUint16(28, 0, true);
    parts.push(new Uint8Array(lh.buffer), nb, f.data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true); ch.setUint16(12, dosT, true); ch.setUint16(14, dosD, true);
    ch.setUint32(16, crc, true); ch.setUint32(20, size, true); ch.setUint32(24, size, true); ch.setUint16(28, nb.length, true); ch.setUint32(42, offset, true);
    central.push(new Uint8Array(ch.buffer), nb);
    offset += 30 + nb.length + size;
  }
  const cdSize = central.reduce((n, a) => n + a.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, cdSize, true); end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, new Uint8Array(end.buffer)], { type: "application/zip" });
}

// Save to OneDrive: the attachments go into a folder under Reservoir Documents, Client Records, New Jobs. The folders already there are listed so a second email for the same job can be put in the same one.
function MxSaveOneDrive({ box, msgId, atts, onClose }) {
  const [folders, setFolders] = useState(null);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => { let live = true; mailApi.act("spwhere", { id: box }).then((r) => { if (live) setFolders(r && r.ok ? r.folders || [] : []); }).catch(() => { if (live) setFolders([]); }); return () => { live = false; }; }, []);
  const save = () => {
    if (!name.trim() || busy) return;
    setBusy(true); setMsg("");
    mailApi.act("spsave", { id: box, msg: msgId, atts: atts.map((a) => a.id), folder: name.trim() }).then((r) => {
      setBusy(false);
      if (r && r.ok) { setDone(true); setMsg(`${r.saved} file${r.saved === 1 ? "" : "s"} saved to New Jobs, ${r.folder}.` + (r.skipped ? ` ${r.skipped} already there, not saved again.` : "") + (r.failed && r.failed.length ? ` Not saved: ${r.failed.join(", ")}.` : "")); }
      else setMsg((r && r.error) || "The files were not saved.");
    }).catch((e) => { setBusy(false); setMsg(String(e && e.message || e).slice(0, 200)); });
  };
  const inp = { width: "100%", boxSizing: "border-box", height: 40, borderRadius: 7, border: `1px solid ${RXD.pale}`, padding: "0 12px", fontFamily: ALLER_FONT, fontSize: 14, color: RXD.ink, backgroundColor: "#fff", outline: "none" };
  const dlg = jsx("div", { style: { position: "fixed", inset: 0, zIndex: 80 }, children: jsx(DialogFrame, { head: "Save to OneDrive", onDismiss: busy ? void 0 : onClose, buttons: done ? [{ label: "Close", Icon: L_Check, color: RXD.orange, onClick: onClose }] : [{ label: "Cancel", onClick: onClose, disabled: busy }, { label: "Save", onClick: save, disabled: !name.trim() || busy }], children: [
    jsx("div", { style: { fontSize: 12, color: RXD.ink, lineHeight: 1.3 }, children: "Reservoir Documents / Client Records / New Jobs" }, "p"),
    !done && folders === null ? jsx("div", { style: { fontSize: 12, color: RXD.ink }, children: "Looking at New Jobs" }, "l") : null,
    !done && folders && folders.length ? jsx("div", { style: { display: "flex", flexDirection: "column", maxHeight: 170, overflowY: "auto", border: `1px solid ${RXD.pale}`, borderRadius: 7 }, children: folders.map((f) => jsx("button", { type: "button", onClick: () => setName(f), style: { textAlign: "left", border: 0, margin: 0, padding: "9px 12px", fontFamily: ALLER_FONT, fontSize: 13.5, color: RXD.ink, cursor: "pointer", backgroundColor: name === f ? "#EBEBEB" : "transparent" }, children: f }, f)) }, "f") : null,
    !done ? jsx("input", { autoFocus: true, "aria-label": "Folder name", placeholder: "Folder name, for example 11 Woolamai", value: name, onChange: (e) => setName(e.target.value), onKeyDown: (e) => { if (e.key === "Enter") save(); }, style: inp }, "n") : null,
    busy ? jsx("div", { style: { fontSize: 12, color: RXD.ink }, children: "Saving" }, "b") : null,
    msg ? jsx("div", { style: { fontSize: 12.5, color: done ? RXD.ink : DANGER_RED, lineHeight: 1.35, whiteSpace: "pre-wrap" }, children: msg }, "m") : null
  ] }) });
  return rxCreatePortal(dlg, document.body);
}

function MailMessage({ box, msgId, folder, targets, onBack, onChanged, onCompose, onOpenOther, onNewContact, showReps, pane, listed, popup }) {
  const openMail = (h) => { const u = String(h).replace(/^mailto:/i, ""); const i = u.indexOf("?"); const a = i < 0 ? u : u.slice(0, i); const q = new URLSearchParams(i < 0 ? "" : u.slice(i + 1)); let to = a; try { to = decodeURIComponent(a); } catch (x) {} onCompose("new", null, { to, cc: q.get("cc") || "", subject: q.get("subject") || "", text: q.get("body") || "" }); };
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(true);
  const [err, setErr] = useState("");
  const [read, setRead] = useState(true);
  const [frame, setFrame] = useState({ w: 0, h: 160, k: 1 });
  const [cats, setCats] = useState({});
  const [mine, setMine] = useState([]);
  const [flag, setFlag] = useState("");
  const [notes, setNotes] = useState([]);
  const [uoff, setUoff] = useState(false);
  const [picking, setPicking] = useState(false);
  const [aro, setAro] = useState(false);
  const [rmenu, setRmenu] = useState(false);
  const [whoOpen, setWhoOpen] = useState({});
  const [reps, setReps] = useState([]);
  useEffect(() => {
    setReps([]);
    if (!showReps) return void 0;
    let live = true;
    mailApi.replies(box, msgId).then((r) => { if (live && r && r.ok && r.replies) setReps(r.replies); }).catch(() => {});
    return () => { live = false; };
  }, [box, msgId, !!showReps]);
  const tmb = (a) => mxPref("thumbs") && MX_IMG_RE.test(String(a.name || ""));
  useEffect(() => { let live = true; const go = () => mailApi.categories(box).then((r) => { if (live && r && r.ok) setCats(mxCatMap(r.categories)); }).catch(() => {}); go(); window.addEventListener("mx-catsrefresh", go); return () => { live = false; window.removeEventListener("mx-catsrefresh", go); }; }, [box]);
  // In the desktop pane this email is also a line in the list, where it can be flagged, tagged or marked read from the hover icons. listed is the list's copy, and the pane follows it.
  const lf = listed ? listed.flag || "" : null, lr = listed ? !!listed.read : null, lc = listed ? (listed.categories || []).join("\n") : null;
  useEffect(() => { if (!listed) return; setFlag(lf); setRead(lr); setMine(listed.categories || []); }, [lf, lr, lc]);
  useEffect(() => {
    let live = true;
    setBusy(true);
    setErr("");
    mailApi.message(box, msgId, true).then((r) => {
      if (!live) return;
      setRes(r);
      setBusy(false);
      if (r && r.ok) {
        setMine(r.categories || []);
        setFlag(r.flag || "");
        setNotes(r.notes || []);
        setUoff(!!r.urgentOff);
        if (r.imid) onChanged(msgId, { imid: r.imid, note: (r.notes || []).length, noteFlash: !!r.noteFlash, uoff: !!r.urgentOff, ub: /\burgent\b/i.test(String(r.body || "").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").slice(0, 3000)) });
        const first = MX_CUR !== msgId && !MX_KEEP[msgId];
        MX_CUR = msgId;
        setRead(!!r.read || (first && mxPref("markRead")));
        if (!r.read && first && mxPref("markRead")) { mailApi.act("read", { id: box, msg: msgId, read: true }).catch(() => {}); onChanged(msgId, { read: true }); }
      }
    }).catch((e) => { if (live) { setErr(String(e && e.message || e).slice(0, 200)); setBusy(false); } });
    return () => { live = false; };
  }, [box, msgId]);
  useEffect(() => {
    // Notes and urgent changes made by someone else show when the window comes back into view, and straight away after your own note is saved.
    let last = 0, live = true;
    const pull = () => { const now = Date.now(); if (now - last < 3000 || document.hidden) return; last = now; mailApi.message(box, msgId, true).then((r) => { if (live && r && r.ok) { setNotes(r.notes || []); setUoff(!!r.urgentOff); onChanged(msgId, { note: (r.notes || []).length, noteFlash: !!r.noteFlash, uoff: !!r.urgentOff }); } }).catch(() => {}); };
    const h = (e) => { if (e.detail === msgId) { last = 0; pull(); } };
    window.addEventListener("mx-notechanged", h);
    document.addEventListener("visibilitychange", pull);
    return () => { live = false; window.removeEventListener("mx-notechanged", h); document.removeEventListener("visibilitychange", pull); };
  }, [box, msgId]);
  const ackNotes = () => {
    if (!res || !res.imid) return;
    mailApi.act("acknote", { id: box, msg: msgId, imid: res.imid, categories: mine }).then((r) => {
      if (r && r.ok !== false) { setNotes(r.notes || []); onChanged(msgId, { note: (r.notes || []).length, noteFlash: !!r.noteFlash }); }
    }).catch(() => {});
  };
  const flip = () => {
    const next = !read;
    MX_KEEP[msgId] = !next;
    setRead(next);
    onChanged(msgId, { read: next });
    mailApi.act("read", { id: box, msg: msgId, read: next }).then((r) => { if (r && r.ok === false) { setRead(!next); onChanged(msgId, { read: !next }); setErr(r.error || "The change did not save."); } }).catch((e) => { setRead(!next); onChanged(msgId, { read: !next }); setErr(String(e && e.message || e).slice(0, 200)); });
  };
  const toggleFlag = () => {
    const auto = flag === "" && urgent;
    const before = flag;
    const next = (auto || before === "flagged") ? "complete" : before === "" ? "flagged" : "";
    setFlag(next);
    if (auto) { setUoff(true); if (res && res.imid) mailApi.act("urgentoff", { id: box, msg: msgId, imid: res.imid, off: true }).catch(() => {}); }
    onChanged(msgId, { flag: next, ...(auto ? { uoff: true, ub: false } : null) });
    const undo = (msg) => { setFlag(before); onChanged(msgId, { flag: before }); setErr(msg); };
    mailApi.act("flag", { id: box, msg: msgId, status: next }).then((r) => { if (r && r.ok === false) undo(r.error || "The flag did not save."); }).catch((e) => undo(String(e && e.message || e).slice(0, 200)));
  };
  const toggleCat = (name) => {
    const before = mine;
    const next = before.includes(name) ? before.filter((x) => x !== name) : [...before, name];
    setMine(next);
    onChanged(msgId, { categories: next });
    mailApi.act("categories", { id: box, msg: msgId, categories: next }).then((r) => { if (r && r.ok === false) { setMine(before); onChanged(msgId, { categories: before }); setErr(r.error || "The category did not save."); } }).catch((e) => { setMine(before); onChanged(msgId, { categories: before }); setErr(String(e && e.message || e).slice(0, 200)); });
  };
  const remove = () => {
    mailApi.act("archive", { id: box, msg: msgId }).then((r) => { if (r && r.ok === false) setErr(r.error || "The email was not archived."); else onChanged(msgId, { gone: true, newId: r && r.newId, archived: true }); }).catch((e) => setErr(String(e && e.message || e).slice(0, 200)));
  };
  const toInbox = () => {
    mailApi.act("movefolder", { id: box, msg: msgId, folder: "inbox" }).then((r) => { if (r && r.ok === false) setErr(r.error || "The email was not moved."); else onChanged(msgId, { gone: true, newId: r && r.newId, to: "inbox" }); }).catch((e) => setErr(String(e && e.message || e).slice(0, 200)));
  };
  const discardDraft = () => {
    mailApi.act("discarddraft", { id: box, msg: msgId }).then((r) => { if (r && r.ok === false) setErr(r.error || "The draft was not deleted."); else onChanged(msgId, { gone: true }); }).catch((e) => setErr(String(e && e.message || e).slice(0, 200)));
  };
  const person = (p) => p ? (p.name && p.address ? `${p.name} (${p.address})` : p.name || p.address || "") : "";
  const people = (list) => (list || []).map(person).join(", ");
  const fit = (e) => {
    const f = e.target;
    try { const d0 = f.contentDocument; if (d0 && !d0.rxMail) { d0.rxMail = true; d0.addEventListener("click", (ev) => { const a = ev.target && ev.target.closest ? ev.target.closest("a") : null; const h = a ? a.getAttribute("href") || "" : ""; if (/^mailto:/i.test(h)) { ev.preventDefault(); openMail(h); } }); d0.addEventListener("keydown", (ev) => { if ((ev.metaKey || ev.ctrlKey) && !ev.shiftKey && !ev.altKey && String(ev.key).toLowerCase() === "a") { ev.preventDefault(); const sl0 = d0.getSelection(); if (sl0 && d0.body) sl0.selectAllChildren(d0.body); return; } if ((ev.metaKey || ev.ctrlKey) && !ev.shiftKey && String(ev.key).toLowerCase() === "z") { ev.preventDefault(); window.dispatchEvent(new Event("mx-undo")); } }); } } catch (x) {}
    // Fit to width: the email is laid out at the width it really needs, then the whole frame is scaled down to the card. The room comes from the card, never from the frame, because an iPhone can stretch a frame to its content.
    const go = () => { try {
      const d = f.contentDocument, host = f.parentElement;
      const room = host ? host.clientWidth : 0;
      if (!d || !d.documentElement || !d.body || !room) return;
      const need = () => Math.max(d.documentElement.scrollWidth, d.body.scrollWidth);
      const base = room;
      f.style.transform = "none"; f.style.width = `${base}px`; f.style.height = "10px";
      let w = need();
      if (w > base + 1) { f.style.width = `${w}px`; w = Math.max(w, need()); } else w = base > room ? base : 0;
      const tall = Math.max(120, d.documentElement.scrollHeight, d.body.scrollHeight);
      const k = w ? Math.max(0.73, Math.floor(room / w * 10000) / 10000) : 1;
      f.style.width = w ? `${w}px` : "100%"; f.style.height = `${tall}px`; f.style.transform = k < 1 ? `scale(${k})` : "none";
      setFrame((p) => p.w === w && p.h === tall && p.k === k ? p : { w, h: tall, k });
    } catch (x) {} };
    if (!f.rxFit) { f.rxFit = true; const rs = () => { if (f.isConnected) { go(); setTimeout(go, 150); setTimeout(go, 600); } else { window.removeEventListener("resize", rs); window.removeEventListener("orientationchange", rs); } }; window.addEventListener("resize", rs); window.addEventListener("orientationchange", rs); }
    go();
    setTimeout(go, 400);
    setTimeout(go, 1500);
  };
  const ok = res && res.ok && !busy;
  const urgent = !!ok && mxUrgent({ flag, uoff, subject: res.subject, preview: String(res.body || "").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").slice(0, 3000) });
  const canDelete = !/^(archive|deleteditems|drafts)$/.test(folder);
  const sent = ok ? { id: msgId, subject: res.subject, from: res.from, attachments: res.attachments || [], body: res.body, html: !!res.html, at: res.at, to: res.to || [], cc: res.cc || [] } : null;
  const fromName = ok && res.from ? res.from.name || res.from.address || "" : "";
  const vmOpen = useMxVm(ok && res.from ? res.from.address : "", ok ? res.subject : "", box);
  const conHit = useMxContact(ok && res.from ? res.from.address : "", box);
  // Emails from Plumbhaus carry a huge signature banner. It is replaced by the sender's avatar, the same picture as in the header card.
  const sigHide = ok && /plumbhaus/i.test(String((res.from && res.from.address) || "") + " " + String((res.from && res.from.name) || ""));
  const [sigPic, setSigPic] = useState("");
  useEffect(() => { let live = true; setSigPic(""); if (sigHide && res.from && res.from.address) mailApi.senderPhoto(box, res.from.address).then((u) => { if (live && u) setSigPic(u); }).catch(() => {}); return () => { live = false; }; }, [sigHide, box, res && res.from && res.from.address]);
  const [whoMenu, setWhoMenu] = useState(null);
  const sub = ok ? [["Subject", vmOpen || "No subject"]] : [];
  const shortWho = (p) => p ? p.name || p.address || "" : "";
  const whoLink = (p, text, extra) => p && p.address ? jsx("button", { type: "button", title: p.address, "aria-label": `New email to ${p.address}`, onClick: (e) => { e.stopPropagation(); openMail("mailto:" + p.address); }, style: { border: 0, margin: 0, padding: 0, backgroundColor: "transparent", color: "inherit", font: "inherit", cursor: "pointer", textDecoration: "underline", textDecorationColor: "rgba(255,255,255,0.35)", textUnderlineOffset: 2, textAlign: "left", ...(extra || {}) }, children: text }) : text;
  const whoRow = (label, list) => {
    const l = (list || []).filter((p) => p && (p.name || p.address));
    if (!l.length) return null;
    const open = !!whoOpen[label];
    const shown = open ? l : l.slice(0, 2);
    const more = l.length - shown.length;
    return jsxs("div", { style: { display: "flex", alignItems: open ? "flex-start" : "center", gap: 6, marginBottom: 2 }, children: [
      jsx("span", { style: { flexShrink: 0 }, children: label + ":" }),
      jsx("span", { style: { flexGrow: 1, minWidth: 0, color: "rgba(255,255,255,0.85)", ...(open ? { overflowWrap: "anywhere" } : { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }) }, children: shown.map((p, i) => jsx("span", { children: [i ? ", " : "", whoLink(p, shortWho(p))] }, i)) }),
      more > 0 ? jsx("button", { type: "button", "aria-label": `Show ${more} more ${label} recipients`, onClick: () => setWhoOpen({ ...whoOpen, [label]: true }), style: { flexShrink: 0, height: 20, minWidth: 28, padding: "0 6px", border: "1px solid rgba(255,255,255,0.7)", borderRadius: 10, background: "transparent", color: "#fff", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }, children: "+" + more }) : null,
      open && l.length > 2 ? jsx("button", { type: "button", "aria-label": `Show fewer ${label} recipients`, onClick: () => setWhoOpen({ ...whoOpen, [label]: false }), style: { flexShrink: 0, height: 20, minWidth: 28, padding: "0 6px", border: "1px solid rgba(255,255,255,0.7)", borderRadius: 10, background: "transparent", color: "#fff", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }, children: "−" }) : null
    ] }, label);
  };
  // On desktop the open email is the pane beside the list, so it is a bare column and the list keeps the back button.
  const phone = !useDesktop() && !pane;
  const [more, setMore] = useState(false);
  const [logoOpen, setLogoOpen] = useState(false);
  const [odOpen, setOdOpen] = useState(false);
  const [attOpen, setAttOpen] = useState(false);
  const [zipBusy, setZipBusy] = useState(false);
  const optItems = ok ? [
    res && res.imid && folder !== "drafts" ? jsx(MxCircle, { Icon: MxNoteBtnIcon, aria: "Add Note to Email", bg: MX_URGENT_SEL, edge: "rgba(243,108,52,0.22)", onClick: () => window.dispatchEvent(new CustomEvent("mx-noteopen", { detail: { msgId, add: true } })) }, "n") : null,
    canDelete ? jsx(MxCircle, { Icon: L_Archive, aria: "Archive", onClick: remove }, "d") : folder === "archive" ? jsx(MxCircle, { Icon: L_ArchiveRestore, aria: "Move to Inbox", onClick: toInbox }, "d") : folder === "drafts" ? jsx(MxCircle, { Icon: BsTrash3, aria: "Discard draft", danger: true, onClick: discardDraft }, "d") : null,
    !pane && MX_AROFLO_SEND && hasAccess("Access1") && res && res.attachments && res.attachments.length > 0 ? jsx(MxCircle, { Icon: L_AroA, aria: "Send to AroFlo", onClick: () => setAro(true) }, "aro") : null,
    jsx(MxCircle, { Icon: flag === "complete" ? L_Check : L_Flag, aria: flag === "" ? "Flag" : flag === "flagged" ? "Mark flag complete" : "Clear flag", on: flag !== "" || urgent, tone: flag === "complete" ? "#2E9E4F" : void 0, onClick: toggleFlag }, "f"),
    jsxs("div", { style: { position: "relative" }, children: [
      jsx(MxCircle, { Icon: L_Tag, aria: "Categories", on: picking, onClick: () => setPicking((v) => !v) }),
      picking && jsx("div", { onClick: () => setPicking(false), style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 40 } }),
      picking && jsx("div", { role: "menu", ref: mxFitRef, style: { position: "absolute", top: 44, right: 0, zIndex: 41, width: 190, maxHeight: 340, overflowY: "auto", boxSizing: "border-box", padding: 6, borderRadius: /Android/i.test(navigator.userAgent) ? 6 : 14, backgroundColor: /Android/i.test(navigator.userAgent) ? "#fff" : "rgba(255,255,255,0.86)", backdropFilter: "blur(24px) saturate(1.6)", WebkitBackdropFilter: "blur(24px) saturate(1.6)", boxShadow: "0 8px 30px rgba(0,0,0,0.18)", fontFamily: MX_FONT }, children: [(Object.keys(cats).length ? Object.keys(cats).map((c) => { const on = mine.includes(c); return jsxs("button", { type: "button", role: "menuitemcheckbox", "aria-checked": on, onClick: () => toggleCat(c), style: { display: "flex", alignItems: "center", gap: 10, width: "100%", height: 42, padding: "0 10px", margin: 0, border: 0, borderRadius: 10, backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, fontSize: 15, textAlign: "left", cursor: "pointer" }, children: [jsx("span", { style: { width: 14, height: 14, borderRadius: 4, backgroundColor: cats[c], flexShrink: 0 } }), jsx("span", { style: { flexGrow: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: c }), on ? jsx(L_Check, { size: 18, strokeWidth: ICON.stroke, color: MX.red }) : null] }, c); }) : jsx("div", { style: { padding: "10px 12px", fontSize: 13, color: MX.grey }, children: "No categories set up in Outlook yet." })), mxCatClearBtn(mine.length > 0, () => { setPicking(false); if (mine.length) { const before = mine; setMine([]); onChanged(msgId, { categories: [] }); mailApi.act("categories", { id: box, msg: msgId, categories: [] }).then((r) => { if (r && r.ok === false) { setMine(before); onChanged(msgId, { categories: before }); setErr(r.error || "The categories did not clear."); } }).catch((e) => { setMine(before); onChanged(msgId, { categories: before }); setErr(String(e && e.message || e).slice(0, 200)); }); } }), mxCatManageBtn(() => setPicking(false))] })
    ] }, "t"),
    jsx(MxCircle, { Icon: read ? BsEnvelope : BsEnvelopeOpen, aria: read ? "Mark as unread" : "Mark as read", onClick: flip }, "u"),
  ] : null;
  return jsxs(pane ? MxColumn : MxShell, { ...(pane ? popup ? MX_POPUP : MX_PANE : { onBack }), left: ok ? [phone ? jsx(MxCircle, { Icon: L_ReplyAll, aria: "Reply all", onClick: () => onCompose("replyall", sent) }, "ra") : jsx(MxTopBtn, { label: "Reply all", Icon: L_ReplyAll, onClick: () => onCompose("replyall", sent) }, "ra"), phone ? jsx(MxCircle, { Icon: L_Forward, aria: "Forward", onClick: () => onCompose("forward", sent) }, "fw") : jsx(MxTopBtn, { label: "Forward", Icon: L_Forward, onClick: () => onCompose("forward", sent) }, "fw"), MX_AROFLO_SEND && hasAccess("Access1") && res.attachments && res.attachments.length > 0 ? jsx(MxCircle, { Icon: L_AroA, aria: "Send to AroFlo", onClick: () => setAro(true) }, "aro") : null] : void 0, right: ok ? (phone ? [jsxs("div", { style: { position: "relative" }, children: [
      jsx("style", { children: ".mx-glass > button, .mx-glass > div > button:first-child { width: 36px !important; height: 36px !important; border-radius: 10px !important; border: 1px solid #434343 !important; background: #fff !important; background-color: #fff !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; box-shadow: 0 6px 14px rgba(0,0,0,0.22) !important; }" }),
      jsx(MxCircle, { Icon: L_Menu, aria: more ? "Close options" : "More options", on: more, onClick: () => setMore((v) => !v) }),
      more && jsx("div", { onClick: () => setMore(false), style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 44 } }),
      jsx("div", { className: "mx-glass", onClickCapture: (e) => { const b = e.target && e.target.closest ? e.target.closest("button[aria-label]") : null; const a = b ? b.getAttribute("aria-label") : ""; if (a && !/^(Categories|Move to mailbox)$/.test(a) && b.getAttribute("role") !== "menuitem") setTimeout(() => setMore(false), 0); }, style: { position: "absolute", top: 44, right: 0, zIndex: 45, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10, paddingTop: 6, marginTop: more ? 0 : -30, opacity: more ? 1 : 0, clipPath: more ? "inset(-20px -400px -800px -400px)" : "inset(0 -400px 100% -400px)", visibility: more ? "visible" : "hidden", pointerEvents: more ? "auto" : "none", transition: "margin-top 360ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease, clip-path 360ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear " + (more ? "0s" : "360ms") }, children: optItems })
    ] }, "mm")] : optItems) : null, bottom: false ? jsxs("div", { style: { position: "relative" }, children: [
    rmenu && jsx("div", { onClick: () => setRmenu(false), style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 40 } }),
    rmenu && jsx("div", { role: "menu", ref: mxFitRef, style: { position: "absolute", left: 0, bottom: 52, zIndex: 41, width: 190, boxSizing: "border-box", padding: 6, borderRadius: /Android/i.test(navigator.userAgent) ? 6 : 14, backgroundColor: /Android/i.test(navigator.userAgent) ? "#fff" : "rgba(255,255,255,0.86)", backdropFilter: "blur(24px) saturate(1.6)", WebkitBackdropFilter: "blur(24px) saturate(1.6)", boxShadow: "0 8px 30px rgba(0,0,0,0.18)", fontFamily: MX_FONT }, children: [["reply", "Reply", L_Reply], ["replyall", "Reply all", L_ReplyAll], ["forward", "Forward", L_Forward]].map(([k, t, Ic]) => jsxs("button", { type: "button", role: "menuitem", onClick: () => { setRmenu(false); onCompose(k, sent); }, style: { display: "flex", alignItems: "center", gap: 10, width: "100%", height: 42, padding: "0 10px", margin: 0, border: 0, borderRadius: 10, backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, fontSize: 15, textAlign: "left", cursor: "pointer" }, children: [jsx(Ic, { size: 18, strokeWidth: ICON.stroke, color: MX.ink }), t] }, k)) }),
    jsxs("div", { style: { display: "flex", alignItems: "center", height: 44, boxSizing: "border-box", border: "1px solid #434343", borderRadius: 10, backgroundColor: "#fff", width: "fit-content", maxWidth: "100%" }, children: [
      jsxs("button", { type: "button", onClick: () => onCompose("replyall", sent), style: { display: "flex", alignItems: "center", gap: 8, height: 44, padding: "0 6px 0 16px", margin: 0, border: 0, backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, fontSize: 14, fontWeight: 600, cursor: "pointer" }, children: [jsx(L_ReplyAll, { size: 18, strokeWidth: ICON.stroke, color: "#434343" }), "Reply all"] }),
      jsx("button", { type: "button", "aria-label": "More reply options", onClick: () => setRmenu((v) => !v), style: { display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 44, margin: 0, padding: 0, border: 0, backgroundColor: "transparent", cursor: "pointer" }, children: jsx(L_ChevronDown, { size: 18, strokeWidth: ICON.stroke, color: "#434343" }) })
    ] })
  ] }) : null, head: [
    busy && jsx(MxNote, { children: "Opening the email" }, "busy"),
    logoOpen && ok && jsx(MxLogoPicker, { box, html: res.body, email: res.from && res.from.address, onClose: () => setLogoOpen(false) }, "logo"),
    aro && ok && res.attachments && jsx(MxAroFloSend, { box, msgId, atts: res.attachments, onClose: () => setAro(false) }, "aro"),
    err && jsx(MxAlert, { text: err, onOk: () => setErr("") }, "err"),
    res && !busy && res.ok === false && !res.ack && jsx(MxAlert, { text: res.error || "The email could not be opened.", onOk: () => setRes({ ...res, ack: true }) }, "bad"),
    ok && !pane && !phone && jsx("div", { style: { height: 22 } }, "gap0"),
    ok && jsxs(MxCard, { style: { marginTop: 0, padding: 16, backgroundColor: MX.ink, color: "#fff" }, children: [jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [jsx(MxPhoto, { name: fromName, email: res.from && res.from.address, boxId: box, size: 46, onAdd: mxIsMe() && res.html && res.from && res.from.address && !/@(\w+\.)*directflow\.com\.au$/i.test(res.from.address) ? () => setLogoOpen(true) : void 0 }), jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [jsx("div", { onContextMenu: res.from && res.from.address ? (e) => { e.preventDefault(); setWhoMenu({ x: e.clientX, y: e.clientY }); } : void 0, style: { display: "flex", alignItems: "baseline", minWidth: 0 }, children: jsx("span", { style: { fontSize: 14.5, fontWeight: 600, whiteSpace: "nowrap", maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis" }, children: whoLink(res.from, conHit ? conHit.name : fromName) }) }), jsx("div", { style: { marginTop: 4, fontSize: 12.5, color: "rgba(255,255,255,0.65)", lineHeight: 1.5, overflowWrap: "anywhere" }, children: whoRow("To", res.to) })] }), jsx("div", { style: { fontSize: 12, color: "rgba(255,255,255,0.65)", flexShrink: 0 }, children: mxTime(res.at) })] }), jsx("div", { style: { marginTop: 10, fontSize: 12.5, color: "rgba(255,255,255,0.65)", lineHeight: 1.5, overflowWrap: "anywhere" }, children: [whoRow("Cc", res.cc)].concat(sub.map(([l, v]) => jsx("div", { style: l === "Subject" ? { fontWeight: 700, color: "#fff", marginTop: 4 } : null, children: `${l}: ${v}` }, l))) }), whoMenu ? jsx(MxSenderMenu, { x: whoMenu.x, y: whoMenu.y, addr: res.from.address, known: !!conHit, onNew: onNewContact ? () => onNewContact(res.from.address, res.from.name) : void 0, onClose: () => setWhoMenu(null) }) : null] }, "head")
    ], children: [
    ok && notes.length > 0 && jsx(MxCard, { style: { marginTop: 0, marginBottom: 12, padding: "10px 14px", backgroundColor: MX_URGENT_BG, border: `2px solid ${MX.red}` }, children: notes.map((n, i) => {
      const st = n.at ? mxStamp(n.at) : "", sp = st.indexOf(" ");
      const day = sp > 0 ? st.slice(0, sp) : st, clock = sp > 0 ? st.slice(sp + 1).replace(/\s+/g, "") : "";
      const who = n.by ? "- " + String(n.by).split(/\s+/)[0] : "";
      return jsxs("div", { "data-note": "1", style: { display: "flex", alignItems: "center", gap: 10, fontSize: 13.5, lineHeight: 1.45, overflowWrap: "anywhere", color: MX.ink, ...(i > 0 ? { marginTop: 10, paddingTop: 10, borderTop: `1px solid ${MX.grey}` } : null) }, children: [
        jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [
          jsxs("div", { style: { fontSize: 12, lineHeight: "16px", color: MX.grey }, children: [jsx("span", { style: { fontWeight: 700, color: n.pending ? MX_ALERT_RED : MX.red }, children: day }), " " + [clock, who, n.edited ? "(edited)" : ""].filter(Boolean).join(" ")] }),
          jsx("div", { style: { whiteSpace: "pre-wrap", marginTop: 4 }, children: n.text })
        ] }),
        n.canAck ? jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: MX.red, fontWeight: 700, flexShrink: 0 }, children: "Click to acknowledge" }) : null,
        n.canAck ? jsx("button", { type: "button", "aria-label": "Click to acknowledge", title: "Click to acknowledge", onClick: ackNotes, style: { border: "1px solid #F36C34", borderRadius: 8, backgroundColor: "rgba(243,108,52,0.15)", padding: 0, margin: 0, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }, children: jsx(BsSend, { size: 16, color: MX.red }) }) : null,
        n.mine ? jsx("button", { type: "button", "aria-label": "Edit note", title: "Edit note", onClick: () => window.dispatchEvent(new CustomEvent("mx-noteopen", { detail: { msgId, note: n } })), style: { border: "1px solid #F36C34", borderRadius: 8, backgroundColor: "rgba(243,108,52,0.15)", padding: 0, margin: 0, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }, children: jsx(L_SquarePen, { size: 16, strokeWidth: ICON.stroke, color: MX.red }) }) : null
      ] }, n.id);
    }) }, "notes"),
    ok && reps.length > 0 && jsx(MxCard, { style: { marginTop: 0, marginBottom: 12, padding: 8 }, children: jsxs("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }, children: [
      jsx("div", { style: { fontSize: 11, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: MX.grey, padding: "0 6px" }, children: "Sent" }),
      ...reps.map((x) => jsxs("button", { type: "button", "aria-label": `Open ${x.kind} sent by ${x.by}`, onClick: () => onOpenOther && onOpenOther(box, x.id, x.subject), style: { display: "flex", alignItems: "center", gap: 6, height: 32, padding: "0 12px", margin: 0, borderRadius: 16, border: 0, backgroundColor: "#F6F3F1", color: MX.ink, fontFamily: MX_FONT, fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }, children: [
        jsx(x.kind === "forward" ? L_Forward : L_Reply, { size: 16, strokeWidth: ICON.stroke, color: MX.grey }),
        jsx("span", { children: x.folder }),
        jsx("span", { style: { color: MX.grey, fontWeight: 500 }, children: x.by }),
        jsx("span", { style: { color: MX.grey, fontWeight: 500 }, children: mxStamp(x.at) })
      ] }, x.id))
    ] }) }, "reps"),
    ok && res.attachments && res.attachments.length > 0 && jsx(MxCard, { style: { marginTop: 0, marginBottom: 12, padding: 8, ...(res.attachments.every((a) => mxIsVm(res.from && res.from.address, res.subject) && (/\.wav$/i.test(String(a.name || "")) || /^audio\//i.test(String(a.type || "")))) ? { backgroundColor: "rgba(98,156,206,0.12)", border: "2px solid #629CCE" } : null) }, children: jsxs("div", { style: { display: "flex", alignItems: "flex-start", gap: 6 }, children: [
      jsxs("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, flex: "1 1 0", minWidth: 0 }, children: [
      ...res.attachments.map((a, i) => (mxIsVm(res.from && res.from.address, res.subject) && (/\.wav$/i.test(String(a.name || "")) || /^audio\//i.test(String(a.type || ""))) ? jsx(MxVmCard, { box, msgId, a, label: mxVmLabel(res.body, vmOpen), dur: mxVmDur(vmOpen), setErr }, a.id || i) : (mxPrepDrag(box, msgId, a), jsxs("div", { draggable: true, onMouseEnter: () => mxPrepDrag(box, msgId, a), onDragStart: (e) => { const d = MX_DRAG[`${msgId}:${a.id}`]; if (!d || !d.url || d.exp < Date.now()) { mxPrepDrag(box, msgId, a); e.preventDefault(); return; } if (!d.file && d.why) setErr("Could not attach the file to the drag: " + d.why); try { e.dataTransfer.clearData(); if (d.file) { e.dataTransfer.items.add(d.file); e.dataTransfer.effectAllowed = "copy"; } else { e.dataTransfer.setData("DownloadURL", `${d.mime}:${String(a.name || "attachment").replace(/[:\/\\]/g, "-")}:${d.url}`); e.dataTransfer.effectAllowed = "copyMove"; } } catch (x) {} }, style: { position: "relative", display: "flex", alignItems: "center", flex: attOpen ? "0 0 auto" : "0 0 auto", width: tmb(a) ? 136 : 160, minWidth: 0, boxSizing: "border-box", borderRadius: 10, backgroundColor: "#F6F3F1" }, children: [
        jsxs("button", { type: "button", onClick: () => { if (!mxViewable(a)) return; setErr(""); mailApi.attachment(box, msgId, a, true).catch((e) => setErr(String(e && e.message || e).slice(0, 200))); }, "aria-label": `View attachment ${a.name}`, style: { display: "flex", flexDirection: tmb(a) ? "column" : "row", alignItems: tmb(a) ? "stretch" : "center", gap: tmb(a) ? 4 : 8, flexGrow: 1, minWidth: 0, boxSizing: "border-box", margin: 0, padding: tmb(a) ? 8 : "6px 4px 6px 8px", border: 0, backgroundColor: "transparent", textAlign: "left", cursor: "pointer", fontFamily: MX_FONT, color: MX.ink }, children: [
          tmb(a) ? jsx(MxThumb, { box, msgId, a, px: 120 }) : jsx(MxFileIcon, { name: a.name, type: a.type, size: 22 }),
          jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [jsx("div", { style: { fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: a.name }), jsx("div", { style: { fontSize: 10.5, color: MX.grey, marginTop: 1 }, children: mailSize(a.size) })] })
        ] }),
        jsx("button", { type: "button", "aria-label": `Save attachment ${a.name}`, onClick: () => { setErr(""); mailApi.attachment(box, msgId, a).catch((e) => setErr(String(e && e.message || e).slice(0, 200))); }, style: { ...(tmb(a) ? { position: "absolute", top: 8, right: 8, borderRadius: 8, backgroundColor: "rgba(255,255,255,0.85)", width: 30, height: 30 } : {}), display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, flexShrink: 0, margin: 0, padding: 0, border: 0, backgroundColor: "transparent", cursor: "pointer" }, children: jsx(L_Download, { size: 18, strokeWidth: ICON.stroke, color: MX.grey }) })
      ] }, a.id || i)))),
      ] }),
      res.attachments.every((a) => mxIsVm(res.from && res.from.address, res.subject) && (/\.wav$/i.test(String(a.name || "")) || /^audio\//i.test(String(a.type || "")))) ? null : jsxs("div", { style: { display: "flex", gap: 6, flexShrink: 0 }, children: [
      jsx("button", { type: "button", "aria-label": res.attachments.length > 1 ? "Download all attachments as one zip" : "Download attachment", title: res.attachments.length > 1 ? "Download all as one zip" : "Download", disabled: zipBusy, onClick: async () => { setErr(""); if (res.attachments.length === 1) { mailApi.attachment(box, msgId, res.attachments[0]).catch((e) => setErr(String(e && e.message || e).slice(0, 200))); return; } setZipBusy(true); try { const files = []; for (const a of res.attachments) files.push({ name: a.name, data: new Uint8Array(await (await mailApi.attachmentBlob(box, msgId, a)).arrayBuffer()) }); const href = URL.createObjectURL(mxZip(files)); const link = document.createElement("a"); link.href = href; link.download = (String(res.subject || "Attachments").replace(/[\\/:*?"<>|]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || "Attachments") + ".zip"; document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(href), 60000); } catch (e) { setErr(String(e && e.message || e).slice(0, 200)); } setZipBusy(false); }, style: { display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, padding: 0, margin: 0, flexShrink: 0, borderRadius: 10, border: "1px solid #434343", backgroundColor: "#fff", cursor: "pointer" }, children: jsx(L_Download, { size: 18, strokeWidth: ICON.stroke, color: MX.ink }) }, "dl"),
      jsx("button", { type: "button", "aria-label": "Save attachments to OneDrive", title: "Save to OneDrive", onClick: () => setOdOpen(true), style: { display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, padding: 0, margin: 0, flexShrink: 0, borderRadius: 10, border: "1px solid #434343", backgroundColor: "#fff", cursor: "pointer" }, children: jsx(OneDriveLogo, { size: 20 }) }, "od")
      ] })
    ] }) }, "files"),
    odOpen && res && res.attachments && res.attachments.length ? jsx(MxSaveOneDrive, { box, msgId, atts: res.attachments, onClose: () => setOdOpen(false) }, "odp") : null,
    ok && jsx(MxCard, { style: { marginTop: 0, padding: 0, overflow: "hidden" }, children: res.html ? jsx("div", { style: { width: "100%", height: Math.ceil(frame.h * frame.k), overflowX: "auto", overflowY: "hidden" }, children: jsx("iframe", { title: "Email", sandbox: "allow-same-origin allow-popups allow-popups-to-escape-sandbox", referrerPolicy: "no-referrer", srcDoc: mailFrameDoc(res.body, sigHide, sigPic), onLoad: fit, scrolling: "no", style: { display: "block", width: frame.w ? frame.w : "100%", height: frame.h, border: 0, backgroundColor: "#fff", transform: frame.k < 1 ? `scale(${frame.k})` : "none", transformOrigin: "0 0" } }) }) : jsx("div", { "data-rx-read": "1", style: { padding: "18px 18px", whiteSpace: "pre-wrap", overflowWrap: "anywhere", fontSize: 14.5, lineHeight: 1.6, color: "#2A2224" }, children: res.body || "This email has no text." }) }, "body"),

  ] });
}

var MAIL_DISCLAIMER = "The contents of this email message and any attachments are intended solely for the addressee(s) and may contain confidential and/or privileged information and may be legally protected from disclosure.";

// The one signature template every email starts with, for everybody. Only the name, phone and title change.
function mailSigTemplate(P) {
  const esc = (t) => String(t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const f = "font-family:Calibri,Carlito,sans-serif;font-size:11pt;line-height:normal;margin:0;color:#000000;";
  const f10 = f.replace("11pt", "9.5pt");
  const logo = (typeof window !== "undefined" && window.location ? window.location.origin : "") + "/dfp-signature-xmas.png";
  return `<div id="dfp-sig" contenteditable="false" style="${f}"><div>Regards,</div><div style="${f}"><br></div><div style="${f}">DFP will be closed from 19 December 2026 and will return on <b style="color:#F36C34;">5 January 2027.</b></div><div style="${f}"><br></div><table cellpadding="0" cellspacing="0" style="border-collapse:collapse;${f}"><tr><td height="64" style="height:64px;text-align:left;padding:0 30px 0 0;vertical-align:middle;border-right:2px solid #434343;line-height:1.3;${f10}"><b>${esc(P.first)}</b> ${esc(P.last)}${P.phone ? `<br><a href="tel:${esc(String(P.phone).replace(/[^0-9+]/g, ""))}" style="color:#E8703A;text-decoration:none;font-weight:bold"><span style="color:#E8703A;text-decoration:none"><b style="color:#E8703A;text-decoration:none">${esc(P.phone)}</b></span></a>` : ""}${P.title ? `<br>${esc(P.title)}` : ""}</td><td height="64" style="height:64px;padding:0 0 0 30px;vertical-align:middle"><img src="${logo}" width="211" height="58" alt="Direct Flow Plumbing" style="display:block;border:0;height:58px;width:auto"></td></tr></table><div style="${f}"><br></div><div style="font-family:Calibri,Carlito,sans-serif;font-size:7pt;line-height:normal;margin:0;color:#000000;max-width:560px">${MAIL_DISCLAIMER}</div></div>`;
}

// Any signature already in a message (an older draft, a reply, a swap) is rebuilt from the one template, keeping only its name, phone and title.
function mailSigNormalise(root) {
  const sig = root && root.querySelector && root.querySelector("#dfp-sig");
  if (!sig) return;
  const td = sig.querySelector("td");
  if (!td) return;
  const b = td.querySelector("b");
  const lines = []; let cur = "";
  td.childNodes.forEach((n) => { if (n.nodeType === 1 && n.tagName === "BR") { lines.push(cur); cur = ""; } else cur += n.textContent; });
  lines.push(cur);
  const clean = lines.map((x) => x.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim());
  const first = (b ? b.textContent : clean[0].split(" ")[0] || "").trim();
  const last = clean[0].slice(first.length).trim();
  const tmp = root.ownerDocument.createElement("div");
  tmp.innerHTML = mailSigTemplate({ first, last, phone: clean[1] || "", title: clean.slice(2).join(" ") });
  sig.replaceWith(tmp.firstChild);
}

function mailSignatureHtml(ov) {
  const esc = (t) => String(t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const all = [MAIL_ME.fullName, MAIL_ME.name, SEED_USER_NAME].map((x) => String(x || "").trim().split(/\s+/).filter(Boolean)).sort((a, b) => b.length - a.length)[0] || [];
  const first = String(MAIL_ME.preferredName || "").trim() || all[0] || "";
  const last = all.length > 1 ? all[all.length - 1].toUpperCase() : "";
  const central = /^(tayler|mitch)/i.test(first) || /^(tayler|mitch)/i.test(all[0] || "");
  const ent = MAIL_ME.ent || null;
  const phone = ov ? "1300 306 584" : ent && ent.phone ? fmtPhone(ent.phone) : central ? "1300 306 584" : MAIL_ME.mobile ? fmtPhone(MAIL_ME.mobile) : "";
  const pf = ov ? ov.first : ent && ent.first ? ent.first : first;
  const pl = ov ? ov.last : ent && ent.last ? String(ent.last).toUpperCase() : last;
  const pt = ov ? ov.title : ent && ent.title ? ent.title : MAIL_ME.title;
  return mailSigTemplate({ first: pf, last: pl, phone, title: pt });
}

var HIDE_BARS_CSS = "*{scrollbar-width:none!important;-ms-overflow-style:none!important}*::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}";

if (typeof document !== "undefined" && !document.getElementById("dfp-nobars")) { const st = document.createElement("style"); st.id = "dfp-nobars"; st.textContent = HIDE_BARS_CSS; document.head.appendChild(st); }

function mxOpenPopup(title, W = 900, H = 780) {
  try {
    const left = Math.round((window.screenX || 0) + ((window.outerWidth || W) - W) / 2);
    const top = Math.round((window.screenY || 0) + ((window.outerHeight || H) - H) / 2);
    const w = window.open("", "_blank", `popup=yes,width=${W},height=${H},left=${left},top=${top}`);
    if (!w) return null;
    w.document.title = title;
    w.document.body.style.cssText = "margin:0;background:#F6F3F1;font-family:-apple-system,'SF Pro Text','Helvetica Neue',Inter,Arial,sans-serif;-webkit-font-smoothing:antialiased";
    const sty = w.document.createElement("style");
    sty.textContent = HIDE_BARS_CSS;
    w.document.head.appendChild(sty);
    const el = w.document.createElement("div");
    w.document.body.appendChild(el);
    return { win: w, el };
  } catch (e) { return null; }
}

var MX_RCPT = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

// One address line (To, Cc, Bcc): picked or typed addresses lock in as chips with a cross, and the box keeps taking more.
function MxRcptRow({ label, items, setItems, onType, onFocus, last, aria, clearKey, drop }) {
  const [t, setT] = useState("");
  const [menu, setMenu] = useState(null);
  const [edit, setEdit] = useState(null);
  useEffect(() => { if (clearKey) setT(""); }, [clearKey]);
  const openMenu = (e, k) => { e.preventDefault(); e.stopPropagation(); const r = e.currentTarget.getBoundingClientRect(); setMenu({ k, x: Math.min(Math.max(8, e.clientX || r.left), (window.innerWidth || 400) - 238), y: Math.min((e.clientY || r.bottom) + 6, (window.innerHeight || 800) - 170) }); };
  const saveEdit = () => {
    if (!edit) return;
    const a = String(edit.v || "").trim().replace(/[,;]+$/, "");
    const cur = items[edit.k];
    if (cur && MX_RCPT.test(a) && !items.some((c, n) => n !== edit.k && c.address.toLowerCase() === a.toLowerCase())) setItems(items.map((c, n) => n === edit.k ? { address: a, name: a.toLowerCase() === c.address.toLowerCase() ? c.name : "" } : c));
    setEdit(null);
  };
  const commit = (v) => {
    const x = String(v || "").trim().replace(/[,;]+$/, "");
    if (!x) return;
    const m = x.match(/<([^>]+)>/);
    const a = (m ? m[1] : x).trim();
    if (MX_RCPT.test(a) && !items.some((c) => c.address.toLowerCase() === a.toLowerCase())) setItems([...items, { address: a, name: "" }]);
    setT("");
    onType("");
  };
  return jsxs("div", { style: { position: "relative", display: "flex", alignItems: "flex-start", gap: 8, minHeight: 36, boxSizing: "border-box", padding: "4px 0", borderBottom: last ? 0 : `1px solid ${MX.line}` }, children: [
    jsx("span", { style: { width: 46, flexShrink: 0, fontSize: 12, color: MX.grey, lineHeight: "28px" }, children: label }),
    drop || null,
    jsxs("div", { style: { flexGrow: 1, minWidth: 0, display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }, children: [
      ...items.map((c, k) => edit && edit.k === k ? jsx("input", { key: "e" + k, autoFocus: true, "aria-label": "Edit email address", autoCapitalize: "none", autoCorrect: "off", value: edit.v, onChange: (e) => setEdit({ k, v: e.target.value }), onFocus: (e) => e.target.select(), onBlur: saveEdit, onKeyDown: (e) => { if (e.key === "Enter") { e.preventDefault(); saveEdit(); } else if (e.key === "Escape") setEdit(null); }, style: { height: 26, boxSizing: "border-box", minWidth: 180, padding: "0 10px", borderRadius: 13, border: `1px solid ${MX.red}`, outline: "none", backgroundColor: "#fff", color: MX.ink, fontFamily: MX_FONT, fontSize: 12.5 } }) : jsxs("span", { title: c.address, onClick: (e) => openMenu(e, k), onContextMenu: (e) => openMenu(e, k), onDoubleClick: (e) => { e.preventDefault(); setMenu(null); setEdit({ k, v: c.address }); }, style: { cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4, maxWidth: "100%", height: 26, boxSizing: "border-box", padding: "0 4px 0 10px", borderRadius: 13, backgroundColor: "#F6F3F1", fontSize: 12.5, color: MX.ink }, children: [jsx("span", { style: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: c.name || c.address }), jsx("button", { type: "button", "aria-label": `Remove ${c.name || c.address}`, title: `Remove ${c.name || c.address}`, onClick: (e) => { e.stopPropagation(); setItems(items.filter((_, n) => n !== k)); }, onDoubleClick: (e) => e.stopPropagation(), style: { display: "flex", alignItems: "center", justifyContent: "center", width: 18, height: 18, border: 0, margin: 0, padding: 0, borderRadius: 9, backgroundColor: "transparent", color: MX.grey, cursor: "pointer" }, children: jsx(L_X, { size: 18, strokeWidth: ICON.stroke }) })] }, c.address + k)),
      jsx("input", { "aria-label": aria || label, autoCapitalize: "none", autoCorrect: "off", value: t, onFocus, onChange: (e) => { const v = e.target.value; if (/[,;\s]$/.test(v) && v.trim()) { commit(v); return; } setT(v); onType(v.trim()); }, onKeyDown: (e) => { if (e.key === "Enter") { e.preventDefault(); commit(t); } else if (e.key === "Backspace" && !t && items.length) setItems(items.slice(0, -1)); }, onBlur: () => { if (MX_RCPT.test(t.trim())) commit(t); }, style: { flexGrow: 1, minWidth: 40, height: 28, boxSizing: "border-box", margin: 0, border: 0, outline: "none", backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, fontSize: 13, padding: 0 } })
    ] }),
    menu && items[menu.k] ? jsx(Fragment, { children: [
      jsx("div", { key: "bg", onClick: () => setMenu(null), onContextMenu: (e) => { e.preventDefault(); setMenu(null); }, style: { position: "fixed", inset: 0, zIndex: 9998 } }),
      jsxs("div", { key: "m", role: "menu", ref: mxFitRef, style: { position: "fixed", left: menu.x, top: menu.y, zIndex: 9999, width: "max-content", minWidth: 190, maxWidth: "min(420px, 92vw)", boxSizing: "border-box", padding: 6, borderRadius: 12, backgroundColor: "#fff", boxShadow: "0 8px 30px rgba(0,0,0,0.22)", fontFamily: MX_FONT }, children: [
        jsxs("div", { style: { padding: "6px 12px 8px", borderBottom: `1px solid ${MX.line}`, marginBottom: 4 }, children: [
          items[menu.k].name ? jsx("div", { style: { fontSize: 13, fontWeight: 600, color: MX.ink, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: items[menu.k].name }) : null,
          jsx("div", { style: { fontSize: 12, color: MX.grey, whiteSpace: "nowrap" }, children: items[menu.k].address })
        ] }),
        ...[["Copy email address", BsCopy, () => mxCopy(items[menu.k].address)], ["Edit email address", L_SquarePen, () => setEdit({ k: menu.k, v: items[menu.k].address })], ["Remove", L_X, () => setItems(items.filter((_, n) => n !== menu.k))]].map(([tx, Ic, fn]) => jsxs("button", { key: tx, type: "button", role: "menuitem", onClick: () => { const f = fn; setMenu(null); f(); }, style: { display: "flex", alignItems: "center", gap: 10, width: "100%", margin: 0, padding: "8px 12px", border: 0, borderRadius: 8, backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, fontSize: 13, textAlign: "left", cursor: "pointer", whiteSpace: "nowrap" }, onMouseEnter: (e) => { e.currentTarget.style.backgroundColor = "#EBEBEB"; }, onMouseLeave: (e) => { e.currentTarget.style.backgroundColor = "transparent"; }, children: [jsx(Ic, { size: 18, strokeWidth: ICON.stroke, color: MX.ink }), tx] }))
      ] })
    ] }) : null
  ] });
}

// The trail under a reply or forward is part of the message card, so it can be edited or deleted like any other text. Everything that could run or load from the original is stripped first.
function mxTrailHtml(orig) {
  if (!orig || !(orig.body || orig.html)) return "";
  const esc = (t) => String(t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const nm = (x) => x ? (x.name ? `${x.name} <${x.address}>` : x.address || "") : "";
  const when = orig.at ? new Date(orig.at).toLocaleString("en-AU", { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit" }) : "";
  const line = (k, v) => v ? `<div><b>${k}: </b>${esc(v)}</div>` : "";
  let inner;
  if (orig.html) {
    try {
      const doc = new DOMParser().parseFromString(String(orig.body || ""), "text/html");
      doc.querySelectorAll("script,style,link,meta,iframe,object,embed,form,base,title,head").forEach((n) => n.remove());
      doc.querySelectorAll("*").forEach((n) => {
        Array.from(n.attributes).forEach((a) => {
          const k = a.name.toLowerCase(), v = String(a.value || "");
          if (k.startsWith("on") || k === "contenteditable" || /^\s*javascript:/i.test(v) || (k === "src" && /^\s*cid:/i.test(v))) n.removeAttribute(a.name);
        });
        if (n.tagName === "IMG" && !n.getAttribute("src")) n.remove();
      });
      inner = doc.body ? doc.body.innerHTML : "";
    } catch (e) { inner = `<div>${esc(String(orig.body || "").replace(/<[^>]+>/g, " "))}</div>`; }
  } else inner = `<div>${esc(orig.body).replace(/\n/g, "<br>")}</div>`;
  return `<div id="dfp-trail" style="margin-top:16px;padding-top:10px;border-top:1px solid #cfcfcf;overflow-wrap:anywhere"><div style="font-size:12px;line-height:1.5;margin-bottom:8px">${line("From", nm(orig.from))}${line("Sent", when)}${line("To", (orig.to || []).map(nm).join("; "))}${line("Subject", orig.subject)}</div><div>${inner}</div></div>`;
}

// Melbourne clock helpers for the after hours hold. Emails written from 6 pm to 7 am wait in the Outbox and go out between 7:01 and 7:14 am.
function melParts(ms) {
  const o = {};
  new Intl.DateTimeFormat("en-AU", { timeZone: "Australia/Melbourne", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(ms)).forEach((p) => { if (p.type !== "literal") o[p.type] = Number(p.value); });
  return o;
}

function melDow(n, add) { return new Date(Date.UTC(n.year, n.month - 1, n.day + add)).getUTCDay(); }

function isAfterHours(ms) { const n = melParts(ms); const w = melDow(n, 0); return w === 0 || w === 6 || n.hour >= 18 || n.hour < 7; }

// When a held email goes: the next 7 am on a weekday. From Friday evening to Sunday that is Monday.
function holdDayAdd(n) { let add = n.hour < 7 ? 0 : 1; while (melDow(n, add) === 0 || melDow(n, add) === 6) add++; return add; }

function holdWhen(ms) { const n = melParts(ms); const add = holdDayAdd(n); const w = melDow(n, 0); return add === 0 ? "this morning" : melDow(n, add) === 1 && (w === 5 || w === 6 || w === 0) ? "Monday morning" : "tomorrow morning"; }

function nextMorningSend(ms) {
  const n = melParts(ms);
  const dayAdd = holdDayAdd(n);
  const minute = 1 + Math.floor(Math.random() * 14);
  let guess = Date.UTC(n.year, n.month - 1, n.day + dayAdd, 7, minute) - 11 * 3600000;
  for (let i = 0; i < 3; i++) {
    const g = melParts(guess);
    const diff = Date.UTC(n.year, n.month - 1, n.day + dayAdd, 7, minute) - Date.UTC(g.year, g.month - 1, g.day, g.hour, g.minute);
    if (!diff) break;
    guess += diff;
  }
  return new Date(guess).toISOString();
}

var MX_FMT_SELECT = { height: 30, width: 96, flexShrink: 0, boxSizing: "border-box", padding: "0 4px", borderRadius: 8, border: 0, backgroundColor: "#F6F3F1", color: "#434343", fontFamily: MX_FONT, fontSize: 13, margin: "0 2px" };

var MX_FONTS = ["Calibri", "Arial", "Verdana", "Tahoma", "Trebuchet MS", "Georgia", "Times New Roman", "Courier New"];

var MX_SIZES = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 36];

var MX_FMT_SEP = { width: 1, height: 18, backgroundColor: "#E6DFD9", margin: "0 4px", flexShrink: 0 };

var MX_COLOUR_GRID = [
  ["#5B9CF2", "#7CC242", "#F5D63D", "#F5A02B", "#E8524A", "#9B5CE0"],
  ["#1F5FC4", "#3E9A2E", "#E3C21D", "#E07B14", "#C42A17", "#6A3BB0"],
  ["#174A8E", "#266B22", "#C9A218", "#C35E10", "#801C12", "#46267F"],
  ["#0B2559", "#144A18", "#A07B12", "#8B4510", "#4F100C", "#2B164E"],
  ["", "#BFBFBF", "#808080", "#595959", "#262626", "#000000"]
];

var MX_DFP_COLOURS = ["#F36C34", "#636363", "#434343"];

function MailCompose({ popup, box, senders, kind, orig, init, onClose }) {
  const parse = (v) => String(v || "").split(/[,;]/).map((x) => x.trim()).filter((x) => MX_RCPT.test(x)).map((a) => ({ address: a, name: "" }));
  const sendBox = box === "maintenance" ? "jobs" : box;
  const [from, setFrom] = useState(sendBox);
  const [fromOpen, setFromOpen] = useState(false);
  const own = String(MAIL_ADDRESS[box] || "").toLowerCase();
  const asItems = (arr) => (arr || []).filter((x) => x && x.address && x.address.toLowerCase() !== own && x.address.toLowerCase() !== "maintenance@directflow.com.au").map((x) => ({ address: x.address, name: x.name || "" }));
  const dedupe = (arr) => arr.filter((x, i) => arr.findIndex((y) => y.address.toLowerCase() === x.address.toLowerCase()) === i);
  const seedTo = kind === "reply" && orig ? asItems([orig.from]) : kind === "replyall" && orig ? dedupe(asItems([orig.from, ...(orig.to || [])])) : parse(init && init.to);
  const seedCc = kind === "replyall" && orig ? dedupe(asItems(orig.cc)).filter((x) => !seedTo.some((y) => y.address.toLowerCase() === x.address.toLowerCase())) : parse(init && init.cc);
  const [to, setTo] = useState(seedTo);
  // Geelong Commercial sends work orders from Console's no reply address. On a reply, the To box switches to their other contact of the same name.
  useEffect(() => {
    if (!(kind === "reply" || kind === "replyall")) return void 0;
    const BAD = "emaildelivery@console.com.au";
    const hit = seedTo.find((x) => x.address.toLowerCase() === BAD);
    if (!hit || !hit.name) return void 0;
    let live = true;
    mailApi.contacts(sendBox, hit.name).then((r) => {
      if (!live || !r || !r.ok) return;
      const other = (r.contacts || []).find((c) => String(c.name || "").trim().toLowerCase() === hit.name.trim().toLowerCase() && (c.emails || []).length && !(c.emails || []).some((e) => String(e).toLowerCase() === BAD));
      const addr = other && other.emails.find((e) => String(e).toLowerCase() !== BAD);
      if (!addr) return;
      setTo((cur) => cur.some((x) => x.address.toLowerCase() === BAD) ? dedupe(cur.map((x) => x.address.toLowerCase() === BAD ? { address: addr, name: hit.name } : x)) : cur);
    }).catch(() => {});
    return () => { live = false; };
  }, []);
  const [cc, setCc] = useState(seedCc);
  const [bcc, setBcc] = useState(init && init.draftId ? parse(init.bcc) : MAIL_ADDRESS[sendBox] ? [{ address: MAIL_ADDRESS[sendBox], name: "" }] : []);
  const bccSelf = useRef(String(MAIL_ADDRESS[sendBox] || "").toLowerCase());
  useEffect(() => {
    const next = String(MAIL_ADDRESS[from] || "").toLowerCase();
    if (next === bccSelf.current) return;
    const prev = bccSelf.current;
    bccSelf.current = next;
    setBcc((b) => { const kept = b.filter((x) => x.address.toLowerCase() !== prev); return next && !kept.some((x) => x.address.toLowerCase() === next) ? [...kept, { address: MAIL_ADDRESS[from], name: "" }] : kept; });
  }, [from]);
  const [dropOrig, setDropOrig] = useState([]);
  const [subject, setSubject] = useState(init && init.subject || "");
  const [subjectEd, setSubjectEd] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [note, setNote] = useState("");
  const [on, setOn] = useState("");
  const [typed, setTyped] = useState("");
  const [picks, setPicks] = useState([]);
  const [pickN, setPickN] = useState(0);
  const [files, setFiles] = useState(() => (init && init.files) || []);
  const [urgent, setUrgent] = useState(!!(init && init.draftId && init.importance === "high"));
  const [when, setWhen] = useState("");
  const [holdOn, setHoldOn] = useState(() => isAfterHours(Date.now()));
  const hold = holdOn && !when;
  const [timing, setTiming] = useState(false);
  const [draftId, setDraftId] = useState(init && init.draftId || "");
  const ed = useRef(null);
  const [fixBusy, setFixBusy] = useState(false);
  const fixedSig = useRef("");
  const trailInit = useRef("");
  const bare = useRef(false);
  const fileRef = useRef(null);
  const sel = useRef(null);
  const list0 = senders && senders.length ? senders : [{ id: box, label: MAIL_LABELS[box] || box, address: MAIL_ADDRESS[box] || "" }];
  const list = list0.some((b) => b.id !== "maintenance") ? list0.filter((b) => b.id !== "maintenance") : list0;
  const me = list.find((b) => b.id === from) || list[0];
  useEffect(() => {
    if (!ed.current) return;
    const plain = init && init.text ? `<div>${String(init.text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, "<br>")}</div>` : "";
    const hr = new Date().getHours();
    const hello = holdOn || hr < 12 ? "Morning" : hr < 19 ? "Afternoon" : "Evening";
    ed.current.innerHTML = init && init.draftHtml ? String(init.draftHtml).replace(/>(Morning|Afternoon|Evening)(,\s*<)/, ">" + hello + "$2") : `<div${mxIsAndrew() ? "" : ' contenteditable="false"'}>${hello},</div><div${mxIsAndrew() ? "" : ' contenteditable="false"'}><br></div><div id="dfp-start">${plain || "<br>"}</div><div><br></div>${mailSignatureHtml()}`;
    if ((kind === "reply" || kind === "replyall" || kind === "forward") && orig && (orig.body || orig.html)) {
      ed.current.insertAdjacentHTML("beforeend", mxTrailHtml(orig));
      const t0 = ed.current.querySelector("#dfp-trail");
      if (t0) trailInit.current = t0.innerHTML;
    }
    mailSigNormalise(ed.current);
    { const sg0 = ed.current.querySelector("#dfp-sig"); if (sg0) sg0.setAttribute("contenteditable", "false");
      const g0 = ed.current.firstElementChild; if (!mxIsAndrew() && g0 && g0.id !== "dfp-start" && /^(Morning|Afternoon|Evening),?\s*$/.test(String(g0.textContent || ""))) { g0.setAttribute("contenteditable", "false"); const g1 = g0.nextElementSibling; if (g1 && g1.id !== "dfp-start" && !String(g1.textContent || "").trim()) g1.setAttribute("contenteditable", "false"); } }
    const go = () => {
      const el = ed.current; if (!el) return;
      const d = el.ownerDocument, w = d.defaultView;
      if (kind === "new" || kind === "forward") { const i = d.querySelector('input[aria-label="To"]'); if (i) i.focus(); return; }
      el.focus();
      try { const r = d.createRange(); r.setStart(el.children[2] || el.firstChild, 0); r.collapse(true); const sl = w.getSelection(); sl.removeAllRanges(); sl.addRange(r); } catch (e) {}
    };
    const t1 = setTimeout(go, 80), t2 = setTimeout(go, 400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  useEffect(() => {
    if (!ed.current || !(kind === "reply" || kind === "replyall" || kind === "forward") || !orig || !(orig.body || orig.html) || ed.current.querySelector("#dfp-trail") || trailInit.current || bare.current) return;
    ed.current.insertAdjacentHTML("beforeend", mxTrailHtml(orig));
    const t0 = ed.current.querySelector("#dfp-trail");
    if (t0) trailInit.current = t0.innerHTML;
  }, [orig && orig.id, orig && orig.body ? 1 : 0]);
  useEffect(() => {
    let live = true;
    if (typed.length < 1 || typed.includes("@")) { setPicks([]); return () => { live = false; }; }
    const t = setTimeout(() => { mailApi.contacts(from, typed, true).then((r) => { if (live && r && r.ok && (r.contacts || []).length) setPicks(r.contacts); }).catch(() => {}); mailApi.contacts(from, typed).then((r) => { if (live) setPicks(r && r.ok ? r.contacts || [] : []); }).catch(() => { if (live) setPicks([]); }); }, 90);
    return () => { live = false; clearTimeout(t); };
  }, [typed, from]);
  // Anything sent to the Xero bills inbox, new, reply or forward: as soon as that address goes into To, the whole message is cleared (greeting, signature and trail), so only the attachments go.
  const xeroTo = to.some((x) => /@xerofiles\.com$/i.test(String(x.address || "").trim()));
  useEffect(() => { if (!xeroTo || !ed.current) return; bare.current = true; ed.current.innerHTML = ""; }, [xeroTo]);
  const pick = (c) => {
    const item = { address: c.emails[0], name: c.name || "" };
    const add = (arr) => arr.some((x) => x.address.toLowerCase() === item.address.toLowerCase()) ? arr : [...arr, item];
    if (on === "to") setTo(add(to)); else if (on === "cc") setCc(add(cc)); else if (on === "bcc") setBcc(add(bcc));
    setPicks([]);
    setTyped("");
    setPickN((n) => n + 1);
  };
  const reply = kind === "reply" || kind === "replyall";
  const fromName = orig && orig.from ? orig.from.name || orig.from.address || "" : "";
  const defSubj = `${reply ? "Re" : "Fw"}: ${String(orig && orig.subject || "").replace(/^(re|fw|fwd):\s*/i, "")}`;
  const subj = kind === "new" ? subject : subjectEd !== null ? subjectEd : defSubj;
  const pickDrop = picks.length > 0 ? jsx("div", { key: "pickdrop", role: "listbox", style: { position: "absolute", left: 54, top: "100%", zIndex: 60, width: "min(440px, calc(100% - 62px))", maxHeight: 280, overflowY: "auto", boxSizing: "border-box", padding: "4px 12px", borderRadius: 10, backgroundColor: "#fff", boxShadow: "0 8px 30px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.06)" }, children: picks.map((c) => jsxs("button", { type: "button", onMouseDown: (e) => e.preventDefault(), onClick: () => pick(c), "aria-label": `Add ${c.name}`, style: { display: "flex", alignItems: "center", gap: 12, width: "100%", textAlign: "left", border: 0, margin: 0, padding: "8px 0", backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, cursor: "pointer" }, children: [jsx(MxPhoto, { name: c.name, owner: c.box, cid: c.id, boxId: from }), jsxs("div", { style: { minWidth: 0 }, children: [jsx("div", { style: { fontSize: 14, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: c.name || c.emails[0] }), jsx("div", { style: { fontSize: 12, color: MX.grey, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: c.emails[0] })] })] }, c.id)) }) : null;
  const ready = to.length > 0 || bcc.some((x) => x.address.toLowerCase() !== bccSelf.current);
  // What goes out: the message as written. A trail left untouched is dropped here and added again by the server from the real original. A trail that was edited goes exactly as edited. A trail that was deleted does not go at all.
  const sendParts = () => {
    const el = ed.current;
    if (!el) return { html: "", trail: "" };
    if (!(reply || kind === "forward")) return { html: el.innerHTML, trail: "" };
    const t = el.querySelector("#dfp-trail");
    if (!t) return { html: el.innerHTML, trail: trailInit.current || bare.current ? "none" : "graph" };
    // What is shown under the message in the editor is exactly what goes out, so the trail always matches the original email as it came in.
    return { html: el.innerHTML, trail: "edited" };
  };
  const html = () => sendParts().html;
  const join = (a) => a.map((x) => x.address).join(", ");
  const payload = () => ({ id: reply || kind === "forward" ? box : from, msg: orig && orig.id, to: join(to), cc: join(cc), bcc: join(bcc), setTo: reply ? 1 : 0, subject: subj, html: html(), trail: sendParts().trail, importance: urgent ? "high" : "normal", attachments: files, dropAtt: kind === "forward" && orig && orig.attachments ? orig.attachments.filter((_, n) => dropOrig.includes(n)).map((a) => a.name) : [], sendAt: when ? new Date(when).toISOString() : "" });
  // The newest message only: the signature and the trail below it are left out of the writing check.
  const writtenText = () => {
    const el = ed.current;
    if (!el) return "";
    const c = el.cloneNode(true);
    c.querySelectorAll("#dfp-trail, #dfp-sig").forEach((n) => n.remove());
    c.querySelectorAll("div, p, br, li").forEach((n) => n.insertAdjacentText("afterend", "\n"));
    return c.textContent.replace(/\u00a0/g, " ");
  };
  // The first click or tab into the message lands on the body line, two lines under the greeting. A click straight on the greeting, or inside the body, stays where it was clicked.
  const mouseIn = useRef(false);
  const forceBody = () => {
    const el = ed.current; const st = el && el.querySelector("#dfp-start"); if (!st) return;
    const d = el.ownerDocument; const r = d.createRange(); r.setStart(st, 0); r.collapse(true);
    const sl = d.defaultView.getSelection(); sl.removeAllRanges(); sl.addRange(r);
  };
  const entryDown = (e) => {
    const el = ed.current; if (!el) return;
    mouseIn.current = true; setTimeout(() => { mouseIn.current = false; }, 0);
    if (el.ownerDocument.activeElement === el) return;
    const t = e.target; const g = el.firstElementChild;
    if (t && t.closest && t.closest("#dfp-start")) return;
    if (g && t && g.contains(t) && g.id !== "dfp-start") return;
    setTimeout(forceBody, 0);
  };
  const entryFocus = () => { if (!mouseIn.current) forceBody(); };
  // Each line is checked once. The answer for a line is kept, so a check only sends the lines that are new or changed, and a line being checked is never sent twice.
  const lineMemo = useRef(new Map());
  const mxFixLines = (texts, spacing) => {
    const memo = lineMemo.current;
    const key = (t) => spacing + "|" + t;
    const need = [...new Set(texts.filter((t) => t.trim() && !memo.has(key(t))))];
    if (need.length) {
      const call = mailApi.act("fixlines", { id: reply || kind === "forward" ? box : from, lines: need, spacing });
      need.forEach((t, i) => {
        const p = call.then((r) => {
          if (!r || r.ok === false || !Array.isArray(r.lines)) { const e = new Error("fixlines"); e.userMsg = (r && r.error) || "The correction tool could not run just now."; throw e; }
          return typeof r.lines[i] === "string" ? r.lines[i] : t;
        });
        memo.set(key(t), p);
        p.catch(() => { if (memo.get(key(t)) === p) memo.delete(key(t)); });
      });
    }
    return Promise.all(texts.map((t) => (t.trim() ? memo.get(key(t)) : t))).then((lines) => ({ ok: true, lines, changed: lines.filter((l, i) => l !== texts[i]).length }));
  };
  // Lines that have just been corrected are already right, so they are never checked again.
  const mxKnow = (lines) => {
    lines.forEach((l) => String(l).split("\n").forEach((piece) => { if (piece.trim()) [0, 1].forEach((sp) => { if (!lineMemo.current.has(sp + "|" + piece)) lineMemo.current.set(sp + "|" + piece, Promise.resolve(piece)); }); }));
  };
  const fixBody = () => {
    const el = ed.current;
    if (fixBusy || !el) return;
    mxCapFirst(el);
    const ls = mxLines(el);
    if (!ls.length) { setErr("There is nothing written to correct yet."); return; }
    setFixBusy(true);
    // Line spacing rules (paragraph splitting, blank line tidy) are being tested on Tayler's sign in only. Everybody else gets spelling, grammar and punctuation only.
    const spacingOn = /tayler\s+reid/i.test(`${(MAIL_ME.ent && MAIL_ME.ent.first) || ""} ${(MAIL_ME.ent && MAIL_ME.ent.last) || ""} ${MAIL_ME.fullName || ""} ${MAIL_ME.name || ""}`);
    mxFixLines(ls.map((l) => l.text), spacingOn ? 1 : 0).then((r) => {
      setFixBusy(false);
      mxSetLines(ls, r.lines);
      mxKnow(r.lines);
      mxCapFirst(el);
      if (spacingOn) { mxTidy(el); mxSingleGaps(el); }
      fixedSig.current = mxLines(el).map((l) => l.text).join("\n");
      try { el.dispatchEvent(new Event("input", { bubbles: true })); } catch (e) {}
      if (!r.changed) setErr("Nothing needed correcting.");
    }).catch((e) => { setFixBusy(false); setErr((e && e.userMsg) || "The correction tool could not run just now."); });
  };
  // The writing check runs while the email is being written, a moment after typing stops, so Send finds the answer already waiting.
  const preSig = useRef("");
  const preIdle = useRef({ sig: "", at: 0 });
  const mxCheck = (cur) => mxFixLines(cur, 0);
  const preTick = useRef(null);
  preTick.current = () => {
    const el = ed.current;
    if (!el || busy || fixBusy || xeroTo || PREVIEW_BYPASS_AUTH || writtenText().trim().length <= 3) return;
    const cur = mxLines(el).map((l) => l.text);
    if (!cur.length) return;
    cur[0] = cur[0].replace(/^(\s*)([a-z])/, (m, a, b) => a + b.toUpperCase());
    const sig = cur.join("\n");
    if (sig === fixedSig.current || sig === preSig.current) return;
    if (sig !== preIdle.current.sig) { preIdle.current = { sig, at: Date.now() }; return; }
    if (Date.now() - preIdle.current.at >= 600) { preSig.current = sig; mxCheck(cur).catch(() => { if (preSig.current === sig) preSig.current = ""; }); }
  };
  useEffect(() => { const t = setInterval(() => preTick.current && preTick.current(), 250); return () => clearInterval(t); }, []);
  const send = () => {
    if (!ready || busy) return;
    if (when && new Date(when).getTime() < Date.now() + 60000) { setErr("Pick a send time that is still ahead."); return; }
    mailSigNormalise(ed.current);
    if (!xeroTo) { mxTidy(ed.current); mxSingleGaps(ed.current); }
    setBusy(true);
    setErr("");
    const name = kind === "new" ? "send" : kind === "reply" ? "reply" : kind === "replyall" ? "replyall" : "forward";
    const go = () => mailApi.act(name, hold && isAfterHours(Date.now()) ? { ...payload(), sendAt: nextMorningSend(Date.now()), hold: 1 } : payload()).then((r) => {
      if (r && r.ok === false) { setErr(r.error || "The email did not send."); setBusy(false); return; }
      if (draftId) mailApi.act("discarddraft", { id: from, msg: draftId }).catch(() => {});
      onClose(true);
    }).catch((e) => { setErr(String(e && e.message || e).slice(0, 200)); setBusy(false); });
    // Writing check on Send, for Tayler only for now. The first word always gets a capital. Any correction the check finds is applied to the email and the email is then sent. A failed check never stops the email.
    if (!PREVIEW_BYPASS_AUTH && !xeroTo && writtenText().trim().length > 3) {
      mxCapFirst(ed.current);
      const cur = mxLines(ed.current).map((l) => l.text);
      if (cur.length && fixedSig.current !== cur.join("\n")) {
        const ls = mxLines(ed.current);
        mxCheck(cur).then((r) => {
          if (r && r.ok && r.changed > 0) {
            mxSetLines(ls, r.lines);
            mxKnow(r.lines);
            mxCapFirst(ed.current);
            fixedSig.current = mxLines(ed.current).map((l) => l.text).join("\n");
          }
          go();
        }).catch(() => go());
        return;
      }
    }
    go();
  };
  const saveDraft = () => {
    if (busy) return;
    setBusy(true);
    setErr("");
    mailApi.act("savedraft", { ...payload(), draftId, kind }).then((r) => { setBusy(false); if (r && r.ok === false) { setErr(r.error || "The draft did not save."); return; } if (r && r.draftId) setDraftId(r.draftId); onClose(false, true); }).catch((e) => { setBusy(false); setErr(String(e && e.message || e).slice(0, 200)); });
  };
  // A message left alone for five minutes with unsaved changes is saved to Drafts quietly, so closing it or losing it never costs the writing.
  const auto = useRef({ sig: null, saved: null, at: Date.now() });
  const autoSave = useRef(null);
  autoSave.current = () => { mailApi.act("savedraft", { ...payload(), draftId, kind }).then((r) => { if (r && r.ok !== false && r.draftId) setDraftId(r.draftId); }).catch(() => {}); };
  const autoTick = useRef(null);
  autoTick.current = () => {
    const a = auto.current;
    if (busy || !ed.current) return;
    const sig = JSON.stringify([join(to), join(cc), join(bcc), subj, html(), files.map((f) => f.name)]);
    if (a.sig === null) { a.sig = sig; a.saved = sig; a.at = Date.now(); return; }
    if (sig !== a.sig) { a.sig = sig; a.at = Date.now(); return; }
    if (sig !== a.saved && Date.now() - a.at >= 300000 && (to.length > 0 || subj.trim())) { a.saved = sig; autoSave.current(); }
  };
  useEffect(() => { const t0 = setTimeout(() => autoTick.current && autoTick.current(), 1500); const t = setInterval(() => autoTick.current && autoTick.current(), 20000); return () => { clearTimeout(t0); clearInterval(t); }; }, []);
  // Typing an email address or a web address and then pressing space or Enter turns it into a link, the way Outlook does.
  // Select all takes the whole message, locked greeting lines and all. Deleting or typing over a whole message clears everything, including the locked lines, and leaves one empty line to type in.
  const editSpan = (el) => {
    const d = el.ownerDocument; const walker = d.createTreeWalker(el, 4, null);
    const free = (n) => { for (let p = n.parentNode; p && p !== el; p = p.parentNode) if (p.nodeType === 1 && p.getAttribute("contenteditable") === "false") return false; return true; };
    let a = null, b = null, n;
    while ((n = walker.nextNode())) { if (!String(n.nodeValue || "").trim() || !free(n)) continue; if (!a) a = n; b = n; }
    return a && b ? { a, b } : null;
  };
  const wholeKeys = (e) => {
    const el = ed.current; const d = el && el.ownerDocument; const w = d && d.defaultView; const sl = w && w.getSelection ? w.getSelection() : null;
    if (!el || !sl) return false;
    if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && String(e.key).toLowerCase() === "a") {
      e.preventDefault();
      // Safari draws and copies nothing from a selection that starts or ends against a locked (non editable) block, so select all runs from the first typed text to the last typed text and skips the locked blocks at the ends.
      const sp = editSpan(el);
      if (sp) { el.focus(); const r = d.createRange(); r.setStart(sp.a, 0); r.setEnd(sp.b, sp.b.nodeValue.length); sl.removeAllRanges(); sl.addRange(r); }
      return true;
    }
    const del = e.key === "Backspace" || e.key === "Delete";
    const typed = e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey;
    if (!(del || typed || e.key === "Enter") || !sl.rangeCount || sl.isCollapsed) return false;
    const r = sl.getRangeAt(0);
    if (!el.contains(r.startContainer) || !el.contains(r.endContainer)) return false;
    const spn = editSpan(el); let covers = false;
    if (spn) { const sr = el.ownerDocument.createRange(); sr.setStart(spn.a, 0); sr.setEnd(spn.b, spn.b.nodeValue.length); covers = r.compareBoundaryPoints(0, sr) <= 0 && r.compareBoundaryPoints(2, sr) >= 0; }
    if (!covers && r.toString().replace(/\s/g, "").length < el.textContent.replace(/\s/g, "").length) return false;
    e.preventDefault();
    el.innerHTML = '<div id="dfp-start"><br></div>';
    trailInit.current = null; bare.current = true;
    const n = el.firstChild; const r2 = d.createRange(); r2.setStart(n, 0); r2.collapse(true); sl.removeAllRanges(); sl.addRange(r2);
    if (typed) d.execCommand("insertText", false, e.key);
    return true;
  };
  // Word style shortcuts, handled here so they work the same in every window: Cmd or Ctrl with B, I, U, Z, Shift Z, Y, Shift X (strikethrough), Shift 7 and 8 (numbering and bullets), [ and ] (indent), \\ (clear formatting).
  const shortKeys = (e) => {
    if (!(e.metaKey || e.ctrlKey) || e.altKey || !ed.current) return false;
    const d = ed.current.ownerDocument; const k = String(e.key).toLowerCase(); let cmd = "";
    if (!e.shiftKey) cmd = k === "b" ? "bold" : k === "i" ? "italic" : k === "u" ? "underline" : k === "z" ? "undo" : k === "y" ? "redo" : k === "[" ? "outdent" : k === "]" ? "indent" : k === "\\" ? "removeFormat" : "";
    else cmd = k === "z" ? "redo" : k === "x" ? "strikeThrough" : (k === "7" || e.code === "Digit7") ? "insertOrderedList" : (k === "8" || e.code === "Digit8") ? "insertUnorderedList" : "";
    if (!cmd) return false;
    e.preventDefault();
    try { d.execCommand(cmd, false, null); } catch (er) {}
    readState();
    return true;
  };
  // The first word of every line gets its capital as soon as the first space is typed after it.
  const capOnSpace = (e) => {
    if (e.key !== " " || e.metaKey || e.ctrlKey || e.altKey || !ed.current) return;
    const d = ed.current.ownerDocument; const sl = d.defaultView.getSelection();
    if (!sl || !sl.rangeCount || !sl.isCollapsed) return;
    const n = sl.anchorNode, off = sl.anchorOffset;
    if (!n || n.nodeType !== 3 || !ed.current.contains(n)) return;
    for (let p = n.parentNode; p && p !== ed.current; p = p.parentNode) if (p.id === "dfp-trail" || p.id === "dfp-sig") return;
    const prev = n.previousSibling;
    if (prev && !(prev.nodeType === 1 && /^(BR|DIV|P|LI|UL|OL|BLOCKQUOTE)$/.test(prev.tagName))) return;
    const before = n.nodeValue.slice(0, off);
    const m = before.match(/^(\s*)([a-z])([A-Za-z'\u2019]*)$/);
    if (!m) return;
    n.nodeValue = m[1] + m[2].toUpperCase() + m[3] + n.nodeValue.slice(off);
    const r = d.createRange(); r.setStart(n, off); r.collapse(true); sl.removeAllRanges(); sl.addRange(r);
  };
  const autoLink = (e) => {
    if (e.key !== " " && e.key !== "Enter") return;
    const el = ed.current; const d = el && el.ownerDocument; const w = d && d.defaultView; const sl = w && w.getSelection ? w.getSelection() : null;
    if (!sl || !sl.rangeCount || !sl.isCollapsed) return;
    const n = sl.anchorNode;
    if (!n || n.nodeType !== 3 || !el.contains(n) || (n.parentNode.closest && n.parentNode.closest("a"))) return;
    const before = n.nodeValue.slice(0, sl.anchorOffset);
    const m = before.match(/(?:^|[\s\u00a0(<])((?:https?:\/\/|www\.)[^\s\u00a0<>"]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+|[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.(?:com|net|org|gov|edu|au|nz|io|co)(?:\.au|\.nz|\.uk)?(?:\/[^\s\u00a0<>"]*)?)$/i);
    if (!m) return;
    let tok = m[1]; const trail = (tok.match(/[.,;:!?)>]+$/) || [""])[0]; tok = tok.slice(0, tok.length - trail.length);
    if (!tok) return;
    const start = before.length - m[1].length;
    const href = /^https?:\/\//i.test(tok) ? tok : tok.includes("@") && !/^www\./i.test(tok) ? "mailto:" + tok : "https://" + tok;
    const r = d.createRange(); r.setStart(n, start); r.setEnd(n, start + tok.length);
    const a = d.createElement("a"); a.href = href; a.setAttribute("href", href);
    r.surroundContents(a);
    const after = a.nextSibling && a.nextSibling.nodeType === 3 ? a.nextSibling : null;
    if (e.key === " ") {
      e.preventDefault();
      const rr = d.createRange();
      if (after) { after.nodeValue = after.nodeValue.slice(0, trail.length) + "\u00a0" + after.nodeValue.slice(trail.length); rr.setStart(after, trail.length + 1); }
      else { const t = d.createTextNode("\u00a0"); a.parentNode.insertBefore(t, a.nextSibling); rr.setStart(t, 1); }
      rr.collapse(true); sl.removeAllRanges(); sl.addRange(rr);
    } else {
      const rr = d.createRange();
      if (after) rr.setStart(after, trail.length); else rr.setStartAfter(a);
      rr.collapse(true); sl.removeAllRanges(); sl.addRange(rr);
    }
  };
  const discard = () => {
    if (busy) return;
    if (draftId) mailApi.act("discarddraft", { id: from, msg: draftId }).catch(() => {});
    onClose(false);
  };
  const [dropOver, setDropOver] = useState(false);
  const addFiles = (picked) => {
    Array.from(picked || []).forEach((f) => {
      const rd = new FileReader();
      rd.onload = () => { const d = String(rd.result || ""); setFiles((cur) => [...cur, { name: f.name, type: f.type || "application/octet-stream", size: f.size, data: d.slice(d.indexOf(",") + 1) }]); };
      rd.readAsDataURL(f);
    });
  };
  // Pictures never go into the body of an email. A pasted screenshot or picture becomes an attachment named Attachment 1, Attachment 2 and so on, and any picture that still lands in the body is removed (pictures in the trail and signature are left alone).
  const attachPic = (blobs) => {
    const have = files.filter((x) => /^Attachment \d+/.test(String(x.name))).length;
    const out = blobs.map((b, i) => { const ext = (String(b.type).split("/")[1] || "png").replace(/[^a-z0-9]/gi, "").replace("jpeg", "jpg") || "png"; return new File([b], `Attachment ${have + i + 1}.${ext}`, { type: b.type || "image/png" }); });
    addFiles(out);
  };
  const pasteGuard = (e) => {
    const cd = e.clipboardData; const el = ed.current; if (!cd || !el) return;
    const pics = Array.from(cd.files || []).filter((f) => /^image\//.test(f.type));
    if (pics.length) {
      e.preventDefault();
      const txt = cd.getData("text/plain");
      if (txt && txt.trim()) { try { el.ownerDocument.execCommand("insertText", false, txt); } catch (er) { } } else attachPic(pics);
      return;
    }
    setTimeout(() => {
      const e2 = ed.current; if (!e2) return;
      const found = [];
      e2.querySelectorAll("img").forEach((im) => { if (im.closest("#dfp-trail, #dfp-sig")) return; found.push(im); });
      const blobs = [];
      found.forEach((im) => {
        const m = String(im.getAttribute("src") || "").match(/^data:(image\/[a-z+.-]+);base64,(.+)$/i);
        if (m) { try { const bin = atob(m[2]); const u8 = new Uint8Array(bin.length); for (let k = 0; k < bin.length; k++) u8[k] = bin.charCodeAt(k); blobs.push(new Blob([u8], { type: m[1] })); } catch (er) { } }
        im.remove();
      });
      if (blobs.length) attachPic(blobs);
    }, 0);
  };
  const [fst, setFst] = useState({});
  const [palette, setPalette] = useState("");
  const restore = () => { const d = ed.current && ed.current.ownerDocument; const w = d && d.defaultView; if (!d || !w) return null; ed.current.focus(); const s2 = w.getSelection(); const live = s2 && s2.rangeCount && ed.current.contains(s2.anchorNode); if (!live && sel.current) { s2.removeAllRanges(); s2.addRange(sel.current); } return d; };
  const fmt = (cmd, arg) => { const d = restore(); if (!d) return; d.execCommand(cmd, false, arg === void 0 ? null : arg); readState(); };
  const fontNow = (d) => { try { const w = d.defaultView; const sl = w.getSelection(); let n = sl && sl.anchorNode; if (n && n.nodeType === 3) n = n.parentNode; if (!n || !ed.current.contains(n)) n = ed.current; const cs = w.getComputedStyle(n); const fam = String(cs.fontFamily).split(",")[0].replace(/["']/g, "").trim(); const pt = Math.round(parseFloat(cs.fontSize) * 0.75); return { font: fam === "Carlito" ? "Calibri" : fam, size: pt }; } catch (e) { return {}; } };
  const setSize = (pt) => { const d = restore(); if (!d || !pt) return; d.execCommand("fontSize", false, "7"); const w = d.defaultView; const made = []; ed.current.querySelectorAll('font[size="7"]').forEach((f) => { const sp = d.createElement("span"); sp.style.fontSize = pt + "pt"; if (f.getAttribute("color")) sp.style.color = f.getAttribute("color"); if (f.getAttribute("face")) sp.style.fontFamily = f.getAttribute("face"); while (f.firstChild) sp.appendChild(f.firstChild); f.replaceWith(sp); made.push(sp); }); if (made.length && w) { const r = d.createRange(); r.setStartBefore(made[0]); r.setEndAfter(made[made.length - 1]); const s2 = w.getSelection(); s2.removeAllRanges(); s2.addRange(r); sel.current = r.cloneRange(); } };
  const readState = () => { const d = ed.current && ed.current.ownerDocument; if (!d) return; const q = (c) => { try { return d.queryCommandState(c); } catch (e) { return false; } }; setFst({ bold: q("bold"), italic: q("italic"), underline: q("underline"), ul: q("insertUnorderedList"), ol: q("insertOrderedList"), ...fontNow(d) }); };
  useEffect(() => {
    const d = ed.current && ed.current.ownerDocument; if (!d) return void 0;
    const h = () => { const w = d.defaultView; const s2 = w && w.getSelection ? w.getSelection() : null; if (s2 && s2.rangeCount && ed.current && ed.current.contains(s2.anchorNode)) readState(); };
    d.addEventListener("selectionchange", h);
    return () => d.removeEventListener("selectionchange", h);
  });
  const remember = () => { const d = ed.current && ed.current.ownerDocument; const w = d && d.defaultView; const s = w && w.getSelection ? w.getSelection() : null; if (s && s.rangeCount && ed.current.contains(s.anchorNode)) sel.current = s.getRangeAt(0).cloneRange(); };
  const tool = (Icon, aria, onClick, onTone) => hold ? jsx(MxCircle, { Icon, aria, bg: "#fff", on: true, tone: MX.red, onClick }, aria) : jsx(MxCircle, { Icon, aria, dark: true, on: !!onTone, tone: "#fff", onClick }, aria);
  const bar = jsxs("div", { style: { backgroundColor: hold ? MX_URGENT_BG : MX.ink, border: hold ? `2px solid ${MX.red}` : 0, borderRadius: 12, padding: hold ? "8px 10px" : "10px 12px", display: "flex", flexDirection: "column", gap: 8 }, children: [
    jsxs("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }, children: [
      jsx("button", { type: "button", onClick: send, disabled: !ready || busy, "aria-label": "Send", style: { height: 36, padding: "0 22px", borderRadius: 10, border: 0, margin: 0, fontFamily: MX_FONT, fontWeight: 600, fontSize: 14, color: MX.red, backgroundColor: "#fff", display: "inline-flex", alignItems: "center", gap: 8, opacity: !ready || busy ? 0.55 : 1, cursor: !ready || busy ? "default" : "pointer" }, children: [busy ? "Sending" : when ? "Schedule" : "Send", jsx(L_SendPlane, { size: 18, strokeWidth: ICON.stroke })] }, "send"),
      tool(L_Paperclip, "Attach a file", () => fileRef.current && fileRef.current.click()),
      jsx(MxCircle, { Icon: L_Flag, aria: urgent ? "Remove high importance" : "Mark as high importance", dark: !hold, bg: hold ? "#fff" : void 0, on: urgent || hold, tone: MX.red, fill: urgent, onClick: () => setUrgent((v) => !v) }, "importance"),
      tool(L_Save, "Save as draft", saveDraft),
      tool(L_Trash2, "Discard", discard),
      hold ? jsx("span", { key: "holdtext", style: { flex: "1 1 200px", minWidth: 0, fontSize: 10, fontWeight: 600, color: MX.ink, lineHeight: 1.3, textAlign: "right", ...(popup ? {} : { whiteSpace: "nowrap" }) }, children: `This ${popup ? "email " : ""}will be sent after 7:00am ${holdWhen(Date.now())}.` }) : null,
      hold ? jsx("button", { type: "button", "aria-label": "Override", onClick: () => { setHoldOn(false); const first = ed.current && ed.current.firstElementChild; if (first && /^Morning,\s*$/.test(first.textContent || "")) { const hr = new Date().getHours(); first.textContent = (hr < 12 ? "Morning" : hr < 19 ? "Afternoon" : "Evening") + ","; } }, style: { flexShrink: 0, height: 22, padding: "0 12px", borderRadius: 11, border: 0, margin: 0, backgroundColor: MX.ink, color: "#fff", fontFamily: MX_FONT, fontSize: 11, fontWeight: 600, cursor: "pointer" }, children: "Override" }) : null,
    ] }),
    jsx("input", { ref: fileRef, type: "file", multiple: true, style: { display: "none" }, onChange: (e) => { addFiles(e.target.files); e.target.value = ""; } })
  ] });
  const fromRow = jsxs("div", { style: { position: "relative", display: "flex", alignItems: "center", gap: 8, minHeight: 36, borderBottom: `1px solid ${MX.line}` }, children: [
    jsx("span", { style: { width: 46, flexShrink: 0, fontSize: 12, color: MX.grey }, children: "From" }),
    kind === "new" && list.length > 1 ? jsxs("button", { type: "button", "aria-label": "Choose the mailbox to send from", onClick: () => setFromOpen((v) => !v), style: { display: "flex", alignItems: "center", gap: 6, flexGrow: 1, minWidth: 0, height: 34, border: 0, margin: 0, padding: 0, backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, fontSize: 13, textAlign: "left", cursor: "pointer" }, children: [jsx("span", { style: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: me.address || me.label }), jsx(L_ChevronDown, { size: 18, strokeWidth: ICON.stroke, color: MX.grey })] }) : jsx("span", { style: { flexGrow: 1, minWidth: 0, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: me.address || me.label }),
    fromOpen && jsx("div", { role: "menu", ref: mxFitRef, style: { position: "absolute", left: 46, top: 34, zIndex: 20, minWidth: 240, padding: 6, borderRadius: 12, backgroundColor: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,0.2)" }, children: list.map((b) => jsxs("button", { type: "button", onClick: () => { setFrom(b.id); setFromOpen(false); }, style: { display: "block", width: "100%", textAlign: "left", border: 0, margin: 0, padding: "8px 10px", borderRadius: 8, backgroundColor: b.id === from ? "#F6F3F1" : "transparent", color: MX.ink, fontFamily: MX_FONT, fontSize: 13, cursor: "pointer" }, children: [jsx("div", { style: { fontWeight: 600 }, children: b.label }), jsx("div", { style: { fontSize: 12, color: MX.grey }, children: b.address })] }, b.id)) })
  ] });
  const fixed = (t) => jsx("span", { style: { flexGrow: 1, minWidth: 0, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: t });
  const fixedRow = (label, child, last) => jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, minHeight: 36, borderBottom: last ? 0 : `1px solid ${MX.line}` }, children: [jsx("span", { style: { width: 46, flexShrink: 0, fontSize: 12, color: MX.grey }, children: label }), child] });
  const body = [
    jsx(Fragment, { children: bar }, "bar"),
    err && jsx(MxAlert, { text: err, onOk: () => setErr("") }, "err"),
    note && jsx(MxNote, { children: note }, "note"),
    jsxs(MxCard, { style: { marginTop: CARD_GAP, padding: "2px 16px" }, children: [
      fromRow,
      jsx(MxRcptRow, { clearKey: on === "to" ? pickN : 0, drop: on === "to" ? pickDrop : null, label: "To", items: to, setItems: setTo, onType: (v) => { setOn("to"); setTyped(v); }, onFocus: () => { setOn("to"); } }),
      jsx(MxRcptRow, { clearKey: on === "cc" ? pickN : 0, drop: on === "cc" ? pickDrop : null, label: "Cc", items: cc, setItems: setCc, onType: (v) => { setOn("cc"); setTyped(v); }, onFocus: () => setOn("cc") }),
      jsx(MxRcptRow, { clearKey: on === "bcc" ? pickN : 0, drop: on === "bcc" ? pickDrop : null, label: "Bcc", items: bcc, setItems: setBcc, onType: (v) => { setOn("bcc"); setTyped(v); }, onFocus: () => setOn("bcc") }),
      jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, minHeight: 36 }, children: [jsx("span", { style: { width: 46, flexShrink: 0, fontSize: 12, color: MX.grey }, children: "Subject" }), jsx("input", { "aria-label": "Subject", value: subj, onChange: (e) => kind === "new" ? setSubject(e.target.value) : setSubjectEd(e.target.value), style: { flexGrow: 1, minWidth: 0, height: 34, border: 0, outline: "none", backgroundColor: "transparent", color: MX.ink, fontFamily: MX_FONT, fontSize: 13, padding: 0 } })] })
    ] }, "fields"),
    jsxs(MxCard, { style: { marginTop: 6, padding: "6px 8px", position: "relative" }, children: [
      jsxs("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2 }, children: [
        jsx("select", { "aria-label": "Font", value: MX_FONTS.includes(fst.font) ? fst.font : "Calibri", onChange: (e) => fmt("fontName", e.target.value), style: { ...MX_FMT_SELECT, width: 120 }, children: MX_FONTS.map((f) => jsx("option", { value: f, children: f }, f)) }),
        jsx("select", { "aria-label": "Font size", value: MX_SIZES.includes(fst.size) ? fst.size : 11, onChange: (e) => setSize(Number(e.target.value)), style: { ...MX_FMT_SELECT, width: 56 }, children: MX_SIZES.map((n) => jsx("option", { value: n, children: n }, n)) }),
        jsx("span", { style: MX_FMT_SEP }),
        jsx(MxCircle, { Icon: L_Bold, heavy: true, aria: "Bold", size: 28, flat: true, keep: true, on: !!fst.bold, tone: MX.red, onClick: () => fmt("bold") }),
        jsx(MxCircle, { Icon: L_Italic, heavy: true, aria: "Italic", size: 28, flat: true, keep: true, on: !!fst.italic, tone: MX.red, onClick: () => fmt("italic") }),
        jsx(MxCircle, { Icon: L_Underline, heavy: true, aria: "Underline", size: 28, flat: true, keep: true, on: !!fst.underline, tone: MX.red, onClick: () => fmt("underline") }),
        jsxs("span", { style: { position: "relative", display: "inline-flex" }, children: [jsx(MxCircle, { Icon: L_Palette, aria: "Text colour", size: 28, flat: true, keep: true, on: palette === "text", tone: MX.red, onClick: () => setPalette(palette === "text" ? "" : "text") }), palette ? jsxs("div", { style: { position: "absolute", left: "50%", transform: "translateX(-50%)", top: "calc(100% + 6px)", zIndex: 40, display: "flex", flexDirection: "column", gap: 4, padding: 10, borderRadius: 10, backgroundColor: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,0.18)" }, children: [
        ...MX_COLOUR_GRID.map((row, ri) => jsx("div", { style: { display: "flex", gap: 4 }, children: row.map((c, ci) => jsx("button", { type: "button", key: ci, "aria-label": c ? "Text colour " + c : "No colour", onMouseDown: (e) => e.preventDefault(), onClick: () => { fmt("foreColor", c || "#000000"); setPalette(""); }, style: { width: 24, height: 24, borderRadius: 4, border: "1px solid #D9D2CC", margin: 0, padding: 0, cursor: "pointer", flexShrink: 0, backgroundColor: c || "#fff", backgroundImage: c ? "none" : "linear-gradient(to top right, transparent calc(50% - 1px), #C00000 calc(50% - 1px), #C00000 calc(50% + 1px), transparent calc(50% + 1px))" } }, ci)) }, ri)),
        jsxs("div", { style: { display: "flex", gap: 4, alignItems: "center", paddingTop: 4 }, children: [
          jsx("span", { style: { width: 24 * 3 + 8, whiteSpace: "nowrap", fontSize: 11, fontWeight: 600, color: MX.ink, fontFamily: MX_FONT }, children: "DFP Colours" }),
          ...MX_DFP_COLOURS.map((c) => jsx("button", { type: "button", key: c, "aria-label": "DFP colour " + c, onMouseDown: (e) => e.preventDefault(), onClick: () => { fmt("foreColor", c); setPalette(""); }, style: { width: 24, height: 24, borderRadius: 4, border: "1px solid #D9D2CC", margin: 0, padding: 0, cursor: "pointer", flexShrink: 0, backgroundColor: c } }))
        ] })
      ] }) : null ] }),
        jsx("span", { style: MX_FMT_SEP }),
        jsx(MxCircle, { Icon: L_List, aria: "Bullets", size: 28, flat: true, keep: true, on: !!fst.ul, tone: MX.red, onClick: () => fmt("insertUnorderedList") }),
        jsx(MxCircle, { Icon: L_ListOrdered, aria: "Numbering", size: 28, flat: true, keep: true, on: !!fst.ol, tone: MX.red, onClick: () => fmt("insertOrderedList") }),
        jsx(MxCircle, { Icon: L_IndentOut, aria: "Decrease indent", size: 28, flat: true, keep: true, onClick: () => fmt("outdent") }),
        jsx(MxCircle, { Icon: L_IndentIn, aria: "Increase indent", size: 28, flat: true, keep: true, onClick: () => fmt("indent") }),
        jsx("span", { style: { flexGrow: 1 } }, "fixgap"),
        jsx("button", { type: "button", "aria-label": "Correct email", title: "Correct email", disabled: fixBusy, onMouseDown: (e) => e.preventDefault(), onClick: fixBody, style: { flex: "none", width: 28, height: 28, margin: 0, padding: 0, border: 0, background: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: fixBusy ? "default" : "pointer", opacity: fixBusy ? 0.4 : 1 }, children: jsx("img", { src: WEIRFIX_LOGO, alt: "", width: 26, height: 26, style: { display: "block" } }) }, "fixcog"),
      ] }),
    ] }, "format"),
    (files.length > 0 || kind === "forward" && orig && orig.attachments && orig.attachments.some((_, n) => !dropOrig.includes(n))) && jsx(MxCard, { style: { marginTop: CARD_GAP, padding: 8 }, children: jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 6 }, children: [
      ...(kind === "forward" && orig && orig.attachments ? orig.attachments : []).map((a, i) => dropOrig.includes(i) ? null : jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, width: 200, maxWidth: "100%", boxSizing: "border-box", padding: "6px 8px", borderRadius: 10, backgroundColor: "#F6F3F1" }, children: [jsxs("button", { type: "button", "aria-label": `Open ${a.name}`, onClick: () => { setErr(""); mailApi.attachment(box, orig.id, a, true).catch((e) => setErr(String(e && e.message || e).slice(0, 200))); }, style: { display: "flex", alignItems: "center", gap: 8, flexGrow: 1, minWidth: 0, margin: 0, padding: 0, border: 0, backgroundColor: "transparent", textAlign: "left", cursor: "pointer", fontFamily: MX_FONT, color: MX.ink }, children: [jsx(MxFileIcon, { name: a.name, type: a.type, size: 22 }), jsx("div", { style: { minWidth: 0, flexGrow: 1, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: a.name })] }), jsx("button", { type: "button", "aria-label": `Remove ${a.name}`, onClick: () => setDropOrig((c) => [...c, i]), style: { display: "flex", border: 0, margin: 0, padding: 2, backgroundColor: "transparent", color: MX.grey, cursor: "pointer" }, children: jsx(L_X, { size: 18, strokeWidth: ICON.stroke }) })] }, "o" + i)),
      ...files.map((a, i) => jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, width: 200, maxWidth: "100%", boxSizing: "border-box", padding: "6px 8px", borderRadius: 10, backgroundColor: "#F6F3F1" }, children: [jsxs("button", { type: "button", "aria-label": `Open ${a.name}`, onClick: () => { try { mxOpenLocalFile(a); } catch (e) { setErr("That file could not be opened."); } }, style: { display: "flex", alignItems: "center", gap: 8, flexGrow: 1, minWidth: 0, margin: 0, padding: 0, border: 0, backgroundColor: "transparent", textAlign: "left", cursor: "pointer", fontFamily: MX_FONT, color: MX.ink }, children: [jsx(MxFileIcon, { name: a.name, type: a.type, size: 22 }), jsx("div", { style: { minWidth: 0, flexGrow: 1, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: a.name })] }), jsx("button", { type: "button", "aria-label": `Remove ${a.name}`, onClick: () => setFiles(files.filter((_, n) => n !== i)), style: { display: "flex", border: 0, margin: 0, padding: 2, backgroundColor: "transparent", color: MX.grey, cursor: "pointer" }, children: jsx(L_X, { size: 18, strokeWidth: ICON.stroke }) })] }, "f" + i))
    ] }) }, "files"),
    jsx("div", { ref: ed, contentEditable: true, suppressContentEditableWarning: true, role: "textbox", "aria-label": "Message", "aria-multiline": "true", spellCheck: true, onPaste: pasteGuard, onMouseDown: entryDown, onFocus: entryFocus, onBlur: remember, onKeyDown: (e) => { capOnSpace(e); if (!shortKeys(e) && !wholeKeys(e)) autoLink(e); }, onContextMenu: (e) => { const t = e.target; if (!t || t.tagName !== "IMG" || !t.closest || !t.closest("#dfp-sig")) return; if (!/^mitch/i.test(String(MAIL_ME.preferredName || MAIL_ME.fullName || MAIL_ME.name || ""))) return; e.preventDefault(); const d = t.ownerDocument; const old = d.getElementById("dfp-sigmenu"); if (old) old.remove(); const box = d.createElement("div"); box.id = "dfp-sigmenu"; box.style.cssText = `position:fixed;left:${Math.min(e.clientX, d.defaultView.innerWidth - 150)}px;top:${e.clientY}px;z-index:99999;min-width:130px;padding:4px;border-radius:8px;background:#fff;box-shadow:0 8px 24px rgba(0,0,0,0.25);font:14px Calibri,Carlito,sans-serif`; const close = () => { box.remove(); d.removeEventListener("mousedown", away, true); }; const away = (ev) => { if (!box.contains(ev.target)) close(); }; [["Mitch", null], ["Andrew", { first: "Andrew", last: "WOWK", title: "Director" }]].forEach(([nm, ov]) => { const b = d.createElement("div"); b.textContent = nm; b.style.cssText = "padding:8px 14px;border-radius:6px;cursor:pointer;color:#000"; b.onmouseenter = () => { b.style.background = "#F6F3F1"; }; b.onmouseleave = () => { b.style.background = "transparent"; }; b.onmousedown = (ev) => { ev.preventDefault(); ev.stopPropagation(); const sig = ed.current && ed.current.querySelector("#dfp-sig"); if (sig) { const tmp = d.createElement("div"); tmp.innerHTML = mailSignatureHtml(ov); sig.replaceWith(tmp.firstChild); } close(); }; box.appendChild(b); }); d.body.appendChild(box); d.addEventListener("mousedown", away, true); }, style: { display: "block", width: "100%", boxSizing: "border-box", marginTop: 6, minHeight: 280, outline: "none", borderRadius: 10, padding: 18, backgroundColor: "#fff", color: "#000", fontFamily: "Calibri, Carlito, sans-serif", fontSize: "11pt", lineHeight: "normal", overflowWrap: "anywhere" } }, "editor"),
  ];
  const dropZone = jsx("div", { onDragOver: (ev) => { if (ev.dataTransfer && Array.from(ev.dataTransfer.types || []).includes("Files")) { ev.preventDefault(); if (!dropOver) setDropOver(true); } }, onDragLeave: (ev) => { if (!ev.currentTarget.contains(ev.relatedTarget)) setDropOver(false); }, onDrop: (ev) => { if (ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files.length) { ev.preventDefault(); addFiles(ev.dataTransfer.files); } setDropOver(false); }, style: { borderRadius: 12, outline: dropOver ? `2px dashed ${MX.red}` : "2px dashed transparent", outlineOffset: -2, display: "flex", flexDirection: "column", flexGrow: 1, minHeight: 0, height: "100%" }, children: [jsx("div", { key: "fixedtop", style: { flexShrink: 0 }, children: body.filter((b) => b && b.key !== "editor") }), jsx("div", { key: "scrollbody", "data-mxbody": "1", style: { flexGrow: 1, minHeight: 0, overflowY: "auto", overflowX: "hidden", overscrollBehavior: "none", WebkitOverflowScrolling: "touch", paddingBottom: 28 }, children: body.filter((b) => b && b.key === "editor") })] });
  if (popup) return jsx("div", { style: { height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden", boxSizing: "border-box", padding: 16, backgroundColor: C.bg, ...ICON_BG_STYLE, fontFamily: MX_FONT, color: MX.ink }, children: dropZone });
  return jsx(MxShell, { onBack: () => onClose(false), title: kind === "reply" ? "Reply" : kind === "replyall" ? "Reply All" : kind === "forward" ? "Forward" : "New Message", right: [], children: dropZone });
}

// Opens a file that is waiting to be sent: pictures and PDFs in a window of their own, anything else is saved to the computer. It can be opened again as often as needed.
function mxOpenLocalFile(a) {
  const nm = String(a.name || "file");
  const bin = atob(String(a.data || ""));
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  const ext = (nm.toLowerCase().match(/\.([a-z0-9]+)$/) || [])[1] || "";
  const mime = { pdf: "application/pdf", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", bmp: "image/bmp" }[ext];
  const url = URL.createObjectURL(new Blob([arr], { type: mime || a.type || "application/octet-stream" }));
  if (mime && window.innerWidth > 700) { window.open(url, "_blank", `popup=yes,width=1000,height=800,left=${Math.round((window.screenX || 0) + ((window.outerWidth || 1000) - 1000) / 2)},top=${Math.round((window.screenY || 0) + ((window.outerHeight || 800) - 800) / 2)}`); }
  else { const l = document.createElement("a"); l.href = url; l.download = nm; document.body.appendChild(l); l.click(); l.remove(); }
  setTimeout(() => URL.revokeObjectURL(url), 600000);
}

// What's new in Weir Mail: each notice shows once per person on the first Weir Mail sign in on or after its start day (Melbourne time), before the mailboxes open. Add a line to WEIR_NEWS for each new feature.
const WEIR_NEWS = [
];

const weirNewsKey = (n) => `rsvNews_${n.id}_${String((MAIL_ME && (MAIL_ME.email || MAIL_ME.fullName || MAIL_ME.name)) || "").toLowerCase()}`;

function weirNewsPending() {
  if (PREVIEW_BYPASS_AUTH) return null;
  try {
    const today = new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Melbourne" });
    return WEIR_NEWS.find((n) => today >= n.from && !localStorage.getItem(weirNewsKey(n))) || null;
  } catch (e) { return null; }
}

function EmailBox(props) {
  const [news, setNews] = useState(() => weirNewsPending());
  if (!news) return jsx(EmailBoxInner, props);
  const tb = news.mock === "weirfix" ? jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, height: 40, borderRadius: 10, backgroundColor: "#F6F3F1", padding: "0 10px", margin: "10px 0", overflow: "hidden" }, children: [
    jsx("div", { style: { fontSize: 13, fontFamily: "Calibri, Carlito, sans-serif", padding: "4px 10px", backgroundColor: "#fff", borderRadius: 6 }, children: "Calibri" }),
    jsx("div", { style: { fontSize: 13, padding: "4px 8px", backgroundColor: "#fff", borderRadius: 6 }, children: "11" }),
    jsx("b", { style: { width: 22, textAlign: "center" }, children: "B" }), jsx("i", { style: { width: 22, textAlign: "center" }, children: "I" }), jsx("u", { style: { width: 22, textAlign: "center" }, children: "U" }),
    jsx("span", { style: { flexGrow: 1 } }),
    jsx("span", { style: { display: "inline-flex", width: 38, height: 38, borderRadius: 19, border: "2.5px solid #E8703A", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }, children: jsx("img", { src: WEIRFIX_LOGO, alt: "", width: 24, height: 24 }) })
  ] }) : null;
  const done = () => { try { localStorage.setItem(weirNewsKey(news), "1"); } catch (e) {} setNews(weirNewsPending()); };
  return jsx("div", { role: "alertdialog", "aria-modal": "true", style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 90, backgroundColor: C.bg, ...ICON_BG_STYLE }, children: jsx(DialogFrame, { head: news.head, submit: { headline: "Ready to *Acknowledge*", onClick: done, aria: "OK" }, children: jsxs("div", { children: [
    jsx("span", { style: { ...DIALOG.text, display: "block" }, children: news.top }),
    tb,
    jsx("span", { style: { ...DIALOG.text, display: "block" }, children: news.bottom })
  ] }) }) });
}

// How many emails a folder asks for first: every email in an inbox (Microsoft's own page limit is 200), 40 anywhere else.
function mxBaseTop(folder) { return folder === "inbox" ? 200 : 40; }

function EmailBoxInner({ initial, initialFolder, onBack, personalOnly }) {
  useEffect(() => { document.body.classList.add("rsv-weir"); return () => document.body.classList.remove("rsv-weir"); }, []);
  const wide = useDesktop();
  const [pops, setPops] = useState([]);
  const [readers, setReaders] = useState([]);
  const [repsFor, setRepsFor] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [contactsOpen, setContactsOpen] = useState(false);
  const [cTick, setCTick] = useState(0);
  const [pmenu, setPmenu] = useState(false);
  useEffect(() => { mxRegisterPush(false); }, []);
  const sref = useRef(null);
  const [cardC, setCardC] = useState(null);
  const [, setPrefTick] = useState(0);
  const [dropId, setDropId] = useState("");
  useEffect(() => {
    if (!pops.length) return void 0;
    const t = setInterval(() => setPops((c) => c.some((p) => p.pp.win.closed) ? c.filter((p) => !p.pp.win.closed) : c), 500);
    return () => clearInterval(t);
  }, [pops.length]);
  const [id, setId] = useState(initial || "");
  const [catMap, setCatMap] = useState({});
  const [catMgr, setCatMgr] = useState(false);
  const boxFilter = (b) => personalOnly ? b.personal : (rsvStart() === "mail" ? !b.reservoirOnly : true);
  const firstBoxId = (list) => (list.find((b) => b.personal) || list.find((b) => b.unread > 0) || list[0] || {}).id || "";
  const [boxes, setBoxes] = useState(() => mxBoxesLoad().filter(boxFilter));
  const boxesRef = useRef([]);
  boxesRef.current = boxes;
  const [targets, setTargets] = useState([]);
  const [folder, setFolder] = useState(initialFolder || "inbox");
  const [folders, setFolders] = useState([]);
  const [filter, setFilter] = useState("all");
  useEffect(() => { if (id) { try { sessionStorage.setItem("rsvMailPos", JSON.stringify({ id, folder })); } catch (e) { } } }, [id, folder]);
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState("");
  const [asked, setAsked] = useState("");
  const [sortKey, setSortKey] = useState("date");
  const [sortRev, setSortRev] = useState(false);
  const [top, setTop] = useState(mxBaseTop(initialFolder || "inbox"));
  const [tick, setTick] = useState(0);
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(true);
  const [err, setErr] = useState("");
  const [notice, setNotice] = useState("");
  const [noteFor, setNoteFor] = useState(null);
  const [noteText, setNoteText] = useState("");
  const [noteBusy, setNoteBusy] = useState(false);
  const [noteEdit, setNoteEdit] = useState(null);
  const [view, setView] = useState({ kind: "list" });
  useEffect(() => {
    let live = true;
    mailApi.boxes().then((r) => { if (!live) return; const got = ((r && r.boxes) || []).filter(boxFilter); const list = got.length ? mxBoxesMerge(boxesRef.current, got) : boxesRef.current; if (got.length) { setBoxes(list); mxBoxesSave(list); } if (r && r.targets) setTargets(r.targets); if (!id) { if (list.length) setId(firstBoxId(list)); else { setErr("Weir could not load the mailboxes. It will try again."); setBusy(false); } } }).catch((e) => { if (live && !id && !boxesRef.current.length) { setErr(String(e && e.message || e).slice(0, 200)); setBusy(false); } else if (live && !id) setId(firstBoxId(boxesRef.current)); });
    return () => { live = false; };
  }, []);
  useEffect(() => {
    if (!id) return;
    let live = true;
    mailApi.folders(id).then((r) => { if (live && r && r.ok) setFolders(r.folders || []); }).catch(() => {});
    return () => { live = false; };
  }, [id]);
  const quiet = useRef(false);
  const [searchMore, setSearchMore] = useState(false);
  const [scope, setScope] = useState("quick");
  const [qSort, setQSort] = useState("folder");
  const sortedFor = useRef("");
  const [searchWhere, setSearchWhere] = useState("");
  useEffect(() => { if (!asked) { sortedFor.current = ""; return; } if (busy || searchMore || scope !== "quick") return; const key = asked + "|" + scope; if (sortedFor.current === key) return; sortedFor.current = key; setQSort("date"); }, [asked, busy, searchMore, scope]);
  useEffect(() => {
    if (!id) return;
    let live = true;
    const silent = quiet.current;
    setSearchMore(!!asked);
    if (!silent) { setBusy(true); setErr(""); }
    quiet.current = false;
    if (asked && scope === "quick") {
      // Search Archive first, then Sent Items, then the Inbox and every folder under it. Each folder is searched on its own, so every result already knows its folder. A copy that sits in more than one is shown once, from the first folder searched.
      const inboxF = folders.find((x) => /^inbox$/i.test(String(x.id)) || /^inbox$/i.test(String(x.name)));
      const under = (pid, depth) => depth > 12 ? [] : folders.filter((x) => x.parent === pid).flatMap((x) => [x, ...under(x.id, depth + 1)]);
      const parts = [["archive", "Archive"], ["sentitems", "Sent Items"], [inboxF ? inboxF.id : "inbox", "Inbox"], ...(inboxF ? under(inboxF.id, 0).map((x) => [x.id, x.name]) : [])];
      (async () => {
        let first = true;
        try {
          for (const [fid, nm] of parts) {
            if (!live) return;
            setSearchWhere(nm);
            let nx = "", n = 0;
            do {
              let r = null;
              try { r = await mailApi.box(id, { folder: fid, top, q: asked, scope: "folder", ...(nx ? { cursor: nx } : null) }); } catch (e) { if (first && live && !silent) { setErr(String(e && e.message || e).slice(0, 200)); setBusy(false); } break; }
              if (!live) return;
              if (!r || !r.ok) { if (first && !silent) { setErr(String((r && r.error) || "The search did not work.").slice(0, 200)); setBusy(false); } break; }
              const add = mxHeld({ messages: (r.messages || []).map((m) => ({ ...m, folder: nm })) }).messages;
              const reset = first;
              first = false;
              setRes((prev) => {
                const base = reset || !prev || !prev.ok ? { ok: true, label: r.label, messages: [] } : prev;
                const seen = new Set(base.messages.map((m) => m.imid || m.id));
                const fresh = add.filter((m) => { const k = m.imid || m.id; if (seen.has(k)) return false; seen.add(k); return true; });
                return { ...base, ok: true, messages: base.messages.concat(fresh).sort((a, b) => String(b.at || "").localeCompare(String(a.at || ""))) };
              });
              if (reset) { setBusy(false); if (switching.current) { switching.current = false; idxRef.current = 0; if (wide) setView({ kind: "list" }); } }
              nx = r.next || "";
              n++;
            } while (live && nx && n < 40);
          }
        } finally { if (live) { setSearchMore(false); setSearchWhere(""); } }
      })();
      return () => { live = false; };
    }
    mailApi.box(id, { folder, top, filter: filter === "all" ? "" : filter, q: asked }).then((r) => { if (live && asked && r && r.ok && r.next) (async () => { let nx = r.next, n = 0; try { while (live && nx && n < 40) { n++; let more = null; try { more = await mailApi.box(id, { folder, top, q: asked, cursor: nx }); } catch (e) { break; } if (!live || !more || !more.ok) break; setRes((prev) => { if (!prev || !prev.ok) return prev; const have = new Set((prev.messages || []).map((m) => m.id)); const add = (more.messages || []).filter((m) => !have.has(m.id)); return { ...prev, messages: (prev.messages || []).concat(mxHeld({ messages: add }).messages).sort((a, b) => String(b.at || "").localeCompare(String(a.at || ""))) }; }); nx = more.next || ""; } } finally { if (live) setSearchMore(false); } })(); else if (live) setSearchMore(false); if (live) { setRes(mxHeld(r)); setBusy(false); if (switching.current) { switching.current = false; idxRef.current = 0; if (wide) setView({ kind: "list" }); } } }).catch((e) => { if (live) setSearchMore(false); if (live && !silent) { setErr(String(e && e.message || e).slice(0, 200)); setBusy(false); } });
    return () => { live = false; };
  }, [id, folder, top, filter, asked, scope, tick]);
  const countsAsked = useRef(false);
  // The unread counts on the tiles refresh by themselves on every device: every 30 seconds, and shortly after the list or an email changes.
  useEffect(() => {
    const load = () => { if (rsvFront()) mailApi.boxes().then((r) => { if (r && r.boxes) { const got = r.boxes.filter(boxFilter); if (!got.length) return; const list = mxBoxesMerge(boxesRef.current, got); setBoxes(list); mxBoxesSave(list); if (!id) setId(firstBoxId(list)); } }).catch(() => {}); };
    const t = setInterval(load, 30000);
    // The counts are already fresh when the screen opens. A change to the list or an email asks again a moment later.
    const once = countsAsked.current ? setTimeout(load, 1500) : 0;
    countsAsked.current = true;
    window.addEventListener("focus", load);
    return () => { clearInterval(t); clearTimeout(once); window.removeEventListener("focus", load); };
  }, [view.kind, view.id, folder, id, tick]);
  // On desktop the list brings in new mail by itself, so there is no refresh button.
  useEffect(() => {
    const run = () => {
      if (!rsvFront() || !id || searching || asked) return;
      quiet.current = true; setTick((n) => n + 1);
      mailApi.folders(id).then((r) => { if (r && r.ok) setFolders(r.folders || []); }).catch(() => {});
    };
    const t = setInterval(run, 30000);
    window.addEventListener("focus", run);
    return () => { clearInterval(t); window.removeEventListener("focus", run); };
  }, [wide, id, searching, asked]);
  const msgsRaw = (res && res.messages) || [];
  const eKey = asked ? qSort : sortKey;
  const msgsSorted = (() => {
    if (eKey === "date") return msgsRaw;
    if (eKey === "mine") { const me = String((MAIL_ME.ent && MAIL_ME.ent.first) || String(MAIL_ME.fullName || MAIL_ME.name || "").split(/\s+/)[0] || "").toLowerCase(); return me ? msgsRaw.filter((m) => (m.categories || []).some((c) => String(c).toLowerCase() === me)) : msgsRaw; }
    if (eKey === "folder") { const rk = (m) => m.folder === "Archive" ? 0 : m.folder === "Sent Items" ? 1 : 2; return [...msgsRaw].sort((x, y) => rk(x) - rk(y)); }
    const key = { date: (m) => String(m.at || ""), from: (m) => String(m.from || "").toLowerCase(), to: (m) => String(m.to || "").toLowerCase(), subject: (m) => String(m.subject || "").replace(/^\s*((re|fw|fwd)\s*:\s*)+/i, "").trim().toLowerCase() }[eKey];
    const dir = 1;
    return [...msgsRaw].sort((x, y) => { const a = key(x), b = key(y); return a < b ? dir : a > b ? -dir : 0; });
  })();
  // A search puts the emails holding the exact words first. The rest sit underneath their own heading, so the person can see at once that they do not hold the words.
  const exactTest = (() => { const w = String(asked || "").toLowerCase().replace(/\s+/g, " ").trim(); return w ? (m) => [m.subject, m.preview, m.from, m.fromAddr, m.to].some((t) => String(t || "").toLowerCase().replace(/\s+/g, " ").includes(w)) : null; })();
  const msgsExact = exactTest ? msgsSorted.filter(exactTest) : msgsSorted;
  const msgsLoose = exactTest ? msgsSorted.filter((m) => !exactTest(m)) : [];
  const msgs = exactTest ? msgsExact.concat(msgsLoose) : msgsSorted;
  const here = folders.find((f) => f.id === folder);
  const out = /^(sentitems|drafts|outbox)$/.test(folder);
  const changed = (msg, patch) => { mxHold(msg, patch); if (patch.gone) mxGoneAdd(msg); setRes((r) => r && r.messages ? { ...r, messages: patch.gone ? r.messages.filter((m) => m.id !== msg) : r.messages.map((m) => m.id === msg ? { ...m, ...patch } : m) } : r); };
  // Opening an unread email marks it read on the list and takes one off the tile count straight away.
  useEffect(() => {
    if (view.kind !== "msg") return;
    const m = msgs.find((x) => x.id === view.id);
    if (!m || m.read || MX_KEEP[view.id] || !mxPref("markRead")) return;
    changed(view.id, { read: true });
    if (folder === "inbox") setBoxes((bs) => bs.map((b) => b.id === id ? { ...b, unread: Math.max(0, (b.unread || 0) - 1) } : b));
  }, [view.kind, view.id, res]);
  const back = () => {
    // On desktop the open email is only the pane beside the list, so back leaves the mailbox.
    if (view.kind !== "list" && !(wide && view.kind === "msg")) return setView({ kind: "list" });
    onBack();
  };
  back.root = view.kind === "list" || (wide && view.kind === "msg");
  const pickBox = (v) => { idxRef.current = 0; setId(v); setFolder("inbox"); setFolders([]); setFilter("all"); setTop(mxBaseTop("inbox")); setQ(""); setAsked(""); setSearching(false); setNotice(""); setRes(null); setView({ kind: "list" }); };
  // Changing folder keeps the list and the open email on screen until the new folder arrives, then opens its newest email.
  const switching = useRef(false);
  const pickFolder = (v) => { if (v === folder) return; switching.current = true; setFolder(v); setTop(mxBaseTop(v)); setQ(""); setAsked(""); setSearching(false); setNotice(""); };
  // On desktop the newest email is open in the pane by default.
  const idxRef = useRef(0);
  const [sel, setSel] = useState([]);
  const anchor = useRef(null);
  useEffect(() => { setSel([]); anchor.current = null; }, [id, folder, asked]);
  useEffect(() => { setSel((c) => c.filter((x) => msgs.some((m) => m.id === x))); }, [res]);
  // Select all takes the email being read when it was the last thing clicked, and every email in the list otherwise.
  useEffect(() => { if (!wide) return; let down = null; const md = (e) => { down = e.target && e.target.closest ? e.target.closest("[data-rx-read]") : null; }; const h = (e) => { if ((e.metaKey || e.ctrlKey) && !e.altKey && String(e.key).toLowerCase() === "a") { const t = e.target; if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return; e.preventDefault(); if (down && down.isConnected) { const sl = document.getSelection(); if (sl) sl.selectAllChildren(down); return; } setSel(msgs.map((m) => m.id)); } }; document.addEventListener("mousedown", md, true); document.addEventListener("keydown", h); return () => { document.removeEventListener("mousedown", md, true); document.removeEventListener("keydown", h); }; }, [wide, msgs]);
  useEffect(() => { if (!sel.length) return; const h = (e) => { if (e.key === "Escape") setSel([]); }; document.addEventListener("keydown", h); return () => document.removeEventListener("keydown", h); }, [sel.length]);
  useEffect(() => { if (view.kind === "msg") { const k = msgs.findIndex((x) => x.id === view.id); if (k >= 0) idxRef.current = k; } }, [view.kind, view.id, msgs]);
  // On desktop, when the open email leaves the list (archived, moved, or filed by a rule), the one below it opens, or the last one if it was at the bottom.
  useEffect(() => { if (!wide || busy || searching || view.kind !== "msg" || !res || !res.messages) return; if (msgs.some((x) => x.id === view.id)) return; if (msgs.length) { const n = msgs[Math.min(idxRef.current, msgs.length - 1)]; if (n.read === false) MX_KEEP[n.id] = true; setView({ kind: "msg", id: n.id }); } else setView({ kind: "list" }); }, [wide, view.kind, view.id, busy, searching, res]);
  useEffect(() => { if (wide && view.kind === "list" && !busy && !searching && msgs.length) { const n = msgs[Math.min(idxRef.current, msgs.length - 1)]; if (n.read === false) MX_KEEP[n.id] = true; setView({ kind: "msg", id: n.id }); } }, [wide, view.kind, busy, searching, msgs]);
  useEffect(() => { let live = true; const go = () => { if (id) mailApi.categories(id).then((r) => { if (live && r && r.ok) setCatMap(mxCatMap(r.categories)); }).catch(() => {}); }; go(); const open = () => setCatMgr(true); window.addEventListener("mx-catsrefresh", go); window.addEventListener("mx-catmgr", open); return () => { live = false; window.removeEventListener("mx-catsrefresh", go); window.removeEventListener("mx-catmgr", open); }; }, [id]);
  const [swiped, setSwiped] = useState(null);
  const reloadFolders = () => mailApi.folders(id).then((r) => { if (r && r.ok) setFolders(r.folders || []); }).catch(() => {});
  // Undo last action: every archive and every move is remembered with the folder the email came from, newest last. Ctrl Z, the Undo button on desktop and the Undo bar on a phone put the newest one back where it was.
  const [undo, setUndo] = useState(null);
  // The Check for updates button drops a small status card below the menu: Checking for updates, then Current version, Update complete or Update failed.
  const [upd, setUpd] = useState("");
  const updT = useRef(0);
  const updRail = useMxW().rail;
  const showUpd = (v, ms) => { setUpd(v); clearTimeout(updT.current); if (ms) updT.current = setTimeout(() => setUpd(""), ms); };
  const runUpdate = async () => {
    showUpd("Checking for updates", 0);
    const t0 = Date.now();
    const r = await weirUpdateNow();
    const wait = Math.max(0, 900 - (Date.now() - t0));
    await new Promise((ok) => setTimeout(ok, wait));
    if (r === "updating") { try { sessionStorage.setItem("weirUpdated", "1"); } catch (e) {} showUpd("Updating", 0); }
    else showUpd(r === "current" ? "Current version" : "Update check failed", 2600);
  };
  useEffect(() => {
    try { if (sessionStorage.getItem("weirUpdated") === "1") { sessionStorage.removeItem("weirUpdated"); showUpd("Update complete", 2600); } } catch (e) {}
  }, []);
  const [undoN, setUndoN] = useState(0);
  const stack = useRef([]);
  const pushUndo = (u) => { stack.current = [...stack.current, u].slice(-20); setUndo(u); setUndoN(stack.current.length); };
  useEffect(() => { if (!undo) return; const t = setTimeout(() => setUndo(null), 6000); return () => clearTimeout(t); }, [undo]);
  const doUndo = () => {
    const last = stack.current[stack.current.length - 1];
    if (!last) return;
    // Emails archived together from a selection come back together.
    const group = last.batch ? stack.current.filter((x) => x.batch === last.batch) : [last];
    stack.current = stack.current.filter((x) => !group.includes(x));
    setUndo(stack.current.length ? stack.current[stack.current.length - 1] : null);
    setUndoN(stack.current.length);
    const bad = (t) => setNotice(String(t || "That email could not be restored.").slice(0, 200));
    // An email moved to another mailbox was copied there and the original archived, so undo puts the original back and then removes the copy.
    const dropCopy = (u) => u.copy && u.target ? mailApi.act("purge", { id: u.target, msg: u.copy }).then((r) => { if (r && r.ok === false) bad("The copy in the other mailbox could not be removed."); }) : null;
    Promise.all(group.map((u) => {
      if (!u.id) { if (u.copy) return dropCopy(u); bad(); return null; }
      return mailApi.act("movefolder", { id: u.box || id, msg: u.id, folder: u.from || "inbox" }).then((r) => { if (r && r.ok === false) { bad(r.error); return null; } return dropCopy(u); });
    }).map((pr) => Promise.resolve(pr).catch((e) => bad(e && e.message)))).then(() => { quiet.current = true; setTick((t) => t + 1); reloadFolders(); });
  };
  useEffect(() => {
    const h = () => { if (stack.current.length) doUndo(); };
    window.addEventListener("mx-undo", h);
    return () => window.removeEventListener("mx-undo", h);
  });
  useEffect(() => {
    const h = (e) => {
      if (!(e.metaKey || e.ctrlKey) || e.shiftKey || String(e.key).toLowerCase() !== "z") return;
      const t = e.target, tag = t && t.tagName ? t.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || (t && t.isContentEditable)) return;
      if (!stack.current.length) return;
      e.preventDefault();
      doUndo();
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  });
  // Several emails to a folder at once: they leave the list straight away and go to Microsoft in groups, not one request each.
  const bulkMove = (rows, dest) => {
    if (!rows.length) return;
    setSwiped(null);
    if (view.kind === "msg" && rows.some((x) => x.id === view.id)) setView({ kind: "list" });
    rows.forEach((x) => changed(x.id, { gone: true }));
    setSel([]);
    mailApi.act("bulkmove", { id, ids: rows.map((x) => x.id), dest }).then((r) => {
      rows.forEach((x) => mxGoneDone(x.id, !(r && r.ok === false)));
      if (r && r.ok === false) { setNotice(r.error || "The emails were not moved."); setTick((t) => t + 1); return; }
      if (r && r.failed) { setNotice(`${r.failed} of ${rows.length} could not be moved. They are back in the list.`); setTick((t) => t + 1); }
      reloadFolders();
    }).catch((e) => { rows.forEach((x) => mxGoneDone(x.id, false)); setNotice(String(e && e.message || e).slice(0, 160)); setTick((t) => t + 1); });
  };
  const rowAct = (kind, m, v, inBulk) => {
    // A row that is part of a multiple selection acts for every selected email, as in Outlook.
    if (!inBulk && wide && sel.length > 1 && sel.includes(m.id) && /^(archive|discard|read|movefolder|moveto|categories|flag)$/.test(kind)) {
      const rows = msgs.filter((x) => sel.includes(x.id));
      if (kind === "archive") return bulkMove(rows, "archive");
      if (kind === "movefolder" && v && v.id) return bulkMove(rows, v.id);
      const batch = Date.now();
      if (/^(archive|discard|movefolder|moveto)$/.test(kind)) setSel([]);
      rows.forEach((x) => rowAct(kind, x, kind === "archive" ? { ...(v || {}), batch } : v, true));
      return;
    }
    const msg = m.id;
    const from = m.pf || folder;
    if (kind === "replies") { setRepsFor((c) => c === m.id ? "" : m.id); return; }
    if (kind === "compose") {
      mailApi.message(id, msg).then((res) => {
        if (!res || res.ok === false) { setNotice(String(res && res.error || "That email could not be opened.").slice(0, 200)); return; }
        const sent = { id: msg, subject: res.subject, from: res.from, attachments: res.attachments || [], body: res.body, html: !!res.html, at: res.at, to: res.to || [], cc: res.cc || [] };
        if (!openCompose(v, sent)) setView({ kind: "compose", mode: v, orig: sent, init: void 0, from: "list", id: msg });
      }).catch((e) => setNotice(String(e && e.message || "That email could not be opened.").slice(0, 200)));
      return;
    }
    if (kind === "newcontact") { startContact(msg, out ? m.toAddr : m.fromAddr, out ? m.to : m.from); return; }
    const fail = (e) => { setNotice(String(e && e.error || e && e.message || "That change did not save.").slice(0, 200)); setTick((t) => t + 1); };
    const run = (name, payload) => mailApi.act(name, { id, msg, ...payload }).then((r) => { if (/^(archive|movefolder|moveto|discarddraft|purge)$/.test(name)) mxGoneDone(msg, !(r && r.ok === false)); if (r && r.ok === false) fail(r); return r; }).catch((e) => { if (/^(archive|movefolder|moveto|discarddraft|purge)$/.test(name)) mxGoneDone(msg, false); fail(e); });
    if ((kind === "archive" || kind === "moveto") && view.kind === "msg" && view.id === msg) setView({ kind: "list" });
    if (kind === "phishing" || kind === "notjunk") {
      if (view.kind === "msg" && view.id === msg) setView({ kind: "list" });
      changed(msg, { gone: true });
      const rep = run("report", { kind }).then((r) => (r && r.ok === false ? r.error || "Not reported to Microsoft" : ""), () => "Not reported to Microsoft");
      if (kind === "phishing") rep.then((why) => run("purge", {}).then((r) => { if (r && r.ok !== false && why) setNotice("Deleted permanently. " + why); }));
      else rep.then((why) => run("read", { read: false }).then(() => run("movefolder", { folder: "inbox" })).then((r) => { if (r && r.ok !== false) { pushUndo({ kind: "move", id: r.newId || "", box: id, from, at: Date.now() }); if (why) setNotice("Moved to the Inbox. " + why); } }));
    }
    else if (kind === "discard") { if (view.kind === "msg" && view.id === msg) setView({ kind: "list" }); changed(msg, { gone: true }); run("discarddraft", {}); }
    else if (kind === "archive") { setSwiped(null); changed(msg, { gone: true }); run("archive", {}).then((r) => { if (r && r.ok !== false) pushUndo({ kind: "archive", id: r.newId || "", box: id, from, batch: v && v.batch, at: Date.now() }); }); }
    else if (kind === "flag") { const auto = !m.flag && mxUrgent(m); changed(msg, { flag: v, ...(auto ? { uoff: true, ub: false } : null) }); if (!(auto && v === "flagged")) run("flag", { status: v }); if (auto && m.imid) run("urgentoff", { imid: m.imid, off: true }); }
    else if (kind === "note") {
      setNoteFor(m); setNoteEdit(v && v.id ? v : null); setNoteText(v && v.id ? v.text || "" : "");
    }
    else if (kind === "pullphotos") { setNotice("Pulling the photos out of the email..."); run("pullphotos", {}).then((r) => { if (r && r.ok !== false) { setNotice(String(r.note || "Done.").slice(0, 200)); setTick((t) => t + 1); } }); }
    else if (kind === "read") { changed(msg, { read: v }); run("read", { read: v }); }
    else if (kind === "categories") { changed(msg, { categories: v }); run("categories", { categories: v }); }
    else if (kind === "movefolder") { setSwiped(null); if (view.kind === "msg" && view.id === msg) setView({ kind: "list" }); changed(msg, { gone: true }); run("movefolder", { folder: v.id }).then((r) => { if (r && r.ok !== false) { pushUndo({ kind: "move", id: r.newId || "", box: id, from, at: Date.now() }); reloadFolders(); } }); }
    else if (kind === "moveto") { setSwiped(null); changed(msg, { gone: true }); run("moveto", { target: v.id, read: /archive/i.test(String(from)) ? false : !!m.read }).then((r) => { if (r && r.ok !== false) pushUndo({ kind: "move", id: r.newId || "", box: id, from, target: v.id, copy: r.copyId || "", at: Date.now() }); }); }
  };
  const saveListNote = (del) => {
    const m = noteFor;
    if (!m || !m.imid || noteBusy) return;
    const text = del ? "" : noteText.trim();
    setNoteBusy(true);
    const send = noteEdit ? { noteId: noteEdit.id } : {};
    mailApi.act(noteEdit ? "editnote" : "addnote", { id, msg: m.id, imid: m.imid, note: text, categories: m.categories || [], ...send }).then((r) => {
      setNoteBusy(false);
      if (r && r.ok !== false) { changed(m.id, { note: (r.notes || []).length, noteFlash: !!r.noteFlash }); window.dispatchEvent(new CustomEvent("mx-notechanged", { detail: m.id })); setNoteFor(null); setNoteEdit(null); }
      else setNotice(String(r && r.error || "The note did not save.").slice(0, 200));
    }).catch((e) => { setNoteBusy(false); setNotice(String(e && e.message || e).slice(0, 200)); });
  };
  useEffect(() => {
    const h = (e) => { const d = e.detail || {}; const m = msgs.find((x) => x.id === d.msgId); if (m && m.imid && (d.note || d.add)) { setNoteFor(m); setNoteEdit(d.note || null); setNoteText(d.note ? d.note.text || "" : ""); } };
    window.addEventListener("mx-noteopen", h);
    return () => window.removeEventListener("mx-noteopen", h);
  }, [msgs]);
  useEffect(() => {
    if (swiped === null || wide) return;
    const h = (e) => { const t = e.target; if (t && t.closest && t.closest('[data-mxkeep], [role="menu"]')) return; e.preventDefault(); e.stopPropagation(); setSwiped(null); };
    document.addEventListener("click", h, true);
    return () => document.removeEventListener("click", h, true);
  }, [swiped, wide]);
  const leftList = (msg, patch) => { const row = msgs.find((x) => x.id === msg); changed(msg, patch); if (patch.gone && (patch.archived || patch.to)) pushUndo({ kind: patch.to ? "move" : "archive", id: patch.newId || "", box: id, from: (row && row.pf) || folder, target: patch.to, copy: patch.copy || "", at: Date.now() }); };
  const gone = (msg, patch) => { leftList(msg, patch); if (patch.gone) { mxGoneDone(msg, true); setView({ kind: "list" }); } };
  // Defined before the open email is drawn: on a phone the open email is returned early, and its Reply all and Forward buttons need this.
  const openDraft = (x, popup) => {
    mailApi.message(id, x.id).then((res) => {
      if (!res || res.ok === false) { setNotice(String(res && res.error || "That draft could not be opened.").slice(0, 200)); return; }
      const addrs = (a) => (a || []).map((y) => y.address).filter(Boolean).join(", ");
      const esc = (t) => String(t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>");
      const init = { to: addrs(res.to), cc: addrs(res.cc), bcc: addrs(res.bcc), importance: res.importance, subject: res.subject && res.subject !== "(no subject)" ? res.subject : "", draftId: x.id, draftHtml: res.html ? String(res.body || "") : "<div>" + esc(res.body) + "</div>" };
      if (popup && openCompose("new", null, init)) return;
      setView({ kind: "compose", mode: "new", orig: void 0, init, from: "list", id: x.id });
    }).catch((e) => setNotice(String(e && e.message || "That draft could not be opened.").slice(0, 200)));
  };
  const openCompose = (mode, orig, init) => { const pp = wide && typeof window.__rxPortal === "function" ? mxOpenPopup(mode === "new" ? "New Message" : mode === "forward" ? "Forward" : "Reply") : null; if (pp) setPops((c) => [...c, { key: Date.now() + Math.random(), box: id, mode, orig, init, pp }]); return !!pp; };
  // The Material Order form hands its PDF over here: a new message opens with the PDF already attached.
  useEffect(() => {
    const h = window.__mxHandoff;
    if (!h || !id) return;
    window.__mxHandoff = null;
    const init = { subject: h.subject, files: h.files };
    if (!openCompose("new", null, init)) setView({ kind: "compose", mode: "new", orig: null, init, from: "list" });
  }, [id]);
  const openOther = (b, mid, subj) => {
    if (typeof window.__rxPortal !== "function") return;
    const pp = mxOpenPopup(subj || "Email");
    if (!pp) { setNotice("Your browser blocked the new window. Allow pop-ups for this site, then try again."); return; }
    setReaders((c) => [...c, { key: Date.now() + Math.random(), pp, msg: mid, box: b }]);
  };
  const openMsg = (pane) => jsx(MailMessage, { onOpenOther: openOther, showReps: repsFor === view.id, pane, listed: pane ? msgs.find((m) => m.id === view.id) : void 0, box: id, msgId: view.id, folder, targets, onBack: back, onChanged: gone, onNewContact: (addr, name) => startContact(view.id, addr, name), onCompose: (kind, orig, init) => openCompose(kind, orig, init) || setView({ kind: "compose", mode: kind, orig, init, from: "msg", id: view.id }) }, view.id);
  if (view.kind === "msg" && !wide) return openMsg(false);
  // Desktop view panel: the open email, or an empty card until one is picked.
  const side = !wide ? void 0 : sel.length > 1 ? jsx(MxColumn, { ...MX_PANE, children: jsx(MxCard, { style: { marginTop: 4, padding: "28px 20px", textAlign: "center", fontSize: 14, color: MX.grey }, children: `${sel.length} emails selected. Use the bar above the list, or right click, to act on all of them.` }) }) : view.kind === "msg" ? openMsg(true) : jsx(MxColumn, { ...MX_PANE, children: jsx(MxCard, { style: { marginTop: 4, padding: "28px 20px", textAlign: "center", fontSize: 14, color: MX.grey }, children: "Pick an email from the list to read it here." }) });
  if (view.kind === "compose") return jsx(MailCompose, { box: id, senders: boxes.map((b) => ({ id: b.id, label: b.label || MAIL_LABELS[b.id] || b.id, address: b.address || MAIL_ADDRESS[b.id] || "" })), kind: view.mode, orig: view.orig, init: view.init, onClose: (sentOk, saved) => { if (sentOk) { setView({ kind: "list" }); if (folder === "sentitems") setTick((t) => t + 1); } else { setView(view.from === "msg" && !saved ? { kind: "msg", id: view.id } : { kind: "list" }); if (saved && folder === "drafts") setTick((t) => t + 1); } } });
  const hour = Number(new Date().toLocaleString("en-AU", { timeZone: "Australia/Melbourne", hour: "numeric", hour12: false })) % 24;
  const greet = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const me = typeof SIGNED_IN_AS === "string" && SIGNED_IN_AS ? SIGNED_IN_AS : "";
  // The phone folder menu follows the desktop rail: Outlook order, no duplicates, each folder's subfolders indented beneath it.
  const list = (() => {
    if (!folders.length) return [{ value: folder, label: "Inbox" }];
    const ord = mxOrderFolders(folders);
    const kid = (f) => !!f.parent || /^Inbox: /.test(f.name);
    const out = [];
    const walk = (f, depth) => {
      out.push({ value: f.id, label: depth ? "\u00A0\u00A0\u00A0\u00A0".repeat(depth) + f.name.replace(/^[^:]*: /, "") : f.name });
      if (depth < 10) ord.filter((k) => kid(k) && (k.parent || "inbox") === f.id).forEach((k) => walk(k, depth + 1));
    };
    ord.filter((f) => !kid(f)).forEach((f) => walk(f, 0));
    return out;
  })();
  const groups = [];
  const buildGroups = (list, out2) => {
    if (eKey === "date") list.forEach((m) => { const l = mxDayLabel(m.at); const g = out2[out2.length - 1]; if (g && g.label === l) g.rows.push(m); else out2.push({ label: l, rows: [m] }); });
    else if (eKey === "folder") list.forEach((m) => { const l = m.folder || "Other"; const g = out2[out2.length - 1]; if (g && g.label === l) g.rows.push(m); else out2.push({ label: l, rows: [m] }); });
    else if (list.length) out2.push({ label: `Sorted by ${{ from: "From", to: "To", subject: "Subject" }[eKey]}`, rows: list });
  };
  buildGroups(msgsExact, groups);
  if (msgsLoose.length) groups.push({ label: "Not exact matches", rows: msgsLoose, loose: true });
  const onRenameFolder = (f, nm) => { setNotice(""); mailApi.act("renamefolder", { id, folder: f.id, name: nm }).then((r) => { if (r && r.ok) reloadFolders(); else setNotice((r && r.error) || "The folder could not be renamed."); }).catch((e) => setNotice(String(e && e.message || e).slice(0, 200))); };
  const onDeleteFolder = (f) => { setNotice(""); mailApi.act("deletefolder", { id, folder: f.id }).then((r) => { if (r && r.ok) { if (folder === f.id) setFolder("inbox"); reloadFolders(); } else setNotice((r && r.error) || "The folder could not be deleted."); }).catch((e) => setNotice(String(e && e.message || e).slice(0, 200))); };
  const onMoveFolder = (f, dest) => { setNotice(""); mailApi.act("foldermove", { id, folder: f.id, dest: dest.id }).then((r) => { if (r && r.ok) { if (folder === f.id) setFolder("inbox"); reloadFolders(); } else setNotice((r && r.error) || "The folder could not be moved."); }).catch((e) => setNotice(String(e && e.message || e).slice(0, 160))); };
  const onNewFolder = (parent, nm) => { setNotice(""); mailApi.act("newfolder", { id, parent, name: nm }).then((r) => { if (r && r.ok) reloadFolders(); else setNotice((r && r.error) || "The folder could not be created."); }).catch((e) => setNotice(String(e && e.message || e).slice(0, 200))); };
  const onMarkAll = (fid, read) => { setNotice(""); mailApi.act("markall", { id, folder: fid, read }).then((r) => { if (!(r && r.ok)) setNotice((r && r.error) || "The emails could not be changed."); reloadFolders(); mailApi.boxes().then((b) => { if (b && b.boxes) { const got = b.boxes.filter(boxFilter); if (got.length) { const l = mxBoxesMerge(boxesRef.current, got); setBoxes(l); mxBoxesSave(l); } } }).catch(() => {}); if (fid === folder) { quiet.current = true; setTick((t) => t + 1); } }).catch((e) => setNotice(String(e && e.message || e).slice(0, 200))); };
  const runSearch = () => { setTop(40); setScope("quick"); setQSort("folder"); setAsked(q.trim()); if (wide) { setRes(null); setView({ kind: "list" }); } };
  const runFull = () => { if (!q.trim()) return; setTop(40); setScope("full"); setQSort("date"); setAsked(q.trim()); if (wide) { setRes(null); setView({ kind: "list" }); } };
  const newMail = () => { if (!openCompose("new", null)) setView({ kind: "compose", mode: "new", orig: null, from: "list" }); };
  const folderList = folders.length ? mxOrderFolders(folders) : [{ id: folder, name: "Inbox", unread: 0 }];
  const dSearch = jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, width: "100%" }, children: [jsx("div", { style: { flex: "1 1 0", minWidth: 0 }, children: jsx(MxSearchTop, { q, onChange: (v) => { setQ(v); if (!v && asked) { setTop(mxBaseTop(folder)); setAsked(""); setScope("quick"); } }, run: runSearch, onFull: runFull, asked: !!asked }) }), jsx(MxSortBtn, { k: sortKey, rev: sortRev, onKey: (v) => { setSortKey(v); setSortRev(false); }, onRev: () => setSortRev((r) => !r), showTo: /^(sentitems|archive|drafts|outbox)$/.test(folder) })] }, "dsearch");
  const railEl = wide ? jsx(MxRail, { menuOn: true, onRenameFolder, onDeleteFolder, onMoveFolder, onLogout: onBack, onUpdate: () => { runUpdate(); }, onContacts: () => setContactsOpen(true), contactsOn: contactsOpen, onContactsClose: () => setContactsOpen(false), list: folderList, folder, onPick: pickFolder, onNewFolder, onMarkAll, onSettings: () => setSettingsOpen(true), onRefresh: () => { setNotice(""); setTick((t) => t + 1); }, onDropMsg: (f, mid) => { const mm = msgs.find((x) => x.id === mid); if (mm) rowAct("movefolder", mm, f); } }) : void 0;
  // Create Contact and Edit Contact: the email is read first so the card opens with what the signature gives. An address that is already a contact opens that contact in edit, filling only the empty fields.
  const startContact = (msg, addr, nameHint) => {
    if (!addr) return;
    const have = (MX_CON.maps[id] || {})[String(addr).trim().toLowerCase()] || null;
    mailApi.message(id, msg).then((res) => {
      const g = mxGuessFromMail(res, addr);
      const blankName = (v) => !v || String(v).toLowerCase() === String(addr).toLowerCase();
      const base = have ? { ...have } : { name: "", company: "", emails: [addr], phone: "" };
      const guess = {};
      if (blankName(base.name) && (g.name || nameHint && nameHint !== addr)) { base.name = g.name || nameHint; guess.name = true; }
      if (!base.company && g.company) { base.company = g.company; guess.company = true; }
      if (!base.phone && g.phone) { base.phone = g.phone; guess.phone = true; }
      openContact({ ...base, startEdit: true, guess });
    }).catch(() => openContact(have ? { ...have, startEdit: true } : { name: nameHint && nameHint !== addr ? nameHint : "", emails: [addr] }));
  };
  const openContact = (c0) => { if (!wide) { setCardC(c0 || {}); return; } const pp = typeof window.__rxPortal === "function" ? mxOpenPopup("Contact", 560, 720) : null; if (pp) setPops((cur) => [...cur, { key: Date.now() + Math.random(), contact: c0 || {}, box: id, pp }]); };
  const composeTo = (to) => { if (!openCompose("new", null, { to })) setView({ kind: "compose", mode: "new", orig: null, init: { to }, from: "list" }); };
  const mxIsTayler = /tayler\s+reid/i.test(`${(MAIL_ME.ent && MAIL_ME.ent.first) || ""} ${(MAIL_ME.ent && MAIL_ME.ent.last) || ""} ${MAIL_ME.fullName || ""} ${MAIL_ME.name || ""}`);
  const tileBoxes = mxIsTayler ? boxes : boxes.filter((b) => b.id !== "maintenance");
  const popOf = (pop) => window.__rxPortal(jsx(MailCompose, { popup: true, box: pop.box || id, senders: boxes.map((b) => ({ id: b.id, label: b.label || MAIL_LABELS[b.id] || b.id, address: b.address || MAIL_ADDRESS[b.id] || "" })), kind: pop.mode, orig: pop.orig, init: pop.init, onClose: (sentOk, saved) => { try { pop.pp.win.close(); } catch (e) {} setPops((c) => c.filter((p) => p !== pop)); if (sentOk) { if (folder === "sentitems") setTick((t) => t + 1); } else if (saved && folder === "drafts") setTick((t) => t + 1); } }), pop.pp.el, String(pop.key));
  const popEls = pops.map((pop) => pop.contact ? window.__rxPortal(jsx(MxContactCard, { box: pop.box || id, contact: pop.contact, onChanged: () => { setCTick((t) => t + 1); mxConReset(); }, onClose: () => { try { pop.pp.win.close(); } catch (e) {} setPops((c) => c.filter((p) => p !== pop)); }, onMail: (to) => composeTo(to) }), pop.pp.el, String(pop.key)) : popOf(pop));
  const cardEl = cardC ? jsx("div", { style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 80, overflowY: "auto", backgroundColor: C.bg, ...ICON_BG_STYLE }, children: [jsx("div", { style: { display: "flex", justifyContent: "flex-end", padding: "calc(env(safe-area-inset-top, 0px) + 12px) 16px 0" }, children: jsx(MxCircle, { Icon: L_X, aria: "Close contact", onClick: () => setCardC(null) }) }), jsx(MxContactCard, { key: cardC.id || "new", box: id, contact: cardC, onChanged: () => { setCTick((t) => t + 1); mxConReset(); }, onClose: () => setCardC(null), onMail: (to) => { setCardC(null); setContactsOpen(false); composeTo(to); } })] }) : null;
  if (contactsOpen && !wide) return jsxs(Fragment, { children: [jsx(MxShell, { onBack: () => setContactsOpen(false), title: "Contacts", right: [jsx(MxCircle, { Icon: BsPersonAdd, aria: "New contact", onClick: () => openContact(null) }, "nc")], children: jsx(MxContactsView, { box: id, tick: cTick, onOpen: openContact, onNew: () => openContact(null), compact: true }) }), cardEl] });
  if (contactsOpen && wide) return jsxs("div", { style: { ...SCREEN_COL, position: "relative", overflow: "hidden", backgroundColor: C.bg, ...ICON_BG_STYLE, color: MX.ink, fontFamily: MX_FONT }, children: [
    jsxs("div", { style: { display: "flex", flexGrow: 1, minHeight: 0, width: "100%", boxSizing: "border-box" }, children: [railEl, jsx(MxContactsView, { box: id, tick: cTick, onOpen: openContact, onNew: () => openContact(null) })] }),
    ...popEls
  ] });
  const phoneFolder = jsxs("div", { style: { position: "relative", width: 36, height: 36, flexShrink: 0, borderRadius: 10, backgroundColor: "#434343", display: "flex", alignItems: "center", justifyContent: "center" }, children: [jsx(BsFolderI, { size: 18, color: "#fff" }), jsx("select", { "aria-label": "Folders", value: folder, onChange: (e) => pickFolder(e.target.value), style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, fontSize: 16, cursor: "pointer" }, children: list.map((o) => jsx("option", { value: o.value, children: o.label }, o.value)) })] }, "pf");
  return jsxs(MxShell, { rightGrow: wide, bar: !wide, noBack: !wide, onBack: back, side, rail: railEl, left: wide ? [
    jsx(MxTopBtn, { label: "New Email", Icon: BsPencilSquare, onClick: newMail }, "n")
  ] : [
    jsxs("div", { style: { position: "relative" }, children: [
      jsx("style", { children: ".mx-glass2 > button { width: 36px !important; height: 36px !important; border-radius: 10px !important; border: 1px solid #434343 !important; background: #fff !important; background-color: #fff !important; box-shadow: 0 6px 14px rgba(0,0,0,0.22) !important; }" }),
          jsx("button", { type: "button", "aria-label": "Menu", onClick: () => setPmenu((o) => !o), style: { width: 36, height: 36, padding: 0, margin: 0, border: 0, borderRadius: 10, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }, children: jsx("img", { src: WEIR_LOGO_SRC, alt: "", width: 26, height: 26, draggable: false, style: { display: "block", width: 26, height: 26, objectFit: "contain" } }) }),
      pmenu && jsx("div", { onClick: () => setPmenu(false), style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 44, ...(wide ? null : { backgroundColor: "rgba(255,255,255,0.35)", WebkitBackdropFilter: "blur(6px)", backdropFilter: "blur(6px)" }) } }),
      jsx("div", { className: "mx-glass2", style: { position: "absolute", top: 44, left: 0, zIndex: 45, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10, paddingTop: 6, marginTop: pmenu ? 0 : -30, opacity: pmenu ? 1 : 0, clipPath: pmenu ? "inset(-20px -400px -800px -400px)" : "inset(0 -400px 100% -400px)", visibility: pmenu ? "visible" : "hidden", pointerEvents: pmenu ? "auto" : "none", transition: "margin-top 360ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease, clip-path 360ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear " + (pmenu ? "0s" : "360ms") }, children: [
        jsx(MxCircle, { Icon: L_Cog, aria: "Settings", onClick: () => { setPmenu(false); setSettingsOpen(true); } }, "ps"),
        jsx(MxCircle, { Icon: BsArrowRepeatI, aria: "Check for updates", onClick: () => { setPmenu(false); runUpdate(); } }, "pu"),
        jsx(MxCircle, { Icon: L_Contact, aria: "Contacts", onClick: () => { setPmenu(false); setContactsOpen(true); } }, "pc"),
        rsvStart() === "mail" ? jsx(MxCircle, { Icon: L_LogOut, aria: "Sign out", onClick: () => { setPmenu(false); onBack(); } }, "po") : null
      ] })
    ] }, "wl"),
    jsx("span", { style: { display: "flex", alignItems: "center", height: 36, fontFamily: ALLER_FONT, fontSize: 16, fontWeight: 700, color: MX.ink, whiteSpace: "nowrap" }, children: "Weir" }, "wt")
  ], right: wide ? [dSearch] : [jsx(MxSortBtn, { k: sortKey, rev: sortRev, onKey: (v) => { setSortKey(v); setSortRev(false); }, onRev: () => setSortRev((r) => !r), showTo: /^(sentitems|archive|drafts|outbox)$/.test(folder) }, "sb"), jsx("button", { type: "button", "aria-label": "New email", onClick: newMail, style: { width: 36, height: 36, padding: 0, margin: 0, border: 0, borderRadius: 10, backgroundColor: "#F36C34", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, cursor: "pointer" }, children: jsx(BsPencilSquare, { size: 18, color: "#fff" }) }, "nm")], fab: wide ? null : jsxs(Fragment, { children: [undo && jsxs("div", { role: "status", style: { position: "absolute", left: 20, right: 20, bottom: 20, height: 58, zIndex: 30, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 8px 0 16px", borderRadius: 10, backgroundColor: MX.ink, color: "#fff", fontFamily: MX_FONT, fontSize: 14, fontWeight: 500 }, children: [
      jsx("span", { children: undo.kind === "move" ? "Email moved" : "Email archived" }),
      jsx("button", { type: "button", onClick: doUndo, style: { height: 32, padding: "0 14px", margin: 0, border: 0, borderRadius: 10, backgroundColor: "transparent", color: MX.red2, fontFamily: MX_FONT, fontSize: 14, fontWeight: 700, letterSpacing: "0.06em", cursor: "pointer" }, children: "UNDO" })
    ] }, "undo")] }), bottom: null, head: [
    tileBoxes.length > 1 && jsx("div", { "data-mxtiles": "1", style: { display: "flex", gap: wide ? 8 : CARD_GAP, margin: 0, padding: wide ? "4px 0 4px" : `0 0 ${CARD_GAP}px` }, children: tileBoxes.map((b) => { const on = b.id === id; return jsxs("button", { type: "button", onClick: () => pickBox(b.id), onDragOver: wide && b.id !== id && targets.some((t) => t.id === b.id) ? (e) => { e.preventDefault(); if (dropId !== b.id) setDropId(b.id); } : void 0, onDragLeave: wide ? () => setDropId("") : void 0, onDrop: wide && b.id !== id && targets.some((t) => t.id === b.id) ? (e) => { e.preventDefault(); setDropId(""); const mm = msgs.find((x) => x.id === e.dataTransfer.getData("text/plain")); if (mm) rowAct("moveto", mm, { id: b.id, label: b.label || MAIL_LABELS[b.id] || b.id }); } : void 0, "aria-label": `${b.label || MAIL_LABELS[b.id] || b.id} mailbox, ${b.unread || 0} unread`, style: { flex: "1 1 0", minWidth: 0, textAlign: "center", border: 0, margin: 0, borderRadius: 10, padding: "10px 10px", fontFamily: MX_FONT, cursor: "pointer", color: on ? "#fff" : MX.ink, background: on ? "#F36C34" : "#fff", boxShadow: dropId === b.id ? "0 0 0 3px #F36C34" : on ? "none" : MX.shadow }, children: [
      jsxs("div", { style: { fontSize: 10, opacity: on ? 0.85 : 0.6, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textAlign: "center" }, children: [b.label || MAIL_LABELS[b.id] || b.id] }),
      jsx("div", { style: { fontSize: 20, fontWeight: 700, marginTop: 4, letterSpacing: "-0.02em", textAlign: "center" }, children: b.error && !b.total ? "\u2026" : (b.total || 0) }),
      jsx("div", { style: { fontSize: 10, opacity: on ? 0.85 : 0.6, textAlign: "center", visibility: b.unread ? "visible" : "hidden" }, children: `${b.unread || 0} unread` })
    ] }, b.id); }) }, "boxes"),
    jsx("div", { "aria-live": "polite", style: { position: "fixed", zIndex: 70, ...(wide ? { left: 20, top: MX_HEAD_TOP_WIDE + 52, width: updRail - 20 } : { left: 16, right: 16, top: "calc(env(safe-area-inset-top, 0px) + 64px)" }), height: 40, boxSizing: "border-box", borderRadius: 10, backgroundColor: "rgba(255,255,255,0.45)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MX_FONT, fontSize: 13, fontWeight: 600, color: MX.ink, opacity: upd ? 1 : 0, transform: upd ? "translateY(0)" : "translateY(-12px)", pointerEvents: "none", transition: "opacity 220ms ease, transform 260ms cubic-bezier(.2,.8,.2,1)" }, children: upd || " " }, "updcard"),
    notice && jsx(MxAlert, { text: notice, onOk: () => setNotice("") }, "notice"),
    noteFor && jsx("div", { style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 60 }, children: jsxs(DialogFrame, { onDismiss: () => { setNoteFor(null); setNoteEdit(null); }, head: noteEdit ? "Edit Note" : "Add Note to Email", headRight: jsx("button", { type: "button", "aria-label": "Close note", title: "Close", onClick: () => { setNoteFor(null); setNoteEdit(null); }, style: { border: 0, background: "none", padding: 0, margin: 0, display: "flex", cursor: "pointer" }, children: jsx(L_X, { size: 20, strokeWidth: ICON.stroke, color: "#ffffff" }) }),  submit: { headline: "Ready to *Save*", aria: "Save note", disabled: noteBusy || !noteText.trim(), onClick: () => saveListNote(false) }, children: [
      jsx("textarea", { "aria-label": "Note", autoFocus: true, value: noteText, maxLength: 1000, rows: 3, onChange: (e) => setNoteText(e.target.value), style: { display: "block", width: "100%", boxSizing: "border-box", border: 0, outline: "none", resize: "none", borderRadius: 7, padding: 14, backgroundColor: "#ececea", color: RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 16, lineHeight: 1.35 } }),
    ] }) }, "notedlg"),
    wide && sel.length > 1 && jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, margin: "0 0 8px", padding: "8px 8px 8px 16px", borderRadius: 10, backgroundColor: MX.ink, color: "#fff", fontFamily: MX_FONT }, children: [
      jsx("div", { style: { flexGrow: 1, fontSize: 14, fontWeight: 600 }, children: `${sel.length} selected` }),
      !/^(archive|deleteditems|drafts)$/.test(folder) && jsx(MxCircle, { Icon: L_Archive, dark: true, aria: "Archive selected", onClick: () => bulkMove(msgs.filter((m) => sel.includes(m.id)), "archive") }, "ba"),
      folder !== "deleteditems" && jsx(MxCircle, { Icon: BsTrashI, dark: true, aria: "Delete selected", onClick: () => bulkMove(msgs.filter((m) => sel.includes(m.id)), "deleteditems") }, "bd"),
      jsx(MxCircle, { Icon: BsEnvelopeOpen, dark: true, aria: "Mark selected as read", onClick: () => { msgs.filter((m) => sel.includes(m.id)).forEach((m) => rowAct("read", m, true, true)); } }, "br"),
      jsx(MxCircle, { Icon: BsEnvelope, dark: true, aria: "Mark selected as unread", onClick: () => { msgs.filter((m) => sel.includes(m.id)).forEach((m) => rowAct("read", m, false, true)); } }, "bu"),
      jsx(MxCircle, { Icon: L_X, dark: true, aria: "Clear selection", onClick: () => setSel([]) }, "bc")
    ] }, "bulk"),
    err && jsx(MxAlert, { text: err, onOk: () => setErr("") }, "err"),
    catMgr && jsx(MxCatManager, { box: id, onClose: () => setCatMgr(false) }, "catmgr"),

    !wide && jsx("div", { style: { boxSizing: "border-box", padding: 8, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.45)" }, children: jsxs("div", { style: { position: "relative", height: 36 }, children: [
      jsxs("div", { style: { position: "absolute", left: 0, top: 0, bottom: 0, right: 46, display: "flex", alignItems: "center", gap: 10, opacity: searching ? 0 : 1, transform: searching ? "translateX(-24px)" : "translateX(0)", pointerEvents: searching ? "none" : "auto", transition: "opacity 240ms ease, transform 340ms cubic-bezier(0.22, 1, 0.36, 1)" }, children: [phoneFolder, jsx("div", { style: { flexGrow: 1, minWidth: 0, fontSize: 15, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: MX.ink }, children: here ? here.name : folder === "inbox" ? "Inbox" : "Folder" })] }),
      jsxs("div", { style: { position: "absolute", right: 0, top: 0, height: 36, width: searching ? "100%" : 36, boxSizing: "border-box", borderRadius: 10, backgroundColor: "#fff", border: "1px solid #434343", overflow: "hidden", transition: "width 340ms cubic-bezier(0.22, 1, 0.36, 1)" }, children: [
        jsx("input", { ref: sref, "aria-label": "Search email", enterKeyHint: "search", tabIndex: searching ? 0 : -1, value: q, onChange: (e) => setQ(e.target.value), onKeyDown: (e) => { if (e.key === "Enter") runSearch(); }, placeholder: "Search mail", style: { position: "absolute", left: 0, top: 0, bottom: 0, right: 36, width: "calc(100% - 36px)", boxSizing: "border-box", height: "100%", margin: 0, border: 0, outline: "none", borderRadius: 10, padding: "0 4px 0 12px", backgroundColor: "transparent", fontFamily: MX_FONT, fontSize: 16, color: MX.ink, opacity: searching ? 1 : 0, pointerEvents: searching ? "auto" : "none", transition: "opacity 240ms ease" } }),
        jsx("button", { type: "button", "data-nohover": "1", "aria-label": searching ? (asked ? "Stop search" : q.trim() ? "Search" : "Close search") : "Search", onClick: () => { if (!searching) { setSearching(true); if (sref.current) sref.current.focus(); } else if (!asked && q.trim()) { runSearch(); } else { setQ(""); setAsked(""); setScope("quick"); setSearching(false); if (sref.current) sref.current.blur(); } }, style: { position: "absolute", right: 0, top: 0, width: 36, height: 36, margin: 0, padding: 0, border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }, children: searching && asked ? jsx(L_X, { size: 18, strokeWidth: ICON.stroke, color: DANGER_RED }) : jsx(BsSearch, { size: 18, strokeWidth: ICON.stroke, color: "#434343" }) })
      ] })
    ] }) }, "filter"),
  ], children: [

    busy && !wide && !asked && jsx("div", { style: { fontSize: 13, color: MX.grey, margin: "20px 0" }, children: "Reading the folder" }, "busy"),
    asked && (busy || searchMore || msgs.length > 0) && jsx(MxCard, { "data-search-status": "1", role: "status", "aria-live": "polite", style: { marginTop: 0, marginBottom: 12, padding: "10px 14px", backgroundColor: MX_URGENT_BG, border: `2px solid ${MX.red}` }, children: jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }, children: [
      jsx("style", { children: "@keyframes mxspin { to { transform: rotate(360deg); } }" }),
      jsxs("div", { style: { minWidth: 0, fontSize: 11, display: "flex", alignItems: "center", gap: 8 }, children: [
        busy || searchMore ? jsx("span", { style: { width: 11, height: 11, flexShrink: 0, boxSizing: "border-box", borderRadius: "50%", border: "2px solid rgba(0,0,0,0.12)", borderTopColor: MX.red, display: "inline-block", animation: "mxspin 0.8s linear infinite" } }) : null,
        jsxs("div", { style: { minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }, children: [
          jsx("span", { style: { fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: MX.red }, children: busy || searchMore ? `Searching${scope === "quick" && searchWhere ? " " + searchWhere : scope === "full" ? " Every Folder" : ""}:` : "Search Complete:" }),
          jsx("span", { style: { color: MX.ink }, children: `${msgsExact.length} Found${msgsLoose.length ? `, ${msgsLoose.length} Not Exact` : ""}` })
        ] })
      ] }),
      jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }, children: [
        scope === "quick" && !busy && !searchMore ? jsx(MxCircle, { Icon: L_Folder, aria: "Full Search, every folder", onClick: runFull }) : null,
        jsx(MxSortBtn, { k: qSort, rev: false, onKey: (v) => setQSort(v), onRev: () => {}, showTo: false, byFolder: scope === "quick" })
      ] })
    ] }) }, "sstatus"),
    res && !busy && res.ok === false && !res.ack && jsx(MxAlert, { text: res.error || "The folder could not be read.", onOk: () => setRes({ ...res, ack: true }) }, "bad"),
    res && !busy && res.ok && msgs.length === 0 && jsx("div", { style: { fontSize: 14, color: MX.grey, margin: "24px 0", textAlign: "center" }, children: asked ? "Nothing matched that search." : "This folder is empty." }, "empty"),
    ...(() => { let n = 0; return groups.map((g) => jsxs("div", { children: [
      jsx("div", { style: { fontSize: 12, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: "#434343", lineHeight: 1, margin: `${g === groups[0] ? 0 : CARD_GAP}px 0 ${CARD_GAP}px` }, children: g.label }),
      jsx(MxCard, { ...(g === groups[0] ? { "data-mxfirst": "1" } : null), children: g.rows.map((m, i) => jsx(MxRow, { m, selected: wide && (sel.length ? sel.includes(m.id) : view.kind === "msg" && view.id === m.id), first: i === 0, out, draft: folder === "drafts", junk: /junk/i.test(here ? here.name : "") || folder === "junkemail", alt: (n++) % 2 === 1, cats: catMap, boxId: id, targets, swipeOpen: swiped === m.id, setSwipe: setSwiped, onAct: rowAct, canArchive: !/^(archive|deleteditems|drafts)$/.test(folder), canRestore: folder === "archive", onOpen: (x, ev) => {
        if (wide && ev && (ev.shiftKey || ev.metaKey || ev.ctrlKey)) {
          const from = anchor.current || (view.kind === "msg" ? view.id : x.id);
          if (ev.shiftKey) { const a1 = msgs.findIndex((r) => r.id === from), b1 = msgs.findIndex((r) => r.id === x.id); if (a1 >= 0 && b1 >= 0) { const lo = Math.min(a1, b1), hi = Math.max(a1, b1); setSel(msgs.slice(lo, hi + 1).map((r) => r.id)); } else setSel([x.id]); }
          else { anchor.current = x.id; setSel((c) => { const base = c.length ? c : (view.kind === "msg" ? [view.id] : []); return base.includes(x.id) ? base.filter((i) => i !== x.id) : [...base, x.id]; }); }
          return;
        }
        anchor.current = x.id; setSel([]);
        if ((folder === "drafts" || folder === "outbox") && !wide) { openDraft(x, false); return; }
        delete MX_KEEP[x.id]; setView({ kind: "msg", id: x.id }); if (x.read === false && mxPref("markRead") && folder !== "drafts") { changed(x.id, { read: true }); mailApi.act("read", { id, msg: x.id, read: true }).catch(() => {}); if (folder === "inbox") setBoxes((bs) => bs.map((b) => b.id === id ? { ...b, unread: Math.max(0, (b.unread || 0) - 1) } : b)); } }, onDouble: (x) => { if (folder === "drafts" || folder === "outbox") { openDraft(x, true); return; } if (!mxPref("dblOpen") || !wide || typeof window.__rxPortal !== "function") return; const pp = mxOpenPopup(x.subject || "Email"); if (!pp) { setNotice("Your browser blocked the new window. Allow pop-ups for this site, then try again."); return; } delete MX_KEEP[x.id]; if (x.read === false) { changed(x.id, { read: true }); mailApi.act("read", { id, msg: x.id, read: true }).catch(() => {}); } setReaders((c) => [...c, { key: Date.now() + Math.random(), pp, msg: x.id, box: id }]); } }, m.id || i)) })
    ] }, g.label)); })(),
    res && res.ok && res.more && !busy && jsx("div", { style: { display: "flex", marginTop: 18 }, children: jsx(MxPill, { label: "Show more", onClick: () => setTop((t) => Math.min(200, t + 40)) }) }, "more"),

    // The settings popup is drawn on the page itself so no header or mailbox tile can sit over it.
    settingsOpen && rxCreatePortal(jsx(MxSettingsPanel, { onClose: () => setSettingsOpen(false), onChange: () => setPrefTick((t) => t + 1) }, "cfgpanel"), document.body),
    ...readers.map((rd) => window.__rxPortal(jsx("div", { style: { minHeight: "100vh", boxSizing: "border-box", padding: "4px 16px 16px", backgroundColor: C.bg, ...ICON_BG_STYLE, fontFamily: MX_FONT, color: MX.ink }, children: jsx("div", { style: { width: "100%", display: "flex", flexDirection: "column", minHeight: "calc(100vh - 22px)" }, children: jsx(MailMessage, { onOpenOther: openOther, box: rd.box, msgId: rd.msg, folder, targets, pane: true, popup: true, onBack: () => { try { rd.pp.win.close(); } catch (e) {} setReaders((c) => c.filter((p) => p !== rd)); }, onChanged: (mid, patch) => { leftList(mid, patch); if (patch && patch.gone) { try { rd.pp.win.close(); } catch (e) {} setReaders((c) => c.filter((p) => p !== rd)); } }, onCompose: (mode, orig) => openCompose(mode, orig) }) }) }), rd.pp.el, String(rd.key))),
    ...popEls,
  ] });
}

Object.assign(RSV, { EmailBox });
