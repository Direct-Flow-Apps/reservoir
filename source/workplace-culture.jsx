// workplace-culture
// Workplace Culture dashboard: its own file, built to its own JS file (WorkplaceCulture-date-vN.js) that the core loads when the Workplace Culture menu item is opened. It starts as a copy of the Dashboard Template: no sub screens and no functions yet. It reads only two things: the core (the import below) and the Workplace Culture section of lbd-desktop.css. It never reads another dashboard.
import { Fragment, useEffect, useState } from "react";
import CUL_CSS from "./Workplace Culture.css";
import { ppeBagName, ACCESS, EDIT_ACCESS, MON_FULL, SIGNED_IN_AS, leaveApi, leaveLabel, mondayOf, payDay, rsvFront, ANNUAL_LEAVE_DAYS_PER_YEAR, isPlumbingAward, leaveLoadingText, NOT_RECORDED, PERSONAL_LEAVE_DAYS_PER_YEAR, ageFrom, fmtDMY, fmtStamp, statusColour, statusLabel, fmtMoney, normName, parseISO, preferredFull, probationEnd, profileApi, shortFundName, tenureParts, todayISO, jsx, jsxs, CID, RSV, LbdResources, LbdTasks, LbdMenuBar, LbdTopBar, LbdUpdatesSlot, LbdCalendar, LBD_BLANK_QUICK, iconLibrary, polFetch, viewDocument, pickFile, properCase, policyDotDate, POLICY_ACCEPT, policyType, titleFromFile, postPolicyText } from "./sinajee-Core.jsx";

const I_Circle = iconLibrary("Circle"), I_Archive = iconLibrary("Archive"), I_UserMinus = iconLibrary("UserMinus"), I_Dash = iconLibrary("LayoutDashboard"), I_Users = iconLibrary("Users"), I_UserPlus = iconLibrary("UserPlus"), I_FileText = iconLibrary("FileText"), I_Banknote = iconLibrary("CircleDollarSign"), I_BookOpen = iconLibrary("BookOpen"), I_CalendarDays = iconLibrary("CalendarDays"), I_ClipboardCheck = iconLibrary("ClipboardCheck"), I_Coins = iconLibrary("Coins"), I_FileSignature = iconLibrary("FileSignature"), I_Landmark = iconLibrary("Landmark"), I_Mail = iconLibrary("Mail"), I_MapPin = iconLibrary("MapPin"), I_Phone = iconLibrary("Phone"), I_UserRound = iconLibrary("UserRound"), I_Plus = iconLibrary("Plus"), I_Check = iconLibrary("Check"), I_X = iconLibrary("X"), I_CircleCheck = iconLibrary("CircleCheck"), I_Ban = iconLibrary("Ban"), I_Eye = iconLibrary("Eye"), I_Trash = iconLibrary("Trash2"), I_Upload = iconLibrary("Upload"), I_PencilLine = iconLibrary("PencilLine"), I_Leave = iconLibrary("Leave"), I_Chev = iconLibrary("ChevronDown"), I_CalStar = iconLibrary("CalendarStar");

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_QUICK = [["First Aid", "FirstAid"], ["PPE Bag", ""], ["Test & Tag", "TestTag"]];
const TILES = [["Dashboard", I_Dash, "home"], ["Team Profiles", I_Users, "profiles"], ["Leave", I_Leave, "leave"], ["Onboarding", I_UserPlus], ["1:2:1", iconLibrary("MessagesSquare")], ["The Hub", iconLibrary("resources"), "policies"]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

// The Time with DFP tiles on the Employment tab: years, months, days, hours, minutes and seconds since the start date, as flip tiles.
function FlipTile({ value, label, digit, final }) {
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
    jsxs("div", { className: final ? "dfp-flip xfinal" : "dfp-flip", role: "img", "aria-label": `${Number(text)} ${label}`, children: [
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
      jsx("button", { type: "button", className: "abtn cancel", disabled: busy, onClick: toList, children: "Cancel" }),
      jsx("button", { type: "button", className: "abtn main-action", disabled: busy, onClick: save, children: busy ? "Saving" : editId ? "Confirm Edit" : "Confirm Add" })] }, "a")];
  const body = isList ? jsxs("section", { className: "rc-body surface lbd-blank-card xplist", "aria-label": "Policies", children: [...listItems, note] }) : jsxs("section", { className: "rc-body surface lbd-blank-card lbd-form xplist", "aria-label": "Policies", children: [jsx("div", { className: "card-heading", children: heading(editId ? `Edit ${noun}` : `Add ${noun}`, jsx(editId ? I_PencilLine : I_Plus, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) }), note, ...editCards] });
  const dlg = confirming ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card", role: "dialog", "aria-label": `Archive ${noun}`, children: [
    jsxs("div", { className: "heading-label", children: [jsx(I_Archive, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("h2", { children: `Archive ${noun}` })] }),
    jsx("p", { children: `This will archive ${title || `this ${lower}`}.` }),
    jsxs("div", { className: "xtiles", children: [jsx("button", { type: "button", className: "abtn cancel", disabled: busy, onClick: () => setConfirming(false), children: "Cancel" }), jsx("button", { type: "button", className: "abtn main-action", disabled: busy, onClick: archive, children: "Confirm" })] })] }) }) : null;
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
  return ACCESS.developer ? { items: items || [], loaded: items !== null, decide, reload: load, canEdit: EDIT_ACCESS.includes(SIGNED_IN_AS) } : void 0;
}

function SxLeave({ items, loaded, decide, canEdit, reload }) {
  const [sel, setSel] = useState("");
  const [ask, setAsk] = useState(null);
  const [busyId, setBusyId] = useState("");
  const [errs, setErrs] = useState({});
  const [why, setWhy] = useState("");
  const [openMon, setOpenMon] = useState(null);
  const [done, setDone] = useState("");
  // The director adds leave for staff who cannot, or a trade break for the team. Trade break goes to Xero as annual leave.
  const [add, setAdd] = useState(null);
  const [staff, setStaff] = useState(null);
  const ico = (I) => jsx(I, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true });
  const openAdd = () => {
    setAdd({ type: "", who: "", picked: null, from: "", to: "", busy: false, err: "" });
    if (!staff) profileApi("/api/xero/staff").then((j) => setStaff(((j && j.employees) || []).filter((x) => x.status === "ACTIVE" && x.email)), () => setStaff([]));
  };
  const setType = (type) => setAdd((a) => ({ ...a, type, who: "", picked: null }));
  // Everyone is ticked for a trade break except Andrew and Tayler, until a tick is changed.
  const pickedNow = !add ? [] : add.picked || (staff || []).filter((x) => !/^(andrew|tayler)\b/i.test(x.name)).map((x) => x.email);
  const togglePick = (em) => setAdd((a) => ({ ...a, picked: pickedNow.includes(em) ? pickedNow.filter((x) => x !== em) : [...pickedNow, em] }));
  // Before anything is added the Worker works out what the dates would do to each person's leave balance: how much goes as paid leave and how much as unpaid. Confirm Add waits for that answer.
  const [chk, setChk] = useState(null);
  const chkDates = !!add && !!add.from && !!add.to && add.to >= add.from;
  const chkKey = add && add.type && (add.type === "tradebreak" ? pickedNow.length && chkDates : add.who) ? JSON.stringify([add.type, add.type === "tradebreak" ? pickedNow : [add.who], chkDates ? add.from : "", chkDates ? add.to : ""]) : "";
  useEffect(() => {
    if (!chkKey) { setChk(null); return; }
    let live = true;
    const [type, emails, from, to] = JSON.parse(chkKey);
    setChk({ key: chkKey, loading: true });
    profileApi("/api/leave/office-check", { method: "POST", body: JSON.stringify({ type, emails, from, to }) }).then((j) => { if (live) setChk({ key: chkKey, people: (j && j.people) || [] }); }, (e) => { if (live) setChk({ key: chkKey, err: String(e && e.message || e).slice(0, 240) || "That could not be checked. Try again." }); });
    return () => { live = false; };
  }, [chkKey]);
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
      if (reload) await reload();
    } catch (e) { setAdd((a) => ({ ...a, busy: false, err: String(e && e.message || e).slice(0, 240) || "That did not go through. Try again." })); }
  };
  const tile = (cls, label, Ico, onClick, disabled) => jsx("button", { type: "button", className: "abtn" + (cls ? " " + cls : ""), "aria-label": label, disabled, onClick, children: jsx(Ico, { strokeWidth: 1.2, absoluteStrokeWidth: true }) }, label);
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
  const effMon = openMon === null ? "" : openMon;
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
  const run = async (r, action, note) => {
    setBusyId(r.id);
    setErrs((e) => ({ ...e, [r.id]: "" }));
    try {
      const res = await decide(r, action, note);
      if (res && res.note) setDone(res.note);
      setSel("");
      setWhy("");
    } catch (e) { setErrs((m) => ({ ...m, [r.id]: String(e && e.message || e).slice(0, 220) || "That did not go through. Try again." })); }
    setBusyId("");
  };
  const confirm = (title, r, go, icon) => setAsk({ title, lines: [`${nameOf(r)}, ${rangeOf(r)}`], icon, go: () => { setAsk(null); go(); } });
  const confirmNote = (title, r, go, icon) => { setWhy(""); setAsk({ title, lines: [`${nameOf(r)}, ${rangeOf(r)}`], icon, note: "Reason For Declining", go: (text) => { setAsk(null); go(text); } }); };
  const waitRow = (r) => {
    const kind = kindOf(r);
    const open = sel === r.id;
    return jsxs("div", { className: "lbd-item" + (open ? " xrexp" : ""), children: [
      jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": open, "aria-label": `${labelOf(r)} from ${nameOf(r)}`, onClick: () => setSel(open ? "" : r.id), children: kind === "new" ? [
        dayTile(madeDay(r)),
        jsx("span", { className: "lbd-row-text", children: jsx("span", { children: nameOf(r) }) }),
        jsx("span", { className: "lbd-row-note", style: { color: statusColour("submitted") }, children: statusLabel("submitted") }),
        jsx(I_Chev, { className: "lbd-row-chev", strokeWidth: 1.4 })
      ] : [
        jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: nameOf(r) }), jsx("small", { children: labelOf(r) })] }),
        jsx("span", { className: "lbd-row-note", children: rangeOf(r) }),
        jsx(I_Chev, { className: "lbd-row-chev", strokeWidth: 1.4 })
      ] }),
      open ? jsxs("div", { className: "xrmid", children: [
        kind === "new"
          ? (() => { const q = requestRows(r); return jsxs(Fragment, { children: [
            jsx("div", { className: "lbd-rows", children: q.top.map((x, i, all) => reqRow(x, i, all, q.reason !== null)) }),
            q.reason !== null ? jsxs("label", { className: "input-field-label", children: ["Reason Given", jsx("textarea", { className: "xin xtxt", readOnly: true, value: q.reason })] }) : null,
            jsx("div", { className: "lbd-rows", children: q.rest.map((x, i, all) => reqRow(x, i, all, false)) })
          ] }); })()
          : jsx("div", { className: "xrnt", children: changeLines(r).map((t, i) => jsx("div", { children: t }, i)) }),
        errs[r.id] ? jsx("div", { className: "xerr", children: errs[r.id] }) : null
      ] }) : null
    ] }, r.id);
  };
  const waitBtns = (r) => {
    const kind = kindOf(r);
    const busy = busyId === r.id;
    const yesWord = kind === "new" ? "Approve" : kind === "cancel" ? "Mark Cancelled" : "Apply Change";
    const yesAction = kind === "new" ? "approve" : kind === "cancel" ? "cancel" : "apply";
    const noWord = kind === "new" ? "Decline" : "Keep Leave";
    const noAction = kind === "new" ? "decline" : "keep";
    return jsxs("div", { className: "xrbtns", children: [
      kind === "new" ? tile("delete", `Delete leave request from ${nameOf(r)}`, I_Trash, () => !busy && confirm("Delete Request", r, () => run(r, "delete"), I_Trash), busy) : null,
      jsx("button", { type: "button", className: "abtn cancel", onClick: () => setSel(""), children: "Cancel" }),
      jsx("button", { type: "button", className: "abtn decline", "aria-label": `${noWord} for ${nameOf(r)}`, disabled: busy, onClick: () => { if (busy) return; if (kind === "new") confirmNote("Decline", r, (text) => run(r, "decline", text.trim()), I_Ban); else confirm(noWord, r, () => run(r, noAction), I_Ban); }, children: "Decline" }),
      jsx("button", { type: "button", className: "abtn approve", "aria-label": `${yesWord} for ${nameOf(r)}`, disabled: busy, onClick: () => { if (!busy) confirm(yesWord, r, () => run(r, yesAction), I_CircleCheck); }, children: "Approve" })
    ] });
  };
  const dayTile = (iso) => { const d = parseISO(iso); return jsxs("div", { className: "date-tile", children: [jsx("strong", { children: d.getDate() }), jsx("small", { children: MON_FULL[d.getMonth()].slice(0, 3) })] }); };
  // The leave type shows in its own calendar colour.
  const typeHue = (r) => r.leaveType === "annual" ? "var(--lbd-ev-annual)" : r.leaveType === "personal" || /personal/i.test(String(r.typeName || "")) ? "var(--lbd-ev-personal)" : void 0;
  const pastRow = (r) => jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
    jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: nameOf(r) }), jsxs("small", { children: [jsx("span", { style: { color: typeHue(r) }, children: leaveLabel(r) }), `, ${rangeOf(r)}${r.status === "declined" && r.ackAt !== null && r.ackAt !== void 0 ? (r.ackAt ? `, Acknowledged ${fmtDMY(parseISO(String(r.ackAt).slice(0, 10)))}` : ", Not yet acknowledged") : ""}`] })] }),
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
  const headCard = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Leave Requests", children: jsx("div", { className: "card-heading", children: [jsxs("div", { className: "heading-label", children: [jsx(I_Leave, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Leave Requests" }) })] }), canEdit ? jsx("button", { type: "button", className: "ibtn", "aria-label": "Add leave", onClick: openAdd, children: jsx(I_Plus, { strokeWidth: 1.4 }) }) : null] }) });
  const selRec = waiting.find((r) => r.id === sel);
  const shown = selRec ? [selRec] : waiting;
  const upRow = (r) => jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: nameOf(r) }), jsxs("small", { children: [jsx("span", { style: { color: typeHue(r) }, children: leaveLabel(r) }), `, ${rangeOf(r)}`] })] }), jsx("span", { className: "lbd-row-note", style: { color: typeHue(r) || statusColour("approved") }, children: statusLabel("approved") })] }) }, r.id);
  // One card: Pending Requests (only when something is waiting), Upcoming Leave (only when there is some) and History. A request that is open shows alone. A lone subheader stays locked to the card, outside the scrolling list.
  const pendHead = jsxs("h3", { className: "xh3", children: [ico(I_Leave), "Pending Requests"] }, "ph");
  const upHead = jsxs("h3", { className: "xh3" + (waiting.length ? " xsub" : ""), children: [jsx(I_CalendarDays, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true }), "Upcoming Leave"] }, "uh");
  const histHead = jsxs("h3", { className: "xh3" + (waiting.length || upcoming.length ? " xsub" : ""), children: [ico(I_CalendarDays), "History"] }, "hh");
  const loneHead = selRec ? pendHead : (waiting.length || upcoming.length ? null : histHead);
  const leaveCard = jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Leave Requests", children: [
    loneHead,
    jsx("div", { className: "xelist", children: [
      done ? jsx("div", { className: "xerr", children: done }, "dn") : null,
      waiting.length && !selRec ? pendHead : null,
      waiting.length ? jsx("div", { className: "xrlist lbd-rows", children: shown.map(waitRow) }, "pr") : null,
      selRec ? null : upcoming.length ? upHead : null,
      selRec ? null : upcoming.length ? jsx("div", { className: "lbd-rows", children: upcoming.map(upRow) }, "ur") : null,
      selRec ? null : (waiting.length || upcoming.length ? histHead : null),
      selRec ? null : groups.length ? jsx("div", { className: "lbd-rows", children: groups.map(monRow) }, "hr") : jsx("div", { className: "xempty", children: loaded ? "Nothing has been decided yet" : "Loading" }, "he")
    ] }),
    selRec && canEdit ? waitBtns(selRec) : null
  ] });
  const dlg = ask ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card" + (ask.note ? " xdecline" : ""), role: "dialog", "aria-label": ask.title, children: [
    jsxs("div", { className: "heading-label", children: [jsx(ask.icon, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("h2", { children: ask.title })] }),
    jsx("p", { children: ask.lines.map((t, i) => jsx(Fragment, { children: [i ? jsx("br", {}) : null, t] }, i)) }),
    ask.note ? jsxs("label", { className: "input-field-label", children: [ask.note, jsx("textarea", { className: "xin xtxt", autoFocus: true, value: why, onChange: (e) => setWhy(e.target.value) })] }) : null,
    jsxs("div", { className: "xtiles", children: [
      jsx("button", { type: "button", className: "abtn cancel", onClick: () => setAsk(null), children: "Cancel" }),
      jsx("button", { type: "button", className: "abtn main-action", disabled: !!ask.note && !why.trim(), onClick: () => ask.go(why), children: "Confirm" })
    ] })
  ] }) }) : null;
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
        ...(staff || []).map((x) => jsx("option", { value: x.email, children: preferredFull(x.name) }, x.email))
      ] })] }) : null,
      add.type === "tradebreak" ? jsx("div", { className: "lbd-rows", children: (staff || []).map((x) => { const on = pickedNow.includes(x.email); return jsxs("button", { type: "button", className: "lbd-row", "aria-pressed": on, "aria-label": preferredFull(x.name), onClick: () => togglePick(x.email), children: [
        jsx("span", { className: "lbd-row-text", children: jsx("span", { children: preferredFull(x.name) }) }),
        jsx(on ? I_CircleCheck : I_Circle, { className: "lbd-row-chev", strokeWidth: 1.4 })
      ] }, x.email); }) }) : null,
      add.type && chkKey ? jsx(Fragment, { children: (() => {
        const L = add.type === "personal" ? "Personal/Carer's Leave" : "Annual Leave";
        const ro = (label, value, acc) => jsxs("label", { className: "input-field-label", children: [label, jsx("input", { className: "xin" + (acc ? " xhue" : ""), readOnly: true, tabIndex: -1, "aria-label": label, value })] });
        const hd = (n, d) => `${hrs(n)} (${dys(d)})`;
        if (!chkNow || chkNow.loading) return jsx("div", { className: "xtwo", children: [ro("Total Leave Hours", "Checking"), ro(`${L} Balance`, "Checking")] });
        if (chkNow.err) return jsx("div", { className: "xerr", children: chkNow.err });
        const ps = chkNow.people || [];
        if (add.type === "tradebreak") {
          const bad = ps.filter((x) => x.error), short = ps.filter((x) => !x.error && !x.enough);
          return jsxs(Fragment, { children: [
            ...bad.map((x) => jsx("div", { className: "xerr", children: x.error }, "e" + x.email)),
            short.length ? jsx("div", { className: "xerr", children: "Not enough annual leave for those dates" }) : null,
            ...short.map((x) => ro(preferredFull(x.name), `${hrs(x.paidHours)} annual leave, ${hrs(x.unpaidHours)} unpaid leave`)),
            !bad.length && !short.length ? ro("Annual Leave", "Everyone has enough") : null
          ] });
        }
        const x = ps[0];
        if (!x) return null;
        if (x.error) return jsx("div", { className: "xerr", children: x.error });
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
      add.err ? jsx("div", { className: "xerr", children: add.err }) : null
    ] }),
    jsxs("div", { className: "lbd-form-btns", children: [
      jsx("button", { type: "button", className: "abtn cancel", onClick: () => setAdd(null), children: "Cancel" }),
      jsx("button", { type: "button", className: "abtn main-action", disabled: !addReady || add.busy, onClick: addNow, children: "Confirm Add" })
    ] })
  ] }) : null;
  return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: [headCard, addCard || leaveCard, dlg] });
}


// Public Holidays. One list kept in the database: the dates are confirmed or still waiting to be confirmed, and only confirmed dates count in leave, timesheets and pay.
// An additional day is stored with the reason spelled out ("Additional day (Boxing Day falls on a Saturday)"). On screen only what the day is for stays in the brackets.
const holidayShort = (name) => String(name || "").replace(/^(Additional day) \((.+?) falls on a (?:Saturday|Sunday)\)$/i, "$1 ($2)");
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
      jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: holidayShort(h.name) }), jsx("small", { children: h.replaces ? `${DAY[d.getDay()]}, replaces ${fmtDMY(parseISO(h.replaces))}` : DAY[d.getDay()] })] }),
      jsx("span", { className: "lbd-row-note" + (waiting ? " late" : ""), children: waiting ? "Unconfirmed" : "Confirmed" }),
      waiting ? jsx("button", { type: "button", className: "abtn tick", "aria-label": `Confirm ${holidayShort(h.name)}, ${fmtDMY(d)}`, disabled: busy, onClick: () => setAsk({ h }), children: jsx(I_CircleCheck, { strokeWidth: 1.2, absoluteStrokeWidth: true }) }) : null
    ] }) }, h.date);
  };
  const headCard = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Public Holidays", children: jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(I_CalStar, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Public Holidays" }) })] }) }) });
  const listCard = jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Holidays by Year", children: [
    jsx("div", { className: "xelist", children: [
      ...years.flatMap((g, i) => [jsxs("h3", { className: "xh3" + (i ? " xsub" : ""), children: [ico(I_CalendarDays), g.year] }, "h" + g.year), jsx("div", { className: "lbd-rows", children: g.rows.map(row) }, "r" + g.year)]),
      rows && !years.length ? jsx("div", { className: "xempty", children: "No holidays are listed yet" }, "e") : null,
      !rows ? jsx("div", { className: "xempty", children: "Loading" }, "l") : null,
      err ? jsx("div", { className: "xerr", children: err }, "x") : null
    ] })
  ] });
  const dlg = ask ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card", role: "dialog", "aria-label": "Confirm Holiday", children: [
    jsxs("div", { className: "heading-label", children: [jsx(I_CalStar, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("h2", { children: "Confirm Holiday" })] }),
    jsx("p", { children: `${holidayShort(ask.h.name)}, ${fmtDMY(parseISO(ask.h.date))}. Once confirmed it counts in leave, timesheets and pay.` }),
    jsxs("div", { className: "xtiles", children: [
      jsx("button", { type: "button", className: "abtn cancel", onClick: () => setAsk(null), children: "Cancel" }),
      jsx("button", { type: "button", className: "abtn main-action", onClick: () => { const h = ask.h; setAsk(null); confirmDate(h); }, children: "Confirm" })
    ] })
  ] }) }) : null;
  return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: [headCard, listCard, dlg] });
}

// PPE editor, behind the PPE Bag quick link. Senior staff add, rename and delete the DFP provided PPE items and send a reset so everyone with a bag ticks it again.
function SxPpe() {
  const [state, setState] = useState({ status: "loading", items: [], why: "" });
  const [openId, setOpenId] = useState(null);
  const [name, setName] = useState("");
  const [sizes, setSizes] = useState("");
  const [addName, setAddName] = useState("");
  const [addSizes, setAddSizes] = useState("");
  const [askDel, setAskDel] = useState(false);
  const [askReset, setAskReset] = useState(false);
  const [msg, setMsg] = useState({ text: "", ok: false });
  const [busy, setBusy] = useState(false);
  const call = async (body) => {
    const r = await profileApi("/api/ppe/items", body ? { method: "POST", body: JSON.stringify(body) } : void 0);
    if (!r || r.error || !Array.isArray(r.items)) throw new Error(r && r.error || "That did not save. Try again.");
    return r;
  };
  useEffect(() => {
    let off = false;
    call().then((d) => { if (!off) setState({ status: "ok", items: d.items, why: "" }); }).catch((e) => { if (!off) setState({ status: "failed", items: [], why: e.message || "Could not read the PPE list." }); });
    return () => { off = true; };
  }, []);
  const run = async (body, after) => {
    if (busy) return;
    setBusy(true);
    setMsg({ text: "", ok: false });
    try {
      const d = await call(body);
      setState({ status: "ok", items: d.items, why: "" });
      if (after) after();
    } catch (e) { setMsg({ text: e.message || "That did not save. Try again.", ok: false }); }
    setBusy(false);
  };
  const pushAudit = async () => {
    setAskReset(false);
    setBusy(true);
    setMsg({ text: "", ok: false });
    try {
      const r = await profileApi("/api/ppe/audit", { method: "POST", body: "{}" });
      if (!r || !r.ok) throw new Error(r && r.error || "That did not go through. Try again.");
      setMsg({ text: "Reset sent. Everyone with a bag ticks it again.", ok: true });
    } catch (e) { setMsg({ text: e.message || "That did not go through. Try again.", ok: false }); }
    setBusy(false);
  };
  const open = (x) => { setOpenId(x.id); setName(x.label); setSizes((x.sizes || []).join(", ")); setAskDel(false); setMsg({ text: "", ok: false }); };
  const items = state.items;
  const headCard = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "PPE Bag", children: jsxs("div", { className: "card-heading", children: [jsxs("div", { className: "heading-label", children: [jsx(iconLibrary(ppeBagName()), { className: "sx-logo xppelogo" }), jsx("h2", { children: "PPE Bag" })] }), jsx("button", { type: "button", className: "lbd-rhead-link", disabled: busy, onClick: () => setAskReset(true), children: "Reset Bags" })] }) });
  const addCard = jsxs("section", { className: "surface lbd-blank-card xppecard", "aria-label": "Add PPE", children: [
    jsx("div", { className: "card-heading", children: heading("Add PPE", jsx(I_Plus, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) }),
    jsxs("div", { className: "xppefields", children: [
      jsx("input", { className: "xin", "aria-label": "Item name", placeholder: "Item name", maxLength: 80, value: addName, onChange: (e) => setAddName(e.target.value) }),
      jsx("input", { className: "xin", "aria-label": "Sizes, optional", placeholder: "Sizes, optional. Separate with commas", maxLength: 120, value: addSizes, onChange: (e) => setAddSizes(e.target.value) })
    ] }),
    jsx("div", { className: "xtiles xppetiles", children: jsx("button", { type: "button", className: "abtn main-action", "aria-label": "Add item", disabled: busy || !addName.trim(), onClick: () => run({ action: "add", label: addName.trim(), sizes: addSizes }, () => { setAddName(""); setAddSizes(""); }), children: jsx(I_Check, { strokeWidth: 1.2, absoluteStrokeWidth: true }) }) })
  ] });
  const itemRow = (x) => jsxs("div", { className: "lbd-item", children: [
    jsx("div", { className: "lbd-row", children: jsxs("button", { type: "button", className: "xppebtn", "aria-expanded": openId === x.id, "aria-label": `Edit ${x.label}`, onClick: () => openId === x.id ? setOpenId(null) : open(x), children: [
      jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: x.label }), x.sizes && x.sizes.length ? jsx("small", { children: x.sizes.join(", ") }) : null] }),
      jsx(I_Chev, { className: "xppechev" + (openId === x.id ? " on" : ""), strokeWidth: 1.2, absoluteStrokeWidth: true })
    ] }) }),
    openId === x.id ? jsxs("div", { className: "xppeedit", children: [
      jsx("input", { className: "xin", "aria-label": "Item name", maxLength: 80, value: name, onChange: (e) => setName(e.target.value) }),
      jsx("input", { className: "xin", "aria-label": "Sizes", placeholder: "Sizes, optional. Separate with commas", maxLength: 120, value: sizes, onChange: (e) => setSizes(e.target.value) }),
      jsxs("div", { className: "xtiles xppetiles", children: [
        jsx("button", { type: "button", className: "abtn cancel" + (askDel ? " armed" : ""), "aria-label": askDel ? "Tap again to delete" : "Delete", disabled: busy, onClick: () => askDel ? run({ action: "delete", id: x.id }, () => setOpenId(null)) : setAskDel(true), children: jsx(iconLibrary("Trash2"), { strokeWidth: 1.2, absoluteStrokeWidth: true }) }),
        jsx("button", { type: "button", className: "abtn main-action", "aria-label": "Save item", disabled: busy || !name.trim(), onClick: () => run({ action: "edit", id: x.id, label: name.trim(), sizes }, () => setOpenId(null)), children: jsx(I_Check, { strokeWidth: 1.2, absoluteStrokeWidth: true }) })
      ] })
    ] }) : null
  ] }, x.id);
  const listCard = jsxs("section", { className: "surface lbd-blank-card", "aria-label": "DFP Provided PPE", children: [
    jsx("div", { className: "xelist", children: [
      jsxs("h3", { className: "xh3", children: [jsx(I_ClipboardCheck, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true }), `DFP Provided PPE, ${items.length} items`] }, "h"),
      jsx("div", { className: "lbd-rows", children: items.map(itemRow) }, "r"),
      state.status === "loading" ? jsx("div", { className: "xempty", children: "Loading" }, "l") : null,
      state.status === "failed" ? jsx("div", { className: "xerr", children: state.why }, "f") : null,
      msg.text ? jsx("div", { className: "xerr" + (msg.ok ? " ok" : ""), children: msg.text }, "m") : null
    ] })
  ] });
  const dlg = askReset ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card", role: "dialog", "aria-label": "Reset PPE Bags", children: [
    jsxs("div", { className: "heading-label", children: [jsx(I_X, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("h2", { children: "Reset PPE Bags" })] }),
    jsx("p", { children: "Everyone who has had a handover has to tick their bag again." }),
    jsxs("div", { className: "xtiles", children: [
      jsx("button", { type: "button", className: "abtn cancel", onClick: () => setAskReset(false), children: "Cancel" }),
      jsx("button", { type: "button", className: "abtn main-action", onClick: pushAudit, children: "Reset" })
    ] })
  ] }) }) : null;
  return jsxs("div", { className: "dates xf xovw xovt xexpc xrc", children: [headCard, addCard, listCard, dlg] });
}

function CultureDashboard({ nav, bell, onAvatar, profilesApi, onChanged, onHolidays, counts }) {
  const title = "Workplace Culture";
  const [profOn, setProfOn] = useState(false);
  const [lvOn, setLvOn] = useState(false);
  const [holOn, setHolOn] = useState(false);
  const [ppeOn, setPpeOn] = useState(false);
  const lvApi = useCultureLeave(onChanged);
  const [libKind, setLibKind] = useState("");
  const polOn = libKind !== "";
  useEffect(() => { if (profOn || lvOn || holOn || libKind) setPpeOn(false); }, [profOn, lvOn, holOn, libKind]);
  // The policy list is read as soon as the dashboard opens, so it is already here when Policies is tapped.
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
  const [pastOn, setPastOn] = useState(false);
  const [offAsk, setOffAsk] = useState(false);
  const [offBusy, setOffBusy] = useState(false);
  const [offErr, setOffErr] = useState("");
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
  const profList = (profPeople || []).filter((x) => pastOn ? !!x.status && x.status !== "ACTIVE" : !x.status || x.status === "ACTIVE");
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
    const cell = (l, v, over, kind, grow, blank, mark) => jsxs("div", { className: "xcl", children: [jsxs("div", { children: [jsx("small", { className: mark ? name + "-label " + mark : name + "-label", children: l }), jsx("span", { className: name + "-value" + (over ? " xover" : "") + (v ? "" : " none") + (mark ? " " + mark : ""), children: v || (blank ? "\u00a0" : NOT_RECORDED) })] }), kind ? pAct(kind, v) : null] }, l);
    return {
      cell,
      one: (l, v) => pline("l" + l, [cell(l, v, 0, 0, 1)]),
      rate: (l, v) => jsxs("div", { className: "xprw xprate", children: [jsx("span", { className: name + "-label", children: l }), jsx("span", { className: name + "-value", children: v || NOT_RECORDED })] }, "r" + l)
    };
  };
  const PD = mk("personal-details"), EC = mk("emergency-contact"), EM = mk("employment"), BK = mk("bank-details"), LP = mk("leaveplus"), SU = mk("superannuation"), PR = mk("pay-rates"), LB = mk("leave-balances"), LE = mk("leave-entitlements");
  const pcard = (k, I, t, lines, extra) => jsxs("div", { className: "xpcard " + k + "-card", children: [jsxs("h3", { className: "xh3", children: [ico(I), t, extra || null] }), ...lines] }, k);
  const docBtn = (I, label, fn) => jsx("button", { type: "button", className: "ibtn", "aria-label": label, disabled: !!docBusy, onClick: fn, children: jsx(I, { strokeWidth: 1.4 }) }, label);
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
  const lpBtn = (I, label, fn) => jsx("button", { type: "button", className: "ibtn", "aria-label": label, disabled: lpBusy, onClick: fn, children: jsx(I, { strokeWidth: 1.4 }) }, label);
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
        pline("dc", [EM.cell("Date Commenced", pdmy(W.commenced), 0, 0, 1), W.terminationDate ? (W.status && W.status !== "ACTIVE" ? EM.cell("Final Day", pdmy(W.terminationDate), 0, 0, 1, 0, "xfinal") : jsxs("div", { className: "xgrp", children: [EM.cell("Final Day", pdmy(W.terminationDate), 0, 0, 1, 0, "xfinal"), jsx("button", { type: "button", className: "abtn main-action xfinal", onClick: () => { setOffErr(""); setOffAsk(true); }, children: "Offboard" })] }, "fd")) : EM.cell(pEnd && tdy > pEnd ? "Probation Completed" : "Probation Completes", pEnd ? pdmy(pEnd) : "", 0, 0, 1, 0, pEnd && tdy > pEnd ? "xpassed" : 0)]),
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
    ]]];
  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.culture });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.culture });
  const dashboardHeaderBar = jsxs("section", { className: "dashboard-header-bar", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, go], bi) => { if (!label || go === "leave" && !lvApi) return jsx("button", { type: "button", className: "tile blank", disabled: true, "aria-hidden": "true", tabIndex: -1 }, `b${bi}`); const isOn = go === "home" ? !profOn && !polOn && !lvOn && !holOn && !ppeOn : go === "leave" ? lvOn : go === "profiles" ? profOn : go === "policies" ? libKind === "policy" : false; return jsxs("button", { type: "button", className: isOn ? "tile on" : "tile", "aria-current": isOn ? "page" : void 0, "aria-label": go === "leave" && counts && counts.leave > 0 ? `${label}, ${counts.leave} pending` : label, onClick: go === "home" ? () => { setProfOn(false); setLibKind(""); setLvOn(false); setHolOn(false); setPpeOn(false); } : go === "leave" ? () => { setLvOn(true); setHolOn(false); setProfOn(false); setLibKind(""); } : go === "profiles" ? () => { setProfOn(true); setLibKind(""); setLvOn(false); setHolOn(false); } : go === "policies" ? () => { setLibKind("policy"); setProfOn(false); setLvOn(false); setHolOn(false); } : void 0, children: [go === "leave" && counts && counts.leave > 0 ? jsx("span", { className: "count", children: counts.leave }) : null, jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label); }) });
  const quick = jsxs("section", { className: "quick-links surface lbd-blank-card", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "quick-grid", children: [...SX_QUICK.map(([l, g]) => l === "PPE Bag" ? jsx("button", { type: "button", className: ppeOn ? "tile on" : "tile", "aria-current": ppeOn ? "page" : void 0, "aria-label": l, title: l, onClick: ACCESS.senior ? () => { setPpeOn(true); setProfOn(false); setLibKind(""); setLvOn(false); setHolOn(false); } : void 0, children: jsx(iconLibrary(ppeBagName()), { className: "sx-logo" }) }, l) : jsx("button", { type: "button", className: "tile", "aria-label": l, title: l, children: jsx(iconLibrary(g), { className: "sx-logo", }) }, l)),
      jsxs("button", { type: "button", className: holOn ? "tile on" : "tile", "aria-current": holOn ? "page" : void 0, "aria-label": counts && counts.holidays > 0 ? `Holidays, ${counts.holidays} to confirm` : "Holidays", onClick: () => { setHolOn(true); setProfOn(false); setLibKind(""); setLvOn(false); }, children: [counts && counts.holidays > 0 ? jsx("span", { className: "count", children: counts.holidays }) : null, jsx(I_CalStar, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: "Holidays" })] }, "holidays")] })
  ] });
  const profHead = jsx("section", { className: pastOn ? "surface lbd-blank-card lbd-rhead xpast" : "surface lbd-blank-card lbd-rhead", "aria-label": "Team Profiles", children: jsxs("div", { className: "card-heading", children: [heading("Team Profiles", jsx(I_Users, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })),
    jsxs("div", { className: "xpick", children: [
      jsxs("button", { type: "button", className: pastOn ? "xpickbtn xfinal" : "xpickbtn", "aria-haspopup": "listbox", "aria-expanded": pickOpen, "aria-label": "Select team member", onClick: () => setPickOpen((o) => !o), children: [jsx("span", { className: profWho ? "sel" : void 0, children: profWho ? preferredFull(profWho.name) : profPeople == null ? "Loading" : "Select Team Member" }), sxIcon("arrow")] }),
      pickOpen ? jsx("div", { className: "xpickshield", onClick: () => setPickOpen(false) }) : null,
      pickOpen ? jsx("div", { className: "xpickmenu", role: "listbox", children: [...[{ id: "", name: "Select Team Member" }, ...profList].map((x) => { const v = x.id === "" ? "" : x.id || x.name; return jsx("button", { type: "button", role: "option", "aria-selected": profSel === v, className: profSel === v ? "on" : void 0, onClick: () => { setProfSel(v); setPickOpen(false); setLpEdit(false); }, children: x.id === "" ? x.name : preferredFull(x.name) }, v || "none"); }), jsx("button", { type: "button", className: pastOn ? "xpickflip" : "xpickflip xfinal", onClick: () => { setPastOn((o) => !o); setProfSel(""); setLpEdit(false); }, children: pastOn ? "Show Current Team" : "Show Past Team" }, "flip")] }) : null
    ] })
  ] }) });
  // The card of six equal tiles between the member header and the member card (blank for now).
  const profTiles = jsx("section", { className: pastOn ? "surface lbd-blank-card xproftilescard xpast" : "surface lbd-blank-card xproftilescard", "aria-label": "Team Member Sections", children: jsx("div", { className: "xproftiles", children: [["Personal", I_UserRound], ["Contract", I_FileSignature], ["Records", I_ClipboardCheck], ["Financial", I_Landmark], ["Salary", I_Banknote], ["Leave", I_Leave]].map(([n, Ic], i) => jsxs("button", { type: "button", className: "xproftile" + (profTab === i ? " on" : ""), "aria-pressed": profTab === i, onClick: () => setProfTab(i), children: [jsx(Ic, { className: "sx-icon xproftileicon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { className: "xproftilelabel", children: n })] }, n)) }) });
  const profBody = jsxs("section", { className: pastOn ? "rc-body surface lbd-blank-card xprofcard xpast" : "rc-body surface lbd-blank-card xprofcard", "aria-label": "Team Member", children: [
    jsx("div", { className: "xprofbody", children: profWho ? profTabs[profTab][1] : null })
  ] });
  const dlgBox = (title, icon, lines, tiles) => jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card", role: "dialog", "aria-label": title, children: [jsxs("div", { className: "heading-label", children: [jsx(icon, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("h2", { children: title })] }), ...lines, jsx("div", { className: "xtiles", children: tiles })] }) });
  const dlgTiles = (onOk, okOff) => [jsx("button", { type: "button", className: "abtn cancel", onClick: () => { setDocSheet(null); setDocDel(null); }, children: "Cancel" }, "no"), jsx("button", { type: "button", className: "abtn main-action", disabled: okOff, onClick: onOk, children: "Confirm" }, "ok")];
  const offConfirm = () => {
    if (!profWho || offBusy) return;
    setOffBusy(true); setOffErr("");
    profileApi("/api/xero/offboard", { method: "POST", body: JSON.stringify({ email: profWho.email }) }).then((j) => {
      if (j && j.ok) { const k = profWho.id || profWho.name; setProfPeople((a) => (a || []).map((x) => ((x.id || x.name) === k ? { ...x, status: "INACTIVE" } : x))); setOffAsk(false); setProfSel(""); setLpEdit(false); }
      else setOffErr(`Not saved. ${j && j.error || "No answer from the server."}`);
    }).catch((e) => setOffErr(`Not saved. ${String(e && e.message || e).slice(0, 160)}`)).finally(() => setOffBusy(false));
  };
  const offDialog = offAsk && profWho ? dlgBox("Offboard", I_UserMinus, [
    jsx("p", { children: `This will close the employment with DFP and ${profWho.preferredName || docFirst} will be moved to Past Team Members.` }), offErr ? jsx("p", { children: offErr }) : null], [jsx("button", { type: "button", className: "abtn cancel", onClick: () => setOffAsk(false), children: "Cancel" }, "no"), jsx("button", { type: "button", className: "abtn main-action xfinal", disabled: offBusy, onClick: offConfirm, children: "Confirm" }, "ok")]) : null;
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
    jsx("style", { children: CUL_CSS }),
    jsxs("div", { className: "sx-shell", children: [header, jsx("main", { children: jsxs("div", { className: "desktop-main", children: [
      navBar,
      jsxs("div", { className: "column", children: [dashboardHeaderBar, tiles, quick] }),
      jsxs("div", { className: "column xf", children: [jsx(LbdTasks, {})] }),
      jsx(LbdResources, {}),
      jsx(LbdUpdatesSlot, { children: [
        polOn ? jsx(PolicyLibrary, { all: polAll, setAll: setPolAll, loadErr: polErr }) : null,
        lvOn && lvApi ? jsx(SxLeave, { ...lvApi }) : null,
        holOn ? jsx(SxHolidays, { onChanged: onHolidays }) : null,
        ppeOn ? jsx(SxPpe, {}) : null,
        polOn || lvOn || holOn || ppeOn ? null : profOn ? jsxs("div", { className: "xprofcol", children: [profHead, profTiles, profBody] }, "profcol") : jsx(LbdCalendar, { leave: lvApi ? lvApi.items : [], canAdd: true })
      ] })
    ] }) })] }),
    docDialog,
    offDialog
  ] });
}

Object.assign(RSV, { CultureDashboard });
