// support
// Support dashboard: its own file, built to its own JS file (Support-date-vN.js) that the core loads when the Support menu item of the Little Black Dress menu is opened, the same as Finance, Workplace Culture, Boardroom, Operations and the Dashboard Template. It is a copy of the Dashboard Template with its own name, accent and class. Its function tiles are the admin jobs split out of Operations.
import { useEffect, useState } from "react";
import SUP_CSS from "./Support.css";
import { jsx, jsxs, CID, RSV, LbdCalendar, iconLibrary, heading, lbdLeftColumn, lbdComponentPage, lbdBlankCards, lbdCalendarTile, lbdSafetyTiles, LbdPpeEditor, fmtDMY, parseISO, todayISO, profileApi, lbdSubhead, lbdIconBtn, lbdRow, lbdAlert, lbdField, lbdCancelBtn, lbdMainBtn, lbdPaneHead, preferredFull, accessApi, PREVIEW_BYPASS_AUTH } from "./Reservoir Core.jsx";

// The name of this dashboard, shown in its header bar.
const COMPONENT = "Support";

const TILES = [["New Projects", iconLibrary("FolderPlus")], ["Recycled Water", iconLibrary("Droplets"), "recycled"], ["Book Water Meter", iconLibrary("Meter")], ["Send Notice", iconLibrary("MessagesSquare"), "sendnotice"]];

// The function tiles that open a pane in the right hand column.
const PANE_TILES = ["recycled", "sendnotice"];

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
  const [openId, setOpenId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [syncing, setSyncing] = useState(false);
  useEffect(() => {
    profileApi("/api/operations/recycled").then((j) => { if (j && j.ok) setJobs(j.jobs); else setErr(String(j && j.error || "Recycled Water could not be read.")); }).catch((e) => setErr(String(e && e.message || "Recycled Water could not be read.")));
  }, []);
  // Every property is looked up by its address in the AroFlo tables the database keeps, and every field on its screen is filled from there. One property when its screen is open, or the whole list in rounds. Only the AroFlo fields are taken over, so the inspection choices made meanwhile are never lost.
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
  const list = jobs || [];
  const job = openId ? list.find((x) => x.id === openId) : null;
  const dIco = (n) => jsx(iconLibrary(n), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true });
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Recycled Water", children: jsxs("div", { className: "card-heading", children: [heading("Recycled Water", dIco("Droplets")), job ? lbdIconBtn("ChevronLeft", "Back", () => setOpenId(null)) : null] }) });
  const msg = lbdAlert(err, "vh-msg");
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

// SEND NOTICE: a short message to one team member's Reservoir notices. Opens in the right hand column.
function SendNoticePane() {
  const [people, setPeople] = useState(null);
  const [to, setTo] = useState("");
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => { accessApi.people().then((r) => setPeople(r && r.ok ? r.people.filter((p) => p.email) : []), () => setPeople([])); }, []);
  const who = people && people.find((p) => p.email === to);
  const send = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const r = PREVIEW_BYPASS_AUTH ? { ok: true } : await profileApi("/api/notices/send", { method: "POST", body: JSON.stringify({ to, message: text.trim() }) });
      if (!r || !r.ok) throw new Error("no");
      setMsg(`Sent to ${who ? preferredFull(who.name) : "them"}`); setOk(true);
      setText("");
    } catch (e) { setMsg("That did not work, try again"); setOk(false); }
    setBusy(false);
  };
  const clear = () => { setTo(""); setText(""); setMsg(""); setOk(false); };
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [
    lbdPaneHead("Send Notice", "MessagesSquare"),
    jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": "Send Notice", children: jsx("div", { className: "vh-scroll", children: jsxs("div", { className: "vh-sec", children: [
      lbdSubhead(iconLibrary("MessagesSquare"), "Message A Team Member"),
      jsxs("div", { className: "vh-form", children: [
        lbdField("Team Member", jsx("select", { className: "xin", value: to, onChange: (e) => { setTo(e.target.value); setMsg(""); setOk(false); }, children: [jsx("option", { value: "", children: people ? "Choose a person" : "Loading" }, "none"), ...(people || []).map((p) => jsx("option", { value: p.email, children: preferredFull(p.name) }, p.email))] })),
        lbdField("Message", jsx("textarea", { className: "xin xtxt", maxLength: 200, value: text, placeholder: "Short message", onChange: (e) => { setText(e.target.value); setMsg(""); setOk(false); } })),
        jsx("span", { className: "vh-msg" + (ok ? " ok" : msg ? " late" : ""), role: msg && !ok ? "alert" : void 0, children: msg || "Goes to their Reservoir Central notices" }),
        jsxs("div", { className: "xtiles", children: [lbdCancelBtn(clear, busy), lbdMainBtn(busy ? "Sending" : "Send Notice", send, busy || !to || !text.trim())] })
      ] })
    ] }) }) })
  ] });
}

function SupportDashboard({ nav, bell, onAvatar, startPane = "" }) {
  const [calOn, setCalOn] = useState(false);
  const [pane, setPane] = useState(startPane);
  const [ppeOn, setPpeOn] = useState(false);
  return lbdComponentPage({
    cls: "sup", css: SUP_CSS, nav, bell, onAvatar, self: CID.support,
    left: lbdLeftColumn({
      title: COMPONENT,
      tiles: TILES,
      active: PANE_TILES.includes(pane) ? pane : !calOn && !ppeOn ? "home" : null,
      onPick: (id) => { setCalOn(false); setPpeOn(false); setPane(PANE_TILES.includes(id) ? id : ""); },
      quick: [...lbdSafetyTiles(ppeOn, () => { setPpeOn(true); setPane(""); setCalOn(false); }), lbdCalendarTile(calOn, () => { setPane(""); setPpeOn(false); setCalOn(!calOn); })]
    }),
    right: calOn ? jsx(LbdCalendar, {}) : ppeOn ? jsx(LbdPpeEditor, {}) : pane === "recycled" ? jsx(RecycledPane, {}) : pane === "sendnotice" ? jsx(SendNoticePane, {}) : lbdBlankCards()
  });
}

Object.assign(RSV, { SupportDashboard });
