// business-phone
// Reservoir Business phone: its own file, built to its own JS file (BusinessPhone-date-vN.js) that the core loads when Reservoir opens on a phone, and when Phone is picked in the More menu of the dashboard top bar. Phones only: tablets and iPads open the dashboards. The phone's top bar, header bar, footer menu and every phone screen live here and nowhere else. It draws no styles of its own: every style comes from lbd-phone.css. The core only supplies the shared functions (session, calendar, hub, icons).
import { Fragment, cloneElement, useEffect, useLayoutEffect, useRef, useState } from "react";
import { C, COMPANY, polFetch, PREVIEW_BYPASS_AUTH, compressImage, pickFile, openCardPhoto, shortFundName, addrCase, awardLinkFor, isoShown, EMPLOYMENT_DOCUMENTS, EMPLOYMENT_DOC_SLOTS, MY_DOCUMENTS, leaveLoadingText, tenureParts, fmtDayLong, isPlumbingAward, useLiveTick, ANNUAL_LEAVE_DAYS_PER_YEAR, MON_FULL, PERSONAL_LEAVE_DAYS_PER_YEAR, expiryTag, fmtMoney, nextPayday, probationEnd, incCard, incentiveDate, incentiveDone, incentiveFirst, INCENTIVE_DAYS, loadMyIncentives, sendIncentiveReceipt, LbdCalendar, LbdCompany, LbdHub, LbdNotifications, LbdSignOutButton, LbdTaskRing, sessionRead, RSV, UPDATE_STATE, UvGauge, WeirEnvelope, WxArt, iconLibrary, jsx, jsxs, lbdDateTile, lbdErr, lbdIconBtn, lbdMainBtn, lbdSubhead, statusColour, statusLabel, useLbdUpdateState, useLocalWeather, uvWord, wxKind, mapsHref, workerApi, DAY_TYPES, DOW_FULL, OVERTIME_OFF, STATUS, addDays, breakOf, dayMinutes, effectiveStatus, fmtDMY, fmtDay, fmtHours, fmtTime, hoursOnly, isLockedDay, isoDate, isoKeyOf, keyOf, lbdDialog, leaveApi, leaveOnDay, leaveRateName, legacyAutoBreak, lockedDayMins, mondayOf, parseISO, parseKey, payDay, periodMinutes, periodSplit, timesheetHoliday, satRates, splitLabel, splitMinutes, timesheetApi, leaveLabel, leaveDays, LEAVE_TYPES, XERO_LEAVE_TYPES, todayISO, to12, xeroChipStatus, xeroDayHours, xeroHours, DOC_VIEW, REQUEST_SUBJECTS, SEED_USER_NAME, SIGNED_IN_AS, buildReceiptRecord, fullDriverName, hasAccess, lbdMonthGroups, nowStamp, openReceipt, pickPhotos, preferredFull, rcEyes, receiptShownName, repairActions, repairNorm, repairStage, reqApply, reqNorm, stampClock, toolsGet, useReceiptFiles, DRIVER_TOOLS, NOT_RECORDED, PPE_ITEMS_UI, PPE_SIZE_NAMES, REPAIR_KINDS, REPORT_SUBJECTS, fleetLabel, lbdCancelBtn, lbdActionBtn, ppeCall, ppeStageText, repairDuplicate, repairIsDriver, repairStatusText, sameDriver, sortTeamTools, teamToolsList, toolOrder, toolsSave, LbdTodaysFocus, LbdComponentTasks, useLbdTaskLists, useMyTasks } from "./sinajee-Core.jsx";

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
    ] })
  ] });
}

// PHONE TEMPLATE. The starting point for every phone screen, in the Little Black Dress style and nothing else, the way the Dashboard Template is for the computer: the top bar and the footer (both locked in place), and between them the screen body, which holds the header bar with the screen name and the cards and is the only part that scrolls (the On-Site screen has only the footer, and no header bar either). There is no menu bar on the phone: the footer is the menu. The screen holds none of the old Reservoir look: no sign out button, no white footer card, no patterned ground. A screen is built by handing it a title and its cards.
function PhoneTemplate({ title, bell, onHome, footer, accent, onsite, popup, fill, children }) {
  return jsxs("div", { className: "lbdp", children: [
    onsite ? null : jsx("div", { className: "lbdp-fixed", children: jsx(PhoneTopBar, { title, accent, bell, onHome }) }),
    jsx("div", { className: "lbdp-body", children: jsxs("main", { className: "lbdp-main" + (accent ? " lbdp-accent-" + accent : ""), children: [jsx("div", { className: "lbdp-cards" + (fill ? " lbdp-fill" : ""), children })] }) }),
    footer,
    popup ? jsx("div", { className: accent ? "lbdp-accent-" + accent : "", children: popup }) : null
  ] });
}

// The phone footer: Dashboard, Profile, Calendar, Email and the Reservoir On-Site icon (it opens the On-Site screen, the new JMS) in one card, fixed to the bottom of the screen. The icon of the screen you are on has a square round it in the screen's accent colour (orange on the Dashboard). The Hub button sits in the top bar.
function PhoneFooter({ active, accent, onPick }) {
  const item = (id, label, icon) => jsx("button", { type: "button", className: "lbdp-footer-btn" + (active === id ? " on" : ""), "aria-label": label, onClick: () => onPick(id), children: icon === "weir" ? jsx(WeirEnvelope, { className: "sx-icon lbdp-footer-weir" }) : jsx(iconLibrary(icon), { className: "sx-icon" }) }, id);
  return jsx("nav", { className: "lbdp-footer" + (accent ? " lbdp-accent-" + accent : ""), "aria-label": "Quick options", children: jsxs("div", { className: "lbdp-footer-card", children: [item("home", "Dashboard", "LayoutDashboard"), item("profile", "Profile", "User"), item("calendar", "Calendar", "calendar"), item("tasks", "Tasks", "Tasks"), item("email", "Email", "weir"), jsx("button", { type: "button", className: "lbdp-footer-btn", "aria-label": "Reservoir On-Site", onClick: () => onPick("onsite"), children: jsx(iconLibrary("Reservoir On-Site Logo"), { className: "sx-icon" }) })] }) });
}

// RESERVOIR HOME, the phone home screen for everyone in the app. The Dashboard is loose function tiles, the Today card and the Weather card in two halves with eight loose tiles in two blocks, one beside Weather and one beside Today; the footer goes between Dashboard, Profile, Calendar, Email and On-Site. A function tile opens its screen, and Profile opens its own card of tiles.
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
const PROFILE_TILES = [["profile", "Profile", "User"], ["contract", "Contract", "FileSignature"], ["payslips", "Payslips", "FileText"], ["records", "Records", "Archive"]];
const PROFILE_SENT = "Your changes have gone through to the office for processing.";
// Values kept in capitals, and values that bring up the number keyboard.
const PROFILE_UPPER = ["polo", "jumper", "jacket", "whiteCard", "usi", "leavePlus", "wwccNo", "driverNo", "truckClass", "truckNo", "forkliftNo", "excavatorNo", "plumbRegNo"];
const PROFILE_NUMERIC = ["driverNo", "truckNo", "forkliftNo", "excavatorNo", "plumbRegNo", "bsb", "accountNumber", "emMobile", "mobile", "superMember"];
const shownDate = (iso) => iso ? fmtDMY(parseISO(iso)) : "";
// A section is { id, title, icon, rows, edit }. A row is { label, key or get, kind (call, map, mail, copy), expiry }. An edit field is { key, label, date, type }; a section with direct saves on the spot, one with card saves through the card route, any other goes to the office as a change request.
const PROFILE_SECTIONS = [
  { id: "personal", title: "Personal Details", icon: "User",
    rows: [
      { split: [{ label: "Name", get: (d) => d.fullName || d.name }, { label: "Preferred Name", key: "preferredName", blank: true }], cols: "2-1" },
      { split: [{ label: "Date Of Birth", get: (d) => d.dob ? fmtDayLong(parseISO(d.dob)) : "", blank: true }, { label: "Zodiac", get: (d) => d.dob ? starSign(parseISO(d.dob)) : "", blank: true }, { label: "Generation", get: (d) => d.dob ? generationShort(parseISO(d.dob).getFullYear()) : "", blank: true }], cols: "2-1-1" },
      { flips: "age" },
      { label: "Home Address", key: "address", kind: "map" }, { label: "Mobile Number", key: "mobile", kind: "call" }, { label: "Personal Email", key: "personalEmail", kind: "mail" }],
    edit: [{ key: "preferredName", label: "Preferred Name" }, { key: "birthTime", label: "Time Of Birth", direct: true, time: true, clearable: true, needs: "dob" }, { key: "address", label: "Home Address", address: true }, { key: "mobile", label: "Mobile Number" }, { key: "personalEmail", label: "Personal Email", type: "email" }] },
  { id: "bank", title: "Bank Details", icon: "Landmark",
    rows: [{ label: "Account Name", key: "accountName" }, { split: [{ label: "BSB", key: "bsb", kind: "copy" }, { label: "Account Number", key: "accountNumber", kind: "copy" }], cols: "1-1" }],
    edit: [{ key: "accountName", label: "Account Name" }, { key: "bsb", label: "BSB" }, { key: "accountNumber", label: "Account Number" }],
    valid: (dr, d) => {
      const bsb = String(dr.bsb || "").replace(/\D/g, ""), num = String(dr.accountNumber || "").replace(/\D/g, "");
      return ["accountName", "bsb", "accountNumber"].some((k) => String(dr[k] || "").trim() !== String(d[k] || "")) && bsb.length === 6 && num.length >= 6 && num.length <= 9 && String(dr.accountName || "").trim() !== "";
    } },
  { id: "leaveplus", title: "LeavePlus", icon: "Leave", show: (d) => isPlumbingAward(d.classification),
    rows: [{ label: "LeavePlus", key: "leavePlus", kind: "copy" }], edit: [] },
  { id: "super", title: "Superannuation", icon: "Coins",
    rows: [{ label: "Fund Name", key: "superFund" }, { split: [{ label: "Member Number", key: "superMember", kind: "copy" }, { label: "USI", key: "superUsi", kind: "copy" }], cols: "1-1" }],
    edit: [{ key: "superFund", label: "Fund Name" }, { key: "superMember", label: "Member Number" }, { key: "superUsi", label: "USI" }],
    valid: (dr, d) => ["superFund", "superMember", "superUsi"].some((k) => String(dr[k] || "").trim() !== String(d[k] || "").trim()) && ["superFund", "superMember", "superUsi"].every((k) => String(dr[k] || "").trim() !== "") },
  { id: "emergency", title: "Emergency Contact", icon: "Phone",
    rows: [{ split: [{ label: "Name", key: "emName" }, { label: "Relationship", key: "emRelationship" }], cols: "1-1" }, { label: "Phone Number", key: "emMobile", kind: "call" }, { label: "Email", key: "emEmail", kind: "mail" }],
    edit: [{ key: "emName", label: "Name" }, { key: "emRelationship", label: "Relationship" }, { key: "emMobile", label: "Phone Number" }, { key: "emEmail", label: "Email", type: "email" }] },
  { id: "work", title: "Work Details", icon: "Mail",
    rows: [{ label: "Work Email", key: "email", kind: "mail" }], edit: [] },
  { id: "uniform", title: "Uniform Sizes", icon: "UserStar",
    rows: [{ split: [{ label: "Polo", key: "polo" }, { label: "Jumper", key: "jumper" }, { label: "Jacket/Vest", key: "jacket" }], cols: "1-1-1", centre: true }],
    edit: [{ key: "polo", label: "Polo", direct: true }, { key: "jumper", label: "Jumper", direct: true }, { key: "jacket", label: "Jacket/Vest", direct: true }] }
];
// The Records tile, the old Licences, Compliance and Training screens moved here: the same sections, rows and order. A section only shows once it has something on file; the ones that have nothing come from the picker. A card (licence or registration) saves straight away with its photo; anything else goes to the office as a change request.
const cardRows = (slot, label, numberKey, expiryKey, expiryLabel) => [
  { label: `${label} Number`, key: numberKey, kind: "copy", card: slot },
  { label: expiryLabel || `${label} Expiry`, key: expiryKey, date: true }
];
const cardEdit = (slot, label, numberKey, expiryKey, noun, expiryLabel) => [
  { key: numberKey, label: `${label} Number`, pair: true },
  { key: expiryKey, label: expiryLabel || `${label} Expiry`, pair: true, date: true },
  { key: `${slot}Copy`, label: `${label} Photo`, photo: true, slot, noun }
];
const RECORD_SECTIONS = [
  { id: "plumbReg", title: "Plumbing Registration", icon: "ClipboardCheck", card: true,
    rows: cardRows("plumbReg", "Plumbing Registration", "plumbRegNo", "plumbRegExpiry"),
    edit: cardEdit("plumbReg", "Plumbing Registration", "plumbRegNo", "plumbRegExpiry", "Card") },
  { id: "driver", title: "Driver Licence", icon: "Car", card: true,
    rows: cardRows("driver", "Driver Licence", "driverNo", "driverExpiry"),
    edit: cardEdit("driver", "Driver Licence", "driverNo", "driverExpiry", "Licence") },
  { id: "truck", title: "Truck Licence", icon: "Truck", card: true,
    rows: [{ label: "Truck Licence Class", key: "truckClass" }, ...cardRows("truck", "Truck Licence", "truckNo", "truckExpiry")],
    edit: [{ key: "truckClass", label: "Truck Licence Class" }, ...cardEdit("truck", "Truck Licence", "truckNo", "truckExpiry", "Licence")] },
  { id: "forklift", title: "Forklift Licence", icon: "Machines", card: true,
    rows: cardRows("forklift", "Forklift Licence", "forkliftNo", "forkliftExpiry", "Forklift Expiry"),
    edit: cardEdit("forklift", "Forklift Licence", "forkliftNo", "forkliftExpiry", "Licence", "Forklift Expiry") },
  { id: "excavator", title: "Excavator Licence", icon: "DoubleCog", card: true,
    rows: cardRows("excavator", "Excavator Licence", "excavatorNo", "excavatorExpiry", "Excavator Expiry"),
    edit: cardEdit("excavator", "Excavator Licence", "excavatorNo", "excavatorExpiry", "Licence", "Excavator Expiry") },
  { id: "numbers", title: "White Card", icon: "FileText", uploadTitle: "Identification Numbers", uploads: [["whiteCard", "White Card Copy"]],
    rows: [{ label: "White Card", key: "whiteCard", kind: "copy", copy: "whiteCardCopy" }], edit: [{ key: "whiteCard", label: "White Card" }] },
  { id: "wwcc", title: "Working With Children", icon: "ShieldTick", uploads: [["wwcc", "Working With Children Copy"]],
    rows: [{ label: "Card Number", key: "wwccNo", kind: "copy", copy: "wwccCopy" }, { label: "Expiry", key: "wwccExpiry", date: true }],
    edit: [{ key: "wwccNo", label: "Card Number" }, { key: "wwccExpiry", label: "Expiry", date: true }] },
  { id: "usi", title: "USI", heading: "Unique Student Identifier", icon: "BookOpen",
    rows: [{ label: "USI", key: "usi", kind: "copy" }], edit: [{ key: "usi", label: "USI" }] },
  { id: "tickets", title: "First Aid and CPR", icon: "FirstAid", uploads: [["firstAid", "First Aid Copy"], ["cpr", "CPR Copy"]],
    rows: [{ label: "First Aid Expiry", key: "firstAidExpiry", date: true, copy: "firstAidCopy" }, { label: "CPR Expiry", key: "cprExpiry", date: true, copy: "cprCopy" }],
    edit: [{ key: "firstAidExpiry", label: "First Aid Expiry", date: true }, { key: "cprExpiry", label: "CPR Expiry", date: true }] },
  { id: "training", title: "Training", heading: "Additional Training", icon: "BookOpen",
    has: (d) => (d.training || []).some((t) => t && t.name),
    uploads: (d) => (d.training || []).map((t, i) => t && t.name ? [`train${i}`, `${t.name} Copy`] : null).filter(Boolean),
    rows: (d) => (d.training || []).map((t, i) => t && t.name ? { label: t.name, get: () => t.completed ? `Completed ${shownDate(t.completed)}` : NOT_RECORDED, expiry: t.expiry, note: [t.expiry ? `Expires ${shownDate(t.expiry)}` : "", d[`train${i}Copy`] ? `Copy on file: ${d[`train${i}Copy`]}` : ""].filter(Boolean).join(". ") } : null).filter(Boolean),
    edit: [{ key: "trainName", label: "Training Name" }, { key: "trainCompleted", label: "Date Completed", date: true }, { key: "trainExpiry", label: "Expiry (If Any)", date: true }],
    valid: (dr) => !!(dr.trainName || "").trim() && !!dr.trainCompleted,
    build: (dr, d) => ({ training: [...d.training || [], { name: dr.trainName.trim(), completed: dr.trainCompleted, expiry: dr.trainExpiry || "" }] }) }
];
// The three groups on the Records tile, each with the words that go over its picker.
const RECORD_GROUPS = [
  { id: "licences", title: "Licences", add: "Add a Licence", choose: "Choose licence to add", icon: "ClipboardCheck", ids: ["plumbReg", "driver", "truck", "forklift", "excavator"] },
  { id: "compliance", title: "Compliance", add: "Add a Card", choose: "Choose compliance type to add", icon: "ShieldTick", ids: ["numbers", "wwcc"] },
  { id: "training", title: "Training", add: "Add Training", choose: "Choose training details to add", icon: "BookOpen", ids: ["usi", "tickets", "training"] }
];
// The age tiles only show when a date of birth is on record. A split row is several cells that share one line.
const sectionRows = (sec, d) => (typeof sec.rows === "function" ? sec.rows(d) : sec.rows).filter((r) => !r.flips || d.dob);
const sectionValue = (r, d) => r.get ? r.get(d) : r.key ? d[r.key] : "";
// A Records section has something on file when any field it edits, its card photo included, is filled in.
const sectionHasData = (sec, d) => sec.has ? sec.has(d) : sec.edit.some((f) => !!d[f.key]);
const sectionHeading = (sec) => sec.heading || sec.title;

const ALIVE_WORDS = [null, "Days Alive", "Hours Alive", "Minutes Alive"];

function starSign(d) {
  const m = d.getMonth() + 1;
  const day = d.getDate();
  const signs = [
    [1, 19, "Capricorn"], [2, 18, "Aquarius"], [3, 20, "Pisces"], [4, 19, "Aries"], [5, 20, "Taurus"], [6, 20, "Gemini"],
    [7, 22, "Cancer"], [8, 22, "Leo"], [9, 22, "Virgo"], [10, 22, "Libra"], [11, 21, "Scorpio"], [12, 21, "Sagittarius"]
  ];
  for (const [sm, sd, name] of signs) {
    if (m < sm || m === sm && day <= sd) return name;
  }
  return "Capricorn";
}

function generationShort(year) {
  if (year >= 2013) return "Gen Alpha";
  if (year >= 1997) return "Gen Z";
  if (year >= 1981) return "Millennial";
  if (year >= 1965) return "Gen X";
  if (year >= 1946) return "Boomer";
  return "Silent";
}

function birthMoment(iso, birthTime) {
  const b = parseISO(iso);
  if (!b || isNaN(b.getTime())) return null;
  const t = /^(\d{2}):(\d{2})$/.exec(birthTime || "");
  return { date: b, timed: !!t, at: t ? new Date(b.getFullYear(), b.getMonth(), b.getDate(), Number(t[1]), Number(t[2]), 0) : b };
}

function ageParts(iso, birthTime) {
  const bm = birthMoment(iso, birthTime);
  if (!bm) return null;
  const now = new Date();
  const to = bm.timed ? now : new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (to < bm.at) return null;
  let y = to.getFullYear() - bm.at.getFullYear();
  let m = to.getMonth() - bm.at.getMonth();
  let d = to.getDate() - bm.at.getDate();
  let h = bm.timed ? to.getHours() - bm.at.getHours() : 0;
  let n = bm.timed ? to.getMinutes() - bm.at.getMinutes() : 0;
  let sec = bm.timed ? to.getSeconds() - bm.at.getSeconds() : 0;
  if (sec < 0) { sec += 60; n -= 1; }
  if (n < 0) { n += 60; h -= 1; }
  if (h < 0) { h += 24; d -= 1; }
  if (d < 0) {
    m -= 1;
    d += new Date(to.getFullYear(), to.getMonth(), 0).getDate();
  }
  if (m < 0) {
    y -= 1;
    m += 12;
  }
  return { y, m, d, h, n, s: sec, timed: bm.timed, days: Math.floor((to - bm.at) / 864e5), hoursAlive: Math.floor((now - bm.at) / 36e5), minsAlive: Math.floor((now - bm.at) / 6e4) };
}

function contractRateCells(pay) {
  const rates = pay && pay.rates;
  const overtime = !!(pay && pay.hasOvertime);
  const salaried = !!(pay && pay.annualSalary > 0);
  const perHour = (v) => v === null || v === void 0 ? NOT_RECORDED : `${fmtMoney(v)} per hour`;
  const cells = salaried ? [
    { label: "Annual Salary", value: fmtMoney(pay.annualSalary).replace(/\.00$/, "") },
    { label: "Weekly Gross", value: fmtMoney(pay.annualSalary / 52) },
    ...pay.weekHours > 0 ? [{ label: "Hourly Rate", value: perHour(pay.annualSalary / 52 / pay.weekHours) }] : []
  ] : [
    { label: "Ordinary", value: perHour(rates && rates.ordinary) },
    ...overtime ? [{ label: "Overtime < 2 Hours", value: perHour(rates && rates.ot15) }, { label: "Overtime > 2 Hours", value: perHour(rates && rates.ot2) }] : []
  ];
  if (pay && pay.superPct > 0) cells.push({ label: "Superannuation - Statutory Rate", value: `${Math.round(pay.superPct * 10) / 10}%` });
  if (pay && pay.superSacrifice > 0) cells.push({ label: "Superannuation - Salary Sacrifice", value: fmtMoney(pay.superSacrifice) });
  if (pay && pay.leaveLoading === true) cells.push({ label: "Annual Leave Loading", value: leaveLoadingText(pay.leaveLoadingRate) });
  return cells;
}

// The live numbers behind the age and time with DFP tiles: the parts, the view the person has tapped round to, and the tiles that view shows.
function useFlipState({ iso, startH = 7, startM = 30, age, birthTime }) {
  const calc = () => age ? ageParts(iso, birthTime) : tenureParts(iso, startH, startM);
  const [p, setP] = useState(calc);
  const [view, setView] = useState(0);
  const next = () => setView((v) => (v + 1) % 4);
  const totalDays = view > 0;
  const live = !age || !!birthTime;
  useEffect(() => {
    setP(calc());
    const id = setInterval(() => setP(calc()), live ? 500 : 60000);
    return () => clearInterval(id);
  }, [iso, startH, startM, age, birthTime]);
  const base = p && age ? [[p.y, "Years"], [p.m, "Months"], [p.d, "Days"], ...(p.timed ? [[p.h, "Hours"], [p.n, "Minutes"], [p.s, "Seconds"]] : [])] : [];
  const tiles = p ? age ? totalDays ? String([null, p.days, p.hoursAlive, p.minsAlive][view]).split("").map((ch, i, all) => [Number(ch), "", `${all.length - i}`]) : base : [[p.y, "Years"], [p.m, "Months"], [p.d, "Days"], [p.h, "Hours"], [p.n, "Minutes"], [p.s, "Seconds"]] : [];
  return { p, view, next, totalDays, tiles, aliveWord: ALIVE_WORDS[view] };
}

// One flip tile: the number on a hinged card that turns over when it changes. Its width and every look come from the style sheet.
function PhoneFlipTile({ value, label, digit }) {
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
  return jsxs("div", { className: "lbdp-flip-cell" + (digit ? " narrow" : ""), children: [
    jsxs("div", { className: "dfp-flip", role: "img", "aria-label": `${Number(text)} ${label}`, children: [
      jsx("div", { className: "dfp-flip-half dfp-flip-top", children: face(shown) }),
      jsx("div", { className: "dfp-flip-half dfp-flip-bot", children: face(prev !== null ? prev : shown) }),
      prev !== null && jsx("div", { className: "dfp-flip-flap dfp-flip-front", children: face(prev) }, `f${shown}`),
      prev !== null && jsx("div", { className: "dfp-flip-flap dfp-flip-back", children: face(shown) }, `b${shown}`)
    ] }),
    label ? jsx("div", { className: "lbdp-flip-label", children: label }) : null
  ] });
}

function PhoneFlips({ iso, age, birthTime, title }) {
  const f = useFlipState({ iso, age, birthTime });
  const tap = age && f.p;
  const key = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f.next(); } };
  return jsxs("div", { className: "lbd-row lbdp-flips" + (tap ? " tap" : ""), ...(tap ? { onClick: f.next, role: "button", tabIndex: 0, "aria-label": f.view === 0 ? "Age, tap for days alive" : `${f.aliveWord}, tap for the next view`, onKeyDown: key } : {}), children: [
    jsx("span", { className: "lbd-info-label", children: age && f.totalDays ? f.aliveWord : title }),
    f.p ? jsx("div", { className: "lbdp-flips-tiles" + (age && f.totalDays ? " long" : ""), style: { "--n": f.tiles.length, "--dots": Math.floor((f.tiles.length - 1) / 3) }, children: f.tiles.flatMap(([v, l, k], i, all) => {
      const dotsN = Math.floor((all.length - 1) / 3);
      const long = age && f.totalDays;
      const out = [jsx(PhoneFlipTile, { value: v, label: l, digit: long }, k || l)];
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

// CARD-SCAN-BEGIN
// Straightens a photographed licence or registration card. The person lines the card up in a frame, so the card is known to be near that frame. The four edges are found by looking for the strongest change in brightness near each side of the frame, a straight line is fitted to each edge, the four corners are where those lines cross, and the card is stretched flat into a rectangle. No outside library is used. If any edge cannot be found with confidence the framed area is used as it is.
var CARD_OUT_W = 1026;

var CARD_OUT_H = 647;

function cardSolveHomography(src, dst) {
  const A = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i], [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u]);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y, v]);
  }
  for (let c = 0; c < 8; c++) {
    let p = c;
    for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    if (Math.abs(A[p][c]) < 1e-12) return null;
    [A[c], A[p]] = [A[p], A[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const f = A[r][c] / A[c][c];
      for (let k = c; k < 9; k++) A[r][k] -= f * A[c][k];
    }
  }
  return A.map((row, i) => row[8] / row[i]);
}

function cardFitLine(pts) {
  // Robust straight line through points [t, v] as v = a * t + b. Tries many pairs of points and keeps the line most points agree with, then refines with every point that agrees.
  if (pts.length < 5) return null;
  let best = null;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dt = pts[j][0] - pts[i][0];
      if (Math.abs(dt) < 1e-6) continue;
      const a = (pts[j][1] - pts[i][1]) / dt, b = pts[i][1] - a * pts[i][0];
      if (Math.abs(a) > 0.6) continue;
      let n = 0;
      for (const p of pts) if (Math.abs(p[1] - (a * p[0] + b)) <= 2.2) n++;
      if (!best || n > best.n) best = { a, b, n };
    }
  }
  if (!best || best.n < Math.max(5, pts.length * 0.5)) return null;
  const inl = pts.filter((p) => Math.abs(p[1] - (best.a * p[0] + best.b)) <= 2.2);
  const mt = inl.reduce((s, p) => s + p[0], 0) / inl.length, mv = inl.reduce((s, p) => s + p[1], 0) / inl.length;
  let sxx = 0, sxy = 0;
  for (const p of inl) { sxx += (p[0] - mt) * (p[0] - mt); sxy += (p[0] - mt) * (p[1] - mv); }
  if (sxx < 1e-6) return null;
  const a = sxy / sxx;
  return { a, b: mv - a * mt, n: inl.length };
}

function cardFindCorners(canvas, hint, bandScale = 1) {
  // Work on a small copy so it is quick on a phone.
  const scale = Math.min(1, 520 / Math.max(canvas.width, canvas.height));
  const W = Math.max(8, Math.round(canvas.width * scale)), H = Math.max(8, Math.round(canvas.height * scale));
  const small = document.createElement("canvas");
  small.width = W; small.height = H;
  small.getContext("2d").drawImage(canvas, 0, 0, W, H);
  const px = small.getContext("2d").getImageData(0, 0, W, H).data;
  const g = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) g[i] = 0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2];
  // A light blur so print and glare do not count as edges.
  const b = new Float32Array(W * H);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    let s = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += g[(y + dy) * W + x + dx];
    b[y * W + x] = s / 9;
  }
  const gx = (x, y) => (b[y * W + x + 1] - b[y * W + x - 1]) * 0.5 + 0.25 * ((b[(y - 1) * W + x + 1] - b[(y - 1) * W + x - 1]) + (b[(y + 1) * W + x + 1] - b[(y + 1) * W + x - 1]));
  const gy = (x, y) => (b[(y + 1) * W + x] - b[(y - 1) * W + x]) * 0.5 + 0.25 * ((b[(y + 1) * W + x - 1] - b[(y - 1) * W + x - 1]) + (b[(y + 1) * W + x + 1] - b[(y - 1) * W + x + 1]));
  const hx = hint.x * scale, hy = hint.y * scale, hw = hint.w * scale, hh = hint.h * scale;
  const bandX = hw * 0.2 * bandScale, bandY = hh * 0.22 * bandScale;
  const N = 17;
  const clampI = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(v)));
  // Strongest edge along one scan line. dir 1 means look for brightness that rises going inwards, -1 falling, so a light card on a dark table and a dark card on a light table are both found: the sign that wins is taken once from the whole side.
  const scanSide = (side) => {
    const horiz = side === "top" || side === "bottom";
    const pts = { pos: [], neg: [] };
    for (let k = 0; k < N; k++) {
      const f = 0.12 + 0.76 * (k / (N - 1));
      let best = { pos: null, neg: null };
      const start = horiz ? (side === "top" ? hy - bandY : hy + hh - bandY) : (side === "left" ? hx - bandX : hx + hw - bandX);
      const len = horiz ? bandY * 2 : bandX * 2;
      for (let s = 0; s <= len; s++) {
        const x = clampI(horiz ? hx + hw * f : start + s, 1, W - 2), y = clampI(horiz ? start + s : hy + hh * f, 1, H - 2);
        const v = horiz ? gy(x, y) : gx(x, y);
        const dist = Math.abs(s - len / 2) / (len / 2);
        const w = 1 - 0.35 * dist;
        // inward direction: for top and left, brightness change going down or right.
        const inward = side === "top" || side === "left" ? v : -v;
        if (inward > 0 && (!best.pos || inward * w > best.pos.m)) best.pos = { m: inward * w, raw: inward, t: horiz ? x : y, p: horiz ? y : x };
        if (inward < 0 && (!best.neg || -inward * w > best.neg.m)) best.neg = { m: -inward * w, raw: -inward, t: horiz ? x : y, p: horiz ? y : x };
      }
      const inside = (q) => q.p > 3 && q.p < (horiz ? H : W) - 4 && q.t > 3 && q.t < (horiz ? W : H) - 4;
      if (best.pos && best.pos.raw > 6 && inside(best.pos)) pts.pos.push([best.pos.t, best.pos.p, best.pos.m]);
      if (best.neg && best.neg.raw > 6 && inside(best.neg)) pts.neg.push([best.neg.t, best.neg.p, best.neg.m]);
    }
    return pts;
  };
  const sides = {};
  for (const side of ["top", "bottom", "left", "right"]) sides[side] = scanSide(side);
  // Light card on a darker table or dark card on a lighter one: whichever direction gives the stronger edges over all four sides, used for every side.
  const total = (key) => ["top", "bottom", "left", "right"].reduce((s, side) => s + sides[side][key].reduce((q, p) => q + p[2], 0), 0);
  const key = total("pos") >= total("neg") ? "pos" : "neg";
  const lines = {};
  for (const side of ["top", "bottom", "left", "right"]) {
    const l = cardFitLine(sides[side][key].map((p) => [p[0], p[1]]));
    if (!l) return null;
    lines[side] = l;
  }
  const cross = (h, v) => {
    const d = 1 - h.a * v.a;
    if (Math.abs(d) < 1e-6) return null;
    const y = (h.a * v.b + h.b) / d;
    return [v.a * y + v.b, y];
  };
  const tl = cross(lines.top, lines.left), tr = cross(lines.top, lines.right), br = cross(lines.bottom, lines.right), bl = cross(lines.bottom, lines.left);
  if (!tl || !tr || !br || !bl) return null;
  const quad = [tl, tr, br, bl];
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const topW = dist(tl, tr), botW = dist(bl, br), lefH = dist(tl, bl), rigH = dist(tr, br);
  const area = 0.5 * Math.abs((tl[0] * tr[1] - tr[0] * tl[1]) + (tr[0] * br[1] - br[0] * tr[1]) + (br[0] * bl[1] - bl[0] * br[1]) + (bl[0] * tl[1] - tl[0] * bl[1]));
  const ratio = ((topW + botW) / 2) / ((lefH + rigH) / 2);
  const expected = hw * hh;
  if (area < expected * 0.55 || area > expected * 1.45) return null;
  if (ratio < 1.586 * 0.8 || ratio > 1.586 * 1.2) return null;
  if (Math.abs(topW - botW) / Math.max(topW, botW) > 0.25 || Math.abs(lefH - rigH) / Math.max(lefH, rigH) > 0.25) return null;
  for (const p of quad) if (p[0] < -W * 0.02 || p[1] < -H * 0.02 || p[0] > W * 1.02 || p[1] > H * 1.02) return null;
  return quad.map((p) => [p[0] / scale, p[1] / scale]);
}

function cardWarp(canvas, quad) {
  // Stretches the four corners of the card out to a flat rectangle.
  const H = cardSolveHomography([[0, 0], [CARD_OUT_W, 0], [CARD_OUT_W, CARD_OUT_H], [0, CARD_OUT_H]], quad);
  const out = document.createElement("canvas");
  out.width = CARD_OUT_W; out.height = CARD_OUT_H;
  if (!H) return null;
  const sw = canvas.width, sh = canvas.height;
  const sp = canvas.getContext("2d").getImageData(0, 0, sw, sh).data;
  const oc = out.getContext("2d");
  const od = oc.createImageData(CARD_OUT_W, CARD_OUT_H);
  for (let v = 0; v < CARD_OUT_H; v++) for (let u = 0; u < CARD_OUT_W; u++) {
    const d = H[6] * u + H[7] * v + 1;
    const x = (H[0] * u + H[1] * v + H[2]) / d, y = (H[3] * u + H[4] * v + H[5]) / d;
    const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
    const o = (v * CARD_OUT_W + u) * 4;
    if (x0 < 0 || y0 < 0 || x0 >= sw - 1 || y0 >= sh - 1) { od.data[o] = od.data[o + 1] = od.data[o + 2] = 255; od.data[o + 3] = 255; continue; }
    const i00 = (y0 * sw + x0) * 4, i10 = i00 + 4, i01 = i00 + sw * 4, i11 = i01 + 4;
    for (let c = 0; c < 3; c++) od.data[o + c] = sp[i00 + c] * (1 - fx) * (1 - fy) + sp[i10 + c] * fx * (1 - fy) + sp[i01 + c] * (1 - fx) * fy + sp[i11 + c] * fx * fy;
    od.data[o + 3] = 255;
  }
  oc.putImageData(od, 0, 0);
  return out;
}

// Takes a picture (canvas) and where the card is expected to be in it. Gives back a flat card, and whether the edges were found (straightened) or the framed area was used as it was.
function cardStraighten(canvas, hint) {
  let quad;
  try { quad = hint ? cardFindCorners(canvas, hint) : null; } catch (e) { quad = null; }
  if (!hint) {
    // A picked photo has no frame, so the card could be anywhere in it. Try cards of a few sizes around the middle with a wider search.
    for (const sc of [0.62, 0.8, 0.48]) {
      const w = Math.min(canvas.width * sc, canvas.height * sc * 856 / 540), h = w * 540 / 856;
      try { quad = cardFindCorners(canvas, { x: (canvas.width - w) / 2, y: (canvas.height - h) / 2, w, h }, 1.7); } catch (e) { quad = null; }
      if (quad) break;
    }
    if (!quad) {
      const k = Math.min(1, CARD_OUT_W / canvas.width);
      const flat = document.createElement("canvas");
      flat.width = Math.round(canvas.width * k); flat.height = Math.round(canvas.height * k);
      flat.getContext("2d").drawImage(canvas, 0, 0, flat.width, flat.height);
      return { canvas: flat, ok: false };
    }
  }
  const ok = !!quad;
  if (!quad) quad = [[hint.x, hint.y], [hint.x + hint.w, hint.y], [hint.x + hint.w, hint.y + hint.h], [hint.x, hint.y + hint.h]];
  return { canvas: cardWarp(canvas, quad), ok };
}

// CARD-SCAN-END
function cardCanvasOut(res, name) {
  const small = (maxW, q) => {
    const c = document.createElement("canvas");
    c.width = maxW; c.height = Math.round(maxW * res.height / res.width);
    c.getContext("2d").drawImage(res, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", q);
  };
  return new Promise((resolve) => res.toBlob((blob) => resolve({ file: new File([blob], name, { type: "image/jpeg", lastModified: Date.now() }), thumb: small(240, 0.7), view: small(900, 0.6) }), "image/jpeg", 0.82));
}

// Full screen camera with a card shaped frame. The person holds the card inside the frame and takes the picture. The scanner stops where the footer starts, so the footer menu is never covered.
function CardScanner({ side, onDone, onCancel }) {
  const videoRef = useRef(null);
  const boxRef = useRef(null);
  const frameRef = useRef(null);
  const streamRef = useRef(null);
  const [mode, setMode] = useState("starting");
  const [shot, setShot] = useState(null);
  const [busy, setBusy] = useState(false);
  const [foot] = useState(() => {
    const nav = document.querySelector('nav[aria-label="Quick options"]');
    return nav ? Math.max(0, window.innerHeight - nav.getBoundingClientRect().top) : 0;
  });
  const stop = () => { if (streamRef.current) { streamRef.current.getTracks().forEach((t) => t.stop()); streamRef.current = null; } };
  const start = () => {
    setMode("starting");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { setMode("nocam"); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false }).then((stream) => {
      streamRef.current = stream;
      if (videoRef.current) { videoRef.current.srcObject = stream; videoRef.current.play().catch(() => {}); }
      setMode("live");
    }, () => setMode("nocam"));
  };
  useEffect(() => { start(); return stop; }, []);
  const finish = (canvas, hint) => {
    setBusy(true);
    setTimeout(() => {
      const r = cardStraighten(canvas, hint);
      cardCanvasOut(r.canvas, `${side}.jpg`).then((out) => { setShot({ ...out, straight: r.ok }); setBusy(false); setMode("review"); stop(); });
    }, 30);
  };
  const capture = () => {
    const v = videoRef.current, box = boxRef.current, frame = frameRef.current;
    if (!v || !box || !frame || !v.videoWidth) return;
    const cw = box.clientWidth, ch = box.clientHeight, vw = v.videoWidth, vh = v.videoHeight;
    const s = Math.max(cw / vw, ch / vh);
    const ox = (vw * s - cw) / 2, oy = (vh * s - ch) / 2;
    // The frame as it is drawn on the screen, so the picture is cut from exactly what the person lined the card up with.
    const fr = frame.getBoundingClientRect(), br = box.getBoundingClientRect();
    const fw = fr.width, fh = fr.height, fx = fr.left - br.left, fy = fr.top - br.top;
    // The frame in the camera's own pixels, with room around it so the card edges are inside the picture.
    const m = fw * 0.14 / s;
    const x0 = Math.max(0, (fx + ox) / s - m), y0 = Math.max(0, (fy + oy) / s - m);
    const x1 = Math.min(vw, (fx + fw + ox) / s + m), y1 = Math.min(vh, (fy + fh + oy) / s + m);
    const c = document.createElement("canvas");
    c.width = Math.round(x1 - x0); c.height = Math.round(y1 - y0);
    c.getContext("2d").drawImage(v, x0, y0, c.width, c.height, 0, 0, c.width, c.height);
    finish(c, { x: (fx + ox) / s - x0, y: (fy + oy) / s - y0, w: fw / s, h: fh / s });
  };
  const word = side === "back" ? "back" : "front";
  const say = (t) => jsx("p", { className: "lbdp-scan-say", children: t });
  if (mode === "review" && shot) return jsxs("div", { role: "dialog", "aria-label": `Check the ${word} photo`, className: "lbdp-scan lbdp-scan-review", style: { "--scan-foot": `${foot}px` }, children: [
    say(`Check the ${word} of the card`),
    jsx("img", { className: "lbdp-scan-img", src: shot.view, alt: `${word} of the card` }),
    !shot.straight ? jsx("p", { className: "lbdp-scan-say lbdp-scan-small", children: "The edges of the card could not be found, so the framed area was used. Retake it if any of the card is cut off." }) : null,
    phoneButtons([{ label: "Retake", onClick: () => { setShot(null); start(); } }, { label: "Use Photo", onClick: () => onDone(shot) }])
  ] });
  return jsxs("div", { role: "dialog", "aria-label": `Photograph the ${word} of the card`, className: "lbdp-scan", style: { "--scan-foot": `${foot}px` }, children: [
    say(mode === "nocam" ? "The camera could not be used. Close this and choose Take photo or choose file instead." : `Fit the ${word} of the card inside the frame, then take the picture`),
    jsxs("div", { ref: boxRef, className: "lbdp-scan-view", children: [
      jsx("video", { ref: videoRef, className: "lbdp-scan-video", playsInline: true, muted: true, autoPlay: true, hidden: mode === "nocam" }),
      mode !== "nocam" ? jsx("div", { ref: frameRef, className: "lbdp-scan-frame" }) : null,
      mode === "live" ? jsx("button", { type: "button", className: "lbdp-scan-shutter", onClick: capture, disabled: busy, "aria-label": "Take the picture" }) : null,
      busy ? jsx("div", { className: "lbdp-scan-busy", children: "Straightening the card" }) : null
    ] }),
    phoneButtons([{ label: "Cancel", onClick: () => { stop(); onCancel(); } }])
  ] });
}

// Photo of one card: the front first, then the back if there is one. Take a photo or choose files (two chosen at once fill front then back), or scan the card with the camera.
function CardPhotoField({ title, noun = "Licence", value, onChange }) {
  const [scanning, setScanning] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);
  const v = value || {};
  const side = !v.front ? "front" : !v.back ? "back" : null;
  const picked = (e) => {
    const files = Array.from(e.target.files || []).slice(0, 2);
    e.target.value = "";
    if (!files.length || !side) return;
    const sides = side === "front" ? ["front", "back"] : ["back"];
    const used = files.slice(0, sides.length);
    setBusy(true);
    Promise.all(used.map((f) => compressImage(f, 1600, 0.8))).then((rs) => {
      setBusy(false);
      if (rs.some((r) => !r.thumb)) { setErr("A file could not be read as a photo. Choose images or screenshots."); return; }
      const next = { ...v };
      rs.forEach((r, i) => { next[sides[i]] = { ...r, file: new File([r.file], `${sides[i]}.jpg`, { type: r.file.type || "image/jpeg" }) }; });
      onChange(next);
    }, () => { setBusy(false); setErr("That photo could not be read. Try another."); });
  };
  const tile = (key, label) => v[key] ? jsxs("div", { className: "lbdp-card-thumb", children: [
    jsx("img", { src: v[key].thumb, alt: `${label} of the card` }),
    lbdIconBtn("X", `Remove the ${label.toLowerCase()} photo`, () => { const n = { ...v }; delete n[key]; if (key === "front") delete n.back; onChange(n.front ? n : null); })
  ] }, key) : null;
  return jsxs("div", { className: "lbdp-card-photo", children: [
    jsx("span", { className: "lbdp-fieldlabel", children: side ? `${title}${side === "back" ? ", back of the card (optional)" : ""}` : `${title}, front and back added` }),
    side ? jsx("div", { className: "lbd-rows", children: [
      jsxs("div", { className: "lbd-row", children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: busy ? "Reading" : "Take photo or choose file" }) }), lbdActionBtn("camera", `Choose photos for the ${side} of the card`, () => fileRef.current.click(), busy), jsx("input", { ref: fileRef, type: "file", accept: "image/*", multiple: true, hidden: true, onChange: picked })] }, "file"),
      jsxs("div", { className: "lbd-row", children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: `Scan ${noun}` }) }), lbdActionBtn("camera", `Scan ${noun}`, () => { setErr(""); setScanning(side); })] }, "scan")
    ] }) : null,
    err ? lbdErr(err, "err") : null,
    v.front || v.back ? jsx("div", { className: "lbdp-card-thumbs", children: [tile("front", "Front"), tile("back", "Back")] }) : null,
    scanning ? jsx(CardScanner, { side: scanning, onDone: (r) => { onChange({ ...v, [scanning]: r }); setScanning(null); }, onCancel: () => setScanning(null) }) : null
  ] });
}

// Sends the photos of one card to the office's file store and returns their ids, front then back, joined with a bar.
async function uploadCardPhoto(slot, set) {
  const one = async (p) => {
    if (PREVIEW_BYPASS_AUTH) return p.view || "preview";
    const res = await polFetch(`/api/profile/photo?slot=${encodeURIComponent(slot)}&name=${encodeURIComponent(p.file.name || "card.jpg")}`, { method: "POST", headers: { "Content-Type": p.file.type || "image/jpeg" }, body: p.file });
    return (await res.json()).id;
  };
  const ids = [await one(set.front)];
  if (set.back) ids.push(await one(set.back));
  return ids.join("|");
}

// The Information Row text: the label on top with its information underneath, and a note line under that when there is one.
const infoText = (label, value, under) => jsxs("span", { className: "lbd-info-text", children: [jsx("span", { className: "lbd-info-label", children: label }), jsx("span", { className: "lbd-info-value", children: value }), under ? jsx("span", { className: "lbd-info-label", children: under }) : null] });

// The Pay Rates Row: the label on the left, the figure on the right.
const rateRow = (label, value, key) => jsxs("div", { className: "lbd-row lbd-rate-row", children: [jsx("span", { className: "lbd-rate-label", children: label }), jsx("span", { className: "lbd-rate-value", children: value || NOT_RECORDED })] }, key || label);

// One detail cell: the label over its information, with the call, map, mail, copy or photo button at the right, the note about a copy on file under it, and the expiry warning when a date is close or past. A row is one cell; a split row puts several cells on one line.
function ProfileCell({ r, d, onView }) {
  const [copied, setCopied] = useState(false);
  let v = sectionValue(r, d);
  if (r.date && v) v = shownDate(v);
  const note = r.date ? expiryTag(d[r.key]) : r.expiry ? expiryTag(r.expiry) : null;
  const under = r.note || (r.copy && d[r.copy] ? `Copy on file: ${d[r.copy]}` : "");
  const tool = (icon, label, fn) => lbdIconBtn(icon, label, fn);
  const href = r.kind === "map" ? mapsHref(v) : r.kind === "call" ? `tel:${String(v).replace(/[^0-9+]/g, "")}` : r.kind === "mail" ? `mailto:${v}` : "";
  const copy = () => { try { navigator.clipboard && navigator.clipboard.writeText(v); } catch (e) {} setCopied(true); setTimeout(() => setCopied(false), 1500); };
  const photo = r.card && d[`${r.card}Copy`] && onView;
  return jsxs(Fragment, { children: [
    infoText(r.label, copied ? "Copied" : v || (r.blank ? "\u00a0" : NOT_RECORDED), under),
    note ? jsx("span", { className: "lbd-row-note lbdp-status alert", children: note }) : null,
    v && (href || r.kind === "copy") || photo ? jsxs("span", { className: "lbd-row-tools", children: [
      photo ? tool("Eye", `View ${r.label} photo`, () => onView(r.card, r.label)) : null,
      v && href ? tool(r.kind === "map" ? "MapPin" : r.kind === "call" ? "Phone" : "Mail", r.kind === "map" ? `Open ${r.label} in maps` : r.kind === "call" ? `Call ${r.label}` : `Email ${r.label}`, () => { if (/^https?:/.test(href)) window.open(href, "_blank", "noreferrer"); else window.location.href = href; }) : null,
      v && (r.kind === "copy" || r.kind === "call") ? tool("Copy", `Copy ${r.label}`, copy) : null
    ] }) : null
  ] });
}

function ProfileRow({ r, d, onView }) {
  if (r.split) return jsx("div", { className: "lbd-row lbdp-split", "data-cols": r.cols, "data-align": r.centre ? "centre" : void 0, children: r.split.map((c) => jsx("div", { className: "lbdp-split-cell", children: jsx(ProfileCell, { r: c, d, onView }) }, c.label)) });
  return jsx("div", { className: "lbd-row", children: jsx(ProfileCell, { r, d, onView }) });
}

// The Profile tile and the Records tile: the tiles card (bar) and under it one card of sections of detail rows, each with a pencil that turns its rows into fields. With groups (the Records tile) the sections sit in groups; a section shows only once it has something on file, and the plus on the group header picks one with nothing. Anything being added takes over the screen, and Back returns to the same place in the card.
function ProfileSections({ sections, p, groups, bar, label }) {
  const d = p.details;
  const [editing, setEditing] = useState("");
  const [adding, setAdding] = useState(false);
  const list = useRef(null);
  const place = useRef(0);
  useLayoutEffect(() => { if (!adding && list.current) list.current.scrollTop = place.current; }, [adding]);
  const [draft, setDraft] = useState({});
  const [photos, setPhotos] = useState({});
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const pending = (sec) => (p.requests || []).some((r) => r.kind === "detailschange" && r.by === SIGNED_IN_AS && r.section === sec.id && r.status === "new");
  const fieldsOf = (sec) => sec.edit.filter((f) => !f.photo && (!f.needs || d[f.needs]));
  const photoFieldsOf = (sec) => sec.edit.filter((f) => f.photo);
  const photosFor = (sec) => photoFieldsOf(sec).filter((f) => photos[f.slot] && photos[f.slot].front);
  const start = (sec, add) => { const dr = {}; fieldsOf(sec).forEach((f) => { dr[f.key] = sec.build ? "" : d[f.key] || ""; }); setDraft(dr); setPhotos({}); setErr(""); if (add) place.current = list.current.scrollTop; setAdding(!!add); setEditing(sec.id); };
  const stop = () => { setAdding(false); setEditing(""); };
  const changed = (sec) => fieldsOf(sec).filter((f) => (draft[f.key] || "").trim() !== (d[f.key] || "") && ((draft[f.key] || "").trim() !== "" || f.clearable));
  const ready = (sec) => sec.valid ? sec.valid(draft, d) : changed(sec).length > 0 || photosFor(sec).length > 0;
  const request = (sec, fields, values) => Promise.resolve(p.onSubmit({ id: `d${Date.now()}`, kind: "detailschange", type: "Details Change", section: sec.id, sectionTitle: sec.uploadTitle || sec.title, fields, values, text: fields.map((f) => `${f.label}: ${f.to}`).join(". "), status: "new", by: SIGNED_IN_AS, date: nowStamp() }));
  // Fields marked direct (time of birth, uniform sizes) are saved on the spot; a card goes up with its photos and saves straight away; anything else goes to the office as a change request.
  const send = (sec) => {
    if (!ready(sec) || busy) return;
    setBusy(true); setErr("");
    const fin = (e) => { setBusy(false); if (e) setErr(`Could not save. ${String(e && e.message || e).slice(0, 160)}`); else stop(); };
    const all = changed(sec);
    const direct = p.onSaveDirect ? all.filter((f) => f.direct) : [];
    const rest = all.filter((f) => !direct.includes(f));
    const valuesOf = (list) => { const v = {}; list.forEach((f) => { v[f.key] = draft[f.key].trim(); }); return v; };
    const submitRest = () => {
      const values = valuesOf(rest);
      if (sec.card) {
        const sent = photosFor(sec);
        return Promise.all(sent.map((f) => uploadCardPhoto(f.slot, photos[f.slot]))).then((ids) => { sent.forEach((f, i) => { values[f.key] = ids[i]; }); return p.onSaveCard({ card: sec.id, values }); });
      }
      const fields = rest.map((f) => ({ key: f.key, label: f.label, from: f.date ? shownDate(d[f.key]) || NOT_RECORDED : d[f.key] || NOT_RECORDED, to: f.date ? shownDate(draft[f.key].trim()) : draft[f.key].trim() }));
      return request(sec, fields, sec.build ? sec.build(draft, d) : values);
    };
    const first = direct.length ? Promise.resolve(p.onSaveDirect(valuesOf(direct))) : Promise.resolve();
    first.then(() => rest.length || photosFor(sec).length ? submitRest() : null).then(() => fin(), fin);
  };
  // A copy of a card, certificate or training record is sent to the office by name as a change request.
  const upload = (sec, key, label) => pickFile((file) => {
    setErr("");
    request(sec, [{ key: `${key}Copy`, label, from: NOT_RECORDED, to: file.name }], { [`${key}Copy`]: file.name }).catch((e) => setErr(`Could not send the change request. ${String(e && e.message || e).slice(0, 160)}`));
  });
  const view = (slot, label) => openCardPhoto(d[`${slot}Copy`], label).catch((e) => setErr(`Could not open the photo. ${String(e && e.message || e).slice(0, 160)}`));
  const setField = (f, v) => setDraft({ ...draft, [f.key]: v });
  const field = (sec, f) => f.date ? jsx(PhoneDateField, { label: f.label, value: draft[f.key] || "", onChange: (iso) => setField(f, iso) }, f.key)
    : f.time ? jsx(PhoneBirthTime, { label: f.label, value: draft[f.key] || "", onChange: (v) => setField(f, v) }, f.key)
    : f.address ? jsx(PhoneAddressField, { label: f.label, value: draft[f.key] || "", onChange: (v) => setField(f, v) }, f.key)
    : jsxs("label", { className: "lbdp-fieldbox", children: [jsx("span", { className: "lbdp-fieldlabel", children: f.label }), jsx("input", { className: "lbdp-field", "aria-label": f.label, type: f.type || "text", inputMode: PROFILE_NUMERIC.includes(f.key) ? "numeric" : void 0, value: draft[f.key] || "", onChange: (e) => setField(f, PROFILE_UPPER.includes(f.key) ? e.target.value.toUpperCase() : e.target.value) })] }, f.key);
  // Fields marked pair sit two to a line, so a licence number and its expiry share one line.
  const fieldList = (sec) => {
    const out = [];
    const fs = sec.edit.filter((f) => !f.needs || d[f.needs]);
    for (let i = 0; i < fs.length; i++) {
      const f = fs[i];
      if (f.photo) out.push(jsx(CardPhotoField, { title: f.label, noun: f.noun, value: photos[f.slot] || null, onChange: (v) => setPhotos((cur) => { const o = { ...cur }; if (v) o[f.slot] = v; else delete o[f.slot]; return o; }) }, f.key));
      else if (f.pair && fs[i + 1] && fs[i + 1].pair) { out.push(jsx("div", { className: "lbdp-form-pair", children: [field(sec, f), field(sec, fs[i + 1])] }, `pair${i}`)); i++; }
      else out.push(field(sec, f));
    }
    return out;
  };
  const pencil = (sec, label) => editing === "" && !pending(sec) && fieldsOf(sec).length > 0 ? lbdIconBtn(sec.build ? "Plus" : "PencilLine", label || `Edit ${sec.title}`, () => start(sec, !!sec.build), sec.build ? "" : "lbdp-edit") : null;
  const head = (sec, tool) => jsxs("h3", { className: "xh3", children: [jsx(iconLibrary(sec.icon), { className: "xhi" }), sectionHeading(sec), tool ? jsx("span", { className: "xhb lbdp-sub-tools", children: tool }) : null] });
  const uploadRows = (sec) => (typeof sec.uploads === "function" ? sec.uploads(d) : sec.uploads || []).map(([k, lab]) => jsxs("button", { type: "button", className: "lbd-row", onClick: () => upload(sec, k, lab), children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: d[`${k}Copy`] ? `Replace ${lab}` : `Add ${lab}` }) }), jsx(iconLibrary("ChevronRight"), { className: "sx-icon" })] }, `up${k}`));
  const form = (sec) => jsxs(Fragment, { children: [
    uploadRows(sec).length ? jsx("div", { className: "lbd-rows", children: uploadRows(sec) }) : null,
    jsx("div", { className: "lbdp-form", children: fieldList(sec) }),
    lbdErr(err, "err"),
    phoneButtons([{ label: "Cancel", onClick: stop, disabled: busy }, { label: busy ? "Saving" : sec.card ? "Save" : "Submit", onClick: () => send(sec), disabled: !ready(sec) || busy }])
  ] });
  const block = (sec) => jsxs(Fragment, { children: [
    head(sec, pencil(sec)),
    pending(sec) && editing !== sec.id ? jsx("p", { className: "lbdp-note", children: PROFILE_SENT }) : null,
    editing === sec.id ? form(sec) : jsx("div", { className: "lbd-rows", children: (sectionRows(sec, d).length ? sectionRows(sec, d) : [{ label: sec.title, get: () => "" }]).map((r) => r.flips ? jsx(PhoneFlips, { iso: d.dob, age: true, birthTime: d.birthTime || "", title: "Age" }, r.flips) : jsx(ProfileRow, { r, d, onView: view }, r.label || r.split[0].label)) })
  ] }, sec.id);
  const live = sections.filter((sec) => !sec.show || sec.show(d));
  // The plus on a group header: the phone's own list sits invisibly over it.
  const picker = (g, missing) => jsxs("span", { className: "xhb lbdp-pick", children: [
    lbdIconBtn("Plus", g.add),
    jsxs("select", { className: "lbdp-pick-input", "aria-label": g.choose, value: "", onChange: (e) => { const sec = missing.find((x) => x.id === e.target.value); if (sec) start(sec, true); }, children: [jsx("option", { value: "", disabled: true, children: "Choose" }), ...missing.map((sec) => jsx("option", { value: sec.id, children: sectionHeading(sec) }, sec.id))] })
  ] });
  const grouped = () => groups.flatMap((g) => {
    const mine = g.ids.map((id) => live.find((sec) => sec.id === id)).filter(Boolean);
    const missing = mine.filter((sec) => !sectionHasData(sec, d));
    return [
      jsxs("h3", { className: "xh3", children: [jsx(iconLibrary(g.icon), { className: "xhi" }), missing.length ? g.add : `${g.title} on File`, missing.length && editing === "" ? picker(g, missing) : null] }, `${g.id}h`),
      ...mine.filter((sec) => sectionHasData(sec, d) || editing === sec.id).map(block)
    ];
  });
  const added = adding ? live.find((sec) => sec.id === editing) : null;
  if (added) return jsxs("section", { className: "surface lbd-blank-card lbdp-scroll-card", "aria-label": sectionHeading(added), children: [
    jsx(Fragment, { children: phoneHead(added.icon, sectionHeading(added), lbdIconBtn("ChevronLeft", "Back", stop)) }, "h"),
    form(added)
  ] }, "add");
  return jsxs(Fragment, { children: [bar, jsx("section", { ref: list, className: "surface lbd-blank-card lbdp-scroll-card", "aria-label": label, children: groups ? grouped() : live.map(block) }, "list")] });
}

// The Contract tile, the old Employment Contract screen moved here in the same order and on the same rows: the signed documents, the job and its dates with the time with DFP, the pay rates, the award and the leave.
function ProfileContract({ p }) {
  const [docs, setDocs] = useState([]);
  const tick = useLiveTick();
  useEffect(() => {
    let alive = true;
    workerApi("/api/staffdocs/me").then((r) => { if (alive) setDocs(r.docs || []); }).catch(() => {});
    return () => { alive = false; };
  }, [tick]);
  const d = p.contract, pay = p.pay;
  const end = probationEnd(d.commenced);
  const slots = Object.values(EMPLOYMENT_DOC_SLOTS);
  const row = (label, value, extra) => jsxs("div", { className: "lbd-row", children: [infoText(label, value || NOT_RECORDED), extra || null] }, label);
  const split = (cols, cells) => jsx("div", { className: "lbd-row lbdp-split", "data-cols": cols, children: cells.map(([label, value]) => jsx("div", { className: "lbdp-split-cell", children: infoText(label, value || NOT_RECORDED) }, label)) }, cols + cells[0][0]);
  const eye = (doc, label) => jsx("span", { className: "lbd-row-tools", children: lbdIconBtn("Eye", `Open ${label}`, () => DOC_VIEW.open && DOC_VIEW.open({ title: label, load: async () => ({ blob: await (await polFetch(`/api/staffdocs/${encodeURIComponent(doc.id)}/file`)).blob() }) })) });
  const award = pay && pay.classification ? awardLinkFor(pay.classification) : null;
  const cells = contractRateCells(pay);
  const head = (icon, text) => jsxs("h3", { className: "xh3", children: [jsx(iconLibrary(icon), { className: "xhi" }), text] });
  return [
    head("briefcase", "Employment Details"),
    jsxs("div", { className: "lbd-rows", children: [
      split("1-1", [["Job Title", d.title], ["Employment Basis", d.employmentBasis]]),
      split("1-1", [["Date Commenced", shownDate(d.commenced)], [end && todayISO() > end ? "Probation Completed" : "Probation Completion Date", shownDate(end)]]),
      jsx(PhoneFlips, { iso: d.commenced || "", title: "Time with DFP" }, "tenure")
    ] }, "r2"),
    head("Wallet", "Pay Rates"),
    jsx("div", { className: "lbd-rows", children: cells.map((c) => rateRow(c.label, c.value)) }, "r3"),
    pay && (pay.classification || pay.hasOvertime) ? jsxs(Fragment, { children: [
      head("FileText", "Award And Allowances"),
      jsxs("div", { className: "lbd-rows", children: [
        pay.classification ? row("Award", pay.classification, award ? jsx("span", { className: "lbd-row-tools", children: lbdIconBtn("external", "Open the award", () => window.open(award.url, "_blank", "noopener")) }) : null) : null,
        pay.hasOvertime ? row("Allowances", "Eligible allowances are included in your hourly pay.") : null
      ] })
    ] }, "r4") : null,
    p.hasLeave ? jsxs(Fragment, { children: [
      head("Leave", "Leave Entitlements"),
      jsx("div", { className: "lbd-rows", children: split("1-1", [["Annual Leave", `${ANNUAL_LEAVE_DAYS_PER_YEAR} days a year`], ["Personal Leave", `${PERSONAL_LEAVE_DAYS_PER_YEAR} days a year`]]) })
    ] }, "r5") : null,
    head("FileSignature", "Signed Documents"),
    jsxs("div", { className: "lbd-rows", children: [
      ...EMPLOYMENT_DOCUMENTS.map((label) => {
        const doc = docs.filter((x) => x.slot === EMPLOYMENT_DOC_SLOTS[label])[0];
        return row(label, doc ? isoShown(doc.docDate) || "On File" : "", doc ? eye(doc, label) : null);
      }),
      ...docs.filter((x) => !slots.includes(x.slot)).map((x) => row(x.label || x.name || "Document", isoShown(x.docDate) || "On File", eye(x, x.label || x.name || "Document"))),
      ...MY_DOCUMENTS.notices.map((x) => row("Formal Notice", x.name))
    ] }, "r1")
  ];
}

// The payslip as a real A4 PDF, drawn at A4 size in millimetres. Opened for viewing like a policy, never through a print dialog.
// The Direct Flow Plumbing main logo (wordmark). A logo uploaded on the Development tab, Files card, replaces it on every payslip.
var PAYSLIP_LOGO_SRC = "data:image/png;base64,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";

var logoFormat = (src) => /^data:image\/jpe?g/i.test(String(src || "")) ? "JPEG" : "PNG";

// The employee address over two lines: street first, then suburb, state and postcode.
function addrLines(a) {
  const parts = String(a || "").split(",").map((x) => x.trim()).filter(Boolean);
  if (parts.length < 2) return parts;
  return [parts.slice(0, -1).join(", "), parts[parts.length - 1]];
}

var BASIS_LABEL = { FULLTIME: "Full Time", PARTTIME: "Part Time", CASUAL: "Casual", LABOURHIRE: "Labour Hire" };

// Employment Details: job title and employment basis on the first line, pay frequency on the second.
function employmentLines(emp) {
  const first = [emp.jobTitle || "", BASIS_LABEL[emp.employmentType] || ""].filter(Boolean).join(", ");
  return [first, emp.frequency ? `Paid ${String(emp.frequency).toLowerCase()}` : ""].filter(Boolean);
}

function superFundLine(sup) {
  const name = shortFundName(sup && sup.fund);
  return [name || NOT_RECORDED, sup && sup.member ? String(sup.member).trim() : ""].filter(Boolean).join(" - ");
}

// jsPDF is loaded only when a payslip is opened, so the rest of the app loads (and previews) without it.
var jsPDFClass = null;

async function loadJsPDF() {
  if (!jsPDFClass) {
    const m = await import("jspdf");
    jsPDFClass = m.jsPDF || m.default;
  }
  return jsPDFClass;
}

function makePayslipPdf(p) {
  const doc = new jsPDFClass({ unit: "mm", format: "a4", orientation: "portrait" });
  const L = 12, W = 186, R = L + W;
  // The payslip's colours are the named colours in the style sheet.
  const named = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const INK = named("--lbd-pdf-ink"), DARK = named("--lbd-dfp-dark-gray"), MID = named("--lbd-dfp-light-gray"), ORANGE = named("--lbd-dfp-orange"), RULE = named("--lbd-pdf-rule"), FILL = named("--lbd-pdf-fill");
  const e = p.employer || {};
  const emp = p.employee || {};
  const sup = p.super || {};
  const bank = p.bank || {};
  const ytd = p.ytd || {};
  const m = (n) => fmtMoney(Number(n) || 0);
  const mx = (n) => n === null || n === undefined ? NOT_RECORDED : m(n);
  const d = (iso) => iso ? fmtDMY(parseISO(iso)) : NOT_RECORDED;
  const y = (k) => ytd.complete === false ? "Not Complete" : m(ytd[k]);
  const txtc = (hex) => doc.setTextColor(hex);
  const put = (t, x, yy, o = {}) => {
    doc.setFont("helvetica", o.bold ? "bold" : "normal");
    doc.setFontSize(o.size || 10);
    txtc(o.color || INK);
    doc.text(String(t), x, yy, { align: o.align || "left", baseline: "alphabetic" });
  };
  const wrap = (t, w, size, bold) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    return doc.splitTextToSize(String(t), w);
  };
  const hline = (yy, x1, x2, hex, wd) => { doc.setDrawColor(hex || RULE); doc.setLineWidth(wd || 0.25); doc.line(x1, yy, x2, yy); };
  const boxAt = (x, yy, w, h, fill) => { doc.setDrawColor(RULE); doc.setLineWidth(0.25); if (fill) { doc.setFillColor(fill); doc.rect(x, yy, w, h, "FD"); } else doc.rect(x, yy, w, h); };
  // Logo, employee name and address on the left
  const logoSrc = p.logo || PAYSLIP_LOGO_SRC;
  let logoW = 26, logoH = 26;
  try { const ip = doc.getImageProperties(logoSrc); const k = Math.min(62 / ip.width, 26 / ip.height); logoW = ip.width * k; logoH = ip.height * k; } catch (err) { /* keep square */ }
  try { doc.addImage(logoSrc, logoFormat(logoSrc), L, 12, logoW, logoH); } catch (err) { /* no logo */ }
  put(emp.name || NOT_RECORDED, L, 52, { bold: true, size: 14 });
  addrLines(emp.address).forEach((t, i) => put(t, L, 58 + i * 5, { size: 10 }));
  // Paid By and Employment Details on the right
  const bx = 106, bw = R - bx;
  const paidLines = [].concat(wrap(e.name || "", bw - 8, 10), wrap(e.address || "", bw - 8, 10), e.abn ? [`ABN ${e.abn}`] : []);
  const paidH = 12 + paidLines.length * 5;
  boxAt(bx, 12, bw, paidH);
  put("Paid By", bx + 4, 18, { bold: true, size: 9, color: DARK });
  paidLines.forEach((t, i) => put(t, bx + 4, 24 + i * 5));
  const empLines = employmentLines(emp);
  const ey = 12 + paidH + 3;
  const empH = 12 + Math.max(1, empLines.length) * 5;
  boxAt(bx, ey, bw, empH);
  put("Employment Details", bx + 4, ey + 6, { bold: true, size: 9, color: DARK });
  empLines.forEach((t, i) => put(t, bx + 4, ey + 12 + i * 5));
  // Summary bar
  const sy = Math.max(ey + empH, 70) + 8;
  doc.setFillColor(FILL); doc.setDrawColor(RULE); doc.setLineWidth(0.25); doc.rect(L, sy, W, 17, "FD");
  const cells = [["PAY PERIOD", `${d(p.period && p.period.start)} to ${d(p.period && p.period.end)}`], ["PAYMENT DATE", d(p.paymentDate)], ["TOTAL EARNINGS", mx(p.gross)], ["NET PAY", mx(p.net)]];
  // Pay Period takes the width its dates need on one line, the other three share what is left equally.
  doc.setFont("helvetica", "bold"); doc.setFontSize(10.5);
  const w0 = Math.min(W * 0.5, Math.max(doc.getTextWidth(cells[0][1]) + 8, 44));
  const cwOf = (i) => i === 0 ? w0 : (W - w0) / 3;
  let cx = L;
  cells.forEach((c, i) => {
    if (i) { doc.setDrawColor(RULE); doc.line(cx, sy, cx, sy + 17); }
    put(c[0], cx + 4, sy + 6, { bold: true, size: 7.5, color: MID });
    put(c[1], cx + 4, sy + 13, { bold: true, size: i === 0 ? 10.5 : 12 });
    cx += cwOf(i);
  });
  let yy = sy + 17 + 10;
  const need = (h) => { if (yy + h > 276) { doc.addPage(); yy = 14; } };
  const section = (name) => {
    need(28);
    put(name, L, yy, { bold: true, size: 12, color: DARK });
    hline(yy + 2.2, L, R, ORANGE, 0.7);
    yy += 2.2;
  };
  // A table. cols are [x offset from L as a fraction, align]; rows are arrays of strings.
  const table = (cols, head, rows, totalRow) => {
    const xs = []; let acc = 0;
    cols.forEach((c) => { xs.push(acc); acc += c; });
    const posX = (i) => i === 0 ? L : L + W * (xs[i] + cols[i]);
    const draw = (cells, bold, h, hdr) => {
      need(h + 2);
      cells.forEach((c, i) => {
        const o = { bold, size: hdr ? 7.5 : 10, color: hdr ? MID : INK, align: i === 0 ? "left" : "right" };
        if (i === 0) wrap(c, W * cols[0] - 4, hdr ? 7.5 : 10, bold).slice(0, 2).forEach((t, k) => put(t, L, yy + 6 + k * 4.5, o));
        else put(c, posX(i), yy + 6, o);
      });
      yy += h;
      hline(yy, L, R);
    };
    draw(head, true, 8.5, true);
    rows.forEach((r) => draw(r, false, 9.5));
    if (totalRow) draw(totalRow, true, 9.5);
  };
  section("Salary and Wages");
  table([0.44, 0.14, 0.10, 0.16, 0.16], ["DESCRIPTION", "RATE", "HOURS", "THIS PAY", "YTD"],
    (p.lines || []).map((l) => [l.label, l.rate ? m(l.rate) : "", l.hours ? String(l.hours) : "", m(l.amount), ""]),
    ["TOTAL", "", "", mx(p.gross), y("gross")]);
  yy += 8;
  section("Tax");
  table([0.52, 0.24, 0.24], ["DESCRIPTION", "THIS PAY", "YTD"],
    (Array.isArray(p.taxLines) ? p.taxLines : []).map((t) => [t.label, m(t.amount), ""]),
    ["TOTAL", mx(p.tax), y("tax")]);
  yy += 8;
  if (Array.isArray(p.deductions) && p.deductions.length) {
    section("Deductions");
    table([0.76, 0.24], ["DESCRIPTION", "THIS PAY"], p.deductions.map((x) => [x.label, m(x.amount)]), ["TOTAL", m(p.deductionsTotal)]);
    yy += 8;
  }
  if (Array.isArray(p.reimbursements) && p.reimbursements.length) {
    section("Reimbursements");
    table([0.76, 0.24], ["DESCRIPTION", "THIS PAY"], p.reimbursements.map((x) => [x.label, m(x.amount)]), ["TOTAL", m(p.reimbursementsTotal)]);
    yy += 8;
  }
  section("Superannuation");
  const supLine = superFundLine(sup);
  const supWrapped = wrap(supLine, W, 10);
  supWrapped.forEach((t, i) => put(t, L, yy + 6 + i * 4.8));
  yy += 3 + supWrapped.length * 4.8 + 2;
  hline(yy, L, R);
  table([0.52, 0.24, 0.24], ["DESCRIPTION", "THIS PAY", "YTD"],
    (Array.isArray(sup.lines) ? sup.lines : []).map((x) => [x.label, m(x.amount), ""]),
    ["TOTAL", mx(sup.amount), y("super")]);
  yy += 8;
  section("Payment Details");
  table([0.27, 0.15, 0.20, 0.20, 0.18], ["ACCOUNT NAME", "BSB", "ACCOUNT NUMBER", "REFERENCE", "AMOUNT"],
    [[bank.accountName || NOT_RECORDED, bank.bsb || NOT_RECORDED, bank.masked || NOT_RECORDED, p.reference || NOT_RECORDED, mx(p.net)]]);
  if (Array.isArray(p.warnings) && p.warnings.length) {
    yy += 8;
    need(20);
    put("Check with the office", L, yy, { bold: true, size: 9, color: ORANGE });
    p.warnings.forEach((w, i) => wrap(w, W, 8.5).forEach((t, k) => put(t, L, yy + 5 + (i + k) * 4, { size: 8.5, color: MID })));
  }
  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    put([e.name, e.abn ? `ABN ${e.abn}` : "", e.address].filter(Boolean).join(", "), 105, 288, { size: 8, color: MID, align: "center" });
  }
  return doc.output("blob");
}

// Fetches one payslip for the view and the PDF: the figures from Xero and the payslip logo (the one uploaded on the Development tab, else the built in one).
async function loadPayslip(id, jobTitle) {
  const j = await workerApi(`/api/xero/payslips/${encodeURIComponent(id)}`);
  if (!j || !j.payslip) throw new Error(j && (j.error || j.reason) || "The payslip could not be loaded");
  let logo = "";
  try {
    const lj = await workerApi("/api/files/payslip-logo");
    if (lj && lj.found && /^data:image\/(png|jpeg);base64,/.test(lj.data || "")) logo = lj.data;
  } catch (e) { /* the built in logo is used */ }
  const slip = { ...j.payslip, logo, employer: { name: COMPANY.legalName, abn: COMPANY.abn, address: COMPANY.address } };
  return { ...slip, employee: { ...(slip.employee || {}), jobTitle: (slip.employee && slip.employee.jobTitle) || jobTitle || "" } };
}

const payslipFileName = (p) => `DFP Payslip WE ${p.period && p.period.end ? fmtDMY(parseISO(p.period.end)) : NOT_RECORDED}.pdf`;

// The Payslips tile: the Next Pay or Latest Pay card locked at the top, then the Payslip History card, whose main header stays put while the list under it scrolls: every payslip by the month it was paid, and a Financial Year row for each completed year, above that year's June. The row opens the year on its own screen. The view button on a payslip opens the payslip itself.
// A financial year is complete once its last pay in June has been made. Its pay day is the last Thursday on or before 30 June.
const fyComplete = (f, slips) => {
  if (f.closed) return true;
  const last = new Date(Number(f.fy) + 1, 5, 30);
  while (last.getDay() !== 4) last.setDate(last.getDate() - 1);
  return slips.some((s) => s.filed && s.paid >= last && s.paid <= new Date(last.getFullYear(), 5, 30));
};
const fyShort = (f) => `${String(f.fy).slice(2)}/${String(Number(f.fy) + 1).slice(2)}`;
// The pay on the top card: the pay run waiting to be filed (Next Pay), else the last one filed (Latest Pay) until the next run appears, and for someone with neither, the coming Thursday, which pays the Monday to Sunday week before it.
const topPay = (slips) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const run = slips.filter((s) => !s.filed && s.paid >= today).sort((a, b) => a.paid - b.paid)[0];
  if (run) return run;
  const last = slips.filter((s) => s.filed).sort((a, b) => b.paid - a.paid)[0];
  if (last) return { ...last, latest: true };
  const paid = nextPayday();
  return { start: addDays(paid, -10), end: addDays(paid, -4), paid };
};
function ProfilePayslips({ p, bar }) {
  const [state, setState] = useState({ status: "loading", slips: [], fy: [], why: "" });
  const [openFy, setOpenFy] = useState("");
  const historyList = useRef(null);
  const place = useRef(0);
  useEffect(() => {
    let alive = true;
    workerApi("/api/xero/payslips").then((data) => {
      if (!alive) return;
      if (data && data.found) setState({ status: "ok", slips: (data.slips || []).map((x) => ({ id: x.id, start: parseISO(x.start), end: parseISO(x.end), paid: parseISO(x.paid), net: x.net, filed: x.filed !== false })), fy: Array.isArray(data.fyStats) ? data.fyStats : [], why: "" });
      else setState({ status: "failed", slips: [], fy: [], why: data && data.reason || "No matching Xero record" });
    }).catch((e) => { if (alive) setState({ status: "failed", slips: [], fy: [], why: String(e && e.message || e).slice(0, 200) }); });
    return () => { alive = false; };
  }, []);
  // Coming back from a year, the history list returns to the place it was left.
  useLayoutEffect(() => { if (!openFy && historyList.current) historyList.current.scrollTop = place.current; }, [openFy]);
  // The payslip is the A4 document, built from the Xero figures when it is opened.
  const viewSlip = (id) => DOC_VIEW.open && DOC_VIEW.open({ title: "Payslip", load: async () => {
    const slip = await loadPayslip(id, p.jobTitle);
    await loadJsPDF();
    return { blob: makePayslipPdf(slip), name: payslipFileName(slip) };
  } });
  const card = (label, cls, children) => jsx("section", { className: "surface lbd-blank-card " + cls, "aria-label": label, children }, label);
  if (state.status !== "ok") return jsxs(Fragment, { children: [bar, card("Payslips", "lbdp-scroll-card", state.status === "loading" ? jsx("p", { className: "lbdp-note", children: "Loading" }) : lbdErr(state.why))] });
  const money = (n) => n === null || n === void 0 ? NOT_RECORDED : fmtMoney(n);
  const line = (label, value, extra, onClick, cls) => jsxs(onClick ? "button" : "div", { type: onClick ? "button" : void 0, className: cls ? "lbd-row " + cls : "lbd-row", onClick, children: [infoText(label, value), extra || null] }, label + value);
  const year = state.fy.find((f) => f.fy === openFy);
  if (year) {
    const rows = [["Gross Pay", money(year.gross)], ["Tax Withheld", money(year.tax)], ["Net Pay", money(year.net)], ["Super Paid", money(year.super)], ["Pays", String(year.runs)], ["First Paid", shownDate(year.firstPaid)], ["Final Paid", shownDate(year.lastPaid)], ["Total Hours Worked", Number(year.worked || 0).toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })]];
    const title = `${fyShort(year)} Financial Year`;
    return card(title, "lbdp-scroll-card", [
      jsx(Fragment, { children: phoneHead("finance", title, lbdIconBtn("ChevronLeft", "Back", () => setOpenFy("")), "var(--lbd-chartreuse)") }, "h"),
      jsx("div", { className: "lbd-rows", children: rows.map(([l, v]) => rateRow(l, v)) }, "r")
    ]);
  }
  const filed = state.slips.filter((s) => s.filed);
  const top = topPay(state.slips);
  // The latest pay stays on the top card and joins the history once the next run appears.
  const months = [];
  filed.filter((s) => !(top.latest && s.id === top.id)).forEach((s) => {
    const label = `${MON_FULL[s.paid.getMonth()]} ${s.paid.getFullYear()}`;
    const last = months[months.length - 1];
    if (last && last.label === label) last.items.push(s); else months.push({ label, items: [s] });
  });
  const openYear = (fy) => { place.current = historyList.current ? historyList.current.scrollTop : 0; setOpenFy(fy); };
  // A completed year is one row: its icon and "Financial Year" on the top line, the year under it.
  const yearRow = (f) => jsx("div", { className: "lbd-rows lbdp-fy", children: jsxs("div", { className: "lbd-row", children: [
    jsxs("span", { className: "lbd-row-text", children: [jsxs("span", { className: "lbdp-fy-title", children: [jsx(iconLibrary("finance"), { className: "xhi" }), "Financial Year"] }), jsx("span", { children: f.label })] }),
    jsx("span", { className: "lbd-row-tools", children: lbdIconBtn("ChevronRight", `Open the ${f.label} financial year`, () => openYear(f.fy)) })
  ] }) }, "fy" + f.fy);
  // Newest first: each completed year goes in above the first month that falls inside it.
  const waiting = state.fy.filter((f) => fyComplete(f, filed)).sort((a, b) => b.fy.localeCompare(a.fy));
  const list = [];
  months.forEach((m) => {
    while (waiting.length && m.items[0].paid <= new Date(Number(waiting[0].fy) + 1, 5, 30)) list.push(yearRow(waiting.shift()));
    list.push(
      jsxs("h3", { className: "xh3 lbdp-sub", children: [jsx(iconLibrary("FileText"), { className: "xhi" }), m.label] }, "h" + m.label),
      jsx("div", { className: "lbd-rows", children: m.items.map((s) => line(`Paid ${fmtDMY(s.paid)}`, `${fmtDMY(s.start)} to ${fmtDMY(s.end)}`, jsx("span", { className: "lbd-row-tools", children: lbdIconBtn("Eye", `View payslip paid ${fmtDMY(s.paid)}`, () => viewSlip(s.id)) }))) }, "r" + m.label)
    );
  });
  waiting.forEach((f) => list.push(yearRow(f)));
  return jsxs(Fragment, { children: [
    bar,
    card(top.latest ? "Latest Pay" : "Next Pay", "lbdp-nextpay", [
      jsx(Fragment, { children: phoneHead("CalendarDays", top.latest ? "Latest Pay" : "Next Pay") }, "h"),
      jsxs("div", { className: "lbd-row", children: [infoText(`${fmtDMY(top.start)} to ${fmtDMY(top.end)}`, `${top.latest ? "Paid" : "Due"} ${fmtDMY(top.paid)}`), jsx("span", { className: "lbd-row-tools", children: jsx("button", { type: "button", className: "ibtn", "aria-label": top.latest ? "View latest payslip" : "View next payslip", title: top.latest ? "View latest payslip" : "View next payslip", disabled: !top.id, onClick: () => viewSlip(top.id), children: jsx(iconLibrary("Eye"), { strokeWidth: 1.2, absoluteStrokeWidth: true }) }) })] }, "r")
    ]),
    card("Payslip History", "lbdp-history-card", [
      jsx(Fragment, { children: phoneHead("FileText", "Payslip History") }, "h"),
      jsx("div", { ref: historyList, className: "lbdp-history-scroll", children: list.length ? list : jsx("p", { className: "lbdp-note", children: "No Payslips Yet" }) }, "l")
    ])
  ] });
}

function PhoneProfile({ p, tab, setTab }) {
  const bar = jsx("section", { className: "surface lbd-blank-card lbdp-profile-tabs", "aria-label": "Profile Sections", children: jsx("div", { className: "lbdp-tabtiles", children: PROFILE_TILES.map(([id, label, icon]) => jsxs("button", { type: "button", className: "tile tile-bumblebee" + (tab === id ? " on" : ""), "aria-current": tab === id ? "page" : void 0, "aria-label": label, onClick: () => setTab(id), children: [jsx(iconLibrary(icon), { className: "sx-icon" }), jsx("span", { children: label })] }, id)) }) });
  if (tab === "payslips") return jsx(ProfilePayslips, { p, bar });
  const label = PROFILE_TILES.find((t) => t[0] === tab)[1];
  if (tab === "contract") return jsxs(Fragment, { children: [bar, jsx("section", { className: "surface lbd-blank-card lbdp-scroll-card", "aria-label": label, children: jsx(ProfileContract, { p }) })] });
  return jsx(ProfileSections, { sections: tab === "records" ? RECORD_SECTIONS : PROFILE_SECTIONS, groups: tab === "records" ? RECORD_GROUPS : void 0, bar, label, p }, tab);
}

// TASK LIST: the Tasks button of the phone footer. These are the desktop's own two cards, Today's Focus and the task card, from the core. The only difference is which tasks they read: every task assigned to the person signed in, plus their own.
function PhoneTasks({ openId, onOpened }) {
  const tl = useLbdTaskLists("Phone", null, useMyTasks);
  const { setFocus, fOpenToday, setDetId, fApi, closeForm } = tl;
  const [want, setWant] = useState("");
  useEffect(() => { if (openId) { setWant(openId); closeForm(); if (onOpened) onOpened(); if (fApi.reload) fApi.reload(); } }, [openId]);
  // The notice's task is shown on its own, with its details: first its list, then the task, as changing list clears the open task.
  const target = want ? (fApi.tasks || []).find((t) => t.id === want) : null;
  const list = target ? (target.done ? "done" : fOpenToday.some((t) => t.id === target.id) ? "today" : "all") : "";
  useEffect(() => { if (list) setFocus(list); }, [list]);
  useEffect(() => {
    if (!list || tl.focus !== list) return;
    setDetId(want);
    setWant("");
  }, [list, tl.focus]);
  return jsxs("div", { className: "sx phn lbdp-desk", children: [jsx(LbdTodaysFocus, { tl }), jsx(LbdComponentTasks, { tl })] });
}

// TODAY'S TASKS: the Dashboard card with the Today's Focus icon and ring in the middle, counting the same tasks as the Task List. A tap opens the Task List.
function PhoneTaskCard({ onOpen }) {
  const { fOpenToday, fDoneToday } = useLbdTaskLists("Phone", null, useMyTasks);
  return jsxs("button", { type: "button", className: "surface lbd-blank-card lbdp-half-card lbdp-tasks-card", "aria-label": `Today\u2019s Tasks, ${fOpenToday.length} due`, onClick: onOpen, children: [
    jsxs("div", { className: "xh3", children: [jsx(iconLibrary("target"), { className: "xhi" }), "Today\u2019s Tasks"] }),
    jsx("div", { className: "lbdp-tasks-wheel", children: jsx("span", { className: "sx phn", children: jsx(LbdTaskRing, { open: fOpenToday.length, done: fDoneToday.length }) }) })
  ] });
}

function BusinessPhone({ onPick, onHome, counts, unread, onBell, hasLeave, profile, onProfileView, startView, onStarted }) {
  const bell = { unreadCount: unread, onBell };
  const wx = useLocalWeather();
  // A screen that is not the Dashboard (the Timesheets week) hands the person back to the phone app on the screen its footer icon stands for.
  // startView is the screen the core asks for. "tasks:id" is the Task List opened on one task (a tapped notice).
  const [view, setView] = useState(String(startView || "home").split(":")[0]);
  const [openTask, setOpenTask] = useState(String(startView || "").startsWith("tasks:") ? String(startView).slice(6) : "");
  const [profileTab, setProfileTab] = useState("profile");
  // The first screen is already set above. This only moves a phone app that is open when the core asks for another screen.
  const opened = useRef(false);
  useEffect(() => {
    const first = !opened.current;
    opened.current = true;
    if (!startView) return;
    if (!first) {
      const [v, id] = String(startView).split(":");
      setView(v);
      if (v === "tasks" && id) setOpenTask(id);
    }
    if (onStarted) onStarted();
  }, [startView]);
  // The core fetches the staff record and the pay rates while the Profile screen is open.
  useEffect(() => { if (onProfileView) onProfileView(view === "profile"); return () => { if (onProfileView) onProfileView(false); }; }, [view]);
  // Tapping Dashboard or Calendar counts up, which gives the calendar a new key, so it opens again on today.
  const [calKey, setCalKey] = useState(0);
  const tile = ([id, label, icon], accent, place) => jsxs("button", { type: "button", className: "tile" + (accent ? " tile-" + accent : "") + (place ? " " + place : ""), "aria-label": counts[id] > 0 ? `${label}, ${counts[id]} waiting` : label, onClick: () => { if (id === "profile" || id === "hub") setView(id); else onPick(id); }, children: [
    jsx(iconLibrary(icon), { className: "sx-icon" }),
    PHONE_ICON_ONLY.includes(id) ? null : jsx("span", { children: label }),
    counts[id] > 0 ? jsx("span", { className: "count", children: counts[id] }) : null
  ] }, id);
  // Not tappable: the Weather card shows the suburb you are in under its heading, then today's temperature with the sky above it and the UV gauge (arc, number, word) straight on the card, the way the Today card shows the date. The sky and temperature are as tall as the gauge.
  const weather = jsxs("section", { className: "surface lbd-blank-card lbdp-half-card lbdp-weather-card", "aria-label": wx ? `Weather, ${Math.round(wx.temp)} degrees, UV ${wx.uv}, ${uvWord(wx.uv)}` : "Weather, not available", children: [
    jsxs("div", { className: "xh3", children: [jsx(iconLibrary("CloudSun"), { className: "xhi" }), "Weather"] }),
    wx && wx.place ? jsx("p", { className: "lbdp-weather-place", children: wx.place }) : null,
    jsxs("div", { className: "lbdp-weather", children: [
      jsxs("div", { className: "lbdp-weather-now", children: [wx ? jsx(WxArt, { kind: wxKind(wx.code), day: wx.day }) : null, jsx("span", { className: "lbdp-weather-temp", children: wx ? `${Math.round(wx.temp)}\u00b0` : "--" })] }),
      jsx("div", { className: "lbdp-weather-uv", children: jsx(UvGauge, { value: wx ? wx.uv : 0, number: wx ? String(wx.uv) : "--", word: wx ? void 0 : "UV" }) })
    ] })
  ] });
  // The DFP tile is the logo alone and opens Company Details; it sits at the end of the Safety First card. The Test and Tag tile is only its logo for now.
  const logoTile = jsx("button", { type: "button", className: "tile", "aria-label": "Company Details", onClick: () => setView("company"), children: jsx(iconLibrary("DFP"), {}) }, "logo");
  // A blank tile holds Leave's place for someone who has no leave.
  const blankTile = (key) => jsx("div", { className: "tile tile-blank", "aria-hidden": "true" }, key);
  const testTagTile = jsx("button", { type: "button", className: "tile", "aria-label": "Test & Tag", title: "Test & Tag", children: jsx(iconLibrary("TestTag"), { className: "sx-icon" }) }, "testtag");
  // Down the screen, two halves to a row: Weather beside the four safety tiles, four loose tiles (icons Bumblebee) beside Today's Tasks, then down at the footer Today (tapping it opens the calendar) beside four more.
  const tasksCard = jsx(PhoneTaskCard, { onOpen: () => pick("tasks") });
  const safety = jsx("div", { className: "lbdp-tiles lbdp-tiles-two", children: [tile(["ppe", "PPE Bag", "PPEBag1"]), testTagTile, tile(["injuryreport", "First Aid", "FirstAid"]), logoTile] });
  const today = jsx(LbdCalendar, { todayCard: true, phone: true, onOpen: () => pick("calendar") }, calKey);
  const personal = jsx("div", { className: "lbdp-tiles lbdp-tiles-two", children: [tile(["profile", "Profile", "User"], "bumblebee"), tile(["timesheets", "Timesheets", "Clock"], "bumblebee"), hasLeave ? tile(["leave", "Leave", "Leave"], "bumblebee") : blankTile("blank-leave"), tile(["myincentives", "Incentives", "Trophy"], "bumblebee")] });
  const daily = jsx("div", { className: "lbdp-tiles lbdp-tiles-two", children: [tile(["vehiclereport", "Vehicles", "Car"]), tile(["makerequest", "Requests", "MessagesSquare"]), tile(["receipts", "Receipts", "Receipt"]), tile(["hub", "The Hub", "resources"])] });
  let upper;
  if (view === "hub") upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsx(LbdHub, { phone: true }) });
  else if (view === "company") upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsx(PhoneCompany, {}) });
  else if (view === "onsite") upper = jsxs("div", { className: "lbdp-upper lbdp-onsite", children: [jsx(iconLibrary("Reservoir On-Site Logo"), { className: "lbdp-onsite-logo" }), jsx("p", { className: "lbdp-onsite-note", children: ["Something", "new", "is", "coming."].map((w, i) => jsx("span", { className: "lbdp-onsite-word", style: { "--i": i }, children: w }, w)) })] });
  else if (view === "profile") upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsx(PhoneProfile, { p: profile, tab: profileTab, setTab: setProfileTab }) });
  else if (view === "tasks") upper = jsx("div", { className: "lbdp-upper", children: jsx(PhoneTasks, { openId: openTask, onOpened: () => setOpenTask("") }) });
  else if (view === "calendar") upper = jsx("div", { className: "lbdp-upper", children: jsx(LbdCalendar, { noHead: true, phone: true }, calKey) });
  else upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsxs("div", { className: "lbdp-pair lbdp-pair-dash", children: [weather, safety, personal, tasksCard, today, daily] }) });
  const pick = (id) => { if (id === "home" || id === "calendar") { setView(id); setCalKey((k) => k + 1); } else if (id === "profile" || id === "hub" || id === "onsite" || id === "tasks") setView(id); else if (id === "email") onPick("myemail"); };
  // The screen's accent colour: Profile (and Records) is Bumblebee like Team Profiles, every other screen (Dashboard, Calendar) keeps DFP Orange.
  const accent = view === "profile" ? "bumblebee" : "";
  return jsx(PhoneTemplate, { onHome, fill: view === "hub" || view === "company", onsite: view === "onsite", title: view === "tasks" ? "Task List" : view === "calendar" ? "Calendar" : view === "onsite" ? "" : view === "company" ? "Company Details" : view === "hub" ? "The Hub" : view === "profile" ? "Profile" : "Dashboard", accent, bell, hub: { active: view === "hub", onHub: () => pick("hub") }, footer: jsx(PhoneFooter, { accent, active: view === "home" ? "home" : view === "profile" ? "profile" : view === "calendar" ? "calendar" : view === "tasks" ? "tasks" : "", onPick: pick }), children: [jsx(Fragment, { children: upper }, "upper")] });
}

// A SCREEN THAT THE CORE OWNS. The core keeps the data and the saving (a timesheet week, say) and draws it in the phone template here: the top bar and the footer (both locked in place), and between them the screen body, which holds the header bar with the screen name and the cards and is the only part that scrolls. frame carries what the core knows: the unread count, the bell, and what a footer icon does.
function PhoneScreen({ title, frame, accent, footerId, popup, children }) {
  return jsx(PhoneTemplate, { title, accent, popup, fill: true, bell: { unreadCount: frame.unread, onBell: frame.onBell }, onHome: () => frame.onPick("home"), footer: jsx(PhoneFooter, { accent, active: footerId, onPick: frame.onPick }), children });
}

// NOTIFICATIONS: the bell on a phone. The screen is LbdNotifications in the core (Part 1, NOTIFICATIONS); this only puts it in the phone template.
function PhoneNotifications({ frame }) {
  return jsx(PhoneScreen, { title: "Notifications", frame, footerId: "home", children: jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsx(LbdNotifications, {}) }) });
}

// MY EMAIL: the Email button of the phone footer. Weir itself, shown in a frame on the signed in person's own mailbox, above the phone footer with Email marked. Weir asks for the session when it is ready and asks to be closed when the person goes back; only Weir's own address is heard or answered.
const WEIR_URL = "https://weir.directflow.com.au/";
function PhoneEmail({ frame: nav }) {
  const frame = useRef(null);
  const back = useRef(null);
  back.current = () => nav.onPick("home");
  useEffect(() => {
    const origin = new URL(WEIR_URL).origin;
    const hear = (e) => {
      if (e.origin !== origin || !frame.current || e.source !== frame.current.contentWindow || !e.data) return;
      if (e.data.type === "weir-ready") e.source.postMessage({ type: "reservoir-session", session: sessionRead() }, origin);
      else if (e.data.type === "weir-close") back.current();
    };
    window.addEventListener("message", hear);
    return () => window.removeEventListener("message", hear);
  }, []);
  return jsxs("div", { className: "lbdp lbdp-weir", children: [jsx("iframe", { ref: frame, src: WEIR_URL, title: "Email", allow: "web-share; clipboard-read; clipboard-write" }), jsx(PhoneFooter, { active: "email", onPick: nav.onPick })] });
}

// The icon each timesheet status shows in its card header.
const PHONE_STATUS_ICON = { notstarted: "Circle", draft: "PencilLine", submitted: "Hourglass", approved: "CircleCheck", processed: "CircleCheck", rejected: "X" };

// What leave a day of the week is called in its detail line.
const LEAVE_DAY_LABELS = { annual_leave: "Annual Leave", personal_leave: "Personal Leave" };

const weekRange = (monday) => `${fmtDMY(monday)} to ${fmtDMY(addDays(monday, 6))}`;

// A card heading: the icon, the title, and the buttons at the right.
function phoneHead(icon, text, buttons, iconColour) {
  return jsxs("div", { className: "card-heading", children: [jsxs("div", { className: "heading-label", children: [jsx(iconLibrary(icon), { className: "sx-icon", style: iconColour ? { color: iconColour } : void 0 }), jsx("h2", { children: text })] }), buttons ? jsx("div", { className: "xhb", children: buttons }) : null] });
}

// An hours total that stands out: the figure large in the accent, its unit as any row note.
function phoneHours(figure, accent) {
  return jsxs("span", { className: "lbd-row-note", style: accent ? { "--accent": accent } : void 0, children: [jsx("span", { className: "lbdp-figure", children: figure }), " hrs"] });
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
  const tint = { "--accent": statusColour(status) };   // the whole week is accented to where it has got to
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
    jsxs("section", { ref: mark, className: "surface lbd-blank-card", style: tint, "aria-label": "Week Total", children: [
      phoneHead("Clock", "Week Total", lbdIconBtn("ChevronLeft", "Back", onBack)),
      jsx("div", { className: "lbd-rows", children: jsxs("div", { className: "lbd-row", children: [
        jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: range }), jsx("span", { className: "lbdp-status " + status, style: { "--status": statusColour(status) }, children: statusLabel(status) })] }),
        phoneHours(total)
      ] }) })
    ] }, "week"),
    jsxs("section", { className: "surface lbd-blank-card", style: tint, "aria-label": "Daily Hours", children: [
      phoneHead("CalendarDays", "Daily Hours"),
      jsx("div", { className: "lbd-rows", children: days.map(dayItem) }),
      ...totals.map(totalsBlock),
      ...(notes || []).map((n, k) => lbdErr(n, "note" + k)),
      submit ? jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Submit", submit.onSubmit, submit.disabled) }, "submit") : null
    ] }, "days"),
    done ? jsxs("section", { className: "surface lbd-blank-card", style: tint, "aria-label": done.title, children: [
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
  const heroTitle = hero && hero.kind !== "open" ? "Latest Week" : "Current Week";
  const fromReservoir = (it) => { const p = periods[keyOf(it.monday)]; return !!p && p.status === "submitted"; };
  const rest = items.filter((it) => it !== hero && fromReservoir(it));
  const xeroOnly = items.filter((it) => it !== hero && !fromReservoir(it));
  const weekRows = (list, big) => jsx("div", { className: "lbd-rows", children: list.map((it) => jsx("div", { className: "lbd-item", children: jsxs("div", { className: "lbd-row", children: [
    lbdDateTile(it.monday),
    jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: weekRange(it.monday) }), jsx("span", { className: "lbdp-status " + it.status, style: { "--status": statusColour(it.status) }, children: statusLabel(it.status) })] }),
    big ? phoneHours(it.hours, statusColour(it.status)) : jsx("span", { className: "lbd-row-note", children: `${it.hours} hrs` }),
    jsx("span", { className: "lbd-row-tools", children: lbdIconBtn("ChevronRight", `Timesheet ${weekRange(it.monday)}`, it.onOpen) })
  ] }) }, it.key)) });
  const card = (icon, title, rows) => jsxs("section", { className: "surface lbd-blank-card", "aria-label": title, children: [phoneHead(icon, title), rows] }, title);
  const noteRow = (text, key) => jsx("div", { className: "lbd-row", children: jsx("span", { className: "lbd-row-text", children: jsx("span", { children: text }) }) }, key);
  return jsx(PhoneScreen, { title: "Timesheets", frame, accent: "bumblebee", footerId: "profile", children: [
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": heroTitle, children: [
      phoneHead("CalendarDays", heroTitle, lbdIconBtn("ChevronLeft", "Back", onBack), hero ? statusColour(hero.status) : void 0),
      !xeroReady ? jsx("div", { className: "lbd-rows", children: noteRow("Reading your timesheets", "load") }) : null,
      xero && xero.status === "ok" && xero.note ? jsx("div", { className: "lbd-rows", children: noteRow(xero.note, "note") }) : null,
      xero && xero.status === "failed" ? lbdErr(`Could not read your Xero timesheets. ${xero.why || ""}`, "failed") : null,
      hero ? weekRows([hero], true) : null
    ] }, "current"),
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
      jsx("div", { className: "lbdp-form", children: clerical ? [typeField, hoursWheels] : [typeField, timeField("Start Time", "start"), timeField("Finish Time", "end")] }),
      valid ? null : lbdErr(clerical ? "Add some time for the day." : "Invalid time. Finish must be after start.", "invalid"),
      jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Save", onDone, !valid) }, "save")
    ] }, "time")
  ] });
}

// THE LEAVE SCREENS. Leave (the balance, a card for each kind of leave) and Request Leave (new or edit). Both are drawn here from the core's leave data, and the saving stays in the core.
const leaveRange = (l) => l.from === l.to ? fmtDMY(parseISO(l.from)) : `${fmtDMY(parseISO(l.from))} to ${fmtDMY(parseISO(l.to))}`;
// Leave is paid on the pay day of the week it ends in.
const leavePaid = (l, now) => payDay(mondayOf(parseISO(l.to))) <= now;
const leaveDayCount = (l) => { const n = leaveDays(l).length; return `[${n} ${n === 1 ? "day" : "days"}]`; };

// props: frame, leave (the person's leave), declined, balance, loaded, error, notice ("edit" or "cancel" when a request has just gone to the office), onDismissNotice, onBack, onRequest, onEdit(leave), onCancel(leave)
function PhoneLeave({ frame, leave, declined, balance, loaded, error, notice, onDismissNotice, onRequest, onEdit, onCancel }) {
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
        tag ? jsx("span", { className: "lbdp-status " + status, style: { "--status": statusColour(status) }, children: tag }) : null,
        last ? jsx("span", { children: last }) : null
      ] }),
      canChange ? jsxs("span", { className: "lbd-row-tools", children: [lbdIconBtn("PencilLine", `Edit ${leaveLabel(l)}`, () => onEdit(l)), lbdIconBtn("X", `Cancel ${leaveLabel(l)}`, () => setConfirm(l))] }) : null
    ] }) }, l.id);
  };
  const noteRow = (text) => jsx("div", { className: "lbd-rows", children: jsx("div", { className: "lbd-row", children: jsx("span", { className: "lbd-row-text", children: jsx("span", { children: text }) }) }) });
  const listCard = (icon, title, items, tag, status, empty, fill) => jsxs("section", { className: fill ? "surface lbd-blank-card lbdp-scroll-card" : "surface lbd-blank-card", "aria-label": title, children: [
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
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Request Leave", children: [
      phoneHead("Leave", "Request Leave", lbdIconBtn("Plus", "Request Leave", onRequest)),
      jsx("div", { className: "lbd-rows", children: jsxs("div", { className: "lbd-row", children: [
        jsxs("span", { className: "lbd-row-text", children: [
          jsx("span", { children: "Your Balance" }),
          jsx("span", { children: annualHours === null ? (loaded ? "No balance yet" : "Reading balance") : `${Math.round(annualHours / dayHours * 10) / 10} days at ${dayHours} hours a day` })
        ] }),
        annualHours === null ? null : phoneHours(fmtHours(annualHours * 60))
      ] }) }),
      lbdErr(error, "error")
    ] }, "balance"),
    pending.length > 0 ? listCard("Hourglass", "Pending Leave", pending, "Pending", "submitted") : null,
    listCard("CalendarCheck", "Approved Leave", comingUp, "Approved", "approved", "No approved leave yet"),
    listCard("Archive", "Leave History", history, "Processed", "processed", "No leave history yet", true),   // fills the screen down to the gap above the footer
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
    ...phoneEndCard([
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
      jsx("div", { className: "lbdp-form", children: jsx("textarea", { className: "lbdp-field lbdp-textarea", "aria-label": "Reason for leave", maxLength: 500, value: reason, onChange: (e) => setReason(e.target.value) }) })
    ] }, "reason") : null
    ], jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Submit", submit, !ready || busy) }, "submit"))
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
    jsx("div", { className: "lbdp-form", children: jsx("textarea", { className: "lbdp-field lbdp-textarea", "aria-label": aria, maxLength, value, onChange: (e) => onChange(e.target.value) }) })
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
        jsx("span", { className: "lbdp-status" + (flagged ? " new" : ""), style: flagged ? void 0 : { "--status": statusColour(key) }, children: flagged ? "Updated, tap to read" : word })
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
    sub ? jsx("span", subAccent ? { className: "lbdp-status new", children: sub } : { children: sub }) : null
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
    ...phoneEndCard([
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": subject, children: [
      phoneHead("MessagesSquare", subject, lbdIconBtn("ChevronLeft", "Back", reset)),
      REQUEST_CHOICES[subject] || subject === "Test and Tag" ? jsxs("div", { className: "lbdp-form", children: [
        REQUEST_CHOICES[subject] ? phoneSelect({ label: subject === "Fuel Card" ? "Replacement Type" : "Type", aria: subject === "Fuel Card" ? "Replacement type" : "Re-tag type", value: choice, placeholder: "Select an Option", options: sortOtherLast(REQUEST_CHOICES[subject]).map((x) => [x, x]), onChange: setChoice }) : null,
        subject === "Test and Tag" ? phonePhotoField(photos.length, setPhotos) : null
      ] }) : null
    ] }, "subject"),
    subject === "Replacement Tools" ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Tools Needed", children: [phoneHead("Archive", "Tools Needed"), toolRows] }, "tools") : null,
    subject === "Test and Tag" ? null : phoneTextCard("FileText", subject === "Fuel Card" ? "What Happened" : subject === "Replacement Tools" ? "Reason" : "Description", "Request details", text, setText),
    subject === "Test and Tag" && photos.length ? phoneUploadsCard(photos.map((x) => ({ name: x.file.name, url: x.view || x.thumb })), (i) => setPhotos((list) => list.filter((_, idx) => idx !== i))) : null
    ], jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Submit", submit, !ready) }, "submit"))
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
    ...phoneEndCard([
    phoneDetailCard(r, onBack),
    r.photos && r.photos.length ? phonePhotosCard(r.photos) : null,
    r.notes.length ? phoneNotesCard(r.notes) : null,
    canReply ? phoneTextCard("MessagesSquare", "Reply to the Office", "Reply to the office", reply, setReply) : null
    ], canReply ? jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Send Reply", sendReply, !reply.trim()) }, "reply") : null)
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
    ...phoneEndCard([
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Add a Receipt", children: [
      phoneHead("Receipt", "Add a Receipt", lbdIconBtn("ChevronLeft", "Back", onBack)),
      jsxs("div", { className: "lbdp-form", children: [
        phoneSelect({ label: "Receipt Type", aria: "Receipt type", value: kind, placeholder: types.length > 1 ? "Company Receipt or Reimbursement" : "Choose Receipt Type", options: types, onChange: setKind }),
        jsx(PhoneFileField, { label: "Photo or File", text: files.length ? "Add More Photos" : "Take Photo or Choose File", accept: "image/*,application/pdf", onFiles: (list) => { take(list); setMsg(""); } })
      ] }),
      lbdErr(msg, "msg")
    ] }, "add"),
    files.length ? phoneUploadsCard(files.map((x) => ({ name: x.file.name, url: x.url })), dropOne) : null,
    files.length && kind === "reimbursement" ? phoneTextCard("FileText", "Optional Notes", "Notes for the office", note, setNote, 300) : null
    ], jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Submit", () => { if (ready && !busy) setAsk(true); }, !ready || busy) }, "submit")),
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

// The top card holds a tile for every vehicle, six to a row: the rego over the driver's first name, or the rego alone when nobody has it. props: frame, fleet, staff, onPick(vehicle id)
function PhoneVehicles({ frame, fleet, staff, onPick }) {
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
    jsx("section", { className: "surface lbd-blank-card", "aria-label": "Vehicle Tiles", children: vehicles.length === 0
      ? jsx("p", { className: "lbdp-note", children: "Nothing to show yet. If this keeps happening, close the app and sign in again." })
      : jsx("div", { className: "lbdp-tiles lbdp-tiles-six", children: vehicles.map((f) => {
        const first = incentiveFirst(preferredFull(fullDriverName(f.driver, staff)));
        return jsxs("button", { type: "button", className: "tile", "aria-label": `${f.rego || NOT_RECORDED}${first ? `, ${first}` : ""}`, onClick: () => onPick(f.id), children: [jsx("span", { children: f.rego || NOT_RECORDED }), first ? jsx("span", { children: first }) : null] }, f.id);
      }) }) }, "top"),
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
    ...phoneEndCard([
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "DFP Provided Tools", children: [
      phoneHead("ClipboardCheck", "DFP Provided Tools", lbdIconBtn("ChevronLeft", "Back", onBack)),
      state.status === "loading" ? jsx("p", { className: "lbdp-note", children: "Reading the tools" }) : null,
      state.items.length ? jsx("p", { className: "lbdp-note", children: `${doneCount} of ${state.items.length} on board` }) : null,
      state.status === "failed" ? lbdErr(state.why || "Could not read the tools.", "why") : null
    ] }, "top"),
    ...groups.map((g) => jsxs("section", { className: "surface lbd-blank-card", "aria-label": g.name, children: [
      phoneHead("Archive", g.name),
      jsx("div", { className: "lbd-rows", children: g.rows.map((t) => phoneTickRow({ id: t.id, label: t.item, sub: t.spec, on: onBoard(t) || !!on[t.id], word: onBoard(t) ? "On Board" : void 0, onToggle: () => setOn((o) => ({ ...o, [t.id]: !o[t.id] })) })) })
    ] }, g.name))
    ], state.status === "ok" && state.items.length ? jsx("div", { className: "lbdp-actions", children: lbdMainBtn(busy ? "Saving" : "Save", save, busy || state.items.every(onBoard)) }, "save") : null, lbdErr(msg, "msg"))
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

// Buttons at the bottom of a screen always finish a card: they join the last card drawn, after its last row. Nothing to add leaves the cards as they are.
function phoneEndCard(cards, ...tail) {
  const list = cards.flat().filter(Boolean);
  const extra = tail.filter(Boolean);
  if (!list.length || !extra.length) return list;
  const last = list[list.length - 1];
  return [...list.slice(0, -1), cloneElement(last, {}, ...[].concat(last.props.children), ...extra)];
}

// A row of buttons at the end of a card: the last is the main action, any before it are Cancel style.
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
    ...phoneEndCard([
      ...phoneEndCard([
    editing
      ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Edit Request", children: [
        phoneHead("PencilLine", "Edit Request", jsxs(Fragment, { children: [lbdIconBtn("Upload", "Add a photo", () => pickPhotos((results) => actions.onSetPhotos([...(r.photos || []), ...results]))), actions.onDuplicate ? lbdIconBtn("Copy", "Duplicate request", () => { actions.onDuplicate(); setDupMade(true); }) : null] })),
        jsxs("div", { className: "lbdp-form", children: [
          phoneSelect({ label: "Requested By", aria: "Requested by", value: dBy, placeholder: "Select an Option", options: [...new Set([...(actions.staffNames || []), ...(dBy ? [dBy] : [])])].map((n) => [n, n]), onChange: setDBy }),
          jsx(PhoneSubjectField, { label: "Subject", value: dSubject, onChange: setDSubject, subjects: actions.subjects }),
          jsxs("label", { className: "lbdp-fieldbox", children: [jsx("span", { className: "lbdp-fieldlabel", children: "Details" }), jsx("textarea", { className: "lbdp-field lbdp-textarea", "aria-label": "Request details", value: dText, onChange: (e) => setDText(e.target.value) })] })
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
    canNote && notePhotos.length ? phoneUploadsCard(photoFiles(notePhotos), (i) => setNotePhotos((list) => list.filter((_, idx) => idx !== i))) : null
      ], canNote ? jsxs("div", { className: "lbdp-actions", children: [lbdIconBtn("Upload", "Add a photo", () => pickPhotos((results) => setNotePhotos((list) => [...list, ...results]))), lbdMainBtn(asking ? "Send Note" : "Add Note", sendNote, !note.trim())] }, "note") : null),
    awaiting && isDriver ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Money Received", children: [
      phoneHead("Receipt", "Money Received"),
      jsx("div", { className: "lbd-rows", children: phoneTickRow({ id: "money", label: "I have received my reimbursement", on: ticked, onToggle: () => setTicked((v) => !v) }) })
    ] }, "money") : null
    ], buttons.length ? phoneButtons(buttons) : null)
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
    ...phoneEndCard([
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "New Request", children: [
      phoneHead("MessagesSquare", "New Request", lbdIconBtn("ChevronLeft", "Back", onBack)),
      jsxs("div", { className: "lbdp-form", children: [
        phoneSelect({ label: "What Needs Attention", aria: "Request subject", value: subject, placeholder: "Select an Option", options: REPORT_SUBJECTS.map((x) => [x, x]), onChange: setSubject }),
        phonePhotoField(photos.length, setPhotos)
      ] })
    ] }, "subject"),
    phoneTextCard("FileText", "Further Details", "What is wrong", text, setText),
    photos.length ? phoneUploadsCard(photos.map((x) => ({ name: x.file.name, url: x.view || x.thumb })), (i) => setPhotos((list) => list.filter((_, idx) => idx !== i))) : null
    ], jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Submit", () => { if (ready) onSubmit(initialItemId, subject, text.trim(), photos); }, !ready) }, "submit"))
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
        o.status === "provided" ? jsx("span", { className: "lbdp-status new", children: line }) : jsx("span", { children: line })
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
        })) }),
        lbdErr(err, "err"),
        jsx("div", { className: "lbdp-actions", children: lbdMainBtn(busy ? "Saving" : "Submit", submitAck, busy || PPE_ITEMS_UI.some((x) => x.expiry) && !expiry) }, "submit")
      ])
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
      })) }),
      lbdErr(err, "err"),
      jsx("div", { className: "lbdp-actions", children: lbdMainBtn(busy ? "Sending" : "Submit", () => placeOrder(needItems), busy || !needReady) }, "order")
    ] }, "replenish"),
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
      ...phoneEndCard([
        incentiveDone(open) ? null : jsxs("section", { className: "surface lbd-blank-card", "aria-label": sent ? "Receipt Sent" : "Upload Receipt", children: [
          phoneHead("Receipt", sent ? "Receipt Sent" : "Upload Receipt"),
          sent ? jsx("p", { className: "lbdp-note", children: "Your receipt is with the office." }) : jsxs("div", { className: "lbdp-form", children: [
            jsx(PhoneFileField, { label: "Photo or File", text: file ? "Choose Another File" : "Take Photo or Choose File", accept: "image/*,application/pdf", single: true, onFiles: (list) => { if (list && list[0]) { setFile(list[0]); setMsg(""); } } }),
            lbdErr(msg, "msg")
          ] })
        ] }, "receipt"),
        !incentiveDone(open) && !sent && file ? phoneUploadsCard([{ name: file.name }], () => setFile(null)) : null
      ], !incentiveDone(open) && !sent ? jsx("div", { className: "lbdp-actions", children: lbdMainBtn("Submit", send, !file || busy) }, "submit") : null)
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
