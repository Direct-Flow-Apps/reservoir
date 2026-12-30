// boardroom
// The Boardroom dashboard: its own file, built to its own JS file (Boardroom-date-vN.js) that the core loads when the Boardroom menu item of the Little Black Dress menu is opened, the same as Finance, Workplace Culture and the Dashboard Template. It is a copy of the Dashboard Template made 20.12.2026, so it starts as a flat dashboard with no sub screens and no functions. It draws no styles of its own: every style comes from lbd-desktop.css. Only Core (and React) are imported.
import { useEffect, useRef, useState } from "react";
import BOARDROOM_CSS from "./Boardroom.css";
import { fmtPhone, COMPANY, useLbdLive, lbdCancelBtn, lbdMainBtn, lbdSaveBtn, lbdDialog, jsx, jsxs, CID, RSV, LbdCalendar, iconLibrary, heading, lbdLeftColumn, lbdComponentPage, lbdBlankCards, lbdCalendarTile, fleetLabel, fullDriverName, preferredFull, fmtDMY, parseISO, mapsHref, expiryTag, NOT_RECORDED, todayISO, profileApi, PREVIEW_BYPASS_AUTH, lbdIco, lbdSubhead, lbdField, lbdDateField, lbdIconBtn, lbdRow, lbdPaneHead, getBizHours, setBizHours, bizClock, renameFile, docOpen, repairsList, repairAdd, lbdAlert, imagePages, buildImagesPdf, toolsAdmin, toolsAdminList, teamToolsAdmin, teamToolsList, TEAM_TOOLS_GROUPS, accessApi, INC_CARDS, statusColour } from "./Reservoir Core.jsx";
import { byShown, DRIVER_NONE, pickFile, docDelete, docUpload, docSendXero, contactSearch } from "./sinajee-Core.jsx";

// The name of this dashboard, shown in its header bar.
const COMPONENT = "The Boardroom";

const TILES = [["DFP Hours", iconLibrary("Clock"), "hours"], ["Incentives", iconLibrary("Trophy"), "incentives"], ["Vehicles", iconLibrary("Car"), "vehicles"], ["Machinery", iconLibrary("Machines"), "machinery"], ["DFP Digital", iconLibrary("DfpDigital"), "digital"]];

// VEHICLES: the Vehicles tile as panes in the right hand column. The list of DFP vehicles with a search, a vehicle's details (details, registration, servicing, repairs and maintenance), the service history with its add and edit form (service document, extra documents, tax invoice to Xero) and the add repair form. It reads and writes the same fleet records and documents as the old Vehicles screens: the fleet list and its save come from the core as props, the documents and Xero contacts go through the core's document and repair calls.
const vhIn = (d, set, key, label, o = {}) => lbdField(label, jsx("input", { className: "xin" + (key === "rego" ? " lbd-rego" : ""), "aria-label": label, value: d[key] || "", inputMode: o.digits ? "numeric" : void 0, onChange: (e) => set({ [key]: o.digits ? e.target.value.replace(/\D/g, "") : e.target.value }) }));
const fleetIcon = (f) => f.group === "Machinery" ? "DoubleCog" : "Car";
const vhHead = (title, onBack, extra, icon = "Car") => jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": title, children: jsxs("div", { className: "card-heading", children: [heading(title, jsx(iconLibrary(icon), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })), onBack ? jsx("button", { type: "button", className: "ibtn", "aria-label": "Back", onClick: onBack, children: jsx(iconLibrary("ChevronLeft"), { strokeWidth: 1.2, absoluteStrokeWidth: true }) }) : extra || null] }) });
const vhNum = (n) => n > 0 ? `${Number(n).toLocaleString("en-AU")} km` : "";
const vhDocOpen = (d, setMsg) => { setMsg(""); if (d.itemId) docOpen(d, false).catch((e) => setMsg(e.message)); else if (d.url) window.open(d.url, "_blank", "noopener"); };

// SERVICE AND REPAIR DOCUMENT HELPERS: how a service entry's documents are found and named, and how photos become one PDF before they are uploaded. They moved here from the old Operations file when its Vehicles screens were removed.
const VICROADS_REGO_CHECK = "https://www.vicroads.vic.gov.au/registration/buy-sell-or-transfer-a-vehicle/check-vehicle-registration/vehicle-registration-enquiry";
const SVC_DOC_LABEL = "Service Document - Tax Invoice";
const REPAIR_DOC_LABEL = "Repairs and Maintenance Document - Tax Invoice";
const fileExt = (file) => (file.name.match(/\.[A-Za-z0-9]+$/) || [""])[0].toLowerCase();
const cleanName = (t) => String(t || "").replace(/[\\/:*?"<>|]/g, "").trim();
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
const isServiceDoc = (d) => d.kind === "service" || !d.kind && (/^\d{8} Service /.test(d.name || "") || d.name === "Service Document");
const serviceFileName = (date, f, file) => `${String(date || "").replace(/-/g, "")} Service ${cleanName(fleetLabel(f))}${fileExt(file)}`;
function extraFileName(date, file, taken) {
  const base = /^\d{8} /.test(file.name) ? file.name : `${String(date || "").replace(/-/g, "")} ${file.name}`;
  if (!taken.includes(base)) return base;
  const m = base.match(/^(.*?)(\.[A-Za-z0-9]+)?$/);
  let n = 2;
  while (taken.includes(`${m[1]} ${n}${m[2] || ""}`)) n++;
  return `${m[1]} ${n}${m[2] || ""}`;
}
const asPdfName = (name) => String(name || "document").replace(/\.[A-Za-z0-9]+$/, "") + ".pdf";
const repairFileName = (date, f, contact, file) => `${String(date || "").replace(/-/g, "")} ${cleanName(contact)}${fileExt(file)}`.replace(/\s+/g, " ");
async function toPdf(file) {
  if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) return file;
  if ((file.type || "").startsWith("image/")) {
    try { return new File(buildImagesPdf(await imagePages(file)), asPdfName(file.name), { type: "application/pdf" }); }
    catch (e) { throw new Error(`${file.name} could not be converted to a PDF.`); }
  }
  throw new Error(`${file.name} is not a PDF or a photo, so it could not be saved.`);
}

// A drop zone and file picker for one or more documents. Its look is the global Drop and Drag style (.lbd-drop) in lbd-desktop.css.
function VhDrop({ label, hint, many, onFiles, bad, children }) {
  const [over, setOver] = useState(false);
  const pick = () => pickFile((f) => onFiles([f]));
  return jsxs("div", { className: "lbd-drop" + (over ? " over" : "") + (bad ? " bad" : ""), role: "button", tabIndex: 0, "aria-label": `Upload ${label}`, onClick: pick, onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } }, onDragOver: (e) => { e.preventDefault(); setOver(true); }, onDragLeave: () => setOver(false), onDrop: (e) => { e.preventDefault(); setOver(false); const fl = Array.from(e.dataTransfer.files || []); if (fl.length) onFiles(many ? fl : [fl[0]]); }, children: [
    jsxs("div", { children: [jsx("span", { children: label }), jsx("small", { children: hint })] }),
    children ? jsx("div", { className: "lbd-drop-acts", onClick: (e) => e.stopPropagation(), children }) : null,
    jsx(iconLibrary("Upload"), { strokeWidth: 1.2, absoluteStrokeWidth: true })
  ] });
}

function VhFileRow({ name, onView, onRemove, onDelete }) {
  return jsxs("div", { className: "lbd-row", children: [lbdIco(iconLibrary("FileText")), jsx("span", { className: "lbd-row-text", children: jsx("span", { children: name }) }), onView ? lbdIconBtn("Eye", `View ${name}`, onView) : null, onDelete ? lbdIconBtn("Trash2", `Delete ${name}`, onDelete) : null, onRemove ? lbdIconBtn("X", `Remove ${name}`, onRemove) : null] });
}

function VhSwitch({ on, set }) {
  return jsxs("button", { type: "button", role: "switch", "aria-checked": on, "aria-label": "Send to Xero", className: "xswitch", onClick: () => set(!on), children: ["Send to Xero", jsx("span", { className: "xsw" + (on ? " on" : ""), children: jsx("i", {}) })] });
}

function VehicleRepairForm({ item, onBack, onSaved }) {
  const [date, setDate] = useState("");
  const [contactText, setContactText] = useState("");
  const [picked, setPicked] = useState(null);
  const [options, setOptions] = useState([]);
  const [failed, setFailed] = useState(false);
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState(null);
  const [xeroOn, setXeroOn] = useState(true);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const reqId = useRef(0);
  const contactOk = !!picked && picked.name === contactText;
  const ready = !!date && contactOk && !!file;
  useEffect(() => {
    const q = contactText.trim();
    if (q.length < 2 || (picked && picked.name === contactText)) { setOptions([]); return void 0; }
    const id = ++reqId.current;
    const timer = setTimeout(async () => {
      try { const items = await contactSearch(q); if (id === reqId.current) { setOptions(items); setFailed(false); } }
      catch (e) { if (id === reqId.current) { setOptions([]); setFailed(true); } }
    }, 250);
    return () => clearTimeout(timer);
  }, [contactText, picked]);
  const save = async () => {
    if (busy) return;
    if (!ready) { setTried(true); return; }
    setBusy(true); setMsg("");
    try {
      const pdf = await toPdf(file);
      const named = renameFile(pdf, repairFileName(date, item, picked.name, pdf));
      if (named.size > 25 * 1024 * 1024) throw new Error(`${named.name} is too large. The limit is 25 MB.`);
      let doc;
      if (PREVIEW_BYPASS_AUTH) doc = { id: `d${Date.now()}`, name: named.name, itemId: `pv-${Date.now()}`, kind: "invoice" };
      else { const up = await docUpload(item.id, named, false, "Repairs"); doc = { id: `d${Date.now()}`, name: up.name, itemId: up.id, kind: "invoice" }; }
      let sent = false, why = "";
      if (xeroOn && !PREVIEW_BYPASS_AUTH) { try { await docSendXero(doc.itemId); sent = true; } catch (e) { why = e.message || ""; } }
      else if (xeroOn) sent = true;
      await repairAdd(item.id, { date, contactId: picked.id, contactName: picked.name, notes: notes.trim(), docs: [doc] });
      onSaved(xeroOn && !sent ? `Saved, but the tax invoice could not be sent to Xero${why ? ` (${why})` : ""}.` : sent ? "Repair saved, tax invoice sent to Xero." : "Repair saved, tax invoice not sent to Xero.");
    } catch (e) { setBusy(false); setMsg(e.message || "That did not save. Try again."); }
  };
  const hint = picked && picked.name === contactText ? "Xero contact selected" : contactText.trim() && failed ? "Could not read the Xero contacts. Try again." : contactText.trim().length >= 2 && !options.length ? "No match yet. Pick a contact from the list." : "";
  return jsxs("div", { className: "dates xf xovw xovt", children: [
    vhHead(fleetLabel(item), onBack, null, fleetIcon(item)),
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Add Repair", children: [
      lbdSubhead(iconLibrary("cogs"), "Add Repair"),
      jsxs("div", { className: "vh-form", children: [
        lbdDateField("Date", date, setDate, tried && !date),
        lbdField("Contact", jsx("input", { className: "xin", style: tried && !contactOk ? { borderColor: "var(--lbd-critical-red)" } : void 0, "aria-label": "Contact", autoComplete: "off", placeholder: "Start typing a name", value: contactText, onChange: (e) => { setContactText(e.target.value); if (picked && picked.name !== e.target.value) setPicked(null); } })),
        options.length ? jsx("div", { className: "lbd-rows vh-opts", role: "listbox", "aria-label": "Xero contacts", children: options.map((o) => jsx("button", { type: "button", role: "option", className: "lbd-row", onClick: () => { setOptions([]); setPicked(o); setContactText(o.name); }, children: jsx("span", { className: "lbd-row-text", children: jsx("span", { children: o.name }) }) }, o.id)) }) : null,
        hint ? jsx("span", { className: "vh-hint", children: hint }) : null,
        lbdField("Notes", jsx("textarea", { className: "xin xtxt", "aria-label": "Notes", value: notes, onChange: (e) => setNotes(e.target.value) })),
        jsx(VhDrop, { label: REPAIR_DOC_LABEL, hint: "Drag and drop a file here", bad: tried && !file, onFiles: (fl) => setFile(fl[0]) }),
        file ? jsx(VhFileRow, { name: repairFileName(date || todayISO(), item, contactText, { name: asPdfName(file.name) }), onRemove: () => setFile(null) }) : null,
        file ? jsx(VhSwitch, { on: xeroOn, set: setXeroOn }) : null,
        lbdAlert(msg)
      ] }),
      jsxs("div", { className: "xtiles", children: [
        lbdCancelBtn(onBack, busy),
        lbdSaveBtn(busy, "Confirm Add", save)
      ] })
    ] })
  ] });
}

function VehicleServiceForm({ item, entry, onBack, onChange, onDone }) {
  const editing = entry || null;
  const existingDocs = editing ? entryDocs(editing) : [];
  const existingService = existingDocs.find(isServiceDoc);
  const existingExtras = existingDocs.filter((d) => !isServiceDoc(d));
  const [date, setDate] = useState(editing ? editing.date : "");
  const [notes, setNotes] = useState(editing ? editing.notes || "" : "");
  const [nextDate, setNextDate] = useState(editing ? editing.nextDate || "" : "");
  const [nextKm, setNextKm] = useState(editing && editing.nextKm ? String(editing.nextKm) : "");
  const [svcKm, setSvcKm] = useState(editing && editing.svcKm ? String(editing.svcKm) : "");
  const [xeroOn, setXeroOn] = useState(true);
  const [tried, setTried] = useState(false);
  const [svcFile, setSvcFile] = useState(null);
  const [extras, setExtras] = useState([]);
  const [ask, setAsk] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const ready = !!date && Number(svcKm) > 0 && !!nextDate && Number(nextKm) > 0 && !!(svcFile || existingService);
  const shown = (file, kind) => { const n = { name: asPdfName(file.name) }; return !date ? n.name : kind === "service" ? serviceFileName(date, item, n) : extraFileName(date, n, []); };
  const save = async () => {
    if (busy) return;
    if (!ready) { setTried(true); return; }
    setMsg("");
    const id = editing && editing.id !== "legacy" ? editing.id : `s${Date.now()}`;
    let docs = ((editing && editing.docs) || []).slice();
    let url = (editing && editing.url) || "";
    const stage = [];
    setBusy(true);
    try {
      if (svcFile) { const pdf = await toPdf(svcFile); stage.push({ kind: "service", file: renameFile(pdf, serviceFileName(date, item, pdf)) }); }
      for (const f of extras) { const pdf = await toPdf(f); stage.push({ kind: "extra", file: renameFile(pdf, extraFileName(date, pdf, docs.map((d) => d.name).concat(stage.map((x) => x.file.name)))) }); }
    } catch (e) { setBusy(false); setMsg(e.message || "That file could not be converted to a PDF."); return; }
    const added = [];
    let failed = "", xeroFailed = false, xeroWhy = "", sentToXero = false;
    const hadService = stage.some((x) => x.kind === "service");
    for (const s of stage) {
      if (s.file.size > 25 * 1024 * 1024) { failed = `${s.file.name} is too large. The limit is 25 MB.`; continue; }
      try {
        let rec;
        if (PREVIEW_BYPASS_AUTH) rec = { id: `d${Date.now()}${added.length}`, name: s.file.name, url: "", kind: s.kind };
        else { const up = await docUpload(item.id, s.file, s.kind === "service"); rec = { id: `d${Date.now()}${added.length}`, name: up.name, url: "", itemId: up.id, kind: s.kind }; }
        if (s.kind === "service") {
          if (PREVIEW_BYPASS_AUTH && xeroOn) sentToXero = true;
          if (existingService) {
            if (existingService.id.endsWith("-link")) url = "";
            else if (existingService.itemId && existingService.itemId !== rec.itemId) docDelete(existingService.itemId).catch(() => {});
            docs = docs.filter((d) => d.id !== existingService.id);
          }
          if (!PREVIEW_BYPASS_AUTH && xeroOn) { try { await docSendXero(rec.itemId); sentToXero = true; } catch (e) { xeroFailed = true; xeroWhy = e.message || ""; } }
        }
        added.push(rec);
      } catch (e) { failed = e.message || "The upload did not go through. Try again."; }
    }
    setBusy(false);
    const entryNew = { id, date, url, notes: notes.trim(), nextDate, nextKm: nextKm ? Number(nextKm) : 0, svcKm: svcKm ? Number(svcKm) : 0, docs: [...added, ...docs] };
    const base = item.serviceHistory || [];
    const history = base.some((x) => x.id === id) ? base.map((x) => x.id === id ? { ...x, ...entryNew } : x) : [entryNew, ...base];
    onChange({ ...item, serviceHistory: history, lastService: history.map((x) => x.date).sort().pop() });
    onDone(failed || (xeroFailed ? `Saved, but it could not be sent to Xero${xeroWhy ? ` (${xeroWhy})` : ""}.` : ""), !failed && !xeroFailed && hadService ? (sentToXero ? "Document uploaded, tax invoice sent to Xero." : "Document uploaded, tax invoice not sent to Xero.") : "");
  };
  const askDelete = (d) => setAsk({ d });
  const doDelete = async (d) => {
    setAsk(null); setMsg("");
    try {
      if (!PREVIEW_BYPASS_AUTH && d.itemId) await docDelete(d.itemId);
      const base = item.serviceHistory || [];
      onChange({ ...item, serviceHistory: base.map((x) => x.id === editing.id ? { ...x, docs: (x.docs || []).filter((y) => y.id !== d.id), url: d.id.endsWith("-link") ? "" : x.url } : x) });
      onBack("deleted");
    } catch (e) { setMsg(e.message || "Could not delete that document. Try again."); }
  };
  return jsxs("div", { className: "dates xf xovw xovt", children: [
    vhHead(fleetLabel(item), () => onBack(), null, fleetIcon(item)),
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": editing ? "Edit Service" : "Add Service", children: [
      lbdSubhead(iconLibrary("cogs"), editing ? "Edit Service" : "Add Service"),
      jsxs("div", { className: "vh-form", children: [
        lbdDateField("Service Date", date, setDate, tried && !date),
        lbdField("Service Odometer Reading (km)", jsx("input", { className: "xin", style: tried && !(Number(svcKm) > 0) ? { borderColor: "var(--lbd-critical-red)" } : void 0, "aria-label": "Service odometer reading in kilometres", inputMode: "numeric", value: svcKm, onChange: (e) => setSvcKm(e.target.value.replace(/\D/g, "")) })),
        lbdField("Notes", jsx("textarea", { className: "xin xtxt", "aria-label": "Notes", value: notes, onChange: (e) => setNotes(e.target.value) })),
        lbdDateField("Next Service Due", nextDate, setNextDate, tried && !nextDate),
        lbdField("Next Service Odometer (km)", jsx("input", { className: "xin", style: tried && !(Number(nextKm) > 0) ? { borderColor: "var(--lbd-critical-red)" } : void 0, "aria-label": "Next service odometer in kilometres", inputMode: "numeric", value: nextKm, onChange: (e) => setNextKm(e.target.value.replace(/\D/g, "")) })),
        jsx(VhDrop, { label: SVC_DOC_LABEL, hint: "Drag and drop a file here", bad: tried && !(svcFile || existingService), onFiles: (fl) => setSvcFile(fl[0]), children: existingService ? jsxs("span", { className: "vh-acts", children: [lbdIconBtn("Eye", `View ${existingService.name}`, () => vhDocOpen(existingService, setMsg)), existingService.itemId ? lbdIconBtn("Trash2", `Delete ${existingService.name}`, () => askDelete(existingService)) : null] }) : null }),
        svcFile ? jsx(VhFileRow, { name: shown(svcFile, "service"), onRemove: () => setSvcFile(null) }) : null,
        svcFile ? jsx(VhSwitch, { on: xeroOn, set: setXeroOn }) : null,
        jsx(VhDrop, { label: "Additional Documents", hint: "Drag and drop files here", many: true, onFiles: (fl) => setExtras((l) => [...l, ...fl]) }),
        existingExtras.map((d) => jsx(VhFileRow, { name: d.name, onView: () => vhDocOpen(d, setMsg), onDelete: d.itemId ? () => askDelete(d) : void 0 }, d.id)),
        extras.map((f, i) => jsx(VhFileRow, { name: shown(f, "extra"), onRemove: () => setExtras((l) => l.filter((_, j) => j !== i)) }, `n${i}`)),
        lbdAlert(msg)
      ] }),
      jsxs("div", { className: "xtiles", children: [
        lbdCancelBtn(() => onBack(), busy),
        lbdSaveBtn(busy, editing ? "Confirm Edit" : "Confirm Add", save)
      ] })
    ] }),
    ask ? lbdDialog({ title: "Delete Document", icon: iconLibrary("Trash2"), lines: [`You are about to delete ${ask.d.name}.`, "This cannot be undone."], onCancel: () => setAsk(null), okLabel: "Delete", onOk: () => doDelete(ask.d) }) : null
  ] });
}

function VehicleService({ item, onChange, onBack }) {
  const [form, setForm] = useState(null);
  const [openId, setOpenId] = useState(null);
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState("");
  const entries = serviceEntries(item);
  if (form) return jsx(VehicleServiceForm, { item, entry: form.entry, onChange, onBack: () => setForm(null), onDone: (m, d) => { setForm(null); setMsg(m); setDone(d); } });
  return jsxs("div", { className: "dates xf xovw xovt", children: [
    vhHead(fleetLabel(item), onBack, null, fleetIcon(item)),
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Service History", children: [
      lbdSubhead(iconLibrary("cogs"), "Service History", lbdIconBtn("Plus", "Add service", () => { setMsg(""); setForm({ entry: null }); })),
      lbdAlert(msg, "vh-msg"),
      entries.length ? jsx("div", { className: "lbd-rows", children: entries.map((e) => {
        const docs = entryDocs(e), svc = docs.find(isServiceDoc), others = docs.filter((d) => !isServiceDoc(d));
        const dl = fmtDMY(parseISO(e.date)), open = openId === e.id;
        return jsxs("div", { className: "vh-entry", children: [
          jsxs("div", { className: "lbd-row", children: [
            jsxs("button", { type: "button", className: "vh-entry-main", "aria-expanded": open, "aria-label": `${open ? "Collapse" : "Expand"} service ${dl}`, onClick: () => setOpenId(open ? null : e.id), children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: dl }) }), jsx(iconLibrary(open ? "ChevronDown" : "ChevronRight"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })] }),
            lbdIconBtn("PencilLine", `Edit service ${dl}`, () => { setMsg(""); setForm({ entry: e }); })
          ] }),
          open ? jsxs("div", { className: "lbd-rows vh-sub", children: [
            lbdRow("Service Odometer Reading", vhNum(e.svcKm)),
            lbdRow("Notes", e.notes),
            svc ? lbdRow(SVC_DOC_LABEL, "View", { onClick: () => vhDocOpen(svc, setMsg), icon: iconLibrary("Eye"), aria: "View" }) : lbdRow(SVC_DOC_LABEL, ""),
            ...others.map((d) => lbdRow(d.name, "View", { onClick: () => vhDocOpen(d, setMsg), icon: iconLibrary("Eye"), aria: "View" })),
            lbdRow("Next Service Due", [e.nextDate ? fmtDMY(parseISO(e.nextDate)) : "", vhNum(e.nextKm)].filter(Boolean).join(" or "))
          ] }) : null
        ] }, e.id);
      }) }) : jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: "No Services Yet" }) })
    ] }),
    done ? lbdDialog({ title: "Service Saved", icon: iconLibrary("cogs"), lines: done, okLabel: "Got it", onOk: () => setDone("") }) : null
  ] });
}

const VH_FIELDS = {
  details: [["year", "Year"], ["make", "Make"], ["model", "Model"], ["colour", "Colour"], ["fuel", "Fuel", "veh"], ["body", "Body Type"]],
  reg: [["rego", "Rego"], ["expiry", "Expiry", "date"], ["serial", "Rego Serial Number"], ["vin", "VIN / Chassis"], ["engine", "Engine Number"], ["compliance", "Compliance Plate / RAV Entry Date"]],
  service: [["serviceProvider", "Service Provider"], ["servicePhone", "Phone"], ["serviceEmail", "Email"], ["serviceBooking", "Booking Link"]]
};

function VehicleRepairs({ item, reloadKey, onAdd }) {
  const [st, setSt] = useState({ status: "loading", items: [] });
  const [openId, setOpenId] = useState(null);
  const [msg, setMsg] = useState("");
  useLbdLive((live) => {
    setSt((s) => ({ ...s, status: "loading" }));
    repairsList(item.id).then((items) => { if (live()) setSt({ status: "ok", items }); }).catch((e) => { if (live()) setSt({ status: "failed", items: [], why: e.message }); });
  }, { deps: [item.id, reloadKey] });
  return jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Repairs and Maintenance", children: [
    lbdSubhead(iconLibrary("cogs"), "Repairs and Maintenance", lbdIconBtn("Plus", "Add repair or maintenance", onAdd)),
    lbdAlert(msg, "vh-msg"),
    lbdAlert(st.status === "failed" && (st.why || "Could not read the repairs."), "vh-msg"),
    st.items.length ? jsx("div", { className: "lbd-rows", children: st.items.map((e) => {
      const open = openId === e.id, dl = fmtDMY(parseISO(e.date));
      const inv = (e.docs || []).find((d) => d.kind === "invoice") || (e.docs || [])[0];
      return jsxs("div", { className: "vh-entry", children: [
        jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": open, "aria-label": `${open ? "Collapse" : "Expand"} repair ${dl}`, onClick: () => setOpenId(open ? null : e.id), children: [jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: dl }), jsx("span", { children: e.contactName })] }), jsx(iconLibrary(open ? "ChevronDown" : "ChevronRight"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })] }),
        open ? jsxs("div", { className: "lbd-rows vh-sub", children: [lbdRow("Notes", e.notes), inv && inv.itemId ? lbdRow(REPAIR_DOC_LABEL, "View", { onClick: () => vhDocOpen(inv, setMsg), icon: iconLibrary("Eye"), aria: "View" }) : lbdRow(REPAIR_DOC_LABEL, "")] }) : null
      ] }, e.id);
    }) }) : st.status === "ok" ? jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: "No Repairs Yet" }) }) : null
  ] });
}

function VehicleDetail({ item, staff, onChange, sub, setSub, onBack }) {
  const f = item;
  const isVehicle = f.group === "Vehicles";
  const [ed, setEd] = useState(null);
  const [repairKey, setRepairKey] = useState(0);
  const [done, setDone] = useState("");
  const [copied, setCopied] = useState("");
  const driverName = fullDriverName(f.driver, staff);
  const driverStaff = staff.find((p) => p.name === driverName);
  const garaged = driverStaff && driverStaff.address ? driverStaff.address : "";
  if (sub === "service") return jsx(VehicleService, { item: f, onChange, onBack: () => setSub(null) });
  if (sub === "repair") return jsx(VehicleRepairForm, { item: f, onBack: () => setSub(null), onSaved: (m) => { setSub(null); setRepairKey((k) => k + 1); setDone(m); } });
  const copy = (key, text) => { try { navigator.clipboard && navigator.clipboard.writeText(String(text)); } catch (_) {} setCopied(key); setTimeout(() => setCopied((c) => c === key ? "" : c), 1500); };
  const cp = (key, label, value, rego) => lbdRow(label, copied === key ? "Copied" : value, { rego: rego && copied !== key, ...(value ? { onClick: () => copy(key, value), aria: "Copy" } : {}) });
  const save = () => { const { _id, ...d } = ed; onChange({ ...f, ...d }); setEd(null); };
  const editBtn = (id, label) => !ed ? lbdIconBtn("PencilLine", `Edit ${label}`, () => setEd({ _id: id, ...Object.fromEntries(VH_FIELDS[id].map(([k]) => [k, f[k] || ""])), ...(id === "details" && isVehicle ? { driver: driverName } : {}) })) : null;
  const tiles = jsxs("div", { className: "xtiles", children: [lbdCancelBtn(() => setEd(null)), lbdMainBtn("Confirm Edit", save)] });
  const setD = (p) => setEd((d) => ({ ...d, ...p }));
  const fieldsFor = (id) => VH_FIELDS[id].filter((x) => x[2] !== "veh" || isVehicle).map(([k, l, t]) => t === "date" ? lbdDateField(l, ed[k], (v) => setD({ [k]: v })) : vhIn(ed, setD, k, l));
  const card = (id, I, title, view) => jsxs("div", { className: "vh-sec", "aria-label": title, children: [
    lbdSubhead(I, title, editBtn(id, title)),
    ed && ed._id === id ? jsxs("div", { className: "vh-form", children: [
      id === "details" && isVehicle ? lbdField("Assigned Driver", jsxs("select", { className: "xin", "aria-label": "Assigned driver", value: ed.driver || DRIVER_NONE, onChange: (e) => setD({ driver: e.target.value === DRIVER_NONE ? "" : e.target.value }), children: [
        ...(ed.driver && !staff.some((p) => p.name === ed.driver) ? [{ name: ed.driver }, ...staff] : staff).slice().sort(byShown).map((p) => jsx("option", { value: p.name, children: preferredFull(p.name) }, p.name)),
        jsx("option", { value: DRIVER_NONE, children: "Unassigned" }, DRIVER_NONE)
      ] })) : null,
      ...fieldsFor(id), tiles
    ] }) : jsx("div", { className: "lbd-rows", children: view })
  ] });
  const expiryNote = f.expiry ? (parseISO(f.expiry) < new Date() ? "This date has passed" : expiryTag(f.expiry)) : "";
  return jsxs("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": fleetLabel(f), children: [
    jsxs("div", { className: "vh-scroll", children: [
      card("details", iconLibrary(fleetIcon(f)), "Details", [
        isVehicle ? lbdRow("Assigned Driver", preferredFull(driverName)) : null,
        lbdRow("Year", f.year), lbdRow("Make", f.make), lbdRow("Model", f.model), lbdRow("Colour", f.colour),
        isVehicle ? lbdRow("Fuel", f.fuel) : null, lbdRow("Body Type", f.body),
        garaged ? lbdRow("Garaged Address", garaged, { onClick: () => window.open(mapsHref(garaged), "_blank", "noopener"), icon: iconLibrary("MapPin"), aria: "Open in maps" }) : lbdRow("Garaged Address", "")
      ].filter(Boolean)),
      card("reg", iconLibrary("FileSignature"), "Registration Details", [
        cp("rego", "Rego", f.rego, true),
        lbdRow("Expiry", f.expiry ? fmtDMY(parseISO(f.expiry)) : "", { sub: expiryNote, subLate: expiryNote === "This date has passed" }),
        cp("serial", "Rego Serial Number", f.serial),
        f.rego ? lbdRow("Registration Check", "VicRoads", { onClick: () => { copy("rego", String(f.rego || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase()); window.open(VICROADS_REGO_CHECK, "_blank", "noopener"); }, icon: iconLibrary("external"), aria: "Open VicRoads Registration Check" }) : lbdRow("Registration Check", ""),
        cp("vin", "VIN / Chassis", f.vin), cp("engine", "Engine Number", f.engine), lbdRow("Compliance Plate / RAV Entry Date", f.compliance)
      ]),
      card("service", iconLibrary("cogs"), "Servicing", [
        f.serviceProvider ? lbdRow("Service Provider", f.serviceProvider, { onClick: () => window.open(mapsHref(f.serviceProvider), "_blank", "noopener"), icon: iconLibrary("MapPin"), aria: "Open in maps" }) : lbdRow("Service Provider", ""),
        f.serviceBooking ? lbdRow("Booking", "Book a Service", { onClick: () => window.open(f.serviceBooking, "_blank", "noopener"), icon: iconLibrary("external"), aria: "Book a Service" }) : lbdRow("Booking", ""),
        f.servicePhone ? lbdRow("Phone", fmtPhone(f.servicePhone), { onClick: () => { window.location.href = `tel:${f.servicePhone.replace(/[^0-9+]/g, "")}`; }, icon: iconLibrary("Phone"), aria: "Call" }) : lbdRow("Phone", ""),
        f.serviceEmail ? cp("semail", "Email", f.serviceEmail) : null,
        lbdRow("Service History", "", { blank: true, onClick: () => setSub("service"), icon: iconLibrary("ChevronRight"), aria: "Open" })
      ].filter(Boolean)),
      jsx(VehicleRepairs, { item: f, reloadKey: repairKey, onAdd: () => setSub("repair") })
    ] }),
    done ? lbdDialog({ title: "Repair Saved", icon: iconLibrary("cogs"), lines: done, okLabel: "Got it", onOk: () => setDone("") }) : null
  ] });
}

// The tile row and the empty card both fleet panes share.
const fleetTiles = (title, list, cur, onPick, subOf, topOf) => jsx("section", { className: "surface lbd-blank-card vh-tilescard", "aria-label": title, children: jsx("div", { className: "vh-tiles", children: list.map((f) => jsxs("button", { type: "button", className: "vh-tile" + (cur && cur.id === f.id ? " on" : ""), "aria-pressed": !!cur && cur.id === f.id, "aria-label": fleetLabel(f), onClick: () => onPick(f.id), children: [
  jsx("span", { className: "lbd-rego", children: topOf(f) }),
  jsx("span", { className: "vh-tile-sub", children: subOf(f) })
] }, f.id)) }) });
const fleetNone = () => jsx("section", { className: "rc-body surface lbd-blank-card vh-body", children: jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: "Nothing to show yet. If this keeps happening, close the app and sign in again." }) }) });
const byRego = (a, b) => String(a.rego || "").localeCompare(String(b.rego || ""), "en", { numeric: true });
const makeModel = (f) => [f.make, f.model].filter(Boolean).join(" ");

// VEHICLES and MACHINERY: one pane for both fleet groups. Vehicles list by rego with the assigned driver under it (the director's car, the Volkswagen, DFP1, is not listed); Machinery lists in the order it is kept with the make and model under it.
function FleetPane({ group, fleet, setFleet, staff }) {
  const machinery = group === "Machinery";
  const title = machinery ? "Machinery" : "Vehicles";
  const [sel, setSel] = useState(null);
  const [sub, setSub] = useState(null);
  const directorCar = (x) => /volkswagen/i.test(String(x.make || "")) || String(x.rego || "").replace(/\s/g, "").toUpperCase() === "DFP1";
  const list = (fleet || []).filter((x) => x.group === group && (machinery || !directorCar(x)));
  if (!machinery) list.sort(byRego);
  const cur = list.find((x) => x.id === sel) || list[0] || null;
  const firstName = (f) => String(preferredFull(fullDriverName(f.driver, staff || [])) || "").split(" ")[0];
  const onChange = (u) => setFleet((all) => all.map((x) => x.id === u.id ? u : x));
  if (cur && sub) return jsx(VehicleDetail, { key: cur.id, item: cur, staff: staff || [], onChange, sub, setSub, onBack: () => setSub(null) });
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [
    vhHead(title, null, null, machinery ? "DoubleCog" : "Car"),
    fleetTiles(title, list, cur, setSel, machinery ? makeModel : (f) => firstName(f) || "Unassigned", (f) => f.rego || NOT_RECORDED),
    cur ? jsx(VehicleDetail, { key: cur.id, item: cur, staff: staff || [], onChange, sub, setSub }) : fleetNone()
  ] });
}

// FLEET FINANCE DETAILS: the third Quick Link. Every vehicle and machine in the fleet, its finance company, contract number and expiry, and the finance contract and other documents kept with it in SharePoint (Finance folder).
const financeDocs = (f) => { try { const l = JSON.parse(f.financeDocs || "[]"); return Array.isArray(l) ? l : []; } catch (e) { return []; } };
const financeEmpty = (f) => !f.finance && !f.contract && !f.financeExpiry && !financeDocs(f).length;

function FinanceDetail({ item, onChange }) {
  const f = item;
  const [ed, setEd] = useState(null);
  const [newContract, setNewContract] = useState(null);
  const [extras, setExtras] = useState([]);
  const [removed, setRemoved] = useState([]);
  const [ask, setAsk] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const docs = financeDocs(f);
  const contract = docs.find((d) => d.kind === "contract");
  const extraDocs = docs.filter((d) => d.kind !== "contract");
  const label = cleanName(fleetLabel(f));
  const stop = () => { setEd(null); setNewContract(null); setExtras([]); setRemoved([]); setAsk(null); };
  const begin = () => { setMsg(""); setEd({ finance: f.finance || "", contract: f.contract || "", financeExpiry: f.financeExpiry || "" }); };
  const setD = (p) => setEd((d) => ({ ...d, ...p }));
  const shown = (file, kind) => kind === "contract" ? `Finance Contract ${label}${fileExt({ name: asPdfName(file.name) })}` : extraFileName(todayISO(), { name: asPdfName(file.name) }, []);
  const save = async () => {
    if (busy) return;
    setMsg("");
    setBusy(true);
    let list = docs.filter((d) => !removed.includes(d.id));
    let failed = "";
    try {
      for (const id of removed) { const d = docs.find((x) => x.id === id); if (d && d.itemId && !PREVIEW_BYPASS_AUTH) await docDelete(d.itemId); }
    } catch (e) { failed = e.message || "Could not delete a document."; }
    const queue = [];
    if (newContract) queue.push({ kind: "contract", raw: newContract });
    extras.forEach((raw) => queue.push({ kind: "extra", raw }));
    for (const q of queue) {
      try {
        const pdf = await toPdf(q.raw);
        const file = q.kind === "contract" ? renameFile(pdf, `Finance Contract ${label}${fileExt(pdf)}`) : renameFile(pdf, extraFileName(todayISO(), pdf, list.map((d) => d.name)));
        if (file.size > 25 * 1024 * 1024) { failed = `${file.name} is too large. The limit is 25 MB.`; continue; }
        let rec;
        if (PREVIEW_BYPASS_AUTH) rec = { id: `f${Date.now()}${list.length}`, name: file.name, itemId: "", kind: q.kind };
        else { const up = await docUpload(f.id, file, q.kind === "contract", "Finance"); rec = { id: `f${Date.now()}${list.length}`, name: up.name, itemId: up.id, kind: q.kind }; }
        if (q.kind === "contract") list = list.filter((d) => d.kind !== "contract");
        list = [rec, ...list];
      } catch (e) { failed = e.message || "The upload did not go through. Try again."; }
    }
    setBusy(false);
    onChange({ ...f, finance: ed.finance.trim(), contract: ed.contract.trim(), financeExpiry: ed.financeExpiry, financeDocs: list.length ? JSON.stringify(list) : "" });
    stop();
    if (failed) setMsg(failed);
  };
  const askRemove = (d) => setAsk({ lines: [`Remove ${d.name} when you save?`, "It is deleted from SharePoint and cannot be undone."], onOk: () => { setAsk(null); setRemoved((r) => [...r, d.id]); } });
  const expiryNote = f.financeExpiry ? (parseISO(f.financeExpiry) < new Date() ? "This date has passed" : expiryTag(f.financeExpiry)) : "";
  const copyContract = () => { try { navigator.clipboard && navigator.clipboard.writeText(String(f.contract)); } catch (_) {} setCopied(true); setTimeout(() => setCopied(false), 1500); };
  const docRow = (d) => lbdRow(d.name, d.itemId ? "View" : "", { blank: true, ...(d.itemId ? { onClick: () => vhDocOpen(d, setMsg), icon: iconLibrary("Eye"), aria: "View" } : {}) });
  const view = jsxs("div", { className: "lbd-rows", children: [
    lbdRow("Finance Company", f.finance),
    lbdRow("Contract Number", copied ? "Copied" : f.contract, f.contract ? { onClick: copyContract, aria: "Copy" } : {}),
    lbdRow("Finance Expiry", f.financeExpiry ? fmtDMY(parseISO(f.financeExpiry)) : "", { sub: expiryNote, subLate: expiryNote === "This date has passed" }),
    contract ? docRow(contract) : null,
    ...extraDocs.map(docRow)
  ] });
  const keptContract = contract && !removed.includes(contract.id) ? contract : null;
  const edit = ed ? jsxs("div", { className: "vh-form", children: [
    vhIn(ed, setD, "finance", "Finance Company"),
    vhIn(ed, setD, "contract", "Contract Number"),
    lbdDateField("Finance Expiry", ed.financeExpiry, (v) => setD({ financeExpiry: v })),
    jsx(VhDrop, { label: "Finance Contract", hint: "Drag and drop a file here", onFiles: (fl) => setNewContract(fl[0]) }),
    keptContract && !newContract ? jsx(VhFileRow, { name: keptContract.name, onView: keptContract.itemId ? () => vhDocOpen(keptContract, setMsg) : void 0, onDelete: keptContract.itemId ? () => askRemove(keptContract) : void 0 }) : null,
    newContract ? jsx(VhFileRow, { name: shown(newContract, "contract"), onRemove: () => setNewContract(null) }) : null,
    jsx(VhDrop, { label: "Additional Documents", hint: "Roadworthy, repairs or anything related. Drag and drop files here", many: true, onFiles: (fl) => setExtras((l) => [...l, ...fl]) }),
    ...extraDocs.filter((d) => !removed.includes(d.id)).map((d) => jsx(VhFileRow, { name: d.name, onView: d.itemId ? () => vhDocOpen(d, setMsg) : void 0, onDelete: d.itemId ? () => askRemove(d) : void 0 }, d.id)),
    ...extras.map((fl, i) => jsx(VhFileRow, { name: shown(fl, "extra"), onRemove: () => setExtras((l) => l.filter((_, j) => j !== i)) }, `n${i}`)),
    jsxs("div", { className: "xtiles", children: [lbdCancelBtn(stop, busy), lbdSaveBtn(busy, "Confirm Edit", save)] })
  ] }) : null;
  return jsxs("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": `${fleetLabel(f)} finance`, children: [
    jsxs("div", { className: "vh-scroll", children: [
      jsxs("div", { className: "vh-sec", children: [
        lbdSubhead(iconLibrary("Landmark"), "Finance Details", !ed ? lbdIconBtn("PencilLine", financeEmpty(f) ? "Add Finance Details" : "Edit Finance Details", begin) : null),
        lbdAlert(msg, "vh-msg"),
        ed ? edit : financeEmpty(f) ? jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: "No finance details" }) }) : view
      ] })
    ] }),
    ask ? lbdDialog({ title: "Remove Document", icon: iconLibrary("Trash2"), lines: ask.lines, onCancel: () => setAsk(null), okLabel: "Remove", onOk: ask.onOk }) : null
  ] });
}

function FinancePane({ fleet, setFleet }) {
  const [sel, setSel] = useState(null);
  const list = (fleet || []).slice().sort(byRego);
  const cur = list.find((x) => x.id === sel) || list[0] || null;
  const onChange = (u) => setFleet((all) => all.map((x) => x.id === u.id ? u : x));
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [
    vhHead("Fleet Finance Details", null, null, "Landmark"),
    fleetTiles("Fleet Finance Details", list, cur, setSel, (f) => financeEmpty(f) ? "No finance" : f.finance || "", (f) => fleetLabel(f)),
    cur ? jsx(FinanceDetail, { key: cur.id, item: cur, onChange }) : fleetNone()
  ] });
}

// DFP TOOLS and TEAM TOOLS: the two editors behind the first two Quick Links. DFP Tools are the tools every vehicle is checked against; Team Tools are the tools an assigned driver is checked against (power tools and hand tools). Add, reword and delete a tool: two lines a tool at most, the name and a smaller detail line. The phone Vehicle Tools checks read these lists.
function ToolsPane({ team }) {
  const title = team ? "Team Tools" : "DFP Tools";
  const listCall = team ? teamToolsList : toolsAdminList;
  const adminCall = team ? teamToolsAdmin : toolsAdmin;
  const [state, setState] = useState({ status: "loading", items: [], why: "" });
  const [openId, setOpenId] = useState(null);
  const [name, setName] = useState("");
  const [spec, setSpec] = useState("");
  const [addName, setAddName] = useState("");
  const [addSpec, setAddSpec] = useState("");
  const [addGroup, setAddGroup] = useState(TEAM_TOOLS_GROUPS[0]);
  const [askDel, setAskDel] = useState(false);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  useLbdLive((live) => {
    listCall().then((d) => { if (live()) setState({ status: "ok", items: d.items || [], why: "" }); }).catch((e) => { if (live()) setState({ status: "failed", items: [], why: e.message || "Could not read the tools." }); });
  });
  const run = async (body, after) => {
    if (busy) return;
    setBusy(true);
    setMsg("");
    try {
      const d = await adminCall(body);
      setState({ status: "ok", items: d.items || [], why: "" });
      if (after) after();
    } catch (e) { setMsg(e.message || "That did not save. Try again."); }
    setBusy(false);
  };
  const open = (t) => { setOpenId(t.id); setName(t.item); setSpec(t.spec || ""); setAskDel(false); setMsg(""); };
  const items = state.items;
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": title, children: jsx("div", { className: "card-heading", children: heading(title, jsx(iconLibrary("BsTools"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) }) });
  const addCard = jsxs("section", { className: "surface lbd-blank-card xppecard", "aria-label": "Add Tool", children: [
    jsx("div", { className: "card-heading", children: heading("Add Tool", jsx(iconLibrary("Plus"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) }),
    jsxs("div", { className: "xppefields", children: [
      team ? jsx("select", { className: "xin", "aria-label": "Group", value: addGroup, onChange: (e) => setAddGroup(e.target.value), children: TEAM_TOOLS_GROUPS.map((g) => jsx("option", { value: g, children: g }, g)) }) : null,
      jsx("input", { className: "xin", "aria-label": "Tool name", placeholder: "Tool name", maxLength: 80, value: addName, onChange: (e) => setAddName(e.target.value) }),
      jsx("input", { className: "xin", "aria-label": "Detail, optional", placeholder: "Detail, optional", maxLength: 120, value: addSpec, onChange: (e) => setAddSpec(e.target.value) })
    ] }),
    jsx("div", { className: "xtiles xppetiles", children: jsx("button", { type: "button", className: "abtn main-action", "aria-label": "Add tool", disabled: busy || !addName.trim(), onClick: () => run({ action: "add", ...(team ? { group: addGroup } : {}), item: addName.trim(), spec: addSpec.trim() }, () => { setAddName(""); setAddSpec(""); }), children: jsx(iconLibrary("Check"), { strokeWidth: 1.2, absoluteStrokeWidth: true }) }) })
  ] });
  const itemRow = (t) => jsxs("div", { className: "lbd-item", children: [
    jsx("div", { className: "lbd-row", children: jsxs("button", { type: "button", className: "xppebtn", "aria-expanded": openId === t.id, "aria-label": `Edit ${t.item}`, onClick: () => openId === t.id ? setOpenId(null) : open(t), children: [
      jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: t.item }), t.spec ? jsx("small", { children: t.spec }) : null] }),
      jsx(iconLibrary("ChevronDown"), { className: "xppechev" + (openId === t.id ? " on" : ""), strokeWidth: 1.2, absoluteStrokeWidth: true })
    ] }) }),
    openId === t.id ? jsxs("div", { className: "xppeedit", children: [
      jsx("input", { className: "xin", "aria-label": "Tool name", maxLength: 80, value: name, onChange: (e) => setName(e.target.value) }),
      jsx("input", { className: "xin", "aria-label": "Detail", placeholder: "Detail, optional", maxLength: 120, value: spec, onChange: (e) => setSpec(e.target.value) }),
      jsxs("div", { className: "xtiles xppetiles", children: [
        jsx("button", { type: "button", className: "abtn cancel" + (askDel ? " armed" : ""), "aria-label": askDel ? "Tap again to delete" : "Delete", disabled: busy, onClick: () => askDel ? run({ action: "delete", id: t.id }, () => setOpenId(null)) : setAskDel(true), children: jsx(iconLibrary("Trash2"), { strokeWidth: 1.2, absoluteStrokeWidth: true }) }),
        jsx("button", { type: "button", className: "abtn main-action", "aria-label": "Save tool", disabled: busy || !name.trim(), onClick: () => run({ action: "edit", id: t.id, item: name.trim(), spec: spec.trim() }, () => setOpenId(null)), children: jsx(iconLibrary("Check"), { strokeWidth: 1.2, absoluteStrokeWidth: true }) })
      ] })
    ] }) : null
  ] }, t.id);
  const listCard = jsx("section", { className: "surface lbd-blank-card", "aria-label": title, children: jsxs("div", { className: "xelist", children: [
    lbdSubhead(iconLibrary("BsTools"), `${team ? "Assigned Driver Tools" : "DFP Provided Tools"}, ${items.length} tools`),
    jsx("div", { className: "lbd-rows", children: items.map(itemRow) }),
    state.status === "loading" ? jsx("div", { className: "xempty", children: "Loading" }) : null,
    state.status === "failed" ? jsx("div", { className: "xerr", children: state.why }) : null,
    msg ? jsx("div", { className: "xerr", children: msg }) : null
  ] }) });
  return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: [head, addCard, listCard] });
}

// TIME PICKER (Hours pane): a field showing the time; tapping it opens scroll wheels for hour, minutes (every 15) and AM or PM right under it. The value is kept as "HH:MM".
const BIZ_ITEM = 32;
const BIZ_HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((v) => ({ value: v, label: String(v) }));
const BIZ_MINS = [0, 15, 30, 45].map((v) => ({ value: v, label: String(v).padStart(2, "0") }));
const BIZ_AMPM = [{ value: "am", label: "AM" }, { value: "pm", label: "PM" }];
function BizWheel({ items, selected, onPick, label }) {
  const ref = useRef(null);
  const at = Math.max(0, items.findIndex((i) => i.value === selected));
  useEffect(() => { if (ref.current) ref.current.scrollTo({ top: at * BIZ_ITEM }); }, []);
  const onScroll = (e) => {
    const n = Math.min(items.length - 1, Math.max(0, Math.round(e.currentTarget.scrollTop / BIZ_ITEM)));
    if (items[n].value !== selected) onPick(items[n].value);
  };
  return jsxs("div", { ref, className: "biz-wheel", "aria-label": label, onScroll, children: [
    jsx("div", { className: "sp" }),
    items.map((it, n) => jsx("button", { type: "button", className: it.value === selected ? "on" : "", onClick: () => { if (ref.current) ref.current.scrollTo({ top: n * BIZ_ITEM, behavior: "smooth" }); onPick(it.value); }, children: it.label }, it.value)),
    jsx("div", { className: "sp" })
  ] });
}
function BizTimePick({ label, value, onChange, open, setOpen }) {
  const [hh, mm] = String(value).split(":").map(Number);
  const h12 = hh % 12 || 12;
  const ampm = hh < 12 ? "am" : "pm";
  const near = BIZ_MINS.reduce((a, b) => Math.abs(b.value - mm) < Math.abs(a.value - mm) ? b : a).value;
  const set = (nh, nm, np) => { const h = (nh % 12) + (np === "pm" ? 12 : 0); onChange(`${String(h).padStart(2, "0")}:${String(nm).padStart(2, "0")}`); };
  return jsxs("div", { className: "biz-time", children: [
    lbdField(label, jsxs("div", { className: "xdate", children: [
      jsx("button", { type: "button", className: "xin biz-time-btn", "aria-label": label, "aria-expanded": open, onClick: () => setOpen(!open) }),
      jsx("span", { className: "xdtxt", children: bizClock(value) }),
      jsx(iconLibrary("Clock"), { className: "xdico", strokeWidth: 1.4 })
    ] })),
    open ? jsxs("div", { className: "biz-wheels", children: [
      jsx(BizWheel, { label: "Hour", items: BIZ_HOURS, selected: h12, onPick: (v) => set(v, near, ampm) }),
      jsx(BizWheel, { label: "Minutes", items: BIZ_MINS, selected: near, onPick: (v) => set(h12, v, ampm) }),
      jsx(BizWheel, { label: "AM or PM", items: BIZ_AMPM, selected: ampm, onPick: (v) => set(h12, near, v) })
    ] }) : null
  ] });
}

// HOURS: the hours of business (Monday to Friday) that push notifications follow. Opens in the right hand column.
function HoursPane() {
  const [start, setStart] = useState(getBizHours().start);
  const [end, setEnd] = useState(getBizHours().end);
  const [base, setBase] = useState(getBizHours());
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
    profileApi("/api/push/business").then((b) => { if (b && b.start && b.end) { setBizHours({ start: b.start, end: b.end }); setBase({ start: b.start, end: b.end }); setStart(b.start); setEnd(b.end); } }).catch(() => {});
    return void 0;
  }, []);
  const [openKey, setOpenKey] = useState(null);
  const pick = (label, key, value, setValue) => jsx(BizTimePick, { label, value, open: openKey === key, setOpen: (o) => setOpenKey(o ? key : null), onChange: (v) => { setValue(v); setMsg(""); setOk(false); } });
  const save = async () => {
    if (end <= start) { setMsg("Finish must be after start"); setOk(false); return; }
    setBusy(true);
    try {
      if (!PREVIEW_BYPASS_AUTH) {
        const r = await profileApi("/api/push/business", { method: "POST", body: JSON.stringify({ start, end }) });
        if (!r || !r.ok) throw new Error("no");
      }
      setBizHours({ start, end });
      setBase({ start, end });
      setMsg("Saved"); setOk(true);
    } catch (e) { setMsg("That did not work, try again"); setOk(false); }
    setBusy(false);
  };
  const cancel = () => { setStart(base.start); setEnd(base.end); setMsg(""); setOk(false); };
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [
    lbdPaneHead("DFP Hours", "Clock"),
    jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": "Business Hours", children: jsx("div", { className: "vh-scroll", children: [jsxs("div", { className: "vh-sec", children: [
      lbdSubhead(iconLibrary("Clock"), "Business Hours"),
      jsxs("div", { className: "vh-form", children: [
        pick("Start", "start", start, setStart),
        pick("Finish", "end", end, setEnd),
        jsx("span", { className: "vh-msg" + (ok ? " ok" : msg ? " late" : ""), role: msg && !ok ? "alert" : void 0, children: msg || "Notifications follow these hours" }),
        jsxs("div", { className: "xtiles", children: [
          lbdCancelBtn(cancel, busy),
          lbdSaveBtn(busy, "Confirm Edit", save)
        ] })
      ] })
    ] }), jsx(TradeBreakSection, {})] }) })
  ] });
}

// BUSINESS CLOSED: the first and last day the business is closed over Christmas. A section of the DFP Hours pane, under the business hours.
function TradeBreakSection() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [saved, setSaved] = useState(null);
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
    profileApi("/api/push/trade-break").then((b) => { if (b && b.from && b.to) { setFrom(b.from); setTo(b.to); setSaved(b); } }).catch(() => {});
    return void 0;
  }, []);
  const bad = !!from && !!to && to < from;
  const save = async () => {
    if (!from || !to) { setMsg("Choose both dates"); setOk(false); return; }
    if (bad) { setMsg("Last day must be on or after the first day"); setOk(false); return; }
    setBusy(true);
    try {
      if (!PREVIEW_BYPASS_AUTH) {
        const r = await profileApi("/api/push/trade-break", { method: "POST", body: JSON.stringify({ from, to }) });
        if (!r || !r.ok) throw new Error("no");
        setSaved(r);
      }
      setMsg("Saved"); setOk(true);
    } catch (e) { setMsg("That did not work, try again"); setOk(false); }
    setBusy(false);
  };
  const cancel = () => { setFrom(saved ? saved.from : ""); setTo(saved ? saved.to : ""); setMsg(""); setOk(false); };
  const savedLine = saved && saved.at ? `Last saved ${saved.at}${saved.by ? " by " + saved.by : ""}` : "";
  return jsxs("div", { className: "vh-sec", "aria-label": "Business Closed", children: [
    lbdSubhead(iconLibrary("CalendarDays"), "Business closed"),
    jsxs("div", { className: "vh-form", children: [
      lbdDateField("First day", from, (v) => { setFrom(v); setMsg(""); setOk(false); }, bad),
      lbdDateField("Last day", to, (v) => { setTo(v); setMsg(""); setOk(false); }, bad),
      jsx("span", { className: "vh-msg" + (ok ? " ok" : msg ? " late" : ""), role: msg && !ok ? "alert" : void 0, children: msg || savedLine || "Set once a year" }),
      jsxs("div", { className: "xtiles", children: [
        lbdCancelBtn(cancel, busy),
        lbdSaveBtn(busy, saved ? "Confirm Edit" : "Confirm Add", save)
      ] })
    ] })
  ] });
}

// INCENTIVES: give a team member a lunch or a voucher with a reason (it goes to their Reservoir notices and the phone Incentives screen), and the list of everything given so far. Opens in the right hand column.
const INC_STATUS = { redeemed: ["Redeemed", "approved"], expired: ["Expired", "rejected"] };
function IncentivesPane() {
  const [people, setPeople] = useState(null);
  const [kinds, setKinds] = useState(["Lunch", "Voucher"]);
  const [items, setItems] = useState([]);
  const [who, setWho] = useState("");
  const [kind, setKind] = useState("");
  const [note, setNote] = useState("");
  const [design, setDesign] = useState("feast");
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(false);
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
  const clear = () => { setWho(""); setKind(""); setNote(""); setAmount(""); setMsg(""); setOk(false); };
  const save = async () => {
    if (!ready) return;
    setBusy(true);
    try {
      if (!PREVIEW_BYPASS_AUTH) {
        const r = await profileApi("/api/incentives", { method: "POST", body: JSON.stringify({ name: chosen.shown, email: chosen.email || "", kind, note: note.trim(), design, amount: needsValue ? Number(amount) || 0 : 0 }) });
        if (!r || !r.ok) throw new Error("no");
      }
      setWho(""); setKind(""); setNote(""); setAmount("");
      setMsg("Incentive sent"); setOk(true);
      loadList();
    } catch (e) { setMsg("That did not work, try again"); setOk(false); }
    setBusy(false);
  };
  const when = (t) => { const d = new Date(String(t || "").replace(" ", "T") + "Z"); return isNaN(d) ? "" : d.toLocaleDateString("en-AU", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Australia/Melbourne" }).replace(/\//g, "."); };
  const select = (label, value, onChange, options, first) => lbdField(label, jsx("select", { className: "xin", value, onChange: (e) => { onChange(e.target.value); setMsg(""); setOk(false); }, children: [first ? jsx("option", { value: "", children: first }, "none") : null, ...options.map(([v, l]) => jsx("option", { value: v, children: l }, v))] }));
  const histRow = (it) => { const [label, hue] = INC_STATUS[it.status] || ["Current", "submitted"]; return jsxs("div", { className: "lbd-row", children: [
    jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: `${String(it.name || "").split(" ")[0]}, ${it.kind}` }), jsx("small", { children: when(it.at) })] }),
    jsx("span", { className: "lbd-row-note", style: { color: statusColour(hue) }, children: label })
  ] }, it.id); };
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [
    lbdPaneHead("Incentives", "Trophy"),
    jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": "Incentives", children: jsxs("div", { className: "vh-scroll", children: [
      jsxs("div", { className: "vh-sec", children: [
        lbdSubhead(iconLibrary("Trophy"), "Send An Incentive"),
        jsxs("div", { className: "vh-form", children: [
          select("Incentive", kind, setKind, kinds.map((k) => [k, k]), "Select an Option"),
          select("Team Member", who, setWho, list.map((x) => [x.id, x.shown]), people ? "Choose a person" : "Loading"),
          needsValue ? lbdField("Value (Dollars)", jsx("input", { className: "xin", inputMode: "numeric", value: amount, placeholder: "How much, for example 25", onChange: (e) => { setAmount(String(e.target.value).replace(/[^0-9]/g, "").slice(0, 4)); setMsg(""); setOk(false); } })) : null,
          select("Card", design, setDesign, INC_CARDS.map((c) => [c.id, c.name])),
          lbdField("Why", jsx("textarea", { className: "xin xtxt", value: note, placeholder: "Say why you are giving it", onChange: (e) => { setNote(e.target.value); setMsg(""); setOk(false); } })),
          jsx("span", { className: "vh-msg" + (ok ? " ok" : msg ? " late" : ""), role: msg && !ok ? "alert" : void 0, children: msg || "Goes to their Reservoir notices" }),
          jsxs("div", { className: "xtiles", children: [lbdCancelBtn(clear, busy), lbdMainBtn(busy ? "Sending" : "Send Incentive", save, !ready)] })
        ] })
      ] }),
      items.length > 0 ? jsxs("div", { className: "vh-sec", children: [lbdSubhead(iconLibrary("CalendarDays"), "Given So Far"), jsx("div", { className: "lbd-rows", children: items.map(histRow) })] }) : null
    ] }) })
  ] });
}

// The Boardroom's own links, shown by the Links row on the Resources card.
const BOARDROOM_LINKS = [{ name: "WorkCover", rows: [
  { label: "Insurer", value: COMPANY.workcover.insurer },
  { label: "Customer Number", value: COMPANY.workcover.customerNumber },
  { label: "Password", value: COMPANY.workcover.password, secret: true, secretKey: "company.workcover.password" },
  { label: "Website", value: COMPANY.workcover.website.replace(/^https?:\/\//, "").replace(/\/$/, ""), kind: "web", href: COMPANY.workcover.website }
] }];
function BoardroomDashboard({ nav, bell, onAvatar, fleet, setFleet, staff, startPane = "" }) {
  const [calOn, setCalOn] = useState(false);
  const [pane, setPane] = useState(startPane || null);
  // The Quick Links: DFP Tools, Team Tools and Fleet Finance Details open their panes in the right hand column; Calendar is the shared one.
  const quickTile = (id, iconName, label) => jsxs("button", { type: "button", className: pane === id ? "tile on" : "tile", "aria-current": pane === id ? "page" : void 0, "aria-label": label, onClick: () => { setCalOn(false); setPane(pane === id ? null : id); }, children: [jsx(iconLibrary(iconName), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, id);
  return lbdComponentPage({
    links: BOARDROOM_LINKS,
    cls: "boardroom", css: BOARDROOM_CSS, nav, bell, onAvatar, self: CID.boardroom,
    left: lbdLeftColumn({
      title: COMPONENT,
      tiles: TILES,
      active: ["tools", "teamtools", "finance"].includes(pane) ? null : pane || (calOn ? null : "home"),
      onPick: (id) => { setCalOn(false); setPane(id === "home" ? null : id); },
      quick: [quickTile("tools", "BsTools", "DFP Tools"), quickTile("teamtools", "BsTools", "Team Tools"), quickTile("finance", "Landmark", "Fleet Finance"), lbdCalendarTile(calOn, () => { setPane(null); setCalOn(!calOn); })]
    }),
    right: calOn ? jsx(LbdCalendar, {}) : pane === "hours" ? jsx(HoursPane, {}) : pane === "incentives" ? jsx(IncentivesPane, {}) : pane === "vehicles" ? jsx(FleetPane, { group: "Vehicles", fleet, setFleet, staff }) : pane === "machinery" ? jsx(FleetPane, { group: "Machinery", fleet, setFleet, staff }) : pane === "tools" ? jsx(ToolsPane, { key: "tools" }) : pane === "teamtools" ? jsx(ToolsPane, { key: "teamtools", team: true }) : pane === "finance" ? jsx(FinancePane, { fleet, setFleet }) : lbdBlankCards()
  });
}

Object.assign(RSV, { BoardroomDashboard });
