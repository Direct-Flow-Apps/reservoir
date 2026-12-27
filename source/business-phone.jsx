// business-phone
// Reservoir Business phone: its own file, built to its own JS file (BusinessPhone-date-vN.js) that the core loads when Reservoir opens on a phone, and when Phone is picked in the More menu of the dashboard top bar. Phones only: tablets and iPads open the dashboards. The phone's top bar, header bar, footer menu and every phone screen live here and nowhere else. It draws no styles of its own: every style comes from lbd-phone.css. The core only supplies the shared functions (session, calendar, hub, icons).
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { DFP_LOGO_SRC, LbdCalendar, LbdCompany, LbdHub, RSV, UPDATE_STATE, UvGauge, WeirEnvelope, WxArt, iconLibrary, jsx, jsxs, lbdDateTile, lbdErr, lbdIconBtn, lbdMainBtn, lbdSubhead, statusColour, statusLabel, useLbdUpdateState, useLocalWeather, uvWord, wxKind, mapsHref, workerApi, DAY_TYPES, DOW_FULL, OVERTIME_OFF, STATUS, addDays, breakOf, dayMinutes, effectiveStatus, fmtDMY, fmtDay, fmtHours, fmtTime, hoursOnly, isLockedDay, isoDate, isoKeyOf, keyOf, lbdDialog, leaveApi, leaveOnDay, leaveRateName, legacyAutoBreak, lockedDayMins, mondayOf, parseISO, parseKey, payDay, periodMinutes, periodSplit, publicHolidayName, satRates, splitLabel, splitMinutes, timesheetApi, leaveLabel, leaveDays, LEAVE_TYPES, XERO_LEAVE_TYPES, todayISO, to12, xeroChipStatus, xeroDayHours, xeroHours, DOC_VIEW, REQUEST_SUBJECTS, SEED_USER_NAME, SIGNED_IN_AS, VIEW_AS, buildReceiptRecord, fullDriverName, hasAccess, lbdMonthGroups, nowStamp, openReceipt, pickPhotos, preferredFull, rcEyes, receiptSendXeroAll, receiptShownName, repairActions, repairNorm, repairStage, reqApply, reqNorm, stampClock, toolsGet, useReceiptFiles } from "./sinajee-Core.jsx";

// THE TOP BAR. The Reservoir mark and name on the left. On the right: the update button (purple when a newer core is live, one tap updates the app), the notifications bell with its unread count, and the Hub button. The mark takes the person home only when it is given somewhere to go (the Phone screen opened from the dashboard menu on a computer); on a phone it stays where it is.
function PhoneTopBar({ bell, hub, onHome }) {
  const updateWaiting = useLbdUpdateState(null, "").core;
  const unread = bell && bell.unreadCount || 0;
  const icon = (name) => jsx(iconLibrary(name), { className: "sx-icon" });
  return jsxs("header", { className: "lbd-topbar", children: [
    jsx("button", { type: "button", className: "lbd-top-logo", onClick: onHome, "aria-label": "Home", children: jsx(iconLibrary("Reservoir Business Logo"), { className: "lbd-top-mark" }) }),
    jsx("p", { className: "lbd-top-brand", children: "Reservoir" }),
    jsxs("div", { className: "lbd-top-actions", children: [
      jsx("button", { type: "button", className: "lbd-top-btn lbd-top-updates" + (updateWaiting ? " wait" : ""), disabled: !updateWaiting, onClick: () => UPDATE_STATE.reload(), "aria-label": updateWaiting ? "Update waiting, tap to update" : "Up to date", children: icon("updates") }),
      jsxs("button", { type: "button", className: "lbd-top-btn", onClick: () => bell && bell.onBell && bell.onBell(), "aria-label": unread > 0 ? `Notifications, ${unread} waiting` : "Notifications", children: [icon("bell"), unread > 0 ? jsx("span", { className: "lbd-top-badge", children: unread > 9 ? "9+" : unread }) : null] }),
      hub ? jsx("button", { type: "button", className: "lbd-top-btn lbd-top-hub" + (hub.active ? " on" : ""), onClick: hub.onHub, "aria-label": "Hub", children: icon("resources") }) : null
    ] }),
    jsxs("div", { className: "lbd-top-alerts", "aria-hidden": "true", children: [
      jsx("div", { children: unread > 0 ? jsx("span", { className: "bell" }) : null }, "b")
    ] })
  ] });
}

// PHONE TEMPLATE. The starting point for every phone screen, in the Little Black Dress style and nothing else, the way the Dashboard Template is for the computer: the top bar and the footer (both locked in place), and between them the screen body, which holds the header bar with the screen name and the cards and is the only part that scrolls (the On-Site screen has only the footer, and no header bar either). There is no menu bar on the phone: the footer is the menu. The screen holds none of the old Reservoir look: no sign out button, no white footer card, no patterned ground. A screen is built by handing it a title and its cards.
function PhoneTemplate({ title, bell, hub, onHome, footer, accent, onsite, popup, children }) {
  const header = !title ? null : jsxs("section", { className: "lbdp-header", children: [jsx("span", { className: "lbdp-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
  return jsxs("div", { className: "lbdp", children: [
    onsite ? null : jsx("div", { className: "lbdp-fixed", children: jsx(PhoneTopBar, { bell, hub, onHome }) }),
    jsx("div", { className: "lbdp-body", children: jsxs("main", { className: "lbdp-main" + (accent ? " lbdp-accent-" + accent : ""), children: [header, jsx("div", { className: "lbdp-cards", children })] }) }),
    footer,
    popup ? jsx("div", { className: accent ? "lbdp-accent-" + accent : "", children: popup }) : null
  ] });
}

// The phone footer: Dashboard, Profile, Calendar, Email and the Reservoir On-Site icon (it opens the On-Site screen, the new JMS) in one card, fixed to the bottom of the screen. The icon of the screen you are on has a square round it in the screen's accent colour (orange on the Dashboard). The Hub button sits in the top bar.
function PhoneFooter({ active, accent, onPick }) {
  const item = (id, label, icon) => jsx("button", { type: "button", className: "lbdp-footer-btn" + (active === id ? " on" : ""), "aria-label": label, onClick: () => onPick(id), children: icon === "weir" ? jsx(WeirEnvelope, { className: "sx-icon", strokeWidth: 1.2, style: { display: "block" } }) : jsx(iconLibrary(icon), { className: "sx-icon" }) }, id);
  return jsx("nav", { className: "lbdp-footer" + (accent ? " lbdp-accent-" + accent : ""), "aria-label": "Quick options", children: jsxs("div", { className: "lbdp-footer-card", children: [item("home", "Dashboard", "LayoutDashboard"), item("profile", "Profile", "UserRound"), item("calendar", "Calendar", "calendar"), item("email", "Email", "weir"), jsx("button", { type: "button", className: "lbdp-footer-btn", "aria-label": "Reservoir On-Site", onClick: () => onPick("onsite"), children: jsx(iconLibrary("Reservoir On-Site Logo"), { className: "sx-icon" }) })] }) });
}

// RESERVOIR HOME, the phone home screen for everyone in the app. The Dashboard is loose function tiles, the Today card, an empty card and the Weather card in two halves; the footer goes between Dashboard, Profile, Calendar, Email and On-Site. A function tile opens its screen, and Profile opens its own card of tiles.
// The tiles Profile opens. A tile whose id is another card (records) opens that card instead of a screen.
const PHONE_TILES = {
  profile: [
    ["myfile", "Profile", "PersonBoundingBox"],
    ["paydetails", "Contract", "FileSignature"],
    ["payslips", "Payslips", "FileText"],
    ["leave", "Leave", "Leave"],
    ["records", "Records", "Archive"],
    ["timesheets", "Timesheets", "Clock"],
    ["myincentives", "Incentives", "Coins"]
  ],
  records: [
    ["mylicences", "Licences", "ClipboardCheck"],
    ["myquals", "Compliance", "FileText"],
    ["mytraining", "Training", "BookOpen"]
  ]
};
const PHONE_CARD_TITLES = { profile: ["Profile", "UserRound"], records: ["Records", "Archive"] };

// Safety icons that carry their own wording (First Aid, PPE, Fire Safety, Hazardous Materials) stand alone on the phone: no label under them, and the icon takes the whole tile.
const PHONE_ICON_ONLY = ["injuryreport", "ppe", "firesafety", "hazmat"];

// THE COMPANY DETAILS SCREEN, behind the DFP tile. Every detail comes from the company details table in Cloudflare; the Worker leaves out the rows this person's access cannot see. A row of kind map opens the address in maps and a row of kind call rings the number.
function PhoneCompany() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    let alive = true;
    workerApi("/api/company-details").then((r) => { if (alive) setRows(r.rows || []); }).catch((e) => console.error("Company details load failed", e));
    return () => { alive = false; };
  }, []);
  const sections = [];
  rows.forEach((r) => {
    let s = sections.find((x) => x.key === r.section);
    if (!s) { s = { key: r.section, title: r.section_title, icon: r.section_icon, rows: [] }; sections.push(s); }
    s.rows.push({ label: r.label, value: r.value, secret: r.secret, kind: r.kind || void 0, href: r.kind === "map" ? mapsHref(r.value) : r.kind === "call" ? `tel:${r.value.replace(/\s/g, "")}` : void 0 });
  });
  return jsx(LbdCompany, { sections });
}

function BusinessPhone({ onPick, onHome, counts, unread, onBell, hasLeave, startView, onStarted }) {
  const bell = { unreadCount: unread, onBell };
  const wx = useLocalWeather();
  // A screen that is not the Dashboard (the Timesheets week) hands the person back to the phone app on the screen its footer icon stands for.
  const [view, setView] = useState(startView || "home");
  useEffect(() => { if (onStarted) onStarted(); }, []);
  // Tapping Dashboard or Calendar counts up, which gives the calendar a new key, so it opens again on today.
  const [calKey, setCalKey] = useState(0);
  const tile = ([id, label, icon], accent) => jsxs("button", { type: "button", className: "tile" + (accent ? " tile-" + accent : ""), "aria-label": counts[id] > 0 ? `${label}, ${counts[id]} waiting` : label, onClick: () => { if (PHONE_TILES[id]) setView(id); else onPick(id); }, children: [
    jsx(iconLibrary(icon), { className: "sx-icon" }),
    PHONE_ICON_ONLY.includes(id) ? null : jsx("span", { children: label }),
    counts[id] > 0 ? jsx("span", { className: "count", children: counts[id] }) : null
  ] }, id);
  // A card with a subheader and a grid of tiles.
  const card = (title, icon, tiles, cls) => jsxs("section", { className: "quick-links surface lbd-blank-card" + (cls ? " " + cls : ""), "aria-label": title, children: [
    jsxs("div", { className: "xh3", children: [jsx(iconLibrary(icon), { className: "xhi" }), title] }),
    jsx("div", { className: "quick-grid", children: tiles })
  ] });
  // Not tappable: the Weather card shows today's temperature with the sky above it and the UV gauge (arc, number, word) straight on the card, the way the Today card shows the date.
  const weather = jsxs("section", { className: "surface lbd-blank-card lbdp-half-card lbdp-weather-card", "aria-label": wx ? `Weather, ${Math.round(wx.temp)} degrees, UV ${wx.uv}, ${uvWord(wx.uv)}` : "Weather, not available", children: [
    jsxs("div", { className: "xh3", children: [jsx(iconLibrary("CloudSun"), { className: "xhi" }), "Weather"] }),
    jsxs("div", { className: "lbdp-weather", children: [
      jsxs("div", { className: "lbdp-weather-now", children: [wx ? jsx(WxArt, { kind: wxKind(wx.code), day: wx.day, size: 16 }) : null, jsx("span", { className: "lbdp-weather-temp", children: wx ? `${Math.round(wx.temp)}\u00b0` : "--" })] }),
      jsx("div", { className: "lbdp-weather-uv", children: jsx(UvGauge, { value: wx ? wx.uv : 0, number: wx ? String(wx.uv) : "--", word: wx ? void 0 : "UV" }) })
    ] })
  ] });
  // The DFP logo tile at the top of the shortcuts, above Profile: the logo alone. It opens Company Details.
  const logoTile = jsx("button", { type: "button", className: "tile tile-logo", "aria-label": "Company Details", onClick: () => setView("company"), children: jsx("img", { src: DFP_LOGO_SRC, alt: "" }) }, "logo");
  // The tiles on the Dashboard are loose tiles, two to a row. The left half: the DFP tile alone, Profile and Timesheets, Leave and a blank tile (Leave only shows for someone who has leave; without it its place is a blank tile), then the Weather card. Profile and Leave icons are Bumblebee, Timesheets is Chartreuse.
  const blankTile = (key) => jsx("div", { className: "tile tile-blank", "aria-hidden": "true" }, key);
  const leftHalf = jsxs("div", { className: "lbdp-stack lbdp-left", children: [
    jsx("div", { className: "lbdp-tiles", children: [logoTile, tile(["profile", "Profile", "UserRound"], "bumblebee"), tile(["timesheets", "Timesheets", "Clock"], "chartreuse"), hasLeave ? tile(["leave", "Leave", "Leave"], "bumblebee") : blankTile("blank-leave"), blankTile("blank-a")] }),
    weather
  ] });
  // The right half: the Today card in the top slot, the empty card below it, then Vehicles and Requests, a blank tile and Receipts, First Aid and PPE Bag. Tapping Today opens the calendar.
  const rightHalf = jsxs("div", { className: "lbdp-stack lbdp-right", children: [
    jsx(LbdCalendar, { todayCard: true, phone: true, onOpen: () => pick("calendar") }, calKey),
    jsx("div", { className: "surface lbd-blank-card lbdp-half-card lbdp-blank-card" }),
    jsx("div", { className: "lbdp-tiles", children: [tile(["vehiclereport", "Vehicles", "Car"]), tile(["makerequest", "Requests", "MessagesSquare"]), blankTile("blank-b"), tile(["receipts", "Receipts", "Receipt"]), tile(["injuryreport", "First Aid", "FirstAid"]), tile(["ppe", "PPE Bag", "PPEBag1"])] })
  ] });
  let upper;
  if (view === "hub") upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsx(LbdHub, {}) });
  else if (view === "company") upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsx(PhoneCompany, {}) });
  else if (view === "onsite") upper = jsxs("div", { className: "lbdp-upper lbdp-onsite", children: [jsx(iconLibrary("Reservoir On-Site Logo"), { className: "lbdp-onsite-logo" }), jsx("p", { className: "lbdp-onsite-note", children: ["Something", "new", "is", "coming."].map((w, i) => jsx("span", { className: "lbdp-onsite-word", style: { "--i": i }, children: w }, w)) })] });
  else if (PHONE_TILES[view]) {
    const [title, icon] = PHONE_CARD_TITLES[view];
    upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: card(title, icon, PHONE_TILES[view].filter(([id]) => id !== "leave" || hasLeave).map((t) => tile(t))) });
  } else if (view === "calendar") upper = jsx("div", { className: "lbdp-upper", children: jsx(LbdCalendar, { noHead: true, phone: true }, calKey) });
  else upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsxs("div", { className: "lbdp-pair lbdp-pair-dash", children: [leftHalf, rightHalf] }) });
  const pick = (id) => { if (id === "home" || id === "calendar") { setView(id); setCalKey((k) => k + 1); } else if (id === "profile" || id === "hub" || id === "onsite") setView(id); else if (id === "email") onPick("myemail"); };
  // The screen's accent colour: Profile (and Records) is Bumblebee like Team Profiles, every other screen (Dashboard, Calendar) keeps DFP Orange.
  const accent = view === "profile" || view === "records" ? "bumblebee" : "";
  return jsx(PhoneTemplate, { onHome, onsite: view === "onsite", title: view === "calendar" ? "Calendar" : view === "onsite" ? "" : view === "company" ? "Company Details" : view === "profile" || view === "records" ? "Profile" : "Dashboard", accent, bell, hub: { active: view === "hub", onHub: () => pick("hub") }, footer: jsx(PhoneFooter, { accent, active: view === "home" ? "home" : view === "profile" || view === "records" ? "profile" : view === "calendar" ? "calendar" : "", onPick: pick }), children: [jsx(Fragment, { children: upper }, "upper")] });
}

// A SCREEN THAT THE CORE OWNS. The core keeps the data and the saving (a timesheet week, say) and draws it in the phone template here: the top bar and the footer (both locked in place), and between them the screen body, which holds the header bar with the screen name and the cards and is the only part that scrolls. frame carries what the core knows: the unread count, the bell, and what a footer icon does.
function PhoneScreen({ title, frame, accent, footerId, popup, children }) {
  return jsx(PhoneTemplate, { title, accent, popup, bell: { unreadCount: frame.unread, onBell: frame.onBell }, hub: { active: false, onHub: () => frame.onPick("hub") }, onHome: () => frame.onPick("home"), footer: jsx(PhoneFooter, { accent, active: footerId, onPick: frame.onPick }), children });
}

// The icon each timesheet status shows in its card header.
const PHONE_STATUS_ICON = { notstarted: "Circle", draft: "PencilLine", submitted: "Hourglass", approved: "CircleCheck", processed: "CircleCheck", rejected: "X" };

// What leave a day of the week is called in its detail line.
const LEAVE_DAY_LABELS = { annual_leave: "Annual Leave", personal_leave: "Personal Leave" };

const weekRange = (monday) => `${fmtDMY(monday)} to ${fmtDMY(addDays(monday, 6))}`;

// A card heading: the icon, the title, and the buttons at the right.
function phoneHead(icon, text, buttons) {
  return jsxs("div", { className: "card-heading", children: [jsxs("div", { className: "heading-label", children: [jsx(iconLibrary(icon), { className: "sx-icon" }), jsx("h2", { children: text })] }), buttons ? jsx("div", { className: "xhb", children: buttons }) : null] });
}

// A list field: a label over a box that shows the chosen option, with the phone's own list sitting invisibly over it. options are [value, label] pairs.
function phoneSelect({ label, aria, value, placeholder, options, onChange }) {
  return jsxs("label", { className: "lbdp-fieldbox", children: [jsx("span", { className: "lbdp-fieldlabel", children: label }), jsxs("span", { className: "lbdp-selectbox", children: [
    jsxs("select", { className: "lbdp-field", "aria-label": aria || label, value, onChange: (e) => onChange(e.target.value), children: [
      jsx("option", { value: "", disabled: true, children: placeholder }),
      ...options.map(([v, text]) => jsx("option", { value: v, children: text }, v))
    ] }),
    jsx(iconLibrary("ChevronDown"), { className: "sx-icon" })
  ] })] });
}

// A day type picker for an apprentice: the button shows as normal and a native list sits invisibly over it.
function PhoneDayPick({ aria, onPick, children }) {
  return jsxs("span", { className: "lbdp-pick", children: [
    children,
    jsxs("select", { className: "lbdp-pick-select", "aria-label": aria, value: "", onChange: (e) => { if (e.target.value) onPick(e.target.value); }, children: [
      jsx("option", { value: "", hidden: true, children: "" }),
      ...DAY_TYPES.map((t) => jsx("option", { value: t.id, children: t.label }, t.id))
    ] })
  ] });
}

// THE TIMESHEET WEEK, Current Timesheet and the read only Weekly Timesheet from Xero. Card one: the week (dates, status, total) with the Back button. Card two: Daily Hours, a row for each day (date tile, day name, note, hours, and its button), the detail lines under the day, then the totals. Then the Submit button on its own, or the card that says where the week has got to.
// days: { key, date, name, sub, hours (null hides it), lines: [[label, value]], action (a button, or none) }. totals: { title, rows: [[label, value]] }. submit: { onSubmit, disabled }. done: { title, lines }. popup: the confirm box, when it is open.
function PhoneWeek({ frame, title, range, total, status, days, totals, notes, submit, done, popup, onBack, scroll }) {
  // The week is replaced by the Add Time screen and drawn again on return, so the place the person had scrolled to is kept (scroll.onScroll) and put back (scroll.top). The screen body scrolls in its own box, between the top bar and the footer.
  const mark = useRef(null);
  useLayoutEffect(() => {
    const root = mark.current && mark.current.closest(".lbdp-body");
    if (!root || !scroll) return void 0;
    root.scrollTop = scroll.top;
    const on = () => scroll.onScroll(root.scrollTop);
    root.addEventListener("scroll", on);
    return () => root.removeEventListener("scroll", on);
  }, []);
  const detail = (lines) => lines.length ? jsx("div", { className: "lbdp-day-detail", children: lines.map(([label, value], k) => jsxs("div", { className: "lbd-row", children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: label }) }), value ? jsx("span", { className: "lbd-row-note", children: value }) : null] }, k)) }) : null;
  const dayItem = (d) => jsxs("div", { className: "lbd-item", children: [
    jsxs("div", { className: "lbd-row", children: [
      lbdDateTile(d.date),
      jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: d.name }), d.sub ? jsx("span", { children: d.sub }) : null] }),
      d.hours === null ? null : jsx("span", { className: "lbd-row-note", children: `${d.hours} hrs` }),
      d.action ? jsx("span", { className: "lbd-row-tools", children: d.action }) : null
    ] }),
    detail(d.lines)
  ] }, d.key);
  const totalsBlock = (t) => jsxs(Fragment, { children: [
    lbdSubhead(iconLibrary("Gauge"), t.title),
    jsx("div", { className: "lbd-rows", children: t.rows.map(([label, value]) => jsxs("div", { className: "lbd-row", children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: label }) }), jsx("span", { className: "lbd-row-note", children: value })] }, label)) })
  ] }, t.title);
  return jsx(PhoneScreen, { title, frame, accent: "bumblebee", footerId: "profile", popup, children: [
    jsxs("section", { ref: mark, className: "surface lbd-blank-card", "aria-label": "Week Total", children: [
      phoneHead("Clock", "Week Total", lbdIconBtn("ChevronLeft", "Back", onBack)),
      jsx("div", { className: "lbd-rows", children: jsxs("div", { className: "lbd-row", children: [
        jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: range }), jsx("span", { className: "lbdp-status", style: { "--status": statusColour(status) }, children: statusLabel(status) })] }),
        jsx("span", { className: "lbd-row-note", children: `${total} hrs` })
      ] }) })
    ] }, "week"),
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Daily Hours", children: [
      phoneHead("CalendarDays", "Daily Hours"),
      jsx("div", { className: "lbd-rows", children: days.map(dayItem) }),
      ...totals.map(totalsBlock)
    ] }, "days"),
    ...(notes || []).map((n, k) => lbdErr(n, "note" + k)),
    submit ? jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Submit", submit.onSubmit, submit.disabled) }, "submit") : null,
    done ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": done.title, children: [
      phoneHead(PHONE_STATUS_ICON[status] || "Circle", done.title),
      jsx("div", { className: "lbd-rows", children: done.lines.map((t, k) => jsx("div", { className: "lbd-row", children: jsx("span", { className: "lbd-row-text", children: jsx("span", { children: t }) }) }, k)) })
    ] }, "done") : null
  ] });
}

// THE TIMESHEET LIST. A new week appears at 6am Monday, and only once the week before it has been submitted. Submitted weeks stay in the list, newest first, for this month and last month. The week to work on has its own card, then the weeks sent from Reservoir, then the ones that only Xero holds.
function PhoneTimesheets({ frame, periods, onBack, onOpen, xero, onOpenXero }) {
  const now = new Date();
  const thisMonday = mondayOf(now);
  const latest = now < new Date(thisMonday.getTime() + 6 * 3600 * 1000) ? addDays(thisMonday, -7) : thisMonday;
  const todayKey = isoKeyOf(now);
  const xeroReady = !!xero && xero.status !== "loading";
  const xeroItems = xero && xero.status === "ok" ? xero.items : [];
  const entries = new Map();
  xeroItems.forEach((x) => entries.set(x.start, { key: x.start, kind: "xero", sheet: x }));
  const candidates = Array.from({ length: 156 }, (_, i) => addDays(latest, -7 * i));
  candidates.forEach((m) => {
    const k = isoKeyOf(m);
    const p = periods[keyOf(m)];
    if (!entries.has(k) && p && p.status === "submitted") entries.set(k, { key: k, kind: "local", monday: m, period: p });
  });
  // The oldest week that is still open and unpaid is the one to work on. Later weeks stay hidden until it is submitted.
  const open = candidates.filter((m) => !entries.has(isoKeyOf(m)) && isoKeyOf(payDay(m)) >= todayKey).sort((a, b) => a - b)[0];
  if (open && xeroReady) entries.set(isoKeyOf(open), { key: isoKeyOf(open), kind: "open", monday: open, period: periods[keyOf(open)] });
  // The history keeps this month and last month. A week belongs to the month it starts in.
  const from = isoKeyOf(new Date(now.getFullYear(), now.getMonth() - 1, 1));
  const list = [...entries.values()].filter((e) => e.key >= from).sort((a, b) => a.key < b.key ? 1 : a.key > b.key ? -1 : 0);
  const toItem = (e) => {
    if (e.kind === "xero") {
      const total = e.sheet.totalHours || (e.sheet.lines || []).reduce((t, l) => t + (l.units || []).reduce((a, b) => a + (Number(b) || 0), 0), 0);
      return { key: e.key, kind: e.kind, monday: parseISO(e.sheet.start), hours: xeroHours(total), status: xeroChipStatus(e.sheet), onOpen: () => onOpenXero(e.sheet.id) };
    }
    return { key: e.key, kind: e.kind, monday: e.monday, hours: fmtHours(e.period ? periodMinutes(e.period) : 0), status: e.period ? effectiveStatus(e.period, xero && xero.filedEnd) : "notstarted", onOpen: () => onOpen(e.monday) };
  };
  const items = list.map(toItem);
  const hero = items.find((it) => it.kind === "open") || items[0];
  const fromReservoir = (it) => { const p = periods[keyOf(it.monday)]; return !!p && p.status === "submitted"; };
  const rest = items.filter((it) => it !== hero && fromReservoir(it));
  const xeroOnly = items.filter((it) => it !== hero && !fromReservoir(it));
  const weekRows = (list) => jsx("div", { className: "lbd-rows", children: list.map((it) => jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
    lbdDateTile(it.monday),
    jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: weekRange(it.monday) }), jsx("span", { className: "lbdp-status", style: { "--status": statusColour(it.status) }, children: statusLabel(it.status) })] }),
    jsx("span", { className: "lbd-row-note", children: `${it.hours} hrs` }),
    jsx("span", { className: "lbd-row-tools", children: lbdIconBtn("ChevronRight", `Timesheet ${weekRange(it.monday)}`, it.onOpen) })
  ] }) }, it.key)) });
  const card = (icon, title, rows) => jsxs("section", { className: "surface lbd-blank-card", "aria-label": title, children: [phoneHead(icon, title), rows] }, title);
  const noteRow = (text, key) => jsx("div", { className: "lbd-row", children: jsx("span", { className: "lbd-row-text", children: jsx("span", { children: text }) }) }, key);
  return jsx(PhoneScreen, { title: "Timesheets", frame, accent: "bumblebee", footerId: "profile", children: [
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Weekly Timesheets", children: [
      phoneHead("Clock", "Weekly Timesheets", lbdIconBtn("ChevronLeft", "Back", onBack)),
      !xeroReady ? jsx("div", { className: "lbd-rows", children: noteRow("Reading your timesheets", "load") }) : null,
      xero && xero.status === "ok" && xero.note ? jsx("div", { className: "lbd-rows", children: noteRow(xero.note, "note") }) : null,
      xero && xero.status === "failed" ? lbdErr(`Could not read your Xero timesheets. ${xero.why || ""}`, "failed") : null
    ] }, "head"),
    hero ? card("CalendarDays", hero.kind === "open" ? "This Week" : "Latest Week", weekRows([hero])) : null,
    rest.length > 0 ? card("Archive", "Previous Timesheets", weekRows(rest)) : null,
    xeroOnly.length > 0 ? card("Archive", "XeroMe Timesheets", weekRows(xeroOnly)) : null
  ] });
}

// ONE XERO TIMESHEET, read only: the hours for each day on each pay line, then the week totals.
function PhoneXeroSheet({ frame, sheet, onBack }) {
  const monday = parseISO(sheet.start);
  const [lvItems, setLvItems] = useState([]);
  useEffect(() => {
    let live = true;
    leaveApi.me().then((d) => { if (live) setLvItems((d && d.calendar) || []); }, () => {});
    return () => { live = false; };
  }, []);
  const baseLines = (sheet.lines || []).filter((l) => (l.units || []).some((u) => Number(u) > 0));
  const lvByName = new Map();
  [0, 1, 2, 3, 4].forEach((i) => {
    if (xeroDayHours(sheet, i) > 0) return;
    const hit = leaveOnDay(lvItems, isoKeyOf(addDays(monday, i)), false);
    if (!hit) return;
    const nm = leaveRateName(hit);
    const units = lvByName.get(nm) || [0, 0, 0, 0, 0, 0, 0];
    units[i] = Math.round(lockedDayMins() / 60 * 100) / 100;
    lvByName.set(nm, units);
  });
  const lvLines = [...lvByName.entries()].map(([rateName, units]) => ({ rateName, units }));
  const lines = [...baseLines, ...lvLines];
  const nameOf = (l) => l.rateName || "Pay line";
  const lineTotal = (l) => l.units.reduce((a, b) => a + (Number(b) || 0), 0);
  const total = lines.reduce((t, l) => t + lineTotal(l), 0);
  const status = xeroChipStatus(sheet);
  const days = [0, 1, 2, 3, 4, 5].map((i) => {
    const date = addDays(monday, i);
    const parts = lines.map((l) => [nameOf(l), Number((l.units || [])[i]) || 0]).filter(([, v]) => v > 0);
    return { date, parts, hours: parts.reduce((t, [, v]) => t + v, 0) };
  });
  return jsx(PhoneWeek, {
    frame,
    title: "Weekly Timesheet",
    range: weekRange(monday),
    total: xeroHours(total),
    status,
    days: days.map((d) => ({ key: d.date.getTime(), date: d.date, name: DOW_FULL[d.date.getDay()], sub: d.parts.length ? "" : "No hours", hours: xeroHours(d.hours), lines: [], action: null })),
    totals: [{ title: "Week Totals", rows: [...lines.map((l) => [nameOf(l), `${xeroHours(lineTotal(l))} hrs`]), ["Total", `${xeroHours(total)} hrs`]] }],
    notes: [],
    submit: null,
    done: null,
    popup: null,
    onBack,
    scroll: null
  });
}

// THE CURRENT TIMESHEET, one week a person fills in and submits (or reads once it has gone). The core keeps the weeks and the saving; this works out what each day shows.
function PhonePeriod({ frame, period: periodIn, isApprentice, scroll, onBack, onAddTime, onEditEntry, onPickDayType, onSubmit, saveFailed, submitError, submitBusy }) {
  // Leave the person has asked for, so a requested day shows as leave and not as an empty work day.
  const [leaveItems, setLeaveItems] = useState([]);
  useEffect(() => {
    let live = true;
    leaveApi.me().then((d) => { if (live) setLeaveItems((d && d.calendar) || []); }, () => {});
    return () => { live = false; };
  }, []);
  // Once Xero has approved the week, the hours shown are the ones Xero holds (read from the database), never Reservoir's own draft.
  const [xeroSheet, setXeroSheet] = useState(null);
  useEffect(() => {
    let live = true;
    const wk = isoKeyOf(parseKey(periodIn.key));
    timesheetApi.me().then((d) => {
      const m = ((d && d.items) || []).find((x) => String(x.start || "").slice(0, 10) === wk && !["DRAFT", "REJECTED", ""].includes(String(x.status || "").toUpperCase()));
      if (live) setXeroSheet(m || null);
    }, () => {});
    return () => { live = false; };
  }, [periodIn.key]);
  // A week opened from an older draft still shows its public holidays.
  const periodMid = periodIn.status === "draft" ? { ...periodIn, days: periodIn.days.map((d, i) => i >= 5 ? (d.holiday ? { ...d, holiday: null } : d) : d.holiday ? d : { ...d, holiday: publicHolidayName(isoKeyOf(addDays(parseKey(periodIn.key), i))) || null }) }
    : xeroSheet && periodIn.status === "submitted" ? { ...periodIn, days: periodIn.days.map((d, i) => {
      const lv = (xeroSheet.lines || []).filter((l) => /leave|sick|carer/i.test(String(l.rateName || ""))), lvMin = Math.round(lv.reduce((t, l) => t + (Number((l.units || [])[i]) || 0), 0) * 60);
      const m = Math.round(xeroDayHours(xeroSheet, i) * 60) - lvMin;
      const wasLeave = d.type === "annual_leave" || d.type === "personal_leave";
      const lvType = lvMin > 0 ? (lv.some((l) => /personal|sick|carer/i.test(String(l.rateName || "")) && (Number((l.units || [])[i]) || 0) > 0) ? "personal_leave" : "annual_leave") : wasLeave && m === 0 ? d.type : "work";
      return { ...d, type: m > 0 ? "work" : lvType, holiday: d.holiday && m === 0 && lvType === "work" ? d.holiday : null, breakMins: 0, entries: m > 0 ? [{ id: `xero-${i}`, start: 450, end: 450 + m }] : [] };
    }) } : periodIn;
  // Approved annual and personal leave counts as a standard day in the day, the week total and the ordinary hours, the same as a public holiday, so every figure on the screen agrees.
  const period = { ...periodMid, days: periodMid.days.map((d, i) => {
    if (d.holiday || d.type !== "work" || (d.entries || []).length) return d;
    const hit = leaveOnDay(leaveItems, isoKeyOf(addDays(parseKey(periodMid.key), i)), false);
    if (!hit || (hit.type !== "annual" && hit.type !== "personal")) return d;
    return { ...d, type: hit.type === "annual" ? "annual_leave" : "personal_leave", leaveNote: `${hit.type === "annual" ? "Annual leave" : "Personal leave"} approved` };
  }) };
  const monday = parseKey(period.key);
  const isDraft = period.status === "draft";
  const total = periodMinutes(period);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const sent = period.approval === "sent" && (period.xeroStatus === "APPROVED" || period.xeroStatus === "SALARIED");
  const status = period.status === "draft" ? (total === 0 ? "notstarted" : "draft") : period.status === "submitted" ? (period.approval === "pending" ? "submitted" : sent ? "approved" : "submitted") : STATUS[period.status] ? period.status : "submitted";
  const totalsOf = (x, title) => ({ title, rows: (OVERTIME_OFF ? [["Ordinary", x.ord]] : [["Ordinary", x.ord], ["< 2 Hours", x.ot15], ["> 2 Hours", x.ot2]]).map(([l, v]) => [l, `${fmtHours(v)} hrs`]) });
  const days = [];
  const totals = [];
  period.days.forEach((day, i) => {
    const date = addDays(monday, i);
    const holidayName = day.holiday;
    const isHoliday = !!holidayName;
    const iso = isoDate(date);
    const lv = !isHoliday && day.type === "work" && day.entries.length === 0 ? leaveOnDay(leaveItems, iso, true) : null;
    const lvPersonal = !!lv && lv.type !== "annual";
    const hasContent = day.type !== "work" || day.entries.length > 0;
    const locked = isLockedDay(day);
    const mins = lv ? (lvPersonal ? 0 : lockedDayMins()) : dayMinutes(day);
    const daySplit = splitMinutes(mins, satRates(day, i));
    const sorted = [...day.entries].sort((a, b) => a.start - b.start);
    const typeLabel = isHoliday ? `Public holiday, ${holidayName}` : LEAVE_DAY_LABELS[day.type] || (DAY_TYPES.find((t) => t.id === day.type) || DAY_TYPES[0]).label;
    const lines = [];
    if (isHoliday || day.type !== "work") lines.push([typeLabel, mins > 0 ? splitLabel(daySplit) : ""]);
    if (!locked) sorted.forEach((e) => lines.push(["Work Day", hoursOnly() || String(e.id).startsWith("xero-") ? `${fmtHours(e.end - e.start - legacyAutoBreak(day))} hrs` : `${fmtTime(e.start)} to ${fmtTime(e.end)}`]));
    if (!locked && breakOf(day) > 0) lines.push(["Unpaid Break", `${day.breakMins} min`]);
    let action = null;
    if (isDraft && !isHoliday && !(lv || day.leaveNote)) {
      const openDay = () => day.type === "work" && sorted.length > 0 ? onEditEntry(i, sorted[0]) : onAddTime(i);
      const aria = `${hasContent ? "Edit" : "Add time on"} ${fmtDay(date)}`;
      const icon = hasContent ? "PencilLine" : "Plus";
      if (!isApprentice) action = lbdIconBtn(icon, aria, openDay);
      else action = jsx(PhoneDayPick, { aria: `Entry type for ${fmtDay(date)}`, onPick: (id) => {
        if (id === "work") openDay();
        else onPickDayType(i, id);
      }, children: lbdIconBtn(icon, aria, () => {}) });
    }
    days.push({ key: i, date, name: DOW_FULL[date.getDay()], sub: day.leaveNote ? day.leaveNote : lv ? `${lv.type === "annual" ? "Annual leave" : lv.type === "personal" ? "Personal leave" : String(lv.typeName || "Leave")} ${lv.status === "approved" ? "approved" : "requested"}` : hasContent ? (locked ? "Standard day" : "") : isHoliday ? "" : "No time yet", hours: lvPersonal ? null : fmtHours(mins), lines, action });
    if (i === 4) totals.push(totalsOf(periodSplit(period, 0, 5), "Weekday Totals"));
    else if (i === 5 && hasContent) totals.push(totalsOf(periodSplit(period, 5, 6), "Saturday Totals"));
  });
  const stamp = period.submittedAt ? new Date(period.submittedAt) : null;
  const doneTitle = period.approval === "pending" ? "Timesheet Submitted" : sent ? "Timesheet Approved" : "Timesheet Submitted";
  const doneLines = [
    period.approval === "pending" && "It goes to Xero once it is approved.",
    period.approval === "sent" && period.xeroStatus === "DRAFT" && "Sent to Xero as a draft.",
    period.approval === "sent" && period.xeroStatus === "SALARIED" && "On an annual salary, so nothing goes to Xero.",
    period.autoLeave && "Submitted automatically from approved annual leave.",
    stamp && `${DOW_FULL[stamp.getDay()]}, ${fmtDMY(stamp)} at ${to12(stamp.getHours()).h12}:${String(stamp.getMinutes()).padStart(2, "0")} ${to12(stamp.getHours()).ampm.toUpperCase()}`
  ].filter(Boolean);
  const popup = !confirmSubmit ? null : lbdDialog({ title: "Submit Timesheet", icon: iconLibrary("ClipboardCheck"), lines: "You are about to submit your timesheet. You can not edit it once you have submitted.", onCancel: () => setConfirmSubmit(false), okLabel: "Confirm", onOk: () => { setConfirmSubmit(false); onSubmit(); } });
  return jsx(PhoneWeek, {
    frame,
    title: "Current Timesheet",
    range: weekRange(monday),
    total: fmtHours(total),
    status,
    days,
    totals,
    notes: [submitError, saveFailed ? "This week could not be saved just now. Keep the app open and check your signal, it will try again on your next change." : ""],
    submit: isDraft ? { onSubmit: () => setConfirmSubmit(true), disabled: total <= 0 || submitBusy } : null,
    done: isDraft ? null : { title: doneTitle, lines: doneLines },
    popup,
    onBack,
    scroll: { top: scroll.key === period.key ? scroll.top : 0, onScroll: (top) => Object.assign(scroll, { key: period.key, top }) }
  });
}

// A SPINNING WHEEL OF CHOICES. Scroll it and the choice in the middle band is the one picked; tap a choice to bring it to the middle. A looping wheel goes round without an end. The height of a choice is read from the page, so it is the one field height.
function PhoneWheel({ items, selected, onPick, label, loop = false }) {
  const ref = useRef(null);
  const REPEAT = loop ? 9 : 1;
  const mid = Math.floor(REPEAT / 2);
  const baseIdx = Math.max(0, items.findIndex((i) => i.value === selected));
  const list = loop ? Array.from({ length: items.length * REPEAT }, (_, n) => items[n % items.length]) : items;
  const settled = useRef(mid * items.length + baseIdx);
  const itemH = () => ref.current.querySelector(".lbdp-wheel-item").offsetHeight;
  const scrollToIndex = (n, behavior = "auto") => ref.current && ref.current.scrollTo({ top: n * itemH(), behavior });
  useEffect(() => { scrollToIndex(settled.current); }, []);
  const onScroll = (e) => {
    const n = Math.min(list.length - 1, Math.max(0, Math.round(e.currentTarget.scrollTop / itemH())));
    settled.current = n;
    if (list[n].value !== selected) onPick(list[n].value);
    if (loop && Math.abs(n - mid * items.length) >= items.length * mid) {
      const back = mid * items.length + (n % items.length + items.length) % items.length;
      settled.current = back;
      scrollToIndex(back);
    }
  };
  return jsxs("div", { ref, className: "lbdp-wheel", "aria-label": label, onScroll, children: [
    jsx("div", { className: "lbdp-wheel-pad" }),
    ...list.map((it, n) => jsx("button", { type: "button", className: "lbdp-wheel-item" + (it.value === selected ? " on" : ""), onClick: () => { settled.current = n; scrollToIndex(n, "smooth"); onPick(it.value); }, children: it.label }, n)),
    jsx("div", { className: "lbdp-wheel-pad" })
  ] });
}

const WHEEL_MINUTES = Array.from({ length: 60 }, (_, i) => ({ value: i, label: String(i).padStart(2, "0") }));
const WHEEL_TENS = [0, 10, 20, 30, 40, 50].map((v) => ({ value: v, label: String(v).padStart(2, "0") }));
const WHEEL_HOURS12 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((v) => ({ value: v, label: String(v).padStart(2, "0") }));
const WHEEL_HOURS = Array.from({ length: 17 }, (_, i) => ({ value: i, label: String(i) }));
const WHEEL_AMPM = [{ value: "am", label: "AM" }, { value: "pm", label: "PM" }];

// The wheels sit side by side on a band that marks the choice in the middle.
function phoneWheels(wheels) {
  return jsxs("div", { className: "lbdp-wheels", children: [jsx("div", { className: "lbdp-wheel-band", "aria-hidden": "true" }), ...wheels] });
}

// A time of day on three wheels: hour, minutes, AM or PM. The hour crossing 12 turns AM to PM and back.
function PhoneTimePicker({ value, onChange }) {
  const h24 = (Math.floor(value / 60) % 24 + 24) % 24;
  const m = value % 60;
  const { h12, ampm } = to12(h24);
  const set = (newH12, newAmpm, newM) => onChange(((newH12 % 12) + (newAmpm === "pm" ? 12 : 0)) * 60 + newM);
  const onHour = (newH12) => {
    const crossed = (h12 === 12 && newH12 === 1) || (h12 === 1 && newH12 === 12);
    set(newH12, crossed ? (ampm === "am" ? "pm" : "am") : ampm, m);
  };
  return phoneWheels([
    jsx(PhoneWheel, { label: "Hour", items: WHEEL_HOURS12, selected: h12, onPick: onHour, loop: true }, "h"),
    jsx(PhoneWheel, { label: "Minutes", items: WHEEL_MINUTES, selected: m, onPick: (v) => set(h12, ampm, v), loop: true }, "m"),
    jsx(PhoneWheel, { label: "AM or PM", items: WHEEL_AMPM, selected: ampm, onPick: (v) => set(h12, v, m) }, "a")
  ]);
}

// ADD TIME and EDIT TIME. One day: the start and finish times on wheels, or for staff who type the hours they worked, the hours and minutes. The core keeps the draft and the saving. An apprentice can switch the day to another type here.
function PhoneEntry({ frame, draft, setDraft, date, isApprentice, onBack, onDone, onPickType }) {
  const clerical = hoursOnly();
  const mins = draft.end - draft.start;
  const valid = mins > 0;
  const total = Math.max(0, mins);
  const setDur = (h, m) => setDraft({ ...draft, end: draft.start + h * 60 + m });
  useEffect(() => { if (clerical && !draft.id && draft.end - draft.start !== 480) setDraft({ ...draft, end: draft.start + 480 }); }, []);
  const labelled = (label, child) => jsxs("label", { className: "lbdp-fieldbox", children: [jsx("span", { className: "lbdp-fieldlabel", children: label }), child] });
  const reveal = (open, child) => jsx("div", { className: "lbdp-reveal" + (open ? " open" : ""), children: jsx("div", { "aria-hidden": !open, children: child }) });
  const timeField = (label, key) => {
    const open = draft.field === key;
    return jsxs("div", { className: "lbdp-fieldbox", children: [
      jsx("span", { className: "lbdp-fieldlabel", children: label }),
      jsxs("button", { type: "button", className: "lbdp-field lbdp-timebtn" + (open ? " on" : ""), "aria-label": label, "aria-expanded": open, onClick: () => setDraft({ ...draft, field: open ? null : key }), children: [jsx("span", { children: fmtTime(draft[key]) }), jsx(iconLibrary("Clock"), { className: "sx-icon" })] }),
      reveal(open, jsx(PhoneTimePicker, { value: draft[key], onChange: (v) => setDraft({ ...draft, [key]: v }) }))
    ] });
  };
  const typeField = !isApprentice ? null : labelled("Day Type", jsxs("span", { className: "lbdp-selectbox", children: [
    jsx("select", { className: "lbdp-field", "aria-label": "Day type", value: "work", onChange: (e) => { if (e.target.value !== "work") onPickType(e.target.value); }, children: DAY_TYPES.map((t) => jsx("option", { value: t.id, children: t.label }, t.id)) }),
    jsx(iconLibrary("ChevronDown"), { className: "sx-icon" })
  ] }));
  const hoursWheels = phoneWheels([
    jsxs("div", { className: "lbdp-wheelbox", children: [jsx(PhoneWheel, { label: "Hours", items: WHEEL_HOURS, selected: Math.floor(total / 60), onPick: (h) => setDur(h, total % 60) }), jsx("span", { className: "lbdp-wheel-cap", "aria-hidden": "true", children: "HOURS" })] }, "h"),
    jsxs("div", { className: "lbdp-wheelbox", children: [jsx(PhoneWheel, { label: "Minutes", items: WHEEL_TENS, selected: (Math.round((total % 60) / 10) * 10) % 60, onPick: (m) => setDur(Math.floor(total / 60), m), loop: true }), jsx("span", { className: "lbdp-wheel-cap", "aria-hidden": "true", children: "MINS" })] }, "m")
  ]);
  return jsx(PhoneScreen, { title: draft.id ? "Edit Time" : "Add Time", frame, accent: "bumblebee", footerId: "profile", children: [
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": DOW_FULL[date.getDay()], children: [
      phoneHead("CalendarDays", DOW_FULL[date.getDay()], lbdIconBtn("ChevronLeft", "Back", onBack)),
      jsx("div", { className: "lbd-rows", children: jsxs("div", { className: "lbd-row", children: [lbdDateTile(date), jsx("span", { className: "lbd-row-text", children: jsx("span", { children: fmtDMY(date) }) })] }) })
    ] }, "day"),
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": clerical ? "Hours Worked" : "Start and Finish", children: [
      phoneHead("Clock", clerical ? "Hours Worked" : "Start and Finish"),
      jsx("div", { className: "lbdp-form", children: clerical ? [typeField, hoursWheels] : [typeField, timeField("Start Time", "start"), timeField("Finish Time", "end")] })
    ] }, "time"),
    valid ? null : lbdErr(clerical ? "Add some time for the day." : "Invalid time. Finish must be after start.", "invalid"),
    jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Save", onDone, !valid) }, "save")
  ] });
}

// THE LEAVE SCREENS. Leave (the balance, a card for each kind of leave) and Request Leave (new or edit). Both are drawn here from the core's leave data, and the saving stays in the core.
const leaveRange = (l) => l.from === l.to ? fmtDMY(parseISO(l.from)) : `${fmtDMY(parseISO(l.from))} to ${fmtDMY(parseISO(l.to))}`;
// Leave is paid on the pay day of the week it ends in.
const leavePaid = (l, now) => payDay(mondayOf(parseISO(l.to))) <= now;
const leaveDayCount = (l) => { const n = leaveDays(l).length; return `[${n} ${n === 1 ? "day" : "days"}]`; };

// props: frame, leave (the person's leave), declined, balance, loaded, error, notice ("edit" or "cancel" when a request has just gone to the office), onDismissNotice, onBack, onRequest, onEdit(leave), onCancel(leave)
function PhoneLeave({ frame, leave, declined, balance, loaded, error, notice, onDismissNotice, onBack, onRequest, onEdit, onCancel }) {
  const [confirm, setConfirm] = useState(null);
  const now = new Date();
  const annualHours = balance && typeof balance.annualHours === "number" ? balance.annualHours : null;
  const dayHours = balance && balance.dayHours > 0 ? Math.round(balance.dayHours * 100) / 100 : 8;
  const byFrom = (a, b) => a.from < b.from ? -1 : a.from > b.from ? 1 : 0;
  const approved = leave.filter((l) => l.status === "approved");
  const pending = leave.filter((l) => l.status === "pending").sort(byFrom);
  const comingUp = approved.filter((l) => !leavePaid(l, now)).sort(byFrom);
  const history = approved.filter((l) => leavePaid(l, now)).sort((a, b) => byFrom(b, a));
  // One leave row: the date tile, the kind of leave, the dates and days, a coloured status word and a note, with Edit and Cancel at the right while the leave can still be changed.
  const leaveRow = (l, tag, status, note) => {
    const canChange = !l.cancelRequested && !l.editRequested && (l.status === "pending" || l.status === "approved" && !leavePaid(l, now) && l.from > todayISO());
    const last = l.cancelRequested ? "Cancellation Requested" : l.editRequested ? "Edit Requested" : note;
    return jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
      lbdDateTile(l.from),
      jsxs("span", { className: "lbd-row-text", children: [
        jsx("span", { children: leaveLabel(l) }),
        jsx("span", { children: `${leaveRange(l)} ${leaveDayCount(l)}` }),
        tag ? jsx("span", { className: "lbdp-status", style: { "--status": statusColour(status) }, children: tag }) : null,
        last ? jsx("span", { children: last }) : null
      ] }),
      canChange ? jsxs("span", { className: "lbd-row-tools", children: [lbdIconBtn("PencilLine", `Edit ${leaveLabel(l)}`, () => onEdit(l)), lbdIconBtn("X", `Cancel ${leaveLabel(l)}`, () => setConfirm(l))] }) : null
    ] }) }, l.id);
  };
  const noteRow = (text) => jsx("div", { className: "lbd-rows", children: jsx("div", { className: "lbd-row", children: jsx("span", { className: "lbd-row-text", children: jsx("span", { children: text }) }) }) });
  const listCard = (icon, title, items, tag, status, empty) => jsxs("section", { className: "surface lbd-blank-card", "aria-label": title, children: [
    phoneHead(icon, title),
    items.length === 0 ? noteRow(empty) : jsx("div", { className: "lbd-rows", children: items.map((l) => leaveRow(l, tag, status)) })
  ] }, title);
  const popup = confirm ? lbdDialog({
    title: "Cancel Leave Request",
    icon: iconLibrary("X"),
    lines: [leaveRange(confirm), confirm.status === "pending" ? "This leave request is pending. Please confirm you wish to cancel this leave request." : "This leave is approved. Please confirm you wish to cancel your original leave request."],
    onCancel: () => setConfirm(null),
    okLabel: "Confirm",
    onOk: () => { onCancel(confirm); setConfirm(null); }
  }) : notice ? lbdDialog({
    title: "Request Sent",
    icon: iconLibrary("CircleCheck"),
    lines: notice === "edit" ? "Your leave change request has been sent to the office." : "Your leave cancellation request has been sent to the office.",
    okLabel: "Close",
    onOk: onDismissNotice
  }) : null;
  return jsx(PhoneScreen, { title: "Leave", frame, accent: "bumblebee", footerId: "profile", popup, children: [
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Annual Leave", children: [
      phoneHead("Leave", "Annual Leave", lbdIconBtn("ChevronLeft", "Back", onBack)),
      jsx("div", { className: "lbd-rows", children: jsxs("div", { className: "lbd-row", children: [
        jsxs("span", { className: "lbd-row-text", children: [
          jsx("span", { children: "Your Balance" }),
          jsx("span", { children: annualHours === null ? (loaded ? "No balance yet" : "Reading balance") : `${Math.round(annualHours / dayHours * 10) / 10} days at ${dayHours} hours a day` })
        ] }),
        annualHours === null ? null : jsx("span", { className: "lbd-row-note", children: `${fmtHours(annualHours * 60)} hrs` })
      ] }) }),
      lbdErr(error, "error")
    ] }, "balance"),
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Request Leave", children: [
      phoneHead("CalendarDays", "Request Leave", lbdIconBtn("Plus", "Request Leave", onRequest))
    ] }, "request"),
    listCard("Hourglass", "Pending Leave", pending, "Pending", "submitted", "No pending leave yet"),
    listCard("CalendarCheck", "Approved Leave", comingUp, "Approved", "approved", "No approved leave yet"),
    listCard("Archive", "Leave History", history, "Processed", "processed", "No leave history yet"),
    declined.length > 0 ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Declined Leave", children: [
      phoneHead("Ban", "Declined Leave"),
      jsx("div", { className: "lbd-rows", children: declined.map((l) => leaveRow({ ...l, status: "declined" }, "Declined", "rejected", l.declineNote ? `Reason: ${l.declineNote}` : "")) })
    ] }, "declined") : null
  ] });
}

// A date field: it shows the date the way the app writes dates, and the phone's own date picker sits invisibly over it.
function PhoneDateField({ label, value, min, onChange }) {
  return jsxs("div", { className: "lbdp-fieldbox", children: [
    jsx("span", { className: "lbdp-fieldlabel", children: label }),
    jsxs("span", { className: "lbdp-datebox", children: [
      jsxs("span", { className: "lbdp-field lbdp-timebtn", children: [jsx("span", { children: value ? fmtDMY(parseISO(value)) : "Select Date" }), jsx(iconLibrary("CalendarDays"), { className: "sx-icon" })] }),
      jsx("input", { type: "date", "aria-label": label, value, min, onChange: (e) => { if (e.target.value) onChange(e.target.value); } })
    ] })
  ] });
}

// props: frame, editing (the leave being changed, or none), onSubmit({ type, from, to, reason }) returning a promise, onBack
function PhoneLeaveRequest({ frame, editing, onSubmit, onBack }) {
  const [type, setType] = useState(editing && LEAVE_TYPES[editing.type] ? editing.type : "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [from, setFrom] = useState(editing ? editing.from : "");
  const [to, setTo] = useState(editing ? editing.to : "");
  const [reason, setReason] = useState("");
  // Annual leave needs two weeks' notice. Inside that, a reason is needed so the office can consider it. Personal leave always needs a reason.
  const shortNotice = !editing && type === "annual" && !!from && from < isoKeyOf(addDays(new Date(), 14));
  const personalReason = !editing && type === "personal";
  const needReason = shortNotice || personalReason;
  const ready = !!type && !!from && !!to && to >= from && (!needReason || !!reason.trim());
  const submit = () => {
    if (!ready || busy) return;
    setBusy(true);
    setErr("");
    Promise.resolve(onSubmit({ type, from, to, ...needReason ? { reason: reason.trim() } : null })).catch((e) => {
      setErr(String(e && e.message || e).slice(0, 200) || "That did not go through. Try again.");
      setBusy(false);
    });
  };
  return jsx(PhoneScreen, { title: editing ? "Edit Leave" : "Request Leave", frame, accent: "bumblebee", footerId: "profile", children: [
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Leave Details", children: [
      phoneHead("CalendarDays", "Leave Details", lbdIconBtn("ChevronLeft", "Back", onBack)),
      jsxs("div", { className: "lbdp-form", children: [
        phoneSelect({ label: "Leave Type", aria: "Leave type", value: type, placeholder: "Select Leave Type", options: XERO_LEAVE_TYPES.map((k) => [k, LEAVE_TYPES[k].label]), onChange: setType }),
        jsx(PhoneDateField, { label: "From Date", value: from, onChange: (iso) => { setFrom(iso); if (!to || to < iso) setTo(iso); } }),
        jsx(PhoneDateField, { label: "To Date", value: to, min: from || void 0, onChange: setTo })
      ] }),
      lbdErr(err, "err")
    ] }, "details"),
    needReason ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Reason for Leave", children: [
      phoneHead("FileText", "Reason for Leave"),
      jsx("p", { className: "lbdp-note", children: personalReason ? "Please provide a reason for your personal leave request." : "Annual leave requires two weeks' notice. Please provide a reason for consideration." }),
      jsx("div", { className: "lbdp-form", children: jsx("textarea", { className: "lbdp-field lbdp-textarea", "aria-label": "Reason for leave", rows: 3, maxLength: 500, value: reason, onChange: (e) => setReason(e.target.value) }) })
    ] }, "reason") : null,
    jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Submit", submit, !ready || busy) }, "submit")
  ] });
}

// REQUESTS AND RECEIPTS. Both screens are drawn here; the core keeps the requests, the saving and the Xero and SharePoint sending.
// What the first list offers, and the second list some subjects add.
const REQUEST_CHOICES = { "Fuel Card": ["Lost", "Damaged", "Stolen"], "Test and Tag": ["New", "Retag"] };
const alphabetical = (x, y) => x.localeCompare(y, "en-AU", { sensitivity: "base" });
const sortOtherLast = (list) => [...list].sort((x, y) => x === "Other" ? 1 : y === "Other" ? -1 : alphabetical(x, y));
// The word a request status shows, and the status colour it takes from the one status list.
const REQUEST_STATUS = { pending: ["Pending", "submitted"], approved: ["Approved", "approved"], declined: ["Declined", "rejected"], completed: ["Completed", "processed"] };
const requestStatus = (r) => REQUEST_STATUS[r.status] || REQUEST_STATUS.pending;
const stampText = (stamp, time) => `${fmtDMY(parseISO(stamp))}${time || stampClock(stamp) ? ` at ${time || stampClock(stamp)}` : ""}`;

// A card with one text box in it.
function phoneTextCard(icon, title, aria, value, onChange, maxLength) {
  return jsxs("section", { className: "surface lbd-blank-card", "aria-label": title, children: [
    phoneHead(icon, title),
    jsx("div", { className: "lbdp-form", children: jsx("textarea", { className: "lbdp-field lbdp-textarea", "aria-label": aria, rows: 4, maxLength, value, onChange: (e) => onChange(e.target.value) }) })
  ] }, title);
}

// The Your Uploads card: one row for each chosen photo or file, with an eye to look at it (a PDF has no picture to show) and a cross to take it out. files are { name, url }.
function phoneUploadsCard(files, onRemove) {
  return jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Your Uploads", children: [
    phoneHead("Upload", "Your Uploads"),
    jsx("div", { className: "lbd-rows", children: files.map((f, i) => jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
      jsx("span", { className: "lbd-row-text", children: jsx("span", { children: f.name }) }),
      jsxs("span", { className: "lbd-row-tools", children: [
        f.url ? lbdIconBtn("Eye", `Open ${f.name}`, () => DOC_VIEW.open && DOC_VIEW.open({ title: f.name, kind: "image", float: true, url: f.url })) : null,
        lbdIconBtn("X", `Remove ${f.name}`, () => onRemove(i))
      ] })
    ] }) }, i)) })
  ] }, "uploads");
}

// A field that opens the phone's own photo or file chooser.
function PhoneFileField({ label, text, accept, onFiles }) {
  return jsxs("div", { className: "lbdp-fieldbox", children: [
    jsx("span", { className: "lbdp-fieldlabel", children: label }),
    jsxs("span", { className: "lbdp-filebox", children: [
      jsxs("span", { className: "lbdp-field lbdp-timebtn", children: [jsx("span", { children: text }), jsx(iconLibrary("Upload"), { className: "sx-icon" })] }),
      jsx("input", { type: "file", multiple: true, accept, "aria-label": label, onChange: (e) => { onFiles(e.target.files); e.target.value = ""; } })
    ] })
  ] });
}

// props: frame, requests (every request and receipt), setRequests, fleet, staff, onBack, onSeen (the person has opened a request)
function PhoneRequests({ frame, requests, setRequests, fleet, staff, onBack, onSeen }) {
  const [subject, setSubject] = useState("");
  const [choice, setChoice] = useState("");
  const [text, setText] = useState("");
  const [photos, setPhotos] = useState([]);
  const [tools, setTools] = useState([]);
  const [sent, setSent] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [myTools, setMyTools] = useState({ status: "idle", names: [] });
  const myVehicle = (fleet || []).find((f) => fullDriverName(f.driver, staff) === SEED_USER_NAME);
  const myVehicleId = myVehicle ? myVehicle.id : "";
  // The tools on the driver's own vehicle, for a Replacement Tools request.
  useEffect(() => {
    if (subject !== "Replacement Tools") return void 0;
    if (!myVehicleId) {
      setMyTools({ status: "none", names: [] });
      return void 0;
    }
    let off = false;
    setMyTools({ status: "loading", names: [] });
    toolsGet(myVehicleId).then((d) => {
      if (!off) setMyTools({ status: "ok", names: (d.items || []).map((t) => t.item) });
    }).catch(() => {
      if (!off) setMyTools({ status: "failed", names: [] });
    });
    return () => { off = true; };
  }, [subject, myVehicleId]);
  useEffect(() => { if (openId && onSeen) onSeen(); }, [openId]);
  const mine = requests.filter((r) => r.kind === "request" && r.by === SIGNED_IN_AS).map(reqNorm);
  const patch = (id, fn) => setRequests((list) => list.map((x) => x.id === id && x.kind === "request" ? reqApply(x, fn(reqNorm(x))) : x));
  const drop = (id) => setRequests((list) => list.filter((x) => x.id !== id));
  const reset = () => {
    setSubject("");
    setChoice("");
    setText("");
    setPhotos([]);
    setTools([]);
  };
  const ready = !!subject && (subject === "Fuel Card" ? !!choice && !!text.trim() : subject === "Replacement Tools" ? tools.length > 0 && !!text.trim() : subject === "Test and Tag" ? !!choice && photos.length > 0 : !!text.trim());
  const submit = () => {
    if (!ready) return;
    setRequests((list) => [{
      id: `q${Date.now()}`,
      kind: "request",
      type: subject,
      text: text.trim(),
      photos: photos.map((x) => ({ name: x.file.name, thumb: x.thumb, view: x.view })),
      choice,
      tools,
      status: "pending",
      notes: [],
      officeAlert: false,
      driverAlert: false,
      by: SIGNED_IN_AS,
      date: nowStamp()
    }, ...list]);
    reset();
    setSent(true);
  };
  const popup = sent ? lbdDialog({ title: "Request Submitted", icon: iconLibrary("CircleCheck"), lines: "Your request has been submitted. Thank you.", okLabel: "OK", onOk: () => setSent(false) }) : null;
  const open = mine.find((r) => r.id === openId);
  if (open) return jsx(PhoneRequestDetail, { frame, r: open, actions: repairActions(open, patch, drop, null, null, false), onBack: () => setOpenId(null) });
  const requestRow = (r, onDelete) => {
    const [word, key] = requestStatus(r);
    return jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
      jsxs("button", { type: "button", className: "lbdp-rowopen", "aria-label": `Open ${r.subject || "Request"} request`, onClick: () => setOpenId(r.id), children: [
        lbdDateTile(r.date),
        jsxs("span", { className: "lbd-row-text", children: [
          jsx("span", { children: r.subject || "Request" }),
          jsx("span", { children: stampText(r.date, r.time) }),
          jsx("span", { className: "lbdp-status", style: { "--status": r.driverAlert ? "var(--accent)" : statusColour(key) }, children: r.driverAlert ? "Updated, tap to read" : word })
        ] }),
        jsx(iconLibrary("ChevronRight"), { className: "sx-icon" })
      ] }),
      onDelete ? jsx("span", { className: "lbd-row-tools", children: lbdIconBtn("Trash2", `Delete request ${r.subject || ""}`, () => onDelete(r.id)) }) : null
    ] }) }, r.id);
  };
  const listCard = (icon, title, stage, empty, onDelete) => {
    const rows = mine.filter((r) => repairStage(r) === stage);
    return jsxs("section", { className: "surface lbd-blank-card", "aria-label": title, children: [
      phoneHead(icon, title),
      rows.length === 0 ? jsx("p", { className: "lbdp-note", children: empty }) : jsx("div", { className: "lbd-rows", children: rows.map((r) => requestRow(r, onDelete)) })
    ] }, title);
  };
  if (!subject) {
    return jsx(PhoneScreen, { title: "Requests", frame, footerId: "home", popup, children: [
      jsxs("section", { className: "surface lbd-blank-card", "aria-label": "New Request", children: [
        phoneHead("MessagesSquare", "New Request", lbdIconBtn("ChevronLeft", "Back", onBack)),
        jsx("div", { className: "lbdp-form", children: phoneSelect({ label: "What Do You Need", aria: "Request subject", value: "", placeholder: "Select an Option", options: sortOtherLast(REQUEST_SUBJECTS).map((x) => [x, x]), onChange: (v) => { setSubject(v); setChoice(""); setTools([]); } }) })
      ] }, "new"),
      listCard("Hourglass", "Pending Requests", "pending", "No pending requests yet"),
      listCard("CircleCheck", "Approved Requests", "approved", "No approved requests yet"),
      listCard("Archive", "Request History", "history", "No history yet", drop)
    ] });
  }
  const toolRows = myTools.status !== "ok" || !myTools.names.length
    ? jsx("p", { className: "lbdp-note", children: myTools.status === "loading" ? "Reading your tools" : myTools.status === "none" ? "No vehicle is assigned to you." : myTools.status === "failed" ? "Could not read your tools." : "No tools listed." })
    : jsx("div", { className: "lbd-rows", children: [...myTools.names].sort(alphabetical).map((t) => jsx("div", { className: "lbd-item", children: jsxs("button", { type: "button", className: "lbd-row", role: "checkbox", "aria-checked": tools.includes(t), "aria-label": t, onClick: () => setTools((list) => list.includes(t) ? list.filter((x) => x !== t) : [...list, t]), children: [
      jsx("span", { className: "lbd-row-text", children: jsx("span", { children: t }) }),
      jsx("span", { className: "xchk" + (tools.includes(t) ? " on" : ""), "aria-hidden": "true", children: tools.includes(t) ? jsx(iconLibrary("Check"), { className: "sx-icon" }) : null })
    ] }) }, t)) });
  return jsx(PhoneScreen, { title: "New Request", frame, footerId: "home", popup, children: [
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": subject, children: [
      phoneHead("MessagesSquare", subject, lbdIconBtn("ChevronLeft", "Back", reset)),
      REQUEST_CHOICES[subject] || subject === "Test and Tag" ? jsxs("div", { className: "lbdp-form", children: [
        REQUEST_CHOICES[subject] ? phoneSelect({ label: subject === "Fuel Card" ? "Replacement Type" : "Type", aria: subject === "Fuel Card" ? "Replacement type" : "Re-tag type", value: choice, placeholder: "Select an Option", options: sortOtherLast(REQUEST_CHOICES[subject]).map((x) => [x, x]), onChange: setChoice }) : null,
        subject === "Test and Tag" ? jsxs("div", { className: "lbdp-fieldbox", children: [
          jsx("span", { className: "lbdp-fieldlabel", children: "Photo or File" }),
          jsxs("button", { type: "button", className: "lbdp-field lbdp-timebtn", "aria-label": "Add a photo", onClick: () => pickPhotos((results) => setPhotos((list) => [...list, ...results])), children: [jsx("span", { children: photos.length ? "Add More Photos" : "Take Photo or Choose File" }), jsx(iconLibrary("Upload"), { className: "sx-icon" })] })
        ] }) : null
      ] }) : null
    ] }, "subject"),
    subject === "Replacement Tools" ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Tools Needed", children: [phoneHead("Archive", "Tools Needed"), toolRows] }, "tools") : null,
    subject === "Test and Tag" ? null : phoneTextCard("FileText", subject === "Fuel Card" ? "What Happened" : subject === "Replacement Tools" ? "Reason" : "Description", "Request details", text, setText),
    subject === "Test and Tag" && photos.length ? phoneUploadsCard(photos.map((x) => ({ name: x.file.name, url: x.view || x.thumb })), (i) => setPhotos((list) => list.filter((_, idx) => idx !== i))) : null,
    jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Submit", submit, !ready) }, "submit")
  ] });
}

// One request opened: its status and details, the office's notes, and a reply once the office has written. props: frame, r (the request, read through reqNorm), actions (from repairActions), onBack
function PhoneRequestDetail({ frame, r: r0, actions, onBack }) {
  const r = repairNorm(r0);
  const [reply, setReply] = useState("");
  const [word, key] = requestStatus(r);
  useEffect(() => { if (r0.driverAlert) actions.onSeen("driver"); }, [r0.id]);
  const canReply = (r.status === "approved" || r.status === "pending") && r.notes.some((n) => n.role === "office");
  const sendReply = () => {
    if (!reply.trim()) return;
    actions.onNote("driver", reply.trim(), []);
    setReply("");
  };
  return jsx(PhoneScreen, { title: "Request Details", frame, footerId: "home", children: [
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": r.subject || "Request", children: [
      phoneHead("MessagesSquare", r.subject || "Request", lbdIconBtn("ChevronLeft", "Back", onBack)),
      jsx("div", { className: "lbd-rows", children: jsxs("div", { className: "lbd-row", children: [
        jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: "Status" }), jsx("span", { children: `Requested by ${preferredFull(r.by)} on ${stampText(r.date, r.time)}` })] }),
        jsx("span", { className: "lbd-row-note lbdp-status", style: { "--status": statusColour(key) }, children: word })
      ] }) }),
      jsx("p", { className: "lbdp-detail", children: r.text }),
      r.status === "completed" && r.doneDate ? jsx("p", { className: "lbdp-note", children: `Completed on ${fmtDMY(parseISO(r.doneDate))}` }) : null
    ] }, "details"),
    r.photos && r.photos.length ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Photos", children: [
      phoneHead("Upload", "Photos"),
      jsx("div", { className: "lbd-rows", children: r.photos.map((p, i) => {
        const name = p.name || "Photo";
        const url = p.view || p.thumb;
        return jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
          jsx("span", { className: "lbd-row-text", children: jsx("span", { children: name }) }),
          url ? jsx("span", { className: "lbd-row-tools", children: lbdIconBtn("Eye", `Open ${name}`, () => DOC_VIEW.open && DOC_VIEW.open({ title: name, kind: "image", float: true, url })) }) : null
        ] }) }, `${name}-${i}`);
      }) })
    ] }, "photos") : null,
    r.notes.length ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Request Notes", children: [
      phoneHead("FileText", "Request Notes"),
      jsx("div", { className: "lbd-rows", children: r.notes.map((n) => jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbdp-notebody", children: [
        jsx("span", { className: "lbdp-notehead", children: `${n.role === "office" ? "Office" : preferredFull(n.by)}, ${stampText(n.date, n.time)}` }),
        jsx("p", { className: "lbdp-detail", children: n.text })
      ] }) }, n.id)) })
    ] }, "notes") : null,
    canReply ? phoneTextCard("MessagesSquare", "Reply to the Office", "Reply to the office", reply, setReply) : null,
    canReply ? jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Send Reply", sendReply, !reply.trim()) }, "reply") : null
  ] });
}

// A receipt in the history: the date, what it is, who sent it and when, an eye for each file, and Resend to Xero for the office. A declined receipt opens to show why.
function PhoneReceiptRow({ r }) {
  const [err, setErr] = useState("");
  const [resend, setResend] = useState("");
  const [why, setWhy] = useState(false);
  const hasWhy = r.status === "declined" && !!r.declineNote;
  const canResend = !!hasAccess("Access1") && !VIEW_AS && r.receiptType === "reimbursement" && r.status === "paid";
  const doResend = async () => {
    setResend("busy");
    setErr("");
    try { await receiptSendXeroAll(r.itemId); setResend("done"); } catch (e) { setResend(""); setErr(e.message || "That did not go to Xero."); }
  };
  const time = (receiptShownName(r).match(/\d{1,2}:\d{2}/) || [""])[0];
  const title = r.receiptType === "company" ? "Company Receipt" : String(r.id || "").startsWith("inc-") ? "Incentive Reimbursement" : "Reimbursement";
  const lines = [
    jsx("span", { children: title }),
    jsx("span", { children: `${preferredFull(r.by)}${time ? ` at ${time}` : ""}` }),
    r.status === "declined" ? jsx("span", { className: "lbdp-status", style: { "--status": statusColour("rejected") }, children: "Declined" }) : null
  ];
  return jsxs("div", { className: "lbd-item", children: [
    jsxs("div", { className: "lbd-row", children: [
      hasWhy
        ? jsxs("button", { type: "button", className: "lbdp-rowopen", "aria-expanded": why, onClick: () => setWhy(!why), children: [lbdDateTile(r.date), jsx("span", { className: "lbd-row-text", children: lines })] })
        : jsxs("div", { className: "lbdp-rowopen", children: [lbdDateTile(r.date), jsx("span", { className: "lbd-row-text", children: lines })] }),
      jsxs("span", { className: "lbd-row-tools", children: [
        ...rcEyes(r, (i, aria) => lbdIconBtn("Eye", aria, () => { setErr(""); openReceipt(r, i).catch((e) => setErr(e.message || "That could not be opened.")); })),
        canResend ? lbdIconBtn("RefreshCw", "Resend to Xero", () => resend !== "busy" && doResend()) : null
      ] })
    ] }),
    why && hasWhy ? jsx("p", { className: "lbdp-note", children: `Why it was declined: ${r.declineNote}` }) : null,
    resend === "done" && !r.xero ? jsx("p", { className: "lbdp-note", children: "Sent to Xero again. Checking Xero." }) : null,
    r.xero === "missing" ? lbdErr("Not seen in Xero. Press send to try again.", "xero") : null,
    lbdErr(err, "err")
  ] });
}

// props: frame, requests (every request and receipt), onSubmit(record) keeps the new receipt, onBack
function PhoneReceipts({ frame, requests, onSubmit, onBack }) {
  const { files, take, dropOne, clear } = useReceiptFiles();
  const [kind, setKind] = useState("");
  const [note, setNote] = useState("");
  const [ask, setAsk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const mine = requests.filter((r) => r.kind === "receipt" && r.by === SIGNED_IN_AS);
  const ready = files.length > 0 && !!kind;
  const types = [hasAccess("Access2") ? ["company", "Company Receipt"] : null, ["reimbursement", "Reimbursement"]].filter(Boolean);
  const send = async () => {
    setAsk(false);
    setBusy(true);
    setMsg("");
    try {
      onSubmit(await buildReceiptRecord(files, kind, kind === "reimbursement" && note.trim() ? { text: note.trim().slice(0, 300) } : {}));
      clear();
      setKind("");
      setNote("");
    } catch (e) {
      setMsg(e.message || "That did not go through. Try again.");
    } finally {
      setBusy(false);
    }
  };
  const popup = ask ? lbdDialog({
    title: "Send Receipt",
    icon: iconLibrary("Receipt"),
    lines: kind === "company" ? "You are about to send this receipt to Xero as a bill." : "You are about to send this receipt to the office to be reimbursed.",
    onCancel: () => setAsk(false),
    okLabel: "Send",
    onOk: send
  }) : null;
  const groups = lbdMonthGroups(mine, (r) => r.date);
  return jsx(PhoneScreen, { title: "Receipts", frame, footerId: "home", popup, children: [
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Add a Receipt", children: [
      phoneHead("Receipt", "Add a Receipt", lbdIconBtn("ChevronLeft", "Back", onBack)),
      jsxs("div", { className: "lbdp-form", children: [
        phoneSelect({ label: "Receipt Type", aria: "Receipt type", value: kind, placeholder: types.length > 1 ? "Company Receipt or Reimbursement" : "Choose Receipt Type", options: types, onChange: setKind }),
        jsx(PhoneFileField, { label: "Photo or File", text: files.length ? "Add More Photos" : "Take Photo or Choose File", accept: "image/*,application/pdf", onFiles: (list) => { take(list); setMsg(""); } })
      ] }),
      lbdErr(msg, "msg")
    ] }, "add"),
    files.length ? phoneUploadsCard(files.map((x) => ({ name: x.file.name, url: x.url })), dropOne) : null,
    files.length && kind === "reimbursement" ? phoneTextCard("FileText", "Optional Notes", "Notes for the office", note, setNote, 300) : null,
    jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Submit", () => { if (ready && !busy) setAsk(true); }, !ready || busy) }, "submit"),
    groups.length === 0 ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Receipt History", children: [phoneHead("Archive", "Receipt History"), jsx("p", { className: "lbdp-note", children: "No receipts yet" })] }, "none") : groups.map((g) => jsxs("section", { className: "surface lbd-blank-card", "aria-label": g.label, children: [
      phoneHead("Archive", g.label),
      jsx("div", { className: "lbd-rows", children: g.rows.map((r) => jsx(PhoneReceiptRow, { r }, r.id)) })
    ] }, g.key))
  ] });
}

Object.assign(RSV, { BusinessPhone, PhoneTimesheets, PhoneXeroSheet, PhonePeriod, PhoneEntry, PhoneLeave, PhoneLeaveRequest, PhoneRequests, PhoneReceipts });
