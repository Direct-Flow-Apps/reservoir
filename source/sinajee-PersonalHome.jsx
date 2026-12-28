// sinajee-PersonalHome-2026.12.28-v3
// log sinajee-PersonalHome-2026.12.28-v3: Profile and Contract moved into the phone: the Profile and Employment Contract screens now live in the Profile tab with the same rows, name and date of birth on shared lines; Payslips moved into the phone: payslips open inside the tile with a Back button; Licences, Compliance and Training moved into the phone Records tab: same sections, rows, photos and scanning; Old screens removed: the old Profile, Contract, Payslips, Licences, Compliance and Training screens and the My Records card are gone from the Personal Home Screen
// log sinajee-PersonalHome-2026.12.28-v2: Phone Profile tile: Now the current Profile screen converted to Little Black Dress, same sections, fields and order as before, including the age tiles that count to the second and tap round to days, hours and minutes alive; Phone Contract tile: Now the current Employment Contract screen converted to Little Black Dress, same sections and order, with the time with DFP tiles; Phone profile details: The staff record, bank, super and pay rates now load when the phone Profile opens, so nothing shows Not Recorded that is on file; Time of birth and home address: Edited on the phone with the same wheel and address check as the current Profile
// log sinajee-PersonalHome-2026.12.28-v1: Phone Profile: a card of four tiles (Profile, Contract, Payslips, Records) with the details behind each tile in the Little Black Dress style, Timesheets and Leave tiles removed from Profile; Card gap: every card with no header or subheader keeps a top and bottom gap from one global rule, the copies on Team Profiles, Operations, Suppliers and Recycled Water removed
// log sinajee-PersonalHome-2026.12.27-v6: Dev List removed: the Dev List menu item and all the code behind it are deleted; Administration removed: the Administration label and icon are deleted from the side menu; Sign out: the sign out button and its code are in Part 1 of the core with a sign out icon next to Updates in the top bar on desktop and phone; Sinajee Wall: Sandbox and Development are tiles on the Sinajee Wall in the Little Black Dress style; Contract screen: rowOf and buttonStyle are imported again so the Contract screen and Choose Photo no longer crash; Payslip landscape: the Back button imports its icon again; Weir reply menu: the removed Send to Xero and Process remittance entries are deleted
// log sinajee-PersonalHome-2026.12.27-v5: Vehicles on the phone: Vehicles, vehicle pages, requests, tools and the new request form redrawn in the Little Black Dress; PPE Bag on the phone: PPE Bag handover, audit, orders and history redrawn in the Little Black Dress; PPE and vehicle data code: moved into the core so the phone screens and the dashboards share it
// log sinajee-PersonalHome-2026.12.27-v4: Requests in the Little Black Dress: My Requests, the new request forms, request details and the reply to the office are redrawn for the phone; Receipts in the Little Black Dress: Add a Receipt, Your Uploads, the confirm popup and the receipt history by month are redrawn for the phone
// log sinajee-PersonalHome-2026.12.27-v3: Phone screen layout: the top bar and footer are locked in place and only the screen body between them scrolls; Leave screens: Leave, Request Leave, Edit Leave and their popups redesigned in the Little Black Dress phone style
// log sinajee-PersonalHome-2026.12.27-v2: Timesheets list: the Timesheets list is redesigned in the Little Black Dress phone style with This Week, Previous Timesheets and XeroMe Timesheets cards; Add Time: the Add Time and Edit Time screen is redesigned with the start, finish and hours wheels in the phone style; Submit: the Submit button sits on its own under the weekly totals and the confirm box is the standard popup; Timesheet code: the timesheet screens moved out of the old Reservoir code into the phone component
// log sinajee-PersonalHome-2026.12.27-v1: Phone Today Card: the Today card sits at the top of the Dashboard right column, above the empty card, filling the gap under the header bar; DFP Tile: a new function tile with the DFP logo sits at the top of the Dashboard shortcuts, above Profile, and opens Company Details; Company Details: the Company Details screen is rebuilt on the Little Black Dress phone style with global headers, rows and icon buttons, and the old version is deleted; Personal Home Screen: the DFP tile, the Policies tile and the Workplace Culture card are removed; Company Emails: the Maintenance email is removed from Company Details; Phone Clean Up: stray desktop class names are removed from the Hub, Company Details and top bar, and the Today card dots have their own style
// log sinajee-PersonalHome-2026.12.26-v2: Access levels: One table of Access0 to Access3 in the core and the Worker, and every screen and server check names only the lowest level it needs, the Entra roles Access0 to Access3 replace T1 to T3 and stored levels are renamed to match; Sub accesses: Every component is gated only at its door, the access checks inside the components are removed; Action buttons: Delete, View, Repeat and Manual are global icon buttons with the line weight from the style sheet, replacing the copies in Finance and Workplace Culture; End of Month planned date: The Choose a planned date and Set planned date on every bill buttons and their functions are removed; Function tiles: The core shows the Dashboard tile and five places, a place with no icon, label or function shows blank, and the placeholder tiles are removed from every component; Dashboard Template: It opens for Access0 only
// log sinajee-PersonalHome-2026.12.26-v1: One hover colour: every hover in the Little Black Dress style sheets uses Hover (Grey D8); Quality accent: Quality is DFP Orange; White values: the seven typed white values in the Little Black Dress style sheet point at Snowball; No fallback colours: the Little Black Dress menu accent has no fallback colour; Menu: the Little Black Dress menu shows Operations, Quality, Support, The Boardroom, Workplace Culture and Finance, with Sinajee and Dashboard Template under More; Staff avatars: the nine staff avatars are SVG files in the icon library with a DFP Dark Gray outline; Sinajee logo: the Sinajee logo is its own SVG file; Core Part 1: Part 1 of the core holds only Little Black Dress code and the old Reservoir items moved to Part 2; The Boardroom: the Business department is now The Boardroom in the Little Black Dress and its task list is stored as The Boardroom; Task List header: the workspace task card header reads Task List; OneDrive screen: the OneDrive screen and its menu item are removed, and Weir still saves attachments to OneDrive
// log sinajee-PersonalHome-2026.12.23-v1: The Hub in the core with Guides and SOPs, Handbook removed, Expectations a policy, edit icons, Add A Property removed, Available status, calendar tile gap
// log sinajee-PersonalHome-2026.12.22-v3: Timesheet: public holidays on Saturday and Sunday are not filled in, holiday days drop No time yet
// log sinajee-PersonalHome-2026.12.22-v2: Team Profiles tiles card with six labelled tiles, Upcoming Leave chartreuse icon and Approved status, My Records headline, Payroll tiles centred, top bar Updates icon coloured with the badge removed
// log sinajee-PersonalHome-2026.12.22-v1: Today's Focus ring counts down what is still due, personal leave asks for a reason, pending leave request rows and detail rows (Workplace Culture)
// log sinajee-PersonalHome-2026.12.21-v2: Central holiday list and Holidays screen
// log sinajee-PersonalHome-2026.12.21-v1: Statuses list and colours in the core, Team Timesheets list
// log sinajee-PersonalHome-2026.12.20-v1: ISO date: one date function in the core, every other copy removed and pointed to it; Expenses: the date, migrate and weekly helpers moved back into the Finance code; Tasks: the Expense Transfer figure is now handed to the core by Finance
// log sinajee-PersonalHome-2026.12.19-v3: Red lines count 24 and 48 hours from the full timestamp
// log sinajee-PersonalHome-2026.12.19-v2: Processing timestamps now full date and time
// log sinajee-PersonalHome-2026.12.19-v1: Overdue red lines under the menu icons at 24 and 48 hours with a launch popup, one global blink, accent alert line colour restored
// log sinajee-PersonalHome-2026.12.17-v7: Hide Show shared in the core: Team Profiles cards and Finance Overview mask sensitive values, cards named label and value, Employment documents on Team Profiles, Team Contracts screen removed, checkbox 16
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
// CURRENT RESERVOIR. Old Reservoir code waiting to move into the Little Black Dress core and then be deleted from here. Nothing new is written in this file.
import { createPortal as rxCreatePortal } from "react-dom";
import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, Fragment } from "react";
import { ArrowUpDown as L_Sort, RefreshCw as L_Refresh, ShieldAlert as L_ShieldAlert, ShieldCheck as L_ShieldCheck, LockOpen as L_LockOpen, FolderPlus as L_FolderPlus, FolderOutput as L_FolderOut, CheckCheck as L_CheckCheck, MailX as L_MailX, Folder as L_Folder, FolderOpen as L_FolderOpen, HardDrive as L_HardDrive, File as L_File, Send as L_SendPlane, Reply as L_Reply, ReplyAll as L_ReplyAll, Forward as L_Forward, FolderInput as L_FolderInput, Archive as L_Archive, ArchiveRestore as L_ArchiveRestore, Settings as L_Cog, Flag as L_Flag, Tag as L_Tag, Contact as L_Contact, Camera as L_Camera, Download as L_Download, ChevronUp as L_ChevronUp, ChevronDown as L_ChevronDown, Check as L_Check, ChevronsUpDown as L_ChevronsUpDown, ChevronsDown as L_ChevronsDown, ChevronsLeft as L_ChevronsLeft, ChevronsRight as L_ChevronsRight, ChevronsUp as L_ChevronsUp, Search as L_Search, CloudUpload as L_CloudUpload, FolderCheck as L_FolderCheck, CalendarDays as L_CalendarDays, Clock as L_Clock, Zap as L_Zap, ExternalLink as L_ExternalLink, ReceiptText as L_ReceiptText, FileText as L_FileText, ListTodo as L_ListTodo, SquarePlus as L_SquarePlus, Share2 as L_Share2, Upload as L_Upload, Volume2 as L_Volume2, Pause as L_Pause, Square as L_Stop, Play as L_Play, ChevronLeft as L_ChevronLeft, BellOff as L_BellOff, StickyNote as L_StickyNote, FlagOff as L_FlagOff, Plus as L_Plus, Paperclip as L_Paperclip, Save as L_Save, Bold as L_Bold, Link2 as L_Link2, Trash2 as L_Trash2, LogOut as L_LogOut, Menu as L_Menu, Minus as L_Minus, X as L_X, Italic as L_Italic, Underline as L_Underline, Strikethrough as L_Strike, List as L_List, ListOrdered as L_ListOrdered, IndentIncrease as L_IndentIn, IndentDecrease as L_IndentOut, Palette as L_Palette, Highlighter as L_Highlighter, AlignLeft as L_AlignL, AlignCenter as L_AlignC, AlignRight as L_AlignR, RemoveFormatting as L_ClearFmt, Sparkles as L_Sparkles, Blocks as L_Blocks, Shovel as L_Shovel, FlaskConical as L_Flask, Box as L_Box } from "lucide-react";
import { awardLinkFor, isoShown, EMPLOYMENT_DOCUMENTS, EMPLOYMENT_DOC_SLOTS, MY_DOCUMENTS, leaveLoadingText, ActionRow, BsArrowCounterclockwise, BsPencilSquare, C, CARD_HEIGHTS, CARD_SPACE, CARD_TEXT, CHROME, COL_12, Clock, Download, EditField, HeaderButton, ICON, ICON_GAP, ICON_HIT, InfoRow, MenuTile, NOT_RECORDED, OWN_INBOX_SECTIONS, PAGE_BODY_SCROLL, PDF_FLOAT, PREVIEW_BYPASS_AUTH, RXD, RXD_GAP, RxDCard, RxDGrid, RxDPage, RxDTpNote, RxDTpTile, SCREEN_COL, SEED_USER_NAME, SIGNED_IN_AS, STAFF_SEED, SectionDivider, SentNote, SplitRow, TOP_ROW_TILES, TYPE, TopBar, Upload, WEIGHT, X, cardStyle, cardSurface, fmtDMY, fmtMoney, formCard, jsx, jsxs, loadPdfJs, nextPayday, parseISO, polFetch, preferredFull, profileApi, properCase, repairIsDriver, repairNorm, nowStamp, lbdEarliestStamp, reqNorm, savePayslipPdf, shortFundName, todayISO, useLiveTick, vehicleOfficeUpdates, vehicleReportsPending, viewDocument } from "./sinajee-Core.jsx";
import { RSV, CID, noticeSim, rowOf, buttonStyle } from "./sinajee-Core.jsx";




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




// noticeSim, the preview only notice list, now lives in the core (Little Black Dress foundations) and is imported above.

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
      noticeSim.list = [{ id: `n${Date.now()}`, kind: "cardreset", title: `Your ${d.label} needs doing again`, body: note || "The photo was not clear enough. Please scan it again and take your time.", todo: true, done: false, read: false, data: { card: d.card }, by: "Office", createdAt: new Date().toISOString(), office: false }, ...noticeSim.list.map((x) => x.id === n.id ? { ...x, done: true, read: true } : x)];
      return Promise.resolve({ reset: true });
    }
    return profileApi("/api/profile/card/reset", { method: "POST", body: JSON.stringify({ email: d.email, card: d.card, note, noticeId: n.id }) });
  }
};

// The office's view of leave, shaped like the other requests so the Team Requests screen, and the home screen alert can use it.
function leaveOfficeRequests(data) {
  const first = (n) => String(n || "").split(" ")[0];
  const base = (x) => ({ server: true, by: first(x.name), byName: x.name, leaveType: x.actualType || x.type, typeName: x.actualType === "unpaid" ? "Personal/Carer's Leave (Unpaid)" : x.typeName, from: x.from, to: x.to, date: String(x.createdAt || todayISO()).slice(0, 10), createdAt: x.createdAt || "", hours: x.hours, plan: x.plan || [], dayHours: x.dayHours || 0, balance: x.balance || null, unpaidPart: !!x.unpaidPart, splitOf: x.splitOf || "", ackAt: x.acknowledgedAt === void 0 ? null : String(x.acknowledgedAt || ""), reason: x.reason || "" });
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
    bank: bank ? jsx(FileScreen, { ids: ["bank"], details: bank, requests: requests || [], onSubmit: onSubmit || (() => {}), onSeen, readOnly: !onSubmit }, "bank") : null,
    superannuation: (
jsx(FileScreen, { ids: ["super"], details: superDetails, requests: requests || [], onSubmit: onSubmit || (() => {}), onSeen, readOnly: readOnly || !onSubmit }, "super")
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



async function openStaffDoc(id, title) {
  const res = await polFetch(`/api/staffdocs/${encodeURIComponent(id)}/file`);
  await viewDocument(title || "Document", await res.blob());
}

// The Employment Documents row (the Employment Contract is the only one). The row shows the date the contract was signed, with a view button on what is on file. Filing a contract is done on the Employment tab of Team Profiles in Workplace Culture.
function employmentDocRows(docs) {
  const rows = [];
  EMPLOYMENT_DOCUMENTS.forEach((label) => {
    const slot = EMPLOYMENT_DOC_SLOTS[label];
    const d = (docs || []).filter((x) => x.slot === slot)[0];
    const value = d ? isoShown(d.docDate) || "On File" : NOT_RECORDED;
    rows.push(jsx(InfoRow, { compact: true, boldLabel: true, first: rows.length === 0, label, value, ...d ? { kind: "view", onOpen: () => openStaffDoc(d.id, label).catch(() => {}) } : {} }, label));
  });
  return rows;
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
        jsx("div", { style: cardSurface, children: employmentDocRows(docs) }, "employment")
      ]),
      MY_DOCUMENTS.notices.length > 0 ? section("Formal Notices", listCard(MY_DOCUMENTS.notices)) : null
    ] })
  ] });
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

function fileSections(d) {
  const info = (label, v, first, extra) => jsx(InfoRow, { compact: true, first, label, value: v || NOT_RECORDED, ...!!v && !String(v).startsWith("[") ? extra : {} }, label);
  const copy = { kind: "copy" };
  return [
    { id: "bank", title: "Bank Details", edit: [{ key: "accountName", label: "Account Name" }, { key: "bsb", label: "BSB" }, { key: "accountNumber", label: "Account Number" }], valid: (dr) => {
      const bsb = String(dr.bsb || "").replace(/\D/g, ""), num = String(dr.accountNumber || "").replace(/\D/g, "");
      const changed = ["accountName", "bsb", "accountNumber"].some((k) => String(dr[k] || "").trim() !== String(d[k] || ""));
      return changed && bsb.length === 6 && num.length >= 6 && num.length <= 9 && String(dr.accountName || "").trim() !== "";
    }, rows: [
      { keys: ["accountName"], render: (f) => info("Account Name", d.accountName, f) },
      { keys: ["bsb"], render: (f) => info("BSB", d.bsb, f, copy) },
      { keys: ["accountNumber"], render: (f) => info("Account Number", d.accountNumber, f, copy) }
    ] },
    { id: "super", title: "Superannuation", edit: [{ key: "superFund", label: "Fund Name" }, { key: "superMember", label: "Member Number" }, { key: "superUsi", label: "USI" }], valid: (dr) => {
      const changed = ["superFund", "superMember", "superUsi"].some((k) => String(dr[k] || "").trim() !== String(d[k] || "").trim());
      return changed && ["superFund", "superMember", "superUsi"].every((k) => String(dr[k] || "").trim() !== "");
    }, rows: [
      { keys: ["superFund"], render: (f) => info("Fund Name", d.superFund, f) },
      { keys: ["superMember", "superUsi"], render: (f) => jsx(SplitRow, { first: f, cells: [{ label: "Member Number", value: d.superMember }, { label: "USI", value: d.superUsi }] }, "superids") }
    ] }
  ];
}

// Time of birth, picked on the same wheel as the timesheet times. It is optional: until one is chosen the age counter stays at years, months and days.

function FileScreen({ details, requests, onSubmit, onSeen, ids, readOnly }) {
  const [editing, setEditing] = useState(null);
  const [saveNote, setSaveNote] = useState("");
  const [draft, setDraft] = useState({});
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
    sec.edit.forEach((f) => { dr[f.key] = details[f.key] || ""; });
    setDraft(dr);
    setEditing(sec.id);
    setSaveNote("");
  };
  const changedFields = (sec) => sec.edit.filter((f) => (draft[f.key] || "").trim() !== (details[f.key] || "") && ((draft[f.key] || "").trim() !== "" || f.clearable));
  const ready = (sec) => sec.valid ? sec.valid(draft) : changedFields(sec).length > 0;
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
      date: nowStamp()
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
    const changed = changedFields(sec);
    submitRest(sec, changed);
  };
  const submitRest = (sec, changed) => {
    const values = {};
    changed.forEach((f) => {
      values[f.key] = draft[f.key].trim();
    });
    const fields = changed.map((f) => ({ key: f.key, label: f.label, from: shown(f, details[f.key]), to: shown(f, draft[f.key].trim()) }));
    send(sec, fields, sec.build ? sec.build(draft, details) : values);
  };
  const section = (sec) => {
    const pending = requests.some((r) => r.kind === "detailschange" && r.by === SIGNED_IN_AS && r.section === sec.id && r.status === "new");
    const isEditing = editing === sec.id;
    const editKeys = isEditing && !sec.build ? sec.edit.map((f) => f.key) : [];
    const visible = sec.rows.filter((r) => r.alt || !r.keys.some((k) => editKeys.includes(k)));
    const editFields = sec.edit.map((f) => jsx(EditField, { label: f.label, aria: f.label, type: f.date ? "date" : f.type || "text", inputModeProp: NUMERIC_KEYS.includes(f.key) ? "numeric" : void 0, upper: UPPER_KEYS.includes(f.key), value: draft[f.key] || "", onChange: (v) => setDraft({ ...draft, [f.key]: v }) }, f.key));
    const canEdit = sec.edit.length > 0 && !isEditing && !pending && editing === null && !readOnly;
    return jsxs("div", { style: COL_12, children: [
      jsx(SectionDivider, { label: properCase(sec.title), action: canEdit ? jsx(HeaderButton, { Icon: BsPencilSquare, onClick: () => startEdit(sec), aria: `Edit ${sec.title}` }) : null }),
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
      isEditing && formCard(editFields),
      isEditing && jsx(ActionRow, { buttons: [
        { label: "Cancel", aria: `Cancel ${sec.title} change`, onClick: () => setEditing(null) },
        { label: "Submit Change Request", onClick: () => submit(sec), disabled: !ready(sec) || saveNote === "Saving" }
      ] }),
    ] }, sec.id);
  };
  return jsxs("div", { style: { display: "flex", flexDirection: "column", gap: CARD_SPACE.gap }, children: [
    saveNote && saveNote !== "Saving" && jsx(SentNote, { children: saveNote }),
    ...fileSections(details).filter((x) => ids.includes(x.id)).map(section)
  ] });
}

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

// The date (yyyy-mm-dd) of the oldest item each department has waiting for the office, read by the alert lines under the menu icons to work out how long something has been left. It counts exactly the items deptAlerts counts.
function deptOldest(requests, fleet) {
  const R = requests || [];
  const oldest = lbdEarliestStamp;
  return {
    operations: oldest([...R.filter((r) => r.kind === "injury" && r.status === "new" || r.kind === "ppe" && r.status === "requested").map((r) => r.date), ...vehicleReportsPending(fleet).map((x) => x.r.date), ...vehicleOfficeUpdates(fleet).map((x) => x.r.date)]),
    [CID.business]: oldest([...R.filter((r) => r.kind === "request" && (reqNorm(r).status === "pending" || r.status === "approved" && !r.officeAlert)).map((r) => r.date), ...requestOfficeUpdates(R).map((r) => r.date)])
  };
}

// Bank and super changes go to their own tiles on the Workplace Culture and Payroll screen, so they are kept out of Team Requests.
var PROFILE_CHANGE_SECTIONS = ["personal", "emergency"];

// The banner under a section header. It shows from the moment a change is sent until the office processes it, then once more, the first time the person opens the screen afterwards.
var SENT_BANNER = "Your changes have gone through to the office for processing.";

var DONE_BANNER = {};

// Preview only: a reimbursement already processed for Mitch, and every receipt added while testing, kept across View As switches so the history can be checked from his side.
var previewReceipts = [{ id: "rcseed1", kind: "receipt", receiptType: "reimbursement", amount: "", text: "", itemId: "", fileName: "20261020 Reimbursement Mitch 1105.pdf", photos: [], preview: "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="420"><rect width="300" height="420" fill="#fff"/><text x="150" y="60" font-family="sans-serif" font-size="20" text-anchor="middle" fill="#333">SAMPLE RECEIPT</text><text x="150" y="110" font-family="sans-serif" font-size="14" text-anchor="middle" fill="#555">Tax invoice</text></svg>'), status: "paid", by: "Mitch", date: "2026-10-20", doneDate: "2026-10-21", server: true }];

function PersonalHome({ onPick, onBack, hasLeave = true, salaried = false }) {
  const wageWord = salaried ? "Salary" : "Wages";
  const name = preferredFull(SEED_USER_NAME) || SIGNED_IN_AS || "";
  const words = String(name).split(/\s+/).filter(Boolean);
  const headName = words.length > 1 ? `${words.slice(0, -1).join(" ")} *${words[words.length - 1]}*` : `*${name}*`;
  const tile = ({ id, label, Icon: Icon2, aria: ariaIn }) => jsx(MenuTile, { tid: id, forceDark: true, label, Icon: Icon2, aria: ariaIn || label, onClick: () => onPick(id) }, id);
  const pay = ["leave"].map((id) => TOP_ROW_TILES.find((r) => r.id === id)).filter(Boolean).map((raw) => {
    const t = raw.id === "wages" ? { ...raw, label: wageWord } : raw;
    return t.id === "leave" && !hasLeave ? null : tile(t);
  }).filter(Boolean);
  const payTiles = pay;
  const padC = `${RXD_GAP}px 12px ${RXD_GAP}px`;
  return jsxs(RxDPage, { onBack, home: true, headline: "Personal\n*Home* Screen", children: [
    jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
    jsxs("div", { style: { display: "flex", gap: 8, alignItems: "stretch" }, children: [
      jsx("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex" }, children: jsx(RxDCard, { label: "Personal", headline: headName, align: "left", pad: padC, ruleColor: RXD.spareBlue, accentColor: RXD.spareBlue, children: jsx(RxDGrid, { cols: 2, quiet: true, children: pay }) }) }),
    ] }),
    ] })
  ] });
}

Object.assign(RSV, { deptAlerts, deptOldest, StaffDocFloat, noticeSim, noticesApi, leaveOfficeRequests, LEAVE_REQUEST_KINDS, EMPLOYMENT_BASIS, WagesScreen, openExternal, MyDocumentsScreen, PROFILE_KEYS, UPPER_KEYS, profilePick, liveSeed, fileSeed, requesterAlerts, vehicleDriverAlerts, requestsAttention, PROFILE_CHANGE_SECTIONS, previewReceipts, PersonalHome });
