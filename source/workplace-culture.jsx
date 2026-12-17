// workplace-culture
// Workplace Culture dashboard: its own file, built to its own JS file (WorkplaceCulture-date-vN.js) that the core loads when the Workplace Culture menu item is opened. It starts as a copy of the Dashboard Template: no sub screens and no functions yet. It reads only two things: the core (the import below) and the Workplace Culture section of little-black-dress.css. It never reads another dashboard.
import { jsx, jsxs, CID, RSV, useLbdTaskLists, LbdTodaysFocus, LbdComponentTasks, LbdMenuBar, LbdTopBar, iconLibrary } from "./sinajee-Core.jsx";

// Shown when hovering the dashboard header word. The build writes the file's date and version into it, so it changes only when this file is deployed.
var COMPONENT_VERSION = typeof __COMPONENT_VERSION__ !== "undefined" ? __COMPONENT_VERSION__ : "Workplace Culture";
const I_Dash = iconLibrary("LayoutDashboard"), I_Users = iconLibrary("Users"), I_Handshake = iconLibrary("Handshake"), I_UserPlus = iconLibrary("UserPlus"), I_UserMinus = iconLibrary("UserMinus"), I_FileText = iconLibrary("FileText");

// The name this dashboard keeps its tasks under (the component column of the task table).
const COMPONENT = "culture";

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const SX_RES = [["Document Library", "policies"], ["Forms", "checklist"], ["Support", "help"]];
const SX_QUICK = [["Templates", "policies"], ["Guides", "book"], ["SOPs", "resources"], ["Links", "link"]];
const TILES = [["Dashboard", I_Dash, true], ["Team Profiles", I_Users], ["Performance", I_Handshake], ["Onboarding", I_UserPlus], ["Offboarding", I_UserMinus], ["Policies", I_FileText]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

function CultureDashboard({ nav, bell, onAvatar }) {
  const title = "Workplace Culture";
  const tl = useLbdTaskLists(COMPONENT);

  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.culture });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.culture });
  const welcome = jsxs("section", { className: "welcome surface xfin", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { title: COMPONENT_VERSION, children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, on]) => jsxs("button", { type: "button", className: on ? "tile on" : "tile", "aria-current": on ? "page" : void 0, "aria-label": label, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label)) });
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
      rightHead,
      rightBody,
      help
    ] }) })] })
  ] });
}

Object.assign(RSV, { CultureDashboard });
