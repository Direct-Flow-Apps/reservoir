// hr
// Workplace Culture dashboard: its own file. It reads only two things: the core (Core, through the import below and the RSV registry it is mounted from) and the Workplace Culture section of little-black-dress.css. It holds no styles of its own and reads no other dashboard, so a change here or to another dashboard cannot reach across.
// It holds the dashboard only. The tiles that open the older screens go back to the core. The Team Profiles pane now lives in workplace-culture.jsx.

import { useState } from "react";
import { CID, RSV, LbdMenuBar, LbdTopBar, iconLibrary, jsx, jsxs } from "./sinajee-Core.jsx";

// Shown when hovering the dashboard header word. Changes only when this file is deployed.
var COMPONENT_VERSION = "Workplace Culture 2026.12.16 v1";

// Icons come from the icon library (source/icons), by name.
const I_Dash = iconLibrary("LayoutDashboard"), I_FileText = iconLibrary("FileText"), I_Handshake = iconLibrary("Handshake"), I_Tasks = iconLibrary("Tasks"), I_UserMinus = iconLibrary("UserMinus"), I_UserPlus = iconLibrary("UserPlus"), I_Users = iconLibrary("Users");

const SX_RIBBON = `
<symbol id="sx-corner-ribbon" viewBox="0 0 532 442" preserveAspectRatio="none"><defs>
<linearGradient id="sx-flow-sweep" gradientUnits="userSpaceOnUse" x1="445" y1="409" x2="525" y2="168"><stop stop-color="currentColor" stop-opacity="0"/><stop offset=".38" stop-color="currentColor" stop-opacity=".26"/><stop offset=".76" stop-color="currentColor" stop-opacity=".65"/><stop offset="1" stop-color="currentColor" stop-opacity=".94"/></linearGradient>
<linearGradient id="sx-flow-fold" gradientUnits="userSpaceOnUse" x1="460" y1="457" x2="377" y2="340"><stop stop-color="currentColor" stop-opacity="0"/><stop offset=".45" stop-color="currentColor" stop-opacity=".16"/><stop offset="1" stop-color="currentColor" stop-opacity=".28"/></linearGradient>
<radialGradient id="sx-flow-line" gradientUnits="userSpaceOnUse" cx="405" cy="363" r="163"><stop stop-color="currentColor" stop-opacity=".93"/><stop offset=".55" stop-color="currentColor" stop-opacity=".6"/><stop offset="1" stop-color="currentColor" stop-opacity=".08"/></radialGradient>
<filter id="sx-flow-glow" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="4"/></filter>
<path id="sx-flow-seams" d="M335 442C359 418 382 390 405 363C456 304 492 243 532 166M205 442C279 427 350 397 405 363C451 338 492 311 532 286"/></defs>
<path fill="url(#sx-flow-sweep)" d="M335 442C359 418 382 390 405 363C456 304 492 243 532 166V442Z"/>
<path fill="url(#sx-flow-fold)" d="M205 442C279 427 350 397 405 363C451 338 492 311 532 286V442Z"/>
<use href="#sx-flow-seams" fill="none" stroke="url(#sx-flow-line)" stroke-width="5" opacity=".56" filter="url(#sx-flow-glow)"/>
<use href="#sx-flow-seams" fill="none" stroke="url(#sx-flow-line)" stroke-width="1.5"/></symbol>
`;
const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });
const SX_QUICK = [["Document Library", "policies"], ["Forms", "checklist"], ["Support", "help"]];
const SX_RES = [["Templates", "policies"], ["Guides", "book"], ["SOPs", "resources"]];
const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];

// The Workplace Culture dashboard.
function HRDashboard({ nav, bell, onAvatar, counts, onTile }) {
  const [focus, setFocus] = useState("today");
  const [modal, setModal] = useState(null);
  const sample = (label) => setModal({ title: label, body: jsx("p", { className: "note", children: "Module preview. Connect your intranet data to populate this view." }) });
  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.hr });
  const modalEl = modal ? jsx("div", { className: "modalback", onClick: () => setModal(null), children: jsxs("div", { className: "modal", role: "dialog", "aria-label": modal.title, onClick: (e) => e.stopPropagation(), children: [jsx("button", { type: "button", className: "modalclose", "aria-label": "Close", onClick: () => setModal(null), children: "×" }), jsx("h2", { children: modal.title }), modal.body] }) }) : null;
  const heading = (label, icon2) => jsxs("div", { className: "heading-label", children: [icon2, jsx("h2", { children: label })] });
  const CULT_TILES = [["home", "Dashboard", I_Dash, false, true], ["staff", "Team Profiles", I_Users, true], ["performance", "Performance", I_Handshake, true], ["teamcontracts", "Onboarding", I_UserPlus], ["offboarding", "Offboarding", I_UserMinus, true], ["policyadmin", "Policies", I_FileText]];
  const cultTile = ([v, label, Icon, off]) => { const n = counts && counts[v] || 0; const isOn = v === "home"; return jsxs("button", { type: "button", className: isOn ? "tile on" : "tile", disabled: !!off, "aria-current": isOn ? "page" : void 0, onClick: off ? void 0 : v === "home" ? void 0 : () => onTile && onTile(v), "aria-label": n > 0 ? `${label}, ${n} waiting` : label, children: [n > 0 ? jsx("span", { className: "count", children: n }) : null, jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, v); };
  const rowBtn = (label, inner, cls) => jsx("button", { type: "button", className: cls, onClick: () => sample(label), children: inner }, label);
  const welcome = jsxs("section", { className: "welcome surface xfin", children: [jsx("svg", { className: "corner-ribbon", "aria-hidden": "true", focusable: "false", dangerouslySetInnerHTML: { __html: '<use href="#sx-corner-ribbon" width="100%" height="100%"/>' } }), jsx("div", { children: jsx("h1", { title: COMPONENT_VERSION, children: "Workplace Culture" }) })] });
  // This dashboard keeps no tasks yet: the three counts are zero and the cards say so.
  const tasks = jsxs("section", { className: "tasks surface", "aria-label": "Today's Focus", children: [
    jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [sxIcon("target"), jsx("div", { children: jsx("h2", { children: "Today’s Focus" }) })] }) }),
    jsxs("div", { className: "task-content", children: [
      jsx("div", { className: "task-ring", style: { background: "conic-gradient(var(--accent) 0 0%,var(--lbd-grey-d13) 0)" }, "aria-label": "0 due today", children: jsx("div", { children: jsx("strong", { children: 0 }) }) }),
      jsx("div", { className: "task-list", children: [["all", "Workspace Tasks"], ["today", "Due Today"], ["done", "Completed Today"]].map(([k, l]) => jsxs("button", { type: "button", key: k, className: "task-item xfocus" + (focus === k ? " on" : ""), "aria-pressed": focus === k, onClick: () => setFocus(k), children: [jsx("span", { className: "task-num", children: 0 }), jsx("span", { children: l }), sxIcon("arrow")] })) })
    ] })
  ] });
  const updates = jsxs("section", { className: "updates surface xtl", "aria-label": focus === "today" ? "Tasks due today" : "All tasks", children: [
    jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(I_Tasks, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: focus === "today" ? "Due Today" : focus === "done" ? "Completed Today" : "Workplace Culture Tasks" }) })] }) }),
    jsx("h2", { className: "xempty", children: focus === "today" ? "No tasks due today" : focus === "done" ? "Nothing completed today" : "No workplace culture tasks" })
  ] });
  const keyDates = jsxs("section", { className: "dates surface", "aria-label": "Key Dates", children: [
    jsxs("div", { className: "card-heading", children: [heading("Key Dates", sxIcon("calendar")), rowBtn("Calendar", ["View Calendar ", sxIcon("arrow")], "text-action")] }),
    jsx("div", { className: "card-rows", children: SX_DATES.map(([d, m, l, t]) => rowBtn(l, [jsxs("span", { className: "date-tile", children: [jsx("strong", { children: d }), jsx("small", { children: m })] }, "b"), jsxs("span", { children: [jsx("strong", { children: l }), jsx("small", { children: t })] }, "c"), sxIcon("arrow")], "date-row")) })
  ] });
  const quick = jsxs("section", { className: "quick-links surface", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "card-rows", children: SX_QUICK.map(([l]) => rowBtn(l, [jsx("strong", { children: l }, "l"), sxIcon("external")], "quick-row")) })
  ] });
  const resources = jsxs("section", { className: "resources surface xf", "aria-label": "Resources", children: [
    jsx("div", { className: "card-heading", children: heading("Resources", sxIcon("resources")) }),
    jsx("div", { className: "resources-grid", children: SX_RES.map(([l, g]) => rowBtn(l, [sxIcon(g), jsx("span", { children: l }, "l")], "tile")) })
  ] });
  const help = jsxs("section", { className: "supportpanel surface xf", "aria-label": "Need Help?", children: [
    jsx("div", { className: "card-heading", children: heading("Need Help?", sxIcon("help")) }),
    jsx("p", { children: "Find answers, submit a request or contact support." }),
    jsxs("button", { type: "button", className: "primary", onClick: () => sample("Support"), children: ["Get Support ", sxIcon("arrow")] })
  ] });
  return jsxs("div", { className: "sx hr", style: { "--accent": "var(--hr-accent)" }, children: [
    jsx("svg", { "aria-hidden": "true", width: 0, height: 0, style: { position: "absolute", overflow: "hidden", color: "var(--hr-accent)" }, dangerouslySetInnerHTML: { __html: `<defs>${SX_RIBBON}</defs>` } }),
    jsxs("div", { className: "sx-shell", children: [header, jsxs("main", { children: [
      jsxs("div", { className: "desktop-main", children: [
        jsx(LbdMenuBar, { nav, self: CID.hr }),
        jsxs("div", { className: "column", children: [welcome, jsx("section", { className: "shortcuts", "aria-label": "Workplace Culture", children: CULT_TILES.map(cultTile) })] }),
        quick,
        jsxs("div", { className: "column xf", children: [tasks, updates] }),
        resources,
        keyDates,
        help
      ] })
    ] })] }),
    modalEl
  ] });
}

Object.assign(RSV, { HRDashboard });
