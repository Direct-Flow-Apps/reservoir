// support
// Support dashboard: its own file, built to its own JS file (Support-date-vN.js) that the core loads when the Support menu item of the Little Black Dress menu is opened, the same as Finance, Workplace Culture, Boardroom, Operations and the Dashboard Template. It is a copy of the Dashboard Template with its own name, accent and class. Its function tiles are the admin jobs split out of Operations.
import { useEffect, useState } from "react";
import SUP_CSS from "./Support.css";
import { jsx, jsxs, CID, RSV, LbdCalendar, iconLibrary, heading, lbdLeftColumn, lbdComponentPage, lbdBlankCards, lbdCalendarTile, lbdSafetyTiles, LbdPpeEditor, fmtDMY, parseISO, todayISO, profileApi, lbdSubhead, lbdIconBtn, lbdRow, lbdAlert, lbdIco, lbdField, lbdDialog, lbdCancelBtn, lbdMainBtn, lbdActionBtn, lbdDateTile, lbdChevron, lbdErr, lbdMonthGroups, lbdMonthRow, lbdPaneHead, statusColour, statusLabel, preferredFull, stampClock, fleetLabel, openCardPhoto, pickPhotos, DOC_VIEW, accessApi, PREVIEW_BYPASS_AUTH, REPAIR_KINDS, reqNorm, reqApply, repairNorm, repairActions, repairDuplicate, vehicleReportsPending, vehicleOfficeUpdates } from "./Reservoir Core.jsx";
import { fmtPhone, OWN_INBOX_SECTIONS } from "./sinajee-Core.jsx";

// The name of this dashboard, shown in its header bar.
const COMPONENT = "Support";

const TILES = [["New Projects", iconLibrary("FolderPlus")], ["Recycled Water", iconLibrary("Droplets"), "recycled"], ["Book Water Meter", iconLibrary("Meter")], ["Requests", iconLibrary("ClipboardCheck"), "requests"], ["Send Notice", iconLibrary("MessagesSquare"), "sendnotice"]];

// The function tiles that open a pane in the right hand column.
const PANE_TILES = ["recycled", "requests", "sendnotice"];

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
  const [openId, setOpenId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [syncing, setSyncing] = useState(false);
  useEffect(() => {
    profileApi("/api/operations/recycled").then((j) => { if (j && j.ok) setJobs(j.jobs); else setErr(String(j && j.error || "Recycled Water could not be read.")); }).catch((e) => setErr(String(e && e.message || "Recycled Water could not be read.")));
  }, []);
  // Every property is looked up by its address in the AroFlo tables the database keeps, and every field on its screen is filled from there. One property when its screen is open, or the whole list in rounds. Only the AroFlo fields are taken over, so the inspection choices made meanwhile are never lost.
  const mergeAro = (rows) => {
    const by = {}; rows.forEach((x) => { by[x.id] = x; });
    setJobs((cur) => cur ? cur.map((x) => { const n = by[x.id]; if (!n) return x; const m = { ...x, bpc: n.bpc || "", consent: n.consent || "", hc: n.hc || "", client: n.client || x.client || "", pn: n.pn || "", ap: n.ap || "", ja: n.ja || "", ae: n.ae || "" }; ["r1", "r2", "r3", "r4"].forEach((k) => { m[k] = { ...x[k], it: (n[k] || {}).it || "", ist: (n[k] || {}).ist || "", isd: (n[k] || {}).isd || "", ie: (n[k] || {}).ie || "", t: (n[k] || {}).t || "", st: (n[k] || {}).st || "", ss: (n[k] || {}).ss || "", sa: (n[k] || {}).sa || "", se: (n[k] || {}).se || "", sd: (n[k] || {}).sd || "", ld: (n[k] || {}).ld ? 1 : 0 }; }); return m; }) : cur);
  };
  const syncAro = async (id) => {
    setSyncing(true);
    const since = new Date().toISOString();
    try {
      for (let n = 0; n < 60; n++) {
        const j = await profileApi("/api/operations/recycled/sync?" + (id ? "id=" + encodeURIComponent(id) : "since=" + encodeURIComponent(since)));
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
  const list = jobs || [];
  const job = openId ? list.find((x) => x.id === openId) : null;
  const dIco = (n) => jsx(iconLibrary(n), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true });
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Recycled Water", children: jsxs("div", { className: "card-heading", children: [heading("Recycled Water", dIco("Droplets")), job ? lbdIconBtn("ChevronLeft", "Back", () => setOpenId(null)) : null] }) });
  const msg = lbdAlert(err, "vh-msg");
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

// REQUESTS: the Requests tile as a pane in the right hand column. Everything the office has to act on, in one list: team requests (fuel cards, tools and so on), vehicle reports, injury reports, details changes and PPE orders. A row opens in place, shows everything about it, and ends in the buttons that act on it. Decided requests sit below in the history, by month.
const RQ_HOW = ["receipt", "organise"];
const rqDay = (v) => String(v || "").slice(0, 10);
const rqWhen = (r) => `${fmtDMY(parseISO(rqDay(r.date)))}${r.time || stampClock(r.date) ? ` at ${r.time || stampClock(r.date)}` : ""}`;
// What a details change says: each field from the old value to the new one, phone numbers in phone format.
const rqChangeText = (f) => `${/mobile|phone/i.test(f.label) ? fmtPhone(f.from) : f.from} to ${/mobile|phone/i.test(f.label) ? fmtPhone(f.to) : f.to}`;
const rqReadBox = (label, value) => lbdField(label, jsx("textarea", { className: "xin xtxt", readOnly: true, value }));

function RequestsPane({ requests, setRequests, fleet, setFleet, staff, onProcessDetails, onProcessPpe, canEdit }) {
  const [sel, setSel] = useState("");
  const [ask, setAsk] = useState(null);
  const [why, setWhy] = useState("");
  const [how, setHow] = useState("");
  const [subj, setSubj] = useState("");
  const [note, setNote] = useState("");
  const [edit, setEdit] = useState(null);
  const [copied, setCopied] = useState(false);
  const [busyId, setBusyId] = useState("");
  const [errs, setErrs] = useState({});
  const [openMon, setOpenMon] = useState(null);
  const patchReq = (id, fn) => setRequests((list) => list.map((x) => x.id === id && x.kind === "request" ? reqApply(x, fn(reqNorm(x))) : x));
  const dropReq = (id) => setRequests((list) => list.filter((x) => x.id !== id));
  const dupReq = (id) => setRequests((list) => { const x = list.find((y) => y.id === id && y.kind === "request"); return x ? [repairDuplicate(x), ...list] : list; });
  const patchRepair = (fid, rid, fn) => setFleet((list) => list.map((f) => f.id === fid ? { ...f, repairs: (f.repairs || []).map((r) => r.id === rid ? fn(repairNorm(r)) : r) } : f));
  const dropRepair = (fid, rid) => setFleet((list) => list.map((f) => f.id === fid ? { ...f, repairs: (f.repairs || []).filter((r) => r.id !== rid) } : f));
  const dupRepair = (fid, rid) => setFleet((list) => list.map((f) => {
    if (f.id !== fid) return f;
    const x = (f.repairs || []).find((r) => r.id === rid);
    return x ? { ...f, repairs: [repairDuplicate(x), ...(f.repairs || [])] } : f;
  }));
  // One entry per thing waiting or decided. act holds the handlers that change a request or a vehicle report.
  const reqAct = (r) => repairActions(reqNorm(r), patchReq, dropReq, null, staff, canEdit, dupReq);
  const vehAct = (f, r) => repairActions(repairNorm(r), (id, fn) => patchRepair(f.id, id, fn), (id) => dropRepair(f.id, id), f, staff, canEdit, (id) => dupRepair(f.id, id));
  const reqs = (requests || []).filter((r) => r.kind === "request").map(reqNorm);
  const entry = (o) => ({ date: "", ...o });
  const reqEntry = (r) => entry({ key: r.id, type: "req", rec: r, date: r.date, name: preferredFull(r.by), title: `${r.subject}${r.amount ? `, $${r.amount}` : ""}`, act: reqAct(r) });
  const vehEntry = ({ f, r }) => entry({ key: `${f.id}:${r.id}`, type: "veh", f, rec: r, date: r.date, name: preferredFull(r.by), title: `${f.rego || fleetLabel(f)}: ${r.subject || "Request"}`, act: vehAct(f, r) });
  const pending = [
    ...reqs.filter((r) => r.status === "pending" || r.status === "approved").map(reqEntry),
    ...vehicleReportsPending(fleet).map(vehEntry),
    ...vehicleOfficeUpdates(fleet).map(vehEntry),
    ...(requests || []).filter((r) => r.kind === "injury" && r.status === "new").map((r) => entry({ key: r.id, type: "injury", rec: r, date: r.date, name: preferredFull(r.by), title: `Injury report${r.treated === "Yes" ? ", medical attention" : ""}` })),
    ...(requests || []).filter((r) => r.kind === "detailschange" && r.status === "new" && !OWN_INBOX_SECTIONS.includes(r.section)).map((r) => entry({ key: r.id, type: "change", rec: r, date: r.date, name: preferredFull(r.by), title: r.report ? `${r.sectionTitle} could not be loaded` : `Details change, ${r.sectionTitle}` })),
    ...(requests || []).filter((r) => r.kind === "ppe" && ["requested", "approved", "provided"].includes(r.status)).map((r) => entry({ key: r.id, type: "ppe", rec: r, date: r.date, name: preferredFull(r.byName || r.by), title: "PPE order" }))
  ];
  const history = reqs.filter((r) => r.status === "completed" || r.status === "declined").map(reqEntry);
  const groups = lbdMonthGroups(history, (it) => rqDay(it.date));
  const effMon = openMon === null ? "" : openMon;
  const selRec = [...pending, ...history].find((it) => it.key === sel);
  const reset = () => { setNote(""); setEdit(null); setCopied(false); setHow(""); setSubj(""); };
  // Leaving a row that carried a reply tells the system the office has read it.
  const leave = () => { if (selRec && selRec.act && selRec.rec.officeAlert) selRec.act.onSeen("office"); };
  const pick = (key) => { leave(); reset(); setSel(key === sel ? "" : key); };
  const close = () => { leave(); reset(); setSel(""); };
  const fail = (it, e) => setErrs((m) => ({ ...m, [it.key]: String(e && e.message || e).slice(0, 200) || "That did not go through. Try again." }));
  const run = async (it, go) => {
    setBusyId(it.key);
    setErrs((m) => ({ ...m, [it.key]: "" }));
    try { await go(); setSel(""); reset(); } catch (e) { fail(it, e); }
    setBusyId("");
  };
  const confirm = (title, it, lines, go, icon) => setAsk({ title, lines: [it.name, ...lines], icon, go: () => { setAsk(null); go(); } });
  const confirmNote = (title, it, go, icon) => { setWhy(""); setAsk({ title, lines: [it.name, it.title], icon, note: "Reason For Declining", go: (text) => { setAsk(null); go(text); } }); };
  const confirmVeh = (it) => { setWhy(""); setHow(""); setSubj(it.rec.subject || ""); setAsk({ title: "Approve", lines: [it.name, it.title], icon: iconLibrary("CircleCheck"), veh: it, note: "Note To The Driver (Optional)" }); };
  const saveEdit = (it) => { it.act.onEdit({ by: edit.by.trim() || it.rec.by, subject: edit.subject.trim() || it.rec.subject, text: edit.text }); setEdit(null); };
  // The rows that sit inside an opened entry.
  const photoGrid = (list) => list && list.length ? jsx("div", { className: "rq-photos", children: list.map((p, i) => jsx("button", { type: "button", className: "rq-photo", "aria-label": `Open ${p.name || "photo"}`, onClick: () => { const full = p.view || p.thumb; if (full && DOC_VIEW.open) DOC_VIEW.open({ title: p.name || "Photo", kind: "image", url: full }); }, children: p.thumb ? jsx("img", { src: p.thumb, alt: p.name || "Photo" }) : null }, `${p.name}-${i}`)) }) : null;
  const notesList = (r) => (r.notes || []).map((n) => rqReadBox(`${n.role === "office" ? "Office" : preferredFull(n.by)}, ${rqWhen(n)}`, n.text));
  const rows = (list) => jsx("div", { className: "lbd-rows", children: list.filter((x) => x[1]).map(([l, v]) => lbdRow(l, v)) });
  const detailRows = (it) => {
    const r = it.rec;
    if (it.type === "req" || it.type === "veh") {
      const n = repairNorm(r);
      return [
        rows([["Requested By", preferredFull(r.by)], ["Requested", rqWhen(r)], ["Status", n.status === "pending" ? "Pending" : n.status === "approved" ? "Approved" : n.status === "completed" ? "Completed" : "Declined"], ["Subject", n.subject]]),
        rqReadBox("Details", n.text),
        photoGrid(r.photos),
        ...notesList(n)
      ];
    }
    if (it.type === "injury") return [rows([["Reported By", preferredFull(r.by)], ["Reported", rqWhen(r)], ["Where", r.where], ["Medical Attention", r.treated]]), rqReadBox("Details", r.text)];
    if (it.type === "change") return [rows([["Requested By", preferredFull(r.by)], ["Requested", rqWhen(r)], ...(r.report ? [] : (r.fields || []).map((f) => [f.label, rqChangeText(f)]))]), r.report ? rqReadBox("Details", r.text) : null];
    return [rows([["Ordered By", preferredFull(r.byName || r.by)], ["Ordered", rqWhen(r)], ["Status", r.status === "requested" ? "Requested" : r.status === "approved" ? "Approved" : "Provided, waiting for them to confirm"], ["Source", r.source === "bag check" ? "Bag check" : ""]]), rqReadBox("Details", r.text)];
  };
  const editForm = (it) => {
    const names = [...new Set([...(it.act.staffNames || []), ...(edit.by ? [edit.by] : [])])];
    const subjects = [...new Set([...(it.act.subjects || []), ...(edit.subject ? [edit.subject] : [])])];
    const sel2 = (label, key, list) => lbdField(label, jsx("select", { className: "xin", value: edit[key], onChange: (e) => setEdit({ ...edit, [key]: e.target.value }), children: list.map((v) => jsx("option", { value: v, children: v }, v)) }));
    return [
      sel2("Requested By", "by", names),
      sel2("Subject", "subject", subjects),
      lbdField("Details", jsx("textarea", { className: "xin xtxt", value: edit.text, onChange: (e) => setEdit({ ...edit, text: e.target.value }) })),
      photoGrid(it.rec.photos),
      jsx("div", { className: "rq-tools", children: [
        ...(it.rec.photos || []).map((p, i) => lbdActionBtn("delete", `Remove ${p.name || "photo"}`, () => it.act.onSetPhotos((it.rec.photos || []).filter((_, k) => k !== i)))),
        lbdMainBtn("Add Photo", () => pickPhotos((got) => it.act.onSetPhotos([...(it.rec.photos || []), ...got])))
      ] }),
      copied ? jsx("span", { className: "vh-msg ok", children: "A copy is now waiting in Pending Requests. Edit this one and the copy down to one job each." }) : null
    ];
  };
  // The buttons under an opened entry.
  const buttons = (it) => {
    const r = it.rec;
    const busy = busyId === it.key;
    const cancel = lbdCancelBtn(close);
    const no = (label, go) => jsx("button", { type: "button", className: "abtn decline", "aria-label": `${label} ${it.title} from ${it.name}`, disabled: busy, onClick: go, children: label }, label);
    const yes = (label, go, off) => jsx("button", { type: "button", className: "abtn approve", "aria-label": `${label} ${it.title} from ${it.name}`, disabled: busy || off, onClick: go, children: label }, label);
    const del = () => lbdActionBtn("delete", `Delete request from ${it.name}`, () => !busy && confirm("Delete Request", it, [it.title], () => { it.act.onRemove(); setSel(""); reset(); }, iconLibrary("Trash2")), busy);
    if (!canEdit) return [cancel];
    if (it.type === "req") {
      if (r.status === "declined" || r.status === "completed") return [del(), cancel];
      if (r.status === "approved") return [del(), cancel, yes("Mark Completed", () => confirm("Mark Completed", it, [it.title], () => it.act.onComplete(""), iconLibrary("CircleCheck")))];
      return [del(), cancel, ...note.trim() ? [lbdMainBtn("Send Note", () => { it.act.onNote("office", note.trim(), []); setNote(""); })] : [], no("Decline", () => confirmNote("Decline", it, (text) => { it.act.onDecline(text.trim()); setSel(""); reset(); }, iconLibrary("Ban"))), yes("Approve", () => confirm("Approve", it, [it.title], () => { it.act.onApprove(null, ""); setSel(""); reset(); }, iconLibrary("CircleCheck")))];
    }
    if (it.type === "veh") {
      if (edit) return [lbdCancelBtn(() => { setEdit(null); setCopied(false); }), lbdMainBtn("Duplicate", () => { it.act.onDuplicate(); setCopied(true); }), lbdMainBtn("Save Changes", () => saveEdit(it))];
      if (r.status === "approved") return [cancel, ...note.trim() ? [lbdMainBtn("Send Note", () => { it.act.onNote("office", note.trim(), []); setNote(""); })] : [], yes("Mark Completed", () => confirm("Mark Completed", it, [it.title], () => { it.act.onComplete(""); setSel(""); reset(); }, iconLibrary("CircleCheck")))];
      return [cancel, lbdMainBtn("Edit Request", () => setEdit({ by: r.by || "", subject: r.subject || "", text: repairNorm(r).text || "" })), ...note.trim() ? [lbdMainBtn("Send Note", () => { it.act.onNote("office", note.trim(), []); setNote(""); })] : [], no("Decline", () => confirmNote("Decline", it, (text) => { it.act.onDecline(text.trim()); setSel(""); reset(); }, iconLibrary("Ban"))), yes("Approve", () => confirmVeh(it))];
    }
    if (it.type === "injury") return [cancel, yes("Mark Reviewed", () => run(it, async () => setRequests((list) => list.map((x) => x.id === r.id ? { ...x, status: "reviewed" } : x))))];
    if (it.type === "change") return [
      ...(r.fields || []).filter((f) => /Copy$/.test(f.key) && r.values && r.values[f.key]).map((f) => lbdActionBtn("view", `View ${f.label}`, () => openCardPhoto(r.values[f.key], f.label).catch((e) => fail(it, e)))),
      cancel,
      yes("Mark Processed", () => confirm("Mark Processed", it, [it.title], () => run(it, () => onProcessDetails(r)), iconLibrary("CircleCheck")))
    ];
    if (r.status === "requested") return [cancel, no("Decline", () => confirm("Decline", it, [it.title], () => run(it, () => onProcessPpe(r, "declined")), iconLibrary("Ban"))), yes("Approve", () => confirm("Approve", it, [it.title], () => run(it, () => onProcessPpe(r, "approved")), iconLibrary("CircleCheck")))];
    if (r.status === "approved") return [cancel, yes("Mark Provided", () => confirm("Mark Provided", it, [it.title], () => run(it, () => onProcessPpe(r, "provided")), iconLibrary("CircleCheck")))];
    return [cancel];
  };
  const noteBox = (it) => canEdit && !edit && (it.type === "req" && it.rec.status === "pending" || it.type === "veh" && (it.rec.status === "pending" || it.rec.status === "approved"))
    ? lbdField(it.rec.status === "pending" ? "Ask For Details" : "Add A Note", jsx("textarea", { className: "xin xtxt", value: note, onChange: (e) => setNote(e.target.value) })) : null;
  const noteOf = (it) => it.type === "req" || it.type === "veh" ? (it.rec.officeAlert ? "Replied" : repairNorm(it.rec).status === "pending" ? statusLabel("submitted") : statusLabel("approved")) : it.type === "ppe" ? (it.rec.status === "requested" ? statusLabel("submitted") : it.rec.status === "approved" ? statusLabel("approved") : statusLabel("processed")) : statusLabel("submitted");
  const hueOf = (it) => it.type === "req" || it.type === "veh" ? (it.rec.officeAlert || repairNorm(it.rec).status === "pending" ? statusColour("submitted") : statusColour("approved")) : it.type === "ppe" ? statusColour(it.rec.status === "requested" ? "submitted" : it.rec.status === "approved" ? "approved" : "processed") : statusColour("submitted");
  const waitRow = (it) => {
    const open = sel === it.key;
    return jsxs("div", { className: "lbd-item" + (open ? " xrexp" : ""), children: [
      jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": open, "aria-label": `${it.title} from ${it.name}`, onClick: () => pick(it.key), children: [
        lbdDateTile(rqDay(it.date)),
        jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: it.name }), jsx("small", { children: it.title })] }),
        jsx("span", { className: "lbd-row-note", style: { color: hueOf(it) }, children: noteOf(it) }),
        lbdChevron()
      ] }),
      open ? jsxs("div", { className: "xrmid", children: [...edit ? editForm(it) : [...detailRows(it), noteBox(it)], lbdErr(errs[it.key])] }) : null
    ] }, it.key);
  };
  const pastRow = (it) => jsx("div", { className: "lbd-item", children: jsxs("button", { type: "button", className: "lbd-row", "aria-label": `${it.title} from ${it.name}`, onClick: () => pick(it.key), children: [
    jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: it.name }), jsx("small", { className: it.rec.status === "declined" ? "late" : "", children: it.title })] }),
    jsx("span", { className: "lbd-row-note", children: it.rec.status === "declined" ? "Declined" : "Completed" }),
    lbdChevron()
  ] }) }, it.key);
  const monRow = (g) => lbdMonthRow(g, effMon === g.key, () => setOpenMon(effMon === g.key ? "" : g.key), "Request", pastRow);
  const pendHead = jsxs("h3", { className: "xh3", children: [lbdIco(iconLibrary("ClipboardCheck")), "Pending Requests"] }, "ph");
  const histHead = jsxs("h3", { className: "xh3" + (pending.length ? " xsub" : ""), children: [lbdIco(iconLibrary("CalendarDays")), "History"] }, "hh");
  const loneHead = selRec ? pendHead : pending.length ? null : histHead;
  const card = jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Team Requests", children: [
    loneHead,
    jsx("div", { className: "xelist", children: selRec ? jsx("div", { className: "xrlist lbd-rows", children: waitRow(selRec) }, "sr") : [
      pending.length ? pendHead : null,
      pending.length ? jsx("div", { className: "xrlist lbd-rows", children: pending.map(waitRow) }, "pr") : null,
      pending.length ? histHead : null,
      groups.length ? jsx("div", { className: "lbd-rows", children: groups.map(monRow) }, "hr") : jsx("div", { className: "xempty", children: "No requests have been decided yet" }, "he")
    ] }),
    selRec ? jsx("div", { className: "xrbtns", children: buttons(selRec) }) : null
  ] });
  const dlg = !ask ? null : lbdDialog({
    title: ask.title, icon: ask.icon, lines: ask.lines, note: ask.note, noteValue: why, onNote: setWhy,
    body: ask.veh ? [
      lbdField("How It Happens", jsx("select", { className: "xin", value: how, onChange: (e) => setHow(e.target.value), children: [jsx("option", { value: "", children: "Select an Option" }, "none"), ...RQ_HOW.map((k) => jsx("option", { value: k, children: REPAIR_KINDS[k] }, k))] })),
      lbdField("Subject", jsx("select", { className: "xin", value: subj, onChange: (e) => setSubj(e.target.value), children: [...new Set([...(ask.veh.act.subjects || []), subj])].filter(Boolean).map((v) => jsx("option", { value: v, children: v }, v)) }))
    ] : [],
    onCancel: () => setAsk(null),
    okOff: ask.veh ? !how : !!ask.note && !why.trim(),
    onOk: () => {
      if (!ask.veh) { ask.go(why); return; }
      const it = ask.veh;
      setAsk(null);
      if (subj.trim() && subj.trim() !== it.rec.subject) it.act.onEdit({ subject: subj.trim() });
      it.act.onApprove(how, why.trim());
      setSel(""); reset();
    }
  });
  return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: [lbdPaneHead("Team Requests", "ClipboardCheck"), card, dlg] });
}

// SEND NOTICE: a short message to one team member's Reservoir notices. Opens in the right hand column.
function SendNoticePane() {
  const [people, setPeople] = useState(null);
  const [to, setTo] = useState("");
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => { accessApi.people().then((r) => setPeople(r && r.ok ? r.people.filter((p) => p.email) : []), () => setPeople([])); }, []);
  const who = people && people.find((p) => p.email === to);
  const send = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const r = PREVIEW_BYPASS_AUTH ? { ok: true } : await profileApi("/api/notices/send", { method: "POST", body: JSON.stringify({ to, message: text.trim() }) });
      if (!r || !r.ok) throw new Error("no");
      setMsg(`Sent to ${who ? preferredFull(who.name) : "them"}`); setOk(true);
      setText("");
    } catch (e) { setMsg("That did not work, try again"); setOk(false); }
    setBusy(false);
  };
  const clear = () => { setTo(""); setText(""); setMsg(""); setOk(false); };
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [
    lbdPaneHead("Send Notice", "MessagesSquare"),
    jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": "Send Notice", children: jsx("div", { className: "vh-scroll", children: jsxs("div", { className: "vh-sec", children: [
      lbdSubhead(iconLibrary("MessagesSquare"), "Message A Team Member"),
      jsxs("div", { className: "vh-form", children: [
        lbdField("Team Member", jsx("select", { className: "xin", value: to, onChange: (e) => { setTo(e.target.value); setMsg(""); setOk(false); }, children: [jsx("option", { value: "", children: people ? "Choose a person" : "Loading" }, "none"), ...(people || []).map((p) => jsx("option", { value: p.email, children: preferredFull(p.name) }, p.email))] })),
        lbdField("Message", jsx("textarea", { className: "xin xtxt", maxLength: 200, value: text, placeholder: "Short message", onChange: (e) => { setText(e.target.value); setMsg(""); setOk(false); } })),
        jsx("span", { className: "vh-msg" + (ok ? " ok" : msg ? " late" : ""), role: msg && !ok ? "alert" : void 0, children: msg || "Goes to their Reservoir notices" }),
        jsxs("div", { className: "xtiles", children: [lbdCancelBtn(clear, busy), lbdMainBtn(busy ? "Sending" : "Send Notice", send, busy || !to || !text.trim())] })
      ] })
    ] }) }) })
  ] });
}

function SupportDashboard({ nav, bell, onAvatar, startPane = "", attention = 0, requests, setRequests, fleet, setFleet, staff, onProcessDetails, onProcessPpe, canEdit }) {
  const [calOn, setCalOn] = useState(false);
  const [pane, setPane] = useState(startPane);
  const [ppeOn, setPpeOn] = useState(false);
  const tiles = TILES.map((t) => t[2] === "requests" ? [...t, { count: attention }] : t);
  return lbdComponentPage({
    cls: "sup", css: SUP_CSS, nav, bell, onAvatar, self: CID.support,
    left: lbdLeftColumn({
      title: COMPONENT,
      tiles,
      active: PANE_TILES.includes(pane) ? pane : !calOn && !ppeOn ? "home" : null,
      onPick: (id) => { setCalOn(false); setPpeOn(false); setPane(PANE_TILES.includes(id) ? id : ""); },
      quick: [...lbdSafetyTiles(ppeOn, () => { setPpeOn(true); setPane(""); setCalOn(false); }), lbdCalendarTile(calOn, () => { setPane(""); setPpeOn(false); setCalOn(!calOn); })]
    }),
    right: calOn ? jsx(LbdCalendar, {}) : ppeOn ? jsx(LbdPpeEditor, {}) : pane === "recycled" ? jsx(RecycledPane, {}) : pane === "requests" ? jsx(RequestsPane, { requests, setRequests, fleet, setFleet, staff, onProcessDetails, onProcessPpe, canEdit }) : pane === "sendnotice" ? jsx(SendNoticePane, {}) : lbdBlankCards()
  });
}

Object.assign(RSV, { SupportDashboard });
