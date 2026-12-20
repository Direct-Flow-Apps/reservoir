// workplace-culture
// Workplace Culture dashboard: its own file, built to its own JS file (WorkplaceCulture-date-vN.js) that the core loads when the Workplace Culture menu item is opened. It starts as a copy of the Dashboard Template: no sub screens and no functions yet. It reads only two things: the core (the import below) and the Workplace Culture section of little-black-dress.css. It never reads another dashboard.
import { Fragment, useEffect, useState } from "react";
import { ACCESS, EDIT_ACCESS, MON_FULL, SIGNED_IN_AS, leaveApi, leaveLabel, mondayOf, payDay, rsvFront, ANNUAL_LEAVE_DAYS_PER_YEAR, isPlumbingAward, leaveLoadingText, NOT_RECORDED, PERSONAL_LEAVE_DAYS_PER_YEAR, ageFrom, fmtDMY, fmtMoney, normName, parseISO, preferredFull, probationEnd, profileApi, shortFundName, tenureParts, todayISO, jsx, jsxs, CID, RSV, LbdTasks, LbdMenuBar, LbdTopBar, LbdUpdatesSlot, LBD_BLANK_QUICK, iconLibrary, polFetch, viewDocument, pickFile, properCase, policyDotDate, POLICY_ACCEPT, policyType, titleFromFile, postPolicyText } from "./sinajee-Core.jsx";

const I_Dash = iconLibrary("LayoutDashboard"), I_Users = iconLibrary("Users"), I_UserPlus = iconLibrary("UserPlus"), I_FileText = iconLibrary("FileText"), I_Banknote = iconLibrary("CircleDollarSign"), I_BookOpen = iconLibrary("BookOpen"), I_CalendarDays = iconLibrary("CalendarDays"), I_ClipboardCheck = iconLibrary("ClipboardCheck"), I_Coins = iconLibrary("Coins"), I_FileSignature = iconLibrary("FileSignature"), I_Landmark = iconLibrary("Landmark"), I_Mail = iconLibrary("Mail"), I_MapPin = iconLibrary("MapPin"), I_Phone = iconLibrary("Phone"), I_UserRound = iconLibrary("UserRound"), I_Plus = iconLibrary("Plus"), I_Check = iconLibrary("Check"), I_X = iconLibrary("X"), I_Eye = iconLibrary("Eye"), I_Trash = iconLibrary("Trash2"), I_Upload = iconLibrary("Upload"), I_Pencil = iconLibrary("Pencil"), I_SquarePen = iconLibrary("SquarePen"), I_Leave = iconLibrary("Leave"), I_Chev = iconLibrary("ChevronDown"), I_CalStar = iconLibrary("CalendarStar"), I_ChevL = iconLibrary("ChevronLeft"), I_ChevR = iconLibrary("ChevronRight");

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_RES = [["Links", "book", true], ["Forms", "checklist"], ["Support", "help"]];
const SX_QUICK = [["Templates", "policies"], ["Guides", "book"]];
const TILES = [["Dashboard", I_Dash, "home"], ["Team Profiles", I_Users, "profiles"], ["Leave", I_Leave, "leave"], ["Onboarding", I_UserPlus], ["Handbook", I_BookOpen, "handbook"], ["Policies", I_FileText, "policies"]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

// The Time with DFP tiles on the Employment tab: years, months, days, hours, minutes and seconds since the start date, as flip tiles.
function FlipTile({ value, label, digit }) {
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
  return jsxs("div", { children: [
    jsxs("div", { className: "dfp-flip", role: "img", "aria-label": `${Number(text)} ${label}`, children: [
      jsx("div", { className: "dfp-flip-half dfp-flip-top", children: face(shown) }),
      jsx("div", { className: "dfp-flip-half dfp-flip-bot", children: face(prev !== null ? prev : shown) }),
      prev !== null && jsx("div", { className: "dfp-flip-flap dfp-flip-front", children: face(prev) }, `f${shown}`),
      prev !== null && jsx("div", { className: "dfp-flip-flap dfp-flip-back", children: face(shown) }, `b${shown}`)
    ] }),
    label && jsx("div", { children: label })
  ] });
}

// Close of business on a day: 3:30pm from the start of summer hours (07.12.2026), otherwise 4:00pm.
const closeOfBusiness = (iso) => (iso >= "2026-12-07" ? [15, 30] : [16, 0]);
function TenureTiles({ iso, label = "Time with DFP", startH = 7, startM = 30, endIso = "" }) {
  const endAt = () => { const e = endIso ? parseISO(endIso) : null; if (!e || isNaN(e.getTime())) return null; const [h, n] = closeOfBusiness(endIso); return new Date(e.getFullYear(), e.getMonth(), e.getDate(), h, n); };
  const [p, setP] = useState(() => tenureParts(iso, startH, startM, endAt()));
  useEffect(() => {
    setP(tenureParts(iso, startH, startM, endAt()));
    const id = setInterval(() => setP(tenureParts(iso, startH, startM, endAt())), 500);
    return () => clearInterval(id);
  }, [iso, startH, startM, endIso]);
  const tiles = p ? [[p.y, "Years"], [p.m, "Months"], [p.d, "Days"], [p.h, "Hours"], [p.n, "Minutes"], [p.s, "Seconds"]] : [];
  return jsxs("div", { className: "xten", children: [
    jsx("small", { children: label }),
    p ? jsx("div", { className: "xtiles", children: tiles.map(([v, l]) => jsx(FlipTile, { value: v, label: l }, l)) }) : jsx("span", { children: NOT_RECORDED })
  ] });
}

// The document drop box on the Employment tab: drop a file on it or click it to pick one. It hands the file to onFile. This is its own component, with its own section (Document Drop Box) in little-black-dress.css.
const DOC_ACCEPT = ".pdf,.doc,.docx,image/*,application/pdf";
const EXTRA_DOC_TYPES = [["cv", "CV"], ["details", "Employee Details"], ["tfn", "Tax File Number Declaration"], ["super", "Superannuation Form"], ["template", "Contract Template"], ["other", "Other"]];
function DocDrop({ label, hint, aria, onFile, busy }) {
  const [over, setOver] = useState(false);
  const take = (f) => { if (f && !busy) onFile(f); };
  const pick = () => { if (!busy) pickFile(take, DOC_ACCEPT); };
  return jsxs("div", { className: over ? "xdrop over" : "xdrop", role: "button", tabIndex: 0, "aria-label": aria || label, onClick: pick, onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } }, onDragOver: (e) => { e.preventDefault(); setOver(true); }, onDragLeave: () => setOver(false), onDrop: (e) => { e.preventDefault(); setOver(false); take(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]); }, children: [
    jsxs("div", { children: [jsx("span", { children: label }), busy || hint ? jsx("small", { children: busy || hint }) : null] }),
    jsx(I_Upload, { strokeWidth: 1.2, absoluteStrokeWidth: true })
  ] });
}

// The Workplace Culture dashboard.
// Policies: the company policy library, moved here from the old HR dashboard. It returns the two right hand cards (header and body) and the remove popup, so the dashboard grid places them like the Team Profiles cards. The list is read from the Worker each time the screen opens; a policy is only ever shown with its file, and the file lives in SharePoint through the Worker.
function PolicyLibrary({ kind, all, setAll, loadErr }) {
  const isHb = kind === "handbook";
  const noun = isHb ? "Document" : "Policy";
  const lower = noun.toLowerCase();
  const [view, setView] = useState("list");
  const [editId, setEditId] = useState(null);
  const [title, setTitle] = useState("");
  const [autoTitle, setAutoTitle] = useState("");
  const [file, setFile] = useState(null);
  const [where, setWhere] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [confirming, setConfirming] = useState(false);
  const list = (all || []).filter((p) => (p.kind === "handbook") === isHb).sort((a, b) => a.title.localeCompare(b.title));
  const current = list.find((p) => p.id === editId);
  const toList = () => setView("list");
  useEffect(() => { if (loadErr) setMsg(`Could not read the ${isHb ? "documents" : "policies"}. ${loadErr}`); }, [loadErr]);
  // A drop skips the picker's type filter, so the type is checked here. The name comes from the file name unless a name has been typed in.
  const takeFile = (f) => {
    if (!f) return;
    if (!/\.(pdf|docx)$/i.test(f.name || "")) { setMsg(`Only a Word (.docx) or PDF file can be used for a ${lower}.`); return; }
    setMsg("");
    setFile(f);
    const fromFile = titleFromFile(f.name);
    if (fromFile && (!title.trim() || title === autoTitle)) { setTitle(fromFile); setAutoTitle(fromFile); }
  };
  const openEdit = (p) => {
    setEditId(p ? p.id : null);
    setTitle(p ? p.title : "");
    setWhere(null);
    setAutoTitle("");
    setFile(null);
    setMsg("");
    setConfirming(false);
    setView("edit");
  };
  const save = async () => {
    const t = title.trim();
    if (!t) { setMsg(`A ${lower} needs a title.`); return; }
    if (!current && !file) { setMsg("Choose a file."); return; }
    setBusy(true);
    setMsg("");
    try {
      let saved;
      if (!current) saved = (await (await polFetch(`/api/policies?title=${encodeURIComponent(t)}${isHb ? "&kind=handbook" : ""}&name=${encodeURIComponent(file.name)}`, { method: "POST", headers: { "Content-Type": policyType(file) }, body: file })).json()).policy;
      else {
        saved = (await (await polFetch(`/api/policies/${encodeURIComponent(current.id)}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: t }) })).json()).policy;
        if (file) saved = (await (await polFetch(`/api/policies/${encodeURIComponent(current.id)}/file?name=${encodeURIComponent(file.name)}`, { method: "POST", headers: { "Content-Type": policyType(file) }, body: file })).json()).policy;
      }
      // A PDF is read here for its dates, since the Worker cannot read PDF text. A Word file is read on the Worker.
      if (file && /\.pdf$/i.test(file.name || "")) saved = await postPolicyText(saved.id, file) || saved;
      // The list is read back once more, and the policy only appears if the server holds it with its file.
      const fresh = (await (await polFetch("/api/policies")).json()).policies || [];
      const held = fresh.find((x) => x.id === saved.id);
      if (!held || held.hasFile === false) throw new Error("The server does not show the file as saved, so nothing was added.");
      setAll(fresh);
      toList();
    } catch (e) { setMsg(`Could not save the ${lower}. ${String(e && e.message || e).slice(0, 200)}`); }
    setBusy(false);
  };
  // Where SharePoint says the current file is. Asked again each time the edit screen opens, so a policy whose file has gone says so.
  useEffect(() => {
    if (view !== "edit" || !current) return void 0;
    let alive = true;
    polFetch(`/api/policies/${encodeURIComponent(current.id)}/location`).then((r) => r.json()).then((d) => { if (alive) setWhere(d); }, () => { if (alive) setWhere({ found: false }); });
    return () => { alive = false; };
  }, [view, editId]);
  const openFile = async () => {
    setBusy(true);
    setMsg("");
    try { await viewDocument(current.title, await (await polFetch(`/api/policies/${encodeURIComponent(current.id)}/file`)).blob()); } catch (e) { setMsg(`Could not open that ${lower}. Try again.`); }
    setBusy(false);
  };
  const remove = async () => {
    setBusy(true);
    setMsg("");
    try {
      await polFetch(`/api/policies/${encodeURIComponent(editId)}`, { method: "DELETE" });
      setAll((l) => (l || []).filter((x) => x.id !== editId));
      toList();
    } catch (e) { setMsg(`Could not remove the ${lower}. ${String(e && e.message || e).slice(0, 160)}`); }
    setConfirming(false);
    setBusy(false);
  };
  const tool = (I, label, fn, key) => jsx("button", { type: "button", className: "xplus", "aria-label": label, disabled: busy, onClick: fn, children: jsx(I, { strokeWidth: 1.4 }) }, key || label);
  const sub = (I, t, extra) => jsxs("h3", { className: "xh3 xpsubtop", children: [jsx(I, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true }), t, extra || null] });
  const isList = view === "list";
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": (isHb ? "Company Handbook" : "Company Policies"), children: jsx("div", { className: "card-heading", children: heading(isList ? (isHb ? "Company Handbook" : "Company Policies") : editId ? `Edit ${noun}` : `Add ${noun}`, jsx(isList ? (isHb ? I_BookOpen : I_FileText) : editId ? I_SquarePen : I_Plus, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) }) });
  const note = msg ? jsx("p", { className: "xover", children: msg }) : null;
  const fileName = file ? file.name : current && current.hasFile !== false ? current.fileName || "Uploaded" : "Not chosen";
  const listItems = [sub(I_FileText, isHb ? "Handbook Library" : "Policy Library", jsx("span", { className: "xph", children: tool(I_Plus, `Add ${noun}`, () => openEdit(null)) })),
    ...(all === null ? [] : list.length === 0 ? [jsx("div", { className: "lbd-row", children: jsx("span", { className: "lbd-row-text", children: jsx("span", { children: isHb ? "No documents yet" : "No policies yet" }) }) }, "none")] : [jsxs("div", { className: "lbd-row-heads", children: [
      jsx("div", { className: "lbd-row-col wide", children: noun }),
      jsx("div", { className: "lbd-row-col narrow", children: "Version" }),
      jsx("div", { className: "lbd-row-col", children: "Updated" })] }, "head"), jsx("div", { className: "lbd-rows", children: list.map((p) => jsxs("div", { className: "lbd-row", children: [
      jsx("div", { className: "lbd-row-col wide", children: jsx("span", { children: properCase(p.title) }) }),
      jsx("div", { className: "lbd-row-col narrow", children: jsx("span", { children: p.hasFile === false ? "No PDF" : `v${p.version || 1}` }) }),
      jsxs("div", { className: "lbd-row-col", children: [jsx("span", { children: policyDotDate(p.updated) }), tool(I_Pencil, `Edit ${p.title}`, () => openEdit(p), "e" + p.id)] })] }, p.id)) }, "rows")])];
  const editCards = [
    jsxs("div", { className: "xpcard", children: [sub(I_FileText, `${noun} Title`), jsx("div", { className: "xprw", children: jsx("input", { className: "xin", "aria-label": `${noun} Title`, value: title, onChange: (e) => setTitle(e.target.value) }) })] }, "t"),
    jsxs("div", { className: "xpcard", children: [sub(I_Upload, `${noun} File`), jsx("div", { className: "xprw", "data-testid": "policy-drop", onDragOver: (ev) => ev.preventDefault(), onDrop: (ev) => { ev.preventDefault(); const fl = Array.from(ev.dataTransfer.files || []); if (fl.length) takeFile(fl[0]); }, children: jsxs("div", { className: "xcl", children: [
      jsxs("div", { children: [jsx("small", { children: "Drag and drop a Word or PDF file here" }), jsx("span", { children: fileName }), !file && current && where && !where.found ? jsx("span", { className: "xover", children: "This file was not found in SharePoint" }) : null] }),
      jsxs("span", { className: "xhb", children: [file ? tool(I_X, `Remove selected ${lower} file`, () => setFile(null)) : current && current.hasFile !== false ? tool(I_Eye, `View ${lower} file`, openFile) : null, tool(I_Upload, file || current && current.hasFile !== false ? `Replace ${lower} file` : `Choose ${lower} file`, () => pickFile(takeFile, POLICY_ACCEPT))] })] }) })] }, "f"),
    jsxs("div", { className: "xrow", children: [
      editId ? jsx("button", { type: "button", className: "xbtn xdel", "aria-label": `Remove ${lower}`, disabled: busy, onClick: () => setConfirming(true), children: jsx(I_Trash, { className: "sx-icon", strokeWidth: 1.4 }) }) : null,
      jsx("button", { type: "button", className: "xbtn cancel", disabled: busy, onClick: toList, children: "Cancel" }),
      jsx("button", { type: "button", className: "xbtn main-action", disabled: busy, onClick: save, children: busy ? "Saving" : "Confirm Changes" })] }, "a")];
  const body = isList ? jsxs("section", { className: "rc-body surface lbd-blank-card xplist", "aria-label": isHb ? "Handbook" : "Policies", children: [...listItems, note] }) : jsx("section", { className: "rc-body surface lbd-blank-card xprofcard", "aria-label": isHb ? "Handbook" : "Policies", children: jsxs("div", { className: "xprofbody", children: [note, ...editCards] }) });
  const dlg = confirming ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card", role: "dialog", "aria-label": `Remove ${noun}`, children: [
    jsxs("div", { className: "heading-label", children: [jsx(I_Trash, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("h2", { children: `Remove ${noun}` })] }),
    jsx("p", { children: `Remove ${title || `this ${lower}`} from ${isHb ? "the team Handbook" : "team Policies"}? The files stay in SharePoint.` }),
    jsxs("div", { className: "xtiles", children: [jsx("button", { type: "button", className: "xtile", "aria-label": "Cancel", disabled: busy, onClick: () => setConfirming(false), children: jsx(I_X, { strokeWidth: 1.2 }) }), jsx("button", { type: "button", className: "xtile go", "aria-label": "Confirm", disabled: busy, onClick: remove, children: jsx(I_Check, { strokeWidth: 1.2 }) })] })] }) }) : null;
  return jsxs(Fragment, { children: [head, body, dlg] });
}

// Leave: the director's leave requests. Waiting requests (new leave, a cancellation, a change) are decided here, approved leave not yet paid sits in Future Leave, and everything decided is kept by month in History. The office list is read from the Worker and read again when the screen comes back to the front.
function useCultureLeave(onChanged) {
  const [items, setItems] = useState(null);
  const load = () => leaveApi.office().then((d) => setItems(RSV.leaveOfficeRequests(d).filter((x) => x.kind !== "leaveaway")), (e) => { console.error("Leave load failed", e); setItems((c) => c || []); });
  useEffect(() => {
    if (!ACCESS.developer) return void 0;
    load();
    const bump = () => { if (rsvFront()) load(); };
    const timer = setInterval(bump, 60000);
    document.addEventListener("visibilitychange", bump);
    window.addEventListener("focus", bump);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", bump); window.removeEventListener("focus", bump); };
  }, []);
  const decide = (r, action, note) => leaveApi.decide(r, action, note).then(async (res) => { await load(); if (onChanged) onChanged(); return res; });
  return ACCESS.developer ? { items: items || [], loaded: items !== null, decide, canEdit: EDIT_ACCESS.includes(SIGNED_IN_AS) } : void 0;
}

function SxLeave({ items, loaded, decide, canEdit }) {
  const [sel, setSel] = useState("");
  const [ask, setAsk] = useState(null);
  const [busyId, setBusyId] = useState("");
  const [errs, setErrs] = useState({});
  const [decl, setDecl] = useState("");
  const [why, setWhy] = useState("");
  const [openMon, setOpenMon] = useState(null);
  const [done, setDone] = useState("");
  const ico = (I) => jsx(I, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true });
  const tile = (cls, label, Ico, onClick, disabled) => jsx("button", { type: "button", className: "xtile sm" + (cls ? " " + cls : ""), "aria-label": label, disabled, onClick, children: jsx(Ico, { strokeWidth: 1.2, absoluteStrokeWidth: true }) }, label);
  const rangeOf = (r) => r.from === r.to ? fmtDMY(parseISO(r.from)) : `${fmtDMY(parseISO(r.from))} to ${fmtDMY(parseISO(r.to))}`;
  const nameOf = (r) => preferredFull(r.byName || r.by);
  const waiting = items.filter((r) => r.status === "new" && (r.kind === "leave" || r.kind === "leavecancel" || r.kind === "leaveedit"));
  const closed = items.filter((r) => r.kind === "leave" && (r.status === "approved" || r.status === "declined" || r.status === "cancelled"));
  const nowDay = new Date();
  const upcoming = closed.filter((r) => r.status === "approved" && r.to && payDay(mondayOf(parseISO(r.to))) > nowDay).sort((a, b) => String(a.from || "").localeCompare(String(b.from || "")));
  const history = closed.filter((r) => !upcoming.includes(r));
  const groups = [];
  [...history].sort((a, b) => String(b.from || b.date).localeCompare(String(a.from || a.date))).forEach((r) => {
    const d = parseISO(r.from || r.date);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    let g = groups.find((x) => x.key === key);
    if (!g) { g = { key, label: `${MON_FULL[d.getMonth()]} ${d.getFullYear()}`, rows: [] }; groups.push(g); }
    g.rows.push(r);
  });
  const effMon = openMon === null && groups.length ? groups[0].key : openMon;
  const kindOf = (r) => r.kind === "leavecancel" ? "cancel" : r.kind === "leaveedit" ? "edit" : "new";
  const labelOf = (r) => kindOf(r) === "cancel" ? "Leave Cancellation" : kindOf(r) === "edit" ? "Leave Change" : leaveLabel(r);
  const hrsText = (n) => `${Math.round((Number(n) || 0) * 100) / 100} hrs`;
  const balHrs = (n) => `${(Math.round((Number(n) || 0) * 100) / 100).toFixed(2)} hrs`;
  // The days asked for: one range when they run together over working days, otherwise each day with commas between.
  const detailLines = (r) => {
    const kind = kindOf(r);
    const range = rangeOf(r);
    if (kind === "cancel") return [`${leaveLabel(r)}, ${range}`, "Wants this leave cancelled."];
    if (kind === "edit") return [`${leaveLabel(r)}, ${range}`, `Wants ${leaveLabel({ type: r.newType, typeName: r.typeName })}, ${rangeOf({ from: r.newFrom || r.from, to: r.newTo || r.to })}`];
    const planDays = (r.plan || []).map((x) => x.date).filter(Boolean).sort();
    const together = planDays.length > 1 && planDays.every((d, i) => {
      if (i === 0) return true;
      const gap = Math.round((parseISO(d) - parseISO(planDays[i - 1])) / 86400000);
      return gap === 1 || (gap > 1 && gap <= 3 && [0, 6].includes(parseISO(planDays[i - 1]).getDay() === 5 ? 6 : parseISO(planDays[i - 1]).getDay()));
    });
    const daysText = planDays.length > 1 && !together ? planDays.map((d) => fmtDMY(parseISO(d))).join(", ") : range;
    const balLine = r.balance && r.leaveType === "annual" ? `Annual leave balance ${balHrs(r.balance.annualHours)}` : r.balance && r.leaveType === "personal" ? `Personal leave balance ${balHrs(r.balance.personalHours)}` : "";
    return [
      `${planDays.length > 1 && !together ? "Dates" : "Date"} requested ${daysText}${r.hours ? `, Total ${hrsText(r.hours)}` : ""}`,
      r.unpaidPart && r.splitOf ? "The unpaid part of their leave." : balLine,
      r.reason ? `Reason given: ${r.reason}` : "",
      r.date ? `Submitted ${fmtDMY(parseISO(r.date))}` : ""
    ].filter(Boolean);
  };
  const run = async (r, action, note) => {
    setBusyId(r.id);
    setErrs((e) => ({ ...e, [r.id]: "" }));
    try {
      const res = await decide(r, action, note);
      if (res && res.note) setDone(res.note);
      setSel("");
      setDecl("");
      setWhy("");
    } catch (e) { setErrs((m) => ({ ...m, [r.id]: String(e && e.message || e).slice(0, 220) || "That did not go through. Try again." })); }
    setBusyId("");
  };
  const confirm = (title, r, go, icon) => setAsk({ title, lines: [`${nameOf(r)}, ${rangeOf(r)}`], icon, go: () => { setAsk(null); go(); } });
  const waitRow = (r) => {
    const kind = kindOf(r);
    const open = sel === r.id;
    const busy = busyId === r.id;
    const declining = decl === r.id;
    const yesWord = kind === "new" ? "Approve" : kind === "cancel" ? "Mark Cancelled" : "Apply Change";
    const yesAction = kind === "new" ? "approve" : kind === "cancel" ? "cancel" : "apply";
    const noWord = kind === "new" ? "Decline" : "Keep Leave";
    const noAction = kind === "new" ? "decline" : "keep";
    return jsxs("div", { className: "lbd-item" + (open ? " xrexp" : ""), children: [
      jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": open, "aria-label": `${labelOf(r)} from ${nameOf(r)}`, onClick: () => { setDecl(""); setWhy(""); setSel(open ? "" : r.id); }, children: [
        jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: nameOf(r) }), jsx("small", { children: labelOf(r) })] }),
        jsx("span", { className: "lbd-row-note", children: rangeOf(r) }),
        jsx(I_Chev, { className: "lbd-row-chev", strokeWidth: 1.4 })
      ] }),
      open ? jsxs("div", { className: "xrmid", children: [
        declining ? null : jsx("div", { className: "xrnt", children: detailLines(r).map((t, i) => jsx("div", { children: t }, i)) }),
        declining ? jsxs("label", { className: "input-field-label xrnt", children: ["Reason For Declining", jsx("textarea", { className: "xin xtxt", autoFocus: true, value: why, onChange: (e) => setWhy(e.target.value) })] }) : null,
        errs[r.id] ? jsx("div", { className: "xerr", children: errs[r.id] }) : null
      ] }) : null,
      open && canEdit ? jsxs("div", { className: "xrbtns", children: [
        kind === "new" ? tile("decline", `Decline leave for ${nameOf(r)}`, I_X, () => { if (busy) return; setWhy(""); setDecl(declining ? "" : r.id); }, busy) : tile("decline", `${noWord} for ${nameOf(r)}`, I_X, () => !busy && confirm(noWord, r, () => run(r, noAction), I_X), busy),
        kind === "new" && !declining ? tile("delete", `Delete leave request from ${nameOf(r)}`, I_Trash, () => !busy && confirm("Delete Request", r, () => run(r, "delete"), I_Trash), busy) : null,
        declining ? jsx("button", { type: "button", className: "xbtn main-action", disabled: busy || !why.trim(), onClick: () => !busy && why.trim() && confirm("Decline", r, () => run(r, "decline", why.trim()), I_X), children: "Decline" }) : jsx("button", { type: "button", className: "xbtn main-action", disabled: busy, onClick: () => !busy && confirm(yesWord, r, () => run(r, yesAction), I_Check), children: yesWord })
      ] }) : null
    ] }, r.id);
  };
  const dayTile = (iso) => { const d = parseISO(iso); return jsxs("div", { className: "date-tile", children: [jsx("strong", { children: d.getDate() }), jsx("small", { children: MON_FULL[d.getMonth()].slice(0, 3) })] }); };
  const pastRow = (r) => jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
    dayTile(r.from || r.date),
    jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: leaveLabel(r) }), jsx("small", { className: r.status === "declined" ? "late" : "", children: `${nameOf(r)}, ${rangeOf(r)}${r.status === "declined" && r.ackAt !== null && r.ackAt !== void 0 ? (r.ackAt ? `, Acknowledged ${fmtDMY(parseISO(String(r.ackAt).slice(0, 10)))}` : ", Not yet acknowledged") : ""}` })] }),
    jsx("span", { className: "lbd-row-note", children: r.status === "approved" ? "Processed" : r.status === "declined" ? "Declined" : "Cancelled" })
  ] }) }, r.id);
  const monRow = (g) => {
    const open = effMon === g.key;
    return jsxs("div", { className: "lbd-item", children: [
      jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": open, "aria-label": g.label, onClick: () => setOpenMon(open ? "" : g.key), children: [
        jsx("span", { className: "lbd-row-text", children: jsx("span", { children: g.label }) }),
        jsx("span", { className: "lbd-row-note", children: `${g.rows.length} ${g.rows.length === 1 ? "Request" : "Requests"}` }),
        jsx(I_Chev, { className: "lbd-row-chev", strokeWidth: 1.4 })
      ] }),
      jsx("div", { className: "xslide" + (open ? " open" : ""), children: jsx("div", { children: jsx("div", { className: "lbd-row-body", children: jsx("div", { className: "lbd-rows", children: g.rows.map(pastRow) }) }) }) })
    ] }, g.key);
  };
  const headCard = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Leave Requests", children: jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(I_Leave, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Leave Requests" }) })] }) }) });
  const selRec = waiting.find((r) => r.id === sel);
  const shown = selRec ? [selRec] : waiting;
  const inCard = jsxs("section", { className: "updates surface lbd-blank-card xrin", "aria-label": "Pending Requests", children: [
    jsxs("h3", { className: "xh3", children: [ico(I_Leave), "Pending Requests"] }),
    done ? jsx("div", { className: "xerr", children: done }) : null,
    waiting.length ? jsx("div", { className: "xrlist lbd-rows", children: shown.map(waitRow) }) : jsx("div", { className: "xempty", children: loaded ? "No pending requests" : "Loading" })
  ] });
  const upRow = (r) => jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [dayTile(r.from), jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: leaveLabel(r) }), jsx("small", { children: `${nameOf(r)}, ${rangeOf(r)}` })] }), jsx("span", { className: "lbd-row-note", children: "Approved" })] }) }, r.id);
  const histCard = jsxs("section", { className: "updates surface lbd-blank-card xtl xpay xrch", "aria-label": "Upcoming Leave and History", children: [
    jsx("div", { className: "xelist", children: [
      upcoming.length ? jsxs("h3", { className: "xh3", children: [ico(I_CalendarDays), "Upcoming Leave"] }, "uh") : null,
      upcoming.length ? jsx("div", { className: "lbd-rows", children: upcoming.map(upRow) }, "ur") : null,
      jsxs("h3", { className: "xh3" + (upcoming.length ? " xsub" : ""), children: [ico(I_CalendarDays), "History"] }, "hh"),
      groups.length ? jsx("div", { className: "lbd-rows", children: groups.map(monRow) }, "hr") : jsx("div", { className: "xempty", children: "Nothing has been decided yet" }, "he")
    ] })
  ] });
  const dlg = ask ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card", role: "dialog", "aria-label": ask.title, children: [
    jsxs("div", { className: "heading-label", children: [jsx(ask.icon, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("h2", { children: ask.title })] }),
    jsx("p", { children: ask.lines.map((t, i) => jsx(Fragment, { children: [i ? jsx("br", {}) : null, t] }, i)) }),
    jsxs("div", { className: "xtiles", children: [
      jsx("button", { type: "button", className: "xtile", "aria-label": "Cancel", onClick: () => setAsk(null), children: jsx(I_X, { strokeWidth: 1.2 }) }),
      jsx("button", { type: "button", className: "xtile go", "aria-label": "Confirm", onClick: ask.go, children: jsx(I_Check, { strokeWidth: 1.2 }) })
    ] })
  ] }) }) : null;
  return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: [headCard, inCard, histCard, dlg] });
}


// Public Holidays. One list kept in the database: the dates are confirmed or still waiting to be confirmed, and only confirmed dates count in leave, timesheets and pay.
function SxHolidays({ onChanged }) {
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState("");
  const [ask, setAsk] = useState(null);
  const [busy, setBusy] = useState(false);
  const load = () => profileApi("/api/holidays/list").then((j) => { setRows(j && Array.isArray(j.holidays) ? j.holidays : []); setErr(""); }).catch((e) => { setRows([]); setErr(String(e && e.message || e).slice(0, 200) || "Could not read the holidays."); });
  useEffect(() => { load(); }, []);
  const ico = (I) => jsx(I, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true });
  const today = todayISO();
  const years = [];
  // Only today and the days to come are shown. A holiday drops off the list the day after it.
  (rows || []).filter((h) => h.date >= today).forEach((h) => {
    const y = h.date.slice(0, 4);
    let g = years.find((x) => x.year === y);
    if (!g) { g = { year: y, rows: [] }; years.push(g); }
    g.rows.push(h);
  });
  const DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const confirmDate = async (h) => {
    setBusy(true);
    setErr("");
    try {
      await profileApi("/api/holidays/confirm", { method: "POST", body: JSON.stringify({ date: h.date }) });
      await load();
      if (onChanged) onChanged();
    } catch (e) { setErr(String(e && e.message || e).slice(0, 200) || "That did not go through. Try again."); }
    setBusy(false);
  };
  const row = (h) => {
    const d = parseISO(h.date);
    const waiting = h.status !== "confirmed";
    return jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
      jsxs("div", { className: "date-tile", children: [jsx("strong", { children: d.getDate() }), jsx("small", { children: MON_FULL[d.getMonth()].slice(0, 3) })] }),
      jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: h.name }), jsx("small", { children: h.replaces ? `${DAY[d.getDay()]}, replaces ${fmtDMY(parseISO(h.replaces))}` : DAY[d.getDay()] })] }),
      jsx("span", { className: "lbd-row-note" + (waiting ? " late" : ""), children: waiting ? "Unconfirmed" : "Confirmed" }),
      waiting ? jsx("button", { type: "button", className: "xtile sm go", "aria-label": `Confirm ${h.name}, ${fmtDMY(d)}`, disabled: busy, onClick: () => setAsk({ h }), children: jsx(I_Check, { strokeWidth: 1.2, absoluteStrokeWidth: true }) }) : null
    ] }) }, h.date);
  };
  const headCard = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Public Holidays", children: jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(I_CalStar, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Public Holidays" }) })] }) }) });
  const listCard = jsxs("section", { className: "updates surface lbd-blank-card xtl xpay xrch", "aria-label": "Holidays by Year", children: [
    jsx("div", { className: "xelist", children: [
      ...years.flatMap((g, i) => [jsxs("h3", { className: "xh3" + (i ? " xsub" : ""), children: [ico(I_CalendarDays), g.year] }, "h" + g.year), jsx("div", { className: "lbd-rows", children: g.rows.map(row) }, "r" + g.year)]),
      rows && !years.length ? jsx("div", { className: "xempty", children: "No holidays are listed yet" }, "e") : null,
      !rows ? jsx("div", { className: "xempty", children: "Loading" }, "l") : null,
      err ? jsx("div", { className: "xerr", children: err }, "x") : null
    ] })
  ] });
  const dlg = ask ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card", role: "dialog", "aria-label": "Confirm Holiday", children: [
    jsxs("div", { className: "heading-label", children: [jsx(I_CalStar, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("h2", { children: "Confirm Holiday" })] }),
    jsx("p", { children: `${ask.h.name}, ${fmtDMY(parseISO(ask.h.date))}. Once confirmed it counts in leave, timesheets and pay.` }),
    jsxs("div", { className: "xtiles", children: [
      jsx("button", { type: "button", className: "xtile", "aria-label": "Cancel", onClick: () => setAsk(null), children: jsx(I_X, { strokeWidth: 1.2 }) }),
      jsx("button", { type: "button", className: "xtile go", "aria-label": "Confirm", onClick: () => { const h = ask.h; setAsk(null); confirmDate(h); }, children: jsx(I_Check, { strokeWidth: 1.2 }) })
    ] })
  ] }) }) : null;
  return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: [headCard, listCard, dlg] });
}

// The DFP calendar: a month grid that only shows. Public holidays and approved leave are marked on their days.
function SxCalendar({ leave }) {
  const now = parseISO(todayISO());
  const [first, setFirst] = useState(new Date(now.getFullYear(), now.getMonth(), 1));
  const [years, setYears] = useState(false);
  const [hol, setHol] = useState({});
  useEffect(() => {
    let live = true;
    profileApi("/api/holidays").then((j) => { if (live && j && j.days) setHol(j.days); }).catch(() => {});
    return () => { live = false; };
  }, []);
  const pad = (n) => String(n).padStart(2, "0");
  const key = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const lead = (first.getDay() + 6) % 7;
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const weeks = Math.ceil((lead + days) / 7);
  const away = (iso) => (leave || []).filter((r) => r.kind === "leave" && r.status === "approved" && r.from && r.to && r.from <= iso && iso <= r.to).map((r) => String(preferredFull(r.byName || r.by) || "").split(/\s+/)[0]).filter(Boolean);
  // The chevrons go a month at a time. In the twelve month view they go twelve months at a time.
  const move = (n) => setFirst(new Date(first.getFullYear(), first.getMonth() + (years ? n * 12 : n), 1));
  const MON_SHORT = (m) => MON_FULL[m.getMonth()].slice(0, 3);
  const monthTiles = Array.from({ length: 12 }, (_, i) => {
    const m = new Date(first.getFullYear(), first.getMonth() + i, 1);
    const cur = m.getFullYear() === now.getFullYear() && m.getMonth() === now.getMonth();
    return jsxs("button", { type: "button", className: "xcal-mon" + (cur ? " today" : ""), "aria-label": `${MON_FULL[m.getMonth()]} ${m.getFullYear()}`, onClick: () => { setFirst(m); setYears(false); }, children: [jsx("span", { children: MON_FULL[m.getMonth()] }), jsx("small", { children: m.getFullYear() })] }, i);
  });
  const last = new Date(first.getFullYear(), first.getMonth() + 11, 1);
  const cells = Array.from({ length: weeks * 7 }, (_, i) => {
    const n = i - lead + 1;
    if (n < 1 || n > days) return jsx("div", { className: "xcal-day off" }, i);
    const d = new Date(first.getFullYear(), first.getMonth(), n);
    const iso = key(d);
    const wk = d.getDay() === 0 || d.getDay() === 6;
    const who = wk || hol[iso] ? [] : away(iso);
    return jsxs("div", { className: "xcal-day" + (wk ? " wk" : "") + (iso === todayISO() ? " today" : ""), children: [
      jsx("span", { className: "xcal-n", children: n }),
      hol[iso] ? jsx("span", { className: "xcal-hol", children: hol[iso] }) : null,
      ...who.slice(0, 3).map((w, k) => jsx("span", { className: "xcal-away", children: w }, k)),
      who.length > 3 ? jsx("span", { className: "xcal-away more", children: `+${who.length - 3}` }) : null
    ] }, i);
  });
  return jsxs("section", { className: "rc-body surface lbd-blank-card xcal", "aria-label": "Calendar", children: [
    jsxs("div", { className: "xcal-head", children: [
      jsx("button", { type: "button", className: "xcal-nav", "aria-label": years ? "Previous twelve months" : "Previous month", onClick: () => move(-1), children: jsx(I_ChevL, { strokeWidth: 1.4 }) }),
      jsx("button", { type: "button", className: "xcal-title", "aria-label": years ? "Back to the month" : "Choose a month", "aria-expanded": years, onClick: () => setYears(!years), children: years ? `${MON_SHORT(first)} ${first.getFullYear()} to ${MON_SHORT(last)} ${last.getFullYear()}` : `${MON_FULL[first.getMonth()]} ${first.getFullYear()}` }),
      jsx("button", { type: "button", className: "xcal-nav", "aria-label": years ? "Next twelve months" : "Next month", onClick: () => move(1), children: jsx(I_ChevR, { strokeWidth: 1.4 }) })
    ] }),
    years ? jsx("div", { className: "xcal-months", children: monthTiles }) : jsx("div", { className: "xcal-dow", children: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((w) => jsx("span", { children: w }, w)) }),
    years ? null : jsx("div", { className: "xcal-grid", style: { gridTemplateRows: `repeat(${weeks}, minmax(0, 1fr))` }, children: cells })
  ] });
}

function CultureDashboard({ nav, bell, onAvatar, profilesApi, onChanged, onHolidays, counts }) {
  const title = "Workplace Culture";
  const [profOn, setProfOn] = useState(false);
  const [lvOn, setLvOn] = useState(false);
  const [holOn, setHolOn] = useState(false);
  const lvApi = useCultureLeave(onChanged);
  const [libKind, setLibKind] = useState("");
  const polOn = libKind !== "";
  // The policy and handbook list is read as soon as the dashboard opens, so it is already here when Handbook or Policies is tapped.
  const [polAll, setPolAll] = useState(null);
  const [polErr, setPolErr] = useState("");
  useEffect(() => {
    let alive = true;
    polFetch("/api/policies").then((r) => r.json()).then((d) => { if (alive) setPolAll(d.policies || []); }).catch((e) => { if (alive) { setPolAll([]); setPolErr(String(e && e.message || e).slice(0, 200)); } });
    return () => { alive = false; };
  }, []);
  const [profPeople, setProfPeople] = useState(null);
  const [profSel, setProfSel] = useState("");
  const [pickOpen, setPickOpen] = useState(false);
  const [profTab, setProfTab] = useState(0);
  const [profPay, setProfPay] = useState(null);
  const [lpEdit, setLpEdit] = useState(false);
  const [lpVal, setLpVal] = useState("");
  const [lpBusy, setLpBusy] = useState(false);
  const [lpErr, setLpErr] = useState("");
  const [lpSaved, setLpSaved] = useState({});
  const [docs, setDocs] = useState([]);
  const [docBusy, setDocBusy] = useState("");
  const [docProb, setDocProb] = useState("");
  const [docSheet, setDocSheet] = useState(null);
  const [docDel, setDocDel] = useState(null);
  useEffect(() => {
    if (!profOn || profPeople) return void 0;
    let live = true;
    profileApi("/api/xero/staff").then((j) => { if (live) setProfPeople(j && Array.isArray(j.employees) ? j.employees : []); }).catch(() => { if (live) setProfPeople([]); });
    return () => { live = false; };
  }, [profOn]);
  useEffect(() => {
    const who = (profPeople || []).find((x) => (x.id || x.name) === profSel);
    if (!who || !who.id) { setProfPay(null); return void 0; }
    let live = true;
    setProfPay(null);
    profileApi("/api/xero/staffpay?id=" + encodeURIComponent(who.id)).then((j) => { if (live) setProfPay(j && j.found ? j : { found: false }); }).catch(() => { if (live) setProfPay({ found: false }); });
    return () => { live = false; };
  }, [profSel, profPeople]);

  const ico = (I) => jsx(I, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true });
  const tdy = todayISO();
  const profList = (profPeople || []).filter((x) => !x.status || x.status === "ACTIVE");
  const profWho = profList.find((x) => (x.id || x.name) === profSel) || null;
  const profSeed = profWho && profilesApi && profilesApi.staff ? (profilesApi.staff.find((q) => normName(q.name) === normName(profWho.name) || (profWho.preferredName && normName(q.name) === normName(profWho.preferredName + " " + String(profWho.name).trim().split(/\s+/).pop()))) || null) : null;
  const pdmy = (iso) => iso ? fmtDMY(parseISO(iso)) : "";
  // Employment documents: the same filing steps the old Team Contracts screen used (the signed contract is read for its dates, other documents are typed and dated), now on the Employment tab for whoever is picked.
  const docEmail = profWho && profWho.email || "";
  const docFirst = profWho ? String(profWho.name || "").trim().split(/\s+/)[0] : "";
  const isoShown = (v) => /^\d{4}-\d{2}-\d{2}$/.test(String(v || "")) ? pdmy(v) : "";
  useEffect(() => {
    setDocs([]);
    setDocProb("");
    setDocSheet(null);
    if (!docEmail) return void 0;
    let alive = true;
    polFetch(`/api/staffdocs?email=${encodeURIComponent(docEmail)}`).then((r) => r.json()).then((d) => { if (alive) setDocs(d.docs || []); }).catch((e) => { if (alive) setDocProb(`Could not read the documents on file. ${String(e && e.message || e).slice(0, 200)}`); });
    return () => { alive = false; };
  }, [docEmail]);
  const openDoc = async (d, title) => {
    try { const res = await polFetch(`/api/staffdocs/${encodeURIComponent(d.id)}/file`); await viewDocument(title || "Document", await res.blob()); } catch (e) { setDocProb(`Could not open that document. ${String(e && e.message || e).slice(0, 200)}`); }
  };
  const dropContract = async (file) => {
    setDocProb("");
    setDocSheet({ kind: "contract", file, scanning: true, readable: null, nameFound: null, commenced: "", signed: "" });
    let r = { readable: false, nameFound: false, commenced: "", signed: "" };
    try {
      if (/\.pdf$/i.test(file.name) || file.type === "application/pdf") r = await (await polFetch(`/api/staffdocs/scan?email=${encodeURIComponent(docEmail)}`, { method: "POST", headers: { "Content-Type": "application/pdf" }, body: file })).json();
    } catch (e) {
    }
    setDocSheet((s) => s && s.file === file ? { ...s, scanning: false, readable: !!r.readable, nameFound: !!r.nameFound, commenced: r.commenced || "", signed: r.signed || "" } : s);
  };
  const dropExtra = (file) => { setDocProb(""); setDocSheet({ kind: "extra", file, type: "", label: "", docDate: "" }); };
  const fileIt = async (s, query, slot) => {
    setDocBusy("Filing the document");
    try {
      const doc = (await (await polFetch(`/api/staffdocs?email=${encodeURIComponent(docEmail)}&slot=${slot}&name=${encodeURIComponent(s.file.name)}${query}`, { method: "POST", headers: { "Content-Type": s.file.type || "application/octet-stream" }, body: s.file })).json()).doc;
      setDocs((l) => [doc, ...slot === "contract" ? l.filter((x) => x.slot !== slot) : l]);
    } catch (e) {
      setDocProb(`Could not file that document. ${String(e && e.message || e).slice(0, 200)}`);
    }
    setDocBusy("");
  };
  const docSave = () => {
    const s = docSheet;
    setDocSheet(null);
    if (!s) return;
    if (s.kind === "contract") fileIt(s, `${s.signed ? `&signed=${s.signed}` : ""}${s.commenced ? `&commenced=${s.commenced}` : ""}`, "contract");
    else {
      fileIt(s, `&kind=${s.type}${s.type === "other" ? `&label=${encodeURIComponent(s.label.trim())}` : ""}${s.docDate ? `&docDate=${s.docDate}` : ""}`, "additional");
    }
  };
  const docRemove = async () => {
    const d = docDel;
    setDocDel(null);
    if (!d) return;
    setDocBusy("Deleting the document");
    setDocProb("");
    try {
      const j = await (await polFetch(`/api/staffdocs/${encodeURIComponent(d.id)}`, { method: "DELETE" })).json();
      if (j && j.fileRemoved === false) setDocProb("The document is removed from Reservoir, but its file is still in the SharePoint folder.");
      setDocs((l) => l.filter((x) => x.id !== d.id));
    } catch (e) {
      setDocProb(`Could not delete that document. ${String(e && e.message || e).slice(0, 200)}`);
    }
    setDocBusy("");
  };
  const setSheet = (p) => setDocSheet((s) => s && { ...s, ...p });
  const pAct = (kind, v) => !v ? null : jsx("a", { className: kind === "map" ? "xpact xmap" : "xpact", href: kind === "map" ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(v) : kind === "call" ? "tel:" + String(v).replace(/[^0-9+]/g, "") : "mailto:" + v, target: kind === "map" ? "_blank" : void 0, rel: "noopener noreferrer", "aria-label": kind === "map" ? "Open map" : kind === "call" ? "Call" : "Send email", children: jsx(kind === "map" ? I_MapPin : kind === "call" ? I_Phone : I_Mail, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) });
  const pcell = (l, v, over, kind, grow, blank) => jsxs("div", { className: "xcl", children: [jsxs("div", { children: [jsx("small", { children: l }), jsx("span", { className: (over ? "xover" : "") + (v ? "" : " none"), children: v || (blank ? "\u00a0" : NOT_RECORDED) })] }), kind ? pAct(kind, v) : null] }, l);
  const pline = (k, cells) => jsx("div", { className: cells.length === 2 ? "xprw xpair" : "xprw", children: cells }, k);
  const pl = (l, v) => pline("l" + l, [pcell(l, v, 0, 0, 1)]);
  // One card's builders. Its label and value classes are named after the card (personal-details-label, personal-details-value).
  const mk = (name) => {
    const cell = (l, v, over, kind, grow, blank) => jsxs("div", { className: "xcl", children: [jsxs("div", { children: [jsx("small", { className: name + "-label", children: l }), jsx("span", { className: name + "-value" + (over ? " xover" : "") + (v ? "" : " none"), children: v || (blank ? "\u00a0" : NOT_RECORDED) })] }), kind ? pAct(kind, v) : null] }, l);
    return {
      cell,
      one: (l, v) => pline("l" + l, [cell(l, v, 0, 0, 1)]),
      rate: (l, v) => jsxs("div", { className: "xprw xprate", children: [jsx("span", { className: name + "-label", children: l }), jsx("span", { className: name + "-value", children: v || NOT_RECORDED })] }, "r" + l)
    };
  };
  const PD = mk("personal-details"), EC = mk("emergency-contact"), EM = mk("employment"), BK = mk("bank-details"), LP = mk("leaveplus"), SU = mk("superannuation"), PR = mk("pay-rates"), LB = mk("leave-balances"), LE = mk("leave-entitlements");
  const pcard = (k, I, t, lines, extra) => jsxs("div", { className: "xpcard " + k + "-card", children: [jsxs("h3", { className: "xh3 xpsubtop", children: [ico(I), t, extra || null] }), ...lines] }, k);
  const docBtn = (I, label, fn) => jsx("button", { type: "button", className: "xplus", "aria-label": label, disabled: !!docBusy, onClick: fn, children: jsx(I, { strokeWidth: 1.4 }) }, label);
  const docRow = (k, label, value, d) => jsx("div", { className: "xprw", children: jsxs("div", { className: "xcl", children: [
    jsxs("div", { children: [jsx("small", { children: label }), jsx("span", { className: value ? "" : "none", children: value || NOT_RECORDED })] }),
    d ? jsxs("span", { className: "xhb", children: [docBtn(I_Eye, "View", () => openDoc(d, label)), docBtn(I_Trash, "Delete", () => setDocDel(d))] }) : null] }) }, k);
  const contractDoc = docs.filter((x) => x.slot === "contract")[0];
  const extraDocs = docs.filter((x) => x.slot !== "contract").sort((a, b) => String(a.label || "").localeCompare(String(b.label || ""), "en-AU", { sensitivity: "base" }) || String(b.docDate || "").localeCompare(String(a.docDate || "")));
  const docCards = [
    pcard("contract", I_FileSignature, "Employment Contract", [
      docRow("cr", "Employment Contract", contractDoc ? isoShown(contractDoc.docDate) || "On File" : "", contractDoc),
      docProb ? jsx("div", { className: "xprw", children: jsx("div", { className: "xerr", children: docProb }) }, "cp") : null,
      jsx(DocDrop, { label: "Drag and drop a file here", aria: "Upload the original employment contract", onFile: dropContract, busy: docBusy }, "cd")].filter(Boolean)),
    pcard("extras", I_FileText, "Additional Documents", [
      ...extraDocs.map((d) => docRow(d.id, d.label || "Document", isoShown(d.docDate) || "No date", d)),
      jsx(DocDrop, { label: "Additional Documents", hint: "Drag and drop a file here", aria: "Upload an additional document", onFile: dropExtra, busy: docBusy }, "ed")])
  ];
  const S = profSeed || {};
  const cE = (l, iso) => iso ? pline("c" + l, [pcell(l, pdmy(iso) + (iso < tdy ? ", expired" : ""), iso < tdy, 0, 1)]) : null;
  const cPair = (noL, no, exL, iso) => no && iso ? pline("c" + noL, [pcell(noL, no, 0, 0, 1), pcell(exL, pdmy(iso) + (iso < tdy ? ", expired" : ""), iso < tdy, 0, 1)]) : [cV(noL, no), cE(exL, iso)];
  const cV = (l, v) => v ? pline("c" + l, [pcell(l, v, 0, 0, 1)]) : null;
  const credSecs = [
    ["Licences", I_ClipboardCheck, [cPair("Plumbing Registration Number", S.plumbRegNo, "Plumbing Registration Expiry", S.plumbRegExpiry), cPair("Driver Licence Number", S.driverNo, "Driver Licence Expiry", S.driverExpiry), cV("Truck Licence Class", S.truckClass), cPair("Truck Licence Number", S.truckNo, "Truck Licence Expiry", S.truckExpiry), cPair("Forklift Licence Number", S.forkliftNo, "Forklift Expiry", S.forkliftExpiry), cPair("Excavator Licence Number", S.excavatorNo, "Excavator Expiry", S.excavatorExpiry)].flat().filter(Boolean)],
    ["Compliance", I_FileSignature, [cV("White Card", S.whiteCard && S.whiteCard !== true ? String(S.whiteCard) : S.whiteCard ? "On file" : ""), cV("Working With Children Number", S.wwccNo), cE("Working With Children Expiry", S.wwccExpiry)].filter(Boolean)],
    ["Training", I_BookOpen, [cV("Unique Student Identifier", S.usi), cE("First Aid Expiry", S.firstAidExpiry), cE("CPR Expiry", S.cprExpiry), ...(S.training || []).filter((t) => t.name).flatMap((t) => [cV("Additional Training", t.name), cV("Date Completed", t.completed ? pdmy(t.completed) : ""), cE("Expiry", t.expiry)].filter(Boolean))].filter(Boolean)]
  ];
  const phrs = (n) => n == null ? "" : `${Math.round(Number(n) * 100) / 100} hours`;
  const pp = profPay && profPay.found ? profPay : null;
  const pDay = pp && pp.dayHours > 0 ? Math.round(pp.dayHours * 100) / 100 : 8;
  const W = profWho || {};
  const pEnd = W.commenced ? probationEnd(W.commenced) : "";
  const psup = pp && pp.superMemberships && pp.superMemberships[0];
  const perHr = (v) => v === null || v === void 0 ? "" : `${fmtMoney(v)} per hour`;
  const payCells = !pp ? [] : (pp.annualSalary > 0 ? [["Annual Salary", fmtMoney(pp.annualSalary).replace(/\.00$/, "")], ["Weekly Gross", fmtMoney(pp.annualSalary / 52)], ...(pp.weekHours > 0 ? [["Hourly Rate", perHr(pp.annualSalary / 52 / pp.weekHours)]] : [])] : [["Ordinary", perHr(pp.rates && pp.rates.ordinary)], ...(pp.hasOvertime ? [["Overtime < 2 Hours", perHr(pp.rates && pp.rates.ot15)], ["Overtime > 2 Hours", perHr(pp.rates && pp.rates.ot2)]] : [])]).concat(pp.superPct > 0 ? [["Superannuation - Statutory Rate", `${Math.round(pp.superPct * 10) / 10}%`]] : [], pp.superSacrifice > 0 ? [["Superannuation - Salary Sacrifice", fmtMoney(pp.superSacrifice)]] : [], pp.leaveLoading === true ? [["Annual Leave Loading", leaveLoadingText(pp.leaveLoadingRate)]] : []);
  const lpKey = profWho ? profWho.id || profWho.name : "";
  const lpCur = lpKey in lpSaved ? lpSaved[lpKey] : profWho && profWho.leavePlus || "";
  const lpSave = () => {
    const v = lpVal.trim();
    if (!v || lpBusy || !profWho) return;
    setLpErr("");
    setLpBusy(true);
    profileApi("/api/profile/person", { method: "PUT", body: JSON.stringify({ name: profWho.name, fields: { leavePlus: v } }) }).then((j) => { if (j && j.saved) { setLpSaved((o) => ({ ...o, [lpKey]: v.toUpperCase() })); setLpEdit(false); setLpVal(""); setLpErr(""); } else setLpErr(`Not saved. ${j && j.error || "No answer from the server."}${j && j.detail ? " " + j.detail : ""}`); }).catch((e) => setLpErr(`Not saved. ${String(e && e.message || e).slice(0, 160)}`)).finally(() => setLpBusy(false));
  };
  const lpBtn = (I, label, fn) => jsx("button", { type: "button", className: "xplus", "aria-label": label, disabled: lpBusy, onClick: fn, children: jsx(I, { strokeWidth: 1.4 }) }, label);
  const lpLine = lpCur ? LP.one("LeavePlus", lpCur) : jsx("div", { className: "xprw", children: jsxs("div", { className: "xcl", children: [
    jsxs("div", { children: [jsx("small", { className: "leaveplus-label", children: "LeavePlus" }), lpEdit ? jsx("input", { className: "xin", autoFocus: true, value: lpVal, "aria-label": "LeavePlus", onChange: (e) => setLpVal(e.target.value), onKeyDown: (e) => { if (e.key === "Enter") lpSave(); } }) : jsx("span", { className: "leaveplus-value none", children: NOT_RECORDED }), lpErr ? jsx("div", { className: "xerr", children: lpErr }) : null] }),
    lpEdit ? jsxs("span", { className: "xhb", children: [lpBtn(I_X, "Cancel", () => { setLpEdit(false); setLpVal(""); }), lpBtn(I_Check, "Save", lpSave)] }) : lpBtn(I_Plus, "Add LeavePlus", () => setLpEdit(true))] }) }, "lpl");
  const profTabs = [["Personal", [
      pcard("personal-details", I_UserRound, "Personal Details", [
        pline("n", [PD.cell("Name", W.name, 0, 0, 1), PD.cell("Preferred Name", W.preferredName, 0, 0, 1, 1)]),
        pline("m", [jsxs("div", { className: "xgrp", children: [PD.cell("Date Of Birth", W.dob ? pdmy(W.dob) : "", 0, 0, 1.3), PD.cell("Age", W.dob ? String(ageFrom(W.dob)) : "", 0, 0, 0.7)] }), PD.cell("Mobile", W.mobile, 0, "call", 1)]),
        pline("a", [PD.cell("Address", W.address, 0, "map", 1)]),
        pline("pe", [PD.cell("Personal Email", W.personalEmail, 0, "mail", 1)]),
        pline("we", [PD.cell("Work Email", W.email, 0, "mail", 1)])
      ]),
      pcard("emergency-contact", I_Phone, "Emergency Contact", [
        pline("e1", [EC.cell("Name", W.emName, 0, 0, 1), EC.cell("Contact Number", W.emMobile, 0, "call", 1)]),
        pline("e2", [EC.cell("Relationship", W.emRelationship, 0, 0, 1), EC.cell("Email", W.emEmail, 0, "mail", 1)])
      ])]],
    ["Employment", [
      pcard("employment", I_FileSignature, "Employment", [
        pline("jt", [EM.cell("Job Title", W.title, 0, 0, 1), EM.cell("Employment Basis", pp && pp.employmentType ? String(pp.employmentType).charAt(0) + String(pp.employmentType).slice(1).toLowerCase() : "", 0, 0, 1)]),
        pline("cl", [EM.cell("Classification / Award", W.classification, 0, 0, 1, 1)]),
        pline("dc", [EM.cell("Date Commenced", pdmy(W.commenced), 0, 0, 1), W.terminationDate ? EM.cell("Final Day", pdmy(W.terminationDate), 0, 0, 1, 0, "var(--lbd-dfp-orange)", 1) : EM.cell(pEnd && tdy > pEnd ? "Probation Completed" : "Probation Completes", pEnd ? pdmy(pEnd) : "", 0, 0, 1, 0, pEnd ? (tdy > pEnd ? "var(--lbd-muted-gray)" : "var(--accent)") : void 0)]),
        W.commenced ? jsx("div", { className: "xprw xpflip", children: jsx(TenureTiles, { iso: W.commenced, endIso: W.terminationDate || "" }) }, "tenure") : null
      ]),
      ...docCards
    ]],
    ["Credentials", credSecs.map(([ttl, Ic, rows]) => pcard("c" + ttl, Ic, ttl, rows.length ? rows : [pl("Nothing Recorded", "")]))],
    ["Financial", [
      pcard("bank-details", I_Landmark, "Bank Details", [BK.one("Account Name", W.accountName), pline("bb", [BK.cell("BSB", W.bsb, 0, 0, 1), BK.cell("Account Number", W.accountNumber, 0, 0, 1)])]),
      isPlumbingAward(W.classification) ? pcard("leaveplus", I_Coins, "LeavePlus", [lpLine]) : null,
      pcard("superannuation", I_Landmark, "Superannuation", profPay == null ? [SU.one("Fund Name", "Loading")] : [SU.one("Fund Name", psup && psup.fundName ? shortFundName(psup.fundName) : ""), pline("mu", [SU.cell("Member Number", psup && psup.memberNumber, 0, 0, 1), SU.cell("USI", psup && psup.usi, 0, 0, 1)])])]],
    ["Salary", [
      pcard("pay-rates", I_Banknote, "Pay Rates", profPay == null ? [PR.one("Pay", "Loading")] : !pp ? [PR.one("Pay", "No Pay Details Saved Yet")] : [...payCells.filter((x) => !/^Superannuation/.test(x[0])), ...payCells.filter((x) => /^Superannuation/.test(x[0]))].map((x) => PR.rate(x[0], x[1]))),
    ]],
    ["Leave", [
      pp && pp.leave ? pcard("leave-balances", I_CalendarDays, "Leave Balances", pp.leave.hasLeave ? [["Annual Leave", pp.leave.annualHours], ["Personal Leave", pp.leave.personalHours]].filter(([, h]) => h != null).map(([l, h]) => pline("lb" + l, [LB.cell(l + " Hours", phrs(h), 0, 0, 1), LB.cell(l + " Days", `${Math.round(h / pDay * 10) / 10} days at ${pDay} hours a day`, 0, 0, 1)])) : [pline("lb", [LB.cell("Annual Leave", "No Leave", 0, 0, 1), LB.cell("Personal Leave", "No Leave", 0, 0, 1)])]) : null,
      pcard("leave-entitlements", I_CalendarDays, "Leave Entitlements", [
        pline("le", [LE.cell("Annual Leave", pp && pp.leave && pp.leave.hasLeave ? ANNUAL_LEAVE_DAYS_PER_YEAR + " days a year" : "", 0, 0, 1), ...(!(pp && pp.leave && pp.leave.hasLeave) || pp.leave.personalHours != null ? [LE.cell("Personal Leave", pp && pp.leave && pp.leave.hasLeave ? PERSONAL_LEAVE_DAYS_PER_YEAR + " days a year" : "", 0, 0, 1)] : [])])
      ])
    ]],
    ["Offboarding", [pcard("offboarding", iconLibrary("UserMinus"), "Offboarding Checklist", [])]]];
  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.culture });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.culture });
  const dashboardHeaderBar = jsxs("section", { className: "dashboard-header-bar", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, go], bi) => { if (!label || go === "leave" && !lvApi) return jsx("button", { type: "button", className: "tile blank", disabled: true, "aria-hidden": "true", tabIndex: -1 }, `b${bi}`); const isOn = go === "home" ? !profOn && !polOn && !lvOn && !holOn : go === "leave" ? lvOn : go === "profiles" ? profOn : go === "policies" ? libKind === "policy" : go === "handbook" ? libKind === "handbook" : false; return jsxs("button", { type: "button", className: isOn ? "tile on" : "tile", "aria-current": isOn ? "page" : void 0, "aria-label": go === "leave" && counts && counts.leave > 0 ? `${label}, ${counts.leave} pending` : label, onClick: go === "home" ? () => { setProfOn(false); setLibKind(""); setLvOn(false); setHolOn(false); } : go === "leave" ? () => { setLvOn(true); setHolOn(false); setProfOn(false); setLibKind(""); } : go === "profiles" ? () => { setProfOn(true); setLibKind(""); setLvOn(false); setHolOn(false); } : go === "policies" ? () => { setLibKind("policy"); setProfOn(false); setLvOn(false); setHolOn(false); } : go === "handbook" ? () => { setLibKind("handbook"); setProfOn(false); setLvOn(false); setHolOn(false); } : void 0, children: [go === "leave" && counts && counts.leave > 0 ? jsx("span", { className: "count", children: counts.leave }) : null, jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label); }) });
  const quick = jsxs("section", { className: "quick-links surface lbd-blank-card", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "quick-grid", children: [...SX_QUICK.map(([l, g]) => jsxs("button", { type: "button", className: "tile", children: [sxIcon(g), jsx("span", { children: l })] }, l)), LBD_BLANK_QUICK[0],
      jsxs("button", { type: "button", className: holOn ? "tile on" : "tile", "aria-current": holOn ? "page" : void 0, "aria-label": counts && counts.holidays > 0 ? `Holidays, ${counts.holidays} to confirm` : "Holidays", onClick: () => { setHolOn(true); setProfOn(false); setLibKind(""); setLvOn(false); }, children: [counts && counts.holidays > 0 ? jsx("span", { className: "count", children: counts.holidays }) : null, jsx(I_CalStar, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: "Holidays" })] }, "holidays")] })
  ] });
  const resources = jsxs("section", { className: "resources surface lbd-blank-card xf", "aria-label": "Resources", children: [
    jsx("div", { className: "card-heading", children: heading("Resources", sxIcon("resources")) }),
    jsx("div", { className: "card-rows", children: SX_RES.map(([l, g, own]) => jsxs("button", { type: "button", className: "quick-row", children: [own ? sxIcon(g) : null, jsx("strong", { children: l }), sxIcon("external")] }, l)) })
  ] });
  const profHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Team Profiles", children: jsxs("div", { className: "card-heading", children: [heading("Team Profiles", jsx(I_Users, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })),
    jsxs("div", { className: "xpick", children: [
      jsxs("button", { type: "button", className: "xpickbtn", "aria-haspopup": "listbox", "aria-expanded": pickOpen, "aria-label": "Select team member", onClick: () => setPickOpen((o) => !o), children: [jsx("span", { className: profWho ? "sel" : void 0, children: profWho ? preferredFull(profWho.name) : profPeople == null ? "Loading" : "Select Team Member" }), sxIcon("arrow")] }),
      pickOpen ? jsx("div", { className: "xpickshield", onClick: () => setPickOpen(false) }) : null,
      pickOpen ? jsx("div", { className: "xpickmenu", role: "listbox", children: [{ id: "", name: "Select Team Member" }, ...profList].map((x) => { const v = x.id === "" ? "" : x.id || x.name; return jsx("button", { type: "button", role: "option", "aria-selected": profSel === v, className: profSel === v ? "on" : void 0, onClick: () => { setProfSel(v); setPickOpen(false); setLpEdit(false); }, children: x.id === "" ? x.name : preferredFull(x.name) }, v || "none"); }) }) : null
    ] })
  ] }) });
  const profBody = jsxs("section", { className: "rc-body surface lbd-blank-card xprofcard", "aria-label": "Team Member", children: [
    jsx("div", { className: "xproftabs", role: "tablist", "aria-label": "Team member sections", children: profTabs.map(([l], i) => jsx("button", { type: "button", role: "tab", "aria-selected": profTab === i, className: profTab === i ? "on" : void 0, onClick: () => setProfTab(i), children: l }, l)) }),
    jsx("div", { className: "xprofbody", children: profWho ? profTabs[profTab][1] : null })
  ] });
  const rightHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "DFP Calendar", children: jsx("div", { className: "card-heading", children: heading("DFP Calendar", sxIcon("calendar")) }) });
  const rightBody = jsx(SxCalendar, { leave: lvApi ? lvApi.items : [] });
  const help = jsxs("section", { className: "rc-help surface lbd-blank-card xf", "aria-label": "Need Help?", children: [
    jsx("div", { className: "card-heading", children: heading("Need Help?", sxIcon("help")) }),
    jsx("p", { children: "Find answers, submit a request or contact support." }),
    jsxs("button", { type: "button", className: "rc-btn", children: ["Get Support ", sxIcon("arrow")] })
  ] });
  const dlgBox = (title, icon, lines, tiles) => jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card", role: "dialog", "aria-label": title, children: [jsxs("div", { className: "heading-label", children: [jsx(icon, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("h2", { children: title })] }), ...lines, jsx("div", { className: "xtiles", children: tiles })] }) });
  const dlgTiles = (onOk, okOff) => [jsx("button", { type: "button", className: "xtile", "aria-label": "Cancel", onClick: () => { setDocSheet(null); setDocDel(null); }, children: jsx(I_X, { strokeWidth: 1.2 }) }, "no"), jsx("button", { type: "button", className: "xtile go", "aria-label": "Confirm", disabled: okOff, onClick: onOk, children: jsx(I_Check, { strokeWidth: 1.2 }) }, "ok")];
  const dfield = (label, node) => jsxs("label", { className: "input-field-label", children: [label, node] }, label);
  const docDialog = docDel ? dlgBox("Delete Document", I_Trash, [jsxs("p", { children: [`Delete ${docDel.slot === "contract" ? "the Employment Contract" : docDel.label || "this document"}${docDel.docDate ? ` dated ${isoShown(docDel.docDate)}` : ""}?`, docDel.name ? jsx("br", {}) : null, docDel.name || ""] })], dlgTiles(docRemove, false))
    : !docSheet ? null
    : docSheet.kind === "contract" ? dlgBox("Confirm Contract", I_FileSignature, [
      jsxs("p", { children: [`Confirm this is the contract for ${docFirst}.`, jsx("br", {}), docSheet.file.name] }),
      jsx("p", { children: docSheet.scanning ? "Reading the contract" : docSheet.readable ? docSheet.nameFound ? `The name ${docFirst} was found in the contract.` : `The name ${docFirst} was not found in the contract. Check it is the right one.` : "This file could not be read, so enter the dates by hand." }),
      dfield("Commencement Date", jsx("input", { type: "date", className: "xin", value: docSheet.commenced, onChange: (e) => setSheet({ commenced: e.target.value }) })),
      dfield("Contract Signed Date", jsx("input", { type: "date", className: "xin", value: docSheet.signed, onChange: (e) => setSheet({ signed: e.target.value }) }))], dlgTiles(docSheet.scanning ? () => {} : docSave, docSheet.scanning))
    : dlgBox("Additional Document", I_FileText, [
      jsxs("p", { children: [`Additional document for ${docFirst}.`, jsx("br", {}), docSheet.file.name] }),
      dfield("Document Type", jsxs("select", { className: "xin", "aria-label": "Document Type", value: docSheet.type, onChange: (e) => setSheet({ type: e.target.value }), children: [jsx("option", { value: "", children: "Select Document Type" }), ...EXTRA_DOC_TYPES.map((t) => jsx("option", { value: t[0], children: t[1] }, t[0]))] })),
      docSheet.type === "other" ? dfield("Document Name", jsx("input", { className: "xin", value: docSheet.label, onChange: (e) => setSheet({ label: e.target.value }) })) : null,
      dfield("Document Date", jsx("input", { type: "date", className: "xin", value: docSheet.docDate, onChange: (e) => setSheet({ docDate: e.target.value }) }))].filter(Boolean), dlgTiles(!docSheet.type || docSheet.type === "other" && !docSheet.label.trim() ? () => {} : docSave, !docSheet.type || docSheet.type === "other" && !docSheet.label.trim()));
  return jsxs("div", { className: "sx cul lbd-screen-background", children: [
    jsxs("div", { className: "sx-shell", children: [header, jsx("main", { children: jsxs("div", { className: "desktop-main", children: [
      navBar,
      jsxs("div", { className: "column", children: [dashboardHeaderBar, tiles, quick] }),
      jsxs("div", { className: "column xf", children: [jsx(LbdTasks, {})] }),
      resources,
      jsx(LbdUpdatesSlot, { children: [
        polOn ? jsx(PolicyLibrary, { kind: libKind, key: libKind, all: polAll, setAll: setPolAll, loadErr: polErr }) : null,
        lvOn && lvApi ? jsx(SxLeave, { ...lvApi }) : null,
        holOn ? jsx(SxHolidays, { onChanged: onHolidays }) : null,
        polOn || lvOn || holOn ? null : profOn ? profHead : rightHead,
        polOn || lvOn || holOn ? null : profOn ? profBody : rightBody,
        profOn || polOn || lvOn || holOn ? null : help
      ] })
    ] }) })] }),
    docDialog
  ] });
}

Object.assign(RSV, { CultureDashboard });
