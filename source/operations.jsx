// operations
// Operations dashboard: its own file, built to its own JS file (Operations-date-vN.js) that the core loads when the Operations menu item of the Little Black Dress menu is opened, the same as Finance, Workplace Culture, Business and the Dashboard Template. It is a copy of the Dashboard Template made 22.12.2026, so it starts as a flat dashboard with no sub screens and no functions. Global styles come from little-black-dress.css; styles for Operations functions only live in Operations.css. Only Core (and React) are imported. The old Operations Home Screen of the left hand menu is a different screen and is not touched.
import { useEffect, useRef, useState } from "react";
import OPS_CSS from "./Operations.css";
import { jsx, jsxs, ACCESS, CID, RSV, LbdTasks, LbdMenuBar, LbdTopBar, LbdUpdatesSlot, LbdCalendar, LBD_BLANK_QUICK, SamiosLogo, HarrisLogo, iconLibrary, fleetLabel, fullDriverName, preferredFull, fmtDMY, parseISO, fmtPhone, mapsHref, expiryTag, byShown, DRIVER_NONE, NOT_RECORDED, todayISO, profileApi, lbdIco, lbdSubhead, lbdField, lbdDateField, lbdIconBtn, lbdRow, renameFile, pickFile, docOpen, docDelete, docUpload, docSendXero, repairsList, repairAdd, contactSearch, PREVIEW_BYPASS_AUTH } from "./sinajee-Core.jsx";

const I_Tile = iconLibrary("Square"), I_Dash = iconLibrary("LayoutDashboard");

// The name of this dashboard, shown in its header bar.
const COMPONENT = "Operations";

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_RES = [["Links", "book", true], ["Vehicles", "Car", true, "vehicles"], ["Support", "help"]];
// The first two Quick Links open the VBA 360 and Teleca portals in a new browser tab. The logos are library icons (VBA, Teleca).
const SX_QUICK = [["VBA 360", "VBA", "https://adfsvba360.vba.vic.gov.au/adfs/ls?wa=wsignin1.0&wtrealm=urn%3aVBAPrdPortal%3asp2016&wctx=https%3a%2f%2fvba360.vba.vic.gov.au%2fplumbing%2fcc%2f_layouts%2f15%2fAuthenticate.aspx%3fSource%3d%252Fplumbing%252Fcc%252FPages%252Fdefault%252Easpx", "VBA 360"], ["Teleca", "Teleca", "https://teleca.com.au/portal/#/?_k=w1od74", "1300"]];
const TILES = [["Dashboard", I_Dash, "home"], ["New Projects", iconLibrary("FolderPlus")], ["BPC Certificates", iconLibrary("ClipboardCheck")], ["Recycled Water", iconLibrary("Droplets"), "recycled"], ["Book Water Meter", iconLibrary("Meter")], ["Tile Five", I_Tile]];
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

// SUPPLIERS: the Suppliers quick link. One tile per supplier, and under them the branches of the chosen supplier. A branch opens to its address, email and phone, each a link (map, mail, call). Branch details as shown on shop.samios.net.au and the Harris branch pages.
const SUP_LIST = [
  { id: "samios", title: "Samios Plumbing Supplies", short: "Samios", Logo: SamiosLogo, branches: [
    { name: "Airport West", address: "77E Mathews Avenue, Airport West VIC 3042", email: "airportwest@samios.net.au", phone: "03 8582 1812" },
    { name: "Geelong", address: "157 Fyans Street, South Geelong VIC 3220", email: "geelong@samios.net.au", phone: "03 5278 7100" },
    { name: "Ballarat", address: "133A Learmonth Street, Ballarat VIC 3350", email: "ballarat@samios.net.au", phone: "03 4318 6324" }
  ] },
  { id: "harris", title: "Harris", short: "Harris", Logo: HarrisLogo, branches: [
    { name: "Melton", address: "19 Harrison Court, Melton VIC 3337", email: "melton@harristps.com.au", phone: "03 9746 6755" },
    { name: "Hoppers Crossing", address: "21 Horne Street, Hoppers Crossing VIC 3029", email: "hopperscrossing@harristps.com.au", phone: "03 8360 9500" }
  ] }
];

function SuppliersPane() {
  const [sel, setSel] = useState(SUP_LIST[0].id);
  const [open, setOpen] = useState(null);
  const sup = SUP_LIST.find((x) => x.id === sel) || SUP_LIST[0];
  const tel = (v) => `tel:${String(v).replace(/[^0-9+]/g, "")}`;
  const list = [...sup.branches].sort((a, b) => a.name.localeCompare(b.name));
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Suppliers", children: jsx("div", { className: "card-heading", children: heading("Suppliers", jsx(iconLibrary("Truck"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) }) });
  const tiles = jsx("section", { className: "surface lbd-blank-card vh-tilescard", "aria-label": "Suppliers", children: jsx("div", { className: "vh-tiles", children: SUP_LIST.map((x) => jsxs("button", { type: "button", className: "vh-tile" + (sel === x.id ? " on" : ""), "aria-pressed": sel === x.id, "aria-label": x.title, onClick: () => { setSel(x.id); setOpen(null); }, children: [jsx("span", { className: "sup-logo", children: jsx(x.Logo, { size: 40 }) }), jsx("span", { className: "vh-tile-sub", children: x.short })] }, x.id)) }) });
  const body = jsxs("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": sup.title, children: [
    jsxs("div", { className: "vh-scroll", children: [
      jsxs("div", { className: "vh-sec", children: [
        jsx("h3", { className: "xh3", children: [jsx(iconLibrary("MapPin"), { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true }, "i"), sup.title + ", " + list.length + (list.length === 1 ? " branch" : " branches")] }),
        jsx("div", { className: "lbd-rows", children: list.map((b) => {
          const on = open === b.name;
          return jsxs("div", { className: "vh-entry", children: [
            jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": on, "aria-label": `${on ? "Collapse" : "Expand"} ${b.name}`, onClick: () => setOpen(on ? null : b.name), children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: b.name }) }), jsx(iconLibrary(on ? "ChevronDown" : "ChevronRight"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })] }),
            on ? jsxs("div", { className: "lbd-rows vh-sub", children: [
              lbdRow("Address", b.address, { onClick: () => window.open(mapsHref(b.address), "_blank", "noopener"), aria: "Open map", icon: iconLibrary("MapPin") }),
              lbdRow("Email", b.email, { onClick: () => { window.location.href = `mailto:${b.email}`; }, aria: "Send email", icon: iconLibrary("Mail") }),
              lbdRow("Phone", b.phone, { onClick: () => { window.location.href = tel(b.phone); }, aria: "Call", icon: iconLibrary("Phone") })
            ] }) : null
          ] }, b.name);
        }) })
      ] })
    ] })
  ] });
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [head, tiles, body] });
}

// RECYCLED WATER: the Recycled Water tile as panes in the right hand column. The six overview tiles, the list of properties behind each tile, a property's details and Add A Property. Everything comes from AroFlo (matched by street address); only the properties themselves are typed in.
const RW_STAGES = [["r1", "R1", "Undergrounds"], ["r2", "R2", "Rough In"], ["r3", "R3", "Fit Off"]];
const RW_APP = ["r4", "", "Appliances"];
// The four stage cards. The inspection shown on a card is the AroFlo task named R1, R2 or R3: R1 sits on Undergrounds, R2 on Rough In, and R3 on Appliances (it is booked with the appliances visit). Fit Off has none.
const RW_CARDS = [["r1", "Undergrounds", ["r1", "R1"]], ["r2", "Rough In", ["r2", "R2"]], ["r4", "Appliances", ["r3", "R3"]]];
const rwProper = (x) => String(x || "").toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());
// How many details are still empty on a property: consent, house connect, and the AroFlo task number of each of the three stages and of each inspection.
const rwGaps = (j) => ["consent", "hc"].filter((k) => !String(j[k] || "").trim()).length + [RW_STAGES[0], RW_STAGES[1], RW_APP].filter(([k]) => !String((j[k] || {}).t || "").trim()).length + ["r1", "r2", "r3"].filter((k) => !String((j[k] || {}).it || "").trim()).length;
// Everything comes from AroFlo: a stage task Completed with its inspection task still Not Started means that inspection needs booking; R3 needs booking once the Appliances task is scheduled; Booked And Upcoming is any inspection scheduled today or later.
const rwIs = (v, w) => String(v || "").trim().toLowerCase() === w;
const RW_TESTS = {
  all: () => true,
  tb1: (j) => rwIs((j.r1 || {}).st, "completed") && rwIs((j.r1 || {}).ist, "not started"),
  tb2: (j) => rwIs((j.r2 || {}).st, "completed") && rwIs((j.r2 || {}).ist, "not started"),
  tb3: (j) => !!(j.r4 || {}).sd && rwIs((j.r3 || {}).ist, "not started"),
  booked: (j) => ["r1", "r2", "r3"].some((k) => (j[k] || {}).isd && (j[k] || {}).isd >= todayISO()),
  missing: (j) => rwGaps(j) > 0
};
const RW_TILES = [["all", "Total Properties", "Droplets"], ["tb1", "To Book R1", "ClipboardCheck"], ["tb2", "To Book R2", "ClipboardCheck"], ["tb3", "To Book R3", "ClipboardCheck"], ["booked", "Booked And Upcoming", "CalendarDays"], ["missing", "Missing Tasks", "FileText"]];

function RecycledPane() {
  const [jobs, setJobs] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [adding, setAdding] = useState({ address: "", client: "", bpc: "" });
  const [syncing, setSyncing] = useState(false);
  useEffect(() => {
    profileApi("/api/support/recycled").then((j) => { if (j && j.ok) setJobs(j.jobs); else setErr(String(j && j.error || "Recycled Water could not be read.")); }).catch((e) => setErr(String(e && e.message || "Recycled Water could not be read.")));
  }, []);
  // Every property is looked up in AroFlo by its address and every field on its screen is filled from there. One property when its screen is open, or the whole list in rounds. Only the AroFlo fields are taken over, so the inspection choices made meanwhile are never lost.
  const mergeAro = (rows) => {
    const by = {}; rows.forEach((x) => { by[x.id] = x; });
    setJobs((cur) => cur ? cur.map((x) => { const n = by[x.id]; if (!n) return x; const m = { ...x, bpc: n.bpc || "", consent: n.consent || "", hc: n.hc || "", client: n.client || x.client || "", pn: n.pn || "", ap: n.ap || "", ja: n.ja || "", ae: n.ae || "" }; ["r1", "r2", "r3", "r4"].forEach((k) => { m[k] = { ...x[k], it: (n[k] || {}).it || "", ist: (n[k] || {}).ist || "", isd: (n[k] || {}).isd || "", ie: (n[k] || {}).ie || "", t: (n[k] || {}).t || "", st: (n[k] || {}).st || "", ss: (n[k] || {}).ss || "", sa: (n[k] || {}).sa || "", se: (n[k] || {}).se || "", sd: (n[k] || {}).sd || "", ld: (n[k] || {}).ld ? 1 : 0 }; }); return m; }) : cur);
  };
  const syncAro = async (id) => {
    setSyncing(true);
    const since = new Date().toISOString();
    try {
      for (let n = 0; n < 60; n++) {
        const j = await profileApi("/api/support/recycled/sync?" + (id ? "id=" + encodeURIComponent(id) : "since=" + encodeURIComponent(since)));
        if (!(j && j.ok && Array.isArray(j.jobs))) { setErr("AroFlo: " + String(j && j.error || "the details could not be read.")); break; }
        mergeAro(j.jobs);
        setErr(j.error ? "AroFlo: " + j.error : "");
        if (id || j.error || !j.remaining || !j.processed) break;
      }
    } catch (e) { setErr("AroFlo: " + String(e && e.message || "the details could not be read.")); }
    setSyncing(false);
  };
  const syncKey = jobs ? (openId || "all") : "";
  useEffect(() => { if (syncKey) syncAro(syncKey === "all" ? "" : syncKey); }, [syncKey]);
  const save = (next, after) => {
    const before = jobs;
    setJobs(next);
    setBusy(true);
    profileApi("/api/support/recycled", { method: "PUT", body: JSON.stringify({ jobs: next }) }).then((j) => { if (j && j.ok) { setErr(""); if (after) after(); } else { setJobs(before); setErr(String(j && j.error || "That did not save.")); } }).catch((e) => { setJobs(before); setErr(String(e && e.message || "That did not save.")); }).finally(() => setBusy(false));
  };
  const addJob = () => {
    const address = adding.address.trim();
    if (!address) return;
    save([{ id: `r${Date.now().toString(36)}`, address, client: adding.client.trim(), bpc: adding.bpc.trim(), consent: "", hc: "", ref1: "", ref2: "", ug: "", r1: { s: "" }, r2: { s: "" }, r3: { s: "" }, r4: { s: "" } }, ...jobs]);
    setAdding({ address: "", client: "", bpc: "" });
  };
  const list = jobs || [];
  const job = openId ? list.find((x) => x.id === openId) : null;
  const dIco = (n) => jsx(iconLibrary(n), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true });
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Recycled Water", children: jsxs("div", { className: "card-heading", children: [heading("Recycled Water", dIco("Droplets")), job ? lbdIconBtn("ChevronLeft", "Back", () => setOpenId(null)) : null] }) });
  const msg = err ? jsx("span", { role: "alert", className: "late vh-msg", children: err }) : null;
  const ro = (label, value, wait) => lbdRow(label, value || (wait ? "Reading AroFlo" : ""), { blank: true });
  let body;
  if (job) {
    const stageSecs = ([k, name, insp]) => {
      const st = job[k] || { s: "" };
      const ix = job[insp[0]] || {};
      const read = !!job.ja;
      return [
        jsxs("div", { className: "vh-sec", "aria-label": k === "r1" && st.ld ? "Lead In/Dry Tap" : name, children: [
          lbdSubhead(iconLibrary("checklist"), k === "r1" && st.ld ? "Lead In/Dry Tap" : name),
          jsxs("div", { className: "lbd-rows", children: [ro("AroFlo Task", st.t, syncing), ro("AroFlo Status", rwProper(st.st), syncing && !st.sa), ro("AroFlo Substatus", rwProper(st.ss))] }),
          st.se ? jsx("span", { className: "late vh-msg", children: st.se }) : null
        ] }, k),
        jsxs("div", { className: "vh-sec", "aria-label": `${insp[1]} Inspection`, children: [
          lbdSubhead(iconLibrary("checklist"), `${insp[1]} Inspection`),
          jsxs("div", { className: "lbd-rows", children: [
            lbdRow(`${insp[1]} Task`, ix.it, { blank: true, sub: read && !ix.it ? "Missing" : "", subLate: true }),
            lbdRow(`${insp[1]} Status`, rwProper(ix.ist), { blank: true }),
            lbdRow(`${insp[1]} Scheduled`, ix.isd ? fmtDMY(parseISO(ix.isd)) : "", { blank: true })
          ] }),
          ix.ie ? jsx("span", { className: "late vh-msg", children: ix.ie }) : null
        ] }, k + "i")
      ];
    };
    body = jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": job.address, children: jsxs("div", { className: "vh-scroll", children: [
      jsxs("div", { className: "vh-sec", children: [lbdSubhead(iconLibrary("MapPin"), job.address), job.ae ? jsx("span", { className: "late vh-msg", children: job.ae }) : null, msg] }),
      jsxs("div", { className: "vh-sec", "aria-label": "The Numbers", children: [
        lbdSubhead(iconLibrary("checklist"), "The Numbers"),
        jsxs("div", { className: "lbd-rows", children: [ro("Client", job.client, syncing && !job.ja), ro("Consent Number", job.consent), ro("HC/PS Number", job.hc)] })
      ] }),
      ...RW_CARDS.flatMap(stageSecs)
    ] }) });
  } else {
    const rows = list.filter((j) => RW_TESTS[filter] ? RW_TESTS[filter](j) : true);
    const cur = RW_TILES.find((t) => t[0] === filter) || RW_TILES[0];
    body = jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": cur[1], children: jsxs("div", { className: "vh-scroll", children: [
      jsxs("div", { className: "vh-sec", children: [
        lbdSubhead(iconLibrary("Droplets"), cur[1] + ", " + rows.length + (rows.length === 1 ? " property" : " properties")),
        msg,
        jsx("div", { className: "lbd-rows", children: !jobs ? jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: err ? "" : "Loading." }) }) : rows.length === 0 ? jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: "Nothing here." }) }) : rows.map((j) => {
          const gaps = rwGaps(j);
          return jsxs("button", { type: "button", className: "lbd-row", "aria-label": `Open ${j.address}`, onClick: () => setOpenId(j.id), children: [
            jsx("span", { className: "rw-stages", children: RW_STAGES.map(([k, label]) => { const sv = (j[k] || {}).s; return jsx("span", { className: "rw-stage" + (sv === "done" ? " done" : sv === "booked" ? " booked" : ""), children: label }, k); }) }),
            jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: j.address }), gaps > 0 ? jsx("span", { className: "acc", children: `${gaps} Missing` }) : null] }),
            jsx(iconLibrary("ChevronRight"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })
          ] }, j.id);
        }) })
      ] }),
      jsxs("div", { className: "vh-sec", "aria-label": "Add A Property", children: [
        lbdSubhead(iconLibrary("Plus"), "Add A Property"),
        jsxs("div", { className: "vh-form", children: [
          lbdField("Property Address", jsx("input", { className: "xin", "aria-label": "Property Address", maxLength: 200, value: adding.address, onChange: (e) => setAdding({ ...adding, address: e.target.value }) })),
          lbdField("Client", jsx("input", { className: "xin", "aria-label": "Client", maxLength: 80, value: adding.client, onChange: (e) => setAdding({ ...adding, client: e.target.value }) })),
          lbdField("BPC Certificate Number", jsx("input", { className: "xin", "aria-label": "BPC Certificate Number", maxLength: 30, value: adding.bpc, onChange: (e) => setAdding({ ...adding, bpc: e.target.value }) })),
          jsx("div", { className: "xtiles", children: jsx("button", { type: "button", className: "abtn main-action", disabled: busy || !adding.address.trim() || !jobs, onClick: addJob, children: "Add Property" }) })
        ] })
      ] })
    ] }) });
  }
  const tiles = job ? null : jsx("section", { className: "surface lbd-blank-card vh-tilescard", "aria-label": "Recycled Water", children: jsx("div", { className: "vh-tiles rw-tiles", children: RW_TILES.map(([k, label, ic]) => { const n = list.filter(RW_TESTS[k]).length; return jsxs("button", { type: "button", className: "vh-tile" + (filter === k ? " on" : ""), "aria-pressed": filter === k, "aria-label": `${label}, ${n}`, onClick: () => setFilter(k), children: [
    jsx(iconLibrary(ic), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }),
    jsx("span", { className: "rw-n", children: n }),
    jsx("span", { className: "vh-tile-sub rw-label", children: label })
  ] }, k); }) }) });
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [head, tiles, body] });
}

function OperationsDashboard({ nav, bell, onAvatar, fleet, setFleet, staff, canEditFleet }) {
  const title = COMPONENT;
  const [vhOn, setVhOn] = useState(false);
  const [supOn, setSupOn] = useState(false);
  const [rwOn, setRwOn] = useState(false);

  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.ops });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.ops });
  const dashboardHeaderBar = jsxs("section", { className: "dashboard-header-bar", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, id]) => { const on = id === "home" ? !vhOn && !supOn && !rwOn : id === "recycled" ? rwOn : false; return jsxs("button", { type: "button", className: on ? "tile on" : "tile", "aria-current": on ? "page" : void 0, "aria-label": label, onClick: () => { if (id === "home") { setVhOn(false); setSupOn(false); setRwOn(false); } else if (id === "recycled") { setVhOn(false); setSupOn(false); setRwOn(true); } }, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label); }) });
  const quick = jsxs("section", { className: "quick-links surface lbd-blank-card", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "quick-grid", children: [...SX_QUICK.map(([l, g, url, under]) => jsx("button", { type: "button", className: "tile logo" + (g === "VBA" ? " vba" : ""), "aria-label": l, title: l, onClick: () => window.open(url, "_blank", "noopener"), children: [jsx(iconLibrary(g), { size: 45 }), under ? jsx("span", { children: under }) : null] }, l)), jsxs("button", { type: "button", className: supOn ? "tile on" : "tile", "aria-current": supOn ? "page" : void 0, "aria-label": "Suppliers", onClick: () => { setVhOn(false); setRwOn(false); setSupOn(!supOn); }, children: [jsx(iconLibrary("Truck"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: "Suppliers" })] }, "suppliers"), LBD_BLANK_QUICK[0]] })
  ] });
  const resources = jsxs("section", { className: "resources surface lbd-blank-card xf", "aria-label": "Resources", children: [
    jsx("div", { className: "card-heading", children: heading("Resources", sxIcon("resources")) }),
    jsx("div", { className: "card-rows", children: SX_RES.map(([l, g, own, pane]) => jsxs("button", { type: "button", className: "quick-row", onClick: pane === "vehicles" ? () => { setSupOn(false); setRwOn(false); setVhOn(true); } : void 0, children: [own ? sxIcon(g) : null, jsx("strong", { children: l }), sxIcon(pane ? "arrow" : "external")] }, l)) })
  ] });
  return jsxs("div", { className: "sx ops lbd-screen-background", children: [
    jsx("style", { children: OPS_CSS }),
    jsxs("div", { className: "sx-shell", children: [header, jsx("main", { children: jsxs("div", { className: "desktop-main", children: [
      navBar,
      jsxs("div", { className: "column", children: [dashboardHeaderBar, tiles, quick] }),
      jsxs("div", { className: "column xf", children: [jsx(LbdTasks, {})] }),
      resources,
      jsx(LbdUpdatesSlot, { children: rwOn ? jsx(RecycledPane, {}) : supOn ? jsx(SuppliersPane, {}) : vhOn ? jsx(VehiclesPane, { fleet, setFleet, staff, canEdit: !!canEditFleet }) : jsx(LbdCalendar, {}) })
    ] }) })] })
  ] });
}

Object.assign(RSV, { OperationsDashboard });
