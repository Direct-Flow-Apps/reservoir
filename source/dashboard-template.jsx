// dashboard-template
// Dashboard template: its own file, built to its own JS file (DashboardTemplate-date-vN.js) that the core loads when the Dashboard Template menu item is opened, the same as Finance and Workplace Culture. A flat template dashboard with no sub screens and no functions. It copies nothing from another dashboard and draws no styles of its own: every style comes from lbd-desktop.css. Only Core (jsx, logo, avatar, the menu) is shared.
import { useState } from "react";
import { jsx, CID, RSV, LbdCalendar, lbdBlankQuick, lbdLeftColumn, lbdComponentPage, lbdBlankCards, lbdCalendarTile } from "./Reservoir Core.jsx";

// The name of this dashboard, shown in its header bar.
const COMPONENT = "Dashboard Template";

const TILES = [];

function DashboardTemplate({ nav, bell, onAvatar }) {
  const [calOn, setCalOn] = useState(false);
  return lbdComponentPage({
    cls: "dt", nav, bell, onAvatar, self: CID.dt,
    left: lbdLeftColumn({ title: COMPONENT, tiles: TILES, active: "home", quick: [...lbdBlankQuick(3), lbdCalendarTile(calOn, () => setCalOn(!calOn))] }),
    right: calOn ? jsx(LbdCalendar, {}) : lbdBlankCards()
  });
}

Object.assign(RSV, { DashboardTemplate });
