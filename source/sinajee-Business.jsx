// sinajee-Business-2026.12.27-v3
// log sinajee-Business-2026.12.27-v3: Dev List removed: the Dev List menu item and all the code behind it are deleted; Administration removed: the Administration label and icon are deleted from the side menu; Sign out: the sign out button and its code are in Part 1 of the core with a sign out icon next to Updates in the top bar on desktop and phone; Sinajee Wall: Sandbox and Development are tiles on the Sinajee Wall in the Little Black Dress style; Contract screen: rowOf and buttonStyle are imported again so the Contract screen and Choose Photo no longer crash; Payslip landscape: the Back button imports its icon again; Weir reply menu: the removed Send to Xero and Process remittance entries are deleted
// log sinajee-Business-2026.12.27-v2: Incentives Tile: a yellow Incentives tile sits next to Leave on the phone Dashboard and opens My Incentives; My Incentives: the incentives list, the card that turns over and the receipt upload are rebuilt in the Little Black Dress phone style with their own sizes and styles; Incentives Code: the card artwork, dates and receipt sending live in the Incentives section of the Little Black Dress part of the core; Team Home Screen: the Team Home Screen now holds only the avatar tile and the Culture, Stay Safe, Shortcuts, weather and email tiles and their code are deleted; Little Black Dress Part: the timesheets, leave, vehicles, requests, receipts, PPE bag and weather code is moved out of the current Reservoir part into the Little Black Dress part
// log sinajee-Business-2026.12.27-v1: Phone Today Card: the Today card sits at the top of the Dashboard right column, above the empty card, filling the gap under the header bar; DFP Tile: a new function tile with the DFP logo sits at the top of the Dashboard shortcuts, above Profile, and opens Company Details; Company Details: the Company Details screen is rebuilt on the Little Black Dress phone style with global headers, rows and icon buttons, and the old version is deleted; Personal Home Screen: the DFP tile, the Policies tile and the Workplace Culture card are removed; Company Emails: the Maintenance email is removed from Company Details; Phone Clean Up: stray desktop class names are removed from the Hub, Company Details and top bar, and the Today card dots have their own style
// log sinajee-Business-2026.12.26-v2: Access levels: One table of Access0 to Access3 in the core and the Worker, and every screen and server check names only the lowest level it needs, the Entra roles Access0 to Access3 replace T1 to T3 and stored levels are renamed to match; Sub accesses: Every component is gated only at its door, the access checks inside the components are removed; Action buttons: Delete, View, Repeat and Manual are global icon buttons with the line weight from the style sheet, replacing the copies in Finance and Workplace Culture; End of Month planned date: The Choose a planned date and Set planned date on every bill buttons and their functions are removed; Function tiles: The core shows the Dashboard tile and five places, a place with no icon, label or function shows blank, and the placeholder tiles are removed from every component; Dashboard Template: It opens for Access0 only
// log sinajee-Business-2026.12.26-v1: One hover colour: every hover in the Little Black Dress style sheets uses Hover (Grey D8); Quality accent: Quality is DFP Orange; White values: the seven typed white values in the Little Black Dress style sheet point at Snowball; No fallback colours: the Little Black Dress menu accent has no fallback colour; Menu: the Little Black Dress menu shows Operations, Quality, Support, The Boardroom, Workplace Culture and Finance, with Sinajee and Dashboard Template under More; Staff avatars: the nine staff avatars are SVG files in the icon library with a DFP Dark Gray outline; Sinajee logo: the Sinajee logo is its own SVG file; Core Part 1: Part 1 of the core holds only Little Black Dress code and the old Reservoir items moved to Part 2; The Boardroom: the Business department is now The Boardroom in the Little Black Dress and its task list is stored as The Boardroom; Task List header: the workspace task card header reads Task List; OneDrive screen: the OneDrive screen and its menu item are removed, and Weir still saves attachments to OneDrive
// log sinajee-Business-2026.12.24-v1: The Boardroom: the Business dashboard renamed The Boardroom in the menu, header, files, styles and build
// log sinajee-Business-2026.12.23-v1: The Hub in the core with Guides and SOPs, Handbook removed, Expectations a policy, edit icons, Add A Property removed, Available status, calendar tile gap
// log sinajee-Business-2026.12.22-v2: Support cleanup, Recycled Water moved to Operations, Hours and Trade Break moved to Business
// log sinajee-Business-2026.12.22-v1: Trade Break dates tile, Operations Quick Links, task copy and unassign
// log sinajee-Business-2026.12.20-v5: Timesheets moved to Finance, Leave moved to Workplace Culture, Business navy ink
// log sinajee-Business-2026.12.20-v4: End of Month: statement check built into the Finance dashboard End Of Month tile; Payroll finance file deleted; could not be loaded message removed; sideways detection moved into the core
// log sinajee-Business-2026.12.20-v3: Payslip history code moved to Business with its tile
// log sinajee-Business-2026.12.20-v2: Timesheet approvals code moved to Business with its tile; Muted points at Muted Gray
// log sinajee-Business-2026.12.20-v1: Old Workplace Culture file merged into Business and deleted; Receipt status save moved into Finance; dead receipts card removed
// log sinajee-Business-2026.12.15-v1: Workplace Culture dashboard, shared dashboard template, Business Support blue, add task no longer shifts the dashboard, payslips team screen removed, Incentives to Business
// log sinajee-Business-2026.12.11-v9: Timesheets and Leave to Business, Payslips to Workplace Culture, Payroll card removed
// log sinajee-Business-2026.12.11-v8: Send Notice tile moved from Workplace Culture to Business Home
// log sinajee-Business-2026.12.11-v7: Assess tile and staff assessments on the phone, scale tiles fit narrow screens
// log sinajee-Business-2026.12.11-v6: DFP Team list and staff record restyled, T1 Assessments card with PDF view, Complete Assessment submit card
// log sinajee-Business-2026.12.11-v5: Assess tile on the Business home Company card, next to DFP Team (T1, desktop)
// log sinajee-Business-2026.12.11-v4: Assess tile on the Business home Company card, next to DFP Team (T1, desktop)
// log sinajee-Business-2026.12.11-v3: Assess tile on the Business home Company card, next to DFP Team (T1, desktop)
// log sinajee-Business-2026.12.11-v2: Assess tile on the Business home Company card, next to DFP Team (T1, desktop)
// log sinajee-Business-2026.12.11-v1: Business home: Inboxes card removed, Xero Probe AroFlo Push AroFlo Job moved to Sandbox, Budget moved to Payroll and Finance, cards same size
// log sinajee-Business-2026.12.09-v1: Access and Hours tiles moved from Workplace Culture to Business Home Team Requests
// log sinajee-Business-2026.12.07-v1: Labour report tile on the Business home screen, Worker w455
// Business: company, staff, partners and suppliers
// CURRENT RESERVOIR. Old Reservoir code waiting to move into the Little Black Dress core and then be deleted from here. Nothing new is written in this file.
import { createPortal as rxCreatePortal } from "react-dom";
import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, Fragment } from "react";
import { ArrowUpDown as L_Sort, RefreshCw as L_Refresh, ShieldAlert as L_ShieldAlert, ShieldCheck as L_ShieldCheck, LockOpen as L_LockOpen, FolderPlus as L_FolderPlus, FolderOutput as L_FolderOut, CheckCheck as L_CheckCheck, MailX as L_MailX, Folder as L_Folder, FolderOpen as L_FolderOpen, HardDrive as L_HardDrive, File as L_File, Send as L_SendPlane, Reply as L_Reply, ReplyAll as L_ReplyAll, Forward as L_Forward, FolderInput as L_FolderInput, Archive as L_Archive, ArchiveRestore as L_ArchiveRestore, Settings as L_Cog, Flag as L_Flag, Tag as L_Tag, Contact as L_Contact, Camera as L_Camera, Download as L_Download, ChevronUp as L_ChevronUp, ChevronDown as L_ChevronDown, Check as L_Check, ChevronsUpDown as L_ChevronsUpDown, ChevronsDown as L_ChevronsDown, ChevronsLeft as L_ChevronsLeft, ChevronsRight as L_ChevronsRight, ChevronsUp as L_ChevronsUp, Search as L_Search, CloudUpload as L_CloudUpload, FolderCheck as L_FolderCheck, CalendarDays as L_CalendarDays, Clock as L_Clock, Zap as L_Zap, ExternalLink as L_ExternalLink, ReceiptText as L_ReceiptText, FileText as L_FileText, ListTodo as L_ListTodo, SquarePlus as L_SquarePlus, Share2 as L_Share2, Upload as L_Upload, Volume2 as L_Volume2, Pause as L_Pause, Square as L_Stop, Play as L_Play, ChevronLeft as L_ChevronLeft, ChevronRight as L_ChevronRight, BellOff as L_BellOff, StickyNote as L_StickyNote, FlagOff as L_FlagOff, Plus as L_Plus, Paperclip as L_Paperclip, Save as L_Save, Bold as L_Bold, Link2 as L_Link2, Trash2 as L_Trash2, LogOut as L_LogOut, Menu as L_Menu, Minus as L_Minus, X as L_X, Italic as L_Italic, Underline as L_Underline, Strikethrough as L_Strike, List as L_List, ListOrdered as L_ListOrdered, IndentIncrease as L_IndentIn, IndentDecrease as L_IndentOut, Palette as L_Palette, Highlighter as L_Highlighter, AlignLeft as L_AlignL, AlignCenter as L_AlignC, AlignRight as L_AlignR, RemoveFormatting as L_ClearFmt, Sparkles as L_Sparkles, Blocks as L_Blocks, Shovel as L_Shovel, FlaskConical as L_Flask, Box as L_Box } from "lucide-react";
import { hasAccess, ChevronsLeft, INC_CARDS, accessLevelOf, ALLER_FONT, ActionRow, AddressField, BUSINESS_ROW_TILES, BsCheck, BsCopy, BsEye, BsEyeSlash, BsPeopleFill, BsPlusSquare, C, CARD_HEIGHTS, CARD_RADIUS, CARD_SLOTS, CARD_TEXT, COL_12, ChevronsRight, DIALOG, DialogFrame, EditField, FONT, ICON, IconButton, InfoRow, LineHeader, MenuTile, NOT_RECORDED, PAGE_BODY, PEOPLE_CULTURE_TILES, ROW_LABEL, RXD, RXD_BIZ_ACCENT, RXD_GAP, RXD_SHADOW, RxDAccentCtx, RxDCard, RxDFRow, RxDGrid, RxDHead, RxDLabel, RxDPage, RxDSplitHead, SCREEN_COL, SECRET_MASK, Search, Section, SentNote, SmallButton, SplitRow, TYPE, TopBar, ViewCard, WEIGHT, ageFrom, byShown, cardStyle, expiryTag, fmtDMY, fmtPhone, joinedCard, jsx, jsxs, mapsHref, openCardPhoto, parseISO, pickFile, preferredFull, properCase, rowOf, staffTextRow, tenureText, trainingRow, RSV, DANGER_RED, DFP_LOGO_SRC, RxDSend, SIGNED_IN_AS, normName, profileApi, todayISO, useDesktop, nowStamp, CARD_SPACE, CHROME, DOW, Download, GamesIcon, ICON_BG_STYLE, LEAVE_TYPES, MON_FULL, OWN_INBOX_SECTIONS, PDF_FLOAT, PEOPLE_CHANGES_TILES, PREVIEW_BYPASS_AUTH, PeopleTiles, RXD_CULT_ACCENT, RXD_FIN_ACCENT, RepairsCard, ReportDetail, ReportRow, RxDRqArea, RxDRqSelect, RxDTpNote, RxDTpTile, ServiceConfirm, XERO_LEAVE_TYPES, accessApi, auditStamp, fleetLabel, launchStatus, loadPdfJs, polFetch, policyPdfUrl, ppeSim, repairActions, repairDuplicate, repairNorm, reqApply, reqNorm, rxdRqField, savePayslipPdf, vehicleOfficeUpdates, vehicleReportsPending, mondayOf, payDay, addDays, COMPANY, FLEET_API_URL, LIFT_SHADOW, OVERLAY, PAGE_BODY_SCROLL, RxDFSplit, fmtMoney, getApiToken, keyOf, nextPayday, shortFundName, xeroFail, LoadFrame, useLandscape } from "./sinajee-Core.jsx";




var renderWorkCover = (c, common) => jsx(
  Section,
  {
    ...common,
    id: "workcover",
    title: "WorkCover",
    view: jsxs(ViewCard, { children: [
      jsx(InfoRow, { first: true, label: "Insurer", value: c.workcover.insurer }),
      jsx(InfoRow, { label: "Customer Number", value: c.workcover.customerNumber, kind: "copy" }),
      jsx(SecretRow, { label: "Password", value: c.workcover.password }),
      jsx(
        InfoRow,
        {
          label: "Website",
          value: c.workcover.website.replace(/^https?:\/\//, "").replace(/\/$/, ""),
          kind: "link",
          href: c.workcover.website
        }
      ),
      jsx(InfoRow, { label: "Contact Number", value: fmtPhone("1800136089"), kind: "call", href: "tel:1800136089" })
    ] }),
    renderEdit: (d, edit) => jsxs(Fragment, { children: [
      jsx(EditField, { label: "Insurer", value: d.insurer, onChange: (v) => edit((x) => {
        x.insurer = v;
      }) }),
      jsx(
        EditField,
        {
          label: "Customer Number",
          value: d.customerNumber,
          onChange: (v) => edit((x) => {
            x.customerNumber = v;
          })
        }
      ),
      jsx(EditField, { secret: true, label: "Password", value: d.password, onChange: (v) => edit((x) => {
        x.password = v;
      }) }),
      jsx(EditField, { label: "Website", value: d.website, onChange: (v) => edit((x) => {
        x.website = v;
      }) })
    ] })
  }
);

var renderLease = (c, common) => {
  const leaseExpired = parseISO(c.lease.expiry) < new Date();
  return jsx(
    Section,
    {
      ...common,
      id: "premises",
      title: "Lease",
      view: jsxs(ViewCard, { children: [
        jsx(InfoRow, { first: true, label: "Lease Documents", value: c.lease.documents }),
        jsx(
          InfoRow,
          {
            label: "Lease Expiry",
            value: fmtDMY(parseISO(c.lease.expiry)),
            tag: leaseExpired ? "This date has passed" : null
          }
        )
      ] }),
      renderEdit: (d, edit) => jsxs(Fragment, { children: [
        jsx(EditField, { label: "Lease Documents", value: d.documents, onChange: (v) => edit((x) => {
          x.documents = v;
        }) }),
        jsx(
          EditField,
          {
            label: "Lease Expiry",
            type: "date",
            value: d.expiry,
            onChange: (v) => edit((x) => {
              x.expiry = v;
            }),
            error: d.expiry === "" ? "Pick a date" : null
          }
        )
      ] })
    }
  );
};

function SectionScreen({ title, company, canEdit, onChange, onBack, render }) {
  const [editingId, setEditingId] = useState(null);
  const common = { company, canEdit, editingId, setEditingId, onChange, divider: true };
  return jsxs("div", { children: [
    jsx(TopBar, { title, onBack }),
    jsx(
      "div",
      {
        style: PAGE_BODY,
        children: render(company, common)
      }
    )
  ] });
}

function SecretRow({ label, value, first, boldLabel = true, compact = true }) {
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);
  return jsxs(
    "div",
    {
      style: {
        ...rowOf(first),
        justifyContent: "space-between",
        gap: 8
      },
      children: [
        jsxs("div", { style: { display: "flex", flexDirection: "column", gap: compact ? 0 : 2, minWidth: 0 }, children: [
          jsx("span", { style: { ...ROW_LABEL, ...(boldLabel ? {} : { fontWeight: void 0 }) }, children: properCase(label) }),
          jsx(
            "input",
            {
              readOnly: true,
              type: "text",
              value: copied ? "Copied" : shown ? value : "\u2022".repeat(SECRET_MASK.length),
              "aria-label": `${label} value`,
              autoComplete: "off",
              onFocus: (e) => e.target.blur(),
              style: {
                border: 0,
                padding: 0,
                margin: 0,
                width: "100%",
                backgroundColor: "transparent",
                fontFamily: FONT,
                fontSize: TYPE.body,
                lineHeight: compact ? 1.2 : void 0,
                fontWeight: CARD_TEXT.weight,
                color: shown || copied ? C.text : C.orange,
                outline: "none"
              }
            }
          )
        ] }),
        jsxs("div", { style: { display: "flex", flexShrink: 0 }, children: [
          jsx(IconButton, { Icon: shown ? BsEyeSlash : BsEye, onClick: () => setShown(!shown), aria: `${shown ? "Hide" : "Show"} ${label}` }),
          jsx(IconButton, { Icon: copied ? BsCheck : BsCopy, aria: `Copy ${label}`, onClick: () => {
            try {
              navigator.clipboard && navigator.clipboard.writeText(value);
            } catch (e) {
            }
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          } })
        ] })
      ]
    }
  );
}

function staffExpiryRow(label, iso, first, up) {
  if (!iso) return jsx(InfoRow, { compact: true, first, label, value: NOT_RECORDED, ...up });
  const past = parseISO(iso) < new Date();
  return jsx(
    InfoRow,
    {
      compact: true,
      first,
      label,
      value: fmtDMY(parseISO(iso)),
      tag: past ? "This date has passed" : expiryTag(iso),
      ...up
    }
  );
}

function StaffList({ staff, onPick, onBack }) {
  const people = staff.slice().sort(byShown);
  return jsx(RxDPage, { onBack, headline: "DFP\n*Team*", children: people.map((p) => jsx(RxDCard, { label: p.title || p.group, headline: RxDSplitHead(preferredFull(p.name)), noRule: true, onClick: () => onPick(p.name) }, p.name)) });
}

var escHtml = (v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
var dmyAssess = (d) => (d && /^\d{4}-\d{2}-\d{2}/.test(d) ? d.slice(8, 10) + "." + d.slice(5, 7) + "." + d.slice(0, 4) : d || "");

// Opens one saved assessment as a print ready page, styled like the DFP policy documents. Print or Save as PDF from there.
function openAssessmentPdf(a) {
  const notes = a.notes || {};
  const r2 = (n) => (n == null ? "" : (Math.round(n * 100) / 100).toFixed(2));
  const box = (on) => `<span class="bx${on ? " on" : ""}"></span>`;
  const areaHtml = ASSESS_AREAS.map((ar) => {
    const rows = ar.items.map((t, i) => `<div class="crit"><span class="t">${escHtml(t)}</span><span class="bxs">${[1, 2, 3, 4, 5].map((v) => box((a.ratings || {})[ar.id + (i + 1)] === v) + `<span class="bxl">${v}</span>`).join("")}</span></div>`).join("");
    const avg = (a.areaAvg || {})[ar.id];
    return `<h2><b>${ar.id.toUpperCase()}</b>${escHtml(ar.title)}</h2>${rows}<div class="avg"><span>Area average</span><i>${r2(avg)}</i></div><div class="ev">${escHtml(notes["e" + ar.id] || "")}</div>`;
  }).join("");
  const overall = a.overall;
  const near = overall ? Math.min(5, Math.max(1, Math.round(overall))) : 0;
  const text = (t, v) => `<div class="lab">${t}</div><div class="ev">${escHtml(v || "")}</div>`;
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${escHtml(`Assessment ${a.personName} ${dmyAssess(a.adate)}`)}</title><style>
@page{size:A4;margin:14mm 14mm 18mm}
*{box-sizing:border-box}
body{font-family:Aptos,Calibri,"Segoe UI",Arial,sans-serif;font-size:10pt;color:#222;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.top{display:flex;justify-content:space-between;align-items:flex-start}
.top img{height:46px}
.pol{color:#0F4761;font-weight:700}
h1{font-size:12pt;color:#0F4761;margin:14px 0 12px}
h2{font-size:14pt;color:#595959;border-top:1px solid #0F4761;border-left:1px solid #0F4761;padding:2px 6px 2px 8px;margin:20px 0 8px;break-after:avoid;font-weight:400}
h2 b{color:#F36C34;margin-right:8px;font-weight:400}
table{border-collapse:collapse;width:100%}
.meta td{padding:4px 8px;vertical-align:top}
.meta td:nth-child(odd){color:#0F4761;font-weight:700;width:18%}
.scale td{text-align:center;padding:6px 4px;border-right:1px solid #0F4761;font-size:9pt}
.scale td:last-child{border:0}
.scale .n{font-size:15pt;color:#F36C34}
.crit{break-inside:avoid;padding:5px 0;border-bottom:1px solid #e3e3e3;display:flex;justify-content:space-between;gap:12px;align-items:center}
.crit .t{flex:1}
.bxs{white-space:nowrap}
.bx{display:inline-block;width:11px;height:11px;border:1px solid #0F4761;margin:0 2px 0 8px;vertical-align:-1px;border-radius:2px}
.bx.on{background:#F36C34;border-color:#F36C34}
.bxl{font-size:8.5pt;color:#595959}
.avg{display:flex;justify-content:space-between;margin-top:8px;color:#0F4761;font-weight:700}
.avg i{color:#F36C34;font-style:normal}
.ev{margin-top:6px;font-size:9pt;color:#595959;white-space:pre-wrap}
.res td{text-align:center;padding:8px 4px;border-right:1px solid #0F4761}
.res td:last-child{border:0}
.res .l{font-size:9pt;color:#595959}
.res .v{font-size:16pt}
.res td.o .v{color:#F36C34}
.rn{margin-top:8px;text-align:center;color:#0F4761}
.lab{color:#0F4761;font-weight:700;margin-top:10px}
.sig{display:flex;gap:30px;margin-top:34px;break-inside:avoid}
.sig div{flex:1;border-top:1px solid #222;padding-top:4px;font-size:9pt;color:#595959}
.foot{margin-top:18px;font-size:8pt;color:#595959;display:flex;justify-content:space-between;align-items:center}
.foot img{height:18px}
</style></head><body>
<div class="top"><div class="pol">Policy</div><img src="${DFP_LOGO_SRC}" alt="DFP"></div>
<h1>Staff Assessment</h1>
<table class="meta"><tr><td>Employee</td><td>${escHtml(a.personName)}</td><td>Assessment type</td><td>${a.atype === "annual" ? "Annual" : "Probationary"}</td></tr>
<tr><td>Date</td><td>${escHtml(dmyAssess(a.adate))}</td><td>Assessed by</td><td>${escHtml(a.assessor || "")}</td></tr></table>
<h2>Rating Scale</h2>
<table class="scale"><tr>${ASSESS_SCALE.map((t, i) => `<td><div class="n">${i + 1}</div>${escHtml(t.replace(" Expectations", ""))}<br>Expectations</td>`).join("")}</tr></table>
${areaHtml}
<h2>Result</h2>
<table class="res"><tr>${ASSESS_AREAS.map((ar) => `<td><div class="l">${ar.id.toUpperCase()}</div><div class="v">${r2((a.areaAvg || {})[ar.id])}</div></td>`).join("")}<td class="o"><div class="l">Overall</div><div class="v">${r2(overall)}</div></td></tr></table>
${near ? `<div class="rn">Nearest rating: ${near}. ${escHtml(ASSESS_SCALE[near - 1])}</div>` : ""}
<h2>Outcome</h2>
<div class="lab">Does the level of work match the current rate?</div><div>${ASSESS_MATCH.map(([v, t]) => box(notes.match === v) + " " + t).join(" &nbsp; ")}</div>
<div class="lab">Recommended outcome</div><div>${ASSESS_OUTCOME.map(([v, t]) => box(notes.outcome === v) + " " + escHtml(t)).join("<br>")}</div>
${text("Strengths", notes.strengths)}${text("Gaps to work on, top three", notes.gaps)}${text("Employee comments on the last six months", notes.employee)}
<div class="sig"><div>Assessed by (signature and date)</div><div>Reviewed by (signature and date)</div></div>
<div class="foot"><span>Confidential. Direct Flow Plumbing staff assessment.</span></div>
</body></html>`;
  const w = window.open("", "_blank");
  if (!w) return false;
  w.document.open();
  w.document.write(html);
  w.document.close();
  setTimeout(() => { try { w.focus(); w.print(); } catch (e) {} }, 400);
  return true;
}

// Access1 and above. One row per saved assessment for this person, date and type only, with a view tile that opens the PDF.
function StaffAssessments({ name }) {
  const [rows, setRows] = useState(null);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const pr = await profileApi("/api/assess/people");
        const hit = pr && pr.ok && (pr.people || []).find((x) => normName(x.name) === normName(name));
        if (!hit) { if (alive) setRows([]); return; }
        const lr = await profileApi("/api/assess/list?person=" + encodeURIComponent(hit.key));
        if (alive) setRows(lr && lr.ok ? lr.items : []);
      } catch (e) { if (alive) setRows([]); }
    })();
    return () => { alive = false; };
  }, [name]);
  const view = async (id) => {
    setMsg("");
    try {
      const r = await profileApi("/api/assess/get?id=" + encodeURIComponent(id));
      if (!r || !r.ok) { setMsg((r && r.error) || "Could not open that assessment"); return; }
      if (!openAssessmentPdf(r.assessment)) setMsg("Allow pop ups for this site to open the PDF");
    } catch (e) { setMsg("Could not open that assessment"); }
  };
  return jsxs(RxDCard, { label: `${accessLevelOf("Access1").name} only`, headline: "*Assessments*", children: [
    rows === null ? jsx(RxDFRow, { first: true, label: "Assessments", value: "Loading" }) : rows.length === 0 ? jsx(RxDFRow, { first: true, label: "Assessments", value: NOT_RECORDED }) : jsx("div", { style: { display: "flex", flexDirection: "column", gap: RXD_GAP }, children: rows.map((x, i) => jsx(RxDFRow, { first: i === 0, label: x.atype === "annual" ? "Annual Assessment" : "Probationary Assessment", value: dmyAssess(x.adate), onOpen: () => view(x.id) }, x.id)) }),
    msg ? jsx("div", { style: { marginTop: RXD_GAP, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, color: DANGER_RED }, children: msg }) : null
  ] });
}

function StaffMember({ person, canEdit, onChange, onBack, note }) {
  const [editingId, setEditingId] = useState(null);
  if (!person.fullView) {
    const q = person;
    const nr = (v) => v || NOT_RECORDED;
    const tel = (v) => `tel:${String(v).replace(/[^0-9+]/g, "")}`;
    const col = { display: "flex", flexDirection: "column", gap: RXD_GAP };
    return jsxs(RxDPage, { onBack, headline: RxDSplitHead(preferredFull(q.name)).replace(/ \*/, "\n*"), children: [
      jsx(RxDCard, { label: "Staff", headline: "Personal *Details*", children: jsxs("div", { style: col, children: [
        jsx(RxDFRow, { first: true, label: "Home Address", value: nr(q.address), ...q.address ? { kind: "map", href: mapsHref(q.address) } : {} }, "addr"),
        jsx(RxDFRow, { label: "Mobile Number", value: q.mobile ? fmtPhone(q.mobile) : NOT_RECORDED, ...q.mobile ? { kind: "call", href: tel(q.mobile) } : {} }, "mob"),
        jsx(RxDFRow, { label: "Personal Email", value: nr(q.personalEmail), ...q.personalEmail ? { kind: "email", href: `mailto:${q.personalEmail}` } : {} }, "pem")
      ] }) }, "personal"),
      jsx(RxDCard, { label: "Staff", headline: "Emergency *Contact*", children: jsxs("div", { style: col, children: [
        jsx(RxDFRow, { first: true, label: "Name", value: nr(q.emName) }, "en"),
        jsx(RxDFRow, { label: "Relationship", value: nr(q.emRelationship) }, "er"),
        jsx(RxDFRow, { label: "Phone Number", value: q.emMobile ? fmtPhone(q.emMobile) : NOT_RECORDED, ...q.emMobile ? { kind: "call", href: tel(q.emMobile) } : {} }, "em"),
        jsx(RxDFRow, { label: "Email", value: nr(q.emEmail), ...q.emEmail ? { kind: "email", href: `mailto:${q.emEmail}` } : {} }, "ee")
      ] }) }, "emergency"),
      hasAccess("Access1") ? jsx(StaffAssessments, { name: q.name }, "assess") : null
    ].filter(Boolean) });
  }
  const common = { company: person, canEdit, editingId, setEditingId, onChange, divider: true };
  const p = person;
  const up = (key, label) => {
    if (CARD_SLOTS.includes(key)) return p[`${key}Copy`] ? { onOpen: () => openCardPhoto(p[`${key}Copy`], label).catch(() => {}) } : {};
    const copyName = p[`${key}Copy`];
    const note = copyName ? `Copy on file: ${copyName}` : void 0;
    return canEdit ? { onUpload: () => pickFile((f) => onChange({ ...p, [`${key}Copy`]: f.name })), note } : { note };
  };
  return jsxs("div", { children: [
    jsx(TopBar, { title: p.name, onBack }),
    jsxs("div", { style: PAGE_BODY, children: [
      note && note !== "Saving" && jsx(SentNote, { children: note }),
      jsx(
        Section,
        {
          ...common,
          id: "staffPersonal",
          title: "Personal",
          view: jsxs(ViewCard, { children: [
            jsx(
              SplitRow,
              {
                first: true,
                cells: [
                  { key: "dob", label: "Date of Birth", value: fmtDMY(parseISO(p.dob)) },
                  { label: "Age - Years", value: String(ageFrom(p.dob)) }
                ]
              }
            ),
            jsx(InfoRow, { compact: true, label: "Job Title", value: p.title || NOT_RECORDED }),
            jsx(InfoRow, { compact: true, label: "Date Joined DFP", value: p.joined ? fmtDMY(parseISO(p.joined)) : NOT_RECORDED }),
            jsx(InfoRow, { compact: true, label: "Time with DFP", value: p.joined ? tenureText(p.joined) || NOT_RECORDED : NOT_RECORDED }),
            p.address ? jsx(InfoRow, { compact: true, label: "Address", value: p.address, kind: "map", href: mapsHref(p.address) }) : jsx(InfoRow, { compact: true, label: "Address", value: NOT_RECORDED })
          ] }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            jsx(AddressField, { label: "Address", value: d.address || "", onChange: (v) => edit((x) => {
              x.address = v;
            }) }),
            jsx(
              EditField,
              {
                label: "Date Joined DFP",
                type: "date",
                value: d.joined,
                onChange: (v) => edit((x) => {
                  x.joined = v;
                })
              }
            )
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffHours",
          title: "Leave Hours",
          view: jsx(ViewCard, { children: jsx(InfoRow, { compact: true, first: true, label: "Hours In A Working Day", value: p.dayHours ? `${p.dayHours} hrs` : "Automatic. 7.6 hrs on the plumbing award, 8 hrs for everyone else" }) }),
          renderEdit: (d, edit) => jsx(EditField, { label: "Hours In A Working Day", value: d.dayHours, onChange: (v) => edit((x) => {
            x.dayHours = v.replace(/[^0-9.]/g, "");
          }) })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffUniform",
          title: "Uniform Sizes",
          view: jsx(ViewCard, { children: jsx(
            SplitRow,
            {
              first: true,
              cells: [
                { label: "Polo", value: p.polo },
                { label: "Jumper", value: p.jumper },
                { label: "Jacket/Vest", value: p.jacket }
              ]
            }
          ) }),
          renderEdit: (d, edit) => jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }, children: [
            jsx(EditField, { label: "Polo", upper: true, value: d.polo, onChange: (v) => edit((x) => {
              x.polo = v;
            }) }),
            jsx(EditField, { label: "Jumper", upper: true, value: d.jumper, onChange: (v) => edit((x) => {
              x.jumper = v;
            }) }),
            jsx(EditField, { label: "Jacket/Vest", upper: true, value: d.jacket, onChange: (v) => edit((x) => {
              x.jacket = v;
            }) })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffNumbers",
          title: "Identification Numbers",
          view: jsxs(ViewCard, { children: [
            staffTextRow("White Card", p.whiteCard, true, true, up("whiteCard", "White Card")),
            staffTextRow("USI", p.usi),
            staffTextRow("LeavePlus", p.leavePlus)
          ] }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            jsx(EditField, { label: "White Card", upper: true, value: d.whiteCard, onChange: (v) => edit((x) => {
              x.whiteCard = v;
            }) }),
            jsx(EditField, { label: "USI", upper: true, value: d.usi, onChange: (v) => edit((x) => {
              x.usi = v;
            }) }),
            jsx(EditField, { label: "LeavePlus", upper: true, value: d.leavePlus, onChange: (v) => edit((x) => {
              x.leavePlus = v;
            }) })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffWwcc",
          title: "Working With Children",
          view: jsxs(ViewCard, { children: [
            staffTextRow("Card Number", p.wwccNo, true, true, up("wwcc", "Working With Children Card")),
            staffExpiryRow("Expiry", p.wwccExpiry)
          ] }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            jsx(EditField, { label: "Card Number", upper: true, value: d.wwccNo, onChange: (v) => edit((x) => {
              x.wwccNo = v;
            }) }),
            jsx(EditField, { label: "Expiry", type: "date", value: d.wwccExpiry, onChange: (v) => edit((x) => {
              x.wwccExpiry = v;
            }) })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffTickets",
          title: "First Aid and CPR",
          view: jsxs(ViewCard, { children: [
            staffExpiryRow("First Aid Expiry", p.firstAidExpiry, true, up("firstAid", "First Aid")),
            staffExpiryRow("CPR Expiry", p.cprExpiry, false, up("cpr", "CPR"))
          ] }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            jsx(EditField, { label: "First Aid Expiry", type: "date", value: d.firstAidExpiry, onChange: (v) => edit((x) => {
              x.firstAidExpiry = v;
            }) }),
            jsx(EditField, { label: "CPR Expiry", type: "date", value: d.cprExpiry, onChange: (v) => edit((x) => {
              x.cprExpiry = v;
            }) })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffLicences",
          title: "Licences",
          bare: true,
          view: jsxs("div", { style: COL_12, children: [
            jsxs("div", { style: joinedCard, children: [
              staffTextRow("Driver Licence Number", p.driverNo, true, true, up("driver", "Driver Licence")),
              staffExpiryRow("Driver Licence Expiry", p.driverExpiry)
            ] }),
            jsxs("div", { style: joinedCard, children: [
              staffTextRow("Truck Licence Class", p.truckClass, true, false),
              staffTextRow("Truck Licence Number", p.truckNo, false, true, up("truck", "Truck Licence")),
              staffExpiryRow("Truck Licence Expiry", p.truckExpiry)
            ] }),
            jsxs("div", { style: joinedCard, children: [
              staffTextRow("Forklift Licence Number", p.forkliftNo, true, true, up("forklift", "Forklift Licence")),
              staffExpiryRow("Forklift Expiry", p.forkliftExpiry)
            ] }),
            jsxs("div", { style: joinedCard, children: [
              staffTextRow("Excavator Licence Number", p.excavatorNo, true, true, up("excavator", "Excavator Licence")),
              staffExpiryRow("Excavator Expiry", p.excavatorExpiry)
            ] })
          ] }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            jsx(EditField, { label: "Driver Licence Number", upper: true, value: d.driverNo, onChange: (v) => edit((x) => {
              x.driverNo = v;
            }) }),
            jsx(EditField, { label: "Driver Licence Expiry", type: "date", value: d.driverExpiry, onChange: (v) => edit((x) => {
              x.driverExpiry = v;
            }) }),
            jsx(EditField, { label: "Truck Licence Class", upper: true, value: d.truckClass, onChange: (v) => edit((x) => {
              x.truckClass = v;
            }) }),
            jsx(EditField, { label: "Truck Licence Number", upper: true, value: d.truckNo, onChange: (v) => edit((x) => {
              x.truckNo = v;
            }) }),
            jsx(EditField, { label: "Truck Licence Expiry", type: "date", value: d.truckExpiry, onChange: (v) => edit((x) => {
              x.truckExpiry = v;
            }) }),
            jsx(EditField, { label: "Forklift Licence Number", upper: true, value: d.forkliftNo, onChange: (v) => edit((x) => {
              x.forkliftNo = v;
            }) }),
            jsx(EditField, { label: "Forklift Expiry", type: "date", value: d.forkliftExpiry, onChange: (v) => edit((x) => {
              x.forkliftExpiry = v;
            }) }),
            jsx(EditField, { label: "Excavator Licence Number", upper: true, value: d.excavatorNo, onChange: (v) => edit((x) => {
              x.excavatorNo = v;
            }) }),
            jsx(EditField, { label: "Excavator Expiry", type: "date", value: d.excavatorExpiry, onChange: (v) => edit((x) => {
              x.excavatorExpiry = v;
            }) })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffQuals",
          title: "Registrations",
          view: jsxs(ViewCard, { children: [
            staffTextRow("Plumbing Registration Number", p.plumbRegNo, true, true, up("plumbReg", "Plumbing Registration")),
            staffExpiryRow("Plumbing Registration Expiry", p.plumbRegExpiry)
          ] }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            jsx(EditField, { label: "Plumbing Registration Number", upper: true, value: d.plumbRegNo, onChange: (v) => edit((x) => {
              x.plumbRegNo = v;
            }) }),
            jsx(EditField, { label: "Plumbing Registration Expiry", type: "date", value: d.plumbRegExpiry, onChange: (v) => edit((x) => {
              x.plumbRegExpiry = v;
            }) })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffTraining",
          title: "Training",
          view: jsx(ViewCard, { children: p.training.length ? p.training.map((t, i) => trainingRow(t, i, i === 0, canEdit ? () => pickFile((f) => onChange({ ...p, [`train${i}Copy`]: f.name })) : void 0, p[`train${i}Copy`])) : jsx(InfoRow, { compact: true, first: true, label: "Training", value: NOT_RECORDED }) }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            d.training.map((t, i) => jsxs(
              "div",
              {
                style: { display: "flex", flexDirection: "column", gap: 10, paddingTop: i === 0 ? 0 : 14, borderTop: i === 0 ? "none" : `1px solid ${C.line}` },
                children: [
                  jsx(EditField, { label: "Training Name", aria: `Training ${i + 1} name`, value: t.name, onChange: (v) => edit((x) => {
                    x.training[i].name = v;
                  }) }),
                  jsx(EditField, { label: "Date Completed", type: "date", aria: `Training ${i + 1} date completed`, value: t.completed, onChange: (v) => edit((x) => {
                    x.training[i].completed = v;
                  }) }),
                  jsx(EditField, { label: "Expiry (If Any)", type: "date", aria: `Training ${i + 1} expiry`, value: t.expiry, onChange: (v) => edit((x) => {
                    x.training[i].expiry = v;
                  }) }),
                  d.training.length > 1 && jsx(SmallButton, { ariaLabel: `Remove training ${i + 1}`, onClick: () => edit((x) => {
                    x.training.splice(i, 1);
                  }), children: "Remove" })
                ]
              },
              i
            )),
            jsx(SmallButton, { ariaLabel: "Add another training", onClick: () => edit((x) => {
              x.training.push({ name: "", completed: "", expiry: "" });
            }), children: "Add Another Training" })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffLinks",
          title: "Links",
          view: p.links.length ? jsx(ViewCard, { children: p.links.map((l, i) => jsx(InfoRow, { compact: true, first: i === 0, label: l.label, value: "Open", kind: "link", href: l.url }, i)) }) : jsx(ViewCard, { children: jsx(InfoRow, { compact: true, first: true, label: "Links", value: NOT_RECORDED }) }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            d.links.map((l, i) => jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  paddingTop: i === 0 ? 0 : 14,
                  borderTop: i === 0 ? "none" : `1px solid ${C.line}`
                },
                children: [
                  jsx(
                    EditField,
                    {
                      label: "Link Name",
                      aria: `Link ${i + 1} name`,
                      value: l.label,
                      onChange: (v) => edit((x) => {
                        x.links[i].label = v;
                      })
                    }
                  ),
                  jsx(
                    EditField,
                    {
                      label: "Link URL",
                      aria: `Link ${i + 1} URL`,
                      value: l.url,
                      onChange: (v) => edit((x) => {
                        x.links[i].url = v;
                      })
                    }
                  ),
                  d.links.length > 1 && jsx(
                    SmallButton,
                    {
                      danger: true,
                      ariaLabel: `Remove link ${i + 1}`,
                      onClick: () => edit((x) => {
                        x.links.splice(i, 1);
                      }),
                      children: "Remove"
                    }
                  )
                ]
              },
              i
            )),
            jsx(
              SmallButton,
              {
                ariaLabel: "Add another link",
                onClick: () => edit((x) => {
                  x.links.push({ label: "", url: "" });
                }),
                children: "Add Another Link"
              }
            )
          ] })
        }
      )
    ] })
  ] });
}

function NotesRow({ text, first }) {
  return jsx(InfoRow, { first, label: "Notes", value: text });
}

function ListSearch({ query, setQuery, noun }) {
  return jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, height: 48, border: `1px solid ${C.field}`, backgroundColor: C.white, padding: "0 15px", boxSizing: "border-box", borderRadius: CARD_RADIUS }, children: [
    jsx(Search, { strokeWidth: ICON.stroke, size: ICON.size, color: ICON.accent }),
    jsx("input", { value: query, onChange: (e) => setQuery(e.target.value), placeholder: `Search ${noun}`, "aria-label": `Search ${noun}`, style: { flexGrow: 1, border: 0, outline: "none", backgroundColor: "transparent", fontFamily: FONT, fontSize: TYPE.input, color: C.text } })
  ] });
}

function NewPartnerPopup({ supplier, onSave, onCancel }) {
  const [d, setD] = useState({ name: "", phone: "", website: "", address: "", account: "", username: "", password: "" });
  const set = (k) => (v) => setD((x) => ({ ...x, [k]: v }));
  const ok = d.name.trim() !== "" && d.username.trim() !== "" && d.password.trim() !== "";
  return jsx(DialogFrame, { buttons: [{ label: "Cancel", onClick: onCancel }, { label: "Save", disabled: !ok, onClick: () => onSave({ ...d, name: d.name.trim(), username: d.username.trim(), kind: supplier ? "supplier" : "" }) }], children: [
    jsx("div", { style: DIALOG.title, children: supplier ? "New Supplier" : "New Partner" }),
    jsx(EditField, { label: "Name", value: d.name, onChange: set("name") }),
    jsx(EditField, { label: "Phone", value: d.phone, onChange: set("phone") }),
    jsx(EditField, { label: "Website", value: d.website, onChange: set("website") }),
    jsx(AddressField, { label: "Address", value: d.address, onChange: set("address") }),
    jsx(EditField, { label: "Account Number", value: d.account, onChange: set("account") }),
    jsx(EditField, { label: "Username", value: d.username, onChange: set("username") }),
    jsx(EditField, { secret: true, label: "Password", value: d.password, onChange: set("password") })
  ] });
}

function PartnerList({ partners, onPick, onBack, supplier, canAdd, onAdd }) {
  const [query, setQuery] = useState("");
  const [adding, setAdding] = useState(false);
  const q = query.trim().toLowerCase();
  const shown = [...partners].filter((x) => (x.kind === "supplier") === !!supplier).sort((a, b) => a.name.localeCompare(b.name, "en-AU", { sensitivity: "base" })).filter((x) => !q || Object.values(x).filter((v) => typeof v === "string").join(" ").toLowerCase().includes(q));
  return jsxs("div", { style: SCREEN_COL, children: [
    jsx(TopBar, { title: supplier ? "Suppliers" : "Business Partners", onBack }),
    jsxs("div", { style: { padding: "16px 16px 12px", flexShrink: 0, display: "flex", gap: 10, alignItems: "center" }, children: [
      jsx("div", { style: { flexGrow: 1, minWidth: 0 }, children: jsx(ListSearch, { query, setQuery, noun: supplier ? "Suppliers" : "Partners" }) }),
      canAdd && jsx("button", { type: "button", "aria-label": supplier ? "Add supplier" : "Add partner", onClick: () => setAdding(true), style: { width: 48, height: 48, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${C.field}`, backgroundColor: C.white, borderRadius: CARD_RADIUS, padding: 0, cursor: "pointer" }, children: jsx(BsPlusSquare, { size: ICON.size }) })
    ] }),
    adding && jsx(NewPartnerPopup, { supplier: !!supplier, onCancel: () => setAdding(false), onSave: (rec) => { setAdding(false); onAdd(rec); } }),
    jsxs("div", { style: { padding: "0 16px 32px", flexGrow: 1, minHeight: 0, overflowY: "auto", overflowX: "hidden", overscrollBehaviorX: "none", touchAction: "pan-y", scrollSnapType: "y mandatory", scrollPaddingTop: 0 }, children: [q && shown.length === 0 ? jsx("div", { style: { fontFamily: FONT, fontSize: TYPE.body, color: C.text }, children: "No Matches" }) : jsx("div", { style: joinedCard, children: shown.map((p, i) => jsxs(
      "button",
      {
        "aria-label": `Open ${p.name}`,
        onClick: () => onPick(p.id),
        style: { ...rowOf(i === 0), cursor: "pointer", scrollSnapAlign: "start" },
        children: [
          jsx(
            "span",
            {
              style: {
                flexGrow: 1,
                minWidth: 0,
                fontSize: TYPE.body,
                fontWeight: CARD_TEXT.weight,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis"
              },
              children: p.name
            }
          ),
          jsx(ChevronsRight, { strokeWidth: ICON.stroke, size: ICON.size, style: { flexShrink: 0 } })
        ]
      },
      p.id
    )) }) ] })
  ] });
}

function PartnerDetail({ partner, canEdit, onChange, onDelete, onBack }) {
  const [editingId, setEditingId] = useState(null);
  const [confirmDel, setConfirmDel] = useState(false);
  const common = { company: partner, canEdit, editingId, setEditingId, onChange, divider: true };
  const p = partner;
  const rows = [];
  const first = () => rows.length === 0;
  if (p.website)
    rows.push(
      jsx(
        InfoRow,
        {
          compact: true,
          first: first(),
          label: "Website",
          value: p.website.replace(/^https?:\/\//, "").replace(/\/$/, ""),
          kind: "link",
          href: /^https?:/.test(p.website) ? p.website : `https://${p.website}`
        },
        "w"
      )
    );
  if (p.email) rows.push(jsx(InfoRow, { compact: true, first: first(), label: "Email", value: p.email, kind: "copy" }, "e"));
  if (p.phone)
    rows.push(
      jsx(InfoRow, { compact: true, first: first(), label: "Phone", value: p.phone, kind: "call", href: `tel:${p.phone.replace(/[^0-9+]/g, "")}` }, "ph")
    );
  if (p.address) rows.push(jsx(InfoRow, { compact: true, first: first(), label: "Home Address", value: p.address, kind: "map", href: mapsHref(p.address) }, "ad"));
  if (p.account) rows.push(jsx(InfoRow, { compact: true, first: first(), label: "Account Number", value: p.account, kind: "copy" }, "a"));
  if (p.username) rows.push(jsx(InfoRow, { compact: true, first: first(), label: "Username", value: p.username, kind: "copy" }, "u"));
  if (p.password) rows.push(jsx(SecretRow, { first: first(), label: "Password", value: p.password }, "p"));
  if (p.notes) rows.push(jsx(NotesRow, { first: first(), text: p.notes }, "n"));
  if (rows.length === 0) rows.push(jsx(InfoRow, { compact: true, first: true, label: "Details", value: NOT_RECORDED }, "n"));
  return jsxs("div", { children: [
    jsx(TopBar, { title: p.name, onBack }),
    jsx("div", { style: PAGE_BODY, children: jsx(
      Section,
      {
        ...common,
        id: "partnerAccount",
        title: "Account",
        view: jsx(ViewCard, { children: rows }),
        renderEdit: (d, edit) => jsxs(Fragment, { children: [
          jsx(EditField, { label: "Name", value: d.name, onChange: (v) => edit((x) => {
            x.name = v;
          }) }),
          jsx(EditField, { label: "Website", value: d.website, onChange: (v) => edit((x) => {
            x.website = v;
          }) }),
          jsx(EditField, { label: "Email", value: d.email, onChange: (v) => edit((x) => {
            x.email = v;
          }) }),
          jsx(EditField, { label: "Phone", value: d.phone, onChange: (v) => edit((x) => {
            x.phone = v;
          }) }),
          jsx(AddressField, { label: "Address", value: d.address || "", onChange: (v) => edit((x) => {
            x.address = v;
          }) }),
          jsx(EditField, { label: "Account Number", value: d.account, onChange: (v) => edit((x) => {
            x.account = v;
          }) }),
          jsx(EditField, { label: "Username", value: d.username, onChange: (v) => edit((x) => {
            x.username = v;
          }) }),
          jsx(EditField, { secret: true, label: "Password", value: d.password, onChange: (v) => edit((x) => {
            x.password = v;
          }) }),
          jsx("div", { style: { padding: "12px 0" }, children: jsx(EditField, { multiline: true, label: "Notes", value: d.notes, onChange: (v) => edit((x) => {
            x.notes = v;
          }) }) }),
          jsx("div", { style: { padding: "12px 0" }, children: jsx(ActionRow, { buttons: [{ label: "Delete", aria: `Delete ${p.name}`, onClick: () => setConfirmDel(true) }] }) })
        ] })
      }
    ) }),
    confirmDel && jsx("div", { style: { position: "fixed", inset: 0, zIndex: 60 }, children: jsxs(DialogFrame, { buttons: [{ label: "Cancel", onClick: () => setConfirmDel(false) }, { label: "Delete", onClick: () => { setConfirmDel(false); onDelete(p.id); } }], children: [
      jsx("div", { style: { fontSize: TYPE.heading, fontWeight: WEIGHT.bold, color: C.text }, children: p.kind === "supplier" ? "Delete Supplier" : "Delete Partner" }),
      jsx("div", { style: { fontSize: TYPE.body, fontWeight: CARD_TEXT.weight, color: C.text, lineHeight: 1.4 }, children: `Delete ${p.name}? This removes it for everyone and cannot be undone.` })
    ] }) })
  ] });
}

// Assess. Probationary and annual assessments, filled in by Access1 and above on the desktop. Ratings are tick boxes 1 to 5 under each criterion; area averages and the overall score are worked out as the boxes are ticked, and the Worker works them out again when the assessment is saved.
var ASSESS_SCALE = ["Does Not Meet Expectations", "Below Expectations", "Meets Expectations", "Above Expectations", "Well Above Expectations"];
var ASSESS_AREAS = [
  { id: "a", title: "Technical skill and quality of work", sub: "Plumbers and apprentices. Apprentices are rated against their year level.", items: ["Work complies with the plumbing code and regulations", "Hot water installations to code, including clearances and tempering", "Clearances from windows, doors and fixings correct", "Insulation, fixings and finish are complete", "Reads plans and job scope and works to them", "Rework or defects found on inspection, number and seriousness", "Understands the stage: rough in, fit off, appliances"] },
  { id: "b", title: "Speed and efficiency", sub: "Use the Labour report to compare hours with other jobs of the same stage and crew size.", items: ["Labour hours against other jobs of the same stage and crew size", "Starts on time, on site when expected", "Finishes the stage within the allocated hours", "Plans materials, avoids unnecessary trips", "Time between jobs used well"] },
  { id: "c", title: "Leadership, initiative and attitude", sub: "Apprentices: rate taking direction and learning. Plumbers: rate leading and solving.", items: ["Solves problems before calling the office or supervisor", "Takes charge of the job and directs the apprentice (plumbers)", "Takes direction, asks good questions, learns from feedback (apprentices)", "Takes responsibility, does not blame others", "Reliable, attendance and punctuality", "Communication with supervisor, builders and the team"] },
  { id: "d", title: "Paperwork, notes and site care", sub: "", items: ["Job notes and photos completed in AroFlo", "Timesheets accurate and submitted on time", "Site left clean and tidy", "Vehicle and tools looked after", "Safety: PPE, SWMS and site rules followed"] }
];
var ASSESS_MATCH = [["yes", "Yes"], ["partly", "Partly"], ["no", "No"]];
var ASSESS_OUTCOME = [["current", "Confirmed on current terms"], ["new", "Confirmed on a new contract and rate, with a development plan and review"], ["not", "Not confirmed"]];

function AssessScreen({ onBack }) {
  const desk = useDesktop();
  const [people, setPeople] = useState(null);
  const [personKey, setPersonKey] = useState("");
  const [atype, setAtype] = useState("");
  const [adate, setAdate] = useState(todayISO());
  const [ratings, setRatings] = useState({});
  const [notes, setNotes] = useState({});
  const [match, setMatch] = useState("");
  const [outcome, setOutcome] = useState("");
  const [locked, setLocked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const dmy = (d) => (d && /^\d{4}-\d{2}-\d{2}/.test(d) ? d.slice(8, 10) + "." + d.slice(5, 7) + "." + d.slice(0, 4) : d || "");
  const loadPeople = () => profileApi("/api/assess/people").then((r) => setPeople(r && r.ok ? r.people : []), () => setPeople([]));
  useEffect(() => { loadPeople(); }, []);
  const who = people && people.find((p) => p.key === personKey);
  const r2 = (n) => Math.round(n * 100) / 100;
  const areaAvg = (a) => { const v = a.items.map((_, i) => ratings[a.id + (i + 1)]).filter(Boolean); return v.length ? r2(v.reduce((t, x) => t + x, 0) / v.length) : null; };
  const avgs = ASSESS_AREAS.map(areaAvg);
  const got = avgs.filter((x) => x !== null);
  const overall = got.length ? r2(got.reduce((t, x) => t + x, 0) / got.length) : null;
  const band = overall === null ? "" : ASSESS_SCALE[Math.min(5, Math.max(1, Math.round(overall))) - 1];
  const fresh = () => { setRatings({}); setNotes({}); setMatch(""); setOutcome(""); setLocked(false); setMsg(""); setAtype(""); setAdate(todayISO()); };
  const pickPerson = (k) => { setPersonKey(k); fresh(); };
  const setNote = (k, v) => setNotes((n) => ({ ...n, [k]: v }));
  const tick = (key, v) => { if (locked) return; setMsg(""); setRatings((r) => { const n = { ...r }; if (n[key] === v) delete n[key]; else n[key] = v; return n; }); };
  const save = async () => {
    if (busy || locked) return;
    if (!who) { setMsg("Choose the employee"); return; }
    if (!atype) { setMsg("Choose the assessment type"); return; }
    if (!Object.keys(ratings).length) { setMsg("Tick at least one rating"); return; }
    setBusy(true);
    try {
      const r = await profileApi("/api/assess/save", { method: "POST", body: JSON.stringify({ personKey: who.key, personName: who.name, atype, adate, ratings, notes: { ...notes, match, outcome } }) });
      if (r && r.ok) { setMsg("Saved"); setLocked(true); } else setMsg((r && r.error) || "That did not save, try again");
    } catch (e) { setMsg("That did not save, try again"); }
    setBusy(false);
  };
  const fieldBox = { position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, height: 52, borderRadius: 7, padding: "0 18px", backgroundColor: RXD.pale, color: RXD.blue, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, boxSizing: "border-box" };
  const selectStyle = { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer", fontSize: 16 };
  const lab = (t) => jsx(RxDLabel, { color: RXD.grey, children: t });
  const taStyle = { width: "100%", boxSizing: "border-box", marginTop: 6, border: 0, borderRadius: 7, backgroundColor: RXD.pale, padding: 12, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, color: RXD.ink, resize: "vertical" };
  const tickBox = (on, text, onClick, key) => jsxs("button", { key, type: "button", onClick, disabled: locked, "aria-pressed": on, style: { display: "inline-flex", alignItems: "center", gap: 8, border: 0, background: "transparent", padding: "6px 14px 6px 0", cursor: locked ? "default" : "pointer", fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, color: RXD.ink }, children: [
    jsx("span", { style: { width: 22, height: 22, borderRadius: 4, boxSizing: "border-box", border: `2px solid ${RXD.blue}`, backgroundColor: on ? RXD.orange : RXD.white, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }, children: on ? jsx(BsCheck, { size: 18, color: RXD.white }) : null }),
    jsx("span", { children: text })
  ] });
  const areaCard = (a, ai) => jsxs(RxDCard, { headline: `*${a.id.toUpperCase()}*\u00a0\u00a0\u00a0${a.title}`, children: [
    ...a.items.map((it, i) => { const key = a.id + (i + 1); return jsxs("div", { style: { padding: `${RXD_GAP}px 0`, borderTop: i === 0 ? 0 : `1px solid ${RXD.pale}` }, children: [
      jsx("div", { style: { fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 15, color: RXD.ink, lineHeight: 1.3 }, children: it }),
      jsx("div", { style: { display: "flex", flexWrap: "wrap", marginTop: 8 }, children: [1, 2, 3, 4, 5].map((v) => tickBox(ratings[key] === v, String(v), () => tick(key, v), v)) })
    ] }, key); }),
    jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: `${RXD_GAP}px 0 0`, borderTop: `2px solid ${RXD.pale}` }, children: [
      jsx("span", { style: { fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 15, color: RXD.ink }, children: "Area average" }),
      jsx("span", { style: { fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 18, color: RXD.orange }, children: avgs[ai] === null ? "\u00a0" : avgs[ai].toFixed(2) })
    ] }),
    jsxs("div", { style: { marginTop: 12 }, children: [lab("Evidence and comments: date, job number, address, what happened"), jsx("textarea", { "aria-label": "Area " + a.id.toUpperCase() + " " + a.title + " evidence", rows: 4, value: notes["e" + a.id] || "", readOnly: locked, onChange: (e) => setNote("e" + a.id, e.target.value), style: taStyle })] })
  ] }, a.id);
  const outer = { maxWidth: 720, margin: "0 auto", width: "100%", boxSizing: "border-box", padding: "16px 16px 40px", display: "flex", flexDirection: "column", gap: RXD_GAP };
  const twoCol = { display: "flex", flexDirection: "column", gap: RXD_GAP };
  return jsxs("div", { children: [
    jsx(TopBar, { title: "Assess", onBack }),
    jsxs("div", { style: outer, children: [
      jsx(RxDCard, { label: "Staff assessment", headline: "Who is being *Assessed*", children: jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: RXD_GAP, marginTop: 6 }, children: [
        jsxs("div", { children: [lab("Employee"), jsx("div", { style: { marginTop: 6 }, children: jsxs("div", { style: fieldBox, children: [
          jsx("span", { children: who ? who.name : people === null ? "Loading" : "Choose a person" }),
          jsx("select", { "aria-label": "Employee", value: personKey, onChange: (e) => pickPerson(e.target.value), style: selectStyle, children: [jsx("option", { value: "", children: "Choose a person" }, "none"), ...(people || []).map((p) => jsx("option", { value: p.key, children: p.name }, p.key))] })
        ] }) })] }),
        jsxs("div", { children: [lab("Assessment type"), jsx("div", { style: { marginTop: 6 }, children: jsxs("div", { style: fieldBox, children: [
          jsx("span", { children: atype === "probationary" ? "Probationary" : atype === "annual" ? "Annual" : "Choose a type" }),
          jsx("select", { "aria-label": "Assessment type", value: atype, disabled: locked, onChange: (e) => { setAtype(e.target.value); setMsg(""); }, style: selectStyle, children: [jsx("option", { value: "", children: "Choose a type" }, "none"), jsx("option", { value: "probationary", children: "Probationary" }, "p"), jsx("option", { value: "annual", children: "Annual" }, "a")] })
        ] }) })] }),
        jsxs("div", { children: [lab("Date of assessment"), jsx("div", { style: { marginTop: 6 }, children: jsx("div", { style: fieldBox, children: jsx("input", { type: "date", "aria-label": "Date of assessment", value: adate, disabled: locked, onChange: (e) => setAdate(e.target.value), style: { flex: "1 1 auto", minWidth: 0, height: 28, lineHeight: "28px", border: 0, padding: 0, margin: 0, background: "transparent", outline: "none", fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, color: RXD.blue, WebkitAppearance: "none", appearance: "none" } }) }) })] }),
        jsxs("div", { children: [lab("Assessed by"), jsx("div", { style: { marginTop: 6 }, children: jsx("div", { style: fieldBox, children: jsx("span", { children: SIGNED_IN_AS || "" }) }) })] })
      ] }) }),
      jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: RXD_GAP }, children: ASSESS_SCALE.map((t, i) => jsxs(RxDCard, { pad: `${RXD_GAP}px 8px`, children: jsxs("div", { style: { textAlign: "center" }, children: [jsx("div", { style: { fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 28, color: RXD.orange, lineHeight: 1 }, children: i + 1 }), jsxs("div", { style: { marginTop: 8, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: desk ? 13 : 11, color: RXD.ink, lineHeight: 1.3 }, children: [jsx("div", { children: t.replace(" Expectations", "") }), desk ? jsx("div", { children: "Expectations" }) : null] })] }) }, i)) }),
      jsx("div", { style: twoCol, children: [ASSESS_AREAS[0], ASSESS_AREAS[1]].map((a) => areaCard(a, ASSESS_AREAS.indexOf(a))) }),
      jsx("div", { style: twoCol, children: [ASSESS_AREAS[2], ASSESS_AREAS[3]].map((a) => areaCard(a, ASSESS_AREAS.indexOf(a))) }),
      jsxs(RxDCard, { dark: true, label: "Result", headline: "The *Score*", children: [
        jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: RXD_GAP, marginTop: 6 }, children: [...ASSESS_AREAS.map((a, i) => [a.id.toUpperCase(), avgs[i]]), ["Overall", overall]].map(([k, v]) => jsxs("div", { key: k, style: { fontFamily: ALLER_FONT, fontWeight: 400, color: RXD.white }, children: [jsx("div", { style: { fontSize: 12, color: RXD.pale }, children: k }), jsx("div", { style: { fontSize: 26, marginTop: 4, color: k === "Overall" ? RXD.orange : RXD.white }, children: v === null ? "\u00a0" : v.toFixed(2) })] })) }),
        band && jsx("div", { style: { marginTop: RXD_GAP, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, color: RXD.white }, children: `Nearest rating: ${Math.round(overall)}. ${band}` })
      ] }),
      jsxs(RxDCard, { label: "Outcome", headline: "The *Outcome*", children: [
        jsxs("div", { style: { marginTop: 6 }, children: [lab("Does the level of work match the current rate?"), jsx("div", { style: { display: "flex", flexWrap: "wrap", marginTop: 8 }, children: ASSESS_MATCH.map(([v, t]) => tickBox(match === v, t, () => { if (!locked) setMatch(match === v ? "" : v); }, v)) })] }),
        jsxs("div", { style: { marginTop: RXD_GAP }, children: [lab("Recommended outcome"), jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: 8 }, children: ASSESS_OUTCOME.map(([v, t]) => tickBox(outcome === v, t, () => { if (!locked) setOutcome(outcome === v ? "" : v); }, v)) })] }),
        jsx("div", { style: twoCol, children: [["strengths", "Strengths"], ["gaps", "Gaps to work on, top three"]].map(([k, t]) => jsxs("div", { style: { marginTop: RXD_GAP }, children: [lab(t), jsx("textarea", { "aria-label": t, rows: 4, value: notes[k] || "", readOnly: locked, onChange: (e) => setNote(k, e.target.value), style: taStyle })] }, k)) }),
        jsxs("div", { style: { marginTop: RXD_GAP }, children: [lab("Employee comments on the last six months"), jsx("textarea", { "aria-label": "Employee comments", rows: 4, value: notes.employee || "", readOnly: locked, onChange: (e) => setNote("employee", e.target.value), style: taStyle })] })
      ] }),
      msg ? jsx("div", { style: { fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, color: msg === "Saved" ? RXD.spareGreen : DANGER_RED }, children: msg }) : null,
      locked ? jsx(ActionRow, { buttons: [{ label: "New Assessment", aria: "Start a new assessment", onClick: () => fresh() }] }) : jsx(RxDCard, { label: "Complete Assessment", headline: "Ready to *Submit*", ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: save, disabled: busy, aria: "Complete Assessment" }) })
    ] })
  ] });
}

function BusinessHome({ onPick, onBack, attention }) {
  const bizEls = [...BUSINESS_ROW_TILES.map((t) => jsx(MenuTile, { label: t.label, onClick: () => onPick(t.id), aria: t.label }, t.id)), jsx(MenuTile, { tid: "staff", label: "DFP Team", Icon: BsPeopleFill, oneLine: true, onClick: () => onPick("staff"), aria: "DFP Team" }, "staff"), ...(hasAccess("Access1") ? [jsx(MenuTile, { label: "Assess", onClick: () => onPick("assess"), aria: "Assess staff" }, "assess")] : [])];
  const reqEls = [jsx(MenuTile, { label: "Requests", onClick: () => onPick("teamrequests"), aria: "Team Requests", badge: attention, badgeAria: `${attention} waiting` }, "teamrequests"), ...(hasAccess("Access1") ? [jsx(MenuTile, { label: "Labour", onClick: () => onPick("labourreport"), aria: "Labour report" }, "labourreport"), ...PEOPLE_CULTURE_TILES.filter((t) => t.id === "accessadmin" || t.id === "sendnotice" || t.id === "incentives").map((t) => jsx(MenuTile, { tid: t.id, label: t.label, Icon: t.Icon, onClick: () => onPick(t.id), aria: t.label }, t.id))] : [])];
  const padC = `${RXD_GAP}px 12px ${RXD_GAP}px`;
  return jsx(RxDAccentCtx.Provider, { value: RXD_BIZ_ACCENT, children: jsxs(RxDPage, { onBack, home: true, headline: "The Boardroom\n*Home* Screen", children: [
    jsxs("div", { style: { display: "flex", gap: 8, alignItems: "stretch" }, children: [
      jsx("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex" }, children: jsx(RxDCard, { label: "Company", headline: "The *Business*", align: "left", pad: padC, children: jsx(RxDGrid, { cols: 2, quiet: true, children: bizEls }) }) }),
      jsx("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex" }, children: jsx(RxDCard, { dark: true, accentColor: "#D8D8D5", label: "Team", headline: "Team *Requests*", align: "right", pad: padC, children: jsx(RxDGrid, { onGreen: true, cols: 2, quiet: true, children: reqEls }) }) })
    ] })
  ] }) });
}

// Supplier branch contacts for the Operations quick contacts. Branch details as shown on shop.samios.net.au.
var SUPPLIER_BRANCHES = {
  samios: { title: "Samios Plumbing Supplies", branches: [
    { name: "Airport West", address: "77E Mathews Avenue, Airport West VIC 3042", email: "airportwest@samios.net.au", phone: "03 8582 1812" },
    { name: "Geelong", address: "157 Fyans Street, South Geelong VIC 3220", email: "geelong@samios.net.au", phone: "03 5278 7100" },
    { name: "Ballarat", address: "133A Learmonth Street, Ballarat VIC 3350", email: "ballarat@samios.net.au", phone: "03 4318 6324" }
  ] },
  harris: { title: "Harris", branches: [
    { name: "Melton", address: "19 Harrison Court, Melton VIC 3337", email: "melton@harristps.com.au", phone: "03 9746 6755" },
    { name: "Hoppers Crossing", address: "21 Horne Street, Hoppers Crossing VIC 3029", email: "hopperscrossing@harristps.com.au", phone: "03 8360 9500" }
  ] }
};

function SupplierScreen({ supplier, onBack }) {
  const sup = SUPPLIER_BRANCHES[supplier] || { title: "Supplier", branches: [] };
  const [open, setOpen] = useState(null);
  const tel = (v) => `tel:${String(v).replace(/[^0-9+]/g, "")}`;
  const col = { display: "flex", flexDirection: "column", gap: RXD_GAP };
  const list = [...sup.branches].sort((a, b) => a.name.localeCompare(b.name));
  return jsxs(RxDPage, { onBack, headline: "Quick\n*Contacts*", children: [
    jsx(RxDCard, { dark: true, strip: RXD.orange, noRule: true, label: "Supplier", headline: RxDSplitHead(sup.title) }, "top"),
    ...list.map((b) => open === b.name ? jsx(RxDCard, { label: sup.title, headline: RxDSplitHead(b.name), onClick: () => setOpen(null), children: jsxs("div", { style: col, onClick: (e) => e.stopPropagation(), children: [
      b.address ? jsx(RxDFRow, { first: true, label: "Address", value: b.address, kind: "map", href: mapsHref(b.address) }, "a") : jsx(RxDFRow, { first: true, label: "Address", value: NOT_RECORDED }, "a"),
      b.email ? jsx(RxDFRow, { label: "Email", value: b.email, kind: "email", href: `mailto:${b.email}` }, "e") : jsx(RxDFRow, { label: "Email", value: NOT_RECORDED }, "e"),
      b.phone ? jsx(RxDFRow, { label: "Phone Number", value: b.phone, kind: "call", href: tel(b.phone) }, "p") : jsx(RxDFRow, { label: "Phone Number", value: NOT_RECORDED }, "p")
    ] }) }, b.name) : jsx(RxDCard, { label: sup.title, headline: RxDSplitHead(b.name), noRule: true, onClick: () => setOpen(b.name) }, b.name))
  ] });
}


// ---- Screens moved from the old Workplace Culture file: Team Requests, Leave, PPE Orders, Team Changes inbox, Incentives, Games, policy PDF viewer. ----




// Reads the policy file into memory. Live it comes from the Worker with the person's sign in, in the preview it is the placeholder PDF.
async function fetchPolicyPdf(policy) {
  try {
    if (PREVIEW_BYPASS_AUTH) return await (await fetch(policyPdfUrl(policy.title))).arrayBuffer();
    return await (await polFetch(`/api/policies/${encodeURIComponent(policy.id)}/file`)).arrayBuffer();
  } catch (e) {
    throw new Error("Could not open that policy. Try again.");
  }
}

function PdfViewerScreen({ title, data, onBack, what = "Policy", onRead }) {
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
  const [asking, setAsking] = useState(false);
  const host = useRef(null);
  const endRef = useRef(null);
  const [atEnd, setAtEnd] = useState(false);
  const [note, setNote] = useState("");
  const [width, setWidth] = useState(() => typeof window !== "undefined" ? window.innerWidth : 360);
  const [zoom, setZoom] = useState(1);
  const deskView = width > 700;
  const fitW = deskView ? Math.max(320, Math.round(Math.min(width * 0.7, (window.innerHeight - 110) * 0.7071))) : 0;
  const [state, setState] = useState({ status: "loading", pages: 0, done: 0 });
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
    let doc = null;
    (async () => {
      try {
        const pdfjs = await loadPdfJs();
        doc = await pdfjs.getDocument({ data: new Uint8Array(data.slice(0)) }).promise;
        if (!alive) return;
        setState({ status: "ok", pages: doc.numPages, done: 0 });
        const box = host.current;
        if (box) box.innerHTML = "";
        const w = Math.max(240, box ? box.clientWidth : 360);
        const dpr = Math.min(window.devicePixelRatio || 1, 3);
        for (let n = 1; n <= doc.numPages && alive; n++) {
          const page = await doc.getPage(n);
          const base = page.getViewport({ scale: 1 });
          const view = page.getViewport({ scale: w / base.width * dpr });
          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(view.width);
          canvas.height = Math.floor(view.height);
          canvas.style.cssText = "width:100%;height:auto;display:block;background:#ffffff;border-radius:7px;box-shadow:0 1px 4px rgba(0,0,0,0.25);margin-bottom:12px";
          canvas.setAttribute("aria-label", `Page ${n} of ${doc.numPages}`);
          await page.render({ canvasContext: canvas.getContext("2d"), viewport: view }).promise;
          if (!alive) return;
          if (box) box.appendChild(canvas);
          setState({ status: "ok", pages: doc.numPages, done: n });
        }
      } catch (e) {
        console.error("Document viewer failed", e);
        if (alive) setState({ status: "failed", pages: 0, done: 0 });
      }
    })();
    return () => {
      alive = false;
      try { if (doc) doc.destroy(); } catch (e) { /* already gone */ }
    };
  }, [width, zoom]);
  // The Acknowledge button only shows once the last page has been scrolled into view.
  useEffect(() => {
    if (!onRead || state.status !== "ok" || !state.pages || state.done !== state.pages || !endRef.current || typeof IntersectionObserver === "undefined") return void 0;
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) setAtEnd(true); }, { threshold: 0 });
    io.observe(endRef.current);
    return () => io.disconnect();
  }, [state.done, state.pages, state.status]);
  const download = async () => {
    setNote("");
    const r = await savePayslipPdf(new Blob([data], { type: "application/pdf" }), `${String(title || "Document").replace(/\.pdf$/i, "")}.pdf`);
    if (r === "saved") setNote("Saved to your downloads.");
  };
  return jsxs("div", { role: "dialog", "aria-modal": "true", style: { position: deskView ? "absolute" : "fixed", inset: 0, zIndex: deskView ? 5 : 1000, display: "flex", flexDirection: "column", backgroundColor: "rgba(216,216,213,0.35)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }, children: [
    jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "calc(env(safe-area-inset-top) + 12px) calc(env(safe-area-inset-right) + 16px) 12px calc(env(safe-area-inset-left) + 16px)", flexShrink: 0, position: "relative", zIndex: 2 }, children: [
      jsx("button", { type: "button", onClick: onBack, "aria-label": "Back", style: { width: 36, height: 36, borderRadius: 7, border: 0, padding: 0, backgroundColor: RXD.blue, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }, children: jsx(L_ChevronLeft, { size: 18, strokeWidth: ICON.stroke, color: RXD.white }) }),
      jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        deskView ? jsx(RxDTpTile, { Icon: L_Minus, bg: RXD.ink, onClick: () => setZoom((z) => Math.max(0.5, Math.round((z - 0.25) * 100) / 100)), aria: "Zoom out" }) : null,
        deskView ? jsx("span", { style: { minWidth: 44, textAlign: "center", fontSize: 13, color: RXD.ink }, children: `${Math.round(zoom * 100)}%` }) : null,
        deskView ? jsx(RxDTpTile, { Icon: L_Plus, bg: RXD.ink, onClick: () => setZoom((z) => Math.min(3, Math.round((z + 0.25) * 100) / 100)), aria: "Zoom in" }) : null,
        jsx(RxDTpTile, { Icon: Download, bg: RXD.ink, onClick: download, aria: `Download ${title}` }),
        deskView ? jsx(RxDTpTile, { Icon: L_X, bg: RXD.ink, onClick: onBack, aria: "Close" }) : null
      ] })
    ] }),
    jsxs("div", { style: { flexGrow: 1, minHeight: 0, overflowY: "auto", overflowX: deskView ? "auto" : "hidden", padding: deskView ? `0 16px ${RXD_GAP}px` : `0 5% ${RXD_GAP}px`, display: "flex", flexDirection: "column", gap: RXD_GAP, touchAction: "pan-x pan-y pinch-zoom" }, children: [
      state.status === "loading" && jsx(RxDTpNote, { children: "Loading" }),
      state.status === "failed" && jsx(RxDTpNote, { red: true, children: `This ${what.toLowerCase()} could not be shown. Go back and try again.` }),
      jsx("div", { ref: host, "data-testid": "pdf-pages", style: deskView ? { width: Math.round(fitW * zoom), flexShrink: 0, margin: "0 auto" } : { width: "100%" } }),
      onRead ? jsx("div", { ref: endRef, "aria-hidden": "true", style: { height: 1 } }) : null,
      note && jsx(RxDTpNote, { children: note })
    ] }),
    onRead && atEnd ? jsx("div", { style: { flexShrink: 0, padding: `0 ${width > 700 ? "10%" : "5%"} calc(env(safe-area-inset-bottom) + 96px)`, position: "relative", zIndex: 2 }, children: jsx(RxDCard, { headline: "Ready to *Acknowledge*", ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: () => onRead(), aria: `Acknowledge ${what}` }) }) }) : null,

  ] });
}

// The global list card. One or two lines of text sit snug in a single (48) card, three or more lines go to the single and a half (72) card, never anything in between.
var LINE_PX = Math.round(TYPE.body * 1.2);

function LineCard({ children, right, style, onClick, ariaLabel }) {
  const inner = useRef(null);
  const [tall, setTall] = useState(false);
  useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const lines = Math.round(el.getBoundingClientRect().height / LINE_PX);
    setTall(lines > 2);
  });
  const Tag = onClick ? "button" : "div";
  return jsxs(Tag, { onClick, "aria-label": ariaLabel, style: { ...cardStyle, border: 0, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: tall ? CARD_HEIGHTS.oneAndHalf : CARD_HEIGHTS.single, boxSizing: "border-box", padding: "6px 16px", flexShrink: 0, fontFamily: FONT, textAlign: "left", color: C.text, width: "100%", cursor: onClick ? "pointer" : "default", ...style }, children: [
    jsx("div", { ref: inner, style: { flexGrow: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 0, fontSize: TYPE.body, lineHeight: 1.2 }, children }),
    right || null
  ] });
}

function inboxButtons(children) {
  const found = [];
  const walk = (c) => {
    if (!c) return;
    if (Array.isArray(c)) return c.forEach(walk);
    if (c.type === Fragment) return walk(c.props.children);
    if (c.type === SmallButton) found.push(c.props);
  };
  walk(children);
  const danger = found.filter((p) => p.danger);
  const rest = found.filter((p) => !p.danger);
  const main = rest.find((p) => !p.secondary);
  const others = rest.filter((p) => p !== main);
  const mk = (p, kind) => ({ label: p.children, kind, onClick: p.onClick, aria: p.ariaLabel, disabled: p.disabled });
  return [...danger.map((p) => mk(p, "danger")), ...others.map((p) => mk(p, "secondary")), ...main ? [mk(main, "primary")] : []];
}

function InboxRow({ title, sub, first, children }) {
  const buttons = inboxButtons(children);
  return jsxs("div", { style: { display: "flex", flexDirection: "column", gap: CARD_SPACE.gap }, children: [
    jsxs(LineCard, { children: [
      jsx("div", { style: { fontWeight: CARD_TEXT.weight }, children: title }),
      jsx("div", { style: { whiteSpace: "pre-wrap" }, children: sub })
    ] }),
    buttons.length > 0 && jsx(ActionRow, { buttons })
  ] });
}

function TeamRequests({ requests, setRequests, fleet, setFleet, staff, onProcessDetails, onProcessPpe, canEdit, onBack, onOpenRequest, onSeen, ppeOnly }) {
  const [procNote, setProcNote] = useState("");
  const [launch, setLaunch] = useState(null);
  useEffect(() => {
    let alive = true;
    launchStatus().then((l) => { if (alive) setLaunch(l); }, () => { if (alive) setLaunch(null); });
    return () => { alive = false; };
  }, []);
  // Only a director, and only until the go live lock is on. If the lock status cannot be read the button stays hidden.
  const canRemove = !!hasAccess("Access1") && !!launch && !launch.requestsLocked;
  const ppeStep = (r, status) => {
    setProcNote("");
    Promise.resolve(onProcessPpe(r, status)).catch((e) => setProcNote(`Could not update that PPE order. ${String(e && e.message || e).slice(0, 160)}`));
  };
  const processOne = (r) => {
    setProcNote("");
    Promise.resolve(onProcessDetails(r)).catch((e) => setProcNote(`Could not apply that change. ${String(e && e.message || e).slice(0, 160)}`));
  };
  const patch = (id, fn) => setRequests((list) => list.map((r) => r.id === id ? fn(r) : r));
  // Remove on a closed request. Details changes and PPE orders live in the database, so they are deleted there first and only leave the list once that worked. Everything else is held in the app only.
  const drop = (r) => {
    const gone = () => setRequests((list) => list.filter((x) => x.id !== r.id));
    setProcNote("");
    if (PREVIEW_BYPASS_AUTH) {
      if (r.kind === "ppe") ppeSim.orders = ppeSim.orders.filter((o) => o.id !== r.id);
      gone();
      return;
    }
    if (r.server && (r.kind === "detailschange" || r.kind === "ppe")) {
      const path = r.kind === "ppe" ? `/api/ppe/orders/${encodeURIComponent(r.id)}` : `/api/profile/requests/${encodeURIComponent(r.id)}`;
      profileApi(path, { method: "DELETE" }).then(gone).catch((e) => setProcNote(`Could not remove that request. ${String(e && e.message || e).slice(0, 160)}`));
      return;
    }
    gone();
  };
  const patchRepair = (fid, rid, fn) => setFleet((list) => list.map((f) => f.id === fid ? { ...f, repairs: (f.repairs || []).map((r) => r.id === rid ? fn(repairNorm(r)) : r) } : f));
  const reqs = requests.filter((r) => r.kind === "request").map(reqNorm);
  const patchReq = (id, fn) => setRequests((list) => list.map((x) => x.id === id && x.kind === "request" ? reqApply(x, fn(reqNorm(x))) : x));
  const dropReq = (id) => setRequests((list) => list.filter((x) => x.id !== id));
  const dupReq = (id) => setRequests((list) => {
    const x = list.find((y) => y.id === id && y.kind === "request");
    return x ? [repairDuplicate(x), ...list] : list;
  });
  const dropRepair = (fid, rid) => setFleet((list) => list.map((f) => f.id === fid ? { ...f, repairs: (f.repairs || []).filter((r) => r.id !== rid) } : f));
  const dupRepair = (fid, rid) => setFleet((list) => list.map((f) => {
    if (f.id !== fid) return f;
    const x = (f.repairs || []).find((r) => r.id === rid);
    return x ? { ...f, repairs: [repairDuplicate(x), ...(f.repairs || [])] } : f;
  }));
  const [openReqId, setOpenReqId] = useState(null);
  useEffect(() => { if (openReqId && onSeen) onSeen(); }, [openReqId]);
  const [openVeh, setOpenVeh] = useState(null);
  const injuries = requests.filter((r) => r.kind === "injury");
  const changes = requests.filter((r) => r.kind === "detailschange" && !OWN_INBOX_SECTIONS.includes(r.section));
  const newChanges = changes.filter((r) => r.status === "new");
  const ppeOrders = requests.filter((r) => r.kind === "ppe");
  const newPpe = ppeOrders.filter((r) => r.status === "requested");
  const ppeOpen = ppeOrders.filter((r) => r.status === "approved" || r.status === "provided");
  const ppeTitle = (r) => `PPE order, ${preferredFull(r.byName || r.by)}`;
  const ppeSub = (r) => `${fmtDMY(parseISO(r.date))}${r.source === "bag check" ? ", from bag check" : ""}. ${r.text}`;
  const ppeOpenSub = (r) => {
    const line = r.status === "provided" ? "Provided, waiting for them to confirm" : "Approved, to get ready";
    return `${line}. ${r.text}`;
  };
  const vehicles = vehicleReportsPending(fleet);
  const subOf = (r) => `${preferredFull(r.by)}, ${fmtDMY(parseISO(r.date))}. ${r.text}`;
  const titleOf = (r) => `${r.type}${r.amount ? `, $${r.amount}` : ""}`;
  const set = (id, status) => patch(id, (x) => ({ ...x, status, ...status === "actioned" ? { doneDate: nowStamp() } : {} }));
  const newReqs = reqs.filter((r) => r.status === "pending");
  const reqUpdates = reqs.filter((r) => r.status === "approved" && r.officeAlert);
  const reqApproved = reqs.filter((r) => r.status === "approved");
  const reqHistory = reqs.filter((r) => r.status === "completed" || r.status === "declined").sort((x, y) => String(y.doneDate || y.date || "").localeCompare(String(x.doneDate || x.date || "")));
  const newInjuries = injuries.filter((r) => r.status === "new");
  const reqLive = reqApproved.filter((r) => !r.officeAlert);
  const attention = newReqs.length + reqLive.length + newInjuries.length + newChanges.length + vehicles.length + vehicleOfficeUpdates(fleet).length + reqUpdates.length + newPpe.length;
  const nothing = !attention && !ppeOpen.length && !reqApproved.length && !reqHistory.length;
  if (ppeOnly) {
    return jsxs("div", { children: [
      jsx(TopBar, { title: "PPE Orders", onBack }),
      jsxs("div", { style: PAGE_BODY, children: [
        procNote && jsx(SentNote, { children: procNote }),
        newPpe.length === 0 && ppeOpen.length === 0 && jsx(RepairsCard, { title: "Inbox", children: jsx("div", { style: { ...rowOf(true), fontSize: TYPE.body }, children: "No PPE Orders" }) }),
        newPpe.length > 0 && jsx(RepairsCard, { title: "New Orders", cards: true, children: newPpe.map((r, i) => jsx(InboxRow, { first: i === 0, title: ppeTitle(r), sub: ppeSub(r), children: canEdit && jsxs(Fragment, { children: [
          jsx(SmallButton, { onClick: () => ppeStep(r, "approved"), ariaLabel: `Approve ${ppeTitle(r)}`, children: "Approve" }),
          jsx(SmallButton, { onClick: () => ppeStep(r, "declined"), ariaLabel: `Decline ${ppeTitle(r)}`, children: "Decline" })
        ] }) }, r.id)) }),
        ppeOpen.length > 0 && jsx(RepairsCard, { title: "PPE In Progress", cards: true, children: ppeOpen.map((r, i) => jsx(InboxRow, { first: i === 0, title: ppeTitle(r), sub: ppeOpenSub(r), children: canEdit && r.status === "approved" && jsx(SmallButton, { onClick: () => ppeStep(r, "provided"), ariaLabel: `Mark ${ppeTitle(r)} provided`, children: "Provided" }) }, r.id)) })
      ] })
    ] });
  }
  const openReq = reqs.find((r) => r.id === openReqId);
  if (openReq) return jsx(ReportDetail, { r: openReq, canEdit, isDriver: openReq.by === SIGNED_IN_AS, simple: true, ...repairActions(openReq, patchReq, dropReq, null, staff, canEdit, dupReq), onBack: () => setOpenReqId(null) });
  const vehF = openVeh && (fleet || []).find((f) => f.id === openVeh.fid);
  const vehR = vehF && (vehF.repairs || []).find((r) => r.id === openVeh.rid);
  if (vehR) return jsx(ReportDetail, { r: vehR, canEdit, isDriver: false, ...repairActions(repairNorm(vehR), (id, fn) => patchRepair(vehF.id, id, fn), (id) => dropRepair(vehF.id, id), vehF, staff, canEdit, (id) => dupRepair(vehF.id, id)), onBack: () => setOpenVeh(null) });
  return jsxs("div", { children: [
    jsx(TopBar, { title: "Team Requests", onBack }),
    jsxs("div", { style: PAGE_BODY, children: [
      procNote && jsx(SentNote, { children: procNote }),
      nothing && jsx(RepairsCard, { title: "Inbox", children: jsx("div", { style: { ...rowOf(true), fontSize: TYPE.body }, children: "No Items Waiting Yet" }) }),
      attention > 0 && jsxs(RepairsCard, { title: "Current Requests", cards: true, children: [
        [...newReqs, ...reqLive].map((r) => jsx("div", { style: { ...cardStyle, padding: 0, overflow: "hidden" }, children: jsx(ReportRow, { first: true, r, onOpen: setOpenReqId, onDelete: () => dropReq(r.id) }) }, r.id)),
        reqUpdates.map((r) => jsx(InboxRow, { first: false, title: `${r.type}${r.amount ? `, $${r.amount}` : ""}`, sub: `${preferredFull(r.by)} has replied. Open it to read and answer.`, children: jsx(SmallButton, { onClick: () => setOpenReqId(r.id), ariaLabel: `Open ${r.type} request`, children: "Open" }) }, r.id)),
        newInjuries.map((r, i) => jsx(
          InboxRow,
          {
            first: i === 0 && !newReqs.length,
            title: `Injury report${r.treated === "Yes" ? ", medical attention" : ""}`,
            sub: `${preferredFull(r.by)}, ${fmtDMY(parseISO(r.date))}${r.where ? `. ${r.where}` : ""}. ${r.text}`,
            children: canEdit && jsx(SmallButton, { onClick: () => set(r.id, "reviewed"), ariaLabel: "Mark injury report reviewed", children: "Mark Reviewed" })
          },
          r.id
        )),
        newChanges.map((r, i) => jsx(
          InboxRow,
          {
            first: i === 0 && !newReqs.length && !newInjuries.length,
            title: r.report ? `${r.sectionTitle} could not be loaded` : `Details change, ${r.sectionTitle}`,
            sub: r.report ? `${preferredFull(r.by)}, ${fmtDMY(parseISO(r.date))}. ${r.text}` : `${preferredFull(r.by)}, ${fmtDMY(parseISO(r.date))}. ${r.fields.map((f) => `${f.label}: ${/mobile|phone/i.test(f.label) ? fmtPhone(f.from) : f.from} to ${/mobile|phone/i.test(f.label) ? fmtPhone(f.to) : f.to}`).join(". ")}`,
            children: canEdit && jsxs(Fragment, { children: [
              ...(r.fields || []).filter((f) => /Copy$/.test(f.key) && r.values && r.values[f.key]).map((f) => jsx(SmallButton, { onClick: () => openCardPhoto(r.values[f.key], f.label).catch((e) => setProcNote(`Could not open the photo. ${String(e && e.message || e).slice(0, 160)}`)), ariaLabel: `View ${f.label}`, children: `View ${f.label}` }, f.key)),
              jsx(SmallButton, { onClick: () => processOne(r), ariaLabel: `Mark ${r.sectionTitle} change processed`, children: "Mark Processed" })
            ] })
          },
          r.id
        )),
        vehicles.map(({ f, r }) => jsx("div", { style: { ...cardStyle, padding: 0, overflow: "hidden", flexDirection: "column", alignItems: "stretch" }, children: jsx(ReportRow, { first: true, r, onOpen: () => setOpenVeh({ fid: f.id, rid: r.id }) }) }, r.id)),
        vehicleOfficeUpdates(fleet).map(({ f, r }, i) => jsx(InboxRow, { first: false, title: `${f.rego || fleetLabel(f)}: ${r.subject || "Request"}`, sub: `${preferredFull(r.by)} has replied. Open it to read and answer.`, children: jsx(SmallButton, { onClick: () => onOpenRequest && onOpenRequest(f.id, r.id), ariaLabel: `Open ${f.rego || fleetLabel(f)} request`, children: "Open" }) }, r.id)),
        newPpe.map((r, i) => jsx(InboxRow, { first: i === 0 && !newReqs.length && !newInjuries.length && !newChanges.length && !vehicles.length, title: ppeTitle(r), sub: ppeSub(r), children: canEdit && jsxs(Fragment, { children: [
          jsx(SmallButton, { onClick: () => ppeStep(r, "approved"), ariaLabel: `Approve ${ppeTitle(r)}`, children: "Approve" }),
          jsx(SmallButton, { onClick: () => ppeStep(r, "declined"), ariaLabel: `Decline ${ppeTitle(r)}`, children: "Decline" })
        ] }) }, r.id))
      ] }),
      ppeOpen.length > 0 && jsx(RepairsCard, { title: "PPE In Progress", cards: true, children: ppeOpen.map((r, i) => jsx(InboxRow, { first: i === 0, title: ppeTitle(r), sub: ppeOpenSub(r), children: canEdit && r.status === "approved" && jsx(SmallButton, { onClick: () => ppeStep(r, "provided"), ariaLabel: `Mark ${ppeTitle(r)} provided`, children: "Provided" }) }, r.id)) }),
      reqHistory.length > 0 && jsx(RepairsCard, { title: "Request History", children: reqHistory.map((r, i) => jsx(ReportRow, { first: i === 0, r, onOpen: setOpenReqId, onDelete: () => dropReq(r.id) }, r.id)) })
    ] })
  ] });
}

// Bank and Super screens: the inbox of changes waiting for the director, then the permanent history of every change below it.
function ChangesInbox({ sections, title, requests, onProcess, onBack }) {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(null);
  const [entries, setEntries] = useState(null);
  const [histError, setHistError] = useState("");
  const open = requests.filter((r) => r.kind === "detailschange" && sections.includes(r.section) && r.status === "new");
  const doneCount = requests.filter((r) => r.kind === "detailschange" && sections.includes(r.section) && r.status === "processed").length;
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) { setEntries([]); return void 0; }
    let alive = true;
    profileApi("/api/profile/audit").then((d) => { if (alive) setEntries(d.entries || []); }, (e) => { if (alive) setHistError(String(e && e.message || e).slice(0, 200)); });
    return () => { alive = false; };
  }, [sections.join(), open.length, doneCount]);
  const history = useMemo(() => {
    const byReq = new Map();
    [...(entries || [])].reverse().forEach((e) => {
      if (!sections.includes(e.section) || !e.requestId) return;
      const cur = byReq.get(e.requestId) || { id: e.requestId, person: e.person, sectionTitle: e.sectionTitle, fields: e.fields || [], requestedAt: null, processedAt: null, processedBy: "" };
      if (e.event === "submitted") { cur.requestedAt = e.at; if (e.fields && e.fields.length) cur.fields = e.fields; }
      if (e.event === "processed") { cur.processedAt = e.at; cur.processedBy = e.by || ""; if (!(cur.fields && cur.fields.length) && e.fields) cur.fields = e.fields; }
      byReq.set(e.requestId, cur);
    });
    return [...byReq.values()].filter((x) => x.requestedAt || x.processedAt).map((x) => ({ ...x, requestedAt: x.requestedAt || x.processedAt })).reverse();
  }, [entries, sections.join()]);
  const run = (r) => {
    setNote("");
    setBusy(r.id);
    Promise.resolve(onProcess(r)).catch((e) => setNote(`Could not process that change. ${String(e && e.message || e).slice(0, 300)}`)).then(() => setBusy(null));
  };
  const parts = String(title).split(" ");
  const headline = parts.length > 1 ? `${parts.slice(0, -1).join(" ")}\n*${parts[parts.length - 1]}*` : `${title}\n*Changes*`;
  const lineStyle = { fontSize: 12, color: RXD.grey, lineHeight: 1.25, overflowWrap: "anywhere" };
  const body = { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP };
  const hist = (history || []).filter((h) => h.processedAt).map((h) => ({ ...h, d: String(h.requestedAt || "").slice(0, 10) }));
  return jsx(RxDAccentCtx.Provider, { value: RXD_FIN_ACCENT, children: jsxs(RxDPage, { onBack, headline, children: [
    note && jsx(RxDTpNote, { red: true, children: note }, "note"),
    jsx(RxDCard, { dark: true, strip: RXD.spareGreen, noRule: true, label: "Changes", headline: open.length ? `${open.length} *Waiting*` : "All *Clear*", children: jsx("div", { style: { fontFamily: ALLER_FONT, fontWeight: 400, marginTop: 6, fontSize: 12, letterSpacing: "-0.01em", color: RXD.pale }, children: open.length ? "Check it, then confirm" : "Nothing is waiting to be processed" }) }, "top"),
    ...open.flatMap((r) => {
      const name = preferredFull(r.byName || r.by);
      const pn = name.split(" ");
      const head = pn.length > 1 ? `${pn.slice(0, -1).join(" ")} *${pn[pn.length - 1]} ${fmtDMY(parseISO(r.date))}*` : `*${name} ${fmtDMY(parseISO(r.date))}*`;
      return [
        jsx(RxDCard, { label: r.sectionTitle, headline: head, ruleColor: RXD.spareBlue, accentColor: RXD.spareBlue, children: jsx("div", { style: { ...body, padding: `${RXD_GAP}px 0`, fontFamily: ALLER_FONT, fontWeight: 400, gap: 3 }, children: r.fields.map((f, k) => jsxs("div", { style: lineStyle, children: [`${f.label}: ${f.from} to `, jsx("span", { style: { color: RXD.ink }, children: f.to })] }, k)) }) }, `c${r.id}`),
        jsx(RxDCard, { label: "Ready to confirm", headline: "Confirm *Change*", ruleColor: RXD.spareBlue, accentColor: RXD.spareBlue, corner: jsx(RxDSend, { onClick: () => busy === null && run(r), disabled: busy !== null, aria: `Confirm ${r.sectionTitle} change` }) }, `p${r.id}`)
      ];
    }),
    histError && jsx(RxDTpNote, { red: true, children: `Could not load the history. ${histError}` }, "he"),
    entries && (hist.length === 0 ? jsx(RxDCard, { label: "History", headline: "No *Changes* Yet" }, "nh") : jsx(RxDCard, { label: "History", headline: "All *Changes*", children: jsx("div", { style: body, children: hist.map((h, i) => jsx(ChangeHistRow, { h, first: i === 0 }, h.id)) }) }, "hist"))
  ] }) });
}

function ChangeHistRow({ h, first }) {
  const [openIt, setOpenIt] = useState(false);
  const rawBy = String(h.processedBy || "").trim();
  const firstOf = rawBy.includes("@") ? rawBy.split("@")[0].split(/[._-]/)[0] : rawBy.split(" ")[0];
  const by = firstOf ? firstOf.charAt(0).toUpperCase() + firstOf.slice(1) : "";
  return jsxs("button", { type: "button", onClick: () => setOpenIt((v) => !v), "aria-expanded": openIt, style: { display: "block", width: "100%", textAlign: "left", border: 0, margin: 0, backgroundColor: "transparent", cursor: "pointer", boxSizing: "border-box", padding: `${RXD_GAP}px 0`, borderTop: first ? 0 : `1px solid ${RXD.pale}`, fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
    jsx("div", { style: { fontSize: 13, letterSpacing: "-0.02em", color: RXD.ink, lineHeight: 1.15 }, children: `${preferredFull(h.person)}, ${h.sectionTitle}` }),
    jsx("div", { style: { fontSize: 12, color: h.processedAt ? RXD.grey : RXD.orange, marginTop: 3, lineHeight: 1.2 }, children: h.processedAt ? `Processed ${auditStamp(h.processedAt)}${by ? ` by ${by}` : ""}` : `Requested ${auditStamp(h.requestedAt)}` }),
    openIt ? jsx("div", { style: { marginTop: 8, display: "flex", flexDirection: "column", gap: 3, fontSize: 12, color: RXD.grey, lineHeight: 1.25 }, children: (h.fields || []).map((f, k) => jsxs("div", { children: [`${f.label}: ${f.from} to `, jsx("span", { style: { color: RXD.ink }, children: f.to })] }, k)) }) : null
  ] });
}

function IncentivesScreen({ onBack }) {
  const [people, setPeople] = useState(null);
  const [kinds, setKinds] = useState(["Lunch", "Voucher"]);
  const [items, setItems] = useState([]);
  const [who, setWho] = useState("");
  const [kind, setKind] = useState("");
  const [note, setNote] = useState("");
  const [design, setDesign] = useState("feast");
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const loadList = () => { if (PREVIEW_BYPASS_AUTH) return; profileApi("/api/incentives").then((r) => { if (r && r.ok) { setItems(r.items || []); if (Array.isArray(r.kinds) && r.kinds.length) setKinds(r.kinds); } }).catch(() => {}); };
  useEffect(() => {
    accessApi.people().then((r) => { setPeople(r && r.ok ? r.people.filter((x) => !/andrew\s+wowk/i.test(String(x.name || ""))) : []); }, () => setPeople([]));
    loadList();
  }, []);
  const list = (people || []).map((x) => ({ ...x, shown: preferredFull(x.name) })).sort((a, b) => a.shown.localeCompare(b.shown));
  const chosen = list.find((x) => x.id === who) || null;
  const needsValue = /voucher/i.test(kind);
  const ready = !!chosen && !!kind && (!needsValue || Number(amount) > 0) && note.trim().length > 0 && !busy;
  const save = async () => {
    if (!ready) return;
    setBusy(true);
    try {
      if (!PREVIEW_BYPASS_AUTH) {
        const r = await profileApi("/api/incentives", { method: "POST", body: JSON.stringify({ name: chosen.shown, email: chosen.email || "", kind, note: note.trim(), design, amount: needsValue ? Number(amount) || 0 : 0 }) });
        if (!r || !r.ok) throw new Error("no");
      }
      setMsg(""); setSent(true);
      setWho(""); setKind(""); setNote(""); setAmount("");
      loadList();
    } catch (e) { setMsg("That did not work, try again"); }
    setBusy(false);
  };
  const when = (t) => { const d = new Date(String(t || "").replace(" ", "T") + "Z"); return isNaN(d) ? "" : d.toLocaleDateString("en-AU", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Australia/Melbourne" }).replace(/\//g, "."); };
  const rowBox = { position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, height: 52, borderRadius: 7, padding: "0 18px", backgroundColor: RXD.white, color: RXD.blue, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 14, boxSizing: "border-box" };
  const pick = jsx("div", { style: { position: "relative", margin: "18px 0 0" }, children: jsxs("div", { style: rowBox, children: [
    jsx("span", { children: "Select an Option" }),
    jsx(L_ChevronRight, { size: 18, strokeWidth: ICON.stroke, color: RXD.blue }),
    jsxs("select", { "aria-label": "Incentive type", value: "", onChange: (e) => { setKind(e.target.value); setSent(false); setMsg(""); }, style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer", fontSize: 16 }, children: [
      jsx("option", { value: "", disabled: true, children: "Select an Option" }),
      ...kinds.map((k) => jsx("option", { value: k, children: k }, k))
    ] })
  ] }) });
  const darkTop = jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: `${RXD_GAP}px 18px ${RXD_GAP}px 18px`, backgroundColor: RXD.blue, boxShadow: RXD_SHADOW, fontFamily: ALLER_FONT, boxSizing: "border-box" }, children: [
    jsx("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, bottom: 0, width: 8, backgroundColor: RXD.orange } }),
    jsx(RxDLabel, { color: RXD.pale, children: "Incentive" }),
    jsx(RxDHead, { text: "Send an *Incentive*", accent: RXD.white, color: RXD.white, size: 18, style: { marginTop: 6 } }),
    pick
  ] });
  const history = items.length > 0 ? jsx(RxDCard, { label: "History", headline: "Given *So Far*", children: jsx("div", { style: { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP }, children: items.map((it, i) => jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderTop: i ? "1px solid rgba(0,0,0,0.12)" : 0, fontFamily: ALLER_FONT, letterSpacing: "-0.02em" }, children: [
      jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [
        jsx("div", { style: { fontSize: 16, lineHeight: 1.15, color: RXD.ink }, children: `${String(it.name || "").split(" ")[0]}, ${it.kind}` }),
        jsx("div", { style: { fontSize: 13, lineHeight: 1.2, color: RXD.grey, marginTop: 2 }, children: when(it.at) })
      ] }),
      jsx("div", { style: { fontSize: 14, color: it.status === "redeemed" ? RXD.spareGreen : it.status === "expired" ? DANGER_RED : RXD.spareBlue }, children: it.status === "redeemed" ? "Redeemed" : it.status === "expired" ? "Expired" : "Current" })
    ] }, it.id)) }) }) : null;
  if (!kind) return jsxs(RxDPage, { onBack, headline: "Team\n*Incentives*", children: [
    sent ? jsx(RxDTpNote, { children: "Incentive sent." }, "note") : null,
    darkTop,
    history
  ] });
  return jsxs(RxDPage, { onBack: () => { setKind(""); setMsg(""); }, headline: `Send\n*${kind}*`, children: [
    jsxs(RxDCard, { label: "Incentive", headline: "Team *Member*", children: [
      jsxs("div", { style: { marginTop: 10 }, children: [
        jsx(RxDLabel, { color: RXD.grey, children: "Team Member" }),
        jsx("div", { style: { marginTop: 6 }, children: jsx(RxDRqSelect, { aria: "Team member", value: who, onChange: (v) => { setWho(v); setMsg(""); }, options: list.map((x) => ({ value: x.id, label: x.shown })), placeholder: people ? "Choose a person" : "Reading the team" }) })
      ] }),
      needsValue ? jsxs("div", { style: { marginTop: 10 }, children: [
        jsx(RxDLabel, { color: RXD.grey, children: "Value (dollars)" }),
        jsx("div", { style: { marginTop: 6 }, children: jsx("input", { "aria-label": "Value in dollars", inputMode: "numeric", value: amount, placeholder: "How much, for example 25", onChange: (e) => { setAmount(String(e.target.value).replace(/[^0-9]/g, "").slice(0, 4)); setMsg(""); }, style: { ...rxdRqField(), height: 52, padding: "0 16px", fontSize: 14 } }) })
      ] }) : null,
      jsxs("div", { style: { marginTop: 10 }, children: [
        jsx(RxDLabel, { color: RXD.grey, children: "Card" }),
        jsx("div", { style: { marginTop: 6 }, children: jsx(RxDRqSelect, { aria: "Card design", value: design, onChange: (v) => setDesign(v), options: INC_CARDS.map((c) => ({ value: c.id, label: c.name })), placeholder: "Choose a card" }) })
      ] }),
      jsxs("div", { style: { marginTop: 10 }, children: [
        jsx(RxDLabel, { color: RXD.grey, children: "Why" }),
        jsx("div", { style: { marginTop: 6 }, children: jsx(RxDRqArea, { aria: "Why this incentive", value: note, onChange: (v) => { setNote(v); setMsg(""); }, placeholder: "Say why you are giving it", rows: 4 }) })
      ] }),
    ] }),
    jsx(RxDCard, { headline: "Ready to *Send*", ruleColor: RXD.blue, corner: jsx(RxDSend, { onClick: save, disabled: !ready, aria: "Send incentive" }), children: msg ? jsx("div", { style: { marginTop: 10, fontFamily: ALLER_FONT, fontSize: 14, color: msg === "Saved" ? RXD.spareGreen : DANGER_RED }, children: msg }) : void 0 })
  ] });
}

// Friday card game. One board of 25 cards (12 pairs plus a joker in a random spot that never matches), three turns of two flips, prize pairs win. Board and turns are kept per person per Friday on this device. Edit GAMES_PRIZES to change what can be won; every pair that is not a prize is a no prize pair. More prizes in the list means more matches pay out.
var GAMES_TEST = true;

var GAMES_TURNS = 3;

var GAMES_PAIRS = 12;

var GAMES_PRIZES = [
  { big: "$30", label: "KFC voucher" },
  { big: "$50", label: "Total Tools" },
  { big: "Free", label: "Lunch" }
];

var GAMES_CARD_DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<pattern id="rxbd" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.3" fill="#fff"/><circle cx="0" cy="0" r="0.6" fill="#fff"/><circle cx="5" cy="5" r="0.6" fill="#fff"/><circle cx="5" cy="0" r="0.6" fill="#fff"/><circle cx="0" cy="5" r="0.6" fill="#fff"/></pattern>
<pattern id="rxl2" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M2.5 0 L5 2.5 L2.5 5 L0 2.5Z" fill="none" stroke="#fff" stroke-width="0.5"/><circle cx="2.5" cy="2.5" r="0.7" fill="#fff"/><path d="M0 0 L5 5 M5 0 L0 5" stroke="#fff" stroke-width="0.25"/></pattern>
<g id="rxr6"><g fill="#fff"><ellipse cy="-5.5" rx="2.1" ry="5"/><ellipse cy="-5.5" rx="2.1" ry="5" transform="rotate(60)"/><ellipse cy="-5.5" rx="2.1" ry="5" transform="rotate(120)"/><ellipse cy="-5.5" rx="2.1" ry="5" transform="rotate(180)"/><ellipse cy="-5.5" rx="2.1" ry="5" transform="rotate(240)"/><ellipse cy="-5.5" rx="2.1" ry="5" transform="rotate(300)"/></g><circle r="4.4" fill="#434343"/><circle r="3" fill="#F36C34"/><circle r="1.2" fill="#fff"/></g>
<path id="rxcur" d="M0 0 C0 -5 6 -5 6 0 C6 4 1 5 -1 2" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/>
<clipPath id="rxlg"><circle cx="50" cy="70" r="10.5"/></clipPath>
<g id="rxcn"><rect x="8" y="8" width="24" height="24" rx="4" fill="#434343" stroke="#fff" stroke-width="0.9"/><g transform="translate(20 20)"><use href="#rxcur" transform="rotate(0) translate(0 -8)"/><use href="#rxcur" transform="rotate(90) translate(0 -8)"/><use href="#rxcur" transform="rotate(180) translate(0 -8)"/><use href="#rxcur" transform="rotate(270) translate(0 -8)"/><use href="#rxr6" transform="scale(0.9)"/></g></g>
<g id="rxcb"><rect width="100" height="140" rx="7" fill="#fff"/><rect x="5" y="5" width="90" height="130" rx="4" fill="#434343"/><rect x="8" y="8" width="84" height="124" rx="3" fill="none" stroke="#fff" stroke-width="0.6"/>
<path fill-rule="evenodd" fill="url(#rxbd)" d="M10 10 H90 V130 H10Z M22 22 V118 H78 V22Z"/>
<polygon points="27,22 73,22 78,27 78,113 73,118 27,118 22,113 22,27" fill="url(#rxl2)" stroke="#fff" stroke-width="1.2"/>
<polygon points="29,25 71,25 75,29 75,111 71,115 29,115 25,111 25,29" fill="none" stroke="#fff" stroke-width="0.5"/>
<use href="#rxcn"/><use href="#rxcn" transform="translate(100 0) scale(-1 1)"/><use href="#rxcn" transform="translate(0 140) scale(1 -1)"/><use href="#rxcn" transform="translate(100 140) scale(-1 -1)"/>
<g transform="translate(50 70)"><circle r="23" fill="#434343" stroke="#fff" stroke-width="1"/><circle r="20.5" fill="none" stroke="#fff" stroke-width="0.5"/><circle r="17.5" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="1.6 3"/><circle r="13.5" fill="none" stroke="#fff" stroke-width="3.5" stroke-dasharray="0.8 1.1"/><circle r="12" fill="#434343" stroke="#fff" stroke-width="1"/></g>
<image href="${DFP_LOGO_SRC}" x="39.5" y="59.5" width="21" height="21" clip-path="url(#rxlg)"/><circle cx="50" cy="70" r="10.5" fill="none" stroke="#fff" stroke-width="1"/></g>
<pattern id="rxcub" width="12" height="20.78" patternUnits="userSpaceOnUse"><g fill="none" stroke="#fff" stroke-width="0.55"><path d="M6 0 L12 3.46 V10.39 L6 13.86 L0 10.39 V3.46Z M0 3.46 L6 6.93 L12 3.46 M6 6.93 V13.86"/><path d="M12 10.39 L18 13.86 V20.78 L12 24.25 L6 20.78 V13.86Z M6 13.86 L12 17.32 L18 13.86 M12 17.32 V24.25"/><path d="M0 10.39 L6 13.86 V20.78 L0 24.25 L-6 20.78 V13.86Z M-6 13.86 L0 17.32 L6 13.86 M0 17.32 V24.25"/></g><path d="M0 3.46 L6 6.93 V13.86 L0 10.39Z M12 10.39 L12 17.32 L6 13.86Z" fill="#fff" fill-opacity="0.16"/></pattern>
<pattern id="rxzh2" width="6" height="18" patternUnits="userSpaceOnUse"><polygon points="0,18 3,3 6,18" fill="#fff"/><circle cx="3" cy="1.2" r="1" fill="#fff"/></pattern>
<pattern id="rxzv2" width="18" height="6" patternUnits="userSpaceOnUse"><polygon points="18,0 3,3 18,6" fill="#fff"/><circle cx="1.2" cy="3" r="1" fill="#fff"/></pattern>
<clipPath id="rxlg2"><circle cx="50" cy="70" r="11.5"/></clipPath>
<g id="rxsh"><path d="M5 5 H27 A22 22 0 0 1 5 27Z" fill="#434343" stroke="#fff" stroke-width="0.8"/><path d="M5 5 H23 A18 18 0 0 1 5 23Z" fill="#fff"/><path d="M5 5 H19 A14 14 0 0 1 5 19Z" fill="#434343"/><path d="M5 5 H15 A10 10 0 0 1 5 15Z" fill="#fff"/><path d="M5 5 H11 A6 6 0 0 1 5 11Z" fill="#F36C34"/></g>
<g id="rxcb2"><rect width="100" height="140" rx="7" fill="#fff"/><rect x="5" y="5" width="90" height="130" rx="4" fill="#434343"/><rect x="8" y="8" width="84" height="124" rx="3" fill="none" stroke="#fff" stroke-width="1.4"/><rect x="11" y="11" width="78" height="118" rx="2" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 1.6"/><rect x="14" y="14" width="72" height="112" rx="2" fill="none" stroke="#fff" stroke-width="0.6"/>
<polygon points="30,20 70,20 80,30 80,110 70,120 30,120 20,110 20,30" fill="url(#rxcub)" stroke="#fff" stroke-width="1.3"/>
<rect x="30" y="8" width="40" height="12" fill="url(#rxzh2)"/><rect x="30" y="120" width="40" height="12" fill="url(#rxzh2)" transform="rotate(180 50 126)"/><rect x="8" y="30" width="12" height="80" fill="url(#rxzv2)"/><rect x="80" y="30" width="12" height="80" fill="url(#rxzv2)" transform="rotate(180 86 70)"/>
<use href="#rxsh"/><use href="#rxsh" transform="translate(100 0) scale(-1 1)"/><use href="#rxsh" transform="translate(0 140) scale(1 -1)"/><use href="#rxsh" transform="translate(100 140) scale(-1 -1)"/>
<g transform="translate(50 70)"><circle r="24" fill="#434343" stroke="#fff" stroke-width="1.4"/><circle r="14" fill="none" stroke="#fff" stroke-width="18" stroke-dasharray="1.3 3.07"/><circle r="22" fill="none" stroke="#fff" stroke-width="0.5"/><circle r="14.5" fill="#434343" stroke="#fff" stroke-width="1.2"/><circle r="13" fill="none" stroke="#fff" stroke-width="0.5"/></g>
<image href="${DFP_LOGO_SRC}" x="38.5" y="58.5" width="23" height="23" clip-path="url(#rxlg2)"/><circle cx="50" cy="70" r="11.5" fill="none" stroke="#fff" stroke-width="1"/></g>
</defs></svg>`;

var GAMES_JOKER_SRC = "data:image/jpeg;base64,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";

function gamesKey() {
  const d = new Date();
  return `rxGames.${SIGNED_IN_AS || "anon"}.${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function gamesLoad() {
  try { const raw = localStorage.getItem(gamesKey()); const v = raw ? JSON.parse(raw) : null; return v && v.order && v.order.length === GAMES_PAIRS * 2 + 1 ? v : null; } catch (e) { return null; }
}

function gamesSave(s) {
  try { localStorage.setItem(gamesKey(), JSON.stringify(s)); } catch (e) {}
}

function gamesIsFriday() { return GAMES_TEST || new Date().getDay() === 5; }

function gamesNextBack() {
  const key = `rxGamesBack.${SIGNED_IN_AS || "anon"}`;
  let last = 1;
  try { const raw = localStorage.getItem(key); if (raw !== null) last = parseInt(raw, 10) || 0; } catch (e) {}
  const next = (last + 1) % 2;
  try { localStorage.setItem(key, String(next)); } catch (e) {}
  return next;
}

function gamesScatter(a) {
  const far = (i, j) => Math.hypot(Math.floor(i / 5) - Math.floor(j / 5), i % 5 - j % 5) >= 2.8;
  const bad = () => {
    let n = 0;
    for (let i = 0; i < a.length; i++) { if (a[i] < 0) continue; for (let j = i + 1; j < a.length; j++) { if (a[j] === a[i] && !far(i, j)) n++; } }
    return n;
  };
  let score = bad();
  for (let t = 0; t < 6000 && score > 0; t++) {
    const i = Math.floor(Math.random() * a.length), j = Math.floor(Math.random() * a.length);
    if (i === j) continue;
    const x = a[i]; a[i] = a[j]; a[j] = x;
    const ns = bad();
    if (ns <= score) score = ns; else { const y = a[i]; a[i] = a[j]; a[j] = y; }
  }
}

function gamesNewBoard() {
  const a = [];
  for (let p = 0; p < GAMES_PAIRS; p++) { a.push(p); a.push(p); }
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  a.splice(Math.floor(Math.random() * (a.length + 1)), 0, -1);
  gamesScatter(a);
  return { order: a, matched: [], turns: GAMES_TURNS, won: null, back: gamesNextBack() };
}

function GamesCardBack({ back }) {
  return jsx("svg", { viewBox: "0 0 100 140", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", style: { display: "block" }, "aria-hidden": "true", children: jsx("use", { href: back === 1 ? "#rxcb2" : "#rxcb" }) });
}

var GAMES_SUITS = [
  { red: false, d: "M7.184 11.246A3.5 3.5 0 0 1 1 9c0-1.602 1.14-2.633 2.66-4.008C4.986 3.792 6.602 2.33 8 0c1.398 2.33 3.014 3.792 4.34 4.992C13.86 6.367 15 7.398 15 9a3.5 3.5 0 0 1-6.184 2.246 20 20 0 0 0 1.582 2.907c.231.35-.02.847-.438.847H6.04c-.419 0-.67-.497-.438-.847a20 20 0 0 0 1.582-2.907" },
  { red: true, d: "M4 1c2.21 0 4 1.755 4 3.92C8 2.755 9.79 1 12 1s4 1.755 4 3.92c0 3.263-3.234 4.414-7.608 9.608a.513.513 0 0 1-.784 0C3.234 9.334 0 8.183 0 4.92 0 2.755 1.79 1 4 1" },
  { red: false, d: "M11.5 12.5a3.5 3.5 0 0 1-2.684-1.254 20 20 0 0 0 1.582 2.907c.231.35-.02.847-.438.847H6.04c-.419 0-.67-.497-.438-.847a20 20 0 0 0 1.582-2.907 3.5 3.5 0 1 1-2.538-5.743 3.5 3.5 0 1 1 6.708 0A3.5 3.5 0 1 1 11.5 12.5" },
  { red: true, d: "M2.45 7.4 7.2 1.067a1 1 0 0 1 1.6 0L13.55 7.4a1 1 0 0 1 0 1.2L8.8 14.933a1 1 0 0 1-1.6 0L2.45 8.6a1 1 0 0 1 0-1.2" }
];

function gamesRankCard(s, rank) {
  const col = s.red ? DANGER_RED : "#434343";
  const five = rank === "5";
  const corner = [
    jsx("text", { x: 14, y: 29, textAnchor: "middle", fontSize: 15, fill: col, style: { fontFamily: ALLER_FONT }, children: rank }, "t"),
    jsx("path", { d: s.d, fill: col, transform: "translate(10.4 33) scale(0.45)" }, "s")
  ];
  const pip = (cx, cy, flip, k) => jsx("path", { d: s.d, fill: col, transform: `translate(${cx} ${cy}) rotate(${flip ? 180 : 0}) scale(1.8) translate(-8 -8)` }, k);
  const pips = [[33, 42], [67, 42], [50, 75], [33, 108], [67, 108]].map((c, k) => pip(c[0], c[1], c[1] > 75, k));
  return jsxs("g", { children: [
    ...corner,
    five ? jsx("g", { children: pips }) : jsx("path", { d: s.d, fill: col, transform: "translate(26 51) scale(3)" }),
    jsx("g", { transform: "rotate(180 50 75)", children: corner })
  ] });
}

var GAMES_DUDS = [
  ...GAMES_SUITS.map((s) => () => gamesRankCard(s, "A")),
  ...GAMES_SUITS.map((s) => () => gamesRankCard(s, "5")),
  () => jsx("rect", { x: 32, y: 57, width: 36, height: 36 }),
  () => jsx("polygon", { points: "50,56 70,92 30,92" }),
  () => jsx("polygon", { points: "50,56 68,66 68,84 50,94 32,84 32,66" }),
  () => jsx("polygon", { points: "50,55 56,69 71,70 59,80 63,95 50,87 37,95 41,80 29,70 44,69" }),
  () => jsxs("g", { children: [jsx("rect", { x: 32, y: 57, width: 8, height: 36 }), jsx("rect", { x: 46, y: 57, width: 8, height: 36 }), jsx("rect", { x: 60, y: 57, width: 8, height: 36 })] }),
  () => jsx("path", { d: "M50 56 C50 56 34 76 34 85 a16 16 0 0 0 32 0 C66 76 50 56 50 56Z" }),
  () => jsx("path", { d: "M32 85 A18 18 0 0 1 68 85 Z" })
];

function GamesCardFace({ pair }) {
  if (pair < 0) return jsxs("svg", { viewBox: "0 0 100 140", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", style: { display: "block" }, role: "img", "aria-label": "Joker", children: [
    jsx("defs", { children: jsx("clipPath", { id: "rxjk", children: jsx("rect", { x: 3, y: 3, width: 94, height: 134, rx: 5 }) }) }),
    jsx("rect", { x: 1, y: 1, width: 98, height: 138, rx: 7, fill: "#fff", stroke: "#434343", strokeWidth: 2 }),
    jsx("image", { href: GAMES_JOKER_SRC, x: 5, y: 5, width: 90, height: 130, preserveAspectRatio: "xMidYMid meet", clipPath: "url(#rxjk)" })
  ] });
  const prize = pair < GAMES_PRIZES.length ? GAMES_PRIZES[pair] : null;
  const base = jsx("rect", { x: 1, y: 1, width: 98, height: 138, rx: 7, fill: "#fff", stroke: "#434343", strokeWidth: 2 });
  if (pair === GAMES_BONUS) return jsxs("svg", { viewBox: "0 0 100 140", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", style: { display: "block", fontFamily: ALLER_FONT }, role: "img", "aria-label": "Extra turn", children: [
    base,
    jsx("path", { d: "M1 8 a7 7 0 0 1 7 -7 H92 a7 7 0 0 1 7 7 V34 H1Z", fill: GAMES_BONUS_COL }),
    jsx("text", { x: 50, y: 23, textAnchor: "middle", fontSize: 12, fill: "#fff", children: "Bonus" }),
    jsx("text", { x: 50, y: 83, textAnchor: "middle", fontSize: 34, fill: GAMES_BONUS_COL, children: "+1" }),
    jsx("text", { x: 50, y: 107, textAnchor: "middle", fontSize: 12, fill: "#434343", children: "Extra turn" })
  ] });
  if (prize) return jsxs("svg", { viewBox: "0 0 100 140", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", style: { display: "block", fontFamily: ALLER_FONT }, role: "img", "aria-label": `${prize.big} ${prize.label}`, children: [
    base,
    jsx("path", { d: "M1 8 a7 7 0 0 1 7 -7 H92 a7 7 0 0 1 7 7 V34 H1Z", fill: RXD.orange }),
    jsx("text", { x: 50, y: 23, textAnchor: "middle", fontSize: 12, fill: "#fff", children: "Prize" }),
    jsx("text", { x: 50, y: 83, textAnchor: "middle", fontSize: 34, fill: "#434343", children: prize.big }),
    jsx("text", { x: 50, y: 107, textAnchor: "middle", fontSize: 12, fill: "#434343", children: prize.label })
  ] });
  const shape = GAMES_DUDS[(pair - GAMES_PRIZES.length) % GAMES_DUDS.length];
  return jsxs("svg", { viewBox: "0 0 100 140", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", style: { display: "block" }, "aria-hidden": "true", children: [base, jsx("g", { fill: "#434343", transform: "translate(0 -5)", children: shape() })] });
}

function GamesFlip({ up, pair, back }) {
  const face = { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };
  return jsx("div", { style: { perspective: 600, width: "100%", height: "100%" }, children: jsxs("div", { style: { position: "relative", width: "100%", height: "100%", transformStyle: "preserve-3d", transition: "transform 500ms ease", transform: up ? "rotateY(180deg)" : "rotateY(0deg)" }, children: [
    jsx("div", { style: face, children: jsx(GamesCardBack, { back }) }),
    jsx("div", { style: { ...face, transform: "rotateY(180deg)" }, children: jsx(GamesCardFace, { pair }) })
  ] }) });
}

var GAMES_DAILY_POINTS = 10;

function gamesPoints() {
  const key = `rxGamesPts.${SIGNED_IN_AS || "anon"}`;
  const d = new Date();
  const today = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  let s = { total: 0, last: "" };
  try { const raw = localStorage.getItem(key); if (raw) s = JSON.parse(raw); } catch (e) {}
  if (s.last !== today) {
    s = { total: (s.total || 0) + GAMES_DAILY_POINTS, last: today };
    try { localStorage.setItem(key, JSON.stringify(s)); } catch (e) {}
  }
  return s.total;
}

var GAMES_ACE_FIRST = GAMES_PRIZES.length;

var GAMES_ACE_POINTS = 50;

var GAMES_FIVE_FIRST = GAMES_PRIZES.length + 4;

var GAMES_FIVE_POINTS = 5;

var GAMES_BONUS = GAMES_PRIZES.length + 8;

var GAMES_BONUS_COL = "#7B3FA0";

function gamesPairPoints(f) {
  if (f >= GAMES_ACE_FIRST && f < GAMES_ACE_FIRST + 4) return GAMES_ACE_POINTS;
  if (f >= GAMES_FIVE_FIRST && f < GAMES_FIVE_FIRST + 4) return GAMES_FIVE_POINTS;
  return 0;
}

function gamesAddPoints(n) {
  const key = `rxGamesPts.${SIGNED_IN_AS || "anon"}`;
  let s = { total: 0, last: "" };
  try { const raw = localStorage.getItem(key); if (raw) s = JSON.parse(raw); } catch (e) {}
  s = { ...s, total: (s.total || 0) + n };
  try { localStorage.setItem(key, JSON.stringify(s)); } catch (e) {}
  return s.total;
}

function GamesScreen({ onBack }) {
  const friday = gamesIsFriday();
  const [view, setView] = useState("hub");
  const [points, setPoints] = useState(() => gamesPoints());
  const [g, setG] = useState(() => {
    if (!friday) return null;
    const s = GAMES_TEST ? null : gamesLoad();
    if (s) return s;
    const n = gamesNewBoard();
    gamesSave(n);
    return n;
  });
  const [open, setOpen] = useState([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const timer = useRef(null);
  const [showAll, setShowAll] = useState(0);
  const finished = !!g && (g.turns <= 0 || !!g.won);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => {
    if (!finished || busy || view !== "play") return void 0;
    let n = 0;
    let iv = null;
    const start = setTimeout(() => {
      iv = setInterval(() => { n += 1; setShowAll(n); if (g && n >= g.order.length && iv) clearInterval(iv); }, 130);
    }, 800);
    return () => { clearTimeout(start); if (iv) clearInterval(iv); };
  }, [finished, busy, view]);
  const tap = (i) => {
    if (!g || busy || g.turns <= 0 || g.won || g.matched.includes(i) || open.includes(i)) return;
    const next = [...open, i];
    setOpen(next);
    if (next.length < 2) return;
    const a = next[0], b = next[1];
    const hit = g.order[a] === g.order[b];
    const f = g.order[a];
    const prize = hit && f < GAMES_PRIZES.length ? GAMES_PRIZES[f] : null;
    const ng = { ...g, turns: prize ? 0 : g.turns - 1 + (hit && f === GAMES_BONUS ? 1 : 0), matched: hit ? [...g.matched, a, b] : g.matched, won: prize ? `${prize.big} ${prize.label}` : g.won };
    const won = hit ? gamesPairPoints(f) : 0;
    if (won) setPoints(gamesAddPoints(won));
    gamesSave(ng);
    setG(ng);
    setBusy(true);
    setMsg(prize ? `Match. You won ${ng.won}.` : hit && f === GAMES_BONUS ? "Match. Extra turn." : won ? `Match. ${won} points.` : hit ? "Match, no prize on that pair." : g.order[a] < 0 || g.order[b] < 0 ? "Joker. No match." : "No match.");
    timer.current = setTimeout(() => { setOpen([]); setBusy(false); }, hit ? 1200 : 900);
  };
  const reset = () => { if (timer.current) clearTimeout(timer.current); const n = gamesNewBoard(); gamesSave(n); setG(n); setOpen([]); setBusy(false); setMsg(""); setShowAll(0); };
  const note = (dark) => ({ fontFamily: ALLER_FONT, fontSize: 14, lineHeight: 1.35, color: dark ? RXD.pale : RXD.ink, marginTop: 12 });
  const defs = jsx("div", { dangerouslySetInnerHTML: { __html: GAMES_CARD_DEFS }, style: { position: "absolute", width: 0, height: 0, overflow: "hidden" } }, "defs");
  if (view === "play" && friday && g) {
    const mp = g.matched.filter((_, k) => k % 2 === 0).map((i) => g.order[i]);
    const mpts = mp.reduce((t, f) => t + gamesPairPoints(f), 0);
    const tally = `${mp.length} ${mp.length === 1 ? "pair" : "pairs"} matched${mpts ? `, ${mpts} points` : ""}.`;
    const status = g.won && !busy ? `You won ${g.won}. Show Tayler.${mpts ? ` Plus ${mpts} points.` : ""}` : g.turns <= 0 && !busy ? (mp.length ? tally : "No luck. See you next Friday.") : msg || `${Math.max(0, g.turns)} of ${GAMES_TURNS} turns left`;
    return jsxs("div", { style: { ...SCREEN_COL, backgroundColor: RXD.ground, ...ICON_BG_STYLE, position: "relative", overflow: "hidden", maxWidth: "100%", alignItems: "center", justifyContent: "center", boxSizing: "border-box", fontFamily: ALLER_FONT }, children: [
      defs,
      jsx("div", { style: { position: "absolute", top: 12, left: 12 }, children: jsx(RxDTpTile, { Icon: L_ChevronLeft, bg: RXD.ink, onClick: () => setView("hub"), aria: "Back" }) }),
      GAMES_TEST ? jsx("div", { style: { position: "absolute", top: 12, right: 12 }, children: jsx(RxDTpTile, { Icon: L_Plus, bg: RXD.ink, onClick: reset, aria: "Test: new board" }) }) : null,
      jsx("div", { style: { width: "100%", maxWidth: "min(520px, calc((100dvh - 206px) * 5 / 7 + 28px))", padding: "0 6px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 4 }, children: g.order.map((pair, i) => {
        const up = g.matched.includes(i) || open.includes(i) || finished && i < showAll;
        return jsx("button", { type: "button", onClick: () => tap(i), "aria-label": up ? "Face up card" : "Face down card", style: { padding: 0, border: "none", background: "transparent", cursor: "pointer", WebkitTapHighlightColor: "transparent", display: "block", position: "relative", minWidth: 0, aspectRatio: "5 / 7", opacity: finished && i < showAll && g.matched.length > 0 && !g.matched.includes(i) ? 0.35 : 1, transition: "opacity 600ms ease" }, children: jsx("div", { style: { position: "absolute", inset: 0 }, children: jsx(GamesFlip, { up, pair, back: g.back }) }) }, i);
      }) }),
      jsx("div", { style: { position: "absolute", left: 0, right: 0, bottom: 10, textAlign: "center", fontSize: 14, color: RXD.ink }, children: status })
    ].filter(Boolean) });
  }
  return jsxs(RxDPage, { onBack, headline: "Games", children: [
    defs,
    jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: `${RXD_GAP}px 18px ${RXD_GAP}px 18px`, backgroundColor: RXD.blue, boxShadow: RXD_SHADOW, fontFamily: ALLER_FONT, boxSizing: "border-box" }, children: [
      jsx("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, bottom: 0, width: 8, backgroundColor: RXD.orange } }),
      jsxs("div", { style: { position: "relative" }, children: [
        jsx(RxDLabel, { color: RXD.pale, children: "Games" }),
        jsx(RxDHead, { text: "Your *Points*", accent: RXD.orange, color: RXD.white, size: 18, style: { marginTop: 6 } }),
        jsx("div", { style: { fontSize: 36, lineHeight: 1.1, letterSpacing: "-0.04em", color: RXD.white, marginTop: 14 }, children: String(points) }),
        jsx("div", { style: { fontSize: 14, color: RXD.pale, marginTop: 8, lineHeight: 1.3 }, children: `You earn ${GAMES_DAILY_POINTS} points each day you open Games.` })
      ] })
    ] }, "points"),
    jsxs(RxDCard, { label: friday ? "Friday Game" : "Opens Friday", headline: friday ? "Match *Two*" : "Back On *Friday*", children: [
      jsx("div", { style: note(false), children: friday ? `Pick two cards. Match a prize pair and it is yours. You get ${GAMES_TURNS} turns each Friday.` : "The card game opens every Friday. Pick two cards, match a prize pair and it is yours." })
    ] }, "about"),
    jsx(RxDCard, { label: friday ? "Today" : "Locked", headline: friday ? "Ready To *Play*" : "Back *Soon*", corner: friday ? jsx(RxDSend, { onClick: () => setView("play"), aria: "Play the card game", Icon: GamesIcon }) : void 0 }, "ready")
  ] });
}



// Payslip history: the Payslips tile on the Business home opens this screen. Moved from the old PayrollFinance file with its tile.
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
function FinancialYearStats({ f, onBack }) {
  const row = (label, value, i) => jsx(InfoRow, { compact: true, first: i === 0, label, value }, label);
  const pay = [
    row("Gross Pay", fmtMoney(f.gross), 0), row("Tax Withheld", fmtMoney(f.tax), 1), row("Net Pay", fmtMoney(f.net), 2), row("Super Paid", fmtMoney(f.super), 3),
    row("Pays", String(f.runs), 4), row("First Paid", fmtDMY(parseISO(f.firstPaid)), 5), row(f.closed ? "Final Paid" : "Last Paid", fmtDMY(parseISO(f.lastPaid)), 6),
    row("Total Hours Worked", FY_NUM(f.worked), 7)
  ];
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

function PayslipList({ onBack, onOpen, jobTitle }) {
  const [openSlip, setOpenSlip] = useState(null);
  const [state, setState] = useState({ status: "loading", slips: [], why: "", partial: false });
  const [fySel, setFySel] = useState(null);
  useEffect(() => {
    let alive = true;
    if (PREVIEW_BYPASS_AUTH) {
      setState({ status: "ok", slips: paySlipHistory().map((s) => ({ id: s.key, start: s.monday, end: addDays(s.monday, 6), paid: s.paid, net: s.net })), why: "", fyHours: [{ label: "2025/2026", worked: 1832.5, leave: 152, runs: 52 }], fyStats: [{ fy: "2026", label: "2026/2027", closed: false, runs: 17, firstPaid: "2026-07-02", lastPaid: "2026-10-22", gross: 31200, tax: 6400, super: 3744, net: 24800, worked: 695, leave: [{ label: "Annual Leave", days: 1, hours: 8 }], leaveHours: 8, bookedDays: 1, dayHours: 8 }, { fy: "2025", label: "2025/2026", closed: true, runs: 52, firstPaid: "2025-07-03", lastPaid: "2026-06-25", gross: 98100, tax: 21300, super: 11772, net: 76800, worked: 1832.5, leave: [{ label: "Annual Leave", days: 20, hours: 160 }, { label: "Personal/Carer's Leave", days: 5, hours: 40 }, { label: "Injury Leave", days: 4, hours: 32 }], leaveHours: 232, bookedDays: 0, dayHours: 8 }] });;
      return void 0;
    }
    (async () => {
      try {
        const token = await getApiToken();
        const res = await fetch(`${FLEET_API_URL}/api/xero/payslips`, { headers: { Authorization: `Bearer ${token}` } });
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
  if (state.status !== "ok") return jsx(LoadFrame, { headline: "Payslip\n*History*", onBack });
  const groups = [];
  const nextPay = state.slips.filter((s) => s.filed === false);
  if (nextPay.length) groups.push({ label: "Next Pay", items: nextPay });
  state.slips.filter((s) => s.filed !== false).forEach((s) => {
    const label = `${MON_FULL[s.paid.getMonth()]} ${s.paid.getFullYear()}`;
    const last = groups[groups.length - 1];
    if (last && last.label === label) last.items.push(s);
    else groups.push({ label, items: [s] });
  });
  // A finished year sits at the top of the June it ended in, as the last card of that tax year.
  (state.fyStats || []).filter((f) => f.closed).forEach((f) => {
    const g = groups.find((x) => x.label === `June ${Number(f.fy) + 1}`);
    if (g) groups.splice(groups.indexOf(g), 0, { label: `fy${f.fy}`, fyOnly: f });
  });
  const picked = fySel && (state.fyStats || []).find((f) => f.fy === fySel);
  if (picked) return jsx(FinancialYearStats, { f: picked, onBack: () => setFySel(null) });
  const range = (s) => `${fmtDMY(s.start)} to ${fmtDMY(s.end)}`;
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
async function loadPayslip(id) {
  if (PREVIEW_BYPASS_AUTH) return PAYSLIP_SAMPLE;
  const token = await getApiToken();
  const res = await fetch(`${FLEET_API_URL}/api/xero/payslips/${encodeURIComponent(id)}`, { headers: { Authorization: `Bearer ${token}` } });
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

function PayslipFloat({ id, onClose, jobTitle }) {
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
        const loaded = await loadPayslip(id);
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


function PayslipScreen({ id, onBack, jobTitle }) {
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
        const loaded = await loadPayslip(id);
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


Object.assign(RSV, { PayslipList, renderWorkCover, renderLease, SectionScreen, StaffList, StaffMember, PartnerList, PartnerDetail, BusinessHome, SupplierScreen, AssessScreen, fetchPolicyPdf, PdfViewerScreen, TeamRequests, ChangesInbox, IncentivesScreen, GamesScreen });
