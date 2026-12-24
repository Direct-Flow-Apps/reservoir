// operations
// Operations dashboard: its own file, built to its own JS file (Operations-date-vN.js) that the core loads when the Operations menu item of the Little Black Dress menu is opened, the same as Finance, Workplace Culture, Boardroom and the Dashboard Template. It is a copy of the Dashboard Template made 22.12.2026, so it starts as a flat dashboard with no sub screens and no functions. Global styles come from little-black-dress.css; styles for Operations functions only live in Operations.css. Only Core (and React) are imported. The old Operations Home Screen of the left hand menu is a different screen and is not touched.
import { useEffect, useState } from "react";
import OPS_CSS from "./Operations.css";
import { jsx, jsxs, CID, RSV, LbdResources, LbdTasks, LbdMenuBar, LbdTopBar, LbdUpdatesSlot, LbdCalendar, SamiosLogo, HarrisLogo, iconLibrary, parseISO, mapsHref, todayISO, publicHolidayName, loadHolidays, profileApi, lbdSubhead, lbdRow, arofloApi, polFetch, viewDocument } from "./sinajee-Core.jsx";

const I_Tile = iconLibrary("Square"), I_Dash = iconLibrary("LayoutDashboard");

// The name of this dashboard, shown in its header bar.
const COMPONENT = "Operations";

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



// The first two Quick Links open the VBA360 and Teleca portals in a new browser tab. The logos are library icons (VBA, Teleca).
const SX_QUICK = [["VBA360", "VBA", "https://adfsvba360.vba.vic.gov.au/adfs/ls?wa=wsignin1.0&wtrealm=urn%3aVBAPrdPortal%3asp2016&wctx=https%3a%2f%2fvba360.vba.vic.gov.au%2fplumbing%2fcc%2f_layouts%2f15%2fAuthenticate.aspx%3fSource%3d%252Fplumbing%252Fcc%252FPages%252Fdefault%252Easpx", "VBA360"], ["Teleca", "Teleca", "https://teleca.com.au/portal/#/?_k=w1od74", "1300"]];
const TILES = [["Dashboard", I_Dash, "home"], ["BPC Certificates", iconLibrary("ClipboardCheck"), "bpc"], ["Tile Three", I_Tile], ["Tile Four", I_Tile], ["Tile Five", I_Tile], ["Tile Six", I_Tile]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

// SUPPLIERS: the Suppliers quick link. One tile per supplier, and under them the branches of the chosen supplier. A branch opens to its address, email and phone, each a link (map, mail, call). Branch details as shown on shop.samios.net.au and the Harris branch pages.
const SUP_LIST = [
  { id: "samios", title: "Samios Plumbing Supplies", short: "Samios", Logo: SamiosLogo, branches: [
    { name: "Airport West", address: "77E Mathews Avenue, Airport West VIC 3042", email: "airportwest@samios.net.au", phone: "03 8582 1812" },
    { name: "Geelong", address: "157 Fyans Street, South Geelong VIC 3220", email: "geelong@samios.net.au", phone: "03 5278 7100" },
    { name: "Ballarat", address: "133A Learmonth Street, Ballarat VIC 3350", email: "ballarat@samios.net.au", phone: "03 4318 6324" }
  ] },
  { id: "harris", title: "Harris", short: "Harris", Logo: HarrisLogo, branches: [
    { name: "Melton", address: "19 Harrison Court, Melton VIC 3337", email: "melton@harristps.com.au", phone: "03 9746 6755" },
    { name: "Hoppers Crossing", address: "21 Horne Street, Hoppers Crossing VIC 3029", email: "hopperscrossing@harristps.com.au", phone: "03 8360 9500" }
  ] }
];

function SuppliersPane() {
  const [sel, setSel] = useState(SUP_LIST[0].id);
  const [open, setOpen] = useState(null);
  const sup = SUP_LIST.find((x) => x.id === sel) || SUP_LIST[0];
  const tel = (v) => `tel:${String(v).replace(/[^0-9+]/g, "")}`;
  const list = [...sup.branches].sort((a, b) => a.name.localeCompare(b.name));
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Suppliers", children: jsx("div", { className: "card-heading", children: heading("Suppliers", jsx(iconLibrary("Truck"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) }) });
  const tiles = jsx("section", { className: "surface lbd-blank-card vh-tilescard", "aria-label": "Suppliers", children: jsx("div", { className: "vh-tiles", children: SUP_LIST.map((x) => jsxs("button", { type: "button", className: "vh-tile" + (sel === x.id ? " on" : ""), "aria-pressed": sel === x.id, "aria-label": x.title, onClick: () => { setSel(x.id); setOpen(null); }, children: [jsx("span", { className: "sup-logo", children: jsx(x.Logo, { size: 40 }) }), jsx("span", { className: "vh-tile-sub", children: x.short })] }, x.id)) }) });
  const body = jsxs("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": sup.title, children: [
    jsxs("div", { className: "vh-scroll", children: [
      jsxs("div", { className: "vh-sec", children: [
        jsx("h3", { className: "xh3", children: [jsx(iconLibrary("MapPin"), { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true }, "i"), sup.title + ", " + list.length + (list.length === 1 ? " branch" : " branches")] }),
        jsx("div", { className: "lbd-rows", children: list.map((b) => {
          const on = open === b.name;
          return jsxs("div", { className: "vh-entry", children: [
            jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": on, "aria-label": `${on ? "Collapse" : "Expand"} ${b.name}`, onClick: () => setOpen(on ? null : b.name), children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: b.name }) }), jsx(iconLibrary(on ? "ChevronDown" : "ChevronRight"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })] }),
            on ? jsxs("div", { className: "lbd-rows vh-sub", children: [
              lbdRow("Address", b.address, { onClick: () => window.open(mapsHref(b.address), "_blank", "noopener"), aria: "Open map", icon: iconLibrary("MapPin") }),
              lbdRow("Email", b.email, { onClick: () => { window.location.href = `mailto:${b.email}`; }, aria: "Send email", icon: iconLibrary("Mail") }),
              lbdRow("Phone", b.phone, { onClick: () => { window.location.href = tel(b.phone); }, aria: "Call", icon: iconLibrary("Phone") })
            ] }) : null
          ] }, b.name);
        }) })
      ] })
    ] })
  ] });
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [head, tiles, body] });
}

// BPC CERTIFICATES: the BPC Certificates function tile. One card under the header with the open AroFlo projects of one project type, each row the project name and its BPC Certificate Number. The Worker pulls the list from AroFlo into its own table at 7am every day and this screen only reads that table. The refresh button in the header asks the Worker to pull again right now (temporary, until the daily pull is trusted).
const BPC_TYPES = ["New Build: Escape", "New Build: Vest", "New Build: Levonix"];
function BpcPane() {
  const [type, setType] = useState(BPC_TYPES[0]);
  const [pickOpen, setPickOpen] = useState(false);
  const [state, setState] = useState({ phase: "", items: null, error: "", note: "" });
  const [tick, setTick] = useState({ n: 0, pull: false, status: "" });
  const [mail, setMail] = useState({ phase: "", note: "" });
  const busy = !!state.phase || !!mail.phase;
  useEffect(() => {
    let live = true;
    let step = "";
    (async () => {
      try {
        const q = encodeURIComponent(type);
        let ts = "";
        if (tick.pull) {
          setState((s) => ({ ...s, phase: `Reading the ${tick.status === "CLOSED" ? "closed" : "open"} project list from AroFlo`, error: "" }));
          step = "Reading the project list";
          const r = await arofloApi.suburbs([], "refresh&force=1&status=" + tick.status);
          if (!r || r.ok === false) throw new Error((r && r.error) || "AroFlo did not answer.");
          ts = r.typeStats ? `AroFlo returned ${r.scanned} projects, ${r.typeStats.withType} with a project type.${r.typeStats.names.length ? " Types seen: " + r.typeStats.names.join(", ") + "." : ""}` : "";
          const since = encodeURIComponent(new Date().toISOString());
          let pending = 1, last = -1, guard = 0;
          while (pending > 0 && guard++ < 80 && live) {
            setState((s) => ({ ...s, phase: "Reading the certificate numbers" + (last > 0 ? `, ${last} still to read` : "") }));
            step = "Reading the certificate numbers";
            const d = await arofloApi.suburbs([], "pt-detail&type=" + q + "&since=" + since + "&status=" + tick.status);
            if (!d || d.ok === false) throw new Error((d && d.error) || "AroFlo did not answer.");
            if (d.limited) throw new Error(`AroFlo is limiting how fast it can be asked. ${d.pending} projects still to read. Press refresh again in a few minutes, it carries on where it stopped.`);
            if (d.pending > 0 && d.pending >= last && last >= 0 && d.done === 0) throw new Error(`AroFlo would not give the details for the remaining projects. ${d.failed} failed. ${d.firstErr || ""}`);
            pending = d.pending;
            last = d.pending;
          }
        }
        step = "Loading the saved list";
        const rep = await arofloApi.suburbs([], "pt-report&type=" + q);
        if (!rep || rep.ok === false) throw new Error((rep && rep.error) || "The list did not load.");
        if (live) setState({ phase: "", items: rep.items || [], error: "", note: ts });
      } catch (e) {
        if (live) setState((s) => ({ phase: "", items: s.items, error: (step ? step + " failed: " : "") + String(e && e.message || e).slice(0, 300), note: "" }));
      }
    })();
    return () => { live = false; };
  }, [tick]);
  // The mailbox button: looks in the DFP Jobs mailbox for the certificates of the lines still on the list, one stretch of the mailbox per call, and saves each PDF in OneDrive. It never runs by itself.
  const pullMail = async () => {
    try {
      let next = "", scanned = 0, failedN = 0, left = 0, guard = 0, err = "";
      do {
        setMail({ phase: "Searching the DFP Jobs mailbox" + (scanned ? `, ${scanned} emails read` : ""), note: "" });
        const r = await profileApi("/api/aroflo/bpc-cert-pull", { method: "POST", body: JSON.stringify({ type, next }) });
        if (!r || r.ok === false) throw new Error((r && r.error) || "The mailbox did not answer.");
        if (r.error) { err = r.error; if (r.limited) err = "Microsoft is limiting how fast it can be asked. Press the mailbox button again in a few minutes. " + err; break; }
        scanned += r.scanned || 0; failedN += (r.failed || []).length; left = r.left || 0;
        next = r.next || "";
      } while (next && left > 0 && guard++ < 2000);
      const rep = await arofloApi.suburbs([], "pt-report&type=" + encodeURIComponent(type));
      setState((s) => ({ ...s, items: rep && rep.items ? rep.items : s.items, error: err ? "Mailbox search failed: " + err.slice(0, 300) : "" }));
      setMail({ phase: "", note: failedN ? `${failedN} certificate${failedN === 1 ? "" : "s"} found but could not be saved.` : "" });
    } catch (e) {
      setMail({ phase: "", note: "" });
      setState((s) => ({ ...s, error: "Mailbox search failed: " + String(e && e.message || e).slice(0, 300) }));
    }
  };
  const viewCert = async (x) => {
    try {
      const res = await polFetch("/api/aroflo/bpc-cert-file?bpc=" + encodeURIComponent(x.bpc));
      await viewDocument(`Compliance Certificate ${x.bpc}`, await res.blob());
    } catch (e) {
      setState((s) => ({ ...s, error: "The certificate could not be opened: " + String(e && e.message || e).slice(0, 200) }));
    }
  };
  const items = state.items;
  // Only three kinds of line are listed: no Fit Off task loaded, a Fit Off that is Completed, and a Fit Off that is To Invoice. A line not read since Fit Off reading began stays listed until the next refresh.
  const shown = items ? items.filter((x) => !Array.isArray(x.fit) || !x.fit.length || x.fit.some((f) => f.keep)) : null;
  const choose = (t) => { setPickOpen(false); if (t === type) return; setType(t); setState({ phase: "", items: null, error: "", note: "" }); setMail({ phase: "", note: "" }); setTick((k) => ({ n: k.n + 1, pull: false, status: "" })); };
  const picker = jsxs("div", { className: "xpick", children: [
    jsxs("button", { type: "button", className: "xpickbtn", "aria-haspopup": "listbox", "aria-expanded": pickOpen, "aria-label": "Select project type", disabled: busy, onClick: () => setPickOpen((o) => !o), children: [jsx("span", { className: "sel", children: type }), sxIcon("arrow")] }),
    pickOpen ? jsx("div", { className: "xpickshield", onClick: () => setPickOpen(false) }) : null,
    pickOpen ? jsx("div", { className: "xpickmenu", role: "listbox", children: BPC_TYPES.map((t) => jsx("button", { type: "button", role: "option", "aria-selected": t === type, className: t === type ? "on" : void 0, onClick: () => choose(t), children: t }, t)) }) : null
  ] });
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "BPC Certificates", children: jsxs("div", { className: "card-heading", children: [
    heading("BPC Certificates", jsx(iconLibrary("ClipboardCheck"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })),
    jsxs("span", { className: "bpc-actions", children: [picker, jsx("button", { type: "button", className: "lbd-rhead-link", "aria-label": "Search the DFP Jobs mailbox for certificates now", disabled: busy, onClick: pullMail, children: jsx(iconLibrary("Mail"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) }), jsx("button", { type: "button", className: "lbd-rhead-link bpc-open", "aria-label": "Pull the open projects from AroFlo now", disabled: busy, onClick: () => setTick((t) => ({ n: t.n + 1, pull: true, status: "OPEN" })), children: jsx(iconLibrary("RefreshCw"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) }), jsx("button", { type: "button", className: "lbd-rhead-link bpc-closed", "aria-label": "Pull the closed projects from AroFlo now", disabled: busy, onClick: () => setTick((t) => ({ n: t.n + 1, pull: true, status: "CLOSED" })), children: jsx(iconLibrary("RefreshCw"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) })] })
  ] }) });
  const bpcList = (title, list, cls) => !list.length ? null : jsxs("div", { className: "vh-sec " + cls, children: [lbdSubhead(iconLibrary("ClipboardCheck"), title), jsx("div", { className: "lbd-rows", children: list.map((x) => {
    const f = Array.isArray(x.fit) ? x.fit.find((t) => t.keep) || x.fit[0] : null;
    const sub = !Array.isArray(x.fit) ? "Fit Off not read" : f ? `${f.jobNumber}, ${f.name}` : "No fit off loaded";
    const view = x.cert ? jsxs("button", { type: "button", className: "bpc-view", "aria-label": `View the compliance certificate ${x.bpc}`, onClick: () => viewCert(x), children: [jsx(iconLibrary("Eye"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), "View"] }) : null;
    return lbdRow(x.project || x.number || "Project", jsxs("span", { className: "bpc-val", children: [view, jsxs("span", { className: "bpc-num", children: [jsx("span", { children: x.bpc || (x.read ? "No number" : "Not read") }), f ? jsx("span", { children: f.status }) : null] })] }), { sub });
  }) })] });
  const hintTexts = [
    state.phase,
    mail.phase,
    mail.note && !mail.phase ? mail.note : "",
    state.error,
    items && !items.length && !state.phase ? "No projects of this type." : "",
    items && !items.length && !state.phase ? state.note : "",
    shown && items.length && !shown.length && !state.phase ? "Nothing to show." : ""
  ].filter(Boolean);
  const hints = hintTexts.length ? jsx("div", { className: "vh-sec", children: hintTexts.map((t, i) => jsx("span", { className: "vh-hint", children: t }, i)) }) : null;
  const body = jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": type, children: jsxs("div", { className: "vh-scroll", children: [hints, bpcList("Open Projects", shown ? shown.filter((x) => !x.closed) : [], "bpc-open"), bpcList("Closed Projects", shown ? shown.filter((x) => x.closed) : [], "bpc-closed")] }) });
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [head, body] });
}

function OperationsDashboard({ nav, bell, onAvatar }) {
  const title = COMPONENT;
  const [supOn, setSupOn] = useState(false);
  const [calOn, setCalOn] = useState(false);
  const [bpcOn, setBpcOn] = useState(false);
  const [st, setSt] = useState(null);
  useEffect(() => { let live = true; profileApi("/api/operations/aroflo-statuses").then((r) => { if (live) setSt(r && r.ok && r.counts ? r.counts : false); }).catch(() => { if (live) setSt(false); }); return () => { live = false; }; }, []);

  // Team availability: who is in today. Leave comes from the same office leave list the DFP Calendar reads, trade school from the calendar's trade school list. Public holidays and weekends count as in, the same as the calendar.
  const [av, setAv] = useState(null);
  useEffect(() => {
    let live = true;
    Promise.all([loadHolidays().catch(() => {}), profileApi("/api/leave/office"), profileApi("/api/trade-school").catch(() => ({ entries: [] })), profileApi("/api/push/trade-break").catch(() => ({}))]).then(([, lv, ts, tb]) => {
      if (!live) return;
      const today = todayISO(), wk = parseISO(today).getDay(), off = wk === 0 || wk === 6 || publicHolidayName(today);
      const fn = (n) => String(n || "").trim().split(/\s+/)[0].toLowerCase();
      const away = {};
      if (!off) {
        RSV.leaveOfficeRequests(lv).filter((x) => x.kind === "leave" && x.status === "approved" && x.from && x.to && x.from <= today && today <= x.to).forEach((x) => { away[fn(x.byName || x.by)] = { type: (x.leaveType || x.type) === "annual" ? "annual" : (x.leaveType || x.type) === "trade_school" ? "trade" : "personal", label: (x.leaveType || x.type) === "annual" ? "Annual Leave" : (x.leaveType || x.type) === "trade_school" ? "Trade School" : "Personal Leave", to: x.to }; });
        ((ts && ts.entries) || []).filter((t) => t.from <= today && today <= t.to).forEach((t) => { away[fn(t.name)] = { type: "trade", label: "Trade School", to: t.to }; });
      }
      // Trade break on: everybody is on it except Tayler.
      if (tb && tb.from && tb.to && tb.from <= today && today <= tb.to) ["tyler", "chad", "mark", "hamish", "mitch", "andrey", "andrew"].forEach((k) => { away[k] = { type: "break", label: "Trade Break", to: tb.to }; });
      setAv(away);
    }).catch(() => { if (live) setAv(false); });
    return () => { live = false; };
  }, []);

  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.ops });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.ops });
  const dashboardHeaderBar = jsxs("section", { className: "dashboard-header-bar", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, id]) => { const on = id === "home" ? !supOn && !calOn && !bpcOn : id === "bpc" ? bpcOn && !supOn && !calOn : false; return jsxs("button", { type: "button", className: on ? "tile on" : "tile", "aria-current": on ? "page" : void 0, "aria-label": label, onClick: () => { if (id === "home") { setSupOn(false); setCalOn(false); setBpcOn(false); } else if (id === "bpc") { setSupOn(false); setCalOn(false); setBpcOn(true); } }, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label); }) });
  const quick = jsxs("section", { className: "quick-links surface lbd-blank-card", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "quick-grid", children: [...SX_QUICK.map(([l, g, url, under]) => jsx("button", { type: "button", className: "tile logo" + (g === "VBA" ? " vba" : ""), "aria-label": l, title: l, onClick: () => window.open(url, "_blank", "noopener"), children: [jsx(iconLibrary(g), { size: 45 }), under ? jsx("span", { children: under }) : null] }, l)), jsxs("button", { type: "button", className: supOn ? "tile on" : "tile", "aria-current": supOn ? "page" : void 0, "aria-label": "Suppliers", onClick: () => { setCalOn(false); setSupOn(!supOn); }, children: [jsx(iconLibrary("Truck"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: "Suppliers" })] }, "suppliers"), jsxs("button", { type: "button", className: calOn ? "tile on" : "tile", "aria-current": calOn ? "page" : void 0, "aria-label": "Calendar", onClick: () => { setSupOn(false); setCalOn(!calOn); }, children: [sxIcon("calendar"), jsx("span", { children: "Calendar" })] }, "calendar")] })
  ] });
  const rightHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Overview", children: jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(iconLibrary("Gauge"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Operations Overview" }) })] }) }) });
  const ST_TILES = [["returnClient", "Return Trip", "Client"], ["returnDfp", "Return Trip", "DFP"], ["waitingClient", "Waiting for", "Client"], ["waitingDfp", "Waiting for", "DFP"], ["reschedule", "Reschedule", "Required"]];
  const rightBody = jsx("section", { className: "rc-body surface lbd-blank-card vh-body st-card", "aria-label": "AroFlo Statuses", children: jsx("div", { className: "vh-scroll", children: jsxs("div", { className: "vh-sec", children: [
    lbdSubhead(iconLibrary("ClipboardCheck"), "AroFlo Statuses"),
    jsx("div", { className: "vh-tiles st-tiles", children: ST_TILES.map(([k, l1, l2]) => jsxs("button", { type: "button", className: "vh-tile", "aria-label": `${l1} ${l2}, ${st === null ? "loading" : st === false ? "not available" : st[k]}`, children: [
      jsx("span", { className: "rw-n", children: st === null ? "..." : st === false ? "n/a" : st[k] }),
      jsxs("span", { className: "vh-tile-sub rw-label", children: [l1, jsx("br"), l2] })
    ] }, k)) })
  ] }) }) });
  const todayISOOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const TA_LEFT = ["Andrew", "Tayler", "Mitch", "Andrey"], TA_RIGHT = ["Hamish", "Tyler", "Mark", "Chad"];
  const taRow = (n) => { const a = av ? av[n.toLowerCase()] : null; return jsxs("div", { className: "compact-row", children: [
    jsxs("span", { className: "finance-overview-label ta-label", children: [jsx(iconLibrary("LineMarker"), { className: "marker-line ta-" + (a ? a.type : av ? "in" : "wait") }), n] }),
    jsx("span", { className: "ta-status", children: av === null ? "..." : av === false ? "n/a" : a ? a.label : "Available" })
  ] }, n); };
  const teamCard = jsx("section", { className: "rc-body surface lbd-blank-card vh-body ta-card", "aria-label": "Team Availability", children: jsx("div", { className: "vh-scroll", children: jsxs("div", { className: "vh-sec", children: [
    lbdSubhead(iconLibrary("Users"), "Team Availability"),
    jsxs("div", { className: "ta-cols", children: [jsx("div", { className: "compact-rows", children: TA_LEFT.map(taRow) }), jsx("div", { className: "compact-rows", children: TA_RIGHT.map(taRow) })] })
  ] }) }) });
  return jsxs("div", { className: "sx ops lbd-screen-background", children: [
    jsx("style", { children: OPS_CSS }),
    jsxs("div", { className: "sx-shell", children: [header, jsx("main", { children: jsxs("div", { className: "desktop-main", children: [
      navBar,
      jsxs("div", { className: "column", children: [dashboardHeaderBar, tiles, quick] }),
      jsxs("div", { className: "column xf", children: [jsx(LbdTasks, {})] }),
      jsx(LbdResources, {}),
      jsx(LbdUpdatesSlot, { children: calOn ? jsx(LbdCalendar, {}) : supOn ? jsx(SuppliersPane, {}) : bpcOn ? jsx(BpcPane, {}) : [rightHead, jsx("div", { className: "ops-stack", children: rightBody }), teamCard] })
    ] }) })] })
  ] });
}

Object.assign(RSV, { OperationsDashboard });
