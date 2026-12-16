// workplace-culture
// Workplace Culture dashboard: its own file. It reads only two things: the core (Core, through the import below and the RSV registry it is mounted from) and the Workplace Culture section of little-black-dress.css. It holds no styles of its own and reads no other dashboard, so a change here or to another dashboard cannot reach across.
// It holds the dashboard and the Team Profiles pane that opens in its right hand column. The tiles that open the older Workplace Culture screens go back to the core.

import { useEffect, useState } from "react";
import { ANNUAL_LEAVE_DAYS_PER_YEAR, ANNUAL_LEAVE_LOADING, C, CARD_TEXT, DEPT_ALERT, DFP_LOGO_SRC, NOT_RECORDED, PERSONAL_LEAVE_DAYS_PER_YEAR, ROW_LABEL, RSV, RXD, RXD_GAP, SEED_USER_NAME, StaffAvatar, TILE, TYPE, WEIGHT, ageFrom, fmtDMY, fmtMoney, iconLibrary, jsx, jsxs, navAccentColour, normName, parseISO, preferredFull, probationEnd, profileApi, rowOf, shortFundName, tenureParts, todayISO } from "./sinajee-Core.jsx";

// Shown when hovering the dashboard header word. Changes only when this file is deployed.
var COMPONENT_VERSION = "Workplace Culture 2026.12.16 v1";

// Icons come from the icon library (source/icons), by name.
const I_Banknote = iconLibrary("CircleDollarSign"), I_BookOpen = iconLibrary("BookOpen"), I_CalendarDays = iconLibrary("CalendarDays"), I_ClipboardCheck = iconLibrary("ClipboardCheck"), I_Coins = iconLibrary("Coins"), I_Dash = iconLibrary("LayoutDashboard"), I_FileSignature = iconLibrary("FileSignature"), I_FileText = iconLibrary("FileText"), I_Handshake = iconLibrary("Handshake"), I_Landmark = iconLibrary("Landmark"), I_Mail = iconLibrary("Mail"), I_MapPin = iconLibrary("MapPin"), I_Phone = iconLibrary("Phone"), I_Tasks = iconLibrary("Tasks"), I_UserMinus = iconLibrary("UserMinus"), I_UserPlus = iconLibrary("UserPlus"), I_UserRound = iconLibrary("UserRound"), I_Users = iconLibrary("Users");

const SX_RIBBON = `
<symbol id="sx-corner-ribbon" viewBox="0 0 532 442" preserveAspectRatio="none"><defs>
<linearGradient id="sx-flow-sweep" gradientUnits="userSpaceOnUse" x1="445" y1="409" x2="525" y2="168"><stop stop-color="currentColor" stop-opacity="0"/><stop offset=".38" stop-color="currentColor" stop-opacity=".26"/><stop offset=".76" stop-color="currentColor" stop-opacity=".65"/><stop offset="1" stop-color="currentColor" stop-opacity=".94"/></linearGradient>
<linearGradient id="sx-flow-fold" gradientUnits="userSpaceOnUse" x1="460" y1="457" x2="377" y2="340"><stop stop-color="currentColor" stop-opacity="0"/><stop offset=".45" stop-color="currentColor" stop-opacity=".16"/><stop offset="1" stop-color="currentColor" stop-opacity=".28"/></linearGradient>
<radialGradient id="sx-flow-line" gradientUnits="userSpaceOnUse" cx="405" cy="363" r="163"><stop stop-color="currentColor" stop-opacity=".93"/><stop offset=".55" stop-color="currentColor" stop-opacity=".6"/><stop offset="1" stop-color="currentColor" stop-opacity=".08"/></radialGradient>
<filter id="sx-flow-glow" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="4"/></filter>
<path id="sx-flow-seams" d="M335 442C359 418 382 390 405 363C456 304 492 243 532 166M205 442C279 427 350 397 405 363C451 338 492 311 532 286"/></defs>
<path fill="url(#sx-flow-sweep)" d="M335 442C359 418 382 390 405 363C456 304 492 243 532 166V442Z"/>
<path fill="url(#sx-flow-fold)" d="M205 442C279 427 350 397 405 363C451 338 492 311 532 286V442Z"/>
<use href="#sx-flow-seams" fill="none" stroke="url(#sx-flow-line)" stroke-width="5" opacity=".56" filter="url(#sx-flow-glow)"/>
<use href="#sx-flow-seams" fill="none" stroke="url(#sx-flow-line)" stroke-width="1.5"/></symbol>
`;
const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });
const SX_QUICK = [["Document Library", "policies"], ["Forms", "checklist"], ["Support", "help"]];
const SX_RES = [["Templates", "policies"], ["Guides", "book"], ["SOPs", "resources"]];
const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const NAV_ICON = { home: "home", operations: "cogs", support: "headset", company: "briefcase", audit: "checklist", culture: "people", payfin: "finance" };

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
function WorkplaceCultureDashboard({ nav, bell, onAvatar, counts, onTile, profilesApi }) {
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
  const [focus, setFocus] = useState("today");
  const [more, setMore] = useState(false);
  const [modal, setModal] = useState(null);
  const pick = (id) => { setMore(false); if (id !== "culture") nav.onPick(id); };
  const sample = (label) => setModal({ title: label, body: jsx("p", { className: "note", children: "Module preview. Connect your intranet data to populate this view." }) });
  const unread = bell && bell.unreadCount || 0;
  const navButton = (it) => jsxs("button", { type: "button", onClick: () => pick(it.id), "aria-label": it.label, title: it.label, "aria-current": it.id === "culture" ? "page" : void 0, className: it.id === "culture" ? "selected" : "", children: [sxIcon(NAV_ICON[it.id] || "grid")] }, it.id);
  const moreRow = (it) => jsxs("button", { type: "button", className: "morerow", disabled: !!it.noClick, onClick: () => pick(it.id), children: [it.icon(false), jsx("span", { children: it.label })] }, it.id);
  const onSearch = (e) => {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get("query") || "").trim().toLowerCase();
    if (!q) return;
    const hits = [];
    [...nav.main, ...nav.more].filter((it) => !it.noClick && it.label.toLowerCase().includes(q)).forEach((it) => hits.push([it.label, () => { setModal(null); pick(it.id); }]));
    setModal({ title: "Search results", body: hits.length ? hits.map(([label, go]) => jsxs("button", { type: "button", className: "menu-row", onClick: go, children: [jsx("span", { children: label }), sxIcon("arrow")] }, label)) : jsx("p", { className: "note", children: "No matching items." }) });
  };
  const header = jsxs("header", { className: "topbar surface", children: [
    jsx("button", { type: "button", className: "launcher", "aria-label": "Workplace Culture home", children: jsx("img", { src: DFP_LOGO_SRC, alt: "" }) }),
    jsx("p", { className: "brand", children: "Reservoir" }),
    jsxs("form", { className: "search-form", role: "search", onSubmit: onSearch, children: [sxIcon("search"), jsx("label", { className: "sx-sr", htmlFor: "sx-search", children: "Search Reservoir" }), jsx("input", { id: "sx-search", type: "search", name: "query", placeholder: "Search People, Resources, Forms…", required: true })] }),
    jsxs("div", { className: "topact", children: [
      jsxs("button", { type: "button", className: "notification", onClick: () => bell && bell.onBell && bell.onBell(), "aria-label": unread > 0 ? `Notifications, ${unread} waiting` : "Notifications", children: [sxIcon("bell"), unread > 0 ? jsx("span", { className: "badge", children: unread > 9 ? "9+" : unread }) : null] }),
      jsx("button", { type: "button", className: "profile", onClick: () => onAvatar && onAvatar(), "aria-label": "Profile", children: jsx(StaffAvatar, { name: SEED_USER_NAME || "Tayler", size: 38 }) }),
      jsxs("button", { type: "button", className: "notification hdrmore", onClick: () => setMore(!more), "aria-expanded": more, "aria-label": "More", title: "More", children: sxIcon("more") })
    ] }),
    more ? jsxs("div", { children: [jsx("div", { style: { position: "fixed", inset: 0, zIndex: 20 }, onClick: () => setMore(false) }), jsx("div", { className: "morepanel surface", role: "menu", children: nav.more.map(moreRow) })] }) : null
  ] });
  const navBar = (home) => jsxs("div", { className: home ? "navwrap" : "navwrap narrow", children: [
    jsxs("nav", { className: "topnav surface", "aria-label": "Main menu", children: [
      ...nav.main.map(navButton)
    ] }),
    jsx("div", { className: "navalert", "aria-hidden": "true", children: nav.main.map((it) => jsx("div", { children: DEPT_ALERT[it.id] > 0 ? jsx("span", { style: { backgroundColor: navAccentColour(it.id) } }) : null }, it.id)) })
  ] });
  const modalEl = modal ? jsx("div", { className: "modalback", onClick: () => setModal(null), children: jsxs("div", { className: "modal", role: "dialog", "aria-label": modal.title, onClick: (e) => e.stopPropagation(), children: [jsx("button", { type: "button", className: "modalclose", "aria-label": "Close", onClick: () => setModal(null), children: "×" }), jsx("h2", { children: modal.title }), modal.body] }) }) : null;
  const heading = (label, icon2) => jsxs("div", { className: "heading-label", children: [icon2, jsx("h2", { children: label })] });
  const CULT_TILES = [["home", "Dashboard", I_Dash, false, true], ["staff", "Team Profiles", I_Users], ["performance", "Performance", I_Handshake, true], ["teamcontracts", "Onboarding", I_UserPlus], ["offboarding", "Offboarding", I_UserMinus, true], ["policyadmin", "Policies", I_FileText]];
  const cultTile = ([v, label, Icon, off]) => { const n = counts && counts[v] || 0; const isOn = v === "home" ? !profOn : v === "staff" ? profOn : false; return jsxs("button", { type: "button", className: isOn ? "tile on" : "tile", disabled: !!off, "aria-current": isOn ? "page" : void 0, onClick: off ? void 0 : v === "home" ? () => setProfOn(false) : v === "staff" ? () => setProfOn(true) : () => onTile && onTile(v), "aria-label": n > 0 ? `${label}, ${n} waiting` : label, children: [n > 0 ? jsx("span", { className: "count", children: n }) : null, jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, v); };
  const rowBtn = (label, inner, cls) => jsx("button", { type: "button", className: cls, onClick: () => sample(label), children: inner }, label);
  const welcome = jsxs("section", { className: "welcome surface xfin", children: [jsx("svg", { className: "corner-ribbon", "aria-hidden": "true", focusable: "false", dangerouslySetInnerHTML: { __html: '<use href="#sx-corner-ribbon" width="100%" height="100%"/>' } }), jsx("div", { children: jsx("h1", { title: COMPONENT_VERSION, children: "Workplace Culture" }) })] });
  // This dashboard keeps no tasks yet: the three counts are zero and the cards say so.
  const tasks = jsxs("section", { className: "tasks surface", "aria-label": "Today's Focus", children: [
    jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [sxIcon("target"), jsx("div", { children: jsx("h2", { children: "Today’s Focus" }) })] }) }),
    jsxs("div", { className: "task-content", children: [
      jsx("div", { className: "task-ring", style: { background: "conic-gradient(var(--accent) 0 0%,var(--lbd-grey-d13) 0)" }, "aria-label": "0 due today", children: jsx("div", { children: jsx("strong", { children: 0 }) }) }),
      jsx("div", { className: "task-list", children: [["all", "Workspace Tasks"], ["today", "Due Today"], ["done", "Completed Today"]].map(([k, l]) => jsxs("button", { type: "button", key: k, className: "task-item xfocus" + (focus === k ? " on" : ""), "aria-pressed": focus === k, onClick: () => setFocus(k), children: [jsx("span", { className: "task-num", children: 0 }), jsx("span", { children: l }), sxIcon("arrow")] })) })
    ] })
  ] });
  const updates = jsxs("section", { className: "updates surface xtl", "aria-label": focus === "today" ? "Tasks due today" : "All tasks", children: [
    jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(I_Tasks, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: focus === "today" ? "Due Today" : focus === "done" ? "Completed Today" : "Workplace Culture Tasks" }) })] }) }),
    jsx("h2", { className: "xempty", children: focus === "today" ? "No tasks due today" : focus === "done" ? "Nothing completed today" : "No workplace culture tasks" })
  ] });
  const keyDates = jsxs("section", { className: "dates surface", "aria-label": "Key Dates", children: [
    jsxs("div", { className: "card-heading", children: [heading("Key Dates", sxIcon("calendar")), rowBtn("Calendar", ["View Calendar ", sxIcon("arrow")], "text-action")] }),
    jsx("div", { className: "card-rows", children: SX_DATES.map(([d, m, l, t]) => rowBtn(l, [jsxs("span", { className: "date-tile", children: [jsx("strong", { children: d }), jsx("small", { children: m })] }, "b"), jsxs("span", { children: [jsx("strong", { children: l }), jsx("small", { children: t })] }, "c"), sxIcon("arrow")], "date-row")) })
  ] });
  const quick = jsxs("section", { className: "quick-links surface", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "card-rows", children: SX_QUICK.map(([l]) => rowBtn(l, [jsx("strong", { children: l }, "l"), sxIcon("external")], "quick-row")) })
  ] });
  const resources = jsxs("section", { className: "resources surface xf", "aria-label": "Resources", children: [
    jsx("div", { className: "card-heading", children: heading("Resources", sxIcon("resources")) }),
    jsx("div", { className: "resources-grid", children: SX_RES.map(([l, g]) => rowBtn(l, [sxIcon(g), jsx("span", { children: l }, "l")], "tile")) })
  ] });
  const help = jsxs("section", { className: "supportpanel surface xf", "aria-label": "Need Help?", children: [
    jsx("div", { className: "card-heading", children: heading("Need Help?", sxIcon("help")) }),
    jsx("p", { children: "Find answers, submit a request or contact support." }),
    jsxs("button", { type: "button", className: "primary", onClick: () => sample("Support"), children: ["Get Support ", sxIcon("arrow")] })
  ] });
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
  const profCard = jsxs("div", { className: "dates xf xovw xovt", children: [
    jsx("section", { className: "surface xovh", "aria-label": "Team Profiles", children: jsxs("div", { className: "card-heading", children: [jsxs("div", { className: "heading-label", children: [jsx(I_Users, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Team Profiles" }) })] }),
      jsxs("label", { className: "xpick", children: [jsx("span", { className: profWho ? "sel" : void 0, children: profWho ? preferredFull(profWho.name) : profPeople == null ? "Loading" : "Select Team Member" }), sxIcon("arrow"),
        jsxs("select", { "aria-label": "Select team member", value: profSel, onChange: (e) => setProfSel(e.target.value), children: [jsx("option", { value: "", children: "Select Team Member" }), ...profList.map((x) => jsx("option", { value: x.id || x.name, children: preferredFull(x.name) }, x.id || x.name))] })] })
    ] }) }),
    jsxs("section", { className: "updates surface xtl xprofone", "aria-label": "Team Member", children: [
      jsx("div", { className: "xproftabs", role: "tablist", "aria-label": "Team member sections", children: profTabs.map(([l], i) => jsx("button", { type: "button", role: "tab", "aria-selected": profTab === i, className: profTab === i ? "on" : void 0, onClick: () => setProfTab(i), children: l }, l)) }),
      jsx("div", { className: "xprofbody xprofgap", children: profWho ? profTabs[profTab][1] : null })
    ] })
  ] });
  return jsxs("div", { className: "sx wc", style: { "--accent": "var(--wc-accent)" }, children: [
    jsx("svg", { "aria-hidden": "true", width: 0, height: 0, style: { position: "absolute", overflow: "hidden", color: "var(--wc-accent)" }, dangerouslySetInnerHTML: { __html: `<defs>${SX_RIBBON}</defs>` } }),
    jsxs("div", { className: "sx-shell", children: [header, jsxs("main", { children: [
      jsxs("div", { className: "desktop-main", children: [
        navBar(true),
        jsxs("div", { className: "column", children: [welcome, jsx("section", { className: "shortcuts", "aria-label": "Workplace Culture", children: CULT_TILES.map(cultTile) })] }),
        quick,
        jsxs("div", { className: "column xf", children: [tasks, updates] }),
        resources,
        profOn ? profCard : keyDates,
        profOn ? null : help
      ] })
    ] })] }),
    modalEl
  ] });
}

Object.assign(RSV, { WorkplaceCultureDashboard });
