// operations
// Operations dashboard: its own file, built to its own JS file (Operations-date-vN.js) that the core loads when the Operations menu item of the Little Black Dress menu is opened, the same as Finance, Workplace Culture, Business and the Dashboard Template. It is a copy of the Dashboard Template made 22.12.2026, so it starts as a flat dashboard with no sub screens and no functions. Global styles come from little-black-dress.css; styles for Operations functions only live in Operations.css. Only Core (and React) are imported. The old Operations Home Screen of the left hand menu is a different screen and is not touched.
import { useState } from "react";
import OPS_CSS from "./Operations.css";
import { jsx, jsxs, CID, RSV, LbdTasks, LbdMenuBar, LbdTopBar, LbdUpdatesSlot, LbdCalendar, LBD_BLANK_QUICK, iconLibrary } from "./sinajee-Core.jsx";

const I_Tile = iconLibrary("Square"), I_Dash = iconLibrary("LayoutDashboard");

// The name of this dashboard, shown in its header bar.
const COMPONENT = "Operations";

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const SX_RES = [["Links", "book", true], ["Forms", "checklist"], ["Support", "help"]];
// The first two Quick Links open the VBA 360 and Teleca portals in a new browser tab. The logos are library icons (VBA, Teleca).
const SX_QUICK = [["VBA 360", "VBA", "https://adfsvba360.vba.vic.gov.au/adfs/ls?wa=wsignin1.0&wtrealm=urn%3aVBAPrdPortal%3asp2016&wctx=https%3a%2f%2fvba360.vba.vic.gov.au%2fplumbing%2fcc%2f_layouts%2f15%2fAuthenticate.aspx%3fSource%3d%252Fplumbing%252Fcc%252FPages%252Fdefault%252Easpx", "VBA 360"], ["Teleca", "Teleca", "https://teleca.com.au/portal/#/?_k=w1od74", "1300"]];
const TILES = [["Dashboard", I_Dash, true], ["Tile One", I_Tile], ["Tile Two", I_Tile], ["Tile Three", I_Tile], ["Tile Four", I_Tile], ["Tile Five", I_Tile]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

function OperationsDashboard({ nav, bell, onAvatar }) {
  const title = COMPONENT;
  const [calOn, setCalOn] = useState(false);

  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.ops });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.ops });
  const dashboardHeaderBar = jsxs("section", { className: "dashboard-header-bar", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, on]) => jsxs("button", { type: "button", className: on ? "tile on" : "tile", "aria-current": on ? "page" : void 0, "aria-label": label, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label)) });
  const quick = jsxs("section", { className: "quick-links surface lbd-blank-card", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "quick-grid", children: [...SX_QUICK.map(([l, g, url, under]) => jsx("button", { type: "button", className: "tile logo" + (g === "VBA" ? " vba" : ""), "aria-label": l, title: l, onClick: () => window.open(url, "_blank", "noopener"), children: [jsx(iconLibrary(g), { size: 45 }), under ? jsx("span", { children: under }) : null] }, l)), LBD_BLANK_QUICK[0], jsxs("button", { type: "button", className: calOn ? "tile on" : "tile", "aria-current": calOn ? "page" : void 0, "aria-label": "Calendar", onClick: () => setCalOn(!calOn), children: [sxIcon("calendar"), jsx("span", { children: "Calendar" })] }, "calendar")] })
  ] });
  const resources = jsxs("section", { className: "resources surface lbd-blank-card xf", "aria-label": "Resources", children: [
    jsx("div", { className: "card-heading", children: heading("Resources", sxIcon("resources")) }),
    jsx("div", { className: "card-rows", children: SX_RES.map(([l, g, own]) => jsxs("button", { type: "button", className: "quick-row", children: [own ? sxIcon(g) : null, jsx("strong", { children: l }), sxIcon("external")] }, l)) })
  ] });
  const rightHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Key Dates", children: jsxs("div", { className: "card-heading", children: [heading("Key Dates", sxIcon("calendar")), jsxs("button", { type: "button", className: "lbd-rhead-link", children: ["View Calendar ", sxIcon("arrow")] })] }) });
  const rightBody = jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": "Dates", children: jsx("div", { className: "lbd-rows", children: SX_DATES.map(([d, m, l, t]) => jsxs("button", { type: "button", className: "lbd-row", children: [jsxs("span", { className: "date-tile", children: [jsx("strong", { children: d }), jsx("small", { children: m })] }), jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: l }), jsx("small", { children: t })] }), sxIcon("arrow")] }, l)) }) });
  const help = jsxs("section", { className: "rc-help surface lbd-blank-card xf", "aria-label": "Need Help?", children: [
    jsx("div", { className: "card-heading", children: heading("Need Help?", sxIcon("help")) }),
    jsx("p", { children: "Find answers, submit a request or contact support." }),
    jsxs("button", { type: "button", className: "rc-btn", children: ["Get Support ", sxIcon("arrow")] })
  ] });
  return jsxs("div", { className: "sx ops lbd-screen-background", children: [
    jsx("style", { children: OPS_CSS }),
    jsxs("div", { className: "sx-shell", children: [header, jsx("main", { children: jsxs("div", { className: "desktop-main", children: [
      navBar,
      jsxs("div", { className: "column", children: [dashboardHeaderBar, tiles, quick] }),
      jsxs("div", { className: "column xf", children: [jsx(LbdTasks, {})] }),
      resources,
      jsx(LbdUpdatesSlot, { children: calOn ? jsx(LbdCalendar, {}) : [rightHead, rightBody, help] })
    ] }) })] })
  ] });
}

Object.assign(RSV, { OperationsDashboard });
