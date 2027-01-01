// workplace-culture
// Workplace Culture dashboard: its own file, built to its own JS file (WorkplaceCulture-date-vN.js) that the core loads when the Workplace Culture menu item is opened. It starts as a copy of the Dashboard Template: no sub screens and no functions yet. It reads only two things: the core (the import below) and the Workplace Culture section of lbd-desktop.css. It never reads another dashboard.
import { Fragment, useEffect, useState } from "react";
import CUL_CSS from "./Workplace Culture.css";
import { fmtPhone, REPAIR_KINDS, stampClock, fleetLabel, openCardPhoto, pickPhotos, DOC_VIEW, PREVIEW_BYPASS_AUTH, reqNorm, reqApply, repairNorm, repairActions, repairDuplicate, vehicleReportsPending, vehicleOfficeUpdates, lbdRow, useLbdLive, lbdActionBtn, lbdCancelBtn, lbdMainBtn, lbdSaveBtn, lbdDialog, lbdDialogText, holidayShort, leaveApi, leaveLabel, mondayOf, payDay, ANNUAL_LEAVE_DAYS_PER_YEAR, isPlumbingAward, leaveLoadingText, NOT_RECORDED, PERSONAL_LEAVE_DAYS_PER_YEAR, fmtDMY, statusColour, statusLabel, normName, parseISO, preferredFull, probationEnd, profileApi, shortFundName, tenureParts, FlipTile, todayISO, jsx, jsxs, CID, RSV, LbdCalendar, iconLibrary, polFetch, viewDocument, properCase, lbdIco, sxIcon, heading, lbdLeftColumn, LbdPpeEditor, lbdComponentPage, lbdSafetyTiles, lbdChevron, lbdDateTile, lbdMonthGroups, lbdMonthRow, lbdErr, lbdSubhead, lbdField, lbdDateField, SIGNED_IN_AS, ageFrom, fmtStamp, fmtMoney, pickFile, policyDotDate, POLICY_ACCEPT, policyType, titleFromFile, postPolicyText, leaveOfficeRequests } from "./Reservoir Core.jsx";

const I_MessagesSquare = iconLibrary("MessagesSquare"), I_Circle = iconLibrary("Circle"), I_Archive = iconLibrary("Archive"), I_UserMinus = iconLibrary("UserMinus"), I_Users = iconLibrary("Users"), I_UserPlus = iconLibrary("UserPlus"), I_FileText = iconLibrary("FileText"), I_Banknote = iconLibrary("CircleDollarSign"), I_BookOpen = iconLibrary("BookOpen"), I_CalendarDays = iconLibrary("CalendarDays"), I_ClipboardCheck = iconLibrary("ClipboardCheck"), I_Coins = iconLibrary("Coins"), I_FileSignature = iconLibrary("FileSignature"), I_Landmark = iconLibrary("Landmark"), I_Mail = iconLibrary("Mail"), I_MapPin = iconLibrary("MapPin"), I_Phone = iconLibrary("Phone"), I_User = iconLibrary("User"), I_Plus = iconLibrary("Plus"), I_Check = iconLibrary("Check"), I_X = iconLibrary("X"), I_CircleCheck = iconLibrary("CircleCheck"), I_Ban = iconLibrary("Ban"), I_Eye = iconLibrary("Eye"), I_Trash = iconLibrary("Trash2"), I_Upload = iconLibrary("Upload"), I_PencilLine = iconLibrary("PencilLine"), I_Leave = iconLibrary("Leave"), I_CalStar = iconLibrary("CalendarStar");

const TILES = [["Team Profiles", I_Users, "profiles"], ["Team Requests", I_ClipboardCheck, "requests"], ["Training", iconLibrary("GraduationCap")], ["1:2:1", I_MessagesSquare, "assess"], ["The Hub", iconLibrary("resources"), "policies"]];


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
    p ? jsx("div", { className: "xtiles", children: tiles.map(([v, l]) => jsx(FlipTile, { value: v, label: l, final: !!endIso }, l)) }) : jsx("span", { children: NOT_RECORDED })
  ] });
}

// The drop and drag box: drop a file on it or click it to pick one. It hands the file to onFile. Its style is the global Drop and Drag section (.lbd-drop) in lbd-desktop.css.
const DOC_ACCEPT = ".pdf,.doc,.docx,image/*,application/pdf";
const EXTRA_DOC_TYPES = [["cv", "CV"], ["details", "Employee Details"], ["tfn", "Tax File Number Declaration"], ["super", "Superannuation Form"], ["template", "Contract Template"], ["other", "Other"]];
function DocDrop({ label, hint, aria, onFile, busy, accept }) {
  const [over, setOver] = useState(false);
  const take = (f) => { if (f && !busy) onFile(f); };
  const pick = () => { if (!busy) pickFile(take, accept || DOC_ACCEPT); };
  return jsxs("div", { className: over ? "lbd-drop over" : "lbd-drop", role: "button", tabIndex: 0, "aria-label": aria || label, onClick: pick, onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } }, onDragOver: (e) => { e.preventDefault(); setOver(true); }, onDragLeave: () => setOver(false), onDrop: (e) => { e.preventDefault(); setOver(false); take(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]); }, children: [
    jsxs("div", { children: [jsx("span", { children: label }), busy || hint ? jsx("small", { children: busy || hint }) : null] }),
    jsx(I_Upload, { strokeWidth: 1.2, absoluteStrokeWidth: true })
  ] });
}

// The Workplace Culture dashboard.
// Policies: the company policy library, moved here from the old HR dashboard. It returns the two right hand cards (header and body) and the remove popup, so the dashboard grid places them like the Team Profiles cards. The list is read from the Worker each time the screen opens; a policy is only ever shown with its file, and the file lives in SharePoint through the Worker.
function PolicyLibrary({ all, setAll, loadErr }) {
  const noun = "Policy";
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
  const list = (all || []).filter((p) => p.kind === "policy").sort((a, b) => a.title.localeCompare(b.title));
  const current = list.find((p) => p.id === editId);
  const toList = () => setView("list");
  useEffect(() => { if (loadErr) setMsg(`Could not read the ${"policies"}. ${loadErr}`); }, [loadErr]);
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
      if (!current) saved = (await (await polFetch(`/api/policies?title=${encodeURIComponent(t)}${""}&name=${encodeURIComponent(file.name)}`, { method: "POST", headers: { "Content-Type": policyType(file) }, body: file })).json()).policy;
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
  useLbdLive((live) => {
    if (view !== "edit" || !current) return;
    polFetch(`/api/policies/${encodeURIComponent(current.id)}/location`).then((r) => r.json()).then((d) => { if (live()) setWhere(d); }, () => { if (live()) setWhere({ found: false }); });
  }, { deps: [view, editId] });
  const openFile = async () => {
    setBusy(true);
    setMsg("");
    try { await viewDocument(current.title, await (await polFetch(`/api/policies/${encodeURIComponent(current.id)}/file`)).blob()); } catch (e) { setMsg(`Could not open that ${lower}. Try again.`); }
    setBusy(false);
  };
  const archive = async () => {
    setBusy(true);
    setMsg("");
    try {
      await polFetch(`/api/policies/${encodeURIComponent(editId)}`, { method: "DELETE" });
      setAll((l) => (l || []).filter((x) => x.id !== editId));
      toList();
    } catch (e) { setMsg(`Could not archive the ${lower}. ${String(e && e.message || e).slice(0, 160)}`); }
    setConfirming(false);
    setBusy(false);
  };
  const tool = (I, label, fn, key) => jsx("button", { type: "button", className: "ibtn", "aria-label": label, disabled: busy, onClick: fn, children: jsx(I, { strokeWidth: 1.4 }) }, key || label);
  const sub = (I, t, extra) => jsxs("h3", { className: "xh3", children: [jsx(I, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true }), t, extra || null] });
  const isList = view === "list";
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": ("The Hub"), children: jsxs("div", { className: "card-heading", children: [heading("The Hub", jsx(I_FileText, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })), isList ? tool(I_Plus, `Add ${noun}`, () => openEdit(null)) : null] }) });
  const note = msg ? jsx("p", { className: "xover", children: msg }) : null;
  const listItems = [sub(I_FileText, "Policy Library"),
    ...(all === null ? [] : list.length === 0 ? [jsx("div", { className: "lbd-row", children: jsx("span", { className: "lbd-row-text", children: jsx("span", { children: "No policies yet" }) }) }, "none")] : [jsxs("div", { className: "lbd-row-heads", children: [
      jsx("div", { className: "lbd-row-col wide", children: noun }),
      jsx("div", { className: "lbd-row-col narrow", children: "Version" }),
      jsx("div", { className: "lbd-row-col", children: "Updated" })] }, "head"), jsx("div", { className: "lbd-rows", children: list.map((p) => jsxs("div", { className: "lbd-row", children: [
      jsx("div", { className: "lbd-row-col wide", children: jsx("span", { children: properCase(p.title) }) }),
      jsx("div", { className: "lbd-row-col narrow", children: jsx("span", { children: p.hasFile === false ? "No PDF" : `v${p.version || 1}` }) }),
      jsxs("div", { className: "lbd-row-col", children: [jsx("span", { children: policyDotDate(p.updated) }), tool(I_PencilLine, `Edit ${p.title}`, () => openEdit(p), "e" + p.id)] })] }, p.id)) }, "rows")])];
  const editCards = [
    jsxs("label", { className: "input-field-label", children: [`${noun} Title`, jsx("input", { className: "xin", value: title, onChange: (e) => setTitle(e.target.value) })] }, "t"),
    jsxs("div", { className: "input-field-label", children: [`${noun} File`, jsx(DocDrop, { label: file ? file.name : current && current.hasFile !== false ? current.fileName || "Uploaded" : "Drag and drop a Word or PDF file here", hint: file || current && current.hasFile !== false ? "Drag and drop a Word or PDF file here to replace it" : "", aria: file || current && current.hasFile !== false ? `Replace ${lower} file` : `Choose ${lower} file`, accept: POLICY_ACCEPT, onFile: takeFile, busy: busy ? "Saving" : "" }), !file && current && where && !where.found ? jsx("span", { className: "xover", children: "This file was not found in SharePoint" }) : null] }, "f"),
    jsxs("div", { className: "lbd-form-btns", children: [
      file || current && current.hasFile !== false ? jsx("button", { type: "button", className: "abtn view", "aria-label": `View ${lower} file`, disabled: busy, onClick: file ? () => viewDocument(file.name, file) : openFile, children: jsx(I_Eye, { className: "sx-icon", strokeWidth: 1.4 }) }, "v") : null,
      editId ? jsx("button", { type: "button", className: "abtn archive", "aria-label": `Archive ${lower}`, disabled: busy, onClick: () => setConfirming(true), children: jsx(I_Archive, { className: "sx-icon", strokeWidth: 1.4 }) }) : null,
      lbdCancelBtn(toList, busy),
      lbdSaveBtn(busy, editId ? "Confirm Edit" : "Confirm Add", save)] }, "a")];
  const body = isList ? jsxs("section", { className: "rc-body surface lbd-blank-card xplist", "aria-label": "Policies", children: [...listItems, note] }) : jsxs("section", { className: "rc-body surface lbd-blank-card lbd-form xplist", "aria-label": "Policies", children: [jsx("div", { className: "card-heading", children: heading(editId ? `Edit ${noun}` : `Add ${noun}`, jsx(editId ? I_PencilLine : I_Plus, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) }), note, ...editCards] });
  const dlg = confirming ? lbdDialog({ title: `Archive ${noun}`, icon: I_Archive, lines: `This will archive ${title || `this ${lower}`}.`, onCancel: () => setConfirming(false), cancelOff: busy, onOk: archive, okOff: busy }) : null;
  return jsxs(Fragment, { children: [head, body, dlg] });
}

// The office leave list, used by Team Requests and the calendar. It is read from the Worker and read again when the screen comes back to the front.
function useCultureLeave(onChanged) {
  const [items, setItems] = useState(null);
  const load = () => leaveApi.office().then((d) => setItems(leaveOfficeRequests(d).filter((x) => x.kind !== "leaveaway")), (e) => { console.error("Leave load failed", e); setItems((c) => c || []); });
  useLbdLive(load, { every: 60000 });
  const decide = (r, action, note) => leaveApi.decide(r, action, note).then(async (res) => { await load(); if (onChanged) onChanged(); return res; });
  return { items: items || [], loaded: items !== null, decide, reload: load };
}

const RQ_HOW = ["receipt", "organise"];
const rqDay = (v) => String(v || "").slice(0, 10);
const rqWhen = (r) => `${fmtDMY(parseISO(rqDay(r.date)))}${r.time || stampClock(r.date) ? ` at ${r.time || stampClock(r.date)}` : ""}`;
// What a details change says: each field from the old value to the new one, phone numbers in phone format.
const rqChangeText = (f) => `${/mobile|phone/i.test(f.label) ? fmtPhone(f.from) : f.from} to ${/mobile|phone/i.test(f.label) ? fmtPhone(f.to) : f.to}`;
const rqReadBox = (label, value) => lbdField(label, jsx("textarea", { className: "xin xtxt", readOnly: true, value }));

// TEAM REQUESTS: everything a team member sends the office, in one list in the right hand column. Leave (new, cancel and change), bank, superannuation and profile changes, team requests (fuel cards, tools and so on), vehicle reports and PPE orders. A row opens in place, shows everything about it, and ends in the buttons that act on it. Approved leave not yet paid sits in Upcoming Leave, and everything decided is kept by month in History. Reimbursements are not here, they go to Finance.
function TeamRequestsPane({ lv, requests, setRequests, fleet, setFleet, staff, onProcessDetails, onProcessPpe, canEdit }) {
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
  const [done, setDone] = useState("");
  const [openChange, setOpenChange] = useState("");
  // The director adds leave for staff who cannot, or a trade break for the team. Trade break goes to Xero as annual leave.
  const [add, setAdd] = useState(null);
  const [team, setTeam] = useState(null);
  const openAdd = () => {
    setAdd({ type: "", who: "", picked: null, from: "", to: "", busy: false, err: "" });
    if (!team) profileApi("/api/xero/staff").then((j) => setTeam(((j && j.employees) || []).filter((x) => x.status === "ACTIVE" && x.email)), () => setTeam([]));
  };
  const setType = (type) => setAdd((a) => ({ ...a, type, who: "", picked: null }));
  // Everyone is ticked for a trade break except Andrew and Tayler, until a tick is changed.
  const pickedNow = !add ? [] : add.picked || (team || []).filter((x) => !/^(andrew|tayler)\b/i.test(x.name)).map((x) => x.email);
  const togglePick = (em) => setAdd((a) => ({ ...a, picked: pickedNow.includes(em) ? pickedNow.filter((x) => x !== em) : [...pickedNow, em] }));
  // Before anything is added the Worker works out what the dates would do to each person's leave balance: how much goes as paid leave and how much as unpaid. Confirm Add waits for that answer.
  const [chk, setChk] = useState(null);
  const chkDates = !!add && !!add.from && !!add.to && add.to >= add.from;
  const chkKey = add && add.type && (add.type === "tradebreak" ? pickedNow.length && chkDates : add.who) ? JSON.stringify([add.type, add.type === "tradebreak" ? pickedNow : [add.who], chkDates ? add.from : "", chkDates ? add.to : ""]) : "";
  useLbdLive((live) => {
    if (!chkKey) { setChk(null); return; }
    const [type, emails, from, to] = JSON.parse(chkKey);
    setChk({ key: chkKey, loading: true });
    profileApi("/api/leave/office-check", { method: "POST", body: JSON.stringify({ type, emails, from, to }) }).then((j) => { if (live()) setChk({ key: chkKey, people: (j && j.people) || [] }); }, (e) => { if (live()) setChk({ key: chkKey, err: String(e && e.message || e).slice(0, 240) || "That could not be checked. Try again." }); });
  }, { deps: [chkKey] });
  const chkNow = chk && chk.key === chkKey ? chk : null;
  const chkOk = !!chkNow && !chkNow.loading && !chkNow.err && (chkNow.people || []).length > 0 && chkNow.people.every((x) => !x.error);
  const hrs = (n) => `${Math.round(n * 100) / 100} ${Math.round(n * 100) / 100 === 1 ? "hour" : "hours"}`;
  const dys = (n) => `${Math.round(n * 100) / 100} ${Math.round(n * 100) / 100 === 1 ? "day" : "days"}`;
  const needChoice = !!chkNow && chkOk && add.type !== "tradebreak" && chkNow.people[0] && chkNow.people[0].needHours !== void 0 && !chkNow.people[0].enough;
  const choiceNow = add && add.choiceKey === chkKey ? add.choice : "";
  const addReady = !!add && !!add.type && !!add.from && !!add.to && add.to >= add.from && (add.type === "tradebreak" ? pickedNow.length > 0 : !!add.who) && chkOk && (!needChoice || !!choiceNow);
  const addNow = async () => {
    if (!addReady || add.busy) return;
    setAdd({ ...add, busy: true, err: "" });
    try {
      await profileApi("/api/leave/office-add", { method: "POST", body: JSON.stringify({ type: add.type, emails: add.type === "tradebreak" ? pickedNow : [add.who], from: add.from, to: add.to, unpaidOnly: choiceNow === "unpaid", exhaust: choiceNow === "exhaust" }) });
      setAdd(null);
      if (lv.reload) await lv.reload();
    } catch (e) { setAdd((a) => ({ ...a, busy: false, err: String(e && e.message || e).slice(0, 240) || "That did not go through. Try again." })); }
  };
  const rangeOf = (r) => r.from === r.to ? fmtDMY(parseISO(r.from)) : `${fmtDMY(parseISO(r.from))} to ${fmtDMY(parseISO(r.to))}`;
  const nameOf = (r) => preferredFull(r.byName || r.by);
  const waiting = lv.items.filter((r) => r.status === "new" && (r.kind === "leave" || r.kind === "leavecancel" || r.kind === "leaveedit"));
  const closed = lv.items.filter((r) => r.kind === "leave" && (r.status === "approved" || r.status === "declined" || r.status === "cancelled"));
  const nowDay = new Date();
  const upcoming = closed.filter((r) => r.status === "approved" && r.to && payDay(mondayOf(parseISO(r.to))) > nowDay).sort((a, b) => String(a.from || "").localeCompare(String(b.from || "")));
  const lvPast = closed.filter((r) => !upcoming.includes(r));
  const kindOf = (r) => r.kind === "leavecancel" ? "cancel" : r.kind === "leaveedit" ? "edit" : "new";
  const labelOf = (r) => kindOf(r) === "cancel" ? "Leave Cancellation" : kindOf(r) === "edit" ? "Leave Change" : leaveLabel(r);
  const balHrs = (n) => `${(Math.round((Number(n) || 0) * 100) / 100).toFixed(2)} hrs`;
  // A cancellation or a change asks in two plain lines.
  const changeLines = (r) => {
    const range = rangeOf(r);
    if (kindOf(r) === "cancel") return [`${leaveLabel(r)}, ${range}`, "Wants this leave cancelled."];
    return [`${leaveLabel(r)}, ${range}`, `Wants ${leaveLabel({ type: r.newType, typeName: r.typeName })}, ${rangeOf({ from: r.newFrom || r.from, to: r.newTo || r.to })}`];
  };
  // When the request was made, as a date and time. The record keeps it in UTC, so it is read back into this computer's time.
  const madeAt = (r) => {
    const c = String(r.createdAt || "");
    if (!c) return null;
    const d = new Date(c.includes("T") ? c : `${c.replace(" ", "T")}Z`);
    return Number.isNaN(d.getTime()) ? null : d;
  };
  const madeDay = (r) => { const d = madeAt(r); return d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}` : r.date; };
  // The days asked for: one range when they run together over working days, otherwise each day with commas between.
  const daysText = (r) => {
    const planDays = (r.plan || []).map((x) => x.date).filter(Boolean).sort();
    const together = planDays.length > 1 && planDays.every((d, i) => {
      if (i === 0) return true;
      const gap = Math.round((parseISO(d) - parseISO(planDays[i - 1])) / 86400000);
      return gap === 1 || (gap > 1 && gap <= 3 && [0, 6].includes(parseISO(planDays[i - 1]).getDay() === 5 ? 6 : parseISO(planDays[i - 1]).getDay()));
    });
    return planDays.length > 1 && !together ? planDays.map((d) => fmtDMY(parseISO(d))).join(", ") : rangeOf(r);
  };
  // Annual leave asked for with less than 14 days notice is outside policy, the same rule the request screen uses to ask for a reason.
  const outsidePolicy = (r) => {
    if (r.leaveType !== "annual" || !r.from || !madeDay(r)) return false;
    const limit = parseISO(madeDay(r));
    limit.setDate(limit.getDate() + 14);
    return parseISO(r.from) < limit;
  };
  // What sits under a leave request: the rows up to the notice line, then (outside policy and personal leave) the reason they gave in a read only box, then the rest of the rows.
  const requestRows = (r) => {
    const at = madeAt(r);
    const have = r.balance && r.leaveType === "annual" ? Number(r.balance.annualHours) || 0 : r.balance && r.leaveType === "personal" ? Number(r.balance.personalHours) || 0 : null;
    const out = outsidePolicy(r);
    const top = [
      ["Submitted", at ? fmtStamp(at) : r.date ? fmtDMY(parseISO(r.date)) : ""],
      ["Leave Type", leaveLabel(r)],
      ["Outside Policy", out ? "Under 14 days notice" : "", true]
    ].filter((x) => x[1]);
    const asked = out || r.leaveType === "personal";
    const rest = [
      ["Leave Balance", have === null ? "" : balHrs(have)],
      ["Dates Requested", daysText(r)],
      ["Total Leave", r.hours ? balHrs(r.hours) : ""],
      ["New Leave Balance", have === null || !r.hours ? "" : balHrs(have - Number(r.hours))]
    ].filter((x) => x[1]);
    return { top, rest, reason: asked ? String(r.reason || "") : null };
  };
  const reqRow = ([l, v, alert], i, all, joined) => jsxs("div", { className: "lbd-row" + (joined && i === all.length - 1 ? " xjoin" : ""), children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { className: alert ? "late" : "", children: l }) }), jsx("span", { className: "lbd-row-value" + (alert ? " late" : ""), children: v })] }, l);
  const leaveRun = async (r, action, note) => {
    setBusyId(r.id);
    setErrs((e) => ({ ...e, [r.id]: "" }));
    try {
      const res = await lv.decide(r, action, note);
      if (res && res.note) setDone(res.note);
      setSel("");
      setWhy("");
    } catch (e) { setErrs((m) => ({ ...m, [r.id]: String(e && e.message || e).slice(0, 220) || "That did not go through. Try again." })); }
    setBusyId("");
  };
  const leaveConfirm = (title, r, go, icon) => setAsk({ title, lines: [`${nameOf(r)}, ${rangeOf(r)}`], icon, go: () => { setAsk(null); go(); } });
  const leaveConfirmNote = (title, r, go, icon) => { setWhy(""); setAsk({ title, lines: [`${nameOf(r)}, ${rangeOf(r)}`], icon, note: "Reason For Declining", go: (text) => { setAsk(null); go(text); } }); };
  const leaveWaitRow = (r) => {
    const kind = kindOf(r);
    const open = sel === r.id;
    return jsxs("div", { className: "lbd-item" + (open ? " xrexp" : ""), children: [
      jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": open, "aria-label": `${labelOf(r)} from ${nameOf(r)}`, onClick: () => setSel(open ? "" : r.id), children: kind === "new" ? [
        lbdDateTile(madeDay(r)),
        jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: nameOf(r) }), jsx("small", { children: labelOf(r) })] }),
        jsx("span", { className: "lbd-row-note", style: { color: statusColour("submitted") }, children: statusLabel("submitted") }),
        lbdChevron()
      ] : [
        jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: nameOf(r) }), jsx("small", { children: labelOf(r) })] }),
        jsx("span", { className: "lbd-row-note", children: rangeOf(r) }),
        lbdChevron()
      ] }),
      open ? jsxs("div", { className: "xrmid", children: [
        kind === "new"
          ? (() => { const q = requestRows(r); return jsxs(Fragment, { children: [
            jsx("div", { className: "lbd-rows", children: q.top.map((x, i, all) => reqRow(x, i, all, q.reason !== null)) }),
            q.reason !== null ? jsxs("label", { className: "input-field-label", children: ["Reason Given", jsx("textarea", { className: "xin xtxt", readOnly: true, value: q.reason })] }) : null,
            jsx("div", { className: "lbd-rows", children: q.rest.map((x, i, all) => reqRow(x, i, all, false)) })
          ] }); })()
          : jsx("div", { className: "xrnt", children: changeLines(r).map((t, i) => jsx("div", { children: t }, i)) }),
        lbdErr(errs[r.id])
      ] }) : null
    ] }, r.id);
  };
  const leaveButtons = (r) => {
    const kind = kindOf(r);
    const busy = busyId === r.id;
    const yesWord = kind === "new" ? "Approve" : kind === "cancel" ? "Mark Cancelled" : "Apply Change";
    const yesAction = kind === "new" ? "approve" : kind === "cancel" ? "cancel" : "apply";
    const noWord = kind === "new" ? "Decline" : "Keep Leave";
    const noAction = kind === "new" ? "decline" : "keep";
    return jsxs("div", { className: "xrbtns", children: [
      kind === "new" ? lbdActionBtn("delete", `Delete leave request from ${nameOf(r)}`, () => !busy && leaveConfirm("Delete Request", r, () => leaveRun(r, "delete"), I_Trash), busy) : null,
      lbdCancelBtn(() => setSel("")),
      jsx("button", { type: "button", className: "abtn decline", "aria-label": `${noWord} for ${nameOf(r)}`, disabled: busy, onClick: () => { if (busy) return; if (kind === "new") leaveConfirmNote("Decline", r, (text) => leaveRun(r, "decline", text.trim()), I_Ban); else leaveConfirm(noWord, r, () => leaveRun(r, noAction), I_Ban); }, children: "Decline" }),
      jsx("button", { type: "button", className: "abtn approve", "aria-label": `${yesWord} for ${nameOf(r)}`, disabled: busy, onClick: () => { if (!busy) leaveConfirm(yesWord, r, () => leaveRun(r, yesAction), I_CircleCheck); }, children: "Approve" })
    ] });
  };
  // The leave type shows in its own calendar colour.
  const typeHue = (r) => r.leaveType === "annual" ? "var(--lbd-ev-annual)" : r.leaveType === "personal" || /personal/i.test(String(r.typeName || "")) ? "var(--lbd-ev-personal)" : void 0;
  const leavePastRow = (r) => jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
    jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: nameOf(r) }), jsxs("small", { children: [jsx("span", { style: { color: typeHue(r) }, children: leaveLabel(r) }), `, ${rangeOf(r)}${r.status === "declined" && r.ackAt !== null && r.ackAt !== void 0 ? (r.ackAt ? `, Acknowledged ${fmtDMY(parseISO(String(r.ackAt).slice(0, 10)))}` : ", Not yet acknowledged") : ""}`] })] }),
    jsx("span", { className: "lbd-row-note", children: r.status === "approved" ? "Processed" : r.status === "declined" ? "Declined" : "Cancelled" })
  ] }) }, r.id);
  const upRow = (r) => jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: nameOf(r) }), jsxs("small", { children: [jsx("span", { style: { color: typeHue(r) }, children: leaveLabel(r) }), `, ${rangeOf(r)}`] })] }), jsx("span", { className: "lbd-row-note", style: { color: typeHue(r) || statusColour("approved") }, children: statusLabel("approved") })] }) }, r.id);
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
  const office = [
    ...reqs.filter((r) => r.status === "pending" || r.status === "approved").map(reqEntry),
    ...vehicleReportsPending(fleet).map(vehEntry),
    ...vehicleOfficeUpdates(fleet).map(vehEntry),
    ...(requests || []).filter((r) => r.kind === "detailschange" && r.status === "new").map((r) => entry({ key: r.id, type: "change", rec: r, date: r.date, name: preferredFull(r.by), title: r.report ? `${r.sectionTitle} could not be loaded` : `Details change, ${r.sectionTitle}` })),
    ...(requests || []).filter((r) => r.kind === "ppe" && ["requested", "approved", "provided"].includes(r.status)).map((r) => entry({ key: r.id, type: "ppe", rec: r, date: r.date, name: preferredFull(r.byName || r.by), title: "PPE order" }))
  ];
  // Bank, superannuation and profile changes that have been processed, read from the change record. A waiting change never shows in History.
  const [audit, setAudit] = useState([]);
  const [auditErr, setAuditErr] = useState("");
  const changesDone = (requests || []).filter((r) => r.kind === "detailschange" && r.status === "processed").length;
  useLbdLive((live) => {
    if (PREVIEW_BYPASS_AUTH) return;
    profileApi("/api/profile/audit").then((d) => { if (live()) { setAudit(d.entries || []); setAuditErr(""); } }, (e) => { if (live()) setAuditErr(String(e && e.message || e).slice(0, 200)); });
  }, { deps: [changesDone] });
  const changes = (() => {
    const byReq = new Map();
    [...audit].reverse().forEach((e) => {
      if (!e.requestId) return;
      const cur = byReq.get(e.requestId) || { id: e.requestId, person: e.person, sectionTitle: e.sectionTitle, fields: [], requestedAt: "", processedAt: "", processedBy: "" };
      if (e.fields && e.fields.length && (e.event === "submitted" || !cur.fields.length)) cur.fields = e.fields;
      if (e.event === "submitted") cur.requestedAt = e.at;
      if (e.event === "processed") { cur.processedAt = e.at; cur.processedBy = e.by || ""; }
      byReq.set(e.requestId, cur);
    });
    return [...byReq.values()].filter((x) => x.processedAt);
  })();
  const stampOf = (v) => { const d = new Date(String(v).includes("T") ? v : `${String(v).replace(" ", "T")}Z`); return Number.isNaN(d.getTime()) ? "" : fmtStamp(d); };
  const byName = (v) => { const raw = String(v || "").trim(); const first = raw.includes("@") ? raw.split("@")[0].split(/[._-]/)[0] : raw; return first ? preferredFull(first.charAt(0).toUpperCase() + first.slice(1)) : ""; };
  const changeRow = (c) => {
    const open = openChange === c.id;
    return jsxs("div", { className: "lbd-item" + (open ? " xrexp" : ""), children: [
      jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": open, "aria-label": `${c.sectionTitle} change from ${preferredFull(c.person)}`, onClick: () => setOpenChange(open ? "" : c.id), children: [
        jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: preferredFull(c.person) }), jsx("small", { children: `${c.sectionTitle} change` })] }),
        jsx("span", { className: "lbd-row-note", children: "Processed" }),
        lbdChevron()
      ] }),
      open ? jsx("div", { className: "xrmid", children: jsx("div", { className: "lbd-rows", children: [["Processed", stampOf(c.processedAt)], ["Processed By", byName(c.processedBy)], ...c.fields.map((f) => [f.label, rqChangeText(f)])].filter((x) => x[1]).map(([l, v]) => lbdRow(l, v)) }) }) : null
    ] }, c.id);
  };
  // One list of what is waiting (newest first) and one History, grouped by month.
  const pending = [...waiting.map((r) => entry({ key: r.id, type: "leave", rec: r, date: r.date })), ...office].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  const past = [
    ...reqs.filter((r) => r.status === "completed" || r.status === "declined").map((r) => ({ day: rqDay(r.date), row: () => pastRow(reqEntry(r)) })),
    ...lvPast.map((r) => ({ day: r.from || r.date, row: () => leavePastRow(r) })),
    ...changes.map((c) => ({ day: rqDay(c.requestedAt || c.processedAt), row: () => changeRow(c) }))
  ].sort((a, b) => String(b.day || "").localeCompare(String(a.day || "")));
  const groups = lbdMonthGroups(past, (x) => x.day);
  const effMon = openMon === null ? "" : openMon;
  const selRec = pending.find((it) => it.key === sel) || reqs.filter((r) => r.status === "completed" || r.status === "declined").map(reqEntry).find((it) => it.key === sel);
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
    if (it.type === "leave") return leaveWaitRow(it.rec);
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
  const monRow = (g) => lbdMonthRow(g, effMon === g.key, () => setOpenMon(effMon === g.key ? "" : g.key), "Request", (x) => x.row());
  const headCard = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Team Requests", children: jsx("div", { className: "card-heading", children: [jsxs("div", { className: "heading-label", children: [jsx(I_ClipboardCheck, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Team Requests" }) })] }), jsx("button", { type: "button", className: "ibtn", "aria-label": "Add leave", onClick: openAdd, children: jsx(I_Plus, { strokeWidth: 1.4 }) })] }) });
  const above = pending.length || upcoming.length;
  const pendHead = jsxs("h3", { className: "xh3", children: [lbdIco(I_ClipboardCheck), "Pending Requests"] }, "ph");
  const upHead = jsxs("h3", { className: "xh3" + (pending.length ? " xsub" : ""), children: [jsx(I_CalendarDays, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true }), "Upcoming Leave"] }, "uh");
  const histHead = jsxs("h3", { className: "xh3" + (above ? " xsub" : ""), children: [lbdIco(I_CalendarDays), "History"] }, "hh");
  const card = jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Team Requests List", children: [
    selRec ? pendHead : above ? null : histHead,
    jsx("div", { className: "xelist", children: selRec ? jsx("div", { className: "xrlist lbd-rows", children: waitRow(selRec) }, "sr") : [
      lbdErr(done, "dn"),
      lbdErr(auditErr && `Could not load the change history. ${auditErr}`, "ae"),
      pending.length ? pendHead : null,
      pending.length ? jsx("div", { className: "xrlist lbd-rows", children: pending.map(waitRow) }, "pr") : null,
      upcoming.length ? upHead : null,
      upcoming.length ? jsx("div", { className: "lbd-rows", children: upcoming.map(upRow) }, "ur") : null,
      above ? histHead : null,
      groups.length ? jsx("div", { className: "lbd-rows", children: groups.map(monRow) }, "hr") : jsx("div", { className: "xempty", children: lv.loaded ? "No requests have been decided yet" : "Loading" }, "he")
    ] }),
    selRec ? selRec.type === "leave" ? leaveButtons(selRec.rec) : jsx("div", { className: "xrbtns", children: buttons(selRec) }) : null
  ] });
  const fmtPick = (iso) => iso ? fmtDMY(parseISO(iso)) : "Select Date";
  const dateBox = (label, key, min) => jsxs("div", { className: "input-field-label", children: [label, jsxs("div", { className: "xdate", children: [
    jsx("input", { className: "xin", "aria-label": label, type: "date", min, value: add[key], onClick: (e) => { try { e.currentTarget.showPicker && e.currentTarget.showPicker(); } catch (_) {} }, onChange: (e) => { const v = e.target.value; setAdd((a) => ({ ...a, [key]: v, ...(key === "from" && (!a.to || a.to < v) ? { to: v } : {}) })); } }),
    jsx("span", { className: "xdtxt" + (add[key] ? "" : " ph"), children: fmtPick(add[key]) }),
    jsx(I_CalendarDays, { className: "xdico", strokeWidth: 1.4 })
  ] })] });
  const addCard = add ? jsxs("section", { className: "surface lbd-blank-card lbd-form", "aria-label": "Add Leave", children: [
    jsx("div", { className: "card-heading", children: heading("Add Leave", jsx(I_Plus, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) }),
    jsxs(Fragment, { children: [
      jsxs("label", { className: "input-field-label", children: ["Leave Type", jsxs("select", { className: "xin", value: add.type, onChange: (e) => setType(e.target.value), children: [
        jsx("option", { value: "", children: "Select Leave Type" }), jsx("option", { value: "annual", children: "Annual Leave" }), jsx("option", { value: "personal", children: "Personal/Carer's Leave" }), jsx("option", { value: "tradebreak", children: "Trade Break" })
      ] })] }),
      jsxs("div", { className: "xtwo", children: [dateBox("From Date", "from", void 0), dateBox("To Date", "to", add.from || void 0)] }),
      add.type && add.type !== "tradebreak" ? jsxs("label", { className: "input-field-label", children: ["Team Member", jsxs("select", { className: "xin" + (add.who ? " xhue" : ""), value: add.who, onChange: (e) => { const v = e.target.value; setAdd((a) => ({ ...a, who: v })); }, children: [
        jsx("option", { value: "", children: "Select Team Member" }),
        ...(team || []).map((x) => jsx("option", { value: x.email, children: preferredFull(x.name) }, x.email))
      ] })] }) : null,
      add.type === "tradebreak" ? jsx("div", { className: "lbd-rows", children: (team || []).map((x) => { const on = pickedNow.includes(x.email); return jsxs("button", { type: "button", className: "lbd-row", "aria-pressed": on, "aria-label": preferredFull(x.name), onClick: () => togglePick(x.email), children: [
        jsx("span", { className: "lbd-row-text", children: jsx("span", { children: preferredFull(x.name) }) }),
        jsx(on ? I_CircleCheck : I_Circle, { className: "lbd-row-chev", strokeWidth: 1.4 })
      ] }, x.email); }) }) : null,
      add.type && chkKey ? jsx(Fragment, { children: (() => {
        const L = add.type === "personal" ? "Personal/Carer's Leave" : "Annual Leave";
        const ro = (label, value, acc) => jsxs("label", { className: "input-field-label", children: [label, jsx("input", { className: "xin" + (acc ? " xhue" : ""), readOnly: true, tabIndex: -1, "aria-label": label, value })] });
        const hd = (n, d) => `${hrs(n)} (${dys(d)})`;
        if (!chkNow || chkNow.loading) return jsx("div", { className: "xtwo", children: [ro("Total Leave Hours", "Checking"), ro(`${L} Balance`, "Checking")] });
        if (chkNow.err) return lbdErr(chkNow.err);
        const ps = chkNow.people || [];
        if (add.type === "tradebreak") {
          const bad = ps.filter((x) => x.error), short = ps.filter((x) => !x.error && !x.enough);
          return jsxs(Fragment, { children: [
            ...bad.map((x) => lbdErr(x.error, "e" + x.email)),
            lbdErr(short.length > 0 && "Not enough annual leave for those dates"),
            ...short.map((x) => ro(preferredFull(x.name), `${hrs(x.paidHours)} annual leave, ${hrs(x.unpaidHours)} unpaid leave`)),
            !bad.length && !short.length ? ro("Annual Leave", "Everyone has enough") : null
          ] });
        }
        const x = ps[0];
        if (!x) return null;
        if (x.error) return lbdErr(x.error);
        return jsxs(Fragment, { children: [
          jsx("div", { className: "xtwo", children: [ro("Total Leave Hours", x.needHours === void 0 ? "Select dates" : hd(x.needHours, x.workDays)), ro(`${L} Balance`, hd(x.balanceHours, x.balanceHours / (x.dayHours || 7.6)), true)] }),
          x.needHours === void 0 || x.enough ? null : jsxs(Fragment, { children: [
            jsxs("h3", { className: "xh3 xsub", children: [jsx(I_Leave, { className: "sx-icon xhi xred", strokeWidth: 1.2, absoluteStrokeWidth: true }), "Insufficient Leave Suggestions"] }),
            jsx("div", { className: "lbd-rows", children: [
              x.paidDays >= 1 ? [`split`, `${L} ${hd(x.paidHours, x.paidDays)}, Unpaid Leave ${dys(x.unpaidDays)}`] : null,
              x.exhaustPaidHours > x.paidHours && x.exhaustUnpaidHours > 0 ? [`exhaust`, `${L} ${hrs(x.exhaustPaidHours)}, Unpaid Leave ${hrs(x.exhaustUnpaidHours)}`] : null,
              [`unpaid`, `Unpaid Leave ${hd(x.needHours, x.workDays)}`]
            ].filter(Boolean).map(([k, text]) => { const on = choiceNow === k; const pick = () => setAdd((a) => ({ ...a, choice: k, choiceKey: chkKey })); return jsxs("div", { className: "lbd-row", onClick: pick, children: [
              jsx("button", { type: "button", className: "xchk" + (on ? " on" : ""), role: "checkbox", "aria-checked": on, "aria-label": text, onClick: (e) => { e.stopPropagation(); pick(); }, children: on ? jsx(I_Check, {}) : null }),
              jsx("span", { className: "lbd-row-text", children: jsx("span", { children: text }) })
            ] }, k); }) })
          ] })
        ] });
      })() }) : null,
      lbdErr(add.err)
    ] }),
    jsxs("div", { className: "lbd-form-btns", children: [
      lbdCancelBtn(() => setAdd(null)),
      lbdMainBtn("Confirm Add", addNow, !addReady || add.busy)
    ] })
  ] }) : null;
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
  return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: [headCard, addCard || card, dlg] });
}

// Public Holidays. One list kept in the database: the dates are confirmed or still waiting to be confirmed, and only confirmed dates count in leave, timesheets and pay.
function SxHolidays({ onChanged }) {
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState("");
  const [ask, setAsk] = useState(null);
  const [busy, setBusy] = useState(false);
  const load = () => profileApi("/api/holidays/list").then((j) => { setRows(j && Array.isArray(j.holidays) ? j.holidays : []); setErr(""); }).catch((e) => { setRows([]); setErr(String(e && e.message || e).slice(0, 200) || "Could not read the holidays."); });
  useEffect(() => { load(); }, []);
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
      lbdDateTile(d),
      jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: holidayShort(h.name) }), jsx("small", { children: h.replaces ? `${DAY[d.getDay()]}, replaces ${fmtDMY(parseISO(h.replaces))}` : DAY[d.getDay()] })] }),
      jsx("span", { className: "lbd-row-note" + (waiting ? " late" : ""), children: waiting ? "Unconfirmed" : "Confirmed" }),
      waiting ? jsx("button", { type: "button", className: "abtn tick", "aria-label": `Confirm ${holidayShort(h.name)}, ${fmtDMY(d)}`, disabled: busy, onClick: () => setAsk({ h }), children: jsx(I_CircleCheck, { strokeWidth: 1.2, absoluteStrokeWidth: true }) }) : null
    ] }) }, h.date);
  };
  const headCard = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Public Holidays", children: jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(I_CalStar, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Public Holidays" }) })] }) }) });
  const listCard = jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Holidays by Year", children: [
    jsx("div", { className: "xelist", children: [
      ...years.flatMap((g, i) => [jsxs("h3", { className: "xh3" + (i ? " xsub" : ""), children: [lbdIco(I_CalendarDays), g.year] }, "h" + g.year), jsx("div", { className: "lbd-rows", children: g.rows.map(row) }, "r" + g.year)]),
      rows && !years.length ? jsx("div", { className: "xempty", children: "No holidays are listed yet" }, "e") : null,
      !rows ? jsx("div", { className: "xempty", children: "Loading" }, "l") : null,
      lbdErr(err, "x")
    ] })
  ] });
  const dlg = ask ? lbdDialog({ title: "Confirm Holiday", icon: I_CalStar, lines: `${holidayShort(ask.h.name)}, ${fmtDMY(parseISO(ask.h.date))}. Once confirmed it counts in leave, timesheets and pay.`, onCancel: () => setAsk(null), onOk: () => { const h = ask.h; setAsk(null); confirmDate(h); } }) : null;
  return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: [headCard, listCard, dlg] });
}


// 1:2:1. A probationary or annual staff assessment, filled in once a person is chosen. Ratings are one to five under each criterion; the area averages and the overall score are worked out as the boxes are ticked, and the Worker works them out again when the assessment is saved. Only new assessments are made here.
const ASSESS_SCALE = ["Does Not Meet Expectations", "Below Expectations", "Meets Expectations", "Above Expectations", "Well Above Expectations"];
const ASSESS_AREAS = [
  { id: "a", title: "Technical skill and quality of work", sub: "Plumbers and apprentices. Apprentices are rated against their year level.", items: ["Work complies with the plumbing code and regulations", "Hot water installations to code, including clearances and tempering", "Clearances from windows, doors and fixings correct", "Insulation, fixings and finish are complete", "Reads plans and job scope and works to them", "Rework or defects found on inspection, number and seriousness", "Understands the stage: rough in, fit off, appliances"] },
  { id: "b", title: "Speed and efficiency", sub: "Compare hours with other jobs of the same stage and crew size.", items: ["Labour hours against other jobs of the same stage and crew size", "Starts on time, on site when expected", "Finishes the stage within the allocated hours", "Plans materials, avoids unnecessary trips", "Time between jobs used well"] },
  { id: "c", title: "Leadership, initiative and attitude", sub: "Apprentices: rate taking direction and learning. Plumbers: rate leading and solving.", items: ["Solves problems before calling the office or supervisor", "Takes charge of the job and directs the apprentice (plumbers)", "Takes direction, asks good questions, learns from feedback (apprentices)", "Takes responsibility, does not blame others", "Reliable, attendance and punctuality", "Communication with supervisor, builders and the team"] },
  { id: "d", title: "Paperwork, notes and site care", sub: "", items: ["Job notes and photos completed in AroFlo", "Timesheets accurate and submitted on time", "Site left clean and tidy", "Vehicle and tools looked after", "Safety: PPE, SWMS and site rules followed"] }
];
const ASSESS_MATCH = [["yes", "Yes"], ["partly", "Partly"], ["no", "No"]];
const ASSESS_OUTCOME = [["current", "Confirmed on current terms"], ["new", "Confirmed on a new contract and rate, with a development plan and review"], ["not", "Not confirmed"]];

function SxAssess() {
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
  useEffect(() => { profileApi("/api/assess/people").then((r) => setPeople(r && r.ok ? r.people : []), () => setPeople([])); }, []);
  const who = people && people.find((x) => x.key === personKey);
  const r2 = (n) => Math.round(n * 100) / 100;
  const areaAvg = (a) => { const v = a.items.map((_, i) => ratings[a.id + (i + 1)]).filter(Boolean); return v.length ? r2(v.reduce((t, x) => t + x, 0) / v.length) : null; };
  const avgs = ASSESS_AREAS.map(areaAvg);
  const got = avgs.filter((x) => x !== null);
  const overall = got.length ? r2(got.reduce((t, x) => t + x, 0) / got.length) : null;
  const band = overall === null ? "" : ASSESS_SCALE[Math.min(5, Math.max(1, Math.round(overall))) - 1];
  const fresh = () => { setRatings({}); setNotes({}); setMatch(""); setOutcome(""); setLocked(false); setMsg(""); setAtype(""); setAdate(todayISO()); };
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
  const box = (on, text, onClick) => jsx("button", { type: "button", className: "xchk" + (on ? " on" : ""), role: "checkbox", "aria-checked": on, "aria-label": text, disabled: locked, onClick, children: on ? jsx(I_Check, {}) : null });
  const rateRow = (a, it, i) => { const key = a.id + (i + 1); return jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row xarow", children: [
    jsx("span", { className: "lbd-row-text", children: jsx("span", { children: it }) }),
    jsx("span", { className: "xarate", children: [1, 2, 3, 4, 5].map((v) => jsxs("span", { className: "xarc", children: [box(ratings[key] === v, `${it}, ${v}`, () => tick(key, v)), jsx("small", { children: v })] }, v)) })
  ] }) }, key); };
  const optRow = (on, text, onClick) => jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: text }) }), box(on, text, onClick)] }) }, text);
  const area = (a, ai) => [
    lbdSubhead(I_ClipboardCheck, `${a.id.toUpperCase()}. ${a.title}`, null, ai ? "xsub" : ""),
    a.sub ? jsx("div", { className: "xhint", children: a.sub }) : null,
    jsx("div", { className: "lbd-rows", children: a.items.map((it, i) => rateRow(a, it, i)) }),
    jsx("div", { className: "lbd-form", children: [
      jsx("div", { className: "xaavg", children: [jsx("span", { children: "Area Average" }), jsx("span", { children: avgs[ai] === null ? "" : avgs[ai].toFixed(2) })] }),
      lbdField("Evidence and Comments: date, job number, address, what happened", jsx("textarea", { className: "xin xtxt", readOnly: locked, value: notes["e" + a.id] || "", onChange: (e) => setNote("e" + a.id, e.target.value) }))
    ] })
  ];
  const headCard = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "1:2:1", children: jsx("div", { className: "card-heading", children: heading("1:2:1", jsx(I_MessagesSquare, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) }) });
  const bodyCard = jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Staff Assessment", children: [
    jsx("div", { className: "xelist", children: [
      lbdSubhead(I_Users, "Who Is Being Assessed"),
      jsxs("div", { className: "lbd-form", children: [
        jsxs("div", { className: "xtwo", children: [
          lbdField("Employee", jsxs("select", { className: "xin", "aria-label": "Employee", value: personKey, disabled: locked, onChange: (e) => { setPersonKey(e.target.value); fresh(); }, children: [jsx("option", { value: "", children: people === null ? "Loading" : "Select Team Member" }), ...(people || []).map((x) => jsx("option", { value: x.key, children: x.name }, x.key))] })),
          lbdField("Assessment Type", jsxs("select", { className: "xin", "aria-label": "Assessment Type", value: atype, disabled: locked, onChange: (e) => { setAtype(e.target.value); setMsg(""); }, children: [jsx("option", { value: "", children: "Select Type" }), jsx("option", { value: "probationary", children: "Probationary" }), jsx("option", { value: "annual", children: "Annual" })] }))
        ] }),
        jsxs("div", { className: "xtwo", children: [
          lbdDateField("Date of Assessment", adate, locked ? () => {} : setAdate),
          lbdField("Assessed By", jsx("input", { className: "xin", readOnly: true, tabIndex: -1, "aria-label": "Assessed By", value: SIGNED_IN_AS || "" }))
        ] })
      ] }),
      lbdSubhead(I_ClipboardCheck, "Rating Scale", null, "xsub"),
      jsx("div", { className: "lbd-rows", children: ASSESS_SCALE.map((t, i) => jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: t }) }), jsx("span", { className: "lbd-row-note", children: i + 1 })] }) }, t)) }),
      ...ASSESS_AREAS.flatMap(area),
      lbdSubhead(I_Users, "Score", null, "xsub"),
      jsx("div", { className: "lbd-rows", children: [...ASSESS_AREAS.map((a, i) => [a.id.toUpperCase(), avgs[i]]), ["Overall", overall]].map(([k, v]) => jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: k }) }), jsx("span", { className: "lbd-row-note", children: v === null ? "" : v.toFixed(2) })] }) }, k)) }),
      band ? jsx("div", { className: "xhint", children: `Nearest rating: ${Math.round(overall)}. ${band}` }) : null,
      lbdSubhead(I_FileText, "Does the level of work match the current rate?", null, "xsub"),
      jsx("div", { className: "lbd-rows", children: ASSESS_MATCH.map(([v, t]) => optRow(match === v, t, () => { if (!locked) setMatch(match === v ? "" : v); })) }),
      lbdSubhead(I_FileText, "Recommended Outcome", null, "xsub"),
      jsx("div", { className: "lbd-rows", children: ASSESS_OUTCOME.map(([v, t]) => optRow(outcome === v, t, () => { if (!locked) setOutcome(outcome === v ? "" : v); })) }),
      jsxs("div", { className: "lbd-form", children: [
        lbdField("Strengths", jsx("textarea", { className: "xin xtxt", readOnly: locked, value: notes.strengths || "", onChange: (e) => setNote("strengths", e.target.value) })),
        lbdField("Gaps to Work On, Top Three", jsx("textarea", { className: "xin xtxt", readOnly: locked, value: notes.gaps || "", onChange: (e) => setNote("gaps", e.target.value) })),
        lbdField("Employee Comments on the Last Six Months", jsx("textarea", { className: "xin xtxt", readOnly: locked, value: notes.employee || "", onChange: (e) => setNote("employee", e.target.value) }))
      ] }),
      lbdErr(msg && msg !== "Saved" ? msg : "", "m"),
      msg === "Saved" ? jsx("div", { className: "xhint", children: "Saved" }) : null
    ] }),
    jsx("div", { className: "xrbtns", children: locked ? lbdMainBtn("New Assessment", fresh) : lbdSaveBtn(busy, "Submit", save) })
  ] });
  return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: [headCard, bodyCard] });
}

function CultureDashboard({ nav, bell, onAvatar, profilesApi, onChanged, onHolidays, counts, startPane = "", requests, setRequests, fleet, setFleet, staff, onProcessDetails, onProcessPpe, canEdit }) {
  const title = "Workplace Culture";
  const [profOn, setProfOn] = useState(false);
  const [rqOn, setRqOn] = useState(startPane === "requests");
  const [holOn, setHolOn] = useState(false);
  const [ppeOn, setPpeOn] = useState(false);
  const [asOn, setAsOn] = useState(false);
  const lvApi = useCultureLeave(onChanged);
  const [libKind, setLibKind] = useState("");
  const polOn = libKind !== "";
  useEffect(() => { if (profOn || rqOn || holOn || libKind || asOn) setPpeOn(false); }, [profOn, rqOn, holOn, libKind, asOn]);
  // The policy list is read as soon as the dashboard opens, so it is already here when Policies is tapped.
  const [polAll, setPolAll] = useState(null);
  const [polErr, setPolErr] = useState("");
  useLbdLive((live) => {
    polFetch("/api/policies").then((r) => r.json()).then((d) => { if (live()) setPolAll(d.policies || []); }).catch((e) => { if (live()) { setPolAll([]); setPolErr(String(e && e.message || e).slice(0, 200)); } });
  });
  const [profPeople, setProfPeople] = useState(null);
  const [profSel, setProfSel] = useState("");
  const [pickOpen, setPickOpen] = useState(false);
  const [pastOn, setPastOn] = useState(false);
  const [offAsk, setOffAsk] = useState(false);
  const [offBusy, setOffBusy] = useState(false);
  const [offErr, setOffErr] = useState("");
  const [offNote, setOffNote] = useState("");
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
  useLbdLive((live) => {
    if (!profOn || profPeople) return;
    profileApi("/api/xero/staff").then((j) => { if (live()) setProfPeople(j && Array.isArray(j.employees) ? j.employees : []); }).catch(() => { if (live()) setProfPeople([]); });
  }, { deps: [profOn] });
  useLbdLive((live) => {
    const who = (profPeople || []).find((x) => (x.id || x.name) === profSel);
    if (!who || !who.id) { setProfPay(null); return; }
    setProfPay(null);
    profileApi("/api/xero/staffpay?id=" + encodeURIComponent(who.id)).then((j) => { if (live()) setProfPay(j && j.found ? j : { found: false }); }).catch(() => { if (live()) setProfPay({ found: false }); });
  }, { deps: [profSel, profPeople] });

  const tdy = todayISO();
  const profList = (profPeople || []).filter((x) => pastOn ? !!x.status && x.status !== "ACTIVE" : !x.status || x.status === "ACTIVE");
  const profWho = profList.find((x) => (x.id || x.name) === profSel) || null;
  const profSeed = profWho && profilesApi && profilesApi.staff ? (profilesApi.staff.find((q) => normName(q.name) === normName(profWho.name) || (profWho.preferredName && normName(q.name) === normName(profWho.preferredName + " " + String(profWho.name).trim().split(/\s+/).pop()))) || null) : null;
  const pdmy = (iso) => iso ? fmtDMY(parseISO(iso)) : "";
  // Employment documents: the same filing steps the old Team Contracts screen used (the signed contract is read for its dates, other documents are typed and dated), now on the Employment tab for whoever is picked.
  const docEmail = profWho && profWho.email || "";
  const docFirst = profWho ? String(profWho.name || "").trim().split(/\s+/)[0] : "";
  const isoShown = (v) => /^\d{4}-\d{2}-\d{2}$/.test(String(v || "")) ? pdmy(v) : "";
  useLbdLive((live) => {
    setDocs([]);
    setDocProb("");
    setDocSheet(null);
    if (!docEmail) return;
    polFetch(`/api/staffdocs?email=${encodeURIComponent(docEmail)}`).then((r) => r.json()).then((d) => { if (live()) setDocs(d.docs || []); }).catch((e) => { if (live()) setDocProb(`Could not read the documents on file. ${String(e && e.message || e).slice(0, 200)}`); });
  }, { deps: [docEmail] });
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
      if (j && j.fileRemoved === false) setDocProb("The document is removed from Reservoir Central, but its file is still in the SharePoint folder.");
      setDocs((l) => l.filter((x) => x.id !== d.id));
    } catch (e) {
      setDocProb(`Could not delete that document. ${String(e && e.message || e).slice(0, 200)}`);
    }
    setDocBusy("");
  };
  const setSheet = (p) => setDocSheet((s) => s && { ...s, ...p });
  // The signed date follows the commencement date while it is empty or still the same as it, so a date typed or read for itself is left alone.
  const setCommenced = (v) => setDocSheet((s) => s && { ...s, commenced: v, signed: !s.signed || s.signed === s.commenced ? v : s.signed });
  const pAct = (kind, v) => !v ? null : jsx("a", { className: "lbd-info-act", href: kind === "map" ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(v) : kind === "call" ? "tel:" + String(v).replace(/[^0-9+]/g, "") : "mailto:" + v, target: kind === "map" ? "_blank" : void 0, rel: "noopener noreferrer", "aria-label": kind === "map" ? "Open map" : kind === "call" ? "Call" : "Send email", children: jsx(kind === "map" ? I_MapPin : kind === "call" ? I_Phone : I_Mail, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) });
  const pcell = (l, v, over, kind, grow, blank) => jsxs("div", { className: "lbd-info", children: [jsxs("div", { className: "lbd-info-text", children: [jsx("span", { className: "lbd-info-label", children: l }), jsx("span", { className: "lbd-info-value" + (over ? " xover" : ""), children: v || (blank ? "\u00a0" : NOT_RECORDED) })] }), kind ? pAct(kind, v) : null] }, l);
  const pline = (k, cells) => jsx("div", { className: cells.length === 2 ? "lbd-info-row pair" : "lbd-info-row", children: cells }, k);
  const pl = (l, v) => pline("l" + l, [pcell(l, v, 0, 0, 1)]);
  // One card's builders. Its label and value classes are named after the card (personal-details-label, personal-details-value).
  const mk = (name) => {
    const cell = (l, v, over, kind, grow, blank, mark) => jsxs("div", { className: "lbd-info", children: [jsxs("div", { className: "lbd-info-text", children: [jsx("span", { className: "lbd-info-label " + name + "-label" + (mark ? " " + mark : ""), children: l }), jsx("span", { className: "lbd-info-value " + name + "-value" + (over ? " xover" : "") + (mark ? " " + mark : ""), children: v || (blank ? "\u00a0" : NOT_RECORDED) })] }), kind ? pAct(kind, v) : null] }, l);
    return {
      cell,
      one: (l, v) => pline("l" + l, [cell(l, v, 0, 0, 1)]),
      rate: (l, v) => jsxs("div", { className: "lbd-rate-row", children: [jsx("span", { className: "lbd-rate-label " + name + "-label", children: l }), jsx("span", { className: "lbd-rate-value " + name + "-value", children: v || NOT_RECORDED })] }, "r" + l)
    };
  };
  const PD = mk("personal-details"), EC = mk("emergency-contact"), EM = mk("employment"), BK = mk("bank-details"), LP = mk("leaveplus"), SU = mk("superannuation"), PR = mk("pay-rates"), LB = mk("leave-balances"), LE = mk("leave-entitlements");
  const pcard = (k, I, t, lines, extra) => jsxs("div", { className: "xpcard " + k + "-card", children: [jsxs("h3", { className: "xh3", children: [lbdIco(I), t, extra || null] }), ...lines] }, k);
  const docBtn = (I, label, fn) => jsx("button", { type: "button", className: "ibtn", "aria-label": label, disabled: !!docBusy, onClick: fn, children: jsx(I, { strokeWidth: 1.4 }) }, label);
  const docRow = (k, label, value, d) => jsx("div", { className: "lbd-info-row", children: jsxs("div", { className: "lbd-info", children: [
    jsxs("div", { className: "lbd-info-text", children: [jsx("span", { className: "lbd-info-label", children: label }), jsx("span", { className: "lbd-info-value", children: value || NOT_RECORDED })] }),
    d ? jsxs("span", { className: "xhb", children: [docBtn(I_Eye, "View", () => openDoc(d, label)), docBtn(I_Trash, "Delete", () => setDocDel(d))] }) : null] }) }, k);
  const contractDoc = docs.filter((x) => x.slot === "contract")[0];
  const extraDocs = docs.filter((x) => x.slot !== "contract").sort((a, b) => String(a.label || "").localeCompare(String(b.label || ""), "en-AU", { sensitivity: "base" }) || String(b.docDate || "").localeCompare(String(a.docDate || "")));
  const docCards = [
    pcard("contract", I_FileSignature, "Employment Contract", [
      docRow("cr", "Employment Contract", contractDoc ? isoShown(contractDoc.docDate) || "On File" : "", contractDoc),
      docProb ? jsx("div", { className: "lbd-info-row", children: lbdErr(docProb) }, "cp") : null,
      contractDoc ? null : jsx(DocDrop, { label: "Drag and drop a file here", aria: "Upload the original employment contract", onFile: dropContract, busy: docBusy }, "cd")].filter(Boolean)),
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
  const lpBtn = (I, label, fn) => jsx("button", { type: "button", className: "ibtn", "aria-label": label, disabled: lpBusy, onClick: fn, children: jsx(I, { strokeWidth: 1.4 }) }, label);
  const lpLine = lpCur ? LP.one("LeavePlus", lpCur) : jsx("div", { className: "lbd-info-row", children: jsxs("div", { className: "lbd-info", children: [
    jsxs("div", { className: "lbd-info-text", children: [jsx("span", { className: "lbd-info-label leaveplus-label", children: "LeavePlus" }), lpEdit ? jsx("input", { className: "xin", autoFocus: true, value: lpVal, "aria-label": "LeavePlus", onChange: (e) => setLpVal(e.target.value), onKeyDown: (e) => { if (e.key === "Enter") lpSave(); } }) : jsx("span", { className: "lbd-info-value leaveplus-value", children: NOT_RECORDED }), lbdErr(lpErr)] }),
    lpEdit ? jsxs("span", { className: "xhb", children: [lpBtn(I_X, "Cancel", () => { setLpEdit(false); setLpVal(""); }), lpBtn(I_Check, "Save", lpSave)] }) : lpBtn(I_Plus, "Add LeavePlus", () => setLpEdit(true))] }) }, "lpl");
  const profTabs = [["Personal", [
      pcard("personal-details", I_User, "Personal Details", [
        pline("n", [PD.cell("Name", W.name, 0, 0, 1), PD.cell("Preferred Name", W.preferredName, 0, 0, 1, 1)]),
        pline("m", [jsxs("div", { className: "lbd-info-group", children: [PD.cell("Date Of Birth", W.dob ? pdmy(W.dob) : "", 0, 0, 1.3), PD.cell("Age", W.dob ? String(ageFrom(W.dob)) : "", 0, 0, 0.7)] }), PD.cell("Mobile", W.mobile, 0, "call", 1)]),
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
        pline("dc", [EM.cell("Date Commenced", pdmy(W.commenced), 0, 0, 1), W.terminationDate && W.status && W.status !== "ACTIVE" ? EM.cell("Final Day", pdmy(W.terminationDate), 0, 0, 1, 0, "xfinal") : W.terminationDate && W.offboardDue ? jsxs("div", { className: "lbd-info-group", children: [EM.cell("Final Day", pdmy(W.terminationDate), 0, 0, 1, 0, "xfinal"), lbdMainBtn("Offboard", () => { setOffErr(""); setOffAsk(true); }, void 0, "xfinal")] }, "fd") : EM.cell(pEnd && tdy > pEnd ? "Probation Completed" : "Probation Completes", pEnd ? pdmy(pEnd) : "", 0, 0, 1, 0, pEnd && tdy > pEnd ? "xpassed" : 0)]),
        W.commenced ? jsx("div", { className: "lbd-info-row xpflip", children: jsx(TenureTiles, { iso: W.commenced, endIso: W.terminationDate || "" }) }, "tenure") : null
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
    ]]];
  const leftColumn = lbdLeftColumn({
    title,
    tiles: TILES.map(([label, Icon, id]) => [label, Icon, id, id === "requests" ? { count: counts && counts.requests, aria: counts && counts.requests > 0 ? `${label}, ${counts.requests} pending` : label } : void 0]),
    active: asOn ? "assess" : rqOn ? "requests" : profOn ? "profiles" : libKind === "policy" ? "policies" : !polOn && !holOn && !ppeOn ? "home" : null,
    onPick: (id) => {
      if (id === "home") { setProfOn(false); setLibKind(""); setRqOn(false); setHolOn(false); setPpeOn(false); setAsOn(false); }
      else if (id === "requests") { setRqOn(true); setHolOn(false); setProfOn(false); setLibKind(""); setAsOn(false); }
      else if (id === "assess") { setAsOn(true); setRqOn(false); setHolOn(false); setProfOn(false); setLibKind(""); }
      else if (id === "profiles") { setProfOn(true); setLibKind(""); setRqOn(false); setHolOn(false); setAsOn(false); }
      else if (id === "policies") { setLibKind("policy"); setProfOn(false); setRqOn(false); setHolOn(false); setAsOn(false); }
    },
    // Onboarding sits in the blank place of the safety tiles, beside Holidays.
    quick: [...lbdSafetyTiles(ppeOn, () => { setPpeOn(true); setProfOn(false); setLibKind(""); setRqOn(false); setHolOn(false); setAsOn(false); }, false).slice(0, 2),
      jsxs("button", { type: "button", className: "tile", "aria-label": "Onboarding", children: [jsx(I_UserPlus, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: "Onboarding" })] }, "onboarding"),
      jsxs("button", { type: "button", className: holOn ? "tile on" : "tile", "aria-current": holOn ? "page" : void 0, "aria-label": counts && counts.holidays > 0 ? `Holidays, ${counts.holidays} to confirm` : "Holidays", onClick: () => { setHolOn(true); setProfOn(false); setLibKind(""); setRqOn(false); setAsOn(false); }, children: [counts && counts.holidays > 0 ? jsx("span", { className: "count", children: counts.holidays }) : null, jsx(I_CalStar, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: "Holidays" })] }, "holidays")]
  });
  const profHead = jsx("section", { className: pastOn ? "surface lbd-blank-card lbd-rhead xpast" : "surface lbd-blank-card lbd-rhead", "aria-label": "Team Profiles", children: jsxs("div", { className: "card-heading", children: [heading("Team Profiles", jsx(I_Users, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })),
    jsxs("div", { className: "xpick", children: [
      jsxs("button", { type: "button", className: pastOn ? "xpickbtn xfinal" : "xpickbtn", "aria-haspopup": "listbox", "aria-expanded": pickOpen, "aria-label": "Select team member", onClick: () => setPickOpen((o) => !o), children: [jsx("span", { className: profWho ? "sel" : void 0, children: profWho ? preferredFull(profWho.name) : profPeople == null ? "Loading" : "Select Team Member" }), sxIcon("arrow")] }),
      pickOpen ? jsx("div", { className: "xpickshield", onClick: () => setPickOpen(false) }) : null,
      pickOpen ? jsx("div", { className: "xpickmenu", role: "listbox", children: [...[{ id: "", name: "Select Team Member" }, ...profList].map((x) => { const v = x.id === "" ? "" : x.id || x.name; return jsx("button", { type: "button", role: "option", "aria-selected": profSel === v, className: profSel === v ? "on" : void 0, onClick: () => { setProfSel(v); setPickOpen(false); setLpEdit(false); }, children: x.id === "" ? x.name : preferredFull(x.name) }, v || "none"); }), jsx("button", { type: "button", className: pastOn ? "xpickflip" : "xpickflip xfinal", onClick: () => { setPastOn((o) => !o); setProfSel(""); setLpEdit(false); }, children: pastOn ? "Show Current Team" : "Show Past Team" }, "flip")] }) : null
    ] })
  ] }) });
  // The card of six equal tiles between the member header and the member card (blank for now).
  const profTiles = jsx("section", { className: pastOn ? "surface lbd-blank-card xproftilescard xpast" : "surface lbd-blank-card xproftilescard", "aria-label": "Team Member Sections", children: jsx("div", { className: "xproftiles", children: [["Personal", I_User], ["Contract", I_FileSignature], ["Records", I_ClipboardCheck], ["Financial", I_Landmark], ["Salary", I_Banknote], ["Leave", I_Leave]].map(([n, Ic], i) => jsxs("button", { type: "button", className: "xproftile" + (profTab === i ? " on" : ""), "aria-pressed": profTab === i, onClick: () => setProfTab(i), children: [jsx(Ic, { className: "sx-icon xproftileicon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { className: "xproftilelabel", children: n })] }, n)) }) });
  const profBody = jsxs("section", { className: pastOn ? "rc-body surface lbd-blank-card xprofcard xpast" : "rc-body surface lbd-blank-card xprofcard", "aria-label": "Team Member", children: [
    jsx("div", { className: "xprofbody", children: profWho ? profTabs[profTab][1] : null })
  ] });
  const docClose = () => { setDocSheet(null); setDocDel(null); };
  const offConfirm = () => {
    if (!profWho || offBusy) return;
    setOffBusy(true); setOffErr("");
    profileApi("/api/xero/offboard", { method: "POST", body: JSON.stringify({ email: profWho.email }) }).then((j) => {
      if (j && j.ok) { const k = profWho.id || profWho.name; setProfPeople((a) => (a || []).map((x) => ((x.id || x.name) === k ? { ...x, status: "INACTIVE" } : x))); setOffAsk(false); setProfSel(""); setLpEdit(false); if (j.folderMoved === false) setOffNote(`Offboarded, but the employee folder was not moved to Past Employees. ${j.folderWhy}.`); }
      else setOffErr(`Not saved. ${j && j.error || "No answer from the server."}`);
    }).catch((e) => setOffErr(`Not saved. ${String(e && e.message || e).slice(0, 160)}`)).finally(() => setOffBusy(false));
  };
  const offDialog = offAsk && profWho ? lbdDialog({ title: "Offboard", icon: I_UserMinus, lines: [`This will close the employment with DFP and ${profWho.preferredName || docFirst} will be moved to Past Team Members.`, offErr].filter(Boolean), onCancel: () => setOffAsk(false), onOk: offConfirm, okOff: offBusy, okCls: "xfinal" }) : offNote ? lbdDialog({ title: "Offboard", icon: I_UserMinus, lines: [offNote], okLabel: "OK", onOk: () => setOffNote("") }) : null;
  const dfield = (label, node) => jsxs("label", { className: "input-field-label", children: [label, node] }, label);
  const docSheetOff = docSheet && (docSheet.kind === "contract" ? docSheet.scanning : !docSheet.type || docSheet.type === "other" && !docSheet.label.trim());
  const docDialog = docDel ? lbdDialog({ title: "Delete Document", icon: I_Trash, lines: [`Delete ${docDel.slot === "contract" ? "the Employment Contract" : docDel.label || "this document"}${docDel.docDate ? ` dated ${isoShown(docDel.docDate)}` : ""}?`, docDel.name].filter(Boolean), onCancel: docClose, onOk: docRemove })
    : !docSheet ? null
    : docSheet.kind === "contract" ? lbdDialog({ title: "Confirm Contract", icon: I_FileSignature, lines: [`Confirm this is the contract for ${docFirst}.`, docSheet.file.name], onCancel: docClose, onOk: docSheetOff ? () => {} : docSave, okOff: docSheetOff, body: [
      jsx("div", { className: "xdlg-gap", children: lbdDialogText(docSheet.scanning ? "Reading the contract" : docSheet.readable ? docSheet.nameFound ? `The name ${docFirst} was found in the contract.` : `The name ${docFirst} was not found in the contract. Check it is the right one.` : "This file could not be read, so enter the dates by hand.") }, "read"),
      jsxs("div", { className: "xdlg-gap xdlg-pair", children: [dfield("Commencement Date", jsx("input", { type: "date", className: "xin", value: docSheet.commenced, onChange: (e) => setCommenced(e.target.value) })), dfield("Contract Signed Date", jsx("input", { type: "date", className: "xin", value: docSheet.signed, onChange: (e) => setSheet({ signed: e.target.value }) }))] }, "dates")] })
    : lbdDialog({ title: "Additional Document", icon: I_FileText, lines: [`Additional document for ${docFirst}.`, docSheet.file.name], onCancel: docClose, onOk: docSheetOff ? () => {} : docSave, okOff: docSheetOff, body: [
      dfield("Document Type", jsxs("select", { className: "xin", "aria-label": "Document Type", value: docSheet.type, onChange: (e) => setSheet({ type: e.target.value }), children: [jsx("option", { value: "", children: "Select Document Type" }), ...EXTRA_DOC_TYPES.map((t) => jsx("option", { value: t[0], children: t[1] }, t[0]))] })),
      docSheet.type === "other" ? dfield("Document Name", jsx("input", { className: "xin", value: docSheet.label, onChange: (e) => setSheet({ label: e.target.value }) })) : null,
      dfield("Document Date", jsx("input", { type: "date", className: "xin", value: docSheet.docDate, onChange: (e) => setSheet({ docDate: e.target.value }) }))].filter(Boolean) });
  return lbdComponentPage({
    cls: "cul", css: CUL_CSS, nav, bell, onAvatar, self: CID.culture,
    left: leftColumn,
    right: [
      polOn ? jsx(PolicyLibrary, { all: polAll, setAll: setPolAll, loadErr: polErr }) : null,
      rqOn ? jsx(TeamRequestsPane, { lv: lvApi, requests, setRequests, fleet, setFleet, staff, onProcessDetails, onProcessPpe, canEdit }) : null,
      holOn ? jsx(SxHolidays, { onChanged: onHolidays }) : null,
      ppeOn ? jsx(LbdPpeEditor, {}) : null,
      asOn ? jsx(SxAssess, {}) : null,
      polOn || rqOn || holOn || ppeOn || asOn ? null : profOn ? jsxs("div", { className: "xprofcol", children: [profHead, profTiles, profBody] }, "profcol") : jsx(LbdCalendar, { leave: lvApi.items, canAdd: true })
    ],
    after: [docDialog, offDialog]
  });
}

Object.assign(RSV, { CultureDashboard });
