// dashboard-template
// Dashboard template: a flat template dashboard with no sub screens and no functions. It copies nothing from another dashboard and draws no styles of its own: every style comes from little-black-dress.css. Only Core (jsx, logo, avatar, the menu) is shared.
import { DFP_LOGO_SRC, SEED_USER_NAME, StaffAvatar, jsx, jsxs, RSV, useLbdTaskLists, LbdTodaysFocus, LbdComponentTasks, iconLibrary } from "./sinajee-Core.jsx";

// Shown when hovering the dashboard header word. Changes only when this file is deployed.
var COMPONENT_VERSION = "Dashboard Template 2026.12.16 v1";
const I_Tile = iconLibrary("Square"), I_Dash = iconLibrary("LayoutDashboard");

// The name this dashboard keeps its tasks under (the component column of the task table). Change it here, in the one place, when this template is copied for a new dashboard.
const COMPONENT = "Dashboard Template";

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
const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const SX_RES = [["Document Library", "policies"], ["Forms", "checklist"], ["Support", "help"]];
const SX_QUICK = [["Templates", "policies"], ["Guides", "book"], ["SOPs", "resources"], ["Links", "link"]];
const NAV_ICON = { home: "home", operations: "cogs", support: "headset", company: "briefcase", audit: "checklist", culture: "people", payfin: "finance" };
const TILES = [["Dashboard", I_Dash, true], ["Tile One", I_Tile], ["Tile Two", I_Tile], ["Tile Three", I_Tile], ["Tile Four", I_Tile], ["Tile Five", I_Tile]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

function DashboardTemplate({ nav, bell, onAvatar, people }) {
  const title = COMPONENT;
  const tl = useLbdTaskLists(COMPONENT, people);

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
    jsx("nav", { className: "topnav surface", "aria-label": "Main menu", children: items.map((it) => jsx("button", { type: "button", onClick: () => nav.onPick(it.id), "aria-label": it.label, title: it.label, "aria-current": it.id === "dashtemplate" ? "page" : void 0, className: it.id === "dashtemplate" ? "selected" : "", children: it.id === "dashtemplate" ? jsx(I_Dash, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) : sxIcon(NAV_ICON[it.id] || "grid") }, it.id)) }),
    jsx("div", { className: "navalert", "aria-hidden": "true", children: items.map((it) => jsx("div", {}, it.id)) })
  ] });
  const welcome = jsxs("section", { className: "welcome surface xfin", children: [jsx("svg", { className: "corner-ribbon", "aria-hidden": "true", focusable: "false", dangerouslySetInnerHTML: { __html: '<use href="#sx-corner-ribbon" width="100%" height="100%"/>' } }), jsx("div", { children: jsx("h1", { title: COMPONENT_VERSION, children: title }) })] });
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
  return jsxs("div", { className: "sx dt", children: [
    jsx("svg", { className: "dt-defs", "aria-hidden": "true", width: 0, height: 0, dangerouslySetInnerHTML: { __html: `<defs>${SX_RIBBON}</defs>` } }),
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

Object.assign(RSV, { DashboardTemplate });
