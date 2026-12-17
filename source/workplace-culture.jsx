// workplace-culture
// Workplace Culture dashboard: its own file, built to its own JS file (WorkplaceCulture-date-vN.js) that the core loads when the Workplace Culture menu item is opened. It starts as a copy of the Dashboard Template: no sub screens and no functions yet. It reads only two things: the core (the import below) and the Workplace Culture section of little-black-dress.css. It never reads another dashboard.
import { useEffect, useState } from "react";
import { ANNUAL_LEAVE_DAYS_PER_YEAR, ANNUAL_LEAVE_LOADING, C, CARD_TEXT, NOT_RECORDED, PERSONAL_LEAVE_DAYS_PER_YEAR, ROW_LABEL, RXD, RXD_GAP, TILE, TYPE, WEIGHT, ageFrom, fmtDMY, fmtMoney, normName, parseISO, preferredFull, probationEnd, profileApi, rowOf, shortFundName, tenureParts, todayISO, jsx, jsxs, CID, RSV, useLbdTaskLists, LbdTodaysFocus, LbdComponentTasks, LbdMenuBar, LbdTopBar, iconLibrary } from "./sinajee-Core.jsx";

// Shown when hovering the dashboard header word. The build writes the file's date and version into it, so it changes only when this file is deployed.
var COMPONENT_VERSION = typeof __COMPONENT_VERSION__ !== "undefined" ? __COMPONENT_VERSION__ : "Workplace Culture";
const I_Dash = iconLibrary("LayoutDashboard"), I_Users = iconLibrary("Users"), I_Handshake = iconLibrary("Handshake"), I_UserPlus = iconLibrary("UserPlus"), I_UserMinus = iconLibrary("UserMinus"), I_FileText = iconLibrary("FileText"), I_Banknote = iconLibrary("CircleDollarSign"), I_BookOpen = iconLibrary("BookOpen"), I_CalendarDays = iconLibrary("CalendarDays"), I_ClipboardCheck = iconLibrary("ClipboardCheck"), I_Coins = iconLibrary("Coins"), I_FileSignature = iconLibrary("FileSignature"), I_Landmark = iconLibrary("Landmark"), I_Mail = iconLibrary("Mail"), I_MapPin = iconLibrary("MapPin"), I_Phone = iconLibrary("Phone"), I_UserRound = iconLibrary("UserRound");

// The name this dashboard keeps its tasks under (the component column of the task table).
const COMPONENT = "culture";

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const SX_RES = [["Document Library", "policies"], ["Forms", "checklist"], ["Support", "help"]];
const SX_QUICK = [["Templates", "policies"], ["Guides", "book"], ["SOPs", "resources"], ["Links", "link"]];
const TILES = [["Dashboard", I_Dash, "home"], ["Team Profiles", I_Users, "profiles"], ["Performance", I_Handshake], ["Onboarding", I_UserPlus], ["Offboarding", I_UserMinus], ["Policies", I_FileText]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

// The Time with DFP tiles on the Employment tab: years, months, days, hours, minutes and seconds since the start date, as flip tiles.
function FlipTile({ value, label, digit, w = 45 }) {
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

function TenureTiles({ iso, label = "Time with DFP", startH = 7, startM = 30 }) {
  const [p, setP] = useState(() => tenureParts(iso, startH, startM));
  useEffect(() => {
    setP(tenureParts(iso, startH, startM));
    const id = setInterval(() => setP(tenureParts(iso, startH, startM)), 500);
    return () => clearInterval(id);
  }, [iso, startH, startM]);
  const tiles = p ? [[p.y, "Years"], [p.m, "Months"], [p.d, "Days"], [p.h, "Hours"], [p.n, "Minutes"], [p.s, "Seconds"]] : [];
  return jsxs("div", { style: { ...rowOf(false, "single"), height: "auto", flexDirection: "column", alignItems: "stretch", justifyContent: "center", gap: 8, padding: `${RXD_GAP}px 0 0`, minHeight: 0, borderTop: `1px solid ${RXD.pale}`, borderBottom: 0, boxShadow: "none", background: "none" }, children: [
    jsx("span", { style: ROW_LABEL, children: label }),
    p ? jsx("div", { style: { display: "flex", gap: 4, justifyContent: "center" }, children: tiles.map(([v, l]) => jsx(FlipTile, { value: v, label: l, w: 45 }, l)) }) : jsx("span", { style: { fontSize: TYPE.body, fontWeight: CARD_TEXT.weight }, children: NOT_RECORDED })
  ] });
}

// The Workplace Culture dashboard.
function CultureDashboard({ nav, bell, onAvatar, profilesApi }) {
  const title = "Workplace Culture";
  const tl = useLbdTaskLists(COMPONENT);
  const [profOn, setProfOn] = useState(false);
  const [profPeople, setProfPeople] = useState(null);
  const [profSel, setProfSel] = useState("");
  const [profTab, setProfTab] = useState(0);
  const [profPay, setProfPay] = useState(null);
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
  const xh = (I, t) => jsxs("h3", { className: "xh3", children: [ico(I), t] });
  const tdy = todayISO();
  const profList = (profPeople || []).filter((x) => !x.status || x.status === "ACTIVE");
  const profWho = profList.find((x) => (x.id || x.name) === profSel) || null;
  const profSeed = profWho && profilesApi && profilesApi.staff ? (profilesApi.staff.find((q) => normName(q.name) === normName(profWho.name) || (profWho.preferredName && normName(q.name) === normName(profWho.preferredName + " " + String(profWho.name).trim().split(/\s+/).pop()))) || null) : null;
  const pdmy = (iso) => iso ? fmtDMY(parseISO(iso)) : "";
  const pAct = (kind, v) => !v ? null : jsx("a", { className: "xpact", href: kind === "map" ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(v) : kind === "call" ? "tel:" + String(v).replace(/[^0-9+]/g, "") : "mailto:" + v, target: kind === "map" ? "_blank" : void 0, rel: "noopener noreferrer", "aria-label": kind === "map" ? "Open map" : kind === "call" ? "Call" : "Send email", children: jsx(kind === "map" ? I_MapPin : kind === "call" ? I_Phone : I_Mail, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) });
  const prow = (l, v, over, kind, wide, span) => jsxs("div", { className: "xpt" + (wide ? " wide" : "") + (span ? " " + span : ""), children: [jsxs("div", { children: [jsx("small", { children: l }), jsx("span", { className: (over ? "xover" : "") + (v ? "" : " none"), children: v || "Not Recorded" })] }), kind ? pAct(kind, v) : null] }, l);
  const pcell = (l, v, over, kind, grow) => jsxs("div", { className: "xcl", style: { flexGrow: grow }, children: [jsxs("div", { children: [jsx("small", { children: l }), jsx("span", { className: (over ? "xover" : "") + (v ? "" : " none"), children: v || "Not Recorded" })] }), kind ? pAct(kind, v) : null] }, l);
  const pline = (k, cells) => jsx("div", { className: "xprw", children: cells }, k);
  const pgrid = (k, items) => jsx("div", { className: "xpgrid", children: items }, k);
  const S = profSeed || {};
  const cE = (l, iso) => iso ? prow(l, pdmy(iso) + (iso < tdy ? ", expired" : ""), iso < tdy) : null;
  const cV = (l, v, wide) => v ? prow(l, v, 0, 0, wide) : null;
  const credSecs = [
    ["Licences", I_ClipboardCheck, [cV("Plumbing Registration Number", S.plumbRegNo), cE("Plumbing Registration Expiry", S.plumbRegExpiry), cV("Driver Licence Number", S.driverNo), cE("Driver Licence Expiry", S.driverExpiry), cV("Truck Licence Class", S.truckClass, 1), cV("Truck Licence Number", S.truckNo), cE("Truck Licence Expiry", S.truckExpiry), cV("Forklift Licence Number", S.forkliftNo), cE("Forklift Expiry", S.forkliftExpiry), cV("Excavator Licence Number", S.excavatorNo), cE("Excavator Expiry", S.excavatorExpiry)].filter(Boolean)],
    ["Compliance", I_FileSignature, [cV("White Card", S.whiteCard && S.whiteCard !== true ? String(S.whiteCard) : S.whiteCard ? "On file" : ""), cV("Working With Children Number", S.wwccNo), cE("Working With Children Expiry", S.wwccExpiry)].filter(Boolean)],
    ["Training", I_BookOpen, [cV("Unique Student Identifier", S.usi, 1), cE("First Aid Expiry", S.firstAidExpiry), cE("CPR Expiry", S.cprExpiry), ...(S.training || []).filter((t) => t.name).flatMap((t) => [prow("Additional Training", t.name, 0, 0, 1), cV("Date Completed", t.completed ? pdmy(t.completed) : ""), cE("Expiry", t.expiry)].filter(Boolean))].filter(Boolean)]
  ];
  const phrs = (n) => n == null ? "" : `${Math.round(Number(n) * 100) / 100} hours`;
  const pp = profPay && profPay.found ? profPay : null;
  const W = profWho || {};
  const pEnd = W.commenced ? probationEnd(W.commenced) : "";
  const psup = pp && pp.superMemberships && pp.superMemberships[0];
  const perHr = (v) => v === null || v === void 0 ? "" : `${fmtMoney(v)} per hour`;
  const payCells = !pp ? [] : (pp.annualSalary > 0 ? [["Annual Salary", fmtMoney(pp.annualSalary).replace(/\.00$/, "")], ["Weekly Gross", fmtMoney(pp.annualSalary / 52)], ...(pp.weekHours > 0 ? [["Hourly Rate", perHr(pp.annualSalary / 52 / pp.weekHours)]] : [])] : [["Ordinary", perHr(pp.rates && pp.rates.ordinary)], ...(pp.hasOvertime ? [["Overtime < 2 Hours", perHr(pp.rates && pp.rates.ot15)], ["Overtime > 2 Hours", perHr(pp.rates && pp.rates.ot2)]] : [])]).concat(pp.superPct > 0 ? [["Superannuation", `${Math.round(pp.superPct * 10) / 10}%`]] : [], pp.leaveLoading === true ? [["Annual Leave Loading", `${Math.round(ANNUAL_LEAVE_LOADING * 1000) / 10}%`]] : []);
  const profTabs = [["Personal", [
      jsxs("div", { className: "xpcard", children: [
        jsxs("h3", { className: "xh3 xpsubtop", children: [ico(I_UserRound), "Personal Details"] }, "ph"),
        pline("n", [pcell("Name", W.name, 0, 0, 2), pcell("Preferred Name", W.preferredName, 0, 0, 1)]),
        pline("m", [pcell("Date Of Birth", W.dob ? pdmy(W.dob) : "", 0, 0, 1.3), pcell("Age", W.dob ? String(ageFrom(W.dob)) : "", 0, 0, 0.7), pcell("Mobile", W.mobile, 0, "call", 2)]),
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
      xh(I_FileSignature, "Employment"),
      pgrid("e1", [prow("Job Title", W.title), prow("Employment Basis", pp && pp.employmentType ? String(pp.employmentType).charAt(0) + String(pp.employmentType).slice(1).toLowerCase() : ""), prow("Classification / Award", pp && pp.classification, 0, 0, 1), prow("Date Commenced", pdmy(W.commenced)), prow(pEnd && tdy > pEnd ? "Probation Completed" : "Probation Completion Date", pEnd ? pdmy(pEnd) : "")]),
      W.commenced ? jsx("div", { className: "xpflip", children: jsx(TenureTiles, { iso: W.commenced }) }, "tenure") : null,
      xh(I_CalendarDays, "Leave Entitlements"),
      pgrid("e2", [prow("Annual Leave", pp && pp.leave && pp.leave.hasLeave ? ANNUAL_LEAVE_DAYS_PER_YEAR + " days a year" : ""), prow("Personal Leave", pp && pp.leave && pp.leave.hasLeave ? PERSONAL_LEAVE_DAYS_PER_YEAR + " days a year" : "")])]],
    ["Credentials", [
      ...credSecs.flatMap(([ttl, Ic, rows]) => [xh(Ic, ttl), pgrid("c" + ttl, rows.length ? rows : [prow("Nothing Recorded", "", 0, 0, 1)])])]],
    ["Financial", [
      xh(I_Landmark, "Bank Details"),
      pgrid("f1", [prow("Account Name", W.accountName, 0, 0, 1), prow("BSB", W.bsb), prow("Account Number", W.accountNumber)]),
      xh(I_Coins, "LeavePlus"),
      pgrid("f3", [prow("LeavePlus", profSeed && profSeed.leavePlus, 0, 0, 1)]),
      xh(I_Landmark, "Superannuation"),
      profPay == null ? pgrid("f0", [prow("Fund Name", "Loading", 0, 0, 1)]) : pgrid("f2", [prow("Fund Name", psup && psup.fundName ? shortFundName(psup.fundName) : "", 0, 0, 1), prow("Member Number", psup && psup.memberNumber), prow("USI", psup && psup.usi)])]],
    ["Pay and Leave", [
      xh(I_Banknote, "Pay Rates"),
      profPay == null ? pgrid("y0", [prow("Pay", "Loading", 0, 0, 1)]) : !pp ? pgrid("y0", [prow("Pay", "No Pay Details Saved Yet", 0, 0, 1)]) : pgrid("y1", payCells.map((c) => prow(c[0], c[1]))),
      pp && pp.leave ? xh(I_CalendarDays, "Leave Balances") : null,
      pp && pp.leave ? pgrid("y2", [prow("Annual Leave", pp.leave.hasLeave ? phrs(pp.leave.annualHours) : "No Leave"), prow("Personal Leave", pp.leave.hasLeave ? phrs(pp.leave.personalHours) : "No Leave")]) : null]]];
  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.culture });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.culture });
  const welcome = jsxs("section", { className: "welcome surface xfin", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { title: COMPONENT_VERSION, children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, go]) => { const isOn = go === "home" ? !profOn : go === "profiles" ? profOn : false; return jsxs("button", { type: "button", className: isOn ? "tile on" : "tile", "aria-current": isOn ? "page" : void 0, "aria-label": label, onClick: go === "home" ? () => setProfOn(false) : go === "profiles" ? () => setProfOn(true) : void 0, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label); }) });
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
    jsxs("label", { className: "xpick", children: [jsx("span", { className: profWho ? "sel" : void 0, children: profWho ? preferredFull(profWho.name) : profPeople == null ? "Loading" : "Select Team Member" }), sxIcon("arrow"),
      jsxs("select", { "aria-label": "Select team member", value: profSel, onChange: (e) => setProfSel(e.target.value), children: [jsx("option", { value: "", children: "Select Team Member" }), ...profList.map((x) => jsx("option", { value: x.id || x.name, children: preferredFull(x.name) }, x.id || x.name))] })] })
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
