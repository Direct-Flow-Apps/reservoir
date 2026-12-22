// business
// Business dashboard: its own file, built to its own JS file (Business-date-vN.js) that the core loads when the Business menu item of the Little Black Dress menu is opened, the same as Finance, Workplace Culture and the Dashboard Template. It is a copy of the Dashboard Template made 20.12.2026, so it starts as a flat dashboard with no sub screens and no functions. It draws no styles of its own: every style comes from little-black-dress.css. Only Core (and React) are imported.
import { useEffect, useState } from "react";
import { jsx, jsxs, CID, RSV, LbdTasks, LbdMenuBar, LbdTopBar, LbdUpdatesSlot, LbdCalendar, LBD_BLANK_QUICK, iconLibrary, profileApi, PREVIEW_BYPASS_AUTH, lbdSubhead, lbdField, lbdDateField, lbdPaneHead, getBizHours, setBizHours, bizClock } from "./sinajee-Core.jsx";

const I_Tile = iconLibrary("Square"), I_Dash = iconLibrary("LayoutDashboard");

// The name of this dashboard, shown in its header bar.
const COMPONENT = "Business";

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const SX_RES = [["Links", "book", true], ["Forms", "checklist"], ["Support", "help"]];
const SX_QUICK = [["Templates", "policies"], ["Guides", "book"]];
const TILES = [["Dashboard", I_Dash, "home"], ["Hours", iconLibrary("Clock"), "hours"], ["Trade Break", iconLibrary("CalendarDays"), "trade"], ["Tile Three", I_Tile], ["Tile Four", I_Tile], ["Tile Five", I_Tile]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

// HOURS: the hours of business (Monday to Friday) that push notifications follow. Opens in the right hand column.
function HoursPane() {
  const [start, setStart] = useState(getBizHours().start);
  const [end, setEnd] = useState(getBizHours().end);
  const [base, setBase] = useState(getBizHours());
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
    profileApi("/api/push/business").then((b) => { if (b && b.start && b.end) { setBizHours({ start: b.start, end: b.end }); setBase({ start: b.start, end: b.end }); setStart(b.start); setEnd(b.end); } }).catch(() => {});
    return void 0;
  }, []);
  const times = [];
  for (let m = 5 * 60; m <= 20 * 60; m += 15) times.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  const pick = (label, value, setValue) => lbdField(label, jsx("select", { className: "xin", "aria-label": label, value, onChange: (e) => { setValue(e.target.value); setMsg(""); setOk(false); }, children: times.map((t) => jsx("option", { value: t, children: bizClock(t) }, t)) }));
  const save = async () => {
    if (end <= start) { setMsg("Finish must be after start"); setOk(false); return; }
    setBusy(true);
    try {
      if (!PREVIEW_BYPASS_AUTH) {
        const r = await profileApi("/api/push/business", { method: "POST", body: JSON.stringify({ start, end }) });
        if (!r || !r.ok) throw new Error("no");
      }
      setBizHours({ start, end });
      setBase({ start, end });
      setMsg("Saved"); setOk(true);
    } catch (e) { setMsg("That did not work, try again"); setOk(false); }
    setBusy(false);
  };
  const cancel = () => { setStart(base.start); setEnd(base.end); setMsg(""); setOk(false); };
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [
    lbdPaneHead("Hours", "Clock"),
    jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": "Hours of Business", children: jsx("div", { className: "vh-scroll", children: jsxs("div", { className: "vh-sec", children: [
      lbdSubhead(iconLibrary("Clock"), "Hours of Business, Monday to Friday"),
      jsxs("div", { className: "vh-form", children: [
        pick("Start", start, setStart),
        pick("Finish", end, setEnd),
        jsx("span", { className: "vh-msg" + (ok ? " ok" : msg ? " late" : ""), role: msg && !ok ? "alert" : void 0, children: msg || "Notifications follow these hours" }),
        jsxs("div", { className: "xtiles", children: [
          jsx("button", { type: "button", className: "abtn cancel", disabled: busy, onClick: cancel, children: "Cancel" }),
          jsx("button", { type: "button", className: "abtn main-action", disabled: busy, onClick: save, children: busy ? "Saving" : "Save" })
        ] })
      ] })
    ] }) }) })
  ] });
}

// TRADE BREAK: the first and last day the business is closed over Christmas. Opens in the right hand column.
function TradeBreakPane() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [saved, setSaved] = useState(null);
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
    profileApi("/api/push/trade-break").then((b) => { if (b && b.from && b.to) { setFrom(b.from); setTo(b.to); setSaved(b); } }).catch(() => {});
    return void 0;
  }, []);
  const bad = !!from && !!to && to < from;
  const save = async () => {
    if (!from || !to) { setMsg("Choose both dates"); setOk(false); return; }
    if (bad) { setMsg("Last day must be on or after the first day"); setOk(false); return; }
    setBusy(true);
    try {
      if (!PREVIEW_BYPASS_AUTH) {
        const r = await profileApi("/api/push/trade-break", { method: "POST", body: JSON.stringify({ from, to }) });
        if (!r || !r.ok) throw new Error("no");
        setSaved(r);
      }
      setMsg("Saved"); setOk(true);
    } catch (e) { setMsg("That did not work, try again"); setOk(false); }
    setBusy(false);
  };
  const cancel = () => { setFrom(saved ? saved.from : ""); setTo(saved ? saved.to : ""); setMsg(""); setOk(false); };
  const savedLine = saved && saved.at ? `Last saved ${saved.at}${saved.by ? " by " + saved.by : ""}` : "";
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [
    lbdPaneHead("Trade Break", "CalendarDays"),
    jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": "Trade Break Dates", children: jsx("div", { className: "vh-scroll", children: jsxs("div", { className: "vh-sec", children: [
      lbdSubhead(iconLibrary("CalendarDays"), "Business closed"),
      jsxs("div", { className: "vh-form", children: [
        lbdDateField("First day", from, (v) => { setFrom(v); setMsg(""); setOk(false); }, bad),
        lbdDateField("Last day", to, (v) => { setTo(v); setMsg(""); setOk(false); }, bad),
        jsx("span", { className: "vh-msg" + (ok ? " ok" : msg ? " late" : ""), role: msg && !ok ? "alert" : void 0, children: msg || savedLine || "Set once a year" }),
        jsxs("div", { className: "xtiles", children: [
          jsx("button", { type: "button", className: "abtn cancel", disabled: busy, onClick: cancel, children: "Cancel" }),
          jsx("button", { type: "button", className: "abtn main-action", disabled: busy, onClick: save, children: busy ? "Saving" : "Save" })
        ] })
      ] })
    ] }) }) })
  ] });
}

function BusinessDashboard({ nav, bell, onAvatar }) {
  const title = COMPONENT;
  const [calOn, setCalOn] = useState(false);
  const [pane, setPane] = useState(null);

  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.biz });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.biz });
  const dashboardHeaderBar = jsxs("section", { className: "dashboard-header-bar", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, id]) => { const on = id === "home" ? !calOn && !pane : id === pane; return jsxs("button", { type: "button", className: on ? "tile on" : "tile", "aria-current": on ? "page" : void 0, "aria-label": label, onClick: () => { if (id === "home") { setCalOn(false); setPane(null); } else if (id) { setCalOn(false); setPane(id); } }, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label); }) });
  const quick = jsxs("section", { className: "quick-links surface lbd-blank-card", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "quick-grid", children: [...SX_QUICK.map(([l, g]) => jsxs("button", { type: "button", className: "tile", children: [sxIcon(g), jsx("span", { children: l })] }, l)), LBD_BLANK_QUICK[0], jsxs("button", { type: "button", className: calOn ? "tile on" : "tile", "aria-current": calOn ? "page" : void 0, "aria-label": "Calendar", onClick: () => { setPane(null); setCalOn(!calOn); }, children: [sxIcon("calendar"), jsx("span", { children: "Calendar" })] }, "calendar")] })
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
  return jsxs("div", { className: "sx biz lbd-screen-background", children: [
    jsxs("div", { className: "sx-shell", children: [header, jsx("main", { children: jsxs("div", { className: "desktop-main", children: [
      navBar,
      jsxs("div", { className: "column", children: [dashboardHeaderBar, tiles, quick] }),
      jsxs("div", { className: "column xf", children: [jsx(LbdTasks, {})] }),
      resources,
      jsx(LbdUpdatesSlot, { children: calOn ? jsx(LbdCalendar, {}) : pane === "hours" ? jsx(HoursPane, {}) : pane === "trade" ? jsx(TradeBreakPane, {}) : [rightHead, rightBody, help] })
    ] }) })] })
  ] });
}

Object.assign(RSV, { BusinessDashboard });
