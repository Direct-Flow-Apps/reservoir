// business-phone
// Reservoir Business phone: its own file, built to its own JS file (BusinessPhone-date-vN.js) that the core loads when Reservoir opens on a phone, and when Phone is picked in the More menu of the dashboard top bar. Phones only: tablets and iPads open the dashboards. The phone's top bar, header bar, footer menu and every phone screen live here and nowhere else. It draws no styles of its own: every style comes from lbd-phone.css. The core only supplies the shared functions (session, calendar, hub, icons).
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { addrCase, fmtDayLong, isPlumbingAward, useLiveTick, ANNUAL_LEAVE_DAYS_PER_YEAR, MON_FULL, PERSONAL_LEAVE_DAYS_PER_YEAR, expiryTag, fmtMoney, nextPayday, probationEnd, incCard, incentiveDate, incentiveDone, incentiveFirst, INCENTIVE_DAYS, loadMyIncentives, sendIncentiveReceipt, LbdCalendar, LbdCompany, LbdHub, LbdNotifications, LbdSignOutButton, RSV, UPDATE_STATE, UvGauge, WeirEnvelope, WxArt, iconLibrary, jsx, jsxs, lbdDateTile, lbdErr, lbdIconBtn, lbdMainBtn, lbdSubhead, statusColour, statusLabel, useLbdUpdateState, useLocalWeather, uvWord, wxKind, mapsHref, workerApi, DAY_TYPES, DOW_FULL, OVERTIME_OFF, STATUS, addDays, breakOf, dayMinutes, effectiveStatus, fmtDMY, fmtDay, fmtHours, fmtTime, hoursOnly, isLockedDay, isoDate, isoKeyOf, keyOf, lbdDialog, leaveApi, leaveOnDay, leaveRateName, legacyAutoBreak, lockedDayMins, mondayOf, parseISO, parseKey, payDay, periodMinutes, periodSplit, timesheetHoliday, satRates, splitLabel, splitMinutes, timesheetApi, leaveLabel, leaveDays, LEAVE_TYPES, XERO_LEAVE_TYPES, todayISO, to12, xeroChipStatus, xeroDayHours, xeroHours, DOC_VIEW, REQUEST_SUBJECTS, SEED_USER_NAME, SIGNED_IN_AS, VIEW_AS, buildReceiptRecord, fullDriverName, hasAccess, lbdMonthGroups, nowStamp, openReceipt, pickPhotos, preferredFull, rcEyes, receiptSendXeroAll, receiptShownName, repairActions, repairNorm, repairStage, reqApply, reqNorm, stampClock, toolsGet, useReceiptFiles, DRIVER_TOOLS, NOT_RECORDED, PPE_ITEMS_UI, PPE_SIZE_NAMES, REPAIR_KINDS, REPORT_SUBJECTS, fleetLabel, lbdCancelBtn, ppeCall, ppeStageText, repairDuplicate, repairIsDriver, repairStatusText, sameDriver, sortTeamTools, teamToolsList, toolOrder, toolsSave } from "./sinajee-Core.jsx";

// THE TOP BAR. The Reservoir mark and name on the left. On the right: the update button (purple when a newer core is live, one tap updates the app), the notifications bell with its unread count, and the Hub button. The mark takes the person home only when it is given somewhere to go (the Phone screen opened from the dashboard menu on a computer); on a phone it stays where it is.
function PhoneTopBar({ title, accent, bell, onHome }) {
  const updateWaiting = useLbdUpdateState(null, "").core;
  const unread = bell && bell.unreadCount || 0;
  const icon = (name) => jsx(iconLibrary(name), { className: "sx-icon" });
  return jsxs("header", { className: "lbd-topbar", children: [
    jsx("div", { className: "lbd-top-art", "aria-hidden": "true", children: jsx("span", { className: "lbdp-swoosh" + (accent ? " lbdp-accent-" + accent : "") }) }),
    jsxs("div", { className: "lbd-top-group", children: [
      jsx("button", { type: "button", className: "lbd-top-logo", onClick: onHome, "aria-label": "Home", children: jsx(iconLibrary("Reservoir Business Logo"), { className: "lbd-top-mark" }) }),
      jsx("p", { className: "lbd-top-brand", children: "Reservoir" }),
      title ? jsx("h1", { className: "lbd-top-title", children: title }) : null,
      jsxs("div", { className: "lbd-top-actions", children: [
        jsx("button", { type: "button", className: "lbd-top-btn lbd-top-updates" + (updateWaiting ? " wait" : ""), disabled: !updateWaiting, onClick: () => UPDATE_STATE.reload(), "aria-label": updateWaiting ? "Update waiting, tap to update" : "Up to date", children: icon("updates") }),
        jsxs("button", { type: "button", className: "lbd-top-btn", onClick: () => bell && bell.onBell && bell.onBell(), "aria-label": unread > 0 ? `Notifications, ${unread} waiting` : "Notifications", children: [icon("bell"), unread > 0 ? jsx("span", { className: "lbd-top-badge", children: unread > 9 ? "9+" : unread }) : null] }),
        jsx(LbdSignOutButton, {})
      ] }),
    ] }),
    jsxs("div", { className: "lbd-top-alerts", "aria-hidden": "true", children: [
      jsx("div", { children: unread > 0 ? jsx("span", { className: "bell" }) : null }, "b")
    ] })
  ] });
}

// PHONE TEMPLATE. The starting point for every phone screen, in the Little Black Dress style and nothing else, the way the Dashboard Template is for the computer: the top bar and the footer (both locked in place), and between them the screen body, which holds the header bar with the screen name and the cards and is the only part that scrolls (the On-Site screen has only the footer, and no header bar either). There is no menu bar on the phone: the footer is the menu. The screen holds none of the old Reservoir look: no sign out button, no white footer card, no patterned ground. A screen is built by handing it a title and its cards.
function PhoneTemplate({ title, bell, onHome, footer, accent, onsite, popup, children }) {
  return jsxs("div", { className: "lbdp", children: [
    onsite ? null : jsx("div", { className: "lbdp-fixed", children: jsx(PhoneTopBar, { title, accent, bell, onHome }) }),
    jsx("div", { className: "lbdp-body", children: jsxs("main", { className: "lbdp-main" + (accent ? " lbdp-accent-" + accent : ""), children: [jsx("div", { className: "lbdp-cards", children })] }) }),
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

// THE PROFILE SCREEN. One card of four tiles (Profile, Contract, Payslips, Records), the one you are on lit, and under it one card that takes the rest of the screen and shows what is behind that tile. Everything comes from the core as props.profile.
const PROFILE_TILES = [["profile", "Profile", "PersonBoundingBox"], ["contract", "Contract", "FileSignature"], ["payslips", "Payslips", "FileText"], ["records", "Records", "Archive"]];
const PROFILE_SENT = "Your changes have gone through to the office for processing.";
// Values kept in capitals, and values that bring up the number keyboard.
const PROFILE_UPPER = ["polo", "jumper", "jacket", "whiteCard", "usi", "leavePlus", "wwccNo", "driverNo", "truckClass", "truckNo", "forkliftNo", "excavatorNo", "plumbRegNo"];
const PROFILE_NUMERIC = ["driverNo", "truckNo", "forkliftNo", "excavatorNo", "plumbRegNo", "bsb", "accountNumber", "emMobile", "mobile", "superMember"];
const shownDate = (iso) => iso ? fmtDMY(parseISO(iso)) : "";
// A section is { id, title, icon, rows, edit }. A row is { label, key or get, kind (call, map, mail, copy), expiry }. An edit field is { key, label, date, type }; a section with direct saves on the spot, one with card saves through the card route, any other goes to the office as a change request.
const PROFILE_SECTIONS = [
  { id: "personal", title: "Personal Details", icon: "UserRound",
    rows: [{ label: "Name", get: (d) => d.fullName || d.name }, { label: "Preferred Name", key: "preferredName" }, { label: "Date Of Birth", get: (d) => d.dob ? fmtDayLong(parseISO(d.dob)) : "" }, { label: "Zodiac", get: (d) => d.dob ? RSV.starSign(parseISO(d.dob)) : "" }, { label: "Generation", get: (d) => d.dob ? RSV.generationShort(parseISO(d.dob).getFullYear()) : "" }, { flips: "age" }, { label: "Home Address", key: "address", kind: "map" }, { label: "Mobile Number", key: "mobile", kind: "call" }, { label: "Personal Email", key: "personalEmail", kind: "mail" }],
    edit: [{ key: "preferredName", label: "Preferred Name" }, { key: "birthTime", label: "Time Of Birth", direct: true, time: true, clearable: true, needs: "dob" }, { key: "address", label: "Home Address", address: true }, { key: "mobile", label: "Mobile Number" }, { key: "personalEmail", label: "Personal Email", type: "email" }] },
  { id: "bank", title: "Bank Details", icon: "Landmark",
    rows: [{ label: "Account Name", key: "accountName" }, { label: "BSB", key: "bsb", kind: "copy" }, { label: "Account Number", key: "accountNumber", kind: "copy" }],
    edit: [{ key: "accountName", label: "Account Name" }, { key: "bsb", label: "BSB" }, { key: "accountNumber", label: "Account Number" }],
    valid: (dr, d) => {
      const bsb = String(dr.bsb || "").replace(/\D/g, ""), num = String(dr.accountNumber || "").replace(/\D/g, "");
      return ["accountName", "bsb", "accountNumber"].some((k) => String(dr[k] || "").trim() !== String(d[k] || "")) && bsb.length === 6 && num.length >= 6 && num.length <= 9 && String(dr.accountName || "").trim() !== "";
    } },
  { id: "leaveplus", title: "LeavePlus", icon: "Leave", show: (d) => isPlumbingAward(d.classification),
    rows: [{ label: "LeavePlus", key: "leavePlus", kind: "copy" }], edit: [] },
  { id: "super", title: "Superannuation", icon: "Coins",
    rows: [{ label: "Fund Name", key: "superFund" }, { label: "Member Number", key: "superMember", kind: "copy" }, { label: "USI", key: "superUsi", kind: "copy" }],
    edit: [{ key: "superFund", label: "Fund Name" }, { key: "superMember", label: "Member Number" }, { key: "superUsi", label: "USI" }],
    valid: (dr, d) => ["superFund", "superMember", "superUsi"].some((k) => String(dr[k] || "").trim() !== String(d[k] || "").trim()) && ["superFund", "superMember", "superUsi"].every((k) => String(dr[k] || "").trim() !== "") },
  { id: "emergency", title: "Emergency Contact", icon: "Phone",
    rows: [{ label: "Name", key: "emName" }, { label: "Relationship", key: "emRelationship" }, { label: "Phone Number", key: "emMobile", kind: "call" }, { label: "Email", key: "emEmail", kind: "mail" }],
    edit: [{ key: "emName", label: "Name" }, { key: "emRelationship", label: "Relationship" }, { key: "emMobile", label: "Phone Number" }, { key: "emEmail", label: "Email", type: "email" }] },
  { id: "work", title: "Work Details", icon: "Mail",
    rows: [{ label: "Work Email", key: "email", kind: "mail" }], edit: [] },
  { id: "uniform", title: "Uniform Sizes", icon: "UserRoundCog",
    rows: [{ label: "Polo", key: "polo" }, { label: "Jumper", key: "jumper" }, { label: "Jacket/Vest", key: "jacket" }],
    edit: [{ key: "polo", label: "Polo", direct: true }, { key: "jumper", label: "Jumper", direct: true }, { key: "jacket", label: "Jacket/Vest", direct: true }] }
];
const RECORD_SECTIONS = [
  { id: "plumbReg", title: "Plumbing Registration", icon: "ClipboardCheck", card: true,
    rows: [{ label: "Plumbing Registration Number", key: "plumbRegNo", kind: "copy" }, { label: "Plumbing Registration Expiry", key: "plumbRegExpiry", date: true }],
    edit: [{ key: "plumbRegNo", label: "Plumbing Registration Number" }, { key: "plumbRegExpiry", label: "Plumbing Registration Expiry", date: true }] },
  { id: "driver", title: "Driver Licence", icon: "Car", card: true,
    rows: [{ label: "Driver Licence Number", key: "driverNo", kind: "copy" }, { label: "Driver Licence Expiry", key: "driverExpiry", date: true }],
    edit: [{ key: "driverNo", label: "Driver Licence Number" }, { key: "driverExpiry", label: "Driver Licence Expiry", date: true }] },
  { id: "truck", title: "Truck Licence", icon: "Truck", card: true,
    rows: [{ label: "Truck Licence Class", key: "truckClass" }, { label: "Truck Licence Number", key: "truckNo", kind: "copy" }, { label: "Truck Licence Expiry", key: "truckExpiry", date: true }],
    edit: [{ key: "truckClass", label: "Truck Licence Class" }, { key: "truckNo", label: "Truck Licence Number" }, { key: "truckExpiry", label: "Truck Licence Expiry", date: true }] },
  { id: "forklift", title: "Forklift Licence", icon: "Machines", card: true,
    rows: [{ label: "Forklift Licence Number", key: "forkliftNo", kind: "copy" }, { label: "Forklift Expiry", key: "forkliftExpiry", date: true }],
    edit: [{ key: "forkliftNo", label: "Forklift Licence Number" }, { key: "forkliftExpiry", label: "Forklift Expiry", date: true }] },
  { id: "excavator", title: "Excavator Licence", icon: "DoubleCog", card: true,
    rows: [{ label: "Excavator Licence Number", key: "excavatorNo", kind: "copy" }, { label: "Excavator Expiry", key: "excavatorExpiry", date: true }],
    edit: [{ key: "excavatorNo", label: "Excavator Licence Number" }, { key: "excavatorExpiry", label: "Excavator Expiry", date: true }] },
  { id: "numbers", title: "White Card", icon: "FileText",
    rows: [{ label: "White Card", key: "whiteCard", kind: "copy" }], edit: [{ key: "whiteCard", label: "White Card" }] },
  { id: "wwcc", title: "Working With Children", icon: "ShieldTick",
    rows: [{ label: "Card Number", key: "wwccNo", kind: "copy" }, { label: "Expiry", key: "wwccExpiry", date: true }],
    edit: [{ key: "wwccNo", label: "Card Number" }, { key: "wwccExpiry", label: "Expiry", date: true }] },
  { id: "tickets", title: "First Aid And CPR", icon: "FirstAid",
    rows: [{ label: "First Aid Expiry", key: "firstAidExpiry", date: true }, { label: "CPR Expiry", key: "cprExpiry", date: true }],
    edit: [{ key: "firstAidExpiry", label: "First Aid Expiry", date: true }, { key: "cprExpiry", label: "CPR Expiry", date: true }] },
  { id: "usi", title: "Unique Student Identifier", icon: "BookOpen",
    rows: [{ label: "USI", key: "usi", kind: "copy" }], edit: [{ key: "usi", label: "USI" }] },
  { id: "training", title: "Additional Training", icon: "BookOpen",
    rows: (d) => (d.training || []).filter((t) => t && t.name).map((t) => ({ label: t.name, get: () => [t.completed ? `Completed ${shownDate(t.completed)}` : "", t.expiry ? `Expires ${shownDate(t.expiry)}` : ""].filter(Boolean).join(", "), expiry: t.expiry })),
    edit: [{ key: "trainName", label: "Training Name" }, { key: "trainCompleted", label: "Date Completed", date: true }, { key: "trainExpiry", label: "Expiry (If Any)", date: true }],
    valid: (dr) => !!(dr.trainName || "").trim() && !!dr.trainCompleted,
    build: (dr, d) => ({ training: [...d.training || [], { name: dr.trainName.trim(), completed: dr.trainCompleted, expiry: dr.trainExpiry || "" }] }) }
];
// The age tiles only show when a date of birth is on record.
const sectionRows = (sec, d) => (typeof sec.rows === "function" ? sec.rows(d) : sec.rows).filter((r) => !r.flips || d.dob);
const sectionValue = (r, d) => r.get ? r.get(d) : r.key ? d[r.key] : "";
const sectionHasData = (sec, d) => sectionRows(sec, d).some((r) => !!(r.get ? r.get(d) : d[r.key]));

// The age tiles and the time with DFP tiles: a title over a row of flip tiles. Age is tapped round its views (years, months and days; then days, hours and minutes alive). The numbers come from the same live state the old Profile used. The sizes a row of tiles has to fit are the tile and its gaps.
const FLIP_FIT = { row: 300, gap: 4, dot: 10, tile: 45, least: 14 };
function PhoneFlips({ iso, age, birthTime, title }) {
  const f = RSV.useFlipState({ iso, age, birthTime });
  const tap = age && f.p;
  const key = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f.next(); } };
  return jsxs("div", { className: "lbd-row lbdp-flips" + (tap ? " tap" : ""), ...(tap ? { onClick: f.next, role: "button", tabIndex: 0, "aria-label": f.view === 0 ? "Age, tap for days alive" : `${f.aliveWord}, tap for the next view`, onKeyDown: key } : {}), children: [
    jsx("span", { className: "lbdp-flips-title", children: age && f.totalDays ? f.aliveWord : title }),
    f.p ? jsx("div", { className: "lbdp-flips-tiles", style: age ? { height: RSV.AGE_TILES_H } : void 0, children: f.tiles.flatMap(([v, l, k], i, all) => {
      const dotsN = Math.floor((all.length - 1) / 3);
      const long = age && f.totalDays;
      const w = long ? Math.max(FLIP_FIT.least, Math.min(FLIP_FIT.tile, Math.floor((FLIP_FIT.row - FLIP_FIT.gap * (all.length - 1) - dotsN * FLIP_FIT.dot) / all.length))) : FLIP_FIT.tile;
      const out = [jsx(RSV.FlipTile, { value: v, label: l, digit: long, w, labelClass: "lbdp-flip-label" }, k || l)];
      // Days, hours and minutes alive are long numbers: a grey dot sits where a comma would go, every three digits from the right.
      if (long && i < all.length - 1 && (all.length - 1 - i) % 3 === 0) out.push(jsx("div", { className: "lbdp-flip-dot", "aria-hidden": "true" }, `dot${i}`));
      return out;
    }) }) : jsx("span", { children: NOT_RECORDED })
  ] });
}

// Time of birth on the same wheels as the timesheet times. It is optional: until one is chosen the age stays at years, months and days.
function PhoneBirthTime({ label, value, onChange }) {
  const [open, setOpen] = useState(false);
  const mins = /^\d{2}:\d{2}$/.test(value) ? Number(value.slice(0, 2)) * 60 + Number(value.slice(3, 5)) : 720;
  const toValue = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  return jsxs("div", { className: "lbdp-fieldbox", children: [
    jsx("span", { className: "lbdp-fieldlabel", children: label }),
    jsxs("button", { type: "button", className: "lbdp-field lbdp-timebtn" + (open ? " on" : ""), "aria-label": label, "aria-expanded": open, onClick: () => setOpen(!open), children: [jsx("span", { children: value ? fmtTime(mins) : "Select Time" }), jsx(iconLibrary("Clock"), { className: "sx-icon" })] }),
    jsx("div", { className: "lbdp-reveal" + (open ? " open" : ""), children: jsxs("div", { "aria-hidden": !open, children: [
      jsx(PhoneTimePicker, { value: mins, onChange: (m) => onChange(toValue(m)) }),
      phoneButtons([{ label: value ? "Clear" : "Use This Time", onClick: () => onChange(value ? "" : toValue(mins)) }])
    ] }) })
  ] });
}

// The home address, checked against the Australian address list as it is typed. A match is picked from the list under the field.
function PhoneAddressField({ label, value, onChange }) {
  const [picked, setPicked] = useState(null);
  const [touched, setTouched] = useState(false);
  const [options, setOptions] = useState([]);
  const [failed, setFailed] = useState(false);
  const reqId = useRef(0);
  useEffect(() => {
    if (!touched) return void 0;
    const q = value.trim();
    if (q.length < 3 || q === picked) { setOptions([]); return void 0; }
    const id = ++reqId.current;
    const timer = setTimeout(() => {
      workerApi(`/api/address?q=${encodeURIComponent(q.slice(0, 50))}`).then((data) => {
        if (id !== reqId.current) return;
        setOptions((data.options || []).filter(Boolean).map(addrCase));
        setFailed(false);
      }).catch(() => { if (id === reqId.current) { setOptions([]); setFailed(true); } });
    }, 300);
    return () => clearTimeout(timer);
  }, [value, touched, picked]);
  const verified = picked !== null && value === picked;
  const hint = verified ? "Verified Australian address" : touched && value.trim() && failed ? "Could not reach the address service. You can still type it in." : touched && value.trim().length >= 3 && !options.length ? "No match yet. Pick a suggestion to verify it." : "";
  return jsxs("div", { className: "lbdp-fieldbox", children: [
    jsx("span", { className: "lbdp-fieldlabel", children: label }),
    jsx("input", { className: "lbdp-field", "aria-label": label, autoComplete: "off", placeholder: "Street address, suburb", value, onChange: (e) => { setTouched(true); onChange(e.target.value); } }),
    options.length ? jsx("div", { className: "lbd-rows lbdp-suggest", children: options.map((o) => jsx("button", { type: "button", className: "lbd-row", onClick: () => { setPicked(o); onChange(o); setOptions([]); }, children: jsx("span", { className: "lbd-row-text", children: jsx("span", { children: o }) }) }, o)) }) : null,
    hint ? jsx("p", { className: "lbdp-note", children: hint }) : null
  ] });
}

// One detail row: the value over its label, with the call, map, mail or copy button at the right, and the expiry warning when a date is close or past.
function ProfileRow({ r, d }) {
  const [copied, setCopied] = useState(false);
  let v = sectionValue(r, d);
  if (r.date && v) v = shownDate(v);
  const raw = r.get ? "" : d[r.key];
  const note = r.date ? expiryTag(d[r.key]) : r.expiry ? expiryTag(r.expiry) : null;
  const tool = (icon, label, fn) => lbdIconBtn(icon, label, fn);
  const href = r.kind === "map" ? mapsHref(v) : r.kind === "call" ? `tel:${String(v).replace(/[^0-9+]/g, "")}` : r.kind === "mail" ? `mailto:${v}` : "";
  const copy = () => { try { navigator.clipboard && navigator.clipboard.writeText(v); } catch (e) {} setCopied(true); setTimeout(() => setCopied(false), 1500); };
  return jsxs("div", { className: "lbd-row", children: [
    jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: copied ? "Copied" : v || NOT_RECORDED }), jsx("span", { children: r.label })] }),
    note ? jsx("span", { className: "lbd-row-note lbdp-status", style: { "--status": "var(--lbd-critical-red)" }, children: note }) : null,
    v && (href || r.kind === "copy") ? jsxs("span", { className: "lbd-row-tools", children: [
      href ? tool(r.kind === "map" ? "MapPin" : r.kind === "call" ? "Phone" : "Mail", r.kind === "map" ? `Open ${r.label} in maps` : r.kind === "call" ? `Call ${r.label}` : `Email ${r.label}`, () => { if (/^https?:/.test(href)) window.open(href, "_blank", "noreferrer"); else window.location.href = href; }) : null,
      r.kind === "copy" || r.kind === "call" ? tool("Copy", `Copy ${r.label}`, copy) : null
    ] }) : null
  ] });
}

// The Profile tile and the Records tile: sections of detail rows, each with a pencil that turns its rows into fields.
function ProfileSections({ sections, p, empties }) {
  const d = p.details;
  const [editing, setEditing] = useState("");
  const [draft, setDraft] = useState({});
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const pending = (sec) => (p.requests || []).some((r) => r.kind === "detailschange" && r.by === SIGNED_IN_AS && r.section === sec.id && r.status === "new");
  const start = (sec) => { const dr = {}; fieldsOf(sec).forEach((f) => { dr[f.key] = sec.build ? "" : d[f.key] || ""; }); setDraft(dr); setErr(""); setEditing(sec.id); };
  const fieldsOf = (sec) => sec.edit.filter((f) => !f.needs || d[f.needs]);
  const changed = (sec) => fieldsOf(sec).filter((f) => (draft[f.key] || "").trim() !== (d[f.key] || "") && ((draft[f.key] || "").trim() !== "" || f.clearable));
  const ready = (sec) => sec.valid ? sec.valid(draft, d) : changed(sec).length > 0;
  // Fields marked direct (time of birth, uniform sizes) are saved on the spot; anything else in the section goes to the office as a change request, and a card section saves through the card route.
  const send = (sec) => {
    if (!ready(sec) || busy) return;
    setBusy(true); setErr("");
    const fin = (e) => { setBusy(false); if (e) setErr(`Could not save. ${String(e && e.message || e).slice(0, 160)}`); else setEditing(""); };
    const all = changed(sec);
    const direct = p.onSaveDirect ? all.filter((f) => f.direct) : [];
    const rest = all.filter((f) => !direct.includes(f));
    const valuesOf = (list) => { const v = {}; list.forEach((f) => { v[f.key] = draft[f.key].trim(); }); return v; };
    const submitRest = () => {
      const values = valuesOf(rest);
      if (sec.card) return Promise.resolve(p.onSaveCard({ card: sec.id, values }));
      const fields = rest.map((f) => ({ key: f.key, label: f.label, from: f.date ? shownDate(d[f.key]) || NOT_RECORDED : d[f.key] || NOT_RECORDED, to: f.date ? shownDate(draft[f.key].trim()) : draft[f.key].trim() }));
      return Promise.resolve(p.onSubmit({ id: `d${Date.now()}`, kind: "detailschange", type: "Details Change", section: sec.id, sectionTitle: sec.title, fields, values: sec.build ? sec.build(draft, d) : values, text: fields.map((f) => `${f.label}: ${f.to}`).join(". "), status: "new", by: SIGNED_IN_AS, date: nowStamp() }));
    };
    const first = direct.length ? Promise.resolve(p.onSaveDirect(valuesOf(direct))) : Promise.resolve();
    first.then(() => rest.length ? submitRest() : null).then(() => fin(), fin);
  };
  const setField = (f, v) => setDraft({ ...draft, [f.key]: v });
  const field = (sec, f) => f.date ? jsx(PhoneDateField, { label: f.label, value: draft[f.key] || "", onChange: (iso) => setField(f, iso) }, f.key)
    : f.time ? jsx(PhoneBirthTime, { label: f.label, value: draft[f.key] || "", onChange: (v) => setField(f, v) }, f.key)
    : f.address ? jsx(PhoneAddressField, { label: f.label, value: draft[f.key] || "", onChange: (v) => setField(f, v) }, f.key)
    : jsxs("label", { className: "lbdp-fieldbox", children: [jsx("span", { className: "lbdp-fieldlabel", children: f.label }), jsx("input", { className: "lbdp-field", "aria-label": f.label, type: f.type || "text", inputMode: PROFILE_NUMERIC.includes(f.key) ? "numeric" : void 0, value: draft[f.key] || "", onChange: (e) => setField(f, PROFILE_UPPER.includes(f.key) ? e.target.value.toUpperCase() : e.target.value) })] }, f.key);
  const pencil = (sec, label) => editing === "" && !pending(sec) && fieldsOf(sec).length > 0 ? lbdIconBtn(sec.build ? "Plus" : "PencilLine", label || `Edit ${sec.title}`, () => start(sec)) : null;
  const head = (sec, tool) => jsxs("h3", { className: "xh3", children: [jsx(iconLibrary(sec.icon), { className: "xhi" }), sec.title, tool ? jsx("span", { className: "xhb lbdp-sub-tools", children: tool }) : null] });
  const live = sections.filter((sec) => !sec.show || sec.show(d));
  const shownSecs = live.filter((sec) => !empties || sectionHasData(sec, d) || editing === sec.id);
  const addSecs = empties ? live.filter((sec) => !sectionHasData(sec, d) && editing !== sec.id) : [];
  const body = shownSecs.map((sec) => jsxs(Fragment, { children: [
    head(sec, pencil(sec)),
    pending(sec) && editing !== sec.id ? jsx("p", { className: "lbdp-note", children: PROFILE_SENT }) : null,
    editing === sec.id ? jsxs(Fragment, { children: [
      jsx("div", { className: "lbdp-form", children: fieldsOf(sec).map((f) => field(sec, f)) }),
      lbdErr(err, "err"),
      phoneButtons([{ label: "Cancel", onClick: () => setEditing(""), disabled: busy }, { label: busy ? "Saving" : sec.card ? "Save" : "Submit", onClick: () => send(sec), disabled: !ready(sec) || busy }])
    ] }) : jsx("div", { className: "lbd-rows", children: (sectionRows(sec, d).length ? sectionRows(sec, d) : [{ label: sec.title, get: () => "" }]).map((r) => r.flips ? jsx(PhoneFlips, { iso: d.dob, age: true, birthTime: d.birthTime || "", title: "Age" }, r.flips) : jsx(ProfileRow, { r, d }, r.label)) })
  ] }, sec.id));
  const adds = addSecs.length && editing === "" ? [
    jsxs("h3", { className: "xh3", children: [jsx(iconLibrary("Plus"), { className: "xhi" }), "Add Details"] }, "addh"),
    jsx("div", { className: "lbd-rows", children: addSecs.map((sec) => jsx("button", { type: "button", className: "lbd-row", disabled: pending(sec), onClick: () => start(sec), children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: sec.title }) }), jsx(iconLibrary("Plus"), { className: "sx-icon" })] }, sec.id)) }, "addrows")
  ] : [];
  return [...body, ...adds];
}

// The Contract tile, the old Employment Contract screen in the same order: the signed documents, the job and its dates with the time with DFP, the pay rates, the award and the leave.
function ProfileContract({ p }) {
  const [docs, setDocs] = useState([]);
  const [open, setOpen] = useState(null);
  const tick = useLiveTick();
  useEffect(() => {
    let alive = true;
    workerApi("/api/staffdocs/me").then((r) => { if (alive) setDocs(r.docs || []); }).catch(() => {});
    return () => { alive = false; };
  }, [tick]);
  const d = p.contract, pay = p.pay;
  const end = probationEnd(d.commenced);
  const slots = Object.values(RSV.EMPLOYMENT_DOC_SLOTS);
  const row = (label, value, extra) => jsxs("div", { className: "lbd-row", children: [jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: value || NOT_RECORDED }), jsx("span", { children: label })] }), extra || null] }, label);
  const eye = (doc, label) => jsx("span", { className: "lbd-row-tools", children: lbdIconBtn("Eye", `Open ${label}`, () => setOpen({ id: doc.id, title: label })) });
  const award = pay && pay.classification ? RSV.awardLinkFor(pay.classification) : null;
  const cells = RSV.contractRateCells(pay);
  const head = (icon, text) => jsxs("h3", { className: "xh3", children: [jsx(iconLibrary(icon), { className: "xhi" }), text] });
  return [
    open ? jsx(RSV.StaffDocFloat, { id: open.id, title: open.title, onClose: () => setOpen(null) }, "doc") : null,
    head("FileSignature", "Signed Documents"),
    jsxs("div", { className: "lbd-rows", children: [
      ...RSV.EMPLOYMENT_DOCUMENTS.map((label) => {
        const doc = docs.filter((x) => x.slot === RSV.EMPLOYMENT_DOC_SLOTS[label])[0];
        return row(label, doc ? RSV.isoShown(doc.docDate) || "On File" : "", doc ? eye(doc, label) : null);
      }),
      ...docs.filter((x) => !slots.includes(x.slot)).map((x) => row(x.label || x.name || "Document", RSV.isoShown(x.docDate) || "On File", eye(x, x.label || x.name || "Document"))),
      ...RSV.MY_DOCUMENTS.notices.map((x) => row("Formal Notice", x.name))
    ] }, "r1"),
    head("briefcase", "Employment Details"),
    jsxs("div", { className: "lbd-rows", children: [
      row("Job Title", d.title),
      row("Employment Basis", d.employmentBasis),
      row("Date Commenced", shownDate(d.commenced)),
      row(end && todayISO() > end ? "Probation Completed" : "Probation Completion Date", shownDate(end)),
      jsx(PhoneFlips, { iso: d.commenced || "", title: "Time with DFP" }, "tenure")
    ] }, "r2"),
    head("Wallet", "Pay Rates"),
    jsx("div", { className: "lbd-rows", children: cells.map((c) => row(c.label, c.value)) }, "r3"),
    pay && (pay.classification || pay.hasOvertime) ? jsxs(Fragment, { children: [
      head("FileText", "Award And Allowances"),
      jsxs("div", { className: "lbd-rows", children: [
        pay.classification ? row("Award", pay.classification, award ? jsx("span", { className: "lbd-row-tools", children: lbdIconBtn("external", "Open the award", () => window.open(award.url, "_blank", "noopener")) }) : null) : null,
        pay.hasOvertime ? row("Allowances", "Eligible allowances are included in your hourly pay.") : null
      ] })
    ] }, "r4") : null,
    p.hasLeave ? jsxs(Fragment, { children: [
      head("Leave", "Leave Entitlements"),
      jsxs("div", { className: "lbd-rows", children: [row("Annual Leave", `${ANNUAL_LEAVE_DAYS_PER_YEAR} days a year`), row("Personal Leave", `${PERSONAL_LEAVE_DAYS_PER_YEAR} days a year`)] })
    ] }, "r5") : null
  ];
}

// The Payslips tile: the pay days, each financial year's totals, then every payslip by the month it was paid. Tapping a payslip opens it.
function ProfilePayslips({ p }) {
  const [state, setState] = useState({ status: "loading", slips: [], fy: [], why: "" });
  const [openSlip, setOpenSlip] = useState(null);
  const [openFy, setOpenFy] = useState("");
  useEffect(() => {
    let alive = true;
    workerApi("/api/xero/payslips").then((data) => {
      if (!alive) return;
      if (data && data.found) setState({ status: "ok", slips: (data.slips || []).map((x) => ({ id: x.id, start: parseISO(x.start), end: parseISO(x.end), paid: parseISO(x.paid), net: x.net, filed: x.filed !== false })), fy: Array.isArray(data.fyStats) ? data.fyStats : [], why: "" });
      else setState({ status: "failed", slips: [], fy: [], why: data && data.reason || "No matching Xero record" });
    }).catch((e) => { if (alive) setState({ status: "failed", slips: [], fy: [], why: String(e && e.message || e).slice(0, 200) }); });
    return () => { alive = false; };
  }, []);
  if (state.status === "loading") return [jsx("p", { className: "lbdp-note", children: "Loading" }, "load")];
  if (state.status !== "ok") return [lbdErr(state.why, "err")];
  const money = (n) => n === null || n === void 0 ? NOT_RECORDED : fmtMoney(n);
  const groups = [];
  const next = state.slips.filter((s) => !s.filed);
  if (next.length) groups.push({ label: "Next Pay", items: next });
  state.slips.filter((s) => s.filed).forEach((s) => {
    const label = `${MON_FULL[s.paid.getMonth()]} ${s.paid.getFullYear()}`;
    const last = groups[groups.length - 1];
    if (last && last.label === label) last.items.push(s); else groups.push({ label, items: [s] });
  });
  const nd = nextPayday();
  const fyRows = (f) => [["Gross Pay", money(f.gross)], ["Tax Withheld", money(f.tax)], ["Net Pay", money(f.net)], ["Super Paid", money(f.super)], ["Pays", String(f.runs)], ["First Paid", shownDate(f.firstPaid)], [f.closed ? "Final Paid" : "Last Paid", shownDate(f.lastPaid)], ["Total Hours Worked", Number(f.worked || 0).toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })]];
  const line = (label, value, extra, onClick) => jsxs(onClick ? "button" : "div", { type: onClick ? "button" : void 0, className: "lbd-row", onClick, children: [jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: value }), jsx("span", { children: label })] }), extra || null] }, label + value);
  return [
    openSlip ? p.payslip(openSlip, () => setOpenSlip(null)) : null,
    jsxs("h3", { className: "xh3", children: [jsx(iconLibrary("CalendarDays"), { className: "xhi" }), "Pay Days"] }, "hd"),
    jsx("div", { className: "lbd-rows", children: line("Paid every Thursday", `Next pay day ${nd.getTime() === new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()).getTime() ? "is today" : fmtDMY(nd)}`) }, "rd"),
    state.fy.length ? jsxs("h3", { className: "xh3", children: [jsx(iconLibrary("finance"), { className: "xhi" }), "Financial Years"] }, "hf") : null,
    state.fy.length ? jsx("div", { className: "lbd-rows", children: state.fy.map((f) => jsxs(Fragment, { children: [
      line("Financial Year", f.closed ? f.label : `${f.label}, So Far`, jsx(iconLibrary(openFy === f.fy ? "ChevronDown" : "ChevronRight"), { className: "sx-icon" }), () => setOpenFy(openFy === f.fy ? "" : f.fy)),
      openFy === f.fy ? fyRows(f).map(([l, v]) => line(l, v)) : null
    ] }, f.fy)) }, "rf") : null,
    ...(groups.length ? groups.flatMap((g) => [
      jsxs("h3", { className: "xh3", children: [jsx(iconLibrary("FileText"), { className: "xhi" }), g.label] }, "h" + g.label),
      jsx("div", { className: "lbd-rows", children: g.items.map((s) => line(`${s.filed ? "Paid" : "Due"} ${fmtDMY(s.paid)}, ${fmtDMY(s.start)} to ${fmtDMY(s.end)}`, `Total Pay ${money(s.net)}`, jsx(iconLibrary("ChevronRight"), { className: "sx-icon" }), () => setOpenSlip(s.id))) }, "r" + g.label)
    ]) : [jsx("p", { className: "lbdp-note", children: "No Payslips Yet" }, "none")])
  ];
}

function PhoneProfile({ p, tab, setTab }) {
  const bar = jsx("section", { className: "surface lbd-blank-card lbdp-profile-tabs", "aria-label": "Profile Sections", children: jsx("div", { className: "lbdp-tabtiles", children: PROFILE_TILES.map(([id, label, icon]) => jsxs("button", { type: "button", className: "tile tile-bumblebee" + (tab === id ? " on" : ""), "aria-current": tab === id ? "page" : void 0, "aria-label": label, onClick: () => setTab(id), children: [jsx(iconLibrary(icon), { className: "sx-icon" }), jsx("span", { children: label })] }, id)) }) });
  const content = tab === "contract" ? jsx(ProfileContract, { p }, "contract") : tab === "payslips" ? jsx(ProfilePayslips, { p }, "payslips") : tab === "records" ? jsx(ProfileSections, { sections: RECORD_SECTIONS, p, empties: true }, "records") : jsx(ProfileSections, { sections: PROFILE_SECTIONS, p }, "profile");
  const body = jsx("section", { className: "surface lbd-blank-card lbdp-scroll-card", "aria-label": PROFILE_TILES.find((t) => t[0] === tab)[1], children: content });
  return jsxs(Fragment, { children: [bar, body] });
}

function BusinessPhone({ onPick, onHome, counts, unread, onBell, hasLeave, profile, onProfileView, startView, onStarted }) {
  const bell = { unreadCount: unread, onBell };
  const wx = useLocalWeather();
  // A screen that is not the Dashboard (the Timesheets week) hands the person back to the phone app on the screen its footer icon stands for.
  const [view, setView] = useState(startView || "home");
  const [profileTab, setProfileTab] = useState("profile");
  useEffect(() => { if (onStarted) onStarted(); }, []);
  // The core fetches the staff record and the pay rates while the Profile screen is open.
  useEffect(() => { if (onProfileView) onProfileView(view === "profile"); return () => { if (onProfileView) onProfileView(false); }; }, [view]);
  // Tapping Dashboard or Calendar counts up, which gives the calendar a new key, so it opens again on today.
  const [calKey, setCalKey] = useState(0);
  const tile = ([id, label, icon], accent) => jsxs("button", { type: "button", className: "tile" + (accent ? " tile-" + accent : ""), "aria-label": counts[id] > 0 ? `${label}, ${counts[id]} waiting` : label, onClick: () => { if (id === "profile" || id === "hub") setView(id); else onPick(id); }, children: [
    jsx(iconLibrary(icon), { className: "sx-icon" }),
    PHONE_ICON_ONLY.includes(id) ? null : jsx("span", { children: label }),
    counts[id] > 0 ? jsx("span", { className: "count", children: counts[id] }) : null
  ] }, id);
  // Not tappable: the Weather card shows the suburb you are in under its heading, then today's temperature with the sky above it and the UV gauge (arc, number, word) straight on the card, the way the Today card shows the date. The sky and temperature are as tall as the gauge.
  const weather = jsxs("section", { className: "surface lbd-blank-card lbdp-half-card lbdp-weather-card", "aria-label": wx ? `Weather, ${Math.round(wx.temp)} degrees, UV ${wx.uv}, ${uvWord(wx.uv)}` : "Weather, not available", children: [
    jsxs("div", { className: "xh3", children: [jsx(iconLibrary("CloudSun"), { className: "xhi" }), "Weather"] }),
    wx && wx.place ? jsx("p", { className: "lbdp-weather-place", children: wx.place }) : null,
    jsxs("div", { className: "lbdp-weather", children: [
      jsxs("div", { className: "lbdp-weather-now", children: [wx ? jsx(WxArt, { kind: wxKind(wx.code), day: wx.day, size: 16 }) : null, jsx("span", { className: "lbdp-weather-temp", children: wx ? `${Math.round(wx.temp)}\u00b0` : "--" })] }),
      jsx("div", { className: "lbdp-weather-uv", children: jsx(UvGauge, { value: wx ? wx.uv : 0, number: wx ? String(wx.uv) : "--", word: wx ? void 0 : "UV" }) })
    ] })
  ] });
  // The four tiles beside the Weather card: PPE Bag and the DFP logo, then Test and Tag and First Aid. The DFP tile is the logo alone and opens Company Details. The Test and Tag tile is only its logo for now.
  const logoTile = jsx("button", { type: "button", className: "tile", "aria-label": "Company Details", onClick: () => setView("company"), children: jsx(iconLibrary("DFP"), {}) }, "logo");
  // The tiles on the Dashboard are loose tiles, two to a row. The left half: the Weather card, Profile and Timesheets, Leave and Incentives (Leave only shows for someone who has leave; without it its place is a blank tile), then the empty card. The Profile, Timesheets, Leave and Incentives icons are all Bumblebee.
  const blankTile = (key) => jsx("div", { className: "tile tile-blank", "aria-hidden": "true" }, key);
  const leftHalf = jsxs("div", { className: "lbdp-stack lbdp-left", children: [
    weather,
    jsx("div", { className: "lbdp-tiles", children: [tile(["profile", "Profile", "UserRound"], "bumblebee"), tile(["timesheets", "Timesheets", "Clock"], "bumblebee"), hasLeave ? tile(["leave", "Leave", "Leave"], "bumblebee") : blankTile("blank-leave"), tile(["myincentives", "Incentives", "Trophy"], "bumblebee")] }),
    jsx("div", { className: "surface lbd-blank-card lbdp-half-card lbdp-blank-card" })
  ] });
  // The right half: the four tiles beside Weather, the Today card below them, then Vehicles and Requests, The Hub and Receipts. Tapping Today opens the calendar.
  const testTagTile = jsx("button", { type: "button", className: "tile", "aria-label": "Test & Tag", title: "Test & Tag", children: jsx(iconLibrary("TestTag"), { className: "sx-icon" }) }, "testtag");
  const rightHalf = jsxs("div", { className: "lbdp-stack lbdp-right", children: [
    jsx("div", { className: "lbdp-tiles", children: [tile(["ppe", "PPE Bag", "PPEBag1"]), logoTile, testTagTile, tile(["injuryreport", "First Aid", "FirstAid"])] }),
    jsx(LbdCalendar, { todayCard: true, phone: true, onOpen: () => pick("calendar") }, calKey),
    jsx("div", { className: "lbdp-tiles", children: [tile(["vehiclereport", "Vehicles", "Car"]), tile(["makerequest", "Requests", "MessagesSquare"]), tile(["hub", "The Hub", "resources"]), tile(["receipts", "Receipts", "Receipt"])] })
  ] });
  let upper;
  if (view === "hub") upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsx(LbdHub, {}) });
  else if (view === "company") upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsx(PhoneCompany, {}) });
  else if (view === "onsite") upper = jsxs("div", { className: "lbdp-upper lbdp-onsite", children: [jsx(iconLibrary("Reservoir On-Site Logo"), { className: "lbdp-onsite-logo" }), jsx("p", { className: "lbdp-onsite-note", children: ["Something", "new", "is", "coming."].map((w, i) => jsx("span", { className: "lbdp-onsite-word", style: { "--i": i }, children: w }, w)) })] });
  else if (view === "profile") upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsx(PhoneProfile, { p: profile, tab: profileTab, setTab: setProfileTab }) });
  else if (view === "calendar") upper = jsx("div", { className: "lbdp-upper", children: jsx(LbdCalendar, { noHead: true, phone: true }, calKey) });
  else upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsxs("div", { className: "lbdp-pair lbdp-pair-dash", children: [leftHalf, rightHalf] }) });
  const pick = (id) => { if (id === "home" || id === "calendar") { setView(id); setCalKey((k) => k + 1); } else if (id === "profile" || id === "hub" || id === "onsite") setView(id); else if (id === "email") onPick("myemail"); };
  // The screen's accent colour: Profile (and Records) is Bumblebee like Team Profiles, every other screen (Dashboard, Calendar) keeps DFP Orange.
  const accent = view === "profile" ? "bumblebee" : "";
  return jsx(PhoneTemplate, { onHome, onsite: view === "onsite", title: view === "calendar" ? "Calendar" : view === "onsite" ? "" : view === "company" ? "Company Details" : view === "hub" ? "The Hub" : view === "profile" ? "Profile" : "Dashboard", accent, bell, hub: { active: view === "hub", onHub: () => pick("hub") }, footer: jsx(PhoneFooter, { accent, active: view === "home" ? "home" : view === "profile" ? "profile" : view === "calendar" ? "calendar" : "", onPick: pick }), children: [jsx(Fragment, { children: upper }, "upper")] });
}

// A SCREEN THAT THE CORE OWNS. The core keeps the data and the saving (a timesheet week, say) and draws it in the phone template here: the top bar and the footer (both locked in place), and between them the screen body, which holds the header bar with the screen name and the cards and is the only part that scrolls. frame carries what the core knows: the unread count, the bell, and what a footer icon does.
function PhoneScreen({ title, frame, accent, footerId, popup, children }) {
  return jsx(PhoneTemplate, { title, accent, popup, bell: { unreadCount: frame.unread, onBell: frame.onBell }, onHome: () => frame.onPick("home"), footer: jsx(PhoneFooter, { accent, active: footerId, onPick: frame.onPick }), children });
}

// NOTIFICATIONS: the bell on a phone. The screen is LbdNotifications in the core (Part 1, NOTIFICATIONS); this only puts it in the phone template.
function PhoneNotifications({ frame }) {
  return jsx(PhoneScreen, { title: "Notifications", frame, footerId: "home", children: jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsx(LbdNotifications, {}) }) });
}

// MY EMAIL: the Email button of the phone footer. It is Weir's mail box opened on the signed in person's own mailbox only.
function PhoneEmail({ onBack }) {
  return jsx(RSV.EmailBox, { initial: "", personalOnly: true, onBack });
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
  const periodMid = periodIn.status === "draft" ? { ...periodIn, days: periodIn.days.map((d, i) => i >= 5 ? (d.holiday ? { ...d, holiday: null } : d) : d.holiday ? d : { ...d, holiday: timesheetHoliday(isoKeyOf(addDays(parseKey(periodIn.key), i))) || null }) }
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

// A field that opens the phone's own photo or file chooser. single takes one file only.
function PhoneFileField({ label, text, accept, onFiles, single }) {
  return jsxs("div", { className: "lbdp-fieldbox", children: [
    jsx("span", { className: "lbdp-fieldlabel", children: label }),
    jsxs("span", { className: "lbdp-filebox", children: [
      jsxs("span", { className: "lbdp-field lbdp-timebtn", children: [jsx("span", { children: text }), jsx(iconLibrary("Upload"), { className: "sx-icon" })] }),
      jsx("input", { type: "file", multiple: !single, accept, "aria-label": label, onChange: (e) => { onFiles(e.target.files); e.target.value = ""; } })
    ] })
  ] });
}

// One request in a list: its date, subject, when it was asked, and its status (or "Updated, tap to read" when there is news for this person). A tap opens it, and onDelete puts a bin at the right.
function phoneRequestRow(r, flagged, onOpen, onDelete) {
  const [word, key] = requestStatus(r);
  return jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
    jsxs("button", { type: "button", className: "lbdp-rowopen", "aria-label": `Open ${r.subject || "Request"} request`, onClick: () => onOpen(r.id), children: [
      lbdDateTile(r.date),
      jsxs("span", { className: "lbd-row-text", children: [
        jsx("span", { children: r.subject || "Request" }),
        jsx("span", { children: stampText(r.date, r.time) }),
        jsx("span", { className: "lbdp-status", style: { "--status": flagged ? "var(--accent)" : statusColour(key) }, children: flagged ? "Updated, tap to read" : word })
      ] }),
      jsx(iconLibrary("ChevronRight"), { className: "sx-icon" })
    ] }),
    onDelete ? jsx("span", { className: "lbd-row-tools", children: lbdIconBtn("Trash2", `Delete request ${r.subject || ""}`, () => onDelete(r.id)) }) : null
  ] }) }, r.id);
}

// A card of requests, or its empty sentence. flagged(r) says which have news.
function phoneRequestsCard(icon, title, rows, empty, flagged, onOpen, onDelete) {
  return jsxs("section", { className: "surface lbd-blank-card", "aria-label": title, children: [
    phoneHead(icon, title),
    rows.length === 0 ? jsx("p", { className: "lbdp-note", children: empty }) : jsx("div", { className: "lbd-rows", children: rows.map((r) => phoneRequestRow(r, flagged(r), onOpen, onDelete)) })
  ] }, title);
}

// A tick row: the item, a line under its name, and the tick box at the right (or a word when it can not be ticked). Anything that belongs to the item, such as a size or a date, sits under it.
function phoneTickRow({ id, label, sub, subAccent, on, disabled, onToggle, word, extra }) {
  const text = jsxs("span", { className: "lbd-row-text", children: [
    jsx("span", { children: label }),
    sub ? jsx("span", subAccent ? { className: "lbdp-status", style: { "--status": "var(--accent)" }, children: sub } : { children: sub }) : null
  ] });
  return jsxs("div", { className: "lbd-item", children: [
    word
      ? jsxs("div", { className: "lbd-row", children: [text, jsx("span", { className: "lbd-row-note", children: word })] })
      : jsxs("button", { type: "button", className: "lbd-row", role: "checkbox", "aria-checked": !!on, "aria-label": label, disabled, onClick: onToggle, children: [text, jsx("span", { className: "xchk" + (on ? " on" : ""), "aria-hidden": "true", children: on ? jsx(iconLibrary("Check"), { className: "sx-icon" }) : null })] }),
    extra ? jsx("div", { className: "lbdp-form", children: extra }) : null
  ] }, id);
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
  const listCard = (icon, title, stage, empty, onDelete) => phoneRequestsCard(icon, title, mine.filter((r) => repairStage(r) === stage), empty, (r) => r.driverAlert, setOpenId, onDelete);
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
    : jsx("div", { className: "lbd-rows", children: [...myTools.names].sort(alphabetical).map((t) => phoneTickRow({ id: t, label: t, on: tools.includes(t), onToggle: () => setTools((list) => list.includes(t) ? list.filter((x) => x !== t) : [...list, t]) })) });
  return jsx(PhoneScreen, { title: "New Request", frame, footerId: "home", popup, children: [
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": subject, children: [
      phoneHead("MessagesSquare", subject, lbdIconBtn("ChevronLeft", "Back", reset)),
      REQUEST_CHOICES[subject] || subject === "Test and Tag" ? jsxs("div", { className: "lbdp-form", children: [
        REQUEST_CHOICES[subject] ? phoneSelect({ label: subject === "Fuel Card" ? "Replacement Type" : "Type", aria: subject === "Fuel Card" ? "Replacement type" : "Re-tag type", value: choice, placeholder: "Select an Option", options: sortOtherLast(REQUEST_CHOICES[subject]).map((x) => [x, x]), onChange: setChoice }) : null,
        subject === "Test and Tag" ? phonePhotoField(photos.length, setPhotos) : null
      ] }) : null
    ] }, "subject"),
    subject === "Replacement Tools" ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Tools Needed", children: [phoneHead("Archive", "Tools Needed"), toolRows] }, "tools") : null,
    subject === "Test and Tag" ? null : phoneTextCard("FileText", subject === "Fuel Card" ? "What Happened" : subject === "Replacement Tools" ? "Reason" : "Description", "Request details", text, setText),
    subject === "Test and Tag" && photos.length ? phoneUploadsCard(photos.map((x) => ({ name: x.file.name, url: x.view || x.thumb })), (i) => setPhotos((list) => list.filter((_, idx) => idx !== i))) : null,
    jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Submit", submit, !ready) }, "submit")
  ] });
}

// The card of photos on a request: one row for each, with an eye to look at it.
function phonePhotosCard(photos) {
  return jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Photos", children: [
    phoneHead("Upload", "Photos"),
    jsx("div", { className: "lbd-rows", children: photos.map((p, i) => {
      const name = p.name || "Photo";
      const url = p.view || p.thumb;
      return jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
        jsx("span", { className: "lbd-row-text", children: jsx("span", { children: name }) }),
        url ? jsx("span", { className: "lbd-row-tools", children: lbdIconBtn("Eye", `Open ${name}`, () => DOC_VIEW.open && DOC_VIEW.open({ title: name, kind: "image", float: true, url })) }) : null
      ] }) }, `${name}-${i}`);
    }) })
  ] }, "photos");
}

// The card of notes on a request: who wrote each, when, and what it says.
function phoneNotesCard(notes) {
  return jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Request Notes", children: [
    phoneHead("FileText", "Request Notes"),
    jsx("div", { className: "lbd-rows", children: notes.map((n) => jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbdp-notebody", children: [
      jsx("span", { className: "lbdp-notehead", children: `${n.role === "office" ? "Office" : preferredFull(n.by)}, ${stampText(n.date, n.time)}` }),
      jsx("p", { className: "lbdp-detail", children: n.text })
    ] }) }, n.id)) })
  ] }, "notes");
}

// The top card of a request opened: its subject, its status, who asked and when, and what it says. extra is a line under the status for an approval that needs more words.
function phoneDetailCard(r, onBack, extra) {
  const [word, key] = requestStatus(r);
  return jsxs("section", { className: "surface lbd-blank-card", "aria-label": r.subject || "Request", children: [
    phoneHead("MessagesSquare", r.subject || "Request", lbdIconBtn("ChevronLeft", "Back", onBack)),
    jsx("div", { className: "lbd-rows", children: jsxs("div", { className: "lbd-row", children: [
      jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: "Status" }), jsx("span", { children: `Requested by ${preferredFull(r.by)} on ${stampText(r.date, r.time)}` }), extra ? jsx("span", { children: extra }) : null] }),
      jsx("span", { className: "lbd-row-note lbdp-status", style: { "--status": statusColour(key) }, children: word })
    ] }) }),
    jsx("p", { className: "lbdp-detail", children: r.text }),
    r.status === "completed" && r.doneDate ? jsx("p", { className: "lbdp-note", children: `Completed on ${fmtDMY(parseISO(r.doneDate))}` }) : null
  ] }, "details");
}

// One request opened: its status and details, the office's notes, and a reply once the office has written. props: frame, r (the request, read through reqNorm), actions (from repairActions), onBack
function PhoneRequestDetail({ frame, r: r0, actions, onBack }) {
  const r = repairNorm(r0);
  const [reply, setReply] = useState("");
  useEffect(() => { if (r0.driverAlert) actions.onSeen("driver"); }, [r0.id]);
  const canReply = (r.status === "approved" || r.status === "pending") && r.notes.some((n) => n.role === "office");
  const sendReply = () => {
    if (!reply.trim()) return;
    actions.onNote("driver", reply.trim(), []);
    setReply("");
  };
  return jsx(PhoneScreen, { title: "Request Details", frame, footerId: "home", children: [
    phoneDetailCard(r, onBack),
    r.photos && r.photos.length ? phonePhotosCard(r.photos) : null,
    r.notes.length ? phoneNotesCard(r.notes) : null,
    canReply ? phoneTextCard("MessagesSquare", "Reply to the Office", "Reply to the office", reply, setReply) : null,
    canReply ? jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Send Reply", sendReply, !reply.trim()) }, "reply") : null
  ] });
}

// A receipt in the history: the date, what it is, who sent it and when, and an eye for each file. A declined receipt opens to show why. Sending to Xero again is done on the Finance screen only.
function PhoneReceiptRow({ r }) {
  const [err, setErr] = useState("");
  const [why, setWhy] = useState(false);
  const hasWhy = r.status === "declined" && !!r.declineNote;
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
        ...rcEyes(r, (i, aria) => lbdIconBtn("Eye", aria, () => { setErr(""); openReceipt(r, i).catch((e) => setErr(e.message || "That could not be opened.")); }))
      ] })
    ] }),
    why && hasWhy ? jsx("p", { className: "lbdp-note", children: `Why it was declined: ${r.declineNote}` }) : null,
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

// ---- VEHICLES: the list, one vehicle's page, the tools checks, a request opened, and a new request ----
const vehicleName = (f) => fleetLabel(f).replace(/\*/g, "");
const makeModel = (f) => [f.make, f.model].filter(Boolean).join(" ");

// The field that opens the phone's own photo chooser. photos is how many are chosen so far.
function phonePhotoField(count, onPhotos) {
  return jsxs("div", { className: "lbdp-fieldbox", children: [
    jsx("span", { className: "lbdp-fieldlabel", children: "Photo or File" }),
    jsxs("button", { type: "button", className: "lbdp-field lbdp-timebtn", "aria-label": "Add a photo", onClick: () => pickPhotos((results) => onPhotos((list) => [...list, ...results])), children: [jsx("span", { children: count ? "Add More Photos" : "Take Photo or Choose File" }), jsx(iconLibrary("Upload"), { className: "sx-icon" })] })
  ] });
}

// A vehicle in the list: its rego, its make and model, and who drives it.
function phoneVehicleRow(f, staff, onPick) {
  return jsx("div", { className: "lbd-item", children: jsx("div", { className: "lbd-row", children: jsxs("button", { type: "button", className: "lbdp-rowopen", "aria-label": `Open ${vehicleName(f)}`, onClick: () => onPick(f.id), children: [
    jsxs("span", { className: "lbd-row-text", children: [
      jsx("span", { children: f.rego || NOT_RECORDED }),
      jsx("span", { children: makeModel(f) }),
      jsx("span", { children: preferredFull(fullDriverName(f.driver, staff)) || "Unassigned" })
    ] }),
    jsx(iconLibrary("ChevronRight"), { className: "sx-icon" })
  ] }) }) }, f.id);
}

// props: frame, fleet, staff, onPick(vehicle id), onBack
function PhoneVehicles({ frame, fleet, staff, onPick, onBack }) {
  const vehicles = fleet.filter((f) => f.group === "Vehicles").sort((a, b) => String(a.rego || "").localeCompare(String(b.rego || "")));
  const mine = vehicles.filter((f) => sameDriver(f.driver, SEED_USER_NAME || "-", staff));
  const rest = vehicles.filter((f) => !mine.includes(f));
  const unassigned = rest.filter((f) => !fullDriverName(f.driver, staff));
  const taken = rest.filter((f) => !unassigned.includes(f));
  const listCard = (title, rows) => rows.length === 0 ? null : jsxs("section", { className: "surface lbd-blank-card", "aria-label": title, children: [
    phoneHead("Truck", title),
    jsx("div", { className: "lbd-rows", children: rows.map((f) => phoneVehicleRow(f, staff, onPick)) })
  ] }, title);
  return jsx(PhoneScreen, { title: "Vehicles", frame, footerId: "home", children: [
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "DFP Vehicles", children: [
      phoneHead("Truck", "DFP Vehicles", lbdIconBtn("ChevronLeft", "Back", onBack)),
      vehicles.length === 0 ? jsx("p", { className: "lbdp-note", children: "Nothing to show yet. If this keeps happening, close the app and sign in again." }) : null
    ] }, "top"),
    listCard("Your Vehicle", mine),
    listCard("DFP Vehicles", taken),
    listCard("Unassigned Vehicles", unassigned)
  ] });
}

// The tools every driver supplies for themselves, in the groups the office keeps them in. props: frame, onBack
function PhoneDriverTools({ frame, onBack }) {
  const [list, setList] = useState(DRIVER_TOOLS.map(([g, rows]) => [g, [...rows].sort((a, b) => toolOrder({ item: a[0] }, { item: b[0] }))]));
  useEffect(() => {
    let off = false;
    teamToolsList().then((d) => {
      if (off || !d.items || !d.items.length) return;
      const groups = [];
      sortTeamTools(d).items.forEach((t) => {
        let g = groups.find((x) => x[0] === t.group);
        if (!g) groups.push(g = [t.group, []]);
        g[1].push([t.item, t.spec || ""]);
      });
      setList(groups);
    }).catch(() => {});
    return () => { off = true; };
  }, []);
  return jsx(PhoneScreen, { title: "Driver Tools", frame, footerId: "home", children: [
    jsx("section", { className: "surface lbd-blank-card", "aria-label": "Driver Required Tools", children: phoneHead("ClipboardCheck", "Driver Required Tools", lbdIconBtn("ChevronLeft", "Back", onBack)) }, "top"),
    ...list.map(([name, rows]) => jsxs("section", { className: "surface lbd-blank-card", "aria-label": name, children: [
      phoneHead("Archive", name),
      jsx("div", { className: "lbd-rows", children: rows.map(([item, spec]) => jsx("div", { className: "lbd-item", children: jsx("div", { className: "lbd-row", children: jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: item }), spec ? jsx("span", { children: spec }) : null] }) }) }, item)) })
    ] }, name))
  ] });
}

// The tools a vehicle carries and when they were last checked. props: item (the vehicle), onCheck
function PhoneToolsCard({ item, onCheck }) {
  const [state, setState] = useState({ status: "loading", last: null });
  useEffect(() => {
    let off = false;
    toolsGet(item.id).then((d) => { if (!off) setState({ status: "ok", last: d.last }); }).catch((e) => { if (!off) setState({ status: "failed", last: null, why: e.message }); });
    return () => { off = true; };
  }, [item.id]);
  const last = state.last;
  return jsxs("section", { className: "surface lbd-blank-card", "aria-label": "DFP Provided Tools", children: [
    phoneHead("ClipboardCheck", "DFP Provided Tools", lbdIconBtn("Check", "Check tools", onCheck)),
    state.status === "failed" || last ? jsx("div", { className: "lbd-rows", children: jsx("div", { className: "lbd-row", children: state.status === "failed"
      ? jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: "Not available" }), jsx("span", { children: state.why || "Could not read the tools." })] })
      : jsxs(Fragment, { children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: "Last checked" }) }), jsx("span", { className: "lbd-row-note", children: `${fmtDMY(parseISO(last.at))}${last.by ? `, ${last.by}` : ""}` })] }) }) }) : null
  ] });
}

// Checking the tools on a vehicle: tick each one that is on board, then save. A tool already ticked at the last check shows On Board and stays. props: frame, item (the vehicle), onBack
function PhoneToolCheck({ frame, item, onBack }) {
  const [state, setState] = useState({ status: "loading", items: [] });
  const [on, setOn] = useState({});
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    let off = false;
    toolsGet(item.id).then((d) => {
      if (!off) setState({ status: "ok", last: d.last || null, items: [...(d.items || [])].sort((x, y) => String(x.item).localeCompare(String(y.item), "en-AU", { sensitivity: "base" })) });
    }).catch((e) => { if (!off) setState({ status: "failed", items: [], why: e.message }); });
    return () => { off = true; };
  }, [item.id]);
  const lastMissing = state.last && Array.isArray(state.last.missing) ? state.last.missing : null;
  const onBoard = (t) => !!lastMissing && !lastMissing.includes(t.item);
  const save = async () => {
    if (busy) return;
    setBusy(true);
    setMsg("");
    try {
      const res = await toolsSave(item.id, state.items.filter((t) => onBoard(t) || on[t.id]).map((t) => t.id), "");
      const gone = state.items.filter((t) => !onBoard(t) && !on[t.id]).map((t) => t.item);
      const last = res && res.last && Array.isArray(res.last.missing) ? res.last : { at: todayISO(), by: "", missing: gone, missingCount: gone.length };
      setState((st) => ({ ...st, last }));
    } catch (e) {
      setMsg(e.message || "That did not save. Try again.");
    }
    setBusy(false);
  };
  const groups = [];
  state.items.forEach((t) => {
    let g = groups.find((x) => x.name === t.group);
    if (!g) groups.push(g = { name: t.group, rows: [] });
    g.rows.push(t);
  });
  const doneCount = state.items.filter((t) => onBoard(t) || on[t.id]).length;
  return jsx(PhoneScreen, { title: "Tools On Board", frame, footerId: "home", children: [
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "DFP Provided Tools", children: [
      phoneHead("ClipboardCheck", "DFP Provided Tools", lbdIconBtn("ChevronLeft", "Back", onBack)),
      state.status === "loading" ? jsx("p", { className: "lbdp-note", children: "Reading the tools" }) : null,
      state.items.length ? jsx("p", { className: "lbdp-note", children: `${doneCount} of ${state.items.length} on board` }) : null,
      state.status === "failed" ? lbdErr(state.why || "Could not read the tools.", "why") : null
    ] }, "top"),
    ...groups.map((g) => jsxs("section", { className: "surface lbd-blank-card", "aria-label": g.name, children: [
      phoneHead("Archive", g.name),
      jsx("div", { className: "lbd-rows", children: g.rows.map((t) => phoneTickRow({ id: t.id, label: t.item, sub: t.spec, on: onBoard(t) || !!on[t.id], word: onBoard(t) ? "On Board" : void 0, onToggle: () => setOn((o) => ({ ...o, [t.id]: !o[t.id] })) })) })
    ] }, g.name)),
    state.status === "ok" && state.items.length ? jsx("div", { className: "lbdp-actions", children: lbdMainBtn(busy ? "Saving" : "Save", save, busy || state.items.every(onBoard)) }, "save") : null,
    lbdErr(msg, "msg")
  ] });
}

// A subject list that ends in Other, which opens a box to type a new subject in. props: label, value, onChange, subjects
function PhoneSubjectField({ label, value, onChange, subjects }) {
  const list = subjects || [];
  const [typing, setTyping] = useState(false);
  const extra = value && !typing && !list.includes(value) ? [value] : [];
  const options = [...list, ...extra].filter((n) => n !== "Other").map((n) => [n, n]);
  options.push(["Other", "Other"]);
  return jsxs(Fragment, { children: [
    phoneSelect({ label, aria: "Subject", value: typing ? "Other" : value, placeholder: "Select an Option", options, onChange: (v) => {
      if (v === "Other") { setTyping(true); onChange(""); } else { setTyping(false); onChange(v); }
    } }),
    typing ? jsxs("label", { className: "lbdp-fieldbox", children: [jsx("span", { className: "lbdp-fieldlabel", children: "New Subject" }), jsx("input", { className: "lbdp-field", "aria-label": "New subject", value, placeholder: "Type the Subject", onChange: (e) => onChange(e.target.value) })] }) : null
  ] });
}

// A row of buttons under the last card: the last is the main action, any before it are Cancel style.
function phoneButtons(list) {
  return jsxs("div", { className: "lbdp-actions", children: list.map((b, i) => i === list.length - 1 ? lbdMainBtn(b.label, b.onClick, b.disabled) : lbdCancelBtn(b.onClick, b.disabled, b.label)) }, "buttons");
}

// A vehicle request opened, for the driver, the person who asked and the office. The office (canEdit) decides it, edits it and marks it done. props: frame, r, canEdit, isDriver, actions (from repairActions), onBack
function PhoneReportDetail({ frame, r: r0, canEdit, isDriver, actions, onBack }) {
  const r = repairNorm(r0);
  const [note, setNote] = useState("");
  const [mode, setMode] = useState("");
  const [kind, setKind] = useState("");
  const [ticked, setTicked] = useState(false);
  const [editing, setEditing] = useState(false);
  const [dBy, setDBy] = useState("");
  const [dSubject, setDSubject] = useState("");
  const [aSubject, setASubject] = useState(null);
  const [dText, setDText] = useState("");
  const [dupMade, setDupMade] = useState(false);
  const [notePhotos, setNotePhotos] = useState([]);
  useEffect(() => {
    if (isDriver && r0.driverAlert) actions.onSeen("driver");
    if (canEdit && r0.officeAlert) actions.onSeen("office");
  }, [r0.id]);
  const awaiting = r.status === "completed" && r.kind === "receipt" && !r.confirmed;
  const canNote = (r.status === "approved" || r.status === "pending") && (canEdit || isDriver) && !mode && !editing;
  const asking = r.status === "pending" && canEdit;
  const startEdit = () => {
    setDBy(r.by || "");
    setDSubject(r.subject || "");
    setDText(r.text || "");
    setDupMade(false);
    setEditing(true);
  };
  const saveEdit = () => {
    actions.onEdit({ by: dBy.trim() || r.by, subject: dSubject.trim() || r.subject, text: dText });
    setEditing(false);
  };
  const sendNote = () => {
    if (!note.trim()) return;
    actions.onNote(canEdit ? "office" : "driver", note.trim(), notePhotos);
    setNote("");
    setNotePhotos([]);
  };
  const remove = { label: "Remove", onClick: () => { actions.onRemove(); onBack(); } };
  let buttons = [];
  if (editing) buttons = [{ label: "Cancel", onClick: () => setEditing(false) }, { label: "Save Changes", onClick: saveEdit }];
  else if (canEdit && r.status === "pending" && !mode) buttons = [{ label: "Decline", onClick: () => setMode("decline") }, { label: "Approve", onClick: () => setMode("approve") }];
  else if (canEdit && r.status === "pending" && mode === "decline") buttons = [{ label: "Cancel", onClick: () => setMode("") }, { label: "Confirm Decline", disabled: !note.trim(), onClick: () => { if (note.trim()) { actions.onDecline(note.trim()); onBack(); } } }];
  else if (canEdit && r.status === "pending" && mode === "approve") buttons = [{ label: "Cancel", onClick: () => setMode("") }, { label: "Confirm Approval", disabled: !kind, onClick: () => {
    if (!kind) return;
    if (aSubject !== null && aSubject.trim() && aSubject.trim() !== r.subject) actions.onEdit({ subject: aSubject.trim() });
    actions.onApprove(kind, note.trim());
    onBack();
  } }];
  else if (canEdit && r.status === "approved") buttons = [remove, { label: "Mark Completed", onClick: () => { actions.onComplete(note.trim()); onBack(); } }];
  else if (canEdit) buttons = [remove];
  if (awaiting && isDriver && !editing) buttons = [...buttons, { label: "Confirm", disabled: !ticked, onClick: () => { if (ticked) { actions.onConfirm(); onBack(); } } }];
  const approval = r.status === "approved" || awaiting ? repairStatusText(r) : "";
  const photoFiles = (list) => list.map((x) => ({ name: x.name || x.file && x.file.name || "Photo", url: x.view || x.thumb }));
  const noteHead = asking ? "Ask Before You Decide" : "Add A Note";
  return jsx(PhoneScreen, { title: "Request Details", frame, footerId: "home", children: [
    editing
      ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Edit Request", children: [
        phoneHead("PencilLine", "Edit Request", jsxs(Fragment, { children: [lbdIconBtn("Upload", "Add a photo", () => pickPhotos((results) => actions.onSetPhotos([...(r.photos || []), ...results]))), actions.onDuplicate ? lbdIconBtn("Copy", "Duplicate request", () => { actions.onDuplicate(); setDupMade(true); }) : null] })),
        jsxs("div", { className: "lbdp-form", children: [
          phoneSelect({ label: "Requested By", aria: "Requested by", value: dBy, placeholder: "Select an Option", options: [...new Set([...(actions.staffNames || []), ...(dBy ? [dBy] : [])])].map((n) => [n, n]), onChange: setDBy }),
          jsx(PhoneSubjectField, { label: "Subject", value: dSubject, onChange: setDSubject, subjects: actions.subjects }),
          jsxs("label", { className: "lbdp-fieldbox", children: [jsx("span", { className: "lbdp-fieldlabel", children: "Details" }), jsx("textarea", { className: "lbdp-field lbdp-textarea", "aria-label": "Request details", rows: 5, value: dText, onChange: (e) => setDText(e.target.value) })] })
        ] }),
        dupMade ? jsx("p", { className: "lbdp-note", children: "A copy is now waiting in Current Requests. Edit this one and the copy down to one job each." }) : null
      ] }, "edit")
      : phoneDetailCard(r, onBack, approval && approval !== requestStatus(r)[0] ? approval : ""),
    editing ? (r.photos && r.photos.length ? phoneUploadsCard(photoFiles(r.photos), (i) => actions.onSetPhotos((r.photos || []).filter((_, idx) => idx !== i))) : null) : (r.photos && r.photos.length ? phonePhotosCard(r.photos) : null),
    canEdit && !editing ? jsx("section", { className: "surface lbd-blank-card", "aria-label": "Edit Request", children: phoneHead("PencilLine", "Edit Request", lbdIconBtn("PencilLine", "Edit request", startEdit)) }, "editcard") : null,
    canEdit && !editing && r.status !== "declined" ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Job Status", children: [
      phoneHead("CircleCheck", "Job Status"),
      jsx("div", { className: "lbd-rows", children: phoneTickRow({ id: "done", label: "We have done this", on: r.status === "completed", onToggle: () => actions.onDone(r.status !== "completed") }) })
    ] }, "status") : null,
    r.notes.length ? phoneNotesCard(r.notes) : null,
    canEdit && r.status === "pending" && mode === "approve" ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Approval", children: [
      phoneHead("CircleCheck", "Approval"),
      jsxs("div", { className: "lbdp-form", children: [
        jsx(PhoneSubjectField, { label: "Confirm the Subject", value: aSubject === null ? r.subject || "" : aSubject, onChange: setASubject, subjects: actions.subjects }),
        phoneSelect({ label: "How It Happens", aria: "Approval type", value: kind, placeholder: "Select an Option", options: ["receipt", "organise"].map((k) => [k, REPAIR_KINDS[k]]), onChange: setKind })
      ] })
    ] }, "approval") : null,
    canEdit && r.status === "pending" && mode ? phoneTextCard("FileText", mode === "decline" ? "Why It Was Declined" : "Note To The Driver", mode === "decline" ? "Reason for declining (required)" : "Add a note for the driver (optional)", note, setNote) : null,
    canNote ? phoneTextCard("MessagesSquare", noteHead, canEdit ? (asking ? "Ask the driver for more information or a photo" : "Add a note for the driver") : "Add a note for the office", note, setNote) : null,
    canNote && notePhotos.length ? phoneUploadsCard(photoFiles(notePhotos), (i) => setNotePhotos((list) => list.filter((_, idx) => idx !== i))) : null,
    canNote ? jsxs("div", { className: "lbdp-actions", children: [lbdIconBtn("Upload", "Add a photo", () => pickPhotos((results) => setNotePhotos((list) => [...list, ...results]))), lbdMainBtn(asking ? "Send Note" : "Add Note", sendNote, !note.trim())] }, "note") : null,
    awaiting && isDriver ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Money Received", children: [
      phoneHead("Receipt", "Money Received"),
      jsx("div", { className: "lbd-rows", children: phoneTickRow({ id: "money", label: "I have received my reimbursement", on: ticked, onToggle: () => setTicked((v) => !v) }) })
    ] }, "money") : null,
    buttons.length ? phoneButtons(buttons) : null
  ] });
}

// One vehicle: who drives it, its details, a new request, its tools, and its requests in three cards. props: frame, fleet, setFleet, itemId, canEdit, justSubmitted, onDismissSubmitted, staff, onReport(vehicle id), onBack
function PhoneVehicleHistory({ frame, fleet, setFleet, itemId, canEdit, justSubmitted, onDismissSubmitted, staff, onReport, onBack }) {
  const f = fleet.find((x) => x.id === itemId);
  const [openId, setOpenId] = useState(null);
  const [view, setView] = useState("");
  if (!f) return null;
  const isVehicle = f.group === "Vehicles";
  const list = (f.repairs || []).map(repairNorm);
  const patch = (id, fn) => setFleet((all) => all.map((x) => x.id === itemId ? { ...x, repairs: (x.repairs || []).map((r) => r.id === id ? fn(repairNorm(r)) : r) } : x));
  const drop = (id) => setFleet((all) => all.map((x) => x.id === itemId ? { ...x, repairs: (x.repairs || []).filter((r) => r.id !== id) } : x));
  const dup = (id) => setFleet((all) => all.map((x) => {
    if (x.id !== itemId) return x;
    const src = (x.repairs || []).find((r) => r.id === id);
    return src ? { ...x, repairs: [repairDuplicate(src), ...(x.repairs || [])] } : x;
  }));
  if (view === "driver") return jsx(PhoneDriverTools, { frame, onBack: () => setView("") });
  if (view === "tools") return jsx(PhoneToolCheck, { frame, item: f, onBack: () => setView("") });
  const opened = list.find((r) => r.id === openId);
  if (opened) return jsx(PhoneReportDetail, { frame, r: opened, canEdit, isDriver: repairIsDriver(f, opened, staff), actions: repairActions(opened, patch, drop, f, staff, canEdit, dup), onBack: () => setOpenId(null) });
  const driver = fullDriverName(f.driver, staff);
  const flagged = (r) => repairIsDriver(f, r, staff) && r.driverAlert || canEdit && r.officeAlert;
  const facts = (isVehicle ? [["Year", f.year], ["Make", f.make], ["Model", f.model], ["Fuel", f.fuel]] : [["Year", f.year], ["Make", f.make], ["Model", f.model]]);
  const popup = justSubmitted ? lbdDialog({
    title: "Request Submitted",
    icon: iconLibrary("CircleCheck"),
    lines: driver && driver !== SEED_USER_NAME ? "That vehicle is assigned to another team member. Your report has gone to the office for approval, and the assigned driver will receive all further updates." : "Your request has been submitted. Thank you.",
    okLabel: "OK",
    onOk: onDismissSubmitted
  }) : null;
  const stage = (s) => list.filter((r) => repairStage(r) === s);
  return jsx(PhoneScreen, { title: vehicleName(f), frame, footerId: "home", popup, children: [
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": vehicleName(f), children: [
      phoneHead("Truck", isVehicle ? preferredFull(driver) || "Unassigned" : vehicleName(f), lbdIconBtn("ChevronLeft", "Back", onBack)),
      jsx("div", { className: "lbd-rows", children: facts.map(([label, value]) => jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: label }) }), jsx("span", { className: "lbd-row-note", children: value || "None" })] }) }, label)) })
    ] }, "vehicle"),
    jsx("section", { className: "surface lbd-blank-card", "aria-label": "New Request", children: phoneHead("MessagesSquare", "New Request", lbdIconBtn("Plus", "New request", () => onReport(itemId))) }, "new"),
    isVehicle ? jsx(PhoneToolsCard, { item: f, onCheck: () => setView("tools") }, "tools") : null,
    isVehicle && repairIsDriver(f, null, staff) ? jsx("section", { className: "surface lbd-blank-card", "aria-label": "Assigned Driver Tools", children: phoneHead("FileText", "Assigned Driver Tools", lbdIconBtn("ChevronRight", "Assigned driver tools", () => setView("driver"))) }, "drivertools") : null,
    phoneRequestsCard("Hourglass", "Pending Requests", stage("pending"), "No pending requests yet", flagged, setOpenId),
    phoneRequestsCard("CircleCheck", "Approved Requests", stage("approved"), "No approved requests yet", flagged, setOpenId),
    phoneRequestsCard("Archive", "Request History", stage("history"), "No history yet", flagged, setOpenId)
  ] });
}

// A new request on a vehicle: what needs attention, a photo if there is one, and the details. props: frame, initialItemId (the vehicle), onSubmit(vehicle id, subject, text, photos), onBack
function PhoneVehicleReport({ frame, initialItemId, onSubmit, onBack }) {
  const [subject, setSubject] = useState("");
  const [text, setText] = useState("");
  const [photos, setPhotos] = useState([]);
  const ready = !!subject && !!text.trim();
  return jsx(PhoneScreen, { title: "New Request", frame, footerId: "home", children: [
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "New Request", children: [
      phoneHead("MessagesSquare", "New Request", lbdIconBtn("ChevronLeft", "Back", onBack)),
      jsxs("div", { className: "lbdp-form", children: [
        phoneSelect({ label: "What Needs Attention", aria: "Request subject", value: subject, placeholder: "Select an Option", options: REPORT_SUBJECTS.map((x) => [x, x]), onChange: setSubject }),
        phonePhotoField(photos.length, setPhotos)
      ] })
    ] }, "subject"),
    phoneTextCard("FileText", "Further Details", "What is wrong", text, setText),
    photos.length ? phoneUploadsCard(photos.map((x) => ({ name: x.file.name, url: x.view || x.thumb })), (i) => setPhotos((list) => list.filter((_, idx) => idx !== i))) : null,
    jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Submit", () => { if (ready) onSubmit(initialItemId, subject, text.trim(), photos); }, !ready) }, "submit")
  ] });
}

// ---- PPE BAG: the handover or audit (tick what is in the bag), then orders, top ups and history ----
const ppeOpenStatus = (o) => ["requested", "approved", "provided"].includes(o.status);
const DELETE_REASONS = ["Not required", "Ordered by accident", "Sourced myself"];

// props: frame, onBack
function PhonePpe({ frame, onBack }) {
  const [data, setData] = useState(null);
  const [fail, setFail] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);
  const [ticked, setTicked] = useState({});
  const [need, setNeed] = useState({});
  const [sizes, setSizes] = useState({});
  const [expiry, setExpiry] = useState("");
  const [askDel, setAskDel] = useState(null);
  const [delReason, setDelReason] = useState("");
  const [localAck, setLocalAck] = useState(null);
  const why = (e) => String(e && e.message || e).slice(0, 160);
  const apply = (res) => {
    if (Array.isArray(res.items) && res.items.length) PPE_ITEMS_UI.splice(0, PPE_ITEMS_UI.length, ...res.items);
    setData(res);
    if (res.status === "audit") setTicked({});
    else setTicked((t) => ({ ...t, ...res.have }));
    setExpiry((e) => e || res.firstAidExpiry || "");
  };
  useEffect(() => {
    let alive = true;
    ppeCall("/api/ppe/me").then((res) => { if (alive) apply(res); }).catch((e) => { if (alive) setFail(`Could not load your PPE. ${why(e)}`); });
    return () => { alive = false; };
  }, []);
  const first = (children) => jsxs("section", { className: "surface lbd-blank-card", "aria-label": "PPE Bag", children }, "top");
  if (fail) return jsx(PhoneScreen, { title: "PPE Bag", frame, footerId: "home", children: first([phoneHead("ShieldTick", "PPE Bag", lbdIconBtn("ChevronLeft", "Back", onBack)), lbdErr(fail, "fail")]) });
  if (!data) return jsx(PhoneScreen, { title: "PPE Bag", frame, footerId: "home", children: first([phoneHead("ShieldTick", "PPE Bag", lbdIconBtn("ChevronLeft", "Back", onBack)), jsx("p", { className: "lbdp-note", children: "Loading your PPE" })]) });
  const full = data.status === "full";
  const haveMap = data.status === "audit" ? {} : data.have || {};
  const outstanding = full ? new Set(data.outstanding || []) : new Set();
  const send = async (fn) => {
    setBusy(true);
    setErr("");
    try { await fn(); } catch (e) { setErr(`That did not go through. ${why(e)}`); }
    setBusy(false);
  };
  const submitAck = () => send(async () => {
    const res = await ppeCall("/api/ppe/ack", { method: "POST", body: JSON.stringify({ ticked: PPE_ITEMS_UI.filter((x) => x.kind === "stock" && ticked[x.id]).map((x) => x.id), sizes, firstAidExpiry: expiry || "" }) });
    apply(res);
    if (!res.ackAt) setLocalAck(new Date());
  });
  const placeOrder = (items) => send(async () => {
    const res = await ppeCall("/api/ppe/orders", { method: "POST", body: JSON.stringify({ items }) });
    apply(res);
    setNeed({});
    setSizes({});
    setSent(true);
  });
  const deleteOrder = (o, reason) => send(async () => {
    apply(await ppeCall(`/api/ppe/orders/${encodeURIComponent(o.id)}`, { method: "DELETE", body: JSON.stringify({ reason }) }));
  });
  const markReceived = (o) => send(async () => {
    apply(await ppeCall(`/api/ppe/orders/${encodeURIComponent(o.id)}/status`, { method: "POST", body: JSON.stringify({ status: "received" }) }));
  });
  const expiryText = data.firstAidExpiry ? `Expires ${fmtDMY(parseISO(data.firstAidExpiry))}` : "";
  const curOrders = (data.orders || []).filter(ppeOpenStatus);
  const histOrders = (data.orders || []).filter((o) => ["received", "declined", "deleted"].includes(o.status)).slice(0, 30);
  const histDate = (o) => o.status === "deleted" ? o.deletedDate : o.status === "received" ? o.receivedDate : o.date;
  const needItems = PPE_ITEMS_UI.filter((x) => need[x.id]).map((x) => ({ id: x.id, ...x.sizes ? { size: sizes[x.id] || "" } : {} }));
  const needReady = needItems.length > 0 && needItems.every((x) => !PPE_ITEMS_UI.find((q) => q.id === x.id).sizes || x.size);
  const sizeField = (x) => phoneSelect({ label: "Size", aria: `${x.label}, size`, value: sizes[x.id] || "", placeholder: "Select Size", options: x.sizes.map((z) => [z, PPE_SIZE_NAMES[z] || z]), onChange: (v) => setSizes((z) => ({ ...z, [x.id]: v })) });
  const stamp = (d) => `${d.toLocaleDateString("en-AU", { timeZone: "Australia/Melbourne", day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, ".")} at ${d.toLocaleTimeString("en-AU", { timeZone: "Australia/Melbourne", hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase()}`;
  const ackWhen = data.ackAt ? new Date(String(data.ackAt).replace(" ", "T") + "Z") : localAck;
  const popup = askDel ? lbdDialog({
    title: "Delete Order",
    icon: iconLibrary("Trash2"),
    lines: `Why are you deleting ${askDel.text}?`,
    body: jsx("div", { className: "lbd-rows", children: DELETE_REASONS.map((x) => phoneTickRow({ id: x, label: x, on: delReason === x, onToggle: () => setDelReason(x) })) }),
    onCancel: () => setAskDel(null),
    okLabel: "Delete",
    okOff: !delReason,
    onOk: () => { const o = askDel; setAskDel(null); deleteOrder(o, delReason); }
  }) : sent ? lbdDialog({ title: "Order Sent", icon: iconLibrary("CircleCheck"), lines: "Order sent to the office.", okLabel: "OK", onOk: () => setSent(false) }) : null;
  const orderRow = (o, tools) => {
    const line = `${fmtDMY(parseISO(o.date))}. ${ppeStageText(o)}`;
    return jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
      jsxs("span", { className: "lbd-row-text", children: [
        jsx("span", { children: o.text }),
        o.status === "provided" ? jsx("span", { className: "lbdp-status", style: { "--status": "var(--accent)" }, children: line }) : jsx("span", { children: line })
      ] }),
      tools
    ] }) }, o.id);
  };
  if (!full) {
    const title = data.status === "audit" ? "PPE Bag Audit" : "PPE Bag Handover";
    return jsx(PhoneScreen, { title, frame, footerId: "home", popup, children: [
      first([
        phoneHead("ShieldTick", "Tick What You Have", lbdIconBtn("ChevronLeft", "Back", onBack)),
        jsx("p", { className: "lbdp-note", children: `${PPE_ITEMS_UI.filter((x) => haveMap[x.id]).length} of ${PPE_ITEMS_UI.length} in the bag` }),
        jsx("div", { className: "lbd-rows", children: PPE_ITEMS_UI.map((x) => phoneTickRow({
          id: x.id,
          label: x.label,
          on: !!ticked[x.id],
          disabled: !!x.sizes && !sizes[x.id] && !ticked[x.id],
          word: haveMap[x.id] ? "In The Bag" : void 0,
          onToggle: () => setTicked((t) => ({ ...t, [x.id]: !t[x.id] })),
          extra: !x.expiry && (haveMap[x.id] || !x.sizes) ? void 0 : jsxs(Fragment, { children: [haveMap[x.id] || !x.sizes ? null : sizeField(x), x.expiry ? jsx(PhoneDateField, { label: "First Aid Kit Expiry Date", value: expiry, onChange: setExpiry }) : null] })
        })) })
      ]),
      jsx("div", { className: "lbdp-actions", children: lbdMainBtn(busy ? "Saving" : "Submit", submitAck, busy || PPE_ITEMS_UI.some((x) => x.expiry) && !expiry) }, "submit"),
      lbdErr(err, "err")
    ] });
  }
  return jsx(PhoneScreen, { title: "PPE Bag", frame, footerId: "home", popup, children: [
    first([
      phoneHead("ShieldTick", "PPE Bag", lbdIconBtn("ChevronLeft", "Back", onBack)),
      jsx("div", { className: "lbd-rows", children: jsx("div", { className: "lbd-row", children: jsxs("span", { className: "lbd-row-text", children: [
        jsx("span", { children: "Full Kit Received" }),
        ackWhen ? jsx("span", { children: `Confirmed by ${data.ackBy || SIGNED_IN_AS}, ${stamp(ackWhen)}` }) : null
      ] }) }) })
    ]),
    curOrders.length > 0 ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "My Orders", children: [
      phoneHead("Archive", "My Orders"),
      jsx("p", { className: "lbdp-note", children: `${curOrders.length} on order` }),
      jsx("div", { className: "lbd-rows", children: curOrders.map((o) => orderRow(o, jsx("span", { className: "lbd-row-tools", children: o.status === "provided"
        ? jsx("button", { type: "button", className: "xchk", role: "checkbox", "aria-checked": "false", "aria-label": `${o.text}, received`, onClick: () => markReceived(o) })
        : lbdIconBtn("Trash2", `Delete ${o.text}`, () => { setDelReason(""); setAskDel(o); }) }))) })
    ] }, "orders") : null,
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Need to Replenish", children: [
      phoneHead("Plus", "Need to Replenish"),
      jsx("div", { className: "lbd-rows", children: PPE_ITEMS_UI.map((x) => phoneTickRow({
        id: x.id,
        label: x.label,
        sub: outstanding.has(x.id) ? "On order" : x.expiry && expiryText ? expiryText : void 0,
        subAccent: outstanding.has(x.id),
        on: !!need[x.id],
        disabled: outstanding.has(x.id) || !!x.sizes && !sizes[x.id],
        onToggle: () => setNeed((n) => ({ ...n, [x.id]: !n[x.id] })),
        extra: x.sizes && !outstanding.has(x.id) ? sizeField(x) : void 0
      })) })
    ] }, "replenish"),
    jsx("div", { className: "lbdp-actions", children: lbdMainBtn(busy ? "Sending" : "Submit", () => placeOrder(needItems), busy || !needReady) }, "order"),
    lbdErr(err, "err"),
    histOrders.length > 0 ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Order History", children: [
      phoneHead("Archive", "Order History"),
      jsx("div", { className: "lbd-rows", children: histOrders.map((o) => jsx("div", { className: "lbd-item", children: jsx("div", { className: "lbd-row", children: jsxs("span", { className: "lbd-row-text", children: [
        jsx("span", { children: o.text }),
        jsx("span", { children: `${fmtDMY(parseISO(histDate(o) || o.date))}. ${ppeStageText(o)}` })
      ] }) }) }, o.id)) })
    ] }, "history") : null
  ] });
}

// ---- INCENTIVES: the incentives given to this person, one opened as a card that turns over, and the receipt for it ----
const incentiveWhen = (it) => new Date(String(it.at || "").replace(" ", "T") + "Z");
const INCENTIVE_STATUS_WORD = { expired: "Expired", redeemed: "Redeemed", processing: "Receipt sent" };
const INCENTIVE_STATUS_COLOUR = { expired: "var(--muted)", redeemed: statusColour("approved"), processing: "var(--accent)" };

// One line of the back of the card: a small label over its words.
const incentiveBit = (label, text, cls) => jsxs("div", { children: [jsx("div", { className: "lbdp-inc-label", children: label }), jsx("div", { className: cls || "lbdp-inc-value", children: text })] });

// The card. The front is the artwork (TAP ME, or Redeemed or Expired over it); a tap turns it over to the details.
function IncentiveCard({ it }) {
  const [back, setBack] = useState(false);
  const art = incCard(it.design).src;
  const done = incentiveDone(it);
  return jsx("div", { className: "lbdp-inc", children: jsxs("button", { type: "button", className: "lbdp-inc-card" + (back ? " back" : ""), "aria-label": back ? "Show the front of the card" : "Turn the card over", onClick: () => setBack((b) => !b), children: [
    jsxs("div", { className: "lbdp-inc-face", children: [
      jsx("img", { className: "lbdp-inc-art", alt: "", src: art }),
      jsx("div", { className: "lbdp-inc-over" + (done ? " done" : ""), children: done ? (it.status === "expired" ? "EXPIRED" : "REDEEMED") : jsx("span", { className: "lbdp-inc-tap", children: "TAP ME" }) })
    ] }),
    jsxs("div", { className: "lbdp-inc-face reverse", children: [
      jsx("img", { className: "lbdp-inc-art", alt: "", src: art }),
      jsxs("div", { className: "lbdp-inc-sheet", children: [
        jsxs("div", { className: "lbdp-inc-pair", children: [incentiveBit("To", incentiveFirst(it.name), "lbdp-inc-name to"), incentiveBit("From", incentiveFirst(it.from), "lbdp-inc-name")] }),
        jsx("div", { className: "lbdp-inc-rule" }),
        incentiveBit("Incentive", `${String(it.kind || "")} on DFP`),
        jsx("div", { className: "lbdp-inc-rule" }),
        jsxs("div", { className: "lbdp-inc-note", children: [jsx("div", { className: "lbdp-inc-label", children: "Awarded for" }), jsx("div", { className: "lbdp-inc-value", children: it.note })] }),
        jsx("div", { className: "lbdp-inc-rule" }),
        jsxs("div", { className: "lbdp-inc-pair", children: [incentiveBit("Rewarded", incentiveDate(it)), incentiveBit("Expires", incentiveDate(it, INCENTIVE_DAYS))] })
      ] })
    ] })
  ] }) });
}

// One incentive in a list: its date, who it is from, and where it is up to. A tap opens it.
function phoneIncentiveRow(it, onOpen) {
  const word = INCENTIVE_STATUS_WORD[it.status];
  return jsx("div", { className: "lbd-item", children: jsx("div", { className: "lbd-row", children: jsxs("button", { type: "button", className: "lbdp-rowopen", "aria-label": `Open incentive from ${incentiveFirst(it.from)}`, onClick: () => onOpen(it.id), children: [
    lbdDateTile(incentiveWhen(it)),
    jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: `From ${incentiveFirst(it.from)}` }), jsx("span", { children: `${String(it.kind || "")} on DFP` }), word ? jsx("span", { className: "lbdp-status", style: { "--status": INCENTIVE_STATUS_COLOUR[it.status] }, children: word }) : null] }),
    jsx(iconLibrary("ChevronRight"), { className: "sx-icon" })
  ] }) }) }, it.id);
}

// props: frame, onBack
function PhoneIncentives({ frame, onBack }) {
  const [items, setItems] = useState(null);
  const [openId, setOpenId] = useState(null);
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const load = () => loadMyIncentives().then(setItems, () => setItems([]));
  useEffect(() => { load(); }, []);
  const open = openId && (items || []).find((it) => it.id === openId);
  const close = () => { setOpenId(null); setFile(null); setMsg(""); };
  const send = async () => {
    if (!file || busy) return;
    setBusy(true);
    setMsg("");
    try {
      await sendIncentiveReceipt(open, file);
      setFile(null);
      await load();
    } catch (e) {
      setMsg("That did not send, try a smaller file");
    } finally {
      setBusy(false);
    }
  };
  if (open) {
    const sent = open.status === "processing";
    return jsx(PhoneScreen, { title: "Incentives", frame, footerId: "home", children: [
      jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Your Incentive", children: [
        phoneHead("Coins", "Your Incentive", lbdIconBtn("ChevronLeft", "Back", close)),
        jsx("div", { className: "lbdp-inc-wrap", children: jsx(IncentiveCard, { it: open }) })
      ] }, "card"),
      incentiveDone(open) ? null : jsxs("section", { className: "surface lbd-blank-card", "aria-label": sent ? "Receipt Sent" : "Upload Receipt", children: [
        phoneHead("Receipt", sent ? "Receipt Sent" : "Upload Receipt"),
        sent ? jsx("p", { className: "lbdp-note", children: "Your receipt is with the office." }) : jsxs("div", { className: "lbdp-form", children: [
          jsx(PhoneFileField, { label: "Photo or File", text: file ? "Choose Another File" : "Take Photo or Choose File", accept: "image/*,application/pdf", single: true, onFiles: (list) => { if (list && list[0]) { setFile(list[0]); setMsg(""); } } }),
          lbdErr(msg, "msg")
        ] })
      ] }, "receipt"),
      !incentiveDone(open) && !sent && file ? phoneUploadsCard([{ name: file.name }], () => setFile(null)) : null,
      !incentiveDone(open) && !sent ? jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Submit", send, !file || busy) }, "submit") : null
    ] });
  }
  const cur = (items || []).filter((it) => !incentiveDone(it));
  const hist = (items || []).filter(incentiveDone);
  const card = (icon, title, rows, empty) => jsxs("section", { className: "surface lbd-blank-card", "aria-label": title, children: [
    phoneHead(icon, title, title === "Current Incentives" ? lbdIconBtn("ChevronLeft", "Back", onBack) : null),
    rows.length === 0 ? jsx("p", { className: "lbdp-note", children: empty }) : jsx("div", { className: "lbd-rows", children: rows.map((it) => phoneIncentiveRow(it, setOpenId)) })
  ] }, title);
  return jsx(PhoneScreen, { title: "Incentives", frame, footerId: "home", children: items === null ? [jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Incentives", children: [phoneHead("Coins", "Incentives", lbdIconBtn("ChevronLeft", "Back", onBack)), jsx("p", { className: "lbdp-note", children: "Reading yours" })] }, "wait")] : [card("Coins", "Current Incentives", cur, "No current incentives yet"), card("Archive", "Incentive History", hist, "No history yet")] });
}

Object.assign(RSV, { BusinessPhone, PhoneTimesheets, PhoneXeroSheet, PhonePeriod, PhoneEntry, PhoneLeave, PhoneLeaveRequest, PhoneRequests, PhoneReceipts, PhoneVehicles, PhoneVehicleHistory, PhoneVehicleReport, PhoneDriverTools, PhonePpe, PhoneIncentives, PhoneNotifications, PhoneEmail });
