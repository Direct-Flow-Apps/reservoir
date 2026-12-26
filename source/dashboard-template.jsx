// dashboard-template
// Dashboard template: its own file, built to its own JS file (DashboardTemplate-date-vN.js) that the core loads when the Dashboard Template menu item is opened, the same as Finance and Workplace Culture. A flat template dashboard with no sub screens and no functions. It copies nothing from another dashboard and draws no styles of its own: every style comes from lbd-desktop.css. Only Core (jsx, logo, avatar, the menu) is shared.
import { useState } from "react";
import { jsx, jsxs, CID, RSV, LbdResources, LbdTasks, LbdMenuBar, LbdTopBar, LbdUpdatesSlot, LbdCalendar, lbdBlankQuick, iconLibrary, sxIcon, lbdLeftColumn, lbdPage } from "./sinajee-Core.jsx";

const I_Tile = iconLibrary("Square");

// The name of this dashboard, shown in its header bar.
const COMPONENT = "Dashboard Template";

const TILES = [["Tile One", I_Tile], ["Tile Two", I_Tile], ["Tile Three", I_Tile], ["Tile Four", I_Tile], ["Tile Five", I_Tile]];

function DashboardTemplate({ nav, bell, onAvatar }) {
  const title = COMPONENT;
  const [calOn, setCalOn] = useState(false);

  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.dt });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.dt });
  const leftColumn = lbdLeftColumn({
    title,
    tiles: TILES,
    active: "home",
    quick: [...lbdBlankQuick(3), jsxs("button", { type: "button", className: calOn ? "tile on" : "tile", "aria-current": calOn ? "page" : void 0, "aria-label": "Calendar", onClick: () => setCalOn(!calOn), children: [sxIcon("calendar"), jsx("span", { children: "Calendar" })] }, "calendar")]
  });
  // The three empty cards of the right column.
  const rightHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Blank card" });
  const rightBody = jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": "Blank card" });
  const help = jsx("section", { className: "rc-help surface lbd-blank-card xf", "aria-label": "Blank card" });
  return jsxs("div", { className: "sx dt lbd-screen-background", children: [
    lbdPage(header, [
      navBar,
      leftColumn,
      jsxs("div", { className: "column xf", children: [jsx(LbdTasks, {})] }),
      jsx(LbdResources, {}),
      jsx(LbdUpdatesSlot, { children: calOn ? jsx(LbdCalendar, {}) : [rightHead, rightBody, help] })
    ])
  ] });
}

Object.assign(RSV, { DashboardTemplate });
