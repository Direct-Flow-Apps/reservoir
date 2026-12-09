// sinajee-Support-2026.12.08-v2
// log sinajee-Support-2026.12.08-v2: Recycled Water is one card per address, chevron to its own screen with BPC, consent, house connect and the three stages (task number, status, inspection)
// Support: administration dashboard (Tayler only for now)
import React, { useEffect, useState, Fragment } from "react";
import { ACCESS, ALLER_FONT, DANGER_RED, RXD, RXD_GAP, RXD_SHADOW, RxDCard, RxDPage, RxDTpNote, RxDTpTile, inputStyle, fmtDMY, parseISO, jsx, jsxs, profileApi, useDesktop } from "./sinajee-Core.jsx";
import { ChevronRight as L_ChevronRight } from "lucide-react";
import { RSV } from "./sinajee-Core.jsx";

const STAGES = [["r1", "R1", "Undergrounds"], ["r2", "R2", "Rough In"], ["r3", "R3", "Fit Off"]];
const NP_SAMPLE = { builder: "Escape Homes", address: "12 Sample Street, Geelong VIC 3220" };
const small = { fontSize: 12, color: RXD.grey, lineHeight: 1.25, marginTop: 3, overflowWrap: "anywhere" };

// Where a property sits: the first inspection not done yet, and whether it is booked. A property is in one place at a time.
function supportPlace(j) {
  for (const [k, label] of STAGES) {
    const s = j[k] && j[k].s || "";
    if (s !== "done") return { key: s === "booked" ? "booked" : `wait${label}`, stage: k, label };
  }
  return { key: "done", stage: "", label: "" };
}

// A text box that keeps what is typed locally and saves once, when the cursor leaves it.
function SaveText({ label, value, onSave, placeholder, disabled, maxLength }) {
  const [v, setV] = useState(value || "");
  useEffect(() => { setV(value || ""); }, [value]);
  return jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 4, flex: "1 1 0", minWidth: 0, fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
    jsx("span", { style: { fontSize: 12, color: RXD.grey }, children: label }),
    jsx("input", { "aria-label": label, value: v, placeholder: placeholder || "", maxLength: maxLength || 30, disabled, onChange: (e) => setV(e.target.value), onBlur: () => { if (v.trim() !== (value || "")) onSave(v.trim()); }, style: { ...inputStyle, height: 40, fontSize: 14 } })
  ] });
}

function SupportScreen({ onBack }) {
  const wide = useDesktop();
  const [jobs, setJobs] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState(null);
  const [openId, setOpenId] = useState(null);
  const [filter, setFilter] = useState("waitR1");
  const [npOpen, setNpOpen] = useState(false);
  const [adding, setAdding] = useState({ address: "", client: "", bpc: "" });
  useEffect(() => {
    profileApi("/api/support/recycled").then((j) => { if (j && j.ok) setJobs(j.jobs); else setErr(String(j && j.error || "Support could not be read.")); }).catch((e) => setErr(String(e && e.message || "Support could not be read.")));
  }, []);
  const save = (next) => {
    const before = jobs;
    setJobs(next);
    setBusy(true);
    profileApi("/api/support/recycled", { method: "PUT", body: JSON.stringify({ jobs: next }) }).then((j) => { if (j && j.ok) setErr(""); else { setJobs(before); setErr(String(j && j.error || "That did not save.")); } }).catch((e) => { setJobs(before); setErr(String(e && e.message || "That did not save.")); }).finally(() => setBusy(false));
  };
  const setJob = (id, patch) => save(jobs.map((j) => j.id === id ? { ...j, ...patch } : j));
  const setStage = (id, k, patch) => save(jobs.map((j) => j.id === id ? { ...j, [k]: { ...j[k], ...patch } } : j));
  const addJob = () => {
    const address = adding.address.trim();
    if (!address) return;
    save([{ id: `r${Date.now().toString(36)}`, address, client: adding.client.trim(), bpc: adding.bpc.trim(), consent: "", hc: "", ref1: "", ref2: "", ug: "", r1: { s: "" }, r2: { s: "" }, r3: { s: "" } }, ...jobs]);
    setAdding({ address: "", client: "", bpc: "" });
  };
  const list = jobs || [];
  const placed = list.map((j) => ({ j, p: supportPlace(j) }));
  const count = (key) => placed.filter((x) => x.p.key === key).length;
  const open = list.length - count("done");
  const widget = (title, n, dark, onClick, sub) => jsxs("button", { type: "button", onClick, disabled: !onClick, "aria-label": `${title}, ${n}`, style: { flex: "1 1 0", minWidth: 0, minHeight: 150, margin: 0, padding: 16, boxSizing: "border-box", borderRadius: 7, border: 0, cursor: onClick ? "pointer" : "default", textAlign: "left", display: "flex", flexDirection: "column", justifyContent: "space-between", backgroundColor: dark ? RXD.ink : RXD.white, color: dark ? RXD.white : RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, boxShadow: RXD_SHADOW }, children: [
    jsx("div", { style: { fontSize: 13, letterSpacing: "0.04em", color: dark ? RXD.pale : RXD.grey }, children: title }),
    jsxs("div", { children: [
      jsx("div", { style: { fontSize: 64, lineHeight: 1, letterSpacing: "-0.04em", color: n > 0 ? RXD.orange : dark ? RXD.pale : RXD.grey }, children: jobs ? n : "" }),
      sub ? jsx("div", { style: { fontSize: 12, color: dark ? RXD.pale : RXD.grey, marginTop: 4 }, children: sub }) : null
    ] })
  ] }, title);
  const chip = (on, label, onClick) => jsx("button", { type: "button", onClick, "aria-pressed": on, style: { height: 34, borderRadius: 7, border: 0, padding: "0 14px", margin: 0, backgroundColor: on ? RXD.orange : RXD.pale, color: on ? RXD.white : RXD.ink, fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 13, cursor: "pointer" }, children: label }, label);
  const field = { ...inputStyle, flex: "1 1 0", minWidth: 0 };

  const openJob = openId ? list.find((x) => x.id === openId) : null;
  if (view === "recycled" && openJob) {
    const j = openJob;
    const stageCard = ([k, label, name]) => {
      const st = j[k] || { s: "" };
      return jsxs(RxDCard, { label: `${label} ${name}`, headline: `${name} *Job*`, children: [
        jsxs("div", { style: { display: "flex", gap: 8, flexWrap: wide ? "nowrap" : "wrap" }, children: [
          jsx(SaveText, { label: "AroFlo task number", value: st.t, disabled: busy, onSave: (v) => setStage(j.id, k, { t: v }) }),
          jsx(SaveText, { label: "AroFlo status", value: st.st, disabled: busy, maxLength: 60, onSave: (v) => setStage(j.id, k, { st: v }) })
        ] }),
        jsxs("div", { style: { display: "flex", gap: 8, marginTop: 10, flexWrap: wide ? "nowrap" : "wrap" }, children: [
          jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 4, flex: "1 1 0", minWidth: 0, fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
            jsx("span", { style: { fontSize: 12, color: RXD.grey }, children: `${label} inspection` }),
            jsxs("select", { "aria-label": `${label} inspection`, value: st.s || "", disabled: busy, onChange: (e) => setStage(j.id, k, { s: e.target.value, d: e.target.value === "booked" ? st.d || "" : "" }), style: { ...inputStyle, height: 40, fontSize: 14, color: st.s === "done" ? RXD.ink : st.s === "booked" ? RXD.orange : RXD.grey }, children: [
              jsx("option", { value: "", children: "Not Booked" }),
              jsx("option", { value: "booked", children: "Booked" }),
              jsx("option", { value: "done", children: "Done" })
            ] })
          ] }),
          st.s === "booked" ? jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 4, flex: "1 1 0", minWidth: 0, fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
            jsx("span", { style: { fontSize: 12, color: RXD.grey }, children: "Booked for" }),
            jsx("input", { type: "date", "aria-label": `${label} booked date`, value: st.d || "", disabled: busy, onClick: (e) => { try { e.currentTarget.showPicker(); } catch (x) {} }, onChange: (e) => setStage(j.id, k, { d: e.target.value }), style: { ...inputStyle, height: 40, fontSize: 14 } })
          ] }) : null
        ] })
      ] }, k);
    };
    return jsxs(RxDPage, { onBack: () => setOpenId(null), headline: "Recycled\n*Water*", children: [
      err && jsx(RxDTpNote, { red: true, children: err }, "err"),
      jsx(RxDCard, { dark: true, noRule: true, pad: "12px 18px", children: jsx("div", { style: { fontFamily: ALLER_FONT, fontWeight: 400, WebkitFontSmoothing: "antialiased", MozOsxFontSmoothing: "grayscale", fontSize: 13, letterSpacing: "-0.02em", color: RXD.white, lineHeight: 1.2, overflowWrap: "anywhere" }, children: j.address }) }),
      jsxs(RxDCard, { label: "Property", headline: "The *Numbers*", children: [
        jsxs("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          jsx(SaveText, { label: "AroFlo job or project number", value: j.pn, disabled: busy, onSave: (v) => { if (!v.trim()) { setJob(j.id, { pn: "" }); return; } profileApi("/api/support/location?number=" + encodeURIComponent(v.trim())).then((r) => { if (r && r.ok && r.location) { setErr(""); setJob(j.id, { pn: v, address: r.location }); } else { setJob(j.id, { pn: v }); setErr(String(r && r.error || "AroFlo could not be read.") + (r && r.keys && r.keys.length ? " Location fields sent: " + r.keys.slice(0, 6).join("; ") : "")); } }).catch((e) => { setJob(j.id, { pn: v }); setErr(String(e && e.message || "AroFlo could not be read.")); }); } }),
          jsx(SaveText, { label: "BPC certificate number", value: j.bpc, disabled: busy, onSave: (v) => setJob(j.id, { bpc: v }) }),
          jsx(SaveText, { label: "Consent number", value: j.consent, disabled: busy, onSave: (v) => setJob(j.id, { consent: v }) })
        ] }),
        jsxs("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }, children: [
          jsx(SaveText, { label: "House connect number", value: j.hc, disabled: busy, onSave: (v) => setJob(j.id, { hc: v }) }),
          jsx(SaveText, { label: "Client", value: j.client, disabled: busy, maxLength: 80, onSave: (v) => setJob(j.id, { client: v }) })
        ] }),
        j.ug || j.ref1 || j.ref2 ? jsx("div", { style: small, children: [j.ref1, j.ref2, j.ug ? `Ugs ${fmtDMY(parseISO(j.ug))}` : ""].filter(Boolean).join(", ") }) : null
      ] }),
      ...STAGES.map(stageCard)
    ] });
  }
  if (view === "recycled") {
    const FILTERS = [["waitR1", "Waiting for R1"], ["waitR2", "Waiting for R2"], ["waitR3", "Waiting for R3"], ["booked", "Booked"], ["done", "Done"]];
    const rows = placed.filter((x) => x.p.key === filter);
    return jsxs(RxDPage, { onBack: () => setView(null), headline: "Recycled\n*Water*", children: [
      err && jsx(RxDTpNote, { red: true, children: err }, "err"),
      jsxs(RxDCard, { label: "Inspections", headline: "Where They *Sit*", children: [
        jsx("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: FILTERS.map(([k, l]) => chip(filter === k, `${l} (${count(k)})`, () => setFilter(k))) })
      ] }),
      !jobs ? jsx(RxDTpNote, { children: "Loading." }, "load") : rows.length === 0 ? jsx(RxDTpNote, { children: "Nothing here." }, "none") : null,
      ...rows.map(({ j, p }) => jsxs(RxDCard, { noRule: true, pad: "14px 18px", onClick: () => setOpenId(j.id), children: [
        jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12, fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
          jsx("div", { style: { display: "flex", gap: 4, flexShrink: 0 }, children: STAGES.map(([k, label]) => {
            const sv = (j[k] || {}).s;
            const done = sv === "done", booked = sv === "booked";
            return jsx("div", { key: k, style: { width: 30, height: 30, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, boxSizing: "border-box", border: `1px solid ${done ? "#1E9E4E" : booked ? RXD.orange : RXD.ink}`, backgroundColor: done ? "#1E9E4E" : booked ? RXD.orange : RXD.white, color: done || booked ? RXD.white : RXD.ink }, children: label });
          }) }),
          jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [
            jsx("div", { style: { fontSize: 13, letterSpacing: "-0.02em", color: RXD.ink, lineHeight: 1.15, overflowWrap: "anywhere" }, children: j.address })
          ] }),
          jsx(RxDTpTile, { Icon: L_ChevronRight, bg: RXD.ink, onClick: () => setOpenId(j.id), aria: `Open ${j.address}` })
        ] })
      ] }, j.id)),
      jsxs(RxDCard, { label: "Add", headline: "Add A *Property*", children: [
        jsxs("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          jsx("input", { "aria-label": "Property address", placeholder: "Address", maxLength: 200, value: adding.address, onChange: (e) => setAdding({ ...adding, address: e.target.value }), style: { ...field, flexBasis: "100%" } }),
          jsx("input", { "aria-label": "Client", placeholder: "Client", maxLength: 80, value: adding.client, onChange: (e) => setAdding({ ...adding, client: e.target.value }), style: field }),
          jsx("input", { "aria-label": "BPC certificate number", placeholder: "BPC certificate number", maxLength: 30, value: adding.bpc, onChange: (e) => setAdding({ ...adding, bpc: e.target.value }), style: field })
        ] }),
        jsx("button", { type: "button", onClick: addJob, disabled: busy || !adding.address.trim() || !jobs, style: { marginTop: 10, height: 40, borderRadius: 7, border: 0, padding: "0 18px", backgroundColor: RXD.orange, color: RXD.white, fontFamily: ALLER_FONT, fontSize: 14, cursor: "pointer", opacity: busy || !adding.address.trim() ? 0.5 : 1 }, children: "Add Property" })
      ] })
    ] });
  }
  if (view === "newprojects" && npOpen) {
    const folder = (label, headline, note) => jsxs(RxDCard, { label, headline, children: [jsx("div", { style: small, children: note })] }, label);
    return jsxs(RxDPage, { onBack: () => setNpOpen(false), headline: "New\n*Project*", children: [
      jsx(RxDCard, { dark: true, noRule: true, pad: "12px 18px", children: jsxs("div", { style: { fontFamily: ALLER_FONT, fontWeight: 400, fontSize: 13, letterSpacing: "-0.02em", color: RXD.pale, lineHeight: 1.2, overflowWrap: "anywhere" }, children: [NP_SAMPLE.builder, jsx("br", {}), NP_SAMPLE.address] }) }),
      folder("POs", "The *POs*", "Nothing here yet. Purchase orders with prices will be kept here."),
      folder("Documents", "The *Documents*", "Nothing here yet. Plans, colours and other documents the team can read, and the No Prices copies of each PO, will be kept here."),
      folder("Summary", "The *Summary*", "Nothing here yet. The consent to connect and the plumbing summary of the job will show here.")
    ] });
  }
  if (view === "newprojects") {
    return jsxs(RxDPage, { onBack: () => setView(null), headline: "New\n*Projects*", children: [
      jsxs(RxDCard, { noRule: true, pad: "14px 18px", onClick: () => setNpOpen(true), children: [
        jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12, fontFamily: ALLER_FONT, fontWeight: 400 }, children: [
          jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [
            jsx("div", { style: { fontSize: 12, color: RXD.grey, lineHeight: 1.25, overflowWrap: "anywhere" }, children: `${NP_SAMPLE.builder} (sample)` }),
            jsx("div", { style: { fontSize: 13, letterSpacing: "-0.02em", color: RXD.ink, lineHeight: 1.15, marginTop: 3, overflowWrap: "anywhere" }, children: NP_SAMPLE.address })
          ] }),
          jsx(RxDTpTile, { Icon: L_ChevronRight, bg: RXD.ink, onClick: () => setNpOpen(true), aria: `Open ${NP_SAMPLE.address}` })
        ] })
      ] })
    ] });
  }
  if (view === "certs") {
    return jsxs(RxDPage, { onBack: () => setView(null), headline: "Compliance\n*Certificates*", children: [
      jsxs(RxDCard, { label: "Fit Offs", headline: "To *Issue*", children: [jsx("div", { style: small, children: "Nothing here yet. Jobs will appear once a Fit Off goes to invoice." })] })
    ] });
  }
  return jsxs(RxDPage, { home: wide, headline: "Support\n*Dashboard*", children: [
    err && jsx(RxDTpNote, { red: true, children: err }, "err"),
    jsxs("div", { style: { display: "flex", gap: 8 }, children: [widget("New Projects", 1, true, () => setView("newprojects"), "to load"), widget("Recycled Water", open, false, () => setView("recycled"), "properties open"), widget("Compliance Certificates", 0, false, () => setView("certs"), "to issue")] })
  ] });
}

Object.assign(RSV, { SupportScreen });
