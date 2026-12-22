// operations
// Operations dashboard: its own file, built to its own JS file (Operations-date-vN.js) that the core loads when the Operations menu item of the Little Black Dress menu is opened, the same as Finance, Workplace Culture, Business and the Dashboard Template. It is a copy of the Dashboard Template made 22.12.2026, so it starts as a flat dashboard with no sub screens and no functions. Global styles come from little-black-dress.css; styles for Operations functions only live in Operations.css. Only Core (and React) are imported. The old Operations Home Screen of the left hand menu is a different screen and is not touched.
import { useEffect, useState } from "react";
import OPS_CSS from "./Operations.css";
import { jsx, jsxs, ACCESS, CID, RSV, profileApi, LbdTasks, LbdMenuBar, LbdTopBar, LbdUpdatesSlot, LbdCalendar, LBD_BLANK_QUICK, iconLibrary } from "./sinajee-Core.jsx";

const I_Tile = iconLibrary("Square"), I_Dash = iconLibrary("LayoutDashboard");

// The name of this dashboard, shown in its header bar.
const COMPONENT = "Operations";

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const SX_RES = [["Links", "book", true], ["Forms", "checklist"], ["Support", "help"]];
// The first two Quick Links open the VBA 360 and Teleca portals in a new browser tab. The logos are library icons (VBA, Teleca).
const SX_QUICK = [["VBA 360", "VBA", "https://adfsvba360.vba.vic.gov.au/adfs/ls?wa=wsignin1.0&wtrealm=urn%3aVBAPrdPortal%3asp2016&wctx=https%3a%2f%2fvba360.vba.vic.gov.au%2fplumbing%2fcc%2f_layouts%2f15%2fAuthenticate.aspx%3fSource%3d%252Fplumbing%252Fcc%252FPages%252Fdefault%252Easpx", "VBA 360"], ["Teleca", "Teleca", "https://teleca.com.au/portal/#/?_k=w1od74", "1300"]];
const TILES = [["Dashboard", I_Dash, "home"], ["Quality", iconLibrary("checklist"), "quality"], ["Tile Two", I_Tile], ["Tile Three", I_Tile], ["Tile Four", I_Tile], ["Tile Five", I_Tile]];
const heading = (label, icon) => jsxs("div", { className: "heading-label", children: [icon, jsx("h2", { children: label })] });

// QUALITY ASSURANCE: the whole Quality tile as one pane in the right hand column. It reads and writes the same Quality data as before (/api/quality/*, filled from AroFlo, audits done in Andrew's tool): the lists of jobs, the job details, start and skip, add by job number, scores and the last sweep.
const I_Check = iconLibrary("checklist"), I_Back = iconLibrary("ChevronLeft"), I_Chev = iconLibrary("ChevronRight"), I_Plus = iconLibrary("Plus"), I_Play = iconLibrary("Play"), I_Skip = iconLibrary("SkipForward"), I_Users = iconLibrary("Users"), I_Gauge = iconLibrary("Gauge"), I_Refresh = iconLibrary("RefreshCw"), I_Briefcase = iconLibrary("briefcase"), I_Alert = iconLibrary("TriangleAlert");
const qaIco = (I) => jsx(I, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true });
const qaH = (I, t) => jsxs("h3", { className: "xh3", children: [qaIco(I), t] });
const qaDmy = (iso) => { const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}.${m[2]}.${m[1]}` : ""; };
const qaStamp = (iso) => { const d = new Date(iso); if (Number.isNaN(d.getTime())) return ""; const p = new Intl.DateTimeFormat("en-AU", { timeZone: "Australia/Melbourne", day: "2-digit", month: "2-digit", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true }).formatToParts(d).reduce((o, x) => (o[x.type] = x.value, o), {}); return `${p.day}.${p.month}.${p.year} ${p.hour}:${p.minute}${String(p.dayPeriod || "").toLowerCase()}`; };
const qaPosition = () => new Promise((resolve) => { if (!navigator.geolocation) { resolve(null); return; } navigator.geolocation.getCurrentPosition((p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }), () => resolve(null), { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }); });
const QA_STAGES = ["All", "Rough In", "Fit Off", "Appliances"];
const QA_LISTS = {
  waiting: { head: "To Invoice", empty: "Nothing waiting." },
  ready: { head: "Ready To Audit", empty: "Nothing ready to audit." },
  progress: { head: "Audits In Progress", empty: "No audits in progress." },
  done: { head: "Completed", empty: "No completed audits." },
  skipped: { head: "Not Audited", empty: "No skipped jobs." },
  recheck: { head: "Awaiting Recheck", empty: "Nothing waiting for recheck." },
  rectify: { head: "Rectifications Open", empty: "No rectifications open." }
};
const QA_STAGE_LABEL = { drafting: "Audit", recheck: "Awaiting Recheck", rectify: "Rectification" };

function QualityPane() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState("");
  const [view, setView] = useState(null);
  const [flt, setFlt] = useState("All");
  const [openId, setOpenId] = useState(null);
  const [detail, setDetail] = useState(null);
  const [avatar, setAvatar] = useState("");
  const [skip, setSkip] = useState(null);
  const [num, setNum] = useState("");
  const [addErr, setAddErr] = useState("");
  const load = (fresh) => {
    setBusy("sweep");
    return profileApi("/api/quality/jobs" + (fresh ? "?refresh=1" : "")).then((j) => { if (j && j.ok) { setData(j); setErr(""); } else setErr(String(j && j.error || "Quality could not be read."))}).catch((e) => setErr(String(e && e.message || "Quality could not be read.").slice(0, 200))).then(() => setBusy(""));
  };
  useEffect(() => { load(false); }, []);
  useEffect(() => {
    setDetail(null);
    if (!openId) return void 0;
    let live = true;
    profileApi("/api/quality/detail?id=" + encodeURIComponent(openId)).then((d) => { if (live) setDetail(d && d.ok ? d : { ok: false }); }).catch(() => { if (live) setDetail({ ok: false }); });
    return () => { live = false; };
  }, [openId]);
  useEffect(() => {
    setAvatar("");
    const c = detail && detail.ok ? detail.client : "";
    if (!c) return void 0;
    let live = true;
    profileApi("/api/quality/avatar?client=" + encodeURIComponent(c)).then((a) => { if (live && a && a.ok && a.data) setAvatar(a.data); }).catch(() => {});
    return () => { live = false; };
  }, [detail]);
  const act = (path, body, id) => {
    if (busy && busy !== "sweep") return Promise.resolve();
    setBusy(id || "act");
    return profileApi(path, { method: "POST", body: JSON.stringify(body) }).then((j) => { if (!j || !j.ok) setErr(String(j && j.error || "That did not go through.")); else setErr(""); }).catch((e) => setErr(String(e && e.message || "That did not go through.").slice(0, 200))).then(() => load(false));
  };
  const start = async (job) => {
    if (busy && busy !== "sweep") return;
    setBusy(job.id);
    const pos = await qaPosition();
    setBusy("");
    act("/api/quality/start", { id: job.id, ...(pos || {}) }, job.id);
  };
  const add = () => {
    const n = num.trim().replace(/^JN/i, "");
    if (!n) return;
    setAddErr("");
    setBusy("add");
    profileApi("/api/quality/add", { method: "POST", body: JSON.stringify({ number: n }) }).then((j) => { if (j && j.ok) setNum(""); else setAddErr(String(j && j.error || "That did not go through.")); }).catch((e) => setAddErr(String(e && e.message || "That did not go through.").slice(0, 200))).then(() => load(false));
  };
  const jobs = data ? data.jobs : [];
  const by = (st) => jobs.filter((j) => j.status === st);
  const rows = {
    waiting: by("waiting"), ready: by("ready"), progress: jobs.filter((j) => j.status === "drafting" || j.status === "recheck" || j.status === "rectify"),
    done: jobs.filter((j) => j.status === "done" || j.status === "finished"), skipped: by("skipped"), recheck: by("recheck"), rectify: by("rectify")
  };
  const stageOf = (j) => { const m = String(j.name || "").match(/(rough[\s-]?in|fit[\s-]?off|appliances)\s*$/i); if (!m) return ""; const t = m[1].toLowerCase(); return t.indexOf("rough") === 0 ? "Rough In" : t.indexOf("fit") === 0 ? "Fit Off" : "Appliances"; };
  const jobTitle = (j) => `${j.name || ""} [AroFlo ${j.id}]`;
  const sweepLog = data && data.sweep && data.sweep.steps ? data.sweep : null;
  const openJob = openId ? jobs.find((x) => x.id === openId) : null;
  const headCard = (title, onBack, extra) => jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": title, children: jsxs("div", { className: "card-heading", children: [heading(title, jsx(I_Check, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })), onBack ? jsx("button", { type: "button", className: "ibtn", "aria-label": "Back", onClick: onBack, children: jsx(I_Back, { strokeWidth: 1.2, absoluteStrokeWidth: true }) }) : extra || null] }) });
  const errEl = err ? jsx("section", { className: "surface lbd-blank-card", "aria-label": "Problem", children: jsx("div", { className: "lbd-row-text", children: jsx("span", { className: "late", children: err }) }) }) : null;
  const countRow = (label, n, go) => jsxs("button", { type: "button", className: "lbd-row", "aria-label": `${label}, ${data ? n : 0}`, onClick: go, children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: label }) }), jsx("span", { className: "lbd-row-value" + (data && n > 0 ? " xtoday" : ""), children: data ? n : "" }), jsx(I_Chev, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })] }, label);
  const skipDlg = skip ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card", role: "dialog", "aria-label": "Skip Audit", children: [
    jsxs("div", { className: "heading-label", children: [jsx(I_Skip, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("h2", { children: "Skip Audit" })] }),
    jsx("p", { children: `Skip job ${skip.id}? It is recorded as Not Audited.` }),
    jsxs("div", { className: "xtiles", children: [
      jsx("button", { type: "button", className: "abtn cancel", onClick: () => setSkip(null), children: "Cancel" }),
      jsx("button", { type: "button", className: "abtn main-action", onClick: () => { const j = skip; setSkip(null); setOpenId(null); act("/api/quality/skip", { id: j.id }, j.id); }, children: "Skip" })
    ] })
  ] }) }) : null;

  if (openJob) {
    const j = openJob;
    const d = detail && detail.ok ? detail : {};
    const lab = Array.isArray(d.labour) ? d.labour : [];
    const canAct = j.status === "waiting";
    const person = (g) => jsxs("div", { className: "lbd-row", children: [
      jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: g.who }), ...g.entries.map((e, i) => jsx("span", { children: [qaDmy(e.day), e.start && e.end ? `${e.start} to ${e.end}` : "", e.hours !== null && e.hours !== undefined ? `${e.hours} hours` : ""].filter(Boolean).join(", ") }, i))] }),
      jsx("span", { className: "lbd-row-value", children: `${g.hours} hours` })
    ] }, g.who);
    return jsxs("div", { className: "dates xf xovw xovt", children: [
      headCard("Quality Assurance", () => setOpenId(null)),
      errEl,
      jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Job Details", children: [
        jsxs("div", { className: "lbd-row", children: [
          jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: jobTitle(j) }), jsx("span", { children: d.address || "" })] }),
          avatar ? jsx("img", { className: "qa-avatar", src: avatar, alt: "" }) : null
        ] }),
        canAct ? jsxs("div", { className: "xtiles qa-actions", children: [
          jsx("button", { type: "button", className: "abtn", "aria-label": `Start audit on job ${j.id}`, disabled: !!busy && busy !== "sweep", onClick: async () => { await start(j); setOpenId(null); }, children: jsx(I_Play, { strokeWidth: 1.2, absoluteStrokeWidth: true }) }),
          jsx("button", { type: "button", className: "abtn", "aria-label": `Skip job ${j.id}`, disabled: !!busy && busy !== "sweep", onClick: () => setSkip(j), children: jsx(I_Skip, { strokeWidth: 1.2, absoluteStrokeWidth: true }) })
        ] }) : null,
        qaH(I_Briefcase, "Job Details"),
        jsxs("div", { className: "lbd-rows", children: [
          jsxs("div", { className: "lbd-row", children: [jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: "Job Number" }), jsx("span", { children: d.jobNumber || j.id })] })] }),
          jsxs("div", { className: "lbd-row", children: [jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: "Task Name" }), jsx("span", { children: d.taskName || "" })] })] }),
          jsxs("div", { className: "lbd-row", children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: "Total Labour" }) }), jsx("span", { className: "lbd-row-value", children: lab.length && d.totalHours !== null && d.totalHours !== undefined ? `${d.totalHours} hours` : "" })] }),
          ...lab.map(person)
        ] })
      ] }),
      skipDlg
    ] });
  }

  if (view && QA_LISTS[view]) {
    const L = QA_LISTS[view];
    const all = rows[view];
    const shown = flt === "All" ? all : all.filter((j) => stageOf(j) === flt);
    const fcount = (f) => f === "All" ? all.length : all.filter((j) => stageOf(j) === f).length;
    return jsxs("div", { className: "dates xf xovw xovt", children: [
      headCard("Quality Assurance", () => { setView(null); setFlt("All"); }),
      errEl,
      jsxs("section", { className: "surface lbd-blank-card", "aria-label": L.head, children: [
        qaH(I_Check, L.head),
        jsx("div", { className: "qa-chips", children: QA_STAGES.map((f) => jsx("button", { type: "button", className: flt === f ? "qa-chip on" : "qa-chip", "aria-pressed": flt === f, onClick: () => setFlt(f), children: `${f} (${fcount(f)})` }, f)) }),
        shown.length === 0 ? jsx("h2", { className: "xempty", children: L.empty }) : jsx("div", { className: "lbd-rows", children: shown.map((j) => jsxs("button", { type: "button", className: "lbd-row", "aria-label": `Open job ${j.id}`, onClick: () => setOpenId(j.id), children: [
          jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: jobTitle(j) }), view === "progress" ? jsx("span", { children: QA_STAGE_LABEL[j.status] || "" }) : null].filter(Boolean) }),
          jsx(I_Chev, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })
        ] }, j.id)) })
      ] }),
      view === "waiting" ? jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Add By Job Number", children: [
        qaH(I_Plus, "Add By Job Number"),
        jsxs("div", { className: "qa-add", children: [
          jsx("input", { className: "inp", "aria-label": "AroFlo job number", inputMode: "numeric", maxLength: 20, placeholder: "AroFlo job number", value: num, onChange: (e) => setNum(e.target.value.slice(0, 20)), onKeyDown: (e) => { if (e.key === "Enter") add(); } }),
          jsx("button", { type: "button", className: "abtn", "aria-label": "Add this job", disabled: !!busy || !num.trim(), onClick: add, children: jsx(I_Plus, { strokeWidth: 1.2, absoluteStrokeWidth: true }) })
        ] }),
        addErr ? jsx("div", { className: "lbd-row-text", children: jsx("span", { className: "late", children: addErr }) }) : null
      ] }) : null
    ] });
  }

  if (view === "sweep" && sweepLog && ACCESS.developer) {
    return jsxs("div", { className: "dates xf xovw xovt", children: [
      headCard("Quality Assurance", () => setView(null)),
      jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Last Sweep", children: [
        qaH(I_Refresh, `Last Sweep ${qaStamp(sweepLog.at)}`.trim()),
        jsx("div", { className: "lbd-rows", children: sweepLog.steps.map((st, i) => jsx("div", { className: "lbd-row", children: jsx("span", { className: "lbd-row-text", children: jsx("span", { children: st }) }) }, i)) }),
        data && data.hidden ? jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: `${data.hidden} older To Invoice ${data.hidden === 1 ? "job is" : "jobs are"} kept out of the list. Add one by its job number.` }) }) : null
      ] })
    ] });
  }

  const fig = (label, value, sub, hot, go) => jsxs(go ? "button" : "div", { type: go ? "button" : void 0, className: "qa-fig", "aria-label": `${label}, ${value}`, onClick: go, children: [jsx("span", { className: "qa-fig-l", children: label }), jsx("span", { className: "qa-fig-n" + (hot ? " hot" : ""), children: value }), sub ? jsx("span", { className: "qa-fig-s", children: sub }) : null] }, label);
  const chipBtn = (label, n, go) => jsx("button", { type: "button", className: "qa-chip", "aria-label": `${label}, ${data ? n : 0}`, onClick: go, children: `${label} (${data ? n : 0})` }, label);
  const statRow = (title, sub, value, hot) => jsxs("div", { className: "lbd-row", children: [jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: title }), jsx("span", { children: sub })] }), jsx("span", { className: "lbd-row-value" + (hot ? " xtoday" : ""), children: value })] }, title);
  const board = [["1", "Mark", "90.0%", "2 audits"], ["", "Chad", "N/A", "0 audits"], ["", "Hamish", "N/A", "0 audits"], ["", "Sam", "N/A", "0 audits"]];
  return jsxs("div", { className: "dates xf xovw xovt", children: [
    headCard("Quality Assurance", null, sweepLog && ACCESS.developer ? jsx("button", { type: "button", className: "ibtn", "aria-label": "Last Sweep", onClick: () => setView("sweep"), children: jsx(I_Refresh, { strokeWidth: 1.2, absoluteStrokeWidth: true }) }) : null),
    errEl,
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Scores Overview", children: [
      qaH(I_Gauge, "Scores Overview"),
      jsxs("div", { className: "qa-figs qa-fig3", children: [
        fig("Workmanship", "90.0%", "2 completed audits"),
        fig("Cleanliness", "100.0%", "Our mess only"),
        fig("Rectifications Open", String(rows.rectify.length + rows.recheck.length), `${rows.recheck.length} ready for verification`, true)
      ] }),
      qaH(I_Briefcase, "Jobs"),
      jsx("div", { className: "qa-figs qa-fig5", children: [["New Jobs", "waiting"], ["Ready To Audit", "ready"], ["In Progress", "progress"], ["Completed", "done"], ["Not Audited", "skipped"]].map(([l, k]) => fig(l, data ? rows[k].length : 0, "", k === "ready" && rows[k].length > 0, () => setView(k))) })
    ] }),
    jsx("div", { className: "qa-cols", children: [jsxs("div", { className: "qa-colsin", children: [
      jsx("div", { className: "qa-left", children: jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Team Leaderboard", children: [
        qaH(I_Users, "Team Leaderboard"),
        jsx("div", { className: "lbd-rows", children: board.map(([r, n, sc, a]) => jsxs("div", { className: "lbd-row", children: [jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: r ? `${r}. ${n}` : n }), jsx("span", { children: a })] }), jsx("span", { className: "lbd-row-value", children: sc })] }, n)) })
      ] }) }),
      jsxs("div", { className: "qa-right", children: [
        jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Needs Attention", children: [
          qaH(I_Alert, "Needs Attention"),
          jsx("div", { className: "qa-figs qa-fig1", children: fig("Ready To Verify", rows.recheck.length, "Waste or trap loose, 2 jobs", rows.recheck.length > 0, () => setView("recheck")) })
        ] }),
        jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Rectification Jobs", children: [
          qaH(I_Refresh, "Rectification Jobs"),
          jsx("div", { className: "qa-figs qa-fig2", children: [["To Rectify", rows.rectify.length, "rectify"], ["In Progress", 0, null], ["Awaiting Site Recheck", rows.recheck.length, "recheck"], ["Verified Complete", 0, null]].map(([l, n, k]) => fig(l, n, "", false, k ? () => setView(k) : void 0)) })
        ] })
      ] })
    ] }),
  ] }),
    skipDlg
  ] });
}

function OperationsDashboard({ nav, bell, onAvatar }) {
  const title = COMPONENT;
  const [calOn, setCalOn] = useState(false);
  const [qaOn, setQaOn] = useState(false);

  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.ops });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.ops });
  const dashboardHeaderBar = jsxs("section", { className: "dashboard-header-bar", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, id]) => { const on = id === "home" ? !calOn && !qaOn : id === "quality" ? qaOn : false; return jsxs("button", { type: "button", className: on ? "tile on" : "tile", "aria-current": on ? "page" : void 0, "aria-label": label, onClick: () => { if (id === "home") { setCalOn(false); setQaOn(false); } else if (id === "quality") { setCalOn(false); setQaOn(true); } }, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label); }) });
  const quick = jsxs("section", { className: "quick-links surface lbd-blank-card", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "quick-grid", children: [...SX_QUICK.map(([l, g, url, under]) => jsx("button", { type: "button", className: "tile logo" + (g === "VBA" ? " vba" : ""), "aria-label": l, title: l, onClick: () => window.open(url, "_blank", "noopener"), children: [jsx(iconLibrary(g), { size: 45 }), under ? jsx("span", { children: under }) : null] }, l)), LBD_BLANK_QUICK[0], jsxs("button", { type: "button", className: calOn ? "tile on" : "tile", "aria-current": calOn ? "page" : void 0, "aria-label": "Calendar", onClick: () => { setQaOn(false); setCalOn(!calOn); }, children: [sxIcon("calendar"), jsx("span", { children: "Calendar" })] }, "calendar")] })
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
      jsx(LbdUpdatesSlot, { children: calOn ? jsx(LbdCalendar, {}) : qaOn ? jsx(QualityPane, {}) : [rightHead, rightBody, help] })
    ] }) })] })
  ] });
}

Object.assign(RSV, { OperationsDashboard });
