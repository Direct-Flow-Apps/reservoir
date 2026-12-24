// sinajee
// Sinajee dashboard: its own file, built to its own JS file (Sinajee-date-vN.js) that the core loads when the Sinajee item of the hamburger menu is opened, the same as the Dashboard Template. Only the developer sees it. It starts as a direct copy of the Dashboard Template. dashboard with no sub screens and no functions. It copies nothing from another dashboard and draws no styles of its own: every style comes from little-black-dress.css. Only Core (jsx, logo, avatar, the menu) is shared.
import { useState } from "react";
import SJN_CSS from "./Sinajee.css";
import { jsx, jsxs, CID, RSV, LbdResources, LbdTasks, LbdMenuBar, LbdTopBar, LbdUpdatesSlot, LbdCalendar, LBD_BLANK_QUICK, iconLibrary } from "./sinajee-Core.jsx";

const I_Tile = iconLibrary("Square"), I_Dash = iconLibrary("LayoutDashboard");

// The name of this dashboard, shown in its header bar.
const COMPONENT = "Sinajee";

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const SX_QUICK = [["Templates", "policies"], ["Guides", "book"]];
const TILES = [["Dashboard", I_Dash, true], ["Tile One", I_Tile], ["Tile Two", I_Tile], ["Tile Three", I_Tile], ["Tile Four", I_Tile], ["Tile Five", I_Tile]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

function SinajeeDashboard({ nav, bell, onAvatar }) {
  const title = COMPONENT;
  const [calOn, setCalOn] = useState(false);

  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.sinajee });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.sinajee });
  const dashboardHeaderBar = jsxs("section", { className: "dashboard-header-bar", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, on]) => jsxs("button", { type: "button", className: on ? "tile on" : "tile", "aria-current": on ? "page" : void 0, "aria-label": label, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label)) });
  const quick = jsxs("section", { className: "quick-links surface lbd-blank-card", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "quick-grid", children: [...SX_QUICK.map(([l, g]) => jsxs("button", { type: "button", className: "tile", children: [sxIcon(g), jsx("span", { children: l })] }, l)), LBD_BLANK_QUICK[0], jsxs("button", { type: "button", className: calOn ? "tile on" : "tile", "aria-current": calOn ? "page" : void 0, "aria-label": "Calendar", onClick: () => setCalOn(!calOn), children: [sxIcon("calendar"), jsx("span", { children: "Calendar" })] }, "calendar")] })
  ] });
  const rightHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Key Dates", children: jsxs("div", { className: "card-heading", children: [heading("Key Dates", sxIcon("calendar")), jsxs("button", { type: "button", className: "lbd-rhead-link", children: ["View Calendar ", sxIcon("arrow")] })] }) });
  const rightBody = jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": "Dates", children: jsx("div", { className: "lbd-rows", children: SX_DATES.map(([d, m, l, t]) => jsxs("button", { type: "button", className: "lbd-row", children: [jsxs("span", { className: "date-tile", children: [jsx("strong", { children: d }), jsx("small", { children: m })] }), jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: l }), jsx("small", { children: t })] }), sxIcon("arrow")] }, l)) }) });
  const help = jsxs("section", { className: "rc-help surface lbd-blank-card xf", "aria-label": "Need Help?", children: [
    jsx("div", { className: "card-heading", children: heading("Need Help?", sxIcon("help")) }),
    jsx("p", { children: "Find answers, submit a request or contact support." }),
    jsxs("button", { type: "button", className: "rc-btn", children: ["Get Support ", sxIcon("arrow")] })
  ] });
  return jsxs("div", { className: "sx sjn lbd-screen-background", children: [
    jsx("style", { children: SJN_CSS }),
    jsxs("div", { className: "sx-shell", children: [header, jsx("main", { children: jsxs("div", { className: "desktop-main", children: [
      navBar,
      jsxs("div", { className: "column", children: [dashboardHeaderBar, tiles, quick] }),
      jsxs("div", { className: "column xf", children: [jsx(LbdTasks, {})] }),
      jsx(LbdResources, {}),
      jsx(LbdUpdatesSlot, { children: calOn ? jsx(LbdCalendar, {}) : [rightHead, rightBody, help] })
    ] }) })] })
  ] });
}

Object.assign(RSV, { SinajeeDashboard });
