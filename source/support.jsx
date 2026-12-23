// support
// Support dashboard: its own file, built to its own JS file (Support-date-vN.js) that the core loads when the Support menu item of the Little Black Dress menu is opened, the same as Finance, Workplace Culture, Business, Operations and the Dashboard Template. It is a copy of the Dashboard Template with its own name, accent and class. Its function tiles are the admin jobs split out of Operations.
import { useEffect, useState } from "react";
import SUP_CSS from "./Support.css";
import { jsx, jsxs, CID, RSV, LbdTasks, LbdMenuBar, LbdTopBar, LbdUpdatesSlot, LbdCalendar, LBD_BLANK_QUICK, iconLibrary, fmtDMY, parseISO, todayISO, profileApi, lbdSubhead, lbdField, lbdIconBtn, lbdRow } from "./sinajee-Core.jsx";

const I_Tile = iconLibrary("Square"), I_Dash = iconLibrary("LayoutDashboard");

// The name of this dashboard, shown in its header bar.
const COMPONENT = "Support";

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const SX_RES = [["Links", "book", true], ["Forms", "checklist"], ["Support", "help"]];
const SX_QUICK = [["Templates", "policies"], ["Guides", "book"]];
const TILES = [["Dashboard", I_Dash, "home"], ["New Projects", iconLibrary("FolderPlus")], ["Recycled Water", iconLibrary("Droplets"), "recycled"], ["Book Water Meter", iconLibrary("Meter")], ["Tile Four", I_Tile], ["Tile Five", I_Tile]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

// RECYCLED WATER: the Recycled Water tile as panes in the right hand column. The six overview tiles, the list of properties behind each tile, a property's details and Add A Property. Everything comes from AroFlo (matched by street address); only the properties themselves are typed in.
const RW_STAGES = [["r1", "R1", "Undergrounds"], ["r2", "R2", "Rough In"], ["r3", "R3", "Fit Off"]];
const RW_APP = ["r4", "", "Appliances"];
// The four stage cards. The inspection shown on a card is the AroFlo task named R1, R2 or R3: R1 sits on Undergrounds, R2 on Rough In, and R3 on Appliances (it is booked with the appliances visit). Fit Off has none.
const RW_CARDS = [["r1", "Undergrounds", ["r1", "R1"]], ["r2", "Rough In", ["r2", "R2"]], ["r4", "Appliances", ["r3", "R3"]]];
const rwProper = (x) => String(x || "").toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());
// How many details are still empty on a property: consent, house connect, and the AroFlo task number of each of the three stages and of each inspection.
const rwGaps = (j) => ["consent", "hc"].filter((k) => !String(j[k] || "").trim()).length + [RW_STAGES[0], RW_STAGES[1], RW_APP].filter(([k]) => !String((j[k] || {}).t || "").trim()).length + ["r1", "r2", "r3"].filter((k) => !String((j[k] || {}).it || "").trim()).length;
// Everything comes from AroFlo: a stage task Completed with its inspection task still Not Started means that inspection needs booking; R3 needs booking once the Appliances task is scheduled; Booked And Upcoming is any inspection scheduled today or later.
const rwIs = (v, w) => String(v || "").trim().toLowerCase() === w;
const RW_TESTS = {
  all: () => true,
  tb1: (j) => rwIs((j.r1 || {}).st, "completed") && rwIs((j.r1 || {}).ist, "not started"),
  tb2: (j) => rwIs((j.r2 || {}).st, "completed") && rwIs((j.r2 || {}).ist, "not started"),
  tb3: (j) => !!(j.r4 || {}).sd && rwIs((j.r3 || {}).ist, "not started"),
  booked: (j) => ["r1", "r2", "r3"].some((k) => (j[k] || {}).isd && (j[k] || {}).isd >= todayISO()),
  missing: (j) => rwGaps(j) > 0
};
const RW_TILES = [["all", "Total Properties", "Droplets"], ["tb1", "To Book R1", "ClipboardCheck"], ["tb2", "To Book R2", "ClipboardCheck"], ["tb3", "To Book R3", "ClipboardCheck"], ["booked", "Booked And Upcoming", "CalendarDays"], ["missing", "Missing Tasks", "FileText"]];

function RecycledPane() {
  const [jobs, setJobs] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [adding, setAdding] = useState({ address: "", client: "", bpc: "" });
  const [syncing, setSyncing] = useState(false);
  useEffect(() => {
    profileApi("/api/operations/recycled").then((j) => { if (j && j.ok) setJobs(j.jobs); else setErr(String(j && j.error || "Recycled Water could not be read.")); }).catch((e) => setErr(String(e && e.message || "Recycled Water could not be read.")));
  }, []);
  // Every property is looked up in AroFlo by its address and every field on its screen is filled from there. One property when its screen is open, or the whole list in rounds. Only the AroFlo fields are taken over, so the inspection choices made meanwhile are never lost.
  const mergeAro = (rows) => {
    const by = {}; rows.forEach((x) => { by[x.id] = x; });
    setJobs((cur) => cur ? cur.map((x) => { const n = by[x.id]; if (!n) return x; const m = { ...x, bpc: n.bpc || "", consent: n.consent || "", hc: n.hc || "", client: n.client || x.client || "", pn: n.pn || "", ap: n.ap || "", ja: n.ja || "", ae: n.ae || "" }; ["r1", "r2", "r3", "r4"].forEach((k) => { m[k] = { ...x[k], it: (n[k] || {}).it || "", ist: (n[k] || {}).ist || "", isd: (n[k] || {}).isd || "", ie: (n[k] || {}).ie || "", t: (n[k] || {}).t || "", st: (n[k] || {}).st || "", ss: (n[k] || {}).ss || "", sa: (n[k] || {}).sa || "", se: (n[k] || {}).se || "", sd: (n[k] || {}).sd || "", ld: (n[k] || {}).ld ? 1 : 0 }; }); return m; }) : cur);
  };
  const syncAro = async (id) => {
    setSyncing(true);
    const since = new Date().toISOString();
    try {
      for (let n = 0; n < 60; n++) {
        const j = await profileApi("/api/operations/recycled/sync?" + (id ? "id=" + encodeURIComponent(id) : "since=" + encodeURIComponent(since)));
        if (!(j && j.ok && Array.isArray(j.jobs))) { setErr("AroFlo: " + String(j && j.error || "the details could not be read.")); break; }
        mergeAro(j.jobs);
        setErr(j.error ? "AroFlo: " + j.error : "");
        if (id || j.error || !j.remaining || !j.processed) break;
      }
    } catch (e) { setErr("AroFlo: " + String(e && e.message || "the details could not be read.")); }
    setSyncing(false);
  };
  const syncKey = jobs ? (openId || "all") : "";
  useEffect(() => { if (syncKey) syncAro(syncKey === "all" ? "" : syncKey); }, [syncKey]);
  const save = (next, after) => {
    const before = jobs;
    setJobs(next);
    setBusy(true);
    profileApi("/api/operations/recycled", { method: "PUT", body: JSON.stringify({ jobs: next }) }).then((j) => { if (j && j.ok) { setErr(""); if (after) after(); } else { setJobs(before); setErr(String(j && j.error || "That did not save.")); } }).catch((e) => { setJobs(before); setErr(String(e && e.message || "That did not save.")); }).finally(() => setBusy(false));
  };
  const addJob = () => {
    const address = adding.address.trim();
    if (!address) return;
    save([{ id: `r${Date.now().toString(36)}`, address, client: adding.client.trim(), bpc: adding.bpc.trim(), consent: "", hc: "", ref1: "", ref2: "", ug: "", r1: { s: "" }, r2: { s: "" }, r3: { s: "" }, r4: { s: "" } }, ...jobs]);
    setAdding({ address: "", client: "", bpc: "" });
  };
  const list = jobs || [];
  const job = openId ? list.find((x) => x.id === openId) : null;
  const dIco = (n) => jsx(iconLibrary(n), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true });
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Recycled Water", children: jsxs("div", { className: "card-heading", children: [heading("Recycled Water", dIco("Droplets")), job ? lbdIconBtn("ChevronLeft", "Back", () => setOpenId(null)) : null] }) });
  const msg = err ? jsx("span", { role: "alert", className: "late vh-msg", children: err }) : null;
  const ro = (label, value, wait) => lbdRow(label, value || (wait ? "Reading AroFlo" : ""), { blank: true });
  let body;
  if (job) {
    const stageSecs = ([k, name, insp]) => {
      const st = job[k] || { s: "" };
      const ix = job[insp[0]] || {};
      const read = !!job.ja;
      return [
        jsxs("div", { className: "vh-sec", "aria-label": k === "r1" && st.ld ? "Lead In/Dry Tap" : name, children: [
          lbdSubhead(iconLibrary("checklist"), k === "r1" && st.ld ? "Lead In/Dry Tap" : name),
          jsxs("div", { className: "lbd-rows", children: [ro("AroFlo Task", st.t, syncing), ro("AroFlo Status", rwProper(st.st), syncing && !st.sa), ro("AroFlo Substatus", rwProper(st.ss))] }),
          st.se ? jsx("span", { className: "late vh-msg", children: st.se }) : null
        ] }, k),
        jsxs("div", { className: "vh-sec", "aria-label": `${insp[1]} Inspection`, children: [
          lbdSubhead(iconLibrary("checklist"), `${insp[1]} Inspection`),
          jsxs("div", { className: "lbd-rows", children: [
            lbdRow(`${insp[1]} Task`, ix.it, { blank: true, sub: read && !ix.it ? "Missing" : "", subLate: true }),
            lbdRow(`${insp[1]} Status`, rwProper(ix.ist), { blank: true }),
            lbdRow(`${insp[1]} Scheduled`, ix.isd ? fmtDMY(parseISO(ix.isd)) : "", { blank: true })
          ] }),
          ix.ie ? jsx("span", { className: "late vh-msg", children: ix.ie }) : null
        ] }, k + "i")
      ];
    };
    body = jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": job.address, children: jsxs("div", { className: "vh-scroll", children: [
      jsxs("div", { className: "vh-sec", children: [lbdSubhead(iconLibrary("MapPin"), job.address), job.ae ? jsx("span", { className: "late vh-msg", children: job.ae }) : null, msg] }),
      jsxs("div", { className: "vh-sec", "aria-label": "The Numbers", children: [
        lbdSubhead(iconLibrary("checklist"), "The Numbers"),
        jsxs("div", { className: "lbd-rows", children: [ro("Client", job.client, syncing && !job.ja), ro("Consent Number", job.consent), ro("HC/PS Number", job.hc)] })
      ] }),
      ...RW_CARDS.flatMap(stageSecs)
    ] }) });
  } else {
    const rows = list.filter((j) => RW_TESTS[filter] ? RW_TESTS[filter](j) : true);
    const cur = RW_TILES.find((t) => t[0] === filter) || RW_TILES[0];
    body = jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": cur[1], children: jsxs("div", { className: "vh-scroll", children: [
      jsxs("div", { className: "vh-sec", children: [
        lbdSubhead(iconLibrary("Droplets"), cur[1] + ", " + rows.length + (rows.length === 1 ? " property" : " properties")),
        msg,
        jsx("div", { className: "lbd-rows", children: !jobs ? jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: err ? "" : "Loading." }) }) : rows.length === 0 ? jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: "Nothing here." }) }) : rows.map((j) => {
          const gaps = rwGaps(j);
          return jsxs("button", { type: "button", className: "lbd-row", "aria-label": `Open ${j.address}`, onClick: () => setOpenId(j.id), children: [
            jsx("span", { className: "rw-stages", children: RW_STAGES.map(([k, label]) => { const sv = (j[k] || {}).s; return jsx("span", { className: "rw-stage" + (sv === "done" ? " done" : sv === "booked" ? " booked" : ""), children: label }, k); }) }),
            jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: j.address }), gaps > 0 ? jsx("span", { className: "acc", children: `${gaps} Missing` }) : null] }),
            jsx(iconLibrary("ChevronRight"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })
          ] }, j.id);
        }) })
      ] }),
      jsxs("div", { className: "vh-sec", "aria-label": "Add A Property", children: [
        lbdSubhead(iconLibrary("Plus"), "Add A Property"),
        jsxs("div", { className: "vh-form", children: [
          lbdField("Property Address", jsx("input", { className: "xin", "aria-label": "Property Address", maxLength: 200, value: adding.address, onChange: (e) => setAdding({ ...adding, address: e.target.value }) })),
          lbdField("Client", jsx("input", { className: "xin", "aria-label": "Client", maxLength: 80, value: adding.client, onChange: (e) => setAdding({ ...adding, client: e.target.value }) })),
          lbdField("BPC Certificate Number", jsx("input", { className: "xin", "aria-label": "BPC Certificate Number", maxLength: 30, value: adding.bpc, onChange: (e) => setAdding({ ...adding, bpc: e.target.value }) })),
          jsx("div", { className: "xtiles", children: jsx("button", { type: "button", className: "abtn main-action", disabled: busy || !adding.address.trim() || !jobs, onClick: addJob, children: "Add Property" }) })
        ] })
      ] })
    ] }) });
  }
  const tiles = job ? null : jsx("section", { className: "surface lbd-blank-card vh-tilescard", "aria-label": "Recycled Water", children: jsx("div", { className: "vh-tiles rw-tiles", children: RW_TILES.map(([k, label, ic]) => { const n = list.filter(RW_TESTS[k]).length; return jsxs("button", { type: "button", className: "vh-tile" + (filter === k ? " on" : ""), "aria-pressed": filter === k, "aria-label": `${label}, ${n}`, onClick: () => setFilter(k), children: [
    jsx(iconLibrary(ic), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }),
    jsx("span", { className: "rw-n", children: n }),
    jsx("span", { className: "vh-tile-sub rw-label", children: label })
  ] }, k); }) }) });
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [head, tiles, body] });
}

function SupportDashboard({ nav, bell, onAvatar }) {
  const title = COMPONENT;
  const [calOn, setCalOn] = useState(false);
  const [rwOn, setRwOn] = useState(false);

  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.support });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.support });
  const dashboardHeaderBar = jsxs("section", { className: "dashboard-header-bar", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, id]) => { const on = id === "home" ? !rwOn && !calOn : id === "recycled" ? rwOn : false; return jsxs("button", { type: "button", className: on ? "tile on" : "tile", "aria-current": on ? "page" : void 0, "aria-label": label, onClick: () => { if (id === "home") { setCalOn(false); setRwOn(false); } else if (id === "recycled") { setCalOn(false); setRwOn(true); } }, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label); }) });
  const quick = jsxs("section", { className: "quick-links surface lbd-blank-card", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "quick-grid", children: [...SX_QUICK.map(([l, g]) => jsxs("button", { type: "button", className: "tile", children: [sxIcon(g), jsx("span", { children: l })] }, l)), LBD_BLANK_QUICK[0], jsxs("button", { type: "button", className: calOn ? "tile on" : "tile", "aria-current": calOn ? "page" : void 0, "aria-label": "Calendar", onClick: () => { setRwOn(false); setCalOn(!calOn); }, children: [sxIcon("calendar"), jsx("span", { children: "Calendar" })] }, "calendar")] })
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
  return jsxs("div", { className: "sx sup lbd-screen-background", children: [
    jsx("style", { children: SUP_CSS }),
    jsxs("div", { className: "sx-shell", children: [header, jsx("main", { children: jsxs("div", { className: "desktop-main", children: [
      navBar,
      jsxs("div", { className: "column", children: [dashboardHeaderBar, tiles, quick] }),
      jsxs("div", { className: "column xf", children: [jsx(LbdTasks, {})] }),
      resources,
      jsx(LbdUpdatesSlot, { children: calOn ? jsx(LbdCalendar, {}) : rwOn ? jsx(RecycledPane, {}) : [rightHead, rightBody, help] })
    ] }) })] })
  ] });
}

Object.assign(RSV, { SupportDashboard });
