// operations
// Operations dashboard: its own file, built to its own JS file (Operations-date-vN.js) that the core loads when the Operations menu item of the Little Black Dress menu is opened, the same as Finance, Workplace Culture, Business and the Dashboard Template. It is a copy of the Dashboard Template made 22.12.2026, so it starts as a flat dashboard with no sub screens and no functions. Global styles come from little-black-dress.css; styles for Operations functions only live in Operations.css. Only Core (and React) are imported. The old Operations Home Screen of the left hand menu is a different screen and is not touched.
import { useEffect, useRef, useState } from "react";
import OPS_CSS from "./Operations.css";
import { jsx, jsxs, ACCESS, CID, RSV, profileApi, LbdTasks, LbdMenuBar, LbdTopBar, LbdUpdatesSlot, LbdCalendar, LBD_BLANK_QUICK, SamiosLogo, HarrisLogo, iconLibrary, fleetLabel, fullDriverName, preferredFull, fmtDMY, parseISO, fmtPhone, mapsHref, expiryTag, byShown, DRIVER_NONE, NOT_RECORDED, todayISO, renameFile, pickFile, docOpen, docDelete, docUpload, docSendXero, repairsList, repairAdd, contactSearch, PREVIEW_BYPASS_AUTH } from "./sinajee-Core.jsx";

const I_Tile = iconLibrary("Square"), I_Dash = iconLibrary("LayoutDashboard");

// The name of this dashboard, shown in its header bar.
const COMPONENT = "Operations";

const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });



const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const SX_RES = [["Links", "book", true], ["Forms", "checklist"], ["Support", "help"]];
// The first two Quick Links open the VBA 360 and Teleca portals in a new browser tab. The logos are library icons (VBA, Teleca).
const SX_QUICK = [["VBA 360", "VBA", "https://adfsvba360.vba.vic.gov.au/adfs/ls?wa=wsignin1.0&wtrealm=urn%3aVBAPrdPortal%3asp2016&wctx=https%3a%2f%2fvba360.vba.vic.gov.au%2fplumbing%2fcc%2f_layouts%2f15%2fAuthenticate.aspx%3fSource%3d%252Fplumbing%252Fcc%252FPages%252Fdefault%252Easpx", "VBA 360"], ["Teleca", "Teleca", "https://teleca.com.au/portal/#/?_k=w1od74", "1300"]];
const TILES = [["Dashboard", I_Dash, "home"], ["Quality", iconLibrary("checklist"), "quality"], ["Tile Two", I_Tile], ["Vehicles", iconLibrary("Car"), "vehicles"], ["Tile Four", I_Tile], ["Tile Five", I_Tile]];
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

// VEHICLES: the Vehicles tile as panes in the right hand column. The list of DFP vehicles with a search, a vehicle's details (details, registration, servicing, repairs and maintenance), the service history with its add and edit form (service document, extra documents, tax invoice to Xero) and the add repair form. It reads and writes the same fleet records and documents as the old Vehicles screens: the fleet list and its save come from the core as props, the documents and Xero contacts go through the core's document and repair calls.
const vhIco = (I) => jsx(I, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true });
const vhH = (I, t, extra) => jsxs("h3", { className: "xh3", children: [vhIco(I), t, extra || null] });
const vhFld = (label, child) => jsxs("label", { className: "input-field-label", children: [label, child] });
const vhIn = (d, set, key, label, o = {}) => vhFld(label, jsx("input", { className: "xin" + (key === "rego" ? " lbd-rego" : ""), "aria-label": label, value: d[key] || "", inputMode: o.digits ? "numeric" : void 0, onChange: (e) => set({ [key]: o.digits ? e.target.value.replace(/\D/g, "") : e.target.value }) }));
const vhDateIn = (label, value, onChange, bad) => vhFld(label, jsxs("div", { className: "xdate", children: [
  jsx("input", { className: "xin", style: bad ? { borderColor: "var(--lbd-critical-red)" } : void 0, "aria-label": label, type: "date", value: value || "", onClick: (e) => { try { e.currentTarget.showPicker && e.currentTarget.showPicker(); } catch (_) {} }, onChange: (e) => onChange(e.target.value) }),
  jsx("span", { className: "xdtxt" + (value ? "" : " ph"), children: value ? fmtDMY(parseISO(value)) : "Select Date" }),
  jsx(iconLibrary("CalendarDays"), { className: "xdico", strokeWidth: 1.4 })
] }));
const vhHead = (title, onBack, extra) => jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": title, children: jsxs("div", { className: "card-heading", children: [heading(title, jsx(iconLibrary("Car"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })), onBack ? jsx("button", { type: "button", className: "ibtn", "aria-label": "Back", onClick: onBack, children: jsx(iconLibrary("ChevronLeft"), { strokeWidth: 1.2, absoluteStrokeWidth: true }) }) : extra || null] }) });
const vhBtn = (I, label, onClick, cls) => jsx("button", { type: "button", className: "ibtn" + (cls ? " " + cls : ""), "aria-label": label, title: label, onClick, children: jsx(iconLibrary(I), { strokeWidth: 1.2, absoluteStrokeWidth: true }) });
const vhRow = (label, value, o = {}) => jsxs(o.onClick ? "button" : "div", { type: o.onClick ? "button" : void 0, className: "lbd-row", onClick: o.onClick, "aria-label": o.onClick ? `${label}${o.aria ? ", " + o.aria : ""}` : void 0, children: [
  jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: label }), o.sub ? jsx("span", { className: o.subLate ? "late" : "", children: o.sub }) : null] }),
  jsx("span", { className: "lbd-row-value vh-val" + (o.rego ? " lbd-rego" : ""), children: value || (o.blank ? "" : NOT_RECORDED) }),
  o.icon ? jsx(o.icon, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) : null
] }, label);
const vhDlg = (title, icon, body, tiles) => jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card", role: "dialog", "aria-label": title, children: [
  jsxs("div", { className: "heading-label", children: [vhIco(icon), jsx("h2", { children: title })] }),
  ...[].concat(body).map((t, i) => jsx("p", { children: t }, i)),
  jsx("div", { className: "xtiles", children: tiles })
] }) });
const vhNum = (n) => n > 0 ? `${Number(n).toLocaleString("en-AU")} km` : "";
const vhDocOpen = (d, setMsg) => { setMsg(""); if (d.itemId) docOpen(d, false).catch((e) => setMsg(e.message)); else if (d.url) window.open(d.url, "_blank", "noopener"); };

// A drop zone and file picker for one or more documents.
function VhDrop({ label, hint, many, onFiles, bad, children }) {
  const [over, setOver] = useState(false);
  return jsxs("div", { className: "vh-drop" + (over ? " over" : "") + (bad ? " bad" : ""), onDragOver: (e) => { e.preventDefault(); setOver(true); }, onDragLeave: () => setOver(false), onDrop: (e) => { e.preventDefault(); setOver(false); const fl = Array.from(e.dataTransfer.files || []); if (fl.length) onFiles(many ? fl : [fl[0]]); }, children: [
    jsxs("div", { className: "vh-drop-top", children: [jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: label }), jsx("span", { children: hint })] }), children || null, vhBtn("Upload", `Upload ${label}`, () => pickFile((f) => onFiles([f])))] })
  ] });
}

function VhFileRow({ name, onView, onRemove, onDelete }) {
  return jsxs("div", { className: "lbd-row", children: [vhIco(iconLibrary("FileText")), jsx("span", { className: "lbd-row-text", children: jsx("span", { children: name }) }), onView ? vhBtn("Eye", `View ${name}`, onView) : null, onDelete ? vhBtn("Trash2", `Delete ${name}`, onDelete) : null, onRemove ? vhBtn("X", `Remove ${name}`, onRemove) : null] });
}

function VhSwitch({ on, set }) {
  return jsxs("button", { type: "button", role: "switch", "aria-checked": on, "aria-label": "Send to Xero", className: "xswitch", onClick: () => set(!on), children: ["Send to Xero", jsx("span", { className: "xsw" + (on ? " on" : ""), children: jsx("i", {}) })] });
}

function VehicleRepairForm({ item, onBack, onSaved }) {
  const [date, setDate] = useState("");
  const [contactText, setContactText] = useState("");
  const [picked, setPicked] = useState(null);
  const [options, setOptions] = useState([]);
  const [failed, setFailed] = useState(false);
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState(null);
  const [xeroOn, setXeroOn] = useState(true);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const reqId = useRef(0);
  const contactOk = !!picked && picked.name === contactText;
  const ready = !!date && contactOk && !!file;
  useEffect(() => {
    const q = contactText.trim();
    if (q.length < 2 || (picked && picked.name === contactText)) { setOptions([]); return void 0; }
    const id = ++reqId.current;
    const timer = setTimeout(async () => {
      try { const items = await contactSearch(q); if (id === reqId.current) { setOptions(items); setFailed(false); } }
      catch (e) { if (id === reqId.current) { setOptions([]); setFailed(true); } }
    }, 250);
    return () => clearTimeout(timer);
  }, [contactText, picked]);
  const save = async () => {
    if (busy) return;
    if (!ready) { setTried(true); return; }
    setBusy(true); setMsg("");
    try {
      const pdf = await RSV.toPdf(file);
      const named = renameFile(pdf, RSV.repairFileName(date, item, picked.name, pdf));
      if (named.size > 25 * 1024 * 1024) throw new Error(`${named.name} is too large. The limit is 25 MB.`);
      let doc;
      if (PREVIEW_BYPASS_AUTH) doc = { id: `d${Date.now()}`, name: named.name, itemId: `pv-${Date.now()}`, kind: "invoice" };
      else { const up = await docUpload(item.id, named, false, "Repairs"); doc = { id: `d${Date.now()}`, name: up.name, itemId: up.id, kind: "invoice" }; }
      let sent = false, why = "";
      if (xeroOn && !PREVIEW_BYPASS_AUTH) { try { await docSendXero(doc.itemId); sent = true; } catch (e) { why = e.message || ""; } }
      else if (xeroOn) sent = true;
      await repairAdd(item.id, { date, contactId: picked.id, contactName: picked.name, notes: notes.trim(), docs: [doc] });
      onSaved(xeroOn && !sent ? `Saved, but the tax invoice could not be sent to Xero${why ? ` (${why})` : ""}.` : sent ? "Repair saved, tax invoice sent to Xero." : "Repair saved, tax invoice not sent to Xero.");
    } catch (e) { setBusy(false); setMsg(e.message || "That did not save. Try again."); }
  };
  const hint = picked && picked.name === contactText ? "Xero contact selected" : contactText.trim() && failed ? "Could not read the Xero contacts. Try again." : contactText.trim().length >= 2 && !options.length ? "No match yet. Pick a contact from the list." : "";
  return jsxs("div", { className: "dates xf xovw xovt", children: [
    vhHead(fleetLabel(item), onBack),
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Add Repair", children: [
      vhH(iconLibrary("cogs"), "Add Repair"),
      jsxs("div", { className: "vh-form", children: [
        vhDateIn("Date", date, setDate, tried && !date),
        vhFld("Contact", jsx("input", { className: "xin", style: tried && !contactOk ? { borderColor: "var(--lbd-critical-red)" } : void 0, "aria-label": "Contact", autoComplete: "off", placeholder: "Start typing a name", value: contactText, onChange: (e) => { setContactText(e.target.value); if (picked && picked.name !== e.target.value) setPicked(null); } })),
        options.length ? jsx("div", { className: "lbd-rows vh-opts", role: "listbox", "aria-label": "Xero contacts", children: options.map((o) => jsx("button", { type: "button", role: "option", className: "lbd-row", onClick: () => { setOptions([]); setPicked(o); setContactText(o.name); }, children: jsx("span", { className: "lbd-row-text", children: jsx("span", { children: o.name }) }) }, o.id)) }) : null,
        hint ? jsx("span", { className: "vh-hint", children: hint }) : null,
        vhFld("Notes", jsx("textarea", { className: "xin xtxt", "aria-label": "Notes", value: notes, onChange: (e) => setNotes(e.target.value) })),
        jsx(VhDrop, { label: RSV.REPAIR_DOC_LABEL, hint: "Drag and drop a file here", bad: tried && !file, onFiles: (fl) => setFile(fl[0]) }),
        file ? jsx(VhFileRow, { name: RSV.repairFileName(date || todayISO(), item, contactText, { name: RSV.asPdfName(file.name) }), onRemove: () => setFile(null) }) : null,
        file ? jsx(VhSwitch, { on: xeroOn, set: setXeroOn }) : null,
        msg ? jsx("span", { role: "alert", className: "late", children: msg }) : null
      ] }),
      jsxs("div", { className: "xtiles", children: [
        jsx("button", { type: "button", className: "abtn cancel", disabled: busy, onClick: onBack, children: "Cancel" }),
        jsx("button", { type: "button", className: "abtn main-action", disabled: busy, onClick: save, children: busy ? "Saving" : "Save" })
      ] })
    ] })
  ] });
}

function VehicleServiceForm({ item, entry, onBack, onChange, onDone }) {
  const editing = entry || null;
  const existingDocs = editing ? RSV.entryDocs(editing) : [];
  const existingService = existingDocs.find(RSV.isServiceDoc);
  const existingExtras = existingDocs.filter((d) => !RSV.isServiceDoc(d));
  const [date, setDate] = useState(editing ? editing.date : "");
  const [notes, setNotes] = useState(editing ? editing.notes || "" : "");
  const [nextDate, setNextDate] = useState(editing ? editing.nextDate || "" : "");
  const [nextKm, setNextKm] = useState(editing && editing.nextKm ? String(editing.nextKm) : "");
  const [svcKm, setSvcKm] = useState(editing && editing.svcKm ? String(editing.svcKm) : "");
  const [xeroOn, setXeroOn] = useState(true);
  const [tried, setTried] = useState(false);
  const [svcFile, setSvcFile] = useState(null);
  const [extras, setExtras] = useState([]);
  const [ask, setAsk] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const canDelete = !!ACCESS.business;
  const ready = !!date && Number(svcKm) > 0 && !!nextDate && Number(nextKm) > 0 && !!(svcFile || existingService);
  const shown = (file, kind) => { const n = { name: RSV.asPdfName(file.name) }; return !date ? n.name : kind === "service" ? RSV.serviceFileName(date, item, n) : RSV.extraFileName(date, n, []); };
  const save = async () => {
    if (busy) return;
    if (!ready) { setTried(true); return; }
    setMsg("");
    const id = editing && editing.id !== "legacy" ? editing.id : `s${Date.now()}`;
    let docs = ((editing && editing.docs) || []).slice();
    let url = (editing && editing.url) || "";
    const stage = [];
    setBusy(true);
    try {
      if (svcFile) { const pdf = await RSV.toPdf(svcFile); stage.push({ kind: "service", file: renameFile(pdf, RSV.serviceFileName(date, item, pdf)) }); }
      for (const f of extras) { const pdf = await RSV.toPdf(f); stage.push({ kind: "extra", file: renameFile(pdf, RSV.extraFileName(date, pdf, docs.map((d) => d.name).concat(stage.map((x) => x.file.name)))) }); }
    } catch (e) { setBusy(false); setMsg(e.message || "That file could not be converted to a PDF."); return; }
    const added = [];
    let failed = "", xeroFailed = false, xeroWhy = "", sentToXero = false;
    const hadService = stage.some((x) => x.kind === "service");
    for (const s of stage) {
      if (s.file.size > 25 * 1024 * 1024) { failed = `${s.file.name} is too large. The limit is 25 MB.`; continue; }
      try {
        let rec;
        if (PREVIEW_BYPASS_AUTH) rec = { id: `d${Date.now()}${added.length}`, name: s.file.name, url: "", kind: s.kind };
        else { const up = await docUpload(item.id, s.file, s.kind === "service"); rec = { id: `d${Date.now()}${added.length}`, name: up.name, url: "", itemId: up.id, kind: s.kind }; }
        if (s.kind === "service") {
          if (PREVIEW_BYPASS_AUTH && xeroOn) sentToXero = true;
          if (existingService) {
            if (existingService.id.endsWith("-link")) url = "";
            else if (existingService.itemId && existingService.itemId !== rec.itemId) docDelete(existingService.itemId).catch(() => {});
            docs = docs.filter((d) => d.id !== existingService.id);
          }
          if (!PREVIEW_BYPASS_AUTH && xeroOn) { try { await docSendXero(rec.itemId); sentToXero = true; } catch (e) { xeroFailed = true; xeroWhy = e.message || ""; } }
        }
        added.push(rec);
      } catch (e) { failed = e.message || "The upload did not go through. Try again."; }
    }
    setBusy(false);
    const entryNew = { id, date, url, notes: notes.trim(), nextDate, nextKm: nextKm ? Number(nextKm) : 0, svcKm: svcKm ? Number(svcKm) : 0, docs: [...added, ...docs] };
    const base = item.serviceHistory || [];
    const history = base.some((x) => x.id === id) ? base.map((x) => x.id === id ? { ...x, ...entryNew } : x) : [entryNew, ...base];
    onChange({ ...item, serviceHistory: history, lastService: history.map((x) => x.date).sort().pop() });
    onDone(failed || (xeroFailed ? `Saved, but it could not be sent to Xero${xeroWhy ? ` (${xeroWhy})` : ""}.` : ""), !failed && !xeroFailed && hadService ? (sentToXero ? "Document uploaded, tax invoice sent to Xero." : "Document uploaded, tax invoice not sent to Xero.") : "");
  };
  const askDelete = (d) => setAsk({ d });
  const doDelete = async (d) => {
    setAsk(null); setMsg("");
    try {
      if (!PREVIEW_BYPASS_AUTH && d.itemId) await docDelete(d.itemId);
      const base = item.serviceHistory || [];
      onChange({ ...item, serviceHistory: base.map((x) => x.id === editing.id ? { ...x, docs: (x.docs || []).filter((y) => y.id !== d.id), url: d.id.endsWith("-link") ? "" : x.url } : x) });
      onBack("deleted");
    } catch (e) { setMsg(e.message || "Could not delete that document. Try again."); }
  };
  return jsxs("div", { className: "dates xf xovw xovt", children: [
    vhHead(fleetLabel(item), () => onBack()),
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": editing ? "Edit Service" : "Add Service", children: [
      vhH(iconLibrary("cogs"), editing ? "Edit Service" : "Add Service"),
      jsxs("div", { className: "vh-form", children: [
        vhDateIn("Service Date", date, setDate, tried && !date),
        vhFld("Service Odometer Reading (km)", jsx("input", { className: "xin", style: tried && !(Number(svcKm) > 0) ? { borderColor: "var(--lbd-critical-red)" } : void 0, "aria-label": "Service odometer reading in kilometres", inputMode: "numeric", value: svcKm, onChange: (e) => setSvcKm(e.target.value.replace(/\D/g, "")) })),
        vhFld("Notes", jsx("textarea", { className: "xin xtxt", "aria-label": "Notes", value: notes, onChange: (e) => setNotes(e.target.value) })),
        vhDateIn("Next Service Due", nextDate, setNextDate, tried && !nextDate),
        vhFld("Next Service Odometer (km)", jsx("input", { className: "xin", style: tried && !(Number(nextKm) > 0) ? { borderColor: "var(--lbd-critical-red)" } : void 0, "aria-label": "Next service odometer in kilometres", inputMode: "numeric", value: nextKm, onChange: (e) => setNextKm(e.target.value.replace(/\D/g, "")) })),
        jsx(VhDrop, { label: RSV.SVC_DOC_LABEL, hint: "Drag and drop a file here", bad: tried && !(svcFile || existingService), onFiles: (fl) => setSvcFile(fl[0]), children: existingService ? jsxs("span", { className: "vh-acts", children: [vhBtn("Eye", `View ${existingService.name}`, () => vhDocOpen(existingService, setMsg)), canDelete && existingService.itemId ? vhBtn("Trash2", `Delete ${existingService.name}`, () => askDelete(existingService)) : null] }) : null }),
        svcFile ? jsx(VhFileRow, { name: shown(svcFile, "service"), onRemove: () => setSvcFile(null) }) : null,
        svcFile ? jsx(VhSwitch, { on: xeroOn, set: setXeroOn }) : null,
        jsx(VhDrop, { label: "Additional Documents", hint: "Drag and drop files here", many: true, onFiles: (fl) => setExtras((l) => [...l, ...fl]) }),
        existingExtras.map((d) => jsx(VhFileRow, { name: d.name, onView: () => vhDocOpen(d, setMsg), onDelete: canDelete && d.itemId ? () => askDelete(d) : void 0 }, d.id)),
        extras.map((f, i) => jsx(VhFileRow, { name: shown(f, "extra"), onRemove: () => setExtras((l) => l.filter((_, j) => j !== i)) }, `n${i}`)),
        msg ? jsx("span", { role: "alert", className: "late", children: msg }) : null
      ] }),
      jsxs("div", { className: "xtiles", children: [
        jsx("button", { type: "button", className: "abtn cancel", disabled: busy, onClick: () => onBack(), children: "Cancel" }),
        jsx("button", { type: "button", className: "abtn main-action", disabled: busy, onClick: save, children: busy ? "Saving" : "Save" })
      ] })
    ] }),
    ask ? vhDlg("Delete Document", iconLibrary("Trash2"), [`You are about to delete ${ask.d.name}.`, "This cannot be undone."], [jsx("button", { type: "button", key: "n", className: "abtn cancel", onClick: () => setAsk(null), children: "Cancel" }), jsx("button", { type: "button", key: "y", className: "abtn main-action", onClick: () => doDelete(ask.d), children: "Delete" })]) : null
  ] });
}

function VehicleService({ item, canEdit, onChange, onBack }) {
  const [form, setForm] = useState(null);
  const [openId, setOpenId] = useState(null);
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState("");
  const entries = RSV.serviceEntries(item);
  if (form) return jsx(VehicleServiceForm, { item, entry: form.entry, onChange, onBack: () => setForm(null), onDone: (m, d) => { setForm(null); setMsg(m); setDone(d); } });
  return jsxs("div", { className: "dates xf xovw xovt", children: [
    vhHead(fleetLabel(item), onBack),
    jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Service History", children: [
      vhH(iconLibrary("cogs"), "Service History", canEdit ? vhBtn("Plus", "Add service", () => { setMsg(""); setForm({ entry: null }); }) : null),
      msg ? jsx("span", { role: "alert", className: "late vh-msg", children: msg }) : null,
      entries.length ? jsx("div", { className: "lbd-rows", children: entries.map((e) => {
        const docs = RSV.entryDocs(e), svc = docs.find(RSV.isServiceDoc), others = docs.filter((d) => !RSV.isServiceDoc(d));
        const dl = fmtDMY(parseISO(e.date)), open = openId === e.id;
        return jsxs("div", { className: "vh-entry", children: [
          jsxs("div", { className: "lbd-row", children: [
            jsxs("button", { type: "button", className: "vh-entry-main", "aria-expanded": open, "aria-label": `${open ? "Collapse" : "Expand"} service ${dl}`, onClick: () => setOpenId(open ? null : e.id), children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: dl }) }), jsx(iconLibrary(open ? "ChevronDown" : "ChevronRight"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })] }),
            canEdit ? vhBtn("Pencil", `Edit service ${dl}`, () => { setMsg(""); setForm({ entry: e }); }) : null
          ] }),
          open ? jsxs("div", { className: "lbd-rows vh-sub", children: [
            vhRow("Service Odometer Reading", vhNum(e.svcKm)),
            vhRow("Notes", e.notes),
            svc ? vhRow(RSV.SVC_DOC_LABEL, "View", { onClick: () => vhDocOpen(svc, setMsg), icon: iconLibrary("Eye"), aria: "View" }) : vhRow(RSV.SVC_DOC_LABEL, ""),
            ...others.map((d) => vhRow(d.name, "View", { onClick: () => vhDocOpen(d, setMsg), icon: iconLibrary("Eye"), aria: "View" })),
            vhRow("Next Service Due", [e.nextDate ? fmtDMY(parseISO(e.nextDate)) : "", vhNum(e.nextKm)].filter(Boolean).join(" or "))
          ] }) : null
        ] }, e.id);
      }) }) : jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: "No Services Yet" }) })
    ] }),
    done ? vhDlg("Service Saved", iconLibrary("cogs"), done, [jsx("button", { type: "button", key: "g", className: "abtn main-action", onClick: () => setDone(""), children: "Got it" })]) : null
  ] });
}

const VH_FIELDS = {
  details: [["year", "Year"], ["make", "Make"], ["model", "Model"], ["colour", "Colour"], ["fuel", "Fuel", "veh"], ["body", "Body Type"]],
  reg: [["rego", "Rego"], ["expiry", "Expiry", "date"], ["serial", "Rego Serial Number"], ["vin", "VIN / Chassis"], ["engine", "Engine Number"], ["compliance", "Compliance Plate / RAV Entry Date"]],
  service: [["serviceProvider", "Service Provider"], ["servicePhone", "Phone"], ["serviceEmail", "Email"], ["serviceBooking", "Booking Link"]]
};

function VehicleRepairs({ item, reloadKey, onAdd }) {
  const [st, setSt] = useState({ status: "loading", items: [] });
  const [openId, setOpenId] = useState(null);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    let off = false;
    setSt((s) => ({ ...s, status: "loading" }));
    repairsList(item.id).then((items) => { if (!off) setSt({ status: "ok", items }); }).catch((e) => { if (!off) setSt({ status: "failed", items: [], why: e.message }); });
    return () => { off = true; };
  }, [item.id, reloadKey]);
  return jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Repairs and Maintenance", children: [
    vhH(iconLibrary("cogs"), "Repairs and Maintenance", vhBtn("Plus", "Add repair or maintenance", onAdd)),
    msg ? jsx("span", { role: "alert", className: "late vh-msg", children: msg }) : null,
    st.status === "failed" ? jsx("span", { role: "alert", className: "late vh-msg", children: st.why || "Could not read the repairs." }) : null,
    st.items.length ? jsx("div", { className: "lbd-rows", children: st.items.map((e) => {
      const open = openId === e.id, dl = fmtDMY(parseISO(e.date));
      const inv = (e.docs || []).find((d) => d.kind === "invoice") || (e.docs || [])[0];
      return jsxs("div", { className: "vh-entry", children: [
        jsxs("button", { type: "button", className: "lbd-row", "aria-expanded": open, "aria-label": `${open ? "Collapse" : "Expand"} repair ${dl}`, onClick: () => setOpenId(open ? null : e.id), children: [jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: dl }), jsx("span", { children: e.contactName })] }), jsx(iconLibrary(open ? "ChevronDown" : "ChevronRight"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })] }),
        open ? jsxs("div", { className: "lbd-rows vh-sub", children: [vhRow("Notes", e.notes), inv && inv.itemId ? vhRow(RSV.REPAIR_DOC_LABEL, "View", { onClick: () => vhDocOpen(inv, setMsg), icon: iconLibrary("Eye"), aria: "View" }) : vhRow(RSV.REPAIR_DOC_LABEL, "")] }) : null
      ] }, e.id);
    }) }) : st.status === "ok" ? jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: "No Repairs Yet" }) }) : null
  ] });
}

function VehicleDetail({ item, staff, canEdit, onChange, sub, setSub, onBack }) {
  const f = item;
  const isVehicle = f.group === "Vehicles";
  const [ed, setEd] = useState(null);
  const [repairKey, setRepairKey] = useState(0);
  const [done, setDone] = useState("");
  const [copied, setCopied] = useState("");
  const driverName = fullDriverName(f.driver, staff);
  const driverStaff = staff.find((p) => p.name === driverName);
  const garaged = driverStaff && driverStaff.address ? driverStaff.address : "";
  if (sub === "service") return jsx(VehicleService, { item: f, canEdit, onChange, onBack: () => setSub(null) });
  if (sub === "repair") return jsx(VehicleRepairForm, { item: f, onBack: () => setSub(null), onSaved: (m) => { setSub(null); setRepairKey((k) => k + 1); setDone(m); } });
  const copy = (key, text) => { try { navigator.clipboard && navigator.clipboard.writeText(String(text)); } catch (_) {} setCopied(key); setTimeout(() => setCopied((c) => c === key ? "" : c), 1500); };
  const cp = (key, label, value, rego) => vhRow(label, copied === key ? "Copied" : value, { rego: rego && copied !== key, ...(value ? { onClick: () => copy(key, value), aria: "Copy" } : {}) });
  const save = () => { const { _id, ...d } = ed; onChange({ ...f, ...d }); setEd(null); };
  const editBtn = (id, label) => canEdit && !ed ? vhBtn("Pencil", `Edit ${label}`, () => setEd({ _id: id, ...Object.fromEntries(VH_FIELDS[id].map(([k]) => [k, f[k] || ""])), ...(id === "details" && isVehicle ? { driver: driverName } : {}) })) : null;
  const tiles = jsxs("div", { className: "xtiles", children: [jsx("button", { type: "button", className: "abtn cancel", onClick: () => setEd(null), children: "Cancel" }), jsx("button", { type: "button", className: "abtn main-action", onClick: save, children: "Save" })] });
  const setD = (p) => setEd((d) => ({ ...d, ...p }));
  const fieldsFor = (id) => VH_FIELDS[id].filter((x) => x[2] !== "veh" || isVehicle).map(([k, l, t]) => t === "date" ? vhDateIn(l, ed[k], (v) => setD({ [k]: v })) : vhIn(ed, setD, k, l));
  const card = (id, I, title, view) => jsxs("div", { className: "vh-sec", "aria-label": title, children: [
    vhH(I, title, editBtn(id, title)),
    ed && ed._id === id ? jsxs("div", { className: "vh-form", children: [
      id === "details" && isVehicle ? vhFld("Assigned Driver", jsxs("select", { className: "xin", "aria-label": "Assigned driver", value: ed.driver || DRIVER_NONE, onChange: (e) => setD({ driver: e.target.value === DRIVER_NONE ? "" : e.target.value }), children: [
        ...(ed.driver && !staff.some((p) => p.name === ed.driver) ? [{ name: ed.driver }, ...staff] : staff).slice().sort(byShown).map((p) => jsx("option", { value: p.name, children: preferredFull(p.name) }, p.name)),
        jsx("option", { value: DRIVER_NONE, children: "Unassigned" }, DRIVER_NONE)
      ] })) : null,
      ...fieldsFor(id), tiles
    ] }) : jsx("div", { className: "lbd-rows", children: view })
  ] });
  const expiryNote = f.expiry ? (parseISO(f.expiry) < new Date() ? "This date has passed" : expiryTag(f.expiry)) : "";
  return jsxs("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": fleetLabel(f), children: [
    jsxs("div", { className: "vh-scroll", children: [
      card("details", iconLibrary("Car"), "Details", [
        isVehicle ? vhRow("Assigned Driver", preferredFull(driverName)) : null,
        vhRow("Year", f.year), vhRow("Make", f.make), vhRow("Model", f.model), vhRow("Colour", f.colour),
        isVehicle ? vhRow("Fuel", f.fuel) : null, vhRow("Body Type", f.body),
        garaged ? vhRow("Garaged Address", garaged, { onClick: () => window.open(mapsHref(garaged), "_blank", "noopener"), icon: iconLibrary("MapPin"), aria: "Open in maps" }) : vhRow("Garaged Address", "")
      ].filter(Boolean)),
      card("reg", iconLibrary("FileSignature"), "Registration Details", [
        cp("rego", "Rego", f.rego, true),
        vhRow("Expiry", f.expiry ? fmtDMY(parseISO(f.expiry)) : "", { sub: expiryNote, subLate: expiryNote === "This date has passed" }),
        cp("serial", "Rego Serial Number", f.serial),
        f.rego ? vhRow("Registration Check", "VicRoads", { onClick: () => { copy("rego", String(f.rego || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase()); window.open(RSV.VICROADS_REGO_CHECK, "_blank", "noopener"); }, icon: iconLibrary("external"), aria: "Open VicRoads Registration Check" }) : vhRow("Registration Check", ""),
        cp("vin", "VIN / Chassis", f.vin), cp("engine", "Engine Number", f.engine), vhRow("Compliance Plate / RAV Entry Date", f.compliance)
      ]),
      card("service", iconLibrary("cogs"), "Servicing", [
        f.serviceProvider ? vhRow("Service Provider", f.serviceProvider, { onClick: () => window.open(mapsHref(f.serviceProvider), "_blank", "noopener"), icon: iconLibrary("MapPin"), aria: "Open in maps" }) : vhRow("Service Provider", ""),
        f.serviceBooking ? vhRow("Booking", "Book a Service", { onClick: () => window.open(f.serviceBooking, "_blank", "noopener"), icon: iconLibrary("external"), aria: "Book a Service" }) : vhRow("Booking", ""),
        f.servicePhone ? vhRow("Phone", fmtPhone(f.servicePhone), { onClick: () => { window.location.href = `tel:${f.servicePhone.replace(/[^0-9+]/g, "")}`; }, icon: iconLibrary("Phone"), aria: "Call" }) : vhRow("Phone", ""),
        f.serviceEmail ? cp("semail", "Email", f.serviceEmail) : null,
        vhRow("Service History", "", { blank: true, onClick: () => setSub("service"), icon: iconLibrary("ChevronRight"), aria: "Open" })
      ].filter(Boolean)),
      canEdit ? jsx(VehicleRepairs, { item: f, reloadKey: repairKey, onAdd: () => setSub("repair") }) : null
    ] }),
    done ? vhDlg("Repair Saved", iconLibrary("cogs"), done, [jsx("button", { type: "button", key: "g", className: "abtn main-action", onClick: () => setDone(""), children: "Got it" })]) : null
  ] });
}

function VehiclesPane({ fleet, setFleet, staff, canEdit }) {
  const [sel, setSel] = useState(null);
  const [sub, setSub] = useState(null);
  // The director's car (the Volkswagen, DFP1) is not listed here.
  const directorCar = (x) => /volkswagen/i.test(String(x.make || "")) || String(x.rego || "").replace(/\s/g, "").toUpperCase() === "DFP1";
  const byRego = (a, b) => String(a.rego || "").localeCompare(String(b.rego || ""), "en", { numeric: true });
  const list = (fleet || []).filter((x) => x.group === "Vehicles" && !directorCar(x)).sort(byRego);
  const cur = list.find((x) => x.id === sel) || list[0] || null;
  const driverOf = (f) => preferredFull(fullDriverName(f.driver, staff || []));
  const firstName = (f) => String(driverOf(f) || "").split(" ")[0];
  const onChange = (u) => setFleet((all) => all.map((x) => x.id === u.id ? u : x));
  if (cur && sub) return jsx(VehicleDetail, { key: cur.id, item: cur, staff: staff || [], canEdit, onChange, sub, setSub, onBack: () => setSub(null) });
  const tiles = jsx("section", { className: "surface lbd-blank-card vh-tilescard", "aria-label": "Vehicles", children: jsx("div", { className: "vh-tiles", children: list.map((f) => jsxs("button", { type: "button", className: "vh-tile" + (cur && cur.id === f.id ? " on" : ""), "aria-pressed": !!cur && cur.id === f.id, "aria-label": fleetLabel(f), onClick: () => setSel(f.id), children: [
    jsx("span", { className: "lbd-rego", children: f.rego || NOT_RECORDED }),
    jsx("span", { className: "vh-tile-sub", children: firstName(f) || "Unassigned" })
  ] }, f.id)) }) });
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [
    vhHead("Vehicles"),
    tiles,
    cur ? jsx(VehicleDetail, { key: cur.id, item: cur, staff: staff || [], canEdit, onChange, sub, setSub }) : jsx("section", { className: "rc-body surface lbd-blank-card vh-body", children: jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: "Nothing to show yet. If this keeps happening, close the app and sign in again." }) }) })
  ] });
}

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
              vhRow("Address", b.address, { onClick: () => window.open(mapsHref(b.address), "_blank", "noopener"), aria: "Open map", icon: iconLibrary("MapPin") }),
              vhRow("Email", b.email, { onClick: () => { window.location.href = `mailto:${b.email}`; }, aria: "Send email", icon: iconLibrary("Mail") }),
              vhRow("Phone", b.phone, { onClick: () => { window.location.href = tel(b.phone); }, aria: "Call", icon: iconLibrary("Phone") })
            ] }) : null
          ] }, b.name);
        }) })
      ] })
    ] })
  ] });
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [head, tiles, body] });
}

function OperationsDashboard({ nav, bell, onAvatar, fleet, setFleet, staff, canEditFleet }) {
  const title = COMPONENT;
  const [calOn, setCalOn] = useState(false);
  const [qaOn, setQaOn] = useState(false);
  const [vhOn, setVhOn] = useState(false);
  const [supOn, setSupOn] = useState(false);

  const header = jsx(LbdTopBar, { nav, bell, onAvatar, self: CID.ops });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.ops });
  const dashboardHeaderBar = jsxs("section", { className: "dashboard-header-bar", children: [jsx("span", { className: "lbd-swoosh", "aria-hidden": "true" }), jsx("div", { children: jsx("h1", { children: title }) })] });
  const tiles = jsx("section", { className: "shortcuts", "aria-label": title, children: TILES.map(([label, Icon, id]) => { const on = id === "home" ? !calOn && !qaOn && !vhOn && !supOn : id === "quality" ? qaOn : id === "vehicles" ? vhOn : false; return jsxs("button", { type: "button", className: on ? "tile on" : "tile", "aria-current": on ? "page" : void 0, "aria-label": label, onClick: () => { if (id === "home") { setCalOn(false); setQaOn(false); setVhOn(false); setSupOn(false); } else if (id === "quality") { setCalOn(false); setVhOn(false); setSupOn(false); setQaOn(true); } else if (id === "vehicles") { setCalOn(false); setQaOn(false); setSupOn(false); setVhOn(true); } }, children: [jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label); }) });
  const quick = jsxs("section", { className: "quick-links surface lbd-blank-card", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "quick-grid", children: [...SX_QUICK.map(([l, g, url, under]) => jsx("button", { type: "button", className: "tile logo" + (g === "VBA" ? " vba" : ""), "aria-label": l, title: l, onClick: () => window.open(url, "_blank", "noopener"), children: [jsx(iconLibrary(g), { size: 45 }), under ? jsx("span", { children: under }) : null] }, l)), jsxs("button", { type: "button", className: supOn ? "tile on" : "tile", "aria-current": supOn ? "page" : void 0, "aria-label": "Suppliers", onClick: () => { setCalOn(false); setQaOn(false); setVhOn(false); setSupOn(!supOn); }, children: [jsx(iconLibrary("Truck"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: "Suppliers" })] }, "suppliers"), jsxs("button", { type: "button", className: calOn ? "tile on" : "tile", "aria-current": calOn ? "page" : void 0, "aria-label": "Calendar", onClick: () => { setQaOn(false); setVhOn(false); setSupOn(false); setCalOn(!calOn); }, children: [sxIcon("calendar"), jsx("span", { children: "Calendar" })] }, "calendar")] })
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
      jsx(LbdUpdatesSlot, { children: calOn ? jsx(LbdCalendar, {}) : qaOn ? jsx(QualityPane, {}) : supOn ? jsx(SuppliersPane, {}) : vhOn ? jsx(VehiclesPane, { fleet, setFleet, staff, canEdit: !!canEditFleet }) : [rightHead, rightBody, help] })
    ] }) })] })
  ] });
}

Object.assign(RSV, { OperationsDashboard });
