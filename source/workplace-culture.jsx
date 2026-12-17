// workplace-culture
// Workplace Culture dashboard: its own file, built to its own JS file (WorkplaceCulture-date-vN.js) that the core loads when the Workplace Culture menu item is opened. It starts as a copy of the Dashboard Template: no sub screens and no functions yet. It reads only two things: the core (the import below) and the Workplace Culture section of little-black-dress.css. It never reads another dashboard.
import { useEffect, useState } from "react";
import { ANNUAL_LEAVE_DAYS_PER_YEAR, isPlumbingAward, leaveLoadingText, C, NOT_RECORDED, PERSONAL_LEAVE_DAYS_PER_YEAR, TILE, WEIGHT, ageFrom, fmtDMY, fmtMoney, normName, parseISO, preferredFull, probationEnd, profileApi, shortFundName, tenureParts, todayISO, jsx, jsxs, CID, RSV, useLbdTaskLists, LbdTodaysFocus, LbdComponentTasks, LbdMenuBar, LbdTopBar, iconLibrary } from "./sinajee-Core.jsx";

// Shown when hovering the dashboard header word. The build writes the file's date and version into it, so it changes only when this file is deployed.
var COMPONENT_VERSION = typeof __COMPONENT_VERSION__ !== "undefined" ? __COMPONENT_VERSION__ : "Workplace Culture";
const I_Dash = iconLibrary("LayoutDashboard"), I_Users = iconLibrary("Users"), I_UserPlus = iconLibrary("UserPlus"), I_FileText = iconLibrary("FileText"), I_Banknote = iconLibrary("CircleDollarSign"), I_BookOpen = iconLibrary("BookOpen"), I_CalendarDays = iconLibrary("CalendarDays"), I_ClipboardCheck = iconLibrary("ClipboardCheck"), I_Coins = iconLibrary("Coins"), I_FileSignature = iconLibrary("FileSignature"), I_Landmark = iconLibrary("Landmark"), I_Mail = iconLibrary("Mail"), I_MapPin = iconLibrary("MapPin"), I_Phone = iconLibrary("Phone"), I_UserRound = iconLibrary("UserRound"), I_Plus = iconLibrary("Plus"), I_Check = iconLibrary("Check"), I_X = iconLibrary("X");

// The name this dashboard keeps its tasks under (the component column of the task table).
const COMPONENT = "culture";

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const SX_RES = [["Document Library", "policies"], ["Forms", "checklist"], ["Support", "help"]];
const SX_QUICK = [["Templates", "policies"], ["Guides", "book"], ["SOPs", "resources"], ["Links", "link"]];
const TILES = [["Dashboard", I_Dash, "home"], ["Team Profiles", I_Users, "profiles"], [null], ["Onboarding", I_UserPlus], [null], ["Policies", I_FileText]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

// The Time with DFP tiles on the Employment tab: years, months, days, hours, minutes and seconds since the start date, as flip tiles.
function FlipTile({ value, label, digit, w = 45, color }) {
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
  const face = (v) => jsx("span", { className: "dfp-flip-num", style: color ? { color } : void 0, children: v });
  return jsxs("div", { style: { flex: `0 0 ${w}px`, width: w, textAlign: "center" }, children: [
    jsxs("div", { className: "dfp-flip", style: w < 45 ? { width: w, fontSize: Math.max(11, Math.floor(w * 0.5)) } : void 0, role: "img", "aria-label": `${Number(text)} ${label}`, children: [
      jsx("div", { className: "dfp-flip-half dfp-flip-top", children: face(shown) }),
      jsx("div", { className: "dfp-flip-half dfp-flip-bot", children: face(prev !== null ? prev : shown) }),
      prev !== null && jsx("div", { className: "dfp-flip-flap dfp-flip-front", children: face(prev) }, `f${shown}`),
      prev !== null && jsx("div", { className: "dfp-flip-flap dfp-flip-back", children: face(shown) }, `b${shown}`)
    ] }),
    label && jsx("div", { style: { marginTop: 4, whiteSpace: "nowrap", fontSize: TILE.labelSize, color: C.text, fontWeight: WEIGHT.bold, lineHeight: 1.1 }, children: label })
  ] });
}

// Close of business on a day: 3:30pm from the start of summer hours (07.12.2026), otherwise 4:00pm.
const closeOfBusiness = (iso) => (iso >= "2026-12-07" ? [15, 30] : [16, 0]);
function TenureTiles({ iso, label = "Time with DFP", startH = 7, startM = 30, endIso = "", color }) {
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
    p ? jsx("div", { className: "xtiles", children: tiles.map(([v, l]) => jsx(FlipTile, { value: v, label: l, w: 45, color }, l)) }) : jsx("span", { children: NOT_RECORDED })
  ] });
}

// The Workplace Culture dashboard.
function CultureDashboard({ nav, bell, onAvatar, profilesApi }) {
  const title = "Workplace Culture";
  const tl = useLbdTaskLists(COMPONENT);
  const [profOn, setProfOn] = useState(false);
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
  const pAct = (kind, v) => !v ? null : jsx("a", { className: kind === "map" ? "xpact xmap" : "xpact", href: kind === "map" ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(v) : kind === "call" ? "tel:" + String(v).replace(/[^0-9+]/g, "") : "mailto:" + v, target: kind === "map" ? "_blank" : void 0, rel: "noopener noreferrer", "aria-label": kind === "map" ? "Open map" : kind === "call" ? "Call" : "Send email", children: jsx(kind === "map" ? I_MapPin : kind === "call" ? I_Phone : I_Mail, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) });
  const pcell = (l, v, over, kind, grow, blank, color, tintLabel) => jsxs("div", { className: "xcl", style: { flexGrow: grow }, children: [jsxs("div", { children: [jsx("small", { style: color && tintLabel ? { color } : void 0, children: l }), jsx("span", { className: (over ? "xover" : "") + (v ? "" : " none"), style: color ? { color } : void 0, children: v || (blank ? "\u00a0" : "Not Recorded") })] }), kind ? pAct(kind, v) : null] }, l);
  const pline = (k, cells) => jsx("div", { className: cells.length === 2 ? "xprw xpair" : "xprw", children: cells }, k);
  const prate = (l, v) => jsxs("div", { className: "xprw xprate", children: [jsx("span", { children: l }), jsx("span", { children: v || "Not Recorded" })] }, "r" + l);
  const pl = (l, v) => pline("l" + l, [pcell(l, v, 0, 0, 1)]);
  const pcard = (k, I, t, lines) => jsxs("div", { className: "xpcard", children: [jsxs("h3", { className: "xh3 xpsubtop", children: [ico(I), t] }), ...lines] }, k);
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
  const lpCur = lpKey in lpSaved ? lpSaved[lpKey] : profSeed && profSeed.leavePlus || "";
  const lpSave = () => {
    const v = lpVal.trim();
    if (!v || lpBusy || !profWho) return;
    setLpErr("");
    setLpBusy(true);
    profileApi("/api/profile/person", { method: "PUT", body: JSON.stringify({ name: profSeed ? profSeed.name : profWho.name, fields: { leavePlus: v } }) }).then((j) => { if (j && j.saved) { setLpSaved((o) => ({ ...o, [lpKey]: v.toUpperCase() })); setLpEdit(false); setLpVal(""); setLpErr(""); } else setLpErr(`Not saved. ${j && j.error || "No answer from the server."}${j && j.detail ? " " + j.detail : ""}`); }).catch((e) => setLpErr(`Not saved. ${String(e && e.message || e).slice(0, 160)}`)).finally(() => setLpBusy(false));
  };
  const lpBtn = (I, label, fn) => jsx("button", { type: "button", className: "xplus", "aria-label": label, disabled: lpBusy, onClick: fn, children: jsx(I, { strokeWidth: 1.4 }) }, label);
  const lpLine = lpCur ? pl("LeavePlus", lpCur) : jsx("div", { className: "xprw", children: jsxs("div", { className: "xcl", style: { flexGrow: 1 }, children: [
    jsxs("div", { children: [jsx("small", { children: "LeavePlus" }), lpEdit ? jsx("input", { className: "xin", autoFocus: true, value: lpVal, "aria-label": "LeavePlus", onChange: (e) => setLpVal(e.target.value), onKeyDown: (e) => { if (e.key === "Enter") lpSave(); } }) : jsx("span", { className: "none", children: "Not Recorded" }), lpErr ? jsx("div", { className: "xerr", children: lpErr }) : null] }),
    lpEdit ? jsxs("span", { className: "xhb", children: [lpBtn(I_X, "Cancel", () => { setLpEdit(false); setLpVal(""); }), lpBtn(I_Check, "Save", lpSave)] }) : lpBtn(I_Plus, "Add LeavePlus", () => setLpEdit(true))] }) }, "lpl");
  const profTabs = [["Personal", [
      jsxs("div", { className: "xpcard", children: [
        jsxs("h3", { className: "xh3 xpsubtop", children: [ico(I_UserRound), "Personal Details"] }, "ph"),
        pline("n", [pcell("Name", W.name, 0, 0, 1), pcell("Preferred Name", W.preferredName, 0, 0, 1, 1)]),
        pline("m", [jsxs("div", { className: "xgrp", children: [pcell("Date Of Birth", W.dob ? pdmy(W.dob) : "", 0, 0, 1.3), pcell("Age", W.dob ? String(ageFrom(W.dob)) : "", 0, 0, 0.7)] }), pcell("Mobile", W.mobile, 0, "call", 1)]),
        pline("a", [pcell("Address", W.address, 0, "map", 1)]),
        pline("pe", [pcell("Personal Email", W.personalEmail, 0, "mail", 1)]),
        pline("we", [pcell("Work Email", W.email, 0, "mail", 1)])
      ] }, "pcard"),
      jsxs("div", { className: "xpcard", children: [
        jsxs("h3", { className: "xh3 xpsubtop", children: [ico(I_Phone), "Emergency Contact"] }, "es"),
        pline("e1", [pcell("Name", W.emName, 0, 0, 1), pcell("Contact Number", W.emMobile, 0, "call", 1)]),
        pline("e2", [pcell("Relationship", W.emRelationship, 0, 0, 1), pcell("Email", W.emEmail, 0, "mail", 1)])
      ] }, "ecard")]],
    ["Employment", [
      pcard("employment", I_FileSignature, "Employment", [
        pline("jt", [pcell("Job Title", W.title, 0, 0, 1), pcell("Employment Basis", pp && pp.employmentType ? String(pp.employmentType).charAt(0) + String(pp.employmentType).slice(1).toLowerCase() : "", 0, 0, 1)]),
        pline("cl", [pcell("Classification / Award", W.classification, 0, 0, 1, 1)]),
        pline("dc", [pcell("Date Commenced", pdmy(W.commenced), 0, 0, 1), W.terminationDate ? pcell("Final Day", pdmy(W.terminationDate), 0, 0, 1, 0, "var(--lbd-dfp-orange)", 1) : pcell(pEnd && tdy > pEnd ? "Probation Completed" : "Probation Completes", pEnd ? pdmy(pEnd) : "", 0, 0, 1, 0, pEnd ? (tdy > pEnd ? "var(--lbd-muted-gray)" : "var(--accent)") : void 0)]),
        W.commenced ? jsx("div", { className: "xprw xpflip", children: jsx(TenureTiles, { iso: W.commenced, endIso: W.terminationDate || "", color: W.terminationDate ? "var(--lbd-dfp-orange)" : void 0 }) }, "tenure") : null
      ]),
    ]],
    ["Credentials", credSecs.map(([ttl, Ic, rows]) => pcard("c" + ttl, Ic, ttl, rows.length ? rows : [pl("Nothing Recorded", "")]))],
    ["Financial", [
      pcard("bank", I_Landmark, "Bank Details", [pl("Account Name", W.accountName), pline("bb", [pcell("BSB", W.bsb, 0, 0, 1), pcell("Account Number", W.accountNumber, 0, 0, 1)])]),
      isPlumbingAward(pp && pp.classification) ? pcard("leaveplus", I_Coins, "LeavePlus", [lpLine]) : null,
      pcard("super", I_Landmark, "Superannuation", profPay == null ? [pl("Fund Name", "Loading")] : [pl("Fund Name", psup && psup.fundName ? shortFundName(psup.fundName) : ""), pline("mu", [pcell("Member Number", psup && psup.memberNumber, 0, 0, 1), pcell("USI", psup && psup.usi, 0, 0, 1)])])]],
    ["Salary", [
      pcard("pay", I_Banknote, "Pay Rates", profPay == null ? [pl("Pay", "Loading")] : !pp ? [pl("Pay", "No Pay Details Saved Yet")] : [...payCells.filter((x) => !/^Superannuation/.test(x[0])), ...payCells.filter((x) => /^Superannuation/.test(x[0]))].map((x) => ["Annual Salary", "Weekly Gross", "Hourly Rate", "Ordinary", "Overtime < 2 Hours", "Overtime > 2 Hours", "Annual Leave Loading", "Superannuation - Statutory Rate", "Superannuation - Salary Sacrifice"].includes(x[0]) ? prate(x[0], x[1]) : pl(x[0], x[1]))),
    ]],
    ["Leave", [
      pp && pp.leave ? pcard("balances", I_CalendarDays, "Leave Balances", pp.leave.hasLeave ? [["Annual Leave", pp.leave.annualHours], ["Personal Leave", pp.leave.personalHours]].filter(([, h]) => h != null).map(([l, h]) => pline("lb" + l, [pcell(l + " Hours", phrs(h), 0, 0, 1), pcell(l + " Days", `${Math.round(h / pDay * 10) / 10} days at ${pDay} hours a day`, 0, 0, 1)])) : [pline("lb", [pcell("Annual Leave", "No Leave", 0, 0, 1), pcell("Personal Leave", "No Leave", 0, 0, 1)])]) : null,
      pcard("entitlements", I_CalendarDays, "Leave Entitlements", [
        pline("le", [pcell("Annual Leave", pp && pp.leave && pp.leave.hasLeave ? ANNUAL_LEAVE_DAYS_PER_YEAR + " days a year" : "", 0, 0, 1), ...(!(pp && pp.leave && pp.leave.hasLeave) || pp.leave.personalHours != null ? [pcell("Personal Leave", pp && pp.leave && pp.leave.hasLeave ? PERSONAL_LEAVE_DAYS_PER_YEAR + " days a year" : "", 0, 0, 1)] : [])])
      ])
    ]],
    ["Offboarding", [pcard("offboarding", iconLibrary("UserMinus"), "Offboarding Checklist", [])]]];
  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.culture });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.culture });
  const welcome = jsxs("section", { className: "welcome surface xfin", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { title: COMPONENT_VERSION, children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, go], bi) => { if (!label) return jsx("button", { type: "button", className: "tile blank", disabled: true, "aria-hidden": "true", tabIndex: -1 }, `b${bi}`); const isOn = go === "home" ? !profOn : go === "profiles" ? profOn : false; return jsxs("button", { type: "button", className: isOn ? "tile on" : "tile", "aria-current": isOn ? "page" : void 0, "aria-label": label, onClick: go === "home" ? () => setProfOn(false) : go === "profiles" ? () => setProfOn(true) : void 0, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label); }) });
  const quick = jsxs("section", { className: "quick-links surface", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "quick-grid", children: SX_QUICK.map(([l, g]) => jsxs("button", { type: "button", className: "tile", children: [sxIcon(g), jsx("span", { children: l })] }, l)) })
  ] });
  const tasks = jsx(LbdTodaysFocus, { tl });
  const updates = jsx(LbdComponentTasks, { tl });
  const resources = jsxs("section", { className: "resources surface xf", "aria-label": "Resources", children: [
    jsx("div", { className: "card-heading", children: heading("Resources", sxIcon("resources")) }),
    jsx("div", { className: "card-rows", children: SX_RES.map(([l]) => jsxs("button", { type: "button", className: "quick-row", children: [jsx("strong", { children: l }), sxIcon("external")] }, l)) })
  ] });
  const profHead = jsx("section", { className: "rc-head surface", "aria-label": "Team Profiles", children: jsxs("div", { className: "card-heading", children: [heading("Team Profiles", jsx(I_Users, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })),
    jsxs("div", { className: "xpick", children: [
      jsxs("button", { type: "button", className: "xpickbtn", "aria-haspopup": "listbox", "aria-expanded": pickOpen, "aria-label": "Select team member", onClick: () => setPickOpen((o) => !o), children: [jsx("span", { className: profWho ? "sel" : void 0, children: profWho ? preferredFull(profWho.name) : profPeople == null ? "Loading" : "Select Team Member" }), sxIcon("arrow")] }),
      pickOpen ? jsx("div", { className: "xpickshield", onClick: () => setPickOpen(false) }) : null,
      pickOpen ? jsx("div", { className: "xpickmenu", role: "listbox", children: [{ id: "", name: "Select Team Member" }, ...profList].map((x) => { const v = x.id === "" ? "" : x.id || x.name; return jsx("button", { type: "button", role: "option", "aria-selected": profSel === v, className: profSel === v ? "on" : void 0, onClick: () => { setProfSel(v); setPickOpen(false); setLpEdit(false); }, children: x.id === "" ? x.name : preferredFull(x.name) }, v || "none"); }) }) : null
    ] })
  ] }) });
  const profBody = jsxs("section", { className: "rc-body surface xprofcard", "aria-label": "Team Member", children: [
    jsx("div", { className: "xproftabs", role: "tablist", "aria-label": "Team member sections", children: profTabs.map(([l], i) => jsx("button", { type: "button", role: "tab", "aria-selected": profTab === i, className: profTab === i ? "on" : void 0, onClick: () => setProfTab(i), children: l }, l)) }),
    jsx("div", { className: "xprofbody", children: profWho ? profTabs[profTab][1] : null })
  ] });
  const rightHead = jsx("section", { className: "rc-head surface", "aria-label": "Key Dates", children: jsxs("div", { className: "card-heading", children: [heading("Key Dates", sxIcon("calendar")), jsxs("button", { type: "button", className: "rc-link", children: ["View Calendar ", sxIcon("arrow")] })] }) });
  const rightBody = jsx("section", { className: "rc-body surface", "aria-label": "Dates", children: jsx("div", { className: "rc-rows", children: SX_DATES.map(([d, m, l, t]) => jsxs("button", { type: "button", className: "rc-row", children: [jsxs("span", { className: "date-tile", children: [jsx("strong", { children: d }), jsx("small", { children: m })] }), jsxs("span", { children: [jsx("strong", { children: l }), jsx("small", { children: t })] }), sxIcon("arrow")] }, l)) }) });
  const help = jsxs("section", { className: "rc-help surface xf", "aria-label": "Need Help?", children: [
    jsx("div", { className: "card-heading", children: heading("Need Help?", sxIcon("help")) }),
    jsx("p", { children: "Find answers, submit a request or contact support." }),
    jsxs("button", { type: "button", className: "rc-btn", children: ["Get Support ", sxIcon("arrow")] })
  ] });
  return jsxs("div", { className: "sx cul", children: [
    jsxs("div", { className: "sx-shell", children: [header, jsx("main", { children: jsxs("div", { className: "desktop-main", children: [
      navBar,
      jsxs("div", { className: "column", children: [welcome, tiles, quick] }),
      jsxs("div", { className: "column xf", children: [tasks, updates] }),
      resources,
      profOn ? profHead : rightHead,
      profOn ? profBody : rightBody,
      profOn ? null : help
    ] }) })] })
  ] });
}

Object.assign(RSV, { CultureDashboard });
