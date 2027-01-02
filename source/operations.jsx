// operations
// Operations dashboard: its own file, built to its own JS file (Operations-date-vN.js) that the core loads when the Operations menu item of the Little Black Dress menu is opened, the same as Finance, Workplace Culture, Boardroom and the Dashboard Template. It is a copy of the Dashboard Template made 22.12.2026, so it starts as a flat dashboard with no sub screens and no functions. Global styles come from lbd-desktop.css; styles for Operations functions only live in Operations.css. Only Core (and React) are imported. The old Operations Home Screen of the left hand menu is a different screen and is not touched.
import { useState } from "react";
import OPS_CSS from "./Operations.css";
import { useLbdLive, jsx, jsxs, CID, RSV, LbdCalendar, sxIcon, heading, lbdLeftColumn, lbdComponentPage, lbdCalendarTile, iconLibrary, parseISO, mapsHref, todayISO, publicHolidayName, loadHolidays, profileApi, lbdSubhead, lbdIco, lbdRow, polFetch, viewDocument, lbdField, lbdDialog, lbdCancelBtn, lbdSaveBtn, lbdIconBtn, lbdAlert, secretsLoad, PREVIEW_BYPASS_AUTH, arofloApi, useCheckHold, CHECK_HOLD_MS, PARTNERS_SEED, partnersLoad, partnerSave, partnerDelete } from "./Reservoir Core.jsx";

// The name of this dashboard, shown in its header bar.
const COMPONENT = "Operations";

// The first two Quick Links open the VBA360 and Teleca portals in a new browser tab. The logos are library icons (VBA, Teleca).
const SX_QUICK = [["VBA360", "VBA", "https://adfsvba360.vba.vic.gov.au/adfs/ls?wa=wsignin1.0&wtrealm=urn%3aVBAPrdPortal%3asp2016&wctx=https%3a%2f%2fvba360.vba.vic.gov.au%2fplumbing%2fcc%2f_layouts%2f15%2fAuthenticate.aspx%3fSource%3d%252Fplumbing%252Fcc%252FPages%252Fdefault%252Easpx", "VBA360"], ["Teleca", "Teleca", "https://teleca.com.au/portal/#/?_k=w1od74", "1300"]];
const TILES = [["Job Checks", iconLibrary("checklist"), "jobchecks"], ["BPC Certificates", iconLibrary("ClipboardCheck"), "bpc"], ["Material Order", iconLibrary("Package"), "order"], ["Business Partners", iconLibrary("briefcase"), "partners"], ["Supplier Accounts", iconLibrary("Suppliers"), "supplieraccounts"]];

// SUPPLIERS: the Suppliers quick link. One tile per supplier, and under them the branches of the chosen supplier. A branch opens to its address, email and phone, each a link (map, mail, call). Branch details as shown on shop.samios.net.au and the Harris branch pages.
const SUP_LIST = [
  { id: "samios", title: "Samios Plumbing Supplies", short: "Samios", Logo: iconLibrary("Samios"), branches: [
    { name: "Airport West", address: "77E Mathews Avenue, Airport West VIC 3042", email: "airportwest@samios.net.au", phone: "03 8582 1812" },
    { name: "Geelong", address: "157 Fyans Street, South Geelong VIC 3220", email: "geelong@samios.net.au", phone: "03 5278 7100" },
    { name: "Ballarat", address: "133A Learmonth Street, Ballarat VIC 3350", email: "ballarat@samios.net.au", phone: "03 4318 6324" }
  ] },
  { id: "harris", title: "Harris", short: "Harris", branches: [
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
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Suppliers", children: jsx("div", { className: "card-heading", children: heading("Suppliers", jsx(iconLibrary("Suppliers"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) }) });
  const tiles = jsx("section", { className: "surface lbd-blank-card vh-tilescard", "aria-label": "Suppliers", children: jsx("div", { className: "vh-tiles", children: SUP_LIST.map((x) => jsxs("button", { type: "button", className: "vh-tile" + (sel === x.id ? " on" : ""), "aria-pressed": sel === x.id, "aria-label": x.title, onClick: () => { setSel(x.id); setOpen(null); }, children: [x.Logo ? jsx("span", { className: "sup-logo", children: jsx(x.Logo, { size: 40 }) }) : null, jsx("span", { className: "vh-tile-sub", children: x.short })] }, x.id)) }) });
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

// BPC CERTIFICATES: the BPC Certificates function tile. One card under the header with the open AroFlo projects of one project type, each row the project name and its BPC Certificate Number. The list is read from the projects and tasks tables. The refresh buttons in the header read the tables again.
const BPC_TYPES = ["New Build: Escape", "New Build: Vest", "New Build: Levonix"];
function BpcPane() {
  const [type, setType] = useState(BPC_TYPES[0]);
  const [pickOpen, setPickOpen] = useState(false);
  const [state, setState] = useState({ phase: "", items: null, error: "", note: "" });
  const [tick, setTick] = useState({ n: 0 });
  const [mail, setMail] = useState({ phase: "", note: "" });
  const busy = !!state.phase || !!mail.phase;
  useLbdLive((live) => {
    let step = "";
    (async () => {
      try {
        const q = encodeURIComponent(type);
        step = "Loading the saved list";
        const rep = await arofloApi.suburbs([], "pt-report&type=" + q);
        if (!rep || rep.ok === false) throw new Error((rep && rep.error) || "The list did not load.");
        if (live()) setState({ phase: "", items: rep.items || [], error: "", note: "" });
      } catch (e) {
        if (live()) setState((s) => ({ phase: "", items: s.items, error: (step ? step + " failed: " : "") + String(e && e.message || e).slice(0, 300), note: "" }));
      }
    })();
  }, { deps: [tick] });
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
  const choose = (t) => { setPickOpen(false); if (t === type) return; setType(t); setState({ phase: "", items: null, error: "", note: "" }); setMail({ phase: "", note: "" }); setTick((k) => ({ n: k.n + 1 })); };
  const picker = jsxs("div", { className: "xpick", children: [
    jsxs("button", { type: "button", className: "xpickbtn", "aria-haspopup": "listbox", "aria-expanded": pickOpen, "aria-label": "Select project type", disabled: busy, onClick: () => setPickOpen((o) => !o), children: [jsx("span", { className: "sel", children: type }), sxIcon("arrow")] }),
    pickOpen ? jsx("div", { className: "xpickshield", onClick: () => setPickOpen(false) }) : null,
    pickOpen ? jsx("div", { className: "xpickmenu", role: "listbox", children: BPC_TYPES.map((t) => jsx("button", { type: "button", role: "option", "aria-selected": t === type, className: t === type ? "on" : void 0, onClick: () => choose(t), children: t }, t)) }) : null
  ] });
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "BPC Certificates", children: jsxs("div", { className: "card-heading", children: [
    heading("BPC Certificates", jsx(iconLibrary("ClipboardCheck"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })),
    jsxs("span", { className: "bpc-actions", children: [picker, jsx("button", { type: "button", className: "lbd-rhead-link", "aria-label": "Search the DFP Jobs mailbox for certificates now", disabled: busy, onClick: pullMail, children: jsx(iconLibrary("Mail"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) }), jsx("button", { type: "button", className: "lbd-rhead-link bpc-open", "aria-label": "Reload the open projects", disabled: busy, onClick: () => setTick((t) => ({ n: t.n + 1 })), children: jsx(iconLibrary("RefreshCw"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) }), jsx("button", { type: "button", className: "lbd-rhead-link bpc-closed", "aria-label": "Reload the closed projects", disabled: busy, onClick: () => setTick((t) => ({ n: t.n + 1 })), children: jsx(iconLibrary("RefreshCw"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) })] })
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

// JOB CHECKS: every scheduled job still to be checked, under the day it was scheduled, with a checkbox on each. The dashboard holds the list, so its ring and this screen always agree.
function JobChecksPane({ days, error, held, onTick }) {
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Jobs Not Checked", children: jsx("div", { className: "card-heading", children: heading("Jobs Not Checked", jsx(iconLibrary("checklist"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) }) });
  const today = todayISO();
  // The day before today is Yesterday; any other day goes by its name, so on a Monday the last business day reads Friday.
  const title = (d) => {
    const at = parseISO(d), gap = Math.round((parseISO(today) - at) / 86400000);
    return `${gap === 1 ? "Yesterday" : at.toLocaleDateString("en-AU", { weekday: "long" })} ${d.slice(8)}.${d.slice(5, 7)}.${d.slice(0, 4)}`;
  };
  const row = (day, j) => {
    const key = `${day}|${j.id}`, on = j.checked || held.includes(key);
    return jsxs("div", { className: "lbd-row", children: [
      jsxs("span", { className: "lbd-row-text", children: [jsx("span", { children: j.name }), jsx("span", { children: [j.number, j.who].filter(Boolean).join(", ") })] }),
      jsx("button", { type: "button", className: on ? "xchk on" : "xchk", role: "checkbox", "aria-checked": on, "aria-label": on ? `Mark ${j.name} not checked` : `Mark ${j.name} checked`, onClick: () => onTick(day, j), children: on ? jsx(iconLibrary("Check"), {}) : null })
    ] }, key);
  };
  const hint = days === null && !error ? "..." : error || (days && !days.length ? "No jobs to check." : "");
  const body = jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": "Scheduled jobs", children: jsxs("div", { className: "vh-scroll", children: [
    hint ? jsx("div", { className: "vh-sec", children: jsx("span", { className: "vh-hint", children: hint }) }, "hint") : null,
    ...(days || []).map((d) => jsxs("div", { className: "vh-sec", children: [lbdSubhead(iconLibrary("CalendarDays"), title(d.day)), jsx("div", { className: "lbd-rows", children: d.jobs.map((j) => row(d.day, j)) })] }, d.day))
  ] }) });
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [head, body] });
}

// MATERIAL ORDER: the DFP Material Order Form (V2.2) is its own page, shown here inside the right hand column. When the form finishes it saves the order as a PDF.
function MaterialOrderPane() {
  const head = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Material Order", children: jsx("div", { className: "card-heading", children: heading("Material Order", jsx(iconLibrary("Package"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) }) });
  const body = jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": "Material Order Form", children: jsx("iframe", { className: "ops-order-frame", src: "DFP-Material-Order-Form.html", title: "Material Order Form" }) });
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [head, body] });
}

// BUSINESS PARTNERS and SUPPLIER ACCOUNTS: the companies DFP deals with and the account details for each (website, email, phone, address, account number, username, password, notes). One pane for both lists: a partner has no kind, a supplier account has kind "supplier". The list is the seed list plus what the Worker holds, less what was removed; a change is saved to the Worker straight away.
const PARTNER_BLANK = { name: "", phone: "", website: "", address: "", account: "", username: "", password: "" };
const PARTNER_EDIT = [["name", "Name"], ["website", "Website"], ["email", "Email"], ["phone", "Phone"], ["address", "Address"], ["account", "Account Number"], ["username", "Username"], ["password", "Password", "secret"]];
const partnerSite = (w) => /^https?:/.test(w) ? w : `https://${w}`;

function PartnersPane({ supplier }) {
  const title = supplier ? "Supplier Accounts" : "Business Partners";
  const [partners, setPartners] = useState(PARTNERS_SEED);
  const [query, setQuery] = useState("");
  const [selId, setSelId] = useState(null);
  const [ed, setEd] = useState(null);
  const [adding, setAdding] = useState(null);
  const [askDel, setAskDel] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [copied, setCopied] = useState("");
  const [msg, setMsg] = useState("");
  const load = (live) => partnersLoad().then((r) => {
    if (live && !live()) return;
    const extra = (r && r.partners || []).map((x) => ({ ...x, server: true }));
    const gone = new Set(r && r.removed || []);
    setPartners((list) => [...list.filter((p) => !gone.has(p.id) && !extra.some((e) => e.id === p.id)), ...extra]);
  }).catch((e) => console.error("Partners load failed", e));
  // The passwords of the built in partners are kept as secrets; they are read in with the list.
  const loadSecrets = (live) => secretsLoad().then((m) => {
    if (live && !live()) return;
    setPartners((list) => list.map((p) => !p.server && m[`partner.${p.id}.password`] !== void 0 ? { ...p, password: m[`partner.${p.id}.password`] } : p));
  }).catch((e) => console.error("Secrets load failed", e));
  useLbdLive((live) => { if (!PREVIEW_BYPASS_AUTH) loadSecrets(live).then(() => load(live)); });
  const save = (p) => partnerSave(p).catch((e) => { console.error("Partner save failed", e); setMsg("That did not save. Try again."); load(); });
  const kindOk = (x) => (x.kind === "supplier") === !!supplier;
  const q = query.trim().toLowerCase();
  const hay = (x) => ["name", "website", "email", "phone", "address", "account", "username", "notes"].map((k) => x[k] || "").join(" ").toLowerCase();
  const list = partners.filter(kindOk).sort((a, b) => a.name.localeCompare(b.name, "en-AU", { sensitivity: "base" })).filter((x) => !q || hay(x).includes(q));
  const cur = partners.find((x) => x.id === selId && kindOk(x)) || null;
  const copy = (key, text) => { try { navigator.clipboard && navigator.clipboard.writeText(String(text)); } catch (_) {} setCopied(key); setTimeout(() => setCopied((c) => c === key ? "" : c), 1500); };
  const cp = (key, label, value) => lbdRow(label, copied === key ? "Copied" : value, value ? { onClick: () => copy(key, value), aria: "Copy" } : {});
  const back = () => { setSelId(null); setEd(null); setAskDel(false); setShowPw(false); setMsg(""); };
  const addPartner = () => {
    const p = { ...adding, name: adding.name.trim(), username: adding.username.trim(), kind: supplier ? "supplier" : "", id: "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), server: true };
    setPartners((l) => [...l, p]);
    save(p);
    setAdding(null);
  };
  const saveEdit = () => {
    const u = { ...cur, ...ed, name: ed.name.trim() };
    setPartners((l) => l.map((x) => x.id === u.id ? { ...u, server: true } : x));
    save(u);
    setEd(null);
  };
  const doDelete = () => {
    const id = cur.id;
    setAskDel(false);
    setPartners((l) => l.filter((x) => x.id !== id));
    partnerDelete(id).catch((e) => { console.error("Partner delete failed", e); load(); });
    back();
  };
  const input = (d, set, k, label, secret) => lbdField(label, jsx("input", { className: "xin", "aria-label": label, type: secret ? "password" : "text", autoComplete: "off", value: d[k] || "", onChange: (e) => set({ [k]: e.target.value }) }));
  const addOk = adding && adding.name.trim() && adding.username.trim() && adding.password.trim();
  const addDlg = adding ? lbdDialog({ title: supplier ? "New Supplier" : "New Partner", icon: iconLibrary("Plus"), body: [jsx("div", { className: "vh-form", children: [["name", "Name"], ["phone", "Phone"], ["website", "Website"], ["address", "Address"], ["account", "Account Number"], ["username", "Username"], ["password", "Password", true]].map(([k, l, sec]) => input(adding, (p) => setAdding((d) => ({ ...d, ...p })), k, l, sec)) }, "f")], onCancel: () => setAdding(null), okLabel: "Save", okOff: !addOk, onOk: addPartner }) : null;
  const head = (name, onBack, extra) => jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": name, children: jsxs("div", { className: "card-heading", children: [heading(name, jsx(iconLibrary(supplier ? "Suppliers" : "briefcase"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })), onBack ? lbdIconBtn("ChevronLeft", "Back", onBack) : extra || null] }) });

  if (cur) {
    const p = cur;
    const setD = (v) => setEd((d) => ({ ...d, ...v }));
    const rows = [
      p.website ? lbdRow("Website", p.website.replace(/^https?:\/\//, "").replace(/\/$/, ""), { onClick: () => window.open(partnerSite(p.website), "_blank", "noopener"), icon: iconLibrary("external"), aria: "Open website" }) : null,
      p.email ? cp("email", "Email", p.email) : null,
      p.phone ? lbdRow("Phone", p.phone, { onClick: () => { window.location.href = `tel:${p.phone.replace(/[^0-9+]/g, "")}`; }, icon: iconLibrary("Phone"), aria: "Call" }) : null,
      p.address ? lbdRow("Address", p.address, { onClick: () => window.open(mapsHref(p.address), "_blank", "noopener"), icon: iconLibrary("MapPin"), aria: "Open map" }) : null,
      p.account ? cp("account", "Account Number", p.account) : null,
      p.username ? cp("username", "Username", p.username) : null,
      p.password ? lbdRow("Password", showPw ? p.password : "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", { onClick: () => setShowPw((v) => !v), icon: iconLibrary(showPw ? "EyeOff" : "Eye"), aria: showPw ? "Hide password" : "Show password" }) : null,
      p.notes ? lbdRow("Notes", p.notes) : null
    ].filter(Boolean);
    const body = jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": p.name, children: jsxs("div", { className: "vh-scroll", children: [jsxs("div", { className: "vh-sec", children: [
      lbdSubhead(iconLibrary(supplier ? "Suppliers" : "briefcase"), "Account", !ed ? jsxs("span", { className: "vh-acts", children: [lbdIconBtn("PencilLine", "Edit account", () => { setMsg(""); setEd({ name: p.name, website: p.website || "", email: p.email || "", phone: p.phone || "", address: p.address || "", account: p.account || "", username: p.username || "", password: p.password || "", notes: p.notes || "" }); }), lbdIconBtn("Trash2", `Delete ${p.name}`, () => setAskDel(true))] }) : null),
      lbdAlert(msg, "vh-msg"),
      ed ? jsxs("div", { className: "vh-form", children: [
        ...PARTNER_EDIT.map(([k, l, sec]) => input(ed, setD, k, l, sec)),
        lbdField("Notes", jsx("textarea", { className: "xin xtxt", "aria-label": "Notes", value: ed.notes, onChange: (e) => setD({ notes: e.target.value }) })),
        jsxs("div", { className: "xtiles", children: [lbdCancelBtn(() => setEd(null)), lbdSaveBtn(false, "Confirm Edit", saveEdit, !ed.name.trim())] })
      ] }) : jsx("div", { className: "lbd-rows", children: rows.length ? rows : lbdRow("Details", "") })
    ] })] }) });
    const delDlg = askDel ? lbdDialog({ title: supplier ? "Delete Supplier" : "Delete Partner", icon: iconLibrary("Trash2"), lines: [`Delete ${p.name}?`, "This removes it for everyone and cannot be undone."], onCancel: () => setAskDel(false), okLabel: "Delete", onOk: doDelete }) : null;
    return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [head(p.name, back), body, delDlg] });
  }
  const searchCard = jsx("section", { className: "surface lbd-blank-card", "aria-label": `Search ${title}`, children: jsx("div", { className: "vh-form", children: lbdField(`Search ${supplier ? "Suppliers" : "Partners"}`, jsx("input", { className: "xin", "aria-label": `Search ${supplier ? "Suppliers" : "Partners"}`, value: query, onChange: (e) => setQuery(e.target.value) })) }) });
  const listCard = jsx("section", { className: "rc-body surface lbd-blank-card vh-body", "aria-label": title, children: jsx("div", { className: "vh-scroll", children: jsxs("div", { className: "vh-sec", children: [
    lbdSubhead(iconLibrary(supplier ? "Suppliers" : "briefcase"), `${title}, ${list.length}`),
    list.length ? jsx("div", { className: "lbd-rows", children: list.map((x) => jsxs("button", { type: "button", className: "lbd-row", "aria-label": `Open ${x.name}`, onClick: () => { setMsg(""); setSelId(x.id); }, children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: x.name }) }), jsx(iconLibrary("ChevronRight"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })] }, x.id)) }) : jsx("div", { className: "lbd-row-text qa-note", children: jsx("span", { children: q ? "No Matches" : "Nothing to show yet" }) })
  ] }) }) });
  return jsxs("div", { className: "dates xf xovw xovt vh-col", children: [head(title, null, lbdIconBtn("Plus", supplier ? "Add supplier" : "Add partner", () => setAdding({ ...PARTNER_BLANK }))), searchCard, listCard, addDlg] });
}

function OperationsDashboard({ nav, bell, onAvatar }) {
  const [supOn, setSupOn] = useState(false);
  const [calOn, setCalOn] = useState(false);
  const [bpcOn, setBpcOn] = useState(false);
  const [fnPane, setFnPane] = useState(null);
  const [st, setSt] = useState(null);
  useLbdLive((live) => profileApi("/api/operations/aroflo-statuses").then((r) => { if (live()) setSt(r && r.ok && r.counts ? r.counts : false); }).catch(() => { if (live()) setSt(false); }));

  const [jm, setJm] = useState(null);
  useLbdLive((live) => profileApi("/api/operations/jobs-mail").then((r) => { if (live()) setJm(r && r.ok && r.counts ? r.counts : false); }).catch(() => { if (live()) setJm(false); }), { every: 300000 });

  const [due, setDue] = useState(null);
  useLbdLive((live) => profileApi("/api/operations/bpc-due").then((r) => { if (live()) setDue(r && r.ok && r.builders ? r.builders : false); }).catch(() => { if (live()) setDue(false); }), { every: 300000 });

  const [jc, setJc] = useState(null);
  const [jcError, setJcError] = useState("");
  const { held: jcHold, hold: holdJob } = useCheckHold();
  const [jcTick, setJcTick] = useState({ n: 0 });
  useLbdLive((live) => profileApi("/api/operations/job-checks").then((r) => {
    if (!live()) return;
    if (r && r.ok && r.days) { setJc(r.days); setJcError(""); } else { setJcError((r && r.error) || "The list did not load."); }
  }).catch((e) => { if (live()) setJcError(String(e && e.message || e)); }), { every: 300000, deps: [jcTick] });
  // The box shows the new state for the checkbox hold, then the list and the ring move. A save that fails loads the list again.
  const tickJob = (day, j) => {
    const checked = !j.checked;
    const apply = () => setJc((list) => list.map((d) => d.day !== day ? d : { ...d, jobs: d.jobs.map((x) => x.id === j.id ? { ...x, checked } : x) }));
    if (checked) { holdJob(`${day}|${j.id}`); setTimeout(apply, CHECK_HOLD_MS); } else apply();
    profileApi("/api/operations/job-checks", { method: "POST", body: JSON.stringify({ day, id: j.id, checked }) }).then((r) => { if (!r || !r.ok) throw new Error(); }).catch(() => setJcTick((t) => ({ n: t.n + 1 })));
  };

  // Team availability: who is in today, from the one away list (/api/team/away) that task due dates also read. Public holidays and weekends count as in, the same as the calendar, unless the trade break is on.
  const [av, setAv] = useState(null);
  useLbdLive((live) => {
    Promise.all([loadHolidays().catch(() => {}), profileApi("/api/team/away")]).then(([, r]) => {
      if (!live()) return;
      const today = todayISO(), wk = parseISO(today).getDay(), off = wk === 0 || wk === 6 || publicHolidayName(today);
      const LABEL = { annual: "Annual Leave", personal: "Personal Leave", trade: "Trade School", break: "Trade Break" };
      const away = {};
      ((r && r.entries) || []).filter((x) => x.from <= today && today <= x.to && (!off || x.type === "break")).forEach((x) => x.names.forEach((n) => { away[n] = { type: x.type, label: LABEL[x.type], to: x.to }; }));
      setAv(away);
    }).catch(() => { if (live()) setAv(false); });
  });

  // The jobs not checked, one entry each, by how long ago they were scheduled, and the certificates due across the builders.
  const open = (jc || []).flatMap((d) => d.jobs.filter((j) => !j.checked).map(() => d.band));
  const certsDue = (due || []).reduce((t, b) => t + b.due, 0);
  const leftColumn = lbdLeftColumn({
    title: COMPONENT,
    // Job Checks and BPC Certificates carry a badge: the jobs not checked, and the certificates not yet issued.
    tiles: TILES.map(([label, Icon, id]) => [label, Icon, id, { count: id === "jobchecks" ? open.length : id === "bpc" ? certsDue : 0 }]),
    active: supOn || calOn ? null : fnPane || (bpcOn ? "bpc" : "home"),
    onPick: (id) => { setSupOn(false); setCalOn(false); setBpcOn(id === "bpc"); setFnPane(["jobchecks", "order", "partners", "supplieraccounts"].includes(id) ? id : null); },
    quick: [...SX_QUICK.map(([l, g, url, under]) => jsx("button", { type: "button", className: "tile logo" + (g === "VBA" ? " vba" : ""), "aria-label": l, title: l, onClick: () => window.open(url, "_blank", "noopener"), children: [jsx(iconLibrary(g), { size: 45 }), under ? jsx("span", { children: under }) : null] }, l)), jsxs("button", { type: "button", className: supOn ? "tile on" : "tile", "aria-current": supOn ? "page" : void 0, "aria-label": "Suppliers", onClick: () => { setCalOn(false); setFnPane(null); setBpcOn(false); setSupOn(!supOn); }, children: [jsx(iconLibrary("Suppliers"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: "Suppliers" })] }, "suppliers"), lbdCalendarTile(calOn, () => { setSupOn(false); setFnPane(null); setBpcOn(false); setCalOn(!calOn); })]
  });
  const rightHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Overview", children: jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(iconLibrary("Gauge"), { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Operations Overview" }) })] }) }) });
  const ST_ROWS = [["returnClient", "Return Trip Client"], ["returnDfp", "Return Trip DFP"], ["waitingClient", "Waiting for Client"], ["waitingDfp", "Waiting for DFP"], ["reschedule", "Reschedule Required"]];
  const JM_ROWS = [["h24", "Over 24 Hours", "chartreuse"], ["h48", "Over 48 Hours", "bumblebee"], ["h72", "Over 72 Hours", "dfp-orange"], ["w1", "Over 1 Week", "critical-red"], ["w2", "Over 2 Weeks", "critical-red"]];
  // Four cards in two rows of two, between the header and Team Availability. The top left one counts the emails still in the DFP Jobs inbox by age, the bottom left one the AroFlo statuses, the top right one the scheduled jobs not yet checked. The bottom right one is blank.
  const stCount = (k) => st === null ? "..." : st === false ? "n/a" : st[k];
  const stCard = jsxs("section", { className: "surface lbd-blank-card xoc st-card", "aria-label": "AroFlo Statuses", children: [
    jsxs("h3", { className: "xh3", children: [lbdIco(iconLibrary("ClipboardCheck")), "AroFlo Statuses"] }),
    jsx("div", { className: "xag compact-rows", children: ST_ROWS.map(([k, label]) => jsxs("div", { className: "compact-row", children: [jsx("span", { className: "finance-overview-label", children: label }), jsx("span", { className: "finance-overview-value", children: stCount(k) })] }, k)) })
  ] });
  // The bar shows how the outstanding emails spread across the ages: each segment is the emails in that age that are not yet in the next one.
  const mailBar = JM_ROWS.map(([k, , colour], i) => {
    const slice = jm ? jm[k] - (i + 1 < JM_ROWS.length ? jm[JM_ROWS[i + 1][0]] : 0) : null;
    return jsx("i", { className: slice === null ? "status-bar-empty" : "jm-" + colour, style: { flex: (slice > 0 ? slice : 1) + " 1 0" } }, k);
  });
  const mailCard = jsxs("section", { className: "surface lbd-blank-card xoc jm-card", "aria-label": "DFP Jobs Emails", children: [
    jsxs("h3", { className: "xh3", children: [lbdIco(iconLibrary("Mail")), "DFP Jobs Emails"] }),
    jsxs("div", { className: "xag compact-rows", children: [
      jsx("div", { className: "compact-row", children: jsx("div", { className: "finance-overview-status-bar", children: mailBar }) }, "bar"),
      ...JM_ROWS.map(([k, label, colour]) => jsxs("div", { className: "compact-row", children: [jsxs("span", { className: "finance-overview-label", children: [jsx(iconLibrary("DotMarker"), { className: "marker-" + colour }), label] }), jsx("span", { className: "finance-overview-value value-" + colour, children: jm === null ? "..." : jm === false ? "n/a" : jm[k] })] }, k))
    ] })
  ] });
  // The ring is the jobs not checked, coloured by how long ago they were scheduled; grey with a zero when there are none.
  const JC_BANDS = [["d1", "chartreuse"], ["d2", "bumblebee"], ["d3", "dfp-orange"], ["w1", "critical-red"], ["w2", "critical-red"]];
  let at = 0;
  const slices = JC_BANDS.map(([band, colour]) => { const n = open.filter((b) => b === band).length; if (!n) return null; const from = at; at += n / open.length * 100; return `var(--lbd-${colour}) ${from}% ${at}%`; }).filter(Boolean);
  const jcCount = jc === null ? (jcError ? "n/a" : "...") : open.length;
  const jcCard = jsxs("section", { className: "surface lbd-blank-card xoc jc-card", "aria-label": "Jobs Not Checked", children: [
    jsxs("h3", { className: "xh3", children: [lbdIco(iconLibrary("checklist")), "Jobs Not Checked"] }),
    jsx("div", { className: "jc-ring", children: jsx("div", { className: "task-ring", style: { background: slices.length ? `conic-gradient(${slices.join(",")})` : "var(--lbd-grey-d13)" }, "aria-label": `${jcCount} jobs not checked`, children: jsx("div", { children: jsx("strong", { children: jcCount }) }) }) })
  ] });
  const blankCard = jsx("section", { className: "surface lbd-blank-card xoc", "aria-label": "Blank card" });
  const cards = jsx("div", { className: "xovg", children: [mailCard, jcCard, stCard, blankCard] });
  const TA_LEFT = ["Andrew", "Tayler", "Mitch", "Andrey"], TA_RIGHT = ["Hamish", "Tyler", "Mark", "Chad"];
  // Every row is muted grey. A person who is available has a white row with a DFP orange marker.
  const taRow = (n) => { const a = av ? av[n.toLowerCase()] : null, here = !!av && !a; return jsxs("div", { className: "compact-row" + (here ? " ta-in" : ""), children: [
    jsxs("span", { className: "finance-overview-label ta-label", children: [jsx(iconLibrary("LineMarker"), { className: "marker-line" }), n] }),
    jsx("span", { className: "ta-status", children: av === null ? "..." : av === false ? "n/a" : a ? a.label : "Available" })
  ] }, n); };
  const teamCard = jsx("section", { className: "rc-body surface lbd-blank-card vh-body ta-card", "aria-label": "Team Availability", children: jsx("div", { className: "vh-scroll", children: jsxs("div", { className: "vh-sec", children: [
    lbdSubhead(iconLibrary("Users"), "Team Availability"),
    jsxs("div", { className: "ta-cols", children: [jsx("div", { className: "compact-rows", children: TA_LEFT.map(taRow) }), jsx("div", { className: "compact-rows", children: TA_RIGHT.map(taRow) })] })
  ] }) }) });
  return lbdComponentPage({
    cls: "ops", css: OPS_CSS, nav, bell, onAvatar, self: CID.ops,
    left: leftColumn,
    right: calOn ? jsx(LbdCalendar, {}) : supOn ? jsx(SuppliersPane, {}) : fnPane === "jobchecks" ? jsx(JobChecksPane, { days: jc, error: jcError, held: jcHold, onTick: tickJob }) : fnPane === "order" ? jsx(MaterialOrderPane, {}) : fnPane === "partners" ? jsx(PartnersPane, { key: "partners" }) : fnPane === "supplieraccounts" ? jsx(PartnersPane, { key: "supplieraccounts", supplier: true }) : bpcOn ? jsx(BpcPane, {}) : [rightHead, jsx("div", { className: "ops-stack", children: cards }, "stack"), teamCard]
  });
}

Object.assign(RSV, { OperationsDashboard });
