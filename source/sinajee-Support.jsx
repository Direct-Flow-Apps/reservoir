// sinajee-Support-2026.12.08-v1
// log sinajee-Support-2026.12.08-v1: Support dashboard, first draft: Recycled Water properties (R1, R2, R3 ticked by hand)
// Support: administration dashboard (Tayler only for now)
import React, { useEffect, useState, Fragment } from "react";
import { ACCESS, ALLER_FONT, DANGER_RED, RXD, RXD_GAP, RXD_SHADOW, RxDCard, RxDPage, RxDTpNote, inputStyle, fmtDMY, parseISO, jsx, jsxs, profileApi, useDesktop } from "./sinajee-Core.jsx";
import { RSV } from "./sinajee-Core.jsx";

const STAGES = [["r1", "R1", "Undergrounds"], ["r2", "R2", "Rough In"], ["r3", "R3", "Fit Off"]];
const small = { fontSize: 12, color: RXD.grey, lineHeight: 1.25, marginTop: 3, overflowWrap: "anywhere" };

// Where a property sits: the first inspection not done yet, and whether it is booked. A property is in one place at a time.
function supportPlace(j) {
  for (const [k, label] of STAGES) {
    const s = j[k] && j[k].s || "";
    if (s !== "done") return { key: s === "booked" ? "booked" : `wait${label}`, stage: k, label };
  }
  return { key: "done", stage: "", label: "" };
}

function SupportScreen({ onBack }) {
  const wide = useDesktop();
  const [jobs, setJobs] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState(null);
  const [filter, setFilter] = useState("waitR1");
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
  const setStage = (id, k, patch) => save(jobs.map((j) => j.id === id ? { ...j, [k]: { ...j[k], ...patch } } : j));
  const addJob = () => {
    const address = adding.address.trim();
    if (!address) return;
    save([{ id: `r${Date.now().toString(36)}`, address, client: adding.client.trim(), bpc: adding.bpc.trim(), ref1: "", ref2: "", ug: "", r1: { s: "" }, r2: { s: "" }, r3: { s: "" } }, ...jobs]);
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
  const stageBox = (j, [k, label, name]) => {
    const st = j[k] || { s: "" };
    return jsxs("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }, children: [
      jsx("div", { style: { fontSize: 12, color: RXD.grey }, children: `${label} ${name}` }),
      jsxs("select", { "aria-label": `${label} for ${j.address}`, value: st.s || "", disabled: busy, onChange: (e) => setStage(j.id, k, { s: e.target.value, d: e.target.value === "booked" ? st.d || "" : "" }), style: { ...inputStyle, height: 40, fontSize: 14, color: st.s === "done" ? RXD.ink : st.s === "booked" ? RXD.orange : RXD.grey }, children: [
        jsx("option", { value: "", children: "Not Booked" }),
        jsx("option", { value: "booked", children: "Booked" }),
        jsx("option", { value: "done", children: "Done" })
      ] }),
      st.s === "booked" ? jsx("input", { type: "date", "aria-label": `${label} booked date for ${j.address}`, value: st.d || "", disabled: busy, onClick: (e) => { try { e.currentTarget.showPicker(); } catch (x) {} }, onChange: (e) => setStage(j.id, k, { d: e.target.value }), style: { ...inputStyle, height: 40, fontSize: 14 } }) : null
    ] }, k);
  };
  const jobLine = (j, first) => jsx("div", { style: { borderTop: first ? 0 : `1px solid ${RXD.pale}`, fontFamily: ALLER_FONT, fontWeight: 400, padding: `${RXD_GAP}px 0` }, children: jsxs("div", { children: [
    jsx("div", { style: { fontSize: 18, letterSpacing: "-0.02em", color: RXD.ink, lineHeight: 1.15 }, children: j.address }),
    jsx("div", { style: small, children: [j.client, j.bpc ? `BPC ${j.bpc}` : "", j.ref1, j.ref2].filter(Boolean).join(", ") }),
    j.ug ? jsx("div", { style: small, children: `Ugs ${fmtDMY(parseISO(j.ug))}` }) : null,
    jsx("div", { style: { display: "flex", gap: 8, marginTop: 10, flexWrap: wide ? "nowrap" : "wrap" }, children: STAGES.map((s) => stageBox(j, s)) })
  ] }) }, j.id);
  const body = { display: "flex", flexDirection: "column", marginTop: -RXD_GAP, marginBottom: -RXD_GAP };
  if (view === "recycled") {
    const FILTERS = [["waitR1", "Waiting for R1"], ["waitR2", "Waiting for R2"], ["waitR3", "Waiting for R3"], ["booked", "Booked"], ["done", "Done"]];
    const rows = placed.filter((x) => x.p.key === filter).map((x) => x.j);
    const shown = FILTERS.find((f) => f[0] === filter)[1];
    return jsxs(RxDPage, { onBack: () => setView(null), headline: "Recycled\n*Water*", children: [
      err && jsx(RxDTpNote, { red: true, children: err }, "err"),
      jsxs(RxDCard, { label: "Inspections", headline: "Where They *Sit*", children: [
        jsx("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: FILTERS.map(([k, l]) => chip(filter === k, `${l} (${count(k)})`, () => setFilter(k))) }),
        jsx("div", { style: small, children: "Each property sits in one place at a time, by the first inspection not done yet. Booked means that inspection has a booking. Ticked by hand for now." })
      ] }),
      jsxs(RxDCard, { label: "Properties", headline: `${shown} *(${rows.length})*`, children: [
        !jobs ? jsx("div", { style: small, children: "Loading." }) : rows.length === 0 ? jsx("div", { style: small, children: "Nothing here." }) : jsx("div", { style: body, children: rows.map((j, i) => jobLine(j, i === 0)) })
      ] }),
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
  if (view === "certs") {
    return jsxs(RxDPage, { onBack: () => setView(null), headline: "Compliance\n*Certificates*", children: [
      jsxs(RxDCard, { label: "Fit Offs", headline: "To *Issue*", children: [jsx("div", { style: small, children: "Nothing here yet. Jobs will appear once a Fit Off goes to invoice." })] })
    ] });
  }
  return jsxs(RxDPage, { home: wide, headline: "Support\n*Dashboard*", children: [
    err && jsx(RxDTpNote, { red: true, children: err }, "err"),
    jsxs("div", { style: { display: "flex", gap: 8 }, children: [widget("Recycled Water", open, false, () => setView("recycled"), "properties open"), widget("Compliance Certificates", 0, true, () => setView("certs"), "to issue"), widget("Coming Soon", 0, false, null, "")] })
  ] });
}

Object.assign(RSV, { SupportScreen });
