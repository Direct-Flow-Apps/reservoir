// business
// Business dashboard: its own file, built to its own JS file (Business-date-vN.js) that the core loads when the Business menu item of the Little Black Dress menu is opened, the same as Finance, Workplace Culture and the Dashboard Template. It is a copy of the Dashboard Template made 20.12.2026, so it starts as a flat dashboard with no sub screens and no functions. It draws no styles of its own: every style comes from little-black-dress.css. Only Core (and React) are imported.
import { useEffect, useRef, useState } from "react";
import BIZ_CSS from "./Business.css";
import { jsx, jsxs, ACCESS, CID, RSV, LbdTasks, LbdMenuBar, LbdTopBar, LbdUpdatesSlot, LbdCalendar, LBD_BLANK_QUICK, iconLibrary, fleetLabel, fullDriverName, preferredFull, fmtDMY, parseISO, fmtPhone, mapsHref, expiryTag, byShown, DRIVER_NONE, NOT_RECORDED, todayISO, profileApi, PREVIEW_BYPASS_AUTH, lbdIco, lbdSubhead, lbdField, lbdDateField, lbdIconBtn, lbdRow, lbdPaneHead, getBizHours, setBizHours, bizClock, renameFile, pickFile, docOpen, docDelete, docUpload, docSendXero, repairsList, repairAdd, contactSearch } from "./sinajee-Core.jsx";

const I_Tile = iconLibrary("Square"), I_Dash = iconLibrary("LayoutDashboard");

// The name of this dashboard, shown in its header bar.
const COMPONENT = "Business";

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const SX_RES = [["Links", "book", true], ["Forms", "checklist"], ["Support", "help"]];
const SX_QUICK = [["Templates", "policies"], ["Guides", "book"]];
const TILES = [["Dashboard", I_Dash, "home"], ["DFP Hours", iconLibrary("Clock"), "hours"], ["Trade Break", iconLibrary("CalendarDays"), "trade"], ["Vehicles", iconLibrary("Car"), "vehicles"], ["Tile Four", I_Tile], ["Tile Five", I_Tile]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

// VEHICLES: the Vehicles tile as panes in the right hand column. The list of DFP vehicles with a search, a vehicle's details (details, registration, servicing, repairs and maintenance), the service history with its add and edit form (service document, extra documents, tax invoice to Xero) and the add repair form. It reads and writes the same fleet records and documents as the old Vehicles screens: the fleet list and its save come from the core as props, the documents and Xero contacts go through the core's document and repair calls.
const vhIn = (d, set, key, label, o = {}) => lbdField(label, jsx("input", { className: "xin" + (key === "rego" ? " lbd-rego" : ""), "aria-label": label, value: d[key] || "", inputMode: o.digits ? "numeric" : void 0, onChange: (e) => set({ [key]: o.digits ? e.target.value.replace(/\D/g, "") : e.target.value }) }));
const vhHead = (title, onBack, extra) => jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": title, children: jsxs("div", { className: "card-heading", children: [heading(title, jsx(iconLibrary("Car"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })), onBack ? jsx("button", { type: "button", className: "ibtn", "aria-label": "Back", onClick: onBack, children: jsx(iconLibrary("ChevronLeft"), { strokeWidth: 1.2, absoluteStrokeWidth: true }) }) : extra || null] }) });
const vhDlg = (title, icon, body, tiles) => jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card", role: "dialog", "aria-label": title, children: [
  jsxs("div", { className: "heading-label", children: [lbdIco(icon), jsx("h2", { children: title })] }),
  ...[].concat(body).map((t, i) => jsx("p", { children: t }, i)),
  jsx("div", { className: "xtiles", children: tiles })
] }) });
const vhNum = (n) => n > 0 ? `${Number(n).toLocaleString("en-AU")} km` : "";
const vhDocOpen = (d, setMsg) => { setMsg(""); if (d.itemId) docOpen(d, false).catch((e) => setMsg(e.message)); else if (d.url) window.open(d.url, "_blank", "noopener"); };

// A drop zone and file picker for one or more documents.
function VhDrop({ label, hint, many, onFiles, bad, children }) {
  const [over, setOver] = useState(false);
  return jsxs("div", { className: "vh-drop" + (over ? " over" : "") + (bad ? " bad" : ""), onDragOver: (e) => { e.preventDefault(); setOver(true); }, onDragLeave: () => setOver(false), onDrop: (e) => { e.preventDefault(); setOver(false); const fl = Array.from(e.dataTransfer.files || []); if (fl.length) onFiles(many ? fl : [fl[0]]); }, children: [
    jsxs("div", { className: "vh-drop-top", children: [jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: label }), jsx("span", { children: hint })] }), children || null, lbdIconBtn("Upload", `Upload ${label}`, () => pickFile((f) => onFiles([f])))] })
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
      const pdf = await RSV.toPdf(file);
      const named = renameFile(pdf, RSV.repairFileName(date, item, picked.name, pdf));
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
    vhHead(fleetLabel(item), onBack),
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Add Repair", children: [
      lbdSubhead(iconLibrary("cogs"), "Add Repair"),
      jsxs("div", { className: "vh-form", children: [
        lbdDateField("Date", date, setDate, tried && !date),
        lbdField("Contact", jsx("input", { className: "xin", style: tried && !contactOk ? { borderColor: "var(--lbd-critical-red)" } : void 0, "aria-label": "Contact", autoComplete: "off", placeholder: "Start typing a name", value: contactText, onChange: (e) => { setContactText(e.target.value); if (picked && picked.name !== e.target.value) setPicked(null); } })),
        options.length ? jsx("div", { className: "lbd-rows vh-opts", role: "listbox", "aria-label": "Xero contacts", children: options.map((o) => jsx("button", { type: "button", role: "option", className: "lbd-row", onClick: () => { setOptions([]); setPicked(o); setContactText(o.name); }, children: jsx("span", { className: "lbd-row-text", children: jsx("span", { children: o.name }) }) }, o.id)) }) : null,
        hint ? jsx("span", { className: "vh-hint", children: hint }) : null,
        lbdField("Notes", jsx("textarea", { className: "xin xtxt", "aria-label": "Notes", value: notes, onChange: (e) => setNotes(e.target.value) })),
        jsx(VhDrop, { label: RSV.REPAIR_DOC_LABEL, hint: "Drag and drop a file here", bad: tried && !file, onFiles: (fl) => setFile(fl[0]) }),
        file ? jsx(VhFileRow, { name: RSV.repairFileName(date || todayISO(), item, contactText, { name: RSV.asPdfName(file.name) }), onRemove: () => setFile(null) }) : null,
        file ? jsx(VhSwitch, { on: xeroOn, set: setXeroOn }) : null,
        msg ? jsx("span", { role: "alert", className: "late", children: msg }) : null
      ] }),
      jsxs("div", { className: "xtiles", children: [
        jsx("button", { type: "button", className: "abtn cancel", disabled: busy, onClick: onBack, children: "Cancel" }),
        jsx("button", { type: "button", className: "abtn main-action", disabled: busy, onClick: save, children: busy ? "Saving" : "Save" })
      ] })
    ] })
  ] });
}

function VehicleServiceForm({ item, entry, onBack, onChange, onDone }) {
  const editing = entry || null;
  const existingDocs = editing ? RSV.entryDocs(editing) : [];
  const existingService = existingDocs.find(RSV.isServiceDoc);
  const existingExtras = existingDocs.filter((d) => !RSV.isServiceDoc(d));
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
  const canDelete = !!ACCESS.business;
  const ready = !!date && Number(svcKm) > 0 && !!nextDate && Number(nextKm) > 0 && !!(svcFile || existingService);
  const shown = (file, kind) => { const n = { name: RSV.asPdfName(file.name) }; return !date ? n.name : kind === "service" ? RSV.serviceFileName(date, item, n) : RSV.extraFileName(date, n, []); };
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
      if (svcFile) { const pdf = await RSV.toPdf(svcFile); stage.push({ kind: "service", file: renameFile(pdf, RSV.serviceFileName(date, item, pdf)) }); }
      for (const f of extras) { const pdf = await RSV.toPdf(f); stage.push({ kind: "extra", file: renameFile(pdf, RSV.extraFileName(date, pdf, docs.map((d) => d.name).concat(stage.map((x) => x.file.name)))) }); }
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
    vhHead(fleetLabel(item), () => onBack()),
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": editing ? "Edit Service" : "Add Service", children: [
      lbdSubhead(iconLibrary("cogs"), editing ? "Edit Service" : "Add Service"),
      jsxs("div", { className: "vh-form", children: [
        lbdDateField("Service Date", date, setDate, tried && !date),
        lbdField("Service Odometer Reading (km)", jsx("input", { className: "xin", style: tried && !(Number(svcKm) > 0) ? { borderColor: "var(--lbd-critical-red)" } : void 0, "aria-label": "Service odometer reading in kilometres", inputMode: "numeric", value: svcKm, onChange: (e) => setSvcKm(e.target.value.replace(/\D/g, "")) })),
        lbdField("Notes", jsx("textarea", { className: "xin xtxt", "aria-label": "Notes", value: notes, onChange: (e) => setNotes(e.target.value) })),
        lbdDateField("Next Service Due", nextDate, setNextDate, tried && !nextDate),
        lbdField("Next Service Odometer (km)", jsx("input", { className: "xin", style: tried && !(Number(nextKm) > 0) ? { borderColor: "var(--lbd-critical-red)" } : void 0, "aria-label": "Next service odometer in kilometres", inputMode: "numeric", value: nextKm, onChange: (e) => setNextKm(e.target.value.replace(/\D/g, "")) })),
        jsx(VhDrop, { label: RSV.SVC_DOC_LABEL, hint: "Drag and drop a file here", bad: tried && !(svcFile || existingService), onFiles: (fl) => setSvcFile(fl[0]), children: existingService ? jsxs("span", { className: "vh-acts", children: [lbdIconBtn("Eye", `View ${existingService.name}`, () => vhDocOpen(existingService, setMsg)), canDelete && existingService.itemId ? lbdIconBtn("Trash2", `Delete ${existingService.name}`, () => askDelete(existingService)) : null] }) : null }),
        svcFile ? jsx(VhFileRow, { name: shown(svcFile, "service"), onRemove: () => setSvcFile(null) }) : null,
        svcFile ? jsx(VhSwitch, { on: xeroOn, set: setXeroOn }) : null,
        jsx(VhDrop, { label: "Additional Documents", hint: "Drag and drop files here", many: true, onFiles: (fl) => setExtras((l) => [...l, ...fl]) }),
        existingExtras.map((d) => jsx(VhFileRow, { name: d.name, onView: () => vhDocOpen(d, setMsg), onDelete: canDelete && d.itemId ? () => askDelete(d) : void 0 }, d.id)),
        extras.map((f, i) => jsx(VhFileRow, { name: shown(f, "extra"), onRemove: () => setExtras((l) => l.filter((_, j) => j !== i)) }, `n${i}`)),
        msg ? jsx("span", { role: "alert", className: "late", children: msg }) : null
      ] }),
      jsxs("div", { className: "xtiles", children: [
        jsx("button", { type: "button", className: "abtn cancel", disabled: busy, onClick: () => onBack(), children: "Cancel" }),
        jsx("button", { type: "button", className: "abtn main-action", disabled: busy, onClick: save, children: busy ? "Saving" : "Save" })
      ] })
    ] }),
    ask ? vhDlg("Delete Document", iconLibrary("Trash2"), [`You are about to delete ${ask.d.name}.`, "This cannot be undone."], [jsx("button", { type: "button", key: "n", className: "abtn cancel", onClick: () => setAsk(null), children: "Cancel" }), jsx("button", { type: "button", key: "y", className: "abtn main-action", onClick: () => doDelete(ask.d), children: "Delete" })]) : null
  ] });
}

function VehicleService({ item, canEdit, onChange, onBack }) {
  const [form, setForm] = useState(null);
  const [openId, setOpenId] = useState(null);
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState("");
  const entries = RSV.serviceEntries(item);
  if (form) return jsx(VehicleServiceForm, { item, entry: form.entry, onChange, onBack: () => setForm(null), onDone: (m, d) => { setForm(null); setMsg(m); setDone(d); } });
  return jsxs("div", { className: "dates xf xovw xovt", children: [
    vhHead(fleetLabel(item), onBack),
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Service History", children: [
      lbdSubhead(iconLibrary("cogs"), "Service History", canEdit ? lbdIconBtn("Plus", "Add service", () => { setMsg(""); setForm({ entry: null }); }) : null),
      msg ? jsx("span", { role: "alert", className: "late vh-msg", children: msg }) : null,
      entries.length ? jsx("div", { className: "lbd-rows", children: entries.map((e) => {
        const docs = RSV.entryDocs(e), svc = docs.find(RSV.isServiceDoc), others = docs.filter((d) => !RSV.isServiceDoc(d));
        const dl = fmtDMY(parseISO(e.date)), open = openId === e.id;
        return jsxs("div", { className: "vh-entry", children: [
          jsxs("div", { className: "lbd-row", children: [
            jsxs("button", { type: "button", className: "vh-entry-main", "aria-expanded": open, "aria-label": `${open ? "Collapse" : "Expand"} service ${dl}`, onClick: () => setOpenId(open ? null : e.id), children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: dl }) }), jsx(iconLibrary(open ? "ChevronDown" : "ChevronRight"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })] }),
            canEdit ? lbdIconBtn("Pencil", `Edit service ${dl}`, () => { setMsg(""); setForm({ entry: e }); }) : null
          ] }),
          open ? jsxs("div", { className: "lbd-rows vh-sub", children: [
            lbdRow("Service Odometer Reading", vhNum(e.svcKm)),
            lbdRow("Notes", e.notes),
            svc ? lbdRow(RSV.SVC_DOC_LABEL, "View", { onClick: () => vhDocOpen(svc, setMsg), icon: iconLibrary("Eye"), aria: "View" }) : lbdRow(RSV.SVC_DOC_LABEL, ""),
            ...others.map((d) => lbdRow(d.name, "View", { onClick: () => vhDocOpen(d, setMsg), icon: iconLibrary("Eye"), aria: "View" })),
            lbdRow("Next Service Due", [e.nextDate ? fmtDMY(parseISO(e.nextDate)) : "", vhNum(e.nextKm)].filter(Boolean).join(" or "))
          ] }) : null
        ] }, e.id);
      }) }) : jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: "No Services Yet" }) })
    ] }),
    done ? vhDlg("Service Saved", iconLibrary("cogs"), done, [jsx("button", { type: "button", key: "g", className: "abtn main-action", onClick: () => setDone(""), children: "Got it" })]) : null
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
  useEffect(() => {
    let off = false;
    setSt((s) => ({ ...s, status: "loading" }));
    repairsList(item.id).then((items) => { if (!off) setSt({ status: "ok", items }); }).catch((e) => { if (!off) setSt({ status: "failed", items: [], why: e.message }); });
    return () => { off = true; };
  }, [item.id, reloadKey]);
  return jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Repairs and Maintenance", children: [
    lbdSubhead(iconLibrary("cogs"), "Repairs and Maintenance", lbdIconBtn("Plus", "Add repair or maintenance", onAdd)),
    msg ? jsx("span", { role: "alert", className: "late vh-msg", children: msg }) : null,
    st.status === "failed" ? jsx("span", { role: "alert", className: "late vh-msg", children: st.why || "Could not read the repairs." }) : null,
    st.items.length ? jsx("div", { className: "lbd-rows", children: st.items.map((e) => {
      const open = openId === e.id, dl = fmtDMY(parseISO(e.date));
      const inv = (e.docs || []).find((d) => d.kind === "invoice") || (e.docs || [])[0];
      return jsxs("div", { className: "vh-entry", children: [
        jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": open, "aria-label": `${open ? "Collapse" : "Expand"} repair ${dl}`, onClick: () => setOpenId(open ? null : e.id), children: [jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: dl }), jsx("span", { children: e.contactName })] }), jsx(iconLibrary(open ? "ChevronDown" : "ChevronRight"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })] }),
        open ? jsxs("div", { className: "lbd-rows vh-sub", children: [lbdRow("Notes", e.notes), inv && inv.itemId ? lbdRow(RSV.REPAIR_DOC_LABEL, "View", { onClick: () => vhDocOpen(inv, setMsg), icon: iconLibrary("Eye"), aria: "View" }) : lbdRow(RSV.REPAIR_DOC_LABEL, "")] }) : null
      ] }, e.id);
    }) }) : st.status === "ok" ? jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: "No Repairs Yet" }) }) : null
  ] });
}

function VehicleDetail({ item, staff, canEdit, onChange, sub, setSub, onBack }) {
  const f = item;
  const isVehicle = f.group === "Vehicles";
  const [ed, setEd] = useState(null);
  const [repairKey, setRepairKey] = useState(0);
  const [done, setDone] = useState("");
  const [copied, setCopied] = useState("");
  const driverName = fullDriverName(f.driver, staff);
  const driverStaff = staff.find((p) => p.name === driverName);
  const garaged = driverStaff && driverStaff.address ? driverStaff.address : "";
  if (sub === "service") return jsx(VehicleService, { item: f, canEdit, onChange, onBack: () => setSub(null) });
  if (sub === "repair") return jsx(VehicleRepairForm, { item: f, onBack: () => setSub(null), onSaved: (m) => { setSub(null); setRepairKey((k) => k + 1); setDone(m); } });
  const copy = (key, text) => { try { navigator.clipboard && navigator.clipboard.writeText(String(text)); } catch (_) {} setCopied(key); setTimeout(() => setCopied((c) => c === key ? "" : c), 1500); };
  const cp = (key, label, value, rego) => lbdRow(label, copied === key ? "Copied" : value, { rego: rego && copied !== key, ...(value ? { onClick: () => copy(key, value), aria: "Copy" } : {}) });
  const save = () => { const { _id, ...d } = ed; onChange({ ...f, ...d }); setEd(null); };
  const editBtn = (id, label) => canEdit && !ed ? lbdIconBtn("Pencil", `Edit ${label}`, () => setEd({ _id: id, ...Object.fromEntries(VH_FIELDS[id].map(([k]) => [k, f[k] || ""])), ...(id === "details" && isVehicle ? { driver: driverName } : {}) })) : null;
  const tiles = jsxs("div", { className: "xtiles", children: [jsx("button", { type: "button", className: "abtn cancel", onClick: () => setEd(null), children: "Cancel" }), jsx("button", { type: "button", className: "abtn main-action", onClick: save, children: "Save" })] });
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
      card("details", iconLibrary("Car"), "Details", [
        isVehicle ? lbdRow("Assigned Driver", preferredFull(driverName)) : null,
        lbdRow("Year", f.year), lbdRow("Make", f.make), lbdRow("Model", f.model), lbdRow("Colour", f.colour),
        isVehicle ? lbdRow("Fuel", f.fuel) : null, lbdRow("Body Type", f.body),
        garaged ? lbdRow("Garaged Address", garaged, { onClick: () => window.open(mapsHref(garaged), "_blank", "noopener"), icon: iconLibrary("MapPin"), aria: "Open in maps" }) : lbdRow("Garaged Address", "")
      ].filter(Boolean)),
      card("reg", iconLibrary("FileSignature"), "Registration Details", [
        cp("rego", "Rego", f.rego, true),
        lbdRow("Expiry", f.expiry ? fmtDMY(parseISO(f.expiry)) : "", { sub: expiryNote, subLate: expiryNote === "This date has passed" }),
        cp("serial", "Rego Serial Number", f.serial),
        f.rego ? lbdRow("Registration Check", "VicRoads", { onClick: () => { copy("rego", String(f.rego || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase()); window.open(RSV.VICROADS_REGO_CHECK, "_blank", "noopener"); }, icon: iconLibrary("external"), aria: "Open VicRoads Registration Check" }) : lbdRow("Registration Check", ""),
        cp("vin", "VIN / Chassis", f.vin), cp("engine", "Engine Number", f.engine), lbdRow("Compliance Plate / RAV Entry Date", f.compliance)
      ]),
      card("service", iconLibrary("cogs"), "Servicing", [
        f.serviceProvider ? lbdRow("Service Provider", f.serviceProvider, { onClick: () => window.open(mapsHref(f.serviceProvider), "_blank", "noopener"), icon: iconLibrary("MapPin"), aria: "Open in maps" }) : lbdRow("Service Provider", ""),
        f.serviceBooking ? lbdRow("Booking", "Book a Service", { onClick: () => window.open(f.serviceBooking, "_blank", "noopener"), icon: iconLibrary("external"), aria: "Book a Service" }) : lbdRow("Booking", ""),
        f.servicePhone ? lbdRow("Phone", fmtPhone(f.servicePhone), { onClick: () => { window.location.href = `tel:${f.servicePhone.replace(/[^0-9+]/g, "")}`; }, icon: iconLibrary("Phone"), aria: "Call" }) : lbdRow("Phone", ""),
        f.serviceEmail ? cp("semail", "Email", f.serviceEmail) : null,
        lbdRow("Service History", "", { blank: true, onClick: () => setSub("service"), icon: iconLibrary("ChevronRight"), aria: "Open" })
      ].filter(Boolean)),
      canEdit ? jsx(VehicleRepairs, { item: f, reloadKey: repairKey, onAdd: () => setSub("repair") }) : null
    ] }),
    done ? vhDlg("Repair Saved", iconLibrary("cogs"), done, [jsx("button", { type: "button", key: "g", className: "abtn main-action", onClick: () => setDone(""), children: "Got it" })]) : null
  ] });
}

function VehiclesPane({ fleet, setFleet, staff, canEdit }) {
  const [sel, setSel] = useState(null);
  const [sub, setSub] = useState(null);
  // The director's car (the Volkswagen, DFP1) is not listed here.
  const directorCar = (x) => /volkswagen/i.test(String(x.make || "")) || String(x.rego || "").replace(/\s/g, "").toUpperCase() === "DFP1";
  const byRego = (a, b) => String(a.rego || "").localeCompare(String(b.rego || ""), "en", { numeric: true });
  const list = (fleet || []).filter((x) => x.group === "Vehicles" && !directorCar(x)).sort(byRego);
  const cur = list.find((x) => x.id === sel) || list[0] || null;
  const driverOf = (f) => preferredFull(fullDriverName(f.driver, staff || []));
  const firstName = (f) => String(driverOf(f) || "").split(" ")[0];
  const onChange = (u) => setFleet((all) => all.map((x) => x.id === u.id ? u : x));
  if (cur && sub) return jsx(VehicleDetail, { key: cur.id, item: cur, staff: staff || [], canEdit, onChange, sub, setSub, onBack: () => setSub(null) });
  const tiles = jsx("section", { className: "surface lbd-blank-card vh-tilescard", "aria-label": "Vehicles", children: jsx("div", { className: "vh-tiles", children: list.map((f) => jsxs("button", { type: "button", className: "vh-tile" + (cur && cur.id === f.id ? " on" : ""), "aria-pressed": !!cur && cur.id === f.id, "aria-label": fleetLabel(f), onClick: () => setSel(f.id), children: [
    jsx("span", { className: "lbd-rego", children: f.rego || NOT_RECORDED }),
    jsx("span", { className: "vh-tile-sub", children: firstName(f) || "Unassigned" })
  ] }, f.id)) }) });
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [
    vhHead("Vehicles"),
    tiles,
    cur ? jsx(VehicleDetail, { key: cur.id, item: cur, staff: staff || [], canEdit, onChange, sub, setSub }) : jsx("section", { className: "rc-body surface lbd-blank-card vh-body", children: jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: "Nothing to show yet. If this keeps happening, close the app and sign in again." }) }) })
  ] });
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
    jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": "Business Hours", children: jsx("div", { className: "vh-scroll", children: jsxs("div", { className: "vh-sec", children: [
      lbdSubhead(iconLibrary("Clock"), "Business Hours"),
      jsxs("div", { className: "vh-form", children: [
        pick("Start", "start", start, setStart),
        pick("Finish", "end", end, setEnd),
        jsx("span", { className: "vh-msg" + (ok ? " ok" : msg ? " late" : ""), role: msg && !ok ? "alert" : void 0, children: msg || "Notifications follow these hours" }),
        jsxs("div", { className: "xtiles", children: [
          jsx("button", { type: "button", className: "abtn cancel", disabled: busy, onClick: cancel, children: "Cancel" }),
          jsx("button", { type: "button", className: "abtn main-action", disabled: busy, onClick: save, children: busy ? "Saving" : "Save" })
        ] })
      ] })
    ] }) }) })
  ] });
}

// TRADE BREAK: the first and last day the business is closed over Christmas. Opens in the right hand column.
function TradeBreakPane() {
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
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [
    lbdPaneHead("Trade Break", "CalendarDays"),
    jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": "Trade Break Dates", children: jsx("div", { className: "vh-scroll", children: jsxs("div", { className: "vh-sec", children: [
      lbdSubhead(iconLibrary("CalendarDays"), "Business closed"),
      jsxs("div", { className: "vh-form", children: [
        lbdDateField("First day", from, (v) => { setFrom(v); setMsg(""); setOk(false); }, bad),
        lbdDateField("Last day", to, (v) => { setTo(v); setMsg(""); setOk(false); }, bad),
        jsx("span", { className: "vh-msg" + (ok ? " ok" : msg ? " late" : ""), role: msg && !ok ? "alert" : void 0, children: msg || savedLine || "Set once a year" }),
        jsxs("div", { className: "xtiles", children: [
          jsx("button", { type: "button", className: "abtn cancel", disabled: busy, onClick: cancel, children: "Cancel" }),
          jsx("button", { type: "button", className: "abtn main-action", disabled: busy, onClick: save, children: busy ? "Saving" : "Save" })
        ] })
      ] })
    ] }) }) })
  ] });
}

function BusinessDashboard({ nav, bell, onAvatar, fleet, setFleet, staff, canEditFleet }) {
  const title = COMPONENT;
  const [calOn, setCalOn] = useState(false);
  const [pane, setPane] = useState(null);

  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.biz });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.biz });
  const dashboardHeaderBar = jsxs("section", { className: "dashboard-header-bar", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, id]) => { const on = id === "home" ? !calOn && !pane : id === pane; return jsxs("button", { type: "button", className: on ? "tile on" : "tile", "aria-current": on ? "page" : void 0, "aria-label": label, onClick: () => { if (id === "home") { setCalOn(false); setPane(null); } else if (id) { setCalOn(false); setPane(id); } }, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label); }) });
  const quick = jsxs("section", { className: "quick-links surface lbd-blank-card", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "quick-grid", children: [...SX_QUICK.map(([l, g]) => jsxs("button", { type: "button", className: "tile", children: [sxIcon(g), jsx("span", { children: l })] }, l)), LBD_BLANK_QUICK[0], jsxs("button", { type: "button", className: calOn ? "tile on" : "tile", "aria-current": calOn ? "page" : void 0, "aria-label": "Calendar", onClick: () => { setPane(null); setCalOn(!calOn); }, children: [sxIcon("calendar"), jsx("span", { children: "Calendar" })] }, "calendar")] })
  ] });
  const resources = jsxs("section", { className: "resources surface lbd-blank-card xf", "aria-label": "Resources", children: [
    jsx("div", { className: "card-heading", children: heading("Resources", sxIcon("resources")) }),
    jsx("div", { className: "card-rows", children: SX_RES.map(([l, g, own]) => jsxs("button", { type: "button", className: "quick-row", children: [own ? sxIcon(g) : null, jsx("strong", { children: l }), sxIcon("external")] }, l)) })
  ] });
  const rightHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Key Dates", children: jsxs("div", { className: "card-heading", children: [heading("Key Dates", sxIcon("calendar")), jsxs("button", { type: "button", className: "lbd-rhead-link", children: ["View Calendar ", sxIcon("arrow")] })] }) });
  const rightBody = jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": "Dates", children: jsx("div", { className: "lbd-rows", children: SX_DATES.map(([d, m, l, t]) => jsxs("button", { type: "button", className: "lbd-row", children: [jsxs("span", { className: "date-tile", children: [jsx("strong", { children: d }), jsx("small", { children: m })] }), jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: l }), jsx("small", { children: t })] }), sxIcon("arrow")] }, l)) }) });
  const help = jsxs("section", { className: "rc-help surface lbd-blank-card xf", "aria-label": "Need Help?", children: [
    jsx("div", { className: "card-heading", children: heading("Need Help?", sxIcon("help")) }),
    jsx("p", { children: "Find answers, submit a request or contact support." }),
    jsxs("button", { type: "button", className: "rc-btn", children: ["Get Support ", sxIcon("arrow")] })
  ] });
  return jsxs("div", { className: "sx biz lbd-screen-background", children: [
    jsx("style", { children: BIZ_CSS }),
    jsxs("div", { className: "sx-shell", children: [header, jsx("main", { children: jsxs("div", { className: "desktop-main", children: [
      navBar,
      jsxs("div", { className: "column", children: [dashboardHeaderBar, tiles, quick] }),
      jsxs("div", { className: "column xf", children: [jsx(LbdTasks, {})] }),
      resources,
      jsx(LbdUpdatesSlot, { children: calOn ? jsx(LbdCalendar, {}) : pane === "hours" ? jsx(HoursPane, {}) : pane === "trade" ? jsx(TradeBreakPane, {}) : pane === "vehicles" ? jsx(VehiclesPane, { fleet, setFleet, staff, canEdit: !!canEditFleet }) : [rightHead, rightBody, help] })
    ] }) })] })
  ] });
}

Object.assign(RSV, { BusinessDashboard });
