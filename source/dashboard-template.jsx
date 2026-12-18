// dashboard-template
// Dashboard template: its own file, built to its own JS file (DashboardTemplate-date-vN.js) that the core loads when the Dashboard Template menu item is opened, the same as Finance and Workplace Culture. A flat template dashboard with no sub screens and no functions. It copies nothing from another dashboard and draws no styles of its own: every style comes from little-black-dress.css. Only Core (jsx, logo, avatar, the menu) is shared.
import { useState } from "react";
import DT_CSS from "./Dashboard Template.css";
import { jsx, jsxs, CID, RSV, useLbdTaskLists, LbdTodaysFocus, LbdComponentTasks, LbdMenuBar, LbdTopBar, LbdUpdates, lbdUpdReopen, useLbdUpdateWaiting, iconLibrary } from "./sinajee-Core.jsx";

// Shown on the Updates panel. The build writes the file's date and version into it, so it changes only when this file is deployed.
var COMPONENT_VERSION = typeof __COMPONENT_VERSION__ !== "undefined" ? __COMPONENT_VERSION__ : "Dashboard Template";
const I_Tile = iconLibrary("Square"), I_Dash = iconLibrary("LayoutDashboard");

// The name this dashboard keeps its tasks under (the component column of the task table). Change it here, in the one place, when this template is copied for a new dashboard.
const COMPONENT = "Dashboard Template";

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const SX_RES = [["Document Library", "policies"], ["Forms", "checklist"], ["Support", "help"]];
const SX_QUICK = [["Templates", "policies"], ["Guides", "book"], ["SOPs", "resources"], ["Updates", "updates"]];
const TILES = [["Dashboard", I_Dash, true], ["Tile One", I_Tile], ["Tile Two", I_Tile], ["Tile Three", I_Tile], ["Tile Four", I_Tile], ["Tile Five", I_Tile]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

function DashboardTemplate({ nav, bell, onAvatar }) {
  const title = COMPONENT;
  const tl = useLbdTaskLists(COMPONENT);
  const [updOn, setUpdOn] = useState(() => lbdUpdReopen());
  const updWaiting = useLbdUpdateWaiting("template", COMPONENT_VERSION);

  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.dt });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.dt });
  const dashboardHeaderCard = jsxs("section", { className: "dashboard-header-card surface lbd-blank-card", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, on]) => jsxs("button", { type: "button", className: on && !updOn ? "tile on" : "tile", "aria-current": on && !updOn ? "page" : void 0, "aria-label": label, onClick: on ? () => setUpdOn(false) : void 0, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label)) });
  const quick = jsxs("section", { className: "quick-links surface lbd-blank-card", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "quick-grid", children: SX_QUICK.map(([l, g]) => jsxs("button", { type: "button", className: l === "Updates" && updOn ? "tile on" : "tile", onClick: l === "Updates" ? () => setUpdOn(true) : void 0, children: [l === "Updates" && updWaiting ? jsx("span", { className: "count upd", role: "status", "aria-label": "Update waiting" }) : null, sxIcon(g), jsx("span", { children: l })] }, l)) })
  ] });
  const tasks = jsx(LbdTodaysFocus, { tl });
  const updates = jsx(LbdComponentTasks, { tl });
  const resources = jsxs("section", { className: "resources surface lbd-blank-card xf", "aria-label": "Resources", children: [
    jsx("div", { className: "card-heading", children: heading("Resources", sxIcon("resources")) }),
    jsx("div", { className: "card-rows", children: SX_RES.map(([l]) => jsxs("button", { type: "button", className: "quick-row", children: [jsx("strong", { children: l }), sxIcon("external")] }, l)) })
  ] });
  const rightHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Key Dates", children: jsxs("div", { className: "card-heading", children: [heading("Key Dates", sxIcon("calendar")), jsxs("button", { type: "button", className: "lbd-rhead-link", children: ["View Calendar ", sxIcon("arrow")] })] }) });
  const rightBody = jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": "Dates", children: jsx("div", { className: "lbd-rows", children: SX_DATES.map(([d, m, l, t]) => jsxs("button", { type: "button", className: "lbd-row", children: [jsxs("span", { className: "date-tile", children: [jsx("strong", { children: d }), jsx("small", { children: m })] }), jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: l }), jsx("small", { children: t })] }), sxIcon("arrow")] }, l)) }) });
  const help = jsxs("section", { className: "rc-help surface lbd-blank-card xf", "aria-label": "Need Help?", children: [
    jsx("div", { className: "card-heading", children: heading("Need Help?", sxIcon("help")) }),
    jsx("p", { children: "Find answers, submit a request or contact support." }),
    jsxs("button", { type: "button", className: "rc-btn", children: ["Get Support ", sxIcon("arrow")] })
  ] });
  return jsxs("div", { className: "sx dt lbd-screen-background", children: [
    jsx("style", { children: DT_CSS }),
    jsxs("div", { className: "sx-shell", children: [header, jsx("main", { children: jsxs("div", { className: "desktop-main", children: [
      navBar,
      jsxs("div", { className: "column", children: [dashboardHeaderCard, tiles, quick] }),
      jsxs("div", { className: "column xf", children: [tasks, updates] }),
      resources,
      updOn ? jsx(LbdUpdates, { name: "Dashboard Template", version: COMPONENT_VERSION, mkey: "template" }) : rightHead,
      updOn ? null : rightBody,
      updOn ? null : help
    ] }) })] })
  ] });
}

Object.assign(RSV, { DashboardTemplate });
