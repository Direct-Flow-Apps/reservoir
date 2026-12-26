// business-phone
// Reservoir Business phone: its own file, built to its own JS file (BusinessPhone-date-vN.js) that the core loads when Reservoir opens on a phone, and when Phone is picked in the More menu of the dashboard top bar. Phones only: tablets and iPads open the dashboards. The phone's top bar, header bar, footer menu and every phone screen live here and nowhere else. It draws no styles of its own: every style comes from lbd-phone.css. The core only supplies the shared functions (session, calendar, hub, icons).
import { Fragment, useEffect, useState } from "react";
import { COMPANY, DFP_LOGO_SRC, LbdCalendar, LbdCompany, LbdHub, RSV, UPDATE_STATE, UvGauge, WeirEnvelope, WxArt, iconLibrary, jsx, jsxs, useLbdUpdateState, useLocalWeather, uvWord, wxKind, fmtPhone, hasAccess, mapsHref, secretsLoad } from "./sinajee-Core.jsx";

// THE TOP BAR. The Reservoir mark and name on the left. On the right: the update button (purple when a newer core is live, one tap updates the app), the notifications bell with its unread count, and the Hub button. The mark takes the person home only when it is given somewhere to go (the Phone screen opened from the dashboard menu on a computer); on a phone it stays where it is.
function PhoneTopBar({ bell, hub, onHome }) {
  const updateWaiting = useLbdUpdateState(null, "").core;
  const unread = bell && bell.unreadCount || 0;
  const icon = (name) => jsx(iconLibrary(name), { className: "sx-icon" });
  return jsxs("header", { className: "lbd-topbar", children: [
    jsx("button", { type: "button", className: "lbd-top-logo", onClick: onHome, "aria-label": "Home", children: jsx(iconLibrary("Reservoir"), { className: "lbd-top-mark" }) }),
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

// PHONE TEMPLATE. The starting point for every phone screen, in the Little Black Dress style and nothing else, the way the Dashboard Template is for the computer: the top bar, the header bar with the screen name, the cards, and the footer. There is no menu bar on the phone: the footer is the menu. The screen holds none of the old Reservoir look: no sign out button, no white footer card, no patterned ground. A screen is built by handing it a title and its cards.
function PhoneTemplate({ title, bell, hub, onHome, footer, accent, children }) {
  const header = jsxs("section", { className: "lbdp-header", children: [jsx("span", { className: "lbdp-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
  return jsxs("div", { className: "lbdp", children: [
    jsxs("div", { className: "lbdp-shell", children: [
      jsx(PhoneTopBar, { bell, hub, onHome }),
      jsxs("main", { className: "lbdp-main" + (accent ? " lbdp-accent-" + accent : ""), children: [header, jsx("div", { className: "lbdp-cards", children })] })
    ] }),
    footer
  ] });
}

// The phone footer: Dashboard, Profile, Calendar, Email and the Reservoir icon (on its own, no button yet; it will open Reservoir on site, the new JMS) in one card, fixed to the bottom of the screen. The icon of the screen you are on has a square round it in the screen's accent colour (orange on the Dashboard). The Hub button sits in the top bar.
function PhoneFooter({ active, accent, onPick }) {
  const item = (id, label, icon) => jsx("button", { type: "button", className: "lbdp-footer-btn" + (active === id ? " on" : ""), "aria-label": label, onClick: () => onPick(id), children: icon === "weir" ? jsx(WeirEnvelope, { className: "sx-icon", strokeWidth: 1.2, style: { display: "block" } }) : jsx(iconLibrary(icon), { className: "sx-icon" }) }, id);
  return jsx("nav", { className: "lbdp-footer" + (accent ? " lbdp-accent-" + accent : ""), "aria-label": "Quick options", children: jsxs("div", { className: "lbdp-footer-card", children: [item("home", "Dashboard", "LayoutDashboard"), item("profile", "Profile", "UserRound"), item("calendar", "Calendar", "calendar"), item("email", "Email", "weir"), jsx("span", { className: "lbdp-footer-mark", "aria-label": "Reservoir", children: jsx(iconLibrary("Reservoir"), { className: "sx-icon" }) })] }) });
}

// RESERVOIR HOME, the phone home screen for everyone in the app. The Shortcuts card sits on the footer with four tiles (Profile, Safety, Hub, DFP). Above it the DFP Calendar events card, and the calendar fills the rest of the screen. A shortcut tile opens its own card of tiles above the Shortcuts card, and the Home icon in the footer goes back to the calendar.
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

// THE COMPANY DETAILS SCREEN, behind the DFP tile. The sections are built from the company record. The Caller ID and the plumbing licence are for Access2 and above, the Director ID is for Access1 and above and is read from the secrets store.
function PhoneCompany() {
  const [directorId, setDirectorId] = useState(COMPANY.directorId);
  useEffect(() => {
    if (!hasAccess("Access1")) return void 0;
    let alive = true;
    secretsLoad().then((m) => { if (alive && m["company.directorId"]) setDirectorId(m["company.directorId"]); }).catch(() => {});
    return () => { alive = false; };
  }, []);
  const c = COMPANY;
  const sections = [
    { key: "names", title: "Business Names", icon: "Landmark", rows: [{ label: "Legal Name", value: c.legalName }, { label: "Trading Name", value: c.tradingName }, { label: "Short Name", value: c.shortName }] },
    { key: "contact", title: "Contact Details", icon: "Phone", rows: [
      { label: "Address", value: c.address, kind: "map", href: mapsHref(c.address) },
      { label: "1300 Number", value: fmtPhone(c.phone), kind: "call", href: `tel:${String(c.phone).replace(/\s/g, "")}` },
      hasAccess("Access2") ? { label: "1300 Caller ID", value: c.callerId } : null,
      ...c.emails.map((e) => ({ label: e.label, value: e.value }))
    ].filter(Boolean) },
    { key: "numbers", title: "Business Numbers", icon: "FileText", rows: [
      { label: "ABN", value: c.abn },
      { label: "ACN", value: c.acn },
      hasAccess("Access1") ? { label: "Director ID", value: directorId, secret: true } : null,
      hasAccess("Access2") ? { label: "Plumbing Licence Number", value: c.licence, secret: true } : null
    ].filter(Boolean) }
  ];
  return jsx(LbdCompany, { sections });
}

function BusinessPhone({ onPick, onHome, counts, unread, onBell, hasLeave }) {
  const bell = { unreadCount: unread, onBell };
  const wx = useLocalWeather();
  const [view, setView] = useState("home");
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
  // Not tappable: today's temperature with the sky in the tile's own picture, and the UV gauge (arc, number, word).
  const readout = (label, aria, ...children) => jsxs("div", { className: "tile tile-readout", "aria-label": `${label} ${aria}`, children }, label);
  const temp = readout("Temperature", wx ? `${Math.round(wx.temp)} degrees` : "not available", wx ? jsx(WxArt, { kind: wxKind(wx.code), day: wx.day, size: 16 }) : null, jsx("span", { className: "tile-readout-value", children: wx ? `${Math.round(wx.temp)}\u00b0` : "--" }));
  const uv = readout("UV", wx ? `${wx.uv}, ${uvWord(wx.uv)}` : "not available", jsx(UvGauge, { value: wx ? wx.uv : 0, number: wx ? String(wx.uv) : "--", word: wx ? void 0 : "UV" }));
  const safety = card("Safety", "ShieldTick", [tile(["injuryreport", "First Aid", "FirstAid"]), tile(["ppe", "PPE Bag", "PPEBag1"])]);
  const weather = card("Weather", "CloudSun", [temp, uv]);
  // The DFP logo tile at the top of the shortcuts, above Profile: the logo alone. It opens Company Details.
  const logoTile = jsx("button", { type: "button", className: "tile tile-logo", "aria-label": "Company Details", onClick: () => setView("company"), children: jsx("img", { src: DFP_LOGO_SRC, alt: "" }) }, "logo");
  // The DFP logo tile and the six shortcuts are loose tiles, two to a row, beside the Today card and the empty card. They share the width of that column, and the tile ratio gives their height. Leave only shows for someone who has leave. Profile and Leave icons are Bumblebee, Timesheets is Chartreuse.
  const shortcuts = jsx("div", { className: "lbdp-shortcuts", children: [logoTile, tile(["profile", "Profile", "UserRound"], "bumblebee"), tile(["vehiclereport", "Vehicles", "Car"]), tile(["makerequest", "Requests", "MessagesSquare"]), tile(["receipts", "Receipts", "Receipt"]), hasLeave ? tile(["leave", "Leave", "Leave"], "bumblebee") : null, tile(["timesheets", "Timesheets", "Clock"], "chartreuse")] });
  // The right half: the Today card in the top slot, the empty card below it. Tapping Today opens the calendar.
  const blankCard = jsxs("div", { className: "lbdp-stack lbdp-right", children: [
    jsx(LbdCalendar, { todayCard: true, phone: true, onOpen: () => pick("calendar") }, calKey),
    jsx("div", { className: "surface lbd-blank-card lbdp-half-card lbdp-blank-card" })
  ] });
  let upper;
  if (view === "hub") upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsx(LbdHub, {}) });
  else if (view === "company") upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsx(PhoneCompany, {}) });
  else if (PHONE_TILES[view]) {
    const [title, icon] = PHONE_CARD_TITLES[view];
    upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: card(title, icon, PHONE_TILES[view].filter(([id]) => id !== "leave" || hasLeave).map((t) => tile(t))) });
  } else if (view === "calendar") upper = jsx("div", { className: "lbdp-upper", children: jsx(LbdCalendar, { noHead: true, phone: true }, calKey) });
  else upper = jsx("div", { className: "lbdp-upper lbdp-upper-end", children: jsxs("div", { className: "lbdp-pair lbdp-pair-dash", children: [shortcuts, blankCard] }) });
  const pick = (id) => { if (id === "home" || id === "calendar") { setView(id); setCalKey((k) => k + 1); } else if (id === "profile" || id === "hub") setView(id); else if (id === "email") onPick("myemail"); };
  // The screen's accent colour: Profile (and Records) is Bumblebee like Team Profiles, every other screen (Dashboard, Calendar) keeps DFP Orange.
  const accent = view === "profile" || view === "records" ? "bumblebee" : "";
  return jsx(PhoneTemplate, { onHome, title: view === "calendar" ? "Calendar" : view === "company" ? "Company Details" : view === "profile" || view === "records" ? "Profile" : "Dashboard", accent, bell, hub: { active: view === "hub", onHub: () => pick("hub") }, footer: jsx(PhoneFooter, { accent, active: view === "home" ? "home" : view === "profile" || view === "records" ? "profile" : view === "calendar" ? "calendar" : "", onPick: pick }), children: view === "home" ? [jsx(Fragment, { children: upper }, "upper"), jsxs("div", { className: "lbdp-pair", children: [jsx("div", { "aria-hidden": "true" }), jsxs("div", { className: "lbdp-stack", children: [weather, safety] })] }, "today")] : [jsx(Fragment, { children: upper }, "upper")] });
}

Object.assign(RSV, { BusinessPhone });
