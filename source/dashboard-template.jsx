// dashboard-template
// Dashboard template: a flat template dashboard with no sub screens and no functions. It copies nothing from another dashboard and draws no styles of its own: every style comes from little-black-dress.css. Only Core (jsx, logo, avatar, the menu) is shared.
import React from "react";
import { DFP_LOGO_SRC, SEED_USER_NAME, StaffAvatar, jsx, jsxs, RSV } from "./sinajee-Core.jsx";
import { Square as L_Tile, LayoutDashboard as L_Dash } from "lucide-react";

const SX_PATHS = {"cogs": "<path d=\"M14.14 9.81L15.37 10.74L14.73 12.27L13.21 12.06L12.06 13.21L12.27 14.73L10.74 15.37L9.81 14.14L8.19 14.14L7.26 15.37L5.73 14.73L5.94 13.21L4.79 12.06L3.27 12.27L2.63 10.74L3.86 9.81L3.86 8.19L2.63 7.26L3.27 5.73L4.79 5.94L5.94 4.79L5.73 3.27L7.26 2.63L8.19 3.86L9.81 3.86L10.74 2.63L12.27 3.27L12.06 4.79L13.21 5.94L14.73 5.73L15.37 7.26L14.14 8.19Z\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"M20.62 16.09L21.74 16.43L21.74 17.97L20.62 18.31L19.88 19.61L20.13 20.74L18.80 21.51L17.95 20.72L16.45 20.72L15.60 21.51L14.27 20.74L14.52 19.61L13.78 18.31L12.66 17.97L12.66 16.43L13.78 16.09L14.52 14.79L14.27 13.66L15.60 12.89L16.45 13.68L17.95 13.68L18.80 12.89L20.13 13.66L19.88 14.79Z\"/><circle cx=\"17.2\" cy=\"17.2\" r=\"1.3\"/>", "headset": "<path d=\"M4 14v-2a8 8 0 0 1 16 0v2\"/><rect x=\"3\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/><rect x=\"17\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/><path d=\"M19 20c0 1.5-1.5 2-4 2h-2\"/>", "more": "<path d=\"M4 7h16M4 12h16M4 17h16\"/>", "home": "<path d=\"m3 10 9-7 9 7v11h-6v-7H9v7H3z\"/>", "people": "<circle cx=\"9\" cy=\"7\" r=\"3\"/><path d=\"M2 21v-3a7 7 0 0 1 14 0v3M17 4a3 3 0 0 1 0 6m1 4a5 5 0 0 1 4 5v2\"/>", "policies": "<path d=\"M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h8\"/>", "safety": "<path d=\"M3 17h18v3H3zM5 17v-4a7 7 0 0 1 14 0v4M12 6v7\"/>", "training": "<path d=\"m2 9 10-5 10 5-10 5zM6 11v6l6 3 6-3v-6m4-2v8\"/>", "resources": "<path d=\"m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5\"/>", "calendar": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 2v6m10-6v6M3 11h18\"/>", "search": "<circle cx=\"10\" cy=\"10\" r=\"6\"/><path d=\"m15 15 6 6\"/>", "bell": "<path d=\"M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 21h4\"/>", "grid": "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/>", "target": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"m12 12 9-9\"/>", "news": "<path d=\"m3 9 17-5v16L3 15zM6 16l2 5h4l-2-5\"/>", "help": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9 9a3 3 0 1 1 4 3l-1 2m0 3v1\"/>", "arrow": "<path d=\"m9 5 7 7-7 7\"/>", "briefcase": "<rect x=\"2\" y=\"7\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M8 7V4h8v3M2 12l10 3 10-3m-12 2h4\"/>", "checklist": "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><path d=\"m8 11 2 2 5-5m-7 9h8\"/>", "finance": "<path d=\"M3 21h18M5 21V12h3v9m3 0V8h3v13m3 0V3h3v18\"/>", "settings": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"m10 2-1 3-2 1-3-1-2 4 2 2v2l-2 2 2 4 3-1 2 1 1 3h4l1-3 2-1 3 1 2-4-2-2v-2l2-2-2-4-3 1-2-1-1-3z\"/>", "profile": "<circle cx=\"12\" cy=\"8\" r=\"3.5\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>", "link": "<path d=\"m11 13 2-2m-5 6-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m2 8a4 4 0 0 0 6 0l5-5a4 4 0 0 0-6-6l-2 2\" transform=\"translate(2 2) scale(.83)\"/>", "external": "<path d=\"M13 4h7v7m0-7-9 9m7 0v7H4V6h7\"/>", "book": "<path d=\"M12 6v15M12 6C8 3 4 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-2-1-6-1-10 2Z\"/>", "tools": "<path d=\"m14 6 3 3 4-4a6 6 0 0 1-7 8l-8 8-3-3 8-8a6 6 0 0 1 8-7Zm-9-3 3 3m8 10 5 5 2-2-5-5\"/>", "plus": "<path d=\"M12 4v16M4 12h16\"/>", "pin": "<path d=\"M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 1 1 14 0Z\"/><circle cx=\"12\" cy=\"9\" r=\"2\"/>", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2\"/>", "cloud": "<path d=\"M6 20a4 4 0 1 1 1-8 5 5 0 0 1 9-2 5 5 0 1 1 3 10z\"/>", "partly": "<path d=\"M20 10a4 4 0 1 0-7-4m4-5v2m5 2 1-1m-1 6h2M5 21a4 4 0 1 1 1-8 5 5 0 0 1 9-2 5 5 0 1 1 3 10z\"/>"};
const SX_RIBBON = `
<symbol id="sx-corner-ribbon" viewBox="0 0 532 442" preserveAspectRatio="none"><defs>
<linearGradient id="sx-flow-sweep" gradientUnits="userSpaceOnUse" x1="445" y1="409" x2="525" y2="168"><stop class="dh-sweep-0"/><stop offset=".38" class="dh-sweep-1"/><stop offset=".76" class="dh-sweep-2"/><stop offset="1" class="dh-sweep-3"/></linearGradient>
<linearGradient id="sx-flow-fold" gradientUnits="userSpaceOnUse" x1="460" y1="457" x2="377" y2="340"><stop class="dh-fold-0"/><stop offset=".45" class="dh-fold-1"/><stop offset="1" class="dh-fold-2"/></linearGradient>
<radialGradient id="sx-flow-line" gradientUnits="userSpaceOnUse" cx="405" cy="363" r="163"><stop class="dh-line-0"/><stop offset=".55" class="dh-line-1"/><stop offset="1" class="dh-line-2"/></radialGradient>
<filter id="sx-flow-glow" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="4"/></filter>
<path id="sx-flow-seams" d="M335 442C359 418 382 390 405 363C456 304 492 243 532 166M205 442C279 427 350 397 405 363C451 338 492 311 532 286"/></defs>
<path class="dh-sweep" fill="url(#sx-flow-sweep)" d="M335 442C359 418 382 390 405 363C456 304 492 243 532 166V442Z"/>
<path class="dh-fold" fill="url(#sx-flow-fold)" d="M205 442C279 427 350 397 405 363C451 338 492 311 532 286V442Z"/>
<use class="dh-glow" href="#sx-flow-seams" fill="none" stroke="url(#sx-flow-line)" filter="url(#sx-flow-glow)"/>
<use class="dh-seam" href="#sx-flow-seams" fill="none" stroke="url(#sx-flow-line)"/></symbol>
`;
const sxIcon = (name, cls) => jsx("svg", { className: (cls || "sx-icon") + " sxi", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: SX_PATHS[name] || SX_PATHS.grid } });


const L_Tasks = ({ className }) => jsxs("svg", { className: "sxi" + (className ? " " + className : ""), viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: [jsx("path", { fillRule: "evenodd", d: "M5 11.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M3.854 2.146a.5.5 0 0 1 0 .708l-1.5 1.5a.5.5 0 0 1-.708 0l-.5-.5a.5.5 0 1 1 .708-.708L2 3.293l1.146-1.147a.5.5 0 0 1 .708 0m0 4a.5.5 0 0 1 0 .708l-1.5 1.5a.5.5 0 0 1-.708 0l-.5-.5a.5.5 0 1 1 .708-.708L2 7.293l1.146-1.147a.5.5 0 0 1 .708 0m0 4a.5.5 0 0 1 0 .708l-1.5 1.5a.5.5 0 0 1-.708 0l-.5-.5a.5.5 0 0 1 .708-.708l.146.147 1.146-1.147a.5.5 0 0 1 .708 0" })] });

const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const SX_RES = [["Document Library", "policies"], ["Forms", "checklist"], ["Support", "help"]];
const SX_QUICK = [["Templates", "policies"], ["Guides", "book"], ["SOPs", "resources"], ["Links", "link"]];
const NAV_ICON = { home: "home", operations: "cogs", support: "headset", company: "briefcase", audit: "checklist", culture: "people", payfin: "finance" };
const TILES = [["Dashboard", L_Dash, true], ["Tile One", L_Tile], ["Tile Two", L_Tile], ["Tile Three", L_Tile], ["Tile Four", L_Tile], ["Tile Five", L_Tile]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

function DashboardTemplate({ nav, bell, onAvatar }) {
  const title = "Dashboard Template";
  const unread = bell && bell.unreadCount || 0;
  const header = jsxs("header", { className: "topbar surface", children: [
    jsx("button", { type: "button", className: "launcher", "aria-label": "Home", children: jsx("img", { src: DFP_LOGO_SRC, alt: "" }) }),
    jsx("p", { className: "brand", children: "Reservoir" }),
    jsxs("form", { className: "search-form", role: "search", onSubmit: (e) => e.preventDefault(), children: [sxIcon("search"), jsx("label", { className: "sx-sr", htmlFor: "sx-search", children: "Search Reservoir" }), jsx("input", { id: "sx-search", type: "search", name: "query", placeholder: "Search People, Resources, Forms…" })] }),
    jsxs("div", { className: "topact", children: [
      jsxs("button", { type: "button", className: "notification", onClick: () => bell && bell.onBell && bell.onBell(), "aria-label": unread > 0 ? `Notifications, ${unread} waiting` : "Notifications", children: [sxIcon("bell"), unread > 0 ? jsx("span", { className: "badge", children: unread > 9 ? "9+" : unread }) : null] }),
      jsx("button", { type: "button", className: "profile", onClick: () => onAvatar && onAvatar(), "aria-label": "Profile", children: jsx(StaffAvatar, { name: SEED_USER_NAME || "Tayler", size: 38 }) }),
      jsx("button", { type: "button", className: "notification hdrmore", "aria-label": "More", title: "More", children: sxIcon("more") })
    ] })
  ] });
  const items = nav && nav.main ? nav.main : [];
  const navBar = jsxs("div", { className: "navwrap", children: [
    jsx("nav", { className: "topnav surface", "aria-label": "Main menu", children: items.map((it) => jsx("button", { type: "button", onClick: () => nav.onPick(it.id), "aria-label": it.label, title: it.label, "aria-current": it.id === "dashtemplate" ? "page" : void 0, className: it.id === "dashtemplate" ? "selected" : "", children: it.id === "dashtemplate" ? jsx(L_Dash, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) : sxIcon(NAV_ICON[it.id] || "grid") }, it.id)) }),
    jsx("div", { className: "navalert", "aria-hidden": "true", children: items.map((it) => jsx("div", {}, it.id)) })
  ] });
  const welcome = jsxs("section", { className: "welcome surface xfin", children: [jsx("svg", { className: "corner-ribbon", "aria-hidden": "true", focusable: "false", dangerouslySetInnerHTML: { __html: '<use href="#sx-corner-ribbon" width="100%" height="100%"/>' } }), jsx("div", { children: jsx("h1", { children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, on]) => jsxs("button", { type: "button", className: on ? "tile on" : "tile", "aria-current": on ? "page" : void 0, "aria-label": label, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label)) });
  const quick = jsxs("section", { className: "quick-links surface", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "quick-grid", children: SX_QUICK.map(([l, g]) => jsxs("button", { type: "button", className: "tile", children: [sxIcon(g), jsx("span", { children: l })] }, l)) })
  ] });
  const tasks = jsxs("section", { className: "tasks surface", "aria-label": "Today's Focus", children: [
    jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [sxIcon("target"), jsx("div", { children: jsx("h2", { children: "Today\u2019s Focus" }) })] }) }),
    jsxs("div", { className: "task-content", children: [
      jsx("div", { className: "task-ring", "aria-label": "0 due today", children: jsx("div", { children: jsx("strong", { children: 0 }) }) }),
      jsx("div", { className: "task-list", children: [[0, "Workspace Tasks"], [0, "Due Today"], [0, "Completed Today"]].map(([n, l]) => jsxs("button", { type: "button", className: "task-item xfocus", children: [jsx("span", { className: "task-num", children: n }), jsx("span", { children: l }), sxIcon("arrow")] }, l)) })
    ] })
  ] });
  const updates = jsxs("section", { className: "updates surface xtl", "aria-label": "Tasks due today", children: [
    jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(L_Tasks, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: "Due Today" }) })] }) }),
    jsx("h2", { className: "xempty", children: "No Tasks Due Today" })
  ] });
  const resources = jsxs("section", { className: "resources surface xf", "aria-label": "Resources", children: [
    jsx("div", { className: "card-heading", children: heading("Resources", sxIcon("resources")) }),
    jsx("div", { className: "card-rows", children: SX_RES.map(([l]) => jsxs("button", { type: "button", className: "quick-row", children: [jsx("strong", { children: l }), sxIcon("external")] }, l)) })
  ] });
  const keyDates = jsxs("section", { className: "dates surface", "aria-label": "Key Dates", children: [
    jsxs("div", { className: "card-heading", children: [heading("Key Dates", sxIcon("calendar")), jsxs("button", { type: "button", className: "text-action", children: ["View Calendar ", sxIcon("arrow")] })] }),
    jsx("div", { className: "card-rows", children: SX_DATES.map(([d, m, l, t]) => jsxs("button", { type: "button", className: "date-row", children: [jsxs("span", { className: "date-badge", children: [jsx("strong", { children: d }), jsx("small", { children: m })] }), jsxs("span", { children: [jsx("strong", { children: l }), jsx("small", { children: t })] }), sxIcon("arrow")] }, l)) })
  ] });
  const help = jsxs("section", { className: "supportpanel surface xf", "aria-label": "Need Help?", children: [
    jsx("div", { className: "card-heading", children: heading("Need Help?", sxIcon("help")) }),
    jsx("p", { children: "Find answers, submit a request or contact support." }),
    jsxs("button", { type: "button", className: "primary", children: ["Get Support ", sxIcon("arrow")] })
  ] });
  return jsxs("div", { className: "sx dt", children: [
    jsx("svg", { className: "dt-defs", "aria-hidden": "true", width: 0, height: 0, dangerouslySetInnerHTML: { __html: `<defs>${SX_RIBBON}</defs>` } }),
    jsxs("div", { className: "sx-shell", children: [header, jsx("main", { children: jsxs("div", { className: "desktop-main", children: [
      navBar,
      jsxs("div", { className: "column", children: [welcome, tiles, quick] }),
      jsxs("div", { className: "column xf", children: [tasks, updates] }),
      resources,
      keyDates,
      help
    ] }) })] })
  ] });
}

Object.assign(RSV, { DashboardTemplate });
