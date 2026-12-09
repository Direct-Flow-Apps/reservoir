// sinajee-Business-2026.12.09-v1
// log sinajee-Business-2026.12.09-v1: Access and Hours tiles moved from Workplace Culture to Business Home Team Requests
// log sinajee-Business-2026.12.07-v1: Labour report tile on the Business home screen, Worker w455
// Business: company, staff, partners and suppliers
import { createPortal as rxCreatePortal } from "react-dom";
import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, Fragment } from "react";
import { ArrowUpDown as L_Sort, RefreshCw as L_Refresh, ShieldAlert as L_ShieldAlert, ShieldCheck as L_ShieldCheck, LockOpen as L_LockOpen, FolderPlus as L_FolderPlus, FolderOutput as L_FolderOut, CheckCheck as L_CheckCheck, MailX as L_MailX, Folder as L_Folder, FolderOpen as L_FolderOpen, HardDrive as L_HardDrive, File as L_File, Send as L_SendPlane, Reply as L_Reply, ReplyAll as L_ReplyAll, Forward as L_Forward, FolderInput as L_FolderInput, Archive as L_Archive, ArchiveRestore as L_ArchiveRestore, Settings as L_Cog, Flag as L_Flag, Tag as L_Tag, Contact as L_Contact, Camera as L_Camera, Download as L_Download, ChevronUp as L_ChevronUp, ChevronDown as L_ChevronDown, Check as L_Check, ChevronsUpDown as L_ChevronsUpDown, ChevronsDown as L_ChevronsDown, ChevronsLeft as L_ChevronsLeft, ChevronsRight as L_ChevronsRight, ChevronsUp as L_ChevronsUp, Search as L_Search, CloudUpload as L_CloudUpload, FolderCheck as L_FolderCheck, CalendarDays as L_CalendarDays, Clock as L_Clock, Zap as L_Zap, ExternalLink as L_ExternalLink, ReceiptText as L_ReceiptText, FileText as L_FileText, ListTodo as L_ListTodo, SquarePlus as L_SquarePlus, Share2 as L_Share2, Upload as L_Upload, Volume2 as L_Volume2, Pause as L_Pause, Square as L_Stop, Play as L_Play, ChevronLeft as L_ChevronLeft, ChevronRight as L_ChevronRight, BellOff as L_BellOff, StickyNote as L_StickyNote, FlagOff as L_FlagOff, Plus as L_Plus, Paperclip as L_Paperclip, Save as L_Save, Bold as L_Bold, Link2 as L_Link2, Pencil as L_Pencil, Trash2 as L_Trash2, LogOut as L_LogOut, Menu as L_Menu, Minus as L_Minus, X as L_X, Italic as L_Italic, Underline as L_Underline, Strikethrough as L_Strike, List as L_List, ListOrdered as L_ListOrdered, IndentIncrease as L_IndentIn, IndentDecrease as L_IndentOut, Palette as L_Palette, Highlighter as L_Highlighter, AlignLeft as L_AlignL, AlignCenter as L_AlignC, AlignRight as L_AlignR, RemoveFormatting as L_ClearFmt, Sparkles as L_Sparkles, Blocks as L_Blocks, Shovel as L_Shovel, FlaskConical as L_Flask, Box as L_Box } from "lucide-react";
import { ACCESS, ALLER_FONT, ActionRow, AddressField, BUSINESS_ROW_TILES, BsCheck, BsCopy, BsEnvelope, BsEye, BsEyeSlash, BsPeopleFill, BsPlusSquare, C, CARD_HEIGHTS, CARD_RADIUS, CARD_SLOTS, CARD_TEXT, COL_12, ChevronsRight, DIALOG, DialogFrame, EditField, FONT, ICON, IconButton, InfoRow, LineHeader, MAIL_LABELS, MenuTile, NOT_RECORDED, PAGE_BODY, PEOPLE_CULTURE_TILES, ROW_LABEL, RXD, RXD_BIZ_ACCENT, RXD_GAP, RXD_SHADOW, RxDAccentCtx, RxDCard, RxDFRow, RxDGrid, RxDHead, RxDLabel, RxDPage, RxDSecretRow, RxDSplitHead, SCREEN_COL, SECRET_MASK, SIGNED_IN_AS, Search, Section, SentNote, SmallButton, SplitRow, TYPE, TopBar, ViewCard, WEIGHT, ageFrom, byShown, cardStyle, expiryTag, fmtDMY, fmtPhone, joinedCard, jsx, jsxs, mailApi, mapsHref, openCardPhoto, parseISO, pickFile, preferredFull, properCase, rowOf, staffTextRow, tenureText, trainingRow } from "./sinajee-Core.jsx";
import { RSV } from "./sinajee-Core.jsx";




var renderWorkCover = (c, common) => jsx(
  Section,
  {
    ...common,
    id: "workcover",
    title: "WorkCover",
    view: jsxs(ViewCard, { children: [
      jsx(InfoRow, { first: true, label: "Insurer", value: c.workcover.insurer }),
      jsx(InfoRow, { label: "Customer Number", value: c.workcover.customerNumber, kind: "copy" }),
      jsx(SecretRow, { label: "Password", value: c.workcover.password }),
      jsx(
        InfoRow,
        {
          label: "Website",
          value: c.workcover.website.replace(/^https?:\/\//, "").replace(/\/$/, ""),
          kind: "link",
          href: c.workcover.website
        }
      ),
      jsx(InfoRow, { label: "Contact Number", value: fmtPhone("1800136089"), kind: "call", href: "tel:1800136089" })
    ] }),
    renderEdit: (d, edit) => jsxs(Fragment, { children: [
      jsx(EditField, { label: "Insurer", value: d.insurer, onChange: (v) => edit((x) => {
        x.insurer = v;
      }) }),
      jsx(
        EditField,
        {
          label: "Customer Number",
          value: d.customerNumber,
          onChange: (v) => edit((x) => {
            x.customerNumber = v;
          })
        }
      ),
      jsx(EditField, { secret: true, label: "Password", value: d.password, onChange: (v) => edit((x) => {
        x.password = v;
      }) }),
      jsx(EditField, { label: "Website", value: d.website, onChange: (v) => edit((x) => {
        x.website = v;
      }) })
    ] })
  }
);

var renderLease = (c, common) => {
  const leaseExpired = parseISO(c.lease.expiry) < new Date();
  return jsx(
    Section,
    {
      ...common,
      id: "premises",
      title: "Lease",
      view: jsxs(ViewCard, { children: [
        jsx(InfoRow, { first: true, label: "Lease Documents", value: c.lease.documents }),
        jsx(
          InfoRow,
          {
            label: "Lease Expiry",
            value: fmtDMY(parseISO(c.lease.expiry)),
            tag: leaseExpired ? "This date has passed" : null
          }
        )
      ] }),
      renderEdit: (d, edit) => jsxs(Fragment, { children: [
        jsx(EditField, { label: "Lease Documents", value: d.documents, onChange: (v) => edit((x) => {
          x.documents = v;
        }) }),
        jsx(
          EditField,
          {
            label: "Lease Expiry",
            type: "date",
            value: d.expiry,
            onChange: (v) => edit((x) => {
              x.expiry = v;
            }),
            error: d.expiry === "" ? "Pick a date" : null
          }
        )
      ] })
    }
  );
};

function SectionScreen({ title, company, canEdit, onChange, onBack, render }) {
  const [editingId, setEditingId] = useState(null);
  const common = { company, canEdit, editingId, setEditingId, onChange, divider: true };
  return jsxs("div", { children: [
    jsx(TopBar, { title, onBack }),
    jsx(
      "div",
      {
        style: PAGE_BODY,
        children: render(company, common)
      }
    )
  ] });
}

function CompanyDetails({ company: c, onBack }) {
  const col = { display: "flex", flexDirection: "column", gap: RXD_GAP };
  const words = String(c.tradingName || "").split(" ");
  const last = words.pop();
  const head = `${words.join(" ")} *${last}*`.trim();
  return jsxs(RxDPage, { onBack, headline: "Company\n*Details*", children: [
    jsxs("section", { style: { position: "relative", overflow: "hidden", borderRadius: 7, padding: `${RXD_GAP}px 18px ${RXD_GAP}px 18px`, backgroundColor: RXD.blue, boxShadow: RXD_SHADOW, fontFamily: ALLER_FONT, boxSizing: "border-box" }, children: [
      jsx("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, bottom: 0, width: 8, backgroundColor: RXD.orange } }),
      jsxs("div", { style: { position: "relative" }, children: [
        jsx(RxDLabel, { color: RXD.pale, children: c.shortName }),
        jsx(RxDHead, { text: head, accent: RXD.orange, color: RXD.white, size: 18, style: { marginTop: 6 } }),
        jsx("div", { style: { fontSize: 36, lineHeight: 1.1, letterSpacing: "-0.04em", wordSpacing: "-0.12em", color: RXD.white, marginTop: 14 }, children: fmtPhone(c.phone) }),
        jsx("div", { style: { fontSize: 14, color: RXD.pale, marginTop: 8, lineHeight: 1.3 }, children: c.address })
      ] })
    ] }, "hero"),
    jsx(RxDCard, { label: "Company", headline: "Business *Names*", children: jsxs("div", { style: col, children: [
      jsx(RxDFRow, { first: true, label: "Legal Name", value: c.legalName, kind: "copy" }, "legal"),
      jsx(RxDFRow, { label: "Trading Name", value: c.tradingName, kind: "copy" }, "trading"),
      jsx(RxDFRow, { label: "Short Name", value: c.shortName, kind: "copy" }, "short")
    ] }) }, "names"),
    jsx(RxDCard, { label: "Company", headline: "Contact *Details*", children: jsxs("div", { style: col, children: [
      jsx(RxDFRow, { first: true, label: "Address", value: c.address, kind: "map", href: mapsHref(c.address) }, "address"),
      jsx(RxDFRow, { label: "1300 Number", value: c.phone, kind: "call", href: `tel:${String(c.phone).replace(/\s/g, "")}` }, "phone"),
      ACCESS.senior ? jsx(RxDFRow, { label: "1300 Caller ID", value: c.callerId, kind: "copy", note: c.callerNote }, "caller") : null,
      ...c.emails.map((e, n) => jsx(RxDFRow, { label: e.label, value: e.value, kind: "copy" }, "email" + n))
    ].filter(Boolean) }) }, "contact"),
    jsx(RxDCard, { label: "Company", headline: "Business *Numbers*", children: jsxs("div", { style: col, children: [
      jsx(RxDFRow, { first: true, label: "ABN", value: c.abn, kind: "copy" }, "abn"),
      jsx(RxDFRow, { label: "ACN", value: c.acn, kind: "copy" }, "acn"),
      ACCESS.business ? jsx(RxDSecretRow, { label: "Director ID", value: c.directorId }, "director") : null,
      ACCESS.senior ? jsx(RxDSecretRow, { label: "Plumbing Licence Number", value: c.licence }, "licence") : null
    ].filter(Boolean) }) }, "business")
  ] });
}

function SecretRow({ label, value, first, boldLabel = true, compact = true }) {
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);
  return jsxs(
    "div",
    {
      style: {
        ...rowOf(first),
        justifyContent: "space-between",
        gap: 8
      },
      children: [
        jsxs("div", { style: { display: "flex", flexDirection: "column", gap: compact ? 0 : 2, minWidth: 0 }, children: [
          jsx("span", { style: { ...ROW_LABEL, ...(boldLabel ? {} : { fontWeight: void 0 }) }, children: properCase(label) }),
          jsx(
            "input",
            {
              readOnly: true,
              type: "text",
              value: copied ? "Copied" : shown ? value : "\u2022".repeat(SECRET_MASK.length),
              "aria-label": `${label} value`,
              autoComplete: "off",
              onFocus: (e) => e.target.blur(),
              style: {
                border: 0,
                padding: 0,
                margin: 0,
                width: "100%",
                backgroundColor: "transparent",
                fontFamily: FONT,
                fontSize: TYPE.body,
                lineHeight: compact ? 1.2 : void 0,
                fontWeight: CARD_TEXT.weight,
                color: shown || copied ? C.text : C.orange,
                outline: "none"
              }
            }
          )
        ] }),
        jsxs("div", { style: { display: "flex", flexShrink: 0 }, children: [
          jsx(IconButton, { Icon: shown ? BsEyeSlash : BsEye, onClick: () => setShown(!shown), aria: `${shown ? "Hide" : "Show"} ${label}` }),
          jsx(IconButton, { Icon: copied ? BsCheck : BsCopy, aria: `Copy ${label}`, onClick: () => {
            try {
              navigator.clipboard && navigator.clipboard.writeText(value);
            } catch (e) {
            }
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          } })
        ] })
      ]
    }
  );
}

function staffExpiryRow(label, iso, first, up) {
  if (!iso) return jsx(InfoRow, { compact: true, first, label, value: NOT_RECORDED, ...up });
  const past = parseISO(iso) < new Date();
  return jsx(
    InfoRow,
    {
      compact: true,
      first,
      label,
      value: fmtDMY(parseISO(iso)),
      tag: past ? "This date has passed" : expiryTag(iso),
      ...up
    }
  );
}

function StaffList({ staff, onPick, onBack }) {
  const people = staff.slice().sort(byShown);
  return jsxs("div", { children: [
    jsx(TopBar, { title: "DFP Team Members", onBack }),
    jsx("div", { style: PAGE_BODY, children: people.map((p) => jsxs(
      "button",
      {
        "aria-label": `Open ${preferredFull(p.name)}`,
        onClick: () => onPick(p.name),
        style: { ...cardStyle, border: 0, flexDirection: "row", alignItems: "center", gap: 12, minHeight: CARD_HEIGHTS.single, boxSizing: "border-box", padding: "6px 16px", flexShrink: 0, fontFamily: FONT, textAlign: "left", color: C.text, width: "100%", cursor: "pointer" },
        children: [
          jsx("span", { style: { flexGrow: 1, minWidth: 0, fontSize: TYPE.body, fontWeight: CARD_TEXT.weight, lineHeight: 1.2 }, children: preferredFull(p.name) }),
          jsx(ChevronsRight, { strokeWidth: ICON.stroke, size: ICON.size, style: { flexShrink: 0 } })
        ]
      },
      p.name
    )) })
  ] });
}

function StaffMember({ person, canEdit, onChange, onBack, note }) {
  const [editingId, setEditingId] = useState(null);
  if (!person.fullView) {
    const q = person;
    const nr = (v) => v || NOT_RECORDED;
    return jsxs("div", { children: [
      jsx(TopBar, { title: q.name, onBack }),
      jsxs("div", { style: PAGE_BODY, children: [
        jsxs("div", { style: COL_12, children: [
          jsx(LineHeader, { label: "Personal Details" }),
          jsxs(ViewCard, { children: [
            q.address ? jsx(InfoRow, { compact: true, first: true, label: "Home Address", value: q.address, kind: "map", href: mapsHref(q.address) }) : jsx(InfoRow, { compact: true, first: true, label: "Home Address", value: NOT_RECORDED }),
            jsx(InfoRow, { compact: true, label: "Mobile Number", value: q.mobile ? fmtPhone(q.mobile) : NOT_RECORDED, ...q.mobile ? { kind: "call", href: `tel:${String(q.mobile).replace(/[^0-9+]/g, "")}` } : {} }),
            jsx(InfoRow, { compact: true, label: "Personal Email", value: nr(q.personalEmail), ...q.personalEmail ? { kind: "email", href: `mailto:${q.personalEmail}` } : {} })
          ] })
        ] }),
        jsxs("div", { style: COL_12, children: [
          jsx(LineHeader, { label: "Emergency Contact" }),
          jsxs(ViewCard, { children: [
            jsx(InfoRow, { compact: true, first: true, label: "Name", value: nr(q.emName) }),
            jsx(InfoRow, { compact: true, label: "Relationship", value: nr(q.emRelationship) }),
            jsx(InfoRow, { compact: true, label: "Phone Number", value: q.emMobile ? fmtPhone(q.emMobile) : NOT_RECORDED, ...q.emMobile ? { kind: "call", href: `tel:${String(q.emMobile).replace(/[^0-9+]/g, "")}` } : {} }),
            jsx(InfoRow, { compact: true, label: "Email", value: nr(q.emEmail), ...q.emEmail ? { kind: "email", href: `mailto:${q.emEmail}` } : {} })
          ] })
        ] })
      ] })
    ] });
  }
  const common = { company: person, canEdit, editingId, setEditingId, onChange, divider: true };
  const p = person;
  const up = (key, label) => {
    if (CARD_SLOTS.includes(key)) return p[`${key}Copy`] ? { onOpen: () => openCardPhoto(p[`${key}Copy`], label).catch(() => {}) } : {};
    const copyName = p[`${key}Copy`];
    const note = copyName ? `Copy on file: ${copyName}` : void 0;
    return canEdit ? { onUpload: () => pickFile((f) => onChange({ ...p, [`${key}Copy`]: f.name })), note } : { note };
  };
  return jsxs("div", { children: [
    jsx(TopBar, { title: p.name, onBack }),
    jsxs("div", { style: PAGE_BODY, children: [
      note && note !== "Saving" && jsx(SentNote, { children: note }),
      jsx(
        Section,
        {
          ...common,
          id: "staffPersonal",
          title: "Personal",
          view: jsxs(ViewCard, { children: [
            jsx(
              SplitRow,
              {
                first: true,
                cells: [
                  { key: "dob", label: "Date of Birth", value: fmtDMY(parseISO(p.dob)) },
                  { label: "Age - Years", value: String(ageFrom(p.dob)) }
                ]
              }
            ),
            jsx(InfoRow, { compact: true, label: "Job Title", value: p.title || NOT_RECORDED }),
            jsx(InfoRow, { compact: true, label: "Date Joined DFP", value: p.joined ? fmtDMY(parseISO(p.joined)) : NOT_RECORDED }),
            jsx(InfoRow, { compact: true, label: "Time with DFP", value: p.joined ? tenureText(p.joined) || NOT_RECORDED : NOT_RECORDED }),
            p.address ? jsx(InfoRow, { compact: true, label: "Address", value: p.address, kind: "map", href: mapsHref(p.address) }) : jsx(InfoRow, { compact: true, label: "Address", value: NOT_RECORDED })
          ] }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            jsx(AddressField, { label: "Address", value: d.address || "", onChange: (v) => edit((x) => {
              x.address = v;
            }) }),
            jsx(
              EditField,
              {
                label: "Date Joined DFP",
                type: "date",
                value: d.joined,
                onChange: (v) => edit((x) => {
                  x.joined = v;
                })
              }
            )
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffHours",
          title: "Leave Hours",
          view: jsx(ViewCard, { children: jsx(InfoRow, { compact: true, first: true, label: "Hours In A Working Day", value: p.dayHours ? `${p.dayHours} hrs` : "Automatic. 7.6 hrs on the plumbing award, 8 hrs for everyone else" }) }),
          renderEdit: (d, edit) => jsx(EditField, { label: "Hours In A Working Day", value: d.dayHours, onChange: (v) => edit((x) => {
            x.dayHours = v.replace(/[^0-9.]/g, "");
          }) })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffUniform",
          title: "Uniform Sizes",
          view: jsx(ViewCard, { children: jsx(
            SplitRow,
            {
              first: true,
              cells: [
                { label: "Polo", value: p.polo },
                { label: "Jumper", value: p.jumper },
                { label: "Jacket/Vest", value: p.jacket }
              ]
            }
          ) }),
          renderEdit: (d, edit) => jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }, children: [
            jsx(EditField, { label: "Polo", upper: true, value: d.polo, onChange: (v) => edit((x) => {
              x.polo = v;
            }) }),
            jsx(EditField, { label: "Jumper", upper: true, value: d.jumper, onChange: (v) => edit((x) => {
              x.jumper = v;
            }) }),
            jsx(EditField, { label: "Jacket/Vest", upper: true, value: d.jacket, onChange: (v) => edit((x) => {
              x.jacket = v;
            }) })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffNumbers",
          title: "Identification Numbers",
          view: jsxs(ViewCard, { children: [
            staffTextRow("White Card", p.whiteCard, true, true, up("whiteCard", "White Card")),
            staffTextRow("USI", p.usi),
            staffTextRow("LeavePlus", p.leavePlus)
          ] }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            jsx(EditField, { label: "White Card", upper: true, value: d.whiteCard, onChange: (v) => edit((x) => {
              x.whiteCard = v;
            }) }),
            jsx(EditField, { label: "USI", upper: true, value: d.usi, onChange: (v) => edit((x) => {
              x.usi = v;
            }) }),
            jsx(EditField, { label: "LeavePlus", upper: true, value: d.leavePlus, onChange: (v) => edit((x) => {
              x.leavePlus = v;
            }) })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffWwcc",
          title: "Working With Children",
          view: jsxs(ViewCard, { children: [
            staffTextRow("Card Number", p.wwccNo, true, true, up("wwcc", "Working With Children Card")),
            staffExpiryRow("Expiry", p.wwccExpiry)
          ] }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            jsx(EditField, { label: "Card Number", upper: true, value: d.wwccNo, onChange: (v) => edit((x) => {
              x.wwccNo = v;
            }) }),
            jsx(EditField, { label: "Expiry", type: "date", value: d.wwccExpiry, onChange: (v) => edit((x) => {
              x.wwccExpiry = v;
            }) })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffTickets",
          title: "First Aid and CPR",
          view: jsxs(ViewCard, { children: [
            staffExpiryRow("First Aid Expiry", p.firstAidExpiry, true, up("firstAid", "First Aid")),
            staffExpiryRow("CPR Expiry", p.cprExpiry, false, up("cpr", "CPR"))
          ] }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            jsx(EditField, { label: "First Aid Expiry", type: "date", value: d.firstAidExpiry, onChange: (v) => edit((x) => {
              x.firstAidExpiry = v;
            }) }),
            jsx(EditField, { label: "CPR Expiry", type: "date", value: d.cprExpiry, onChange: (v) => edit((x) => {
              x.cprExpiry = v;
            }) })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffLicences",
          title: "Licences",
          bare: true,
          view: jsxs("div", { style: COL_12, children: [
            jsxs("div", { style: joinedCard, children: [
              staffTextRow("Driver Licence Number", p.driverNo, true, true, up("driver", "Driver Licence")),
              staffExpiryRow("Driver Licence Expiry", p.driverExpiry)
            ] }),
            jsxs("div", { style: joinedCard, children: [
              staffTextRow("Truck Licence Class", p.truckClass, true, false),
              staffTextRow("Truck Licence Number", p.truckNo, false, true, up("truck", "Truck Licence")),
              staffExpiryRow("Truck Licence Expiry", p.truckExpiry)
            ] }),
            jsxs("div", { style: joinedCard, children: [
              staffTextRow("Forklift Licence Number", p.forkliftNo, true, true, up("forklift", "Forklift Licence")),
              staffExpiryRow("Forklift Expiry", p.forkliftExpiry)
            ] }),
            jsxs("div", { style: joinedCard, children: [
              staffTextRow("Excavator Licence Number", p.excavatorNo, true, true, up("excavator", "Excavator Licence")),
              staffExpiryRow("Excavator Expiry", p.excavatorExpiry)
            ] })
          ] }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            jsx(EditField, { label: "Driver Licence Number", upper: true, value: d.driverNo, onChange: (v) => edit((x) => {
              x.driverNo = v;
            }) }),
            jsx(EditField, { label: "Driver Licence Expiry", type: "date", value: d.driverExpiry, onChange: (v) => edit((x) => {
              x.driverExpiry = v;
            }) }),
            jsx(EditField, { label: "Truck Licence Class", upper: true, value: d.truckClass, onChange: (v) => edit((x) => {
              x.truckClass = v;
            }) }),
            jsx(EditField, { label: "Truck Licence Number", upper: true, value: d.truckNo, onChange: (v) => edit((x) => {
              x.truckNo = v;
            }) }),
            jsx(EditField, { label: "Truck Licence Expiry", type: "date", value: d.truckExpiry, onChange: (v) => edit((x) => {
              x.truckExpiry = v;
            }) }),
            jsx(EditField, { label: "Forklift Licence Number", upper: true, value: d.forkliftNo, onChange: (v) => edit((x) => {
              x.forkliftNo = v;
            }) }),
            jsx(EditField, { label: "Forklift Expiry", type: "date", value: d.forkliftExpiry, onChange: (v) => edit((x) => {
              x.forkliftExpiry = v;
            }) }),
            jsx(EditField, { label: "Excavator Licence Number", upper: true, value: d.excavatorNo, onChange: (v) => edit((x) => {
              x.excavatorNo = v;
            }) }),
            jsx(EditField, { label: "Excavator Expiry", type: "date", value: d.excavatorExpiry, onChange: (v) => edit((x) => {
              x.excavatorExpiry = v;
            }) })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffQuals",
          title: "Registrations",
          view: jsxs(ViewCard, { children: [
            staffTextRow("Plumbing Registration Number", p.plumbRegNo, true, true, up("plumbReg", "Plumbing Registration")),
            staffExpiryRow("Plumbing Registration Expiry", p.plumbRegExpiry)
          ] }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            jsx(EditField, { label: "Plumbing Registration Number", upper: true, value: d.plumbRegNo, onChange: (v) => edit((x) => {
              x.plumbRegNo = v;
            }) }),
            jsx(EditField, { label: "Plumbing Registration Expiry", type: "date", value: d.plumbRegExpiry, onChange: (v) => edit((x) => {
              x.plumbRegExpiry = v;
            }) })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffTraining",
          title: "Training",
          view: jsx(ViewCard, { children: p.training.length ? p.training.map((t, i) => trainingRow(t, i, i === 0, canEdit ? () => pickFile((f) => onChange({ ...p, [`train${i}Copy`]: f.name })) : void 0, p[`train${i}Copy`])) : jsx(InfoRow, { compact: true, first: true, label: "Training", value: NOT_RECORDED }) }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            d.training.map((t, i) => jsxs(
              "div",
              {
                style: { display: "flex", flexDirection: "column", gap: 10, paddingTop: i === 0 ? 0 : 14, borderTop: i === 0 ? "none" : `1px solid ${C.line}` },
                children: [
                  jsx(EditField, { label: "Training Name", aria: `Training ${i + 1} name`, value: t.name, onChange: (v) => edit((x) => {
                    x.training[i].name = v;
                  }) }),
                  jsx(EditField, { label: "Date Completed", type: "date", aria: `Training ${i + 1} date completed`, value: t.completed, onChange: (v) => edit((x) => {
                    x.training[i].completed = v;
                  }) }),
                  jsx(EditField, { label: "Expiry (If Any)", type: "date", aria: `Training ${i + 1} expiry`, value: t.expiry, onChange: (v) => edit((x) => {
                    x.training[i].expiry = v;
                  }) }),
                  d.training.length > 1 && jsx(SmallButton, { ariaLabel: `Remove training ${i + 1}`, onClick: () => edit((x) => {
                    x.training.splice(i, 1);
                  }), children: "Remove" })
                ]
              },
              i
            )),
            jsx(SmallButton, { ariaLabel: "Add another training", onClick: () => edit((x) => {
              x.training.push({ name: "", completed: "", expiry: "" });
            }), children: "Add Another Training" })
          ] })
        }
      ),
      jsx(
        Section,
        {
          ...common,
          id: "staffLinks",
          title: "Links",
          view: p.links.length ? jsx(ViewCard, { children: p.links.map((l, i) => jsx(InfoRow, { compact: true, first: i === 0, label: l.label, value: "Open", kind: "link", href: l.url }, i)) }) : jsx(ViewCard, { children: jsx(InfoRow, { compact: true, first: true, label: "Links", value: NOT_RECORDED }) }),
          renderEdit: (d, edit) => jsxs(Fragment, { children: [
            d.links.map((l, i) => jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  paddingTop: i === 0 ? 0 : 14,
                  borderTop: i === 0 ? "none" : `1px solid ${C.line}`
                },
                children: [
                  jsx(
                    EditField,
                    {
                      label: "Link Name",
                      aria: `Link ${i + 1} name`,
                      value: l.label,
                      onChange: (v) => edit((x) => {
                        x.links[i].label = v;
                      })
                    }
                  ),
                  jsx(
                    EditField,
                    {
                      label: "Link URL",
                      aria: `Link ${i + 1} URL`,
                      value: l.url,
                      onChange: (v) => edit((x) => {
                        x.links[i].url = v;
                      })
                    }
                  ),
                  d.links.length > 1 && jsx(
                    SmallButton,
                    {
                      danger: true,
                      ariaLabel: `Remove link ${i + 1}`,
                      onClick: () => edit((x) => {
                        x.links.splice(i, 1);
                      }),
                      children: "Remove"
                    }
                  )
                ]
              },
              i
            )),
            jsx(
              SmallButton,
              {
                ariaLabel: "Add another link",
                onClick: () => edit((x) => {
                  x.links.push({ label: "", url: "" });
                }),
                children: "Add Another Link"
              }
            )
          ] })
        }
      )
    ] })
  ] });
}

function NotesRow({ text, first }) {
  return jsx(InfoRow, { first, label: "Notes", value: text });
}

function ListSearch({ query, setQuery, noun }) {
  return jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, height: 48, border: `1px solid ${C.field}`, backgroundColor: C.white, padding: "0 15px", boxSizing: "border-box", borderRadius: CARD_RADIUS }, children: [
    jsx(Search, { strokeWidth: ICON.stroke, size: ICON.size, color: ICON.accent }),
    jsx("input", { value: query, onChange: (e) => setQuery(e.target.value), placeholder: `Search ${noun}`, "aria-label": `Search ${noun}`, style: { flexGrow: 1, border: 0, outline: "none", backgroundColor: "transparent", fontFamily: FONT, fontSize: TYPE.input, color: C.text } })
  ] });
}

function NewPartnerPopup({ supplier, onSave, onCancel }) {
  const [d, setD] = useState({ name: "", phone: "", website: "", address: "", account: "", username: "", password: "" });
  const set = (k) => (v) => setD((x) => ({ ...x, [k]: v }));
  const ok = d.name.trim() !== "" && d.username.trim() !== "" && d.password.trim() !== "";
  return jsx(DialogFrame, { buttons: [{ label: "Cancel", onClick: onCancel }, { label: "Save", disabled: !ok, onClick: () => onSave({ ...d, name: d.name.trim(), username: d.username.trim(), kind: supplier ? "supplier" : "" }) }], children: [
    jsx("div", { style: DIALOG.title, children: supplier ? "New Supplier" : "New Partner" }),
    jsx(EditField, { label: "Name", value: d.name, onChange: set("name") }),
    jsx(EditField, { label: "Phone", value: d.phone, onChange: set("phone") }),
    jsx(EditField, { label: "Website", value: d.website, onChange: set("website") }),
    jsx(AddressField, { label: "Address", value: d.address, onChange: set("address") }),
    jsx(EditField, { label: "Account Number", value: d.account, onChange: set("account") }),
    jsx(EditField, { label: "Username", value: d.username, onChange: set("username") }),
    jsx(EditField, { secret: true, label: "Password", value: d.password, onChange: set("password") })
  ] });
}

function PartnerList({ partners, onPick, onBack, supplier, canAdd, onAdd }) {
  const [query, setQuery] = useState("");
  const [adding, setAdding] = useState(false);
  const q = query.trim().toLowerCase();
  const shown = [...partners].filter((x) => (x.kind === "supplier") === !!supplier).sort((a, b) => a.name.localeCompare(b.name, "en-AU", { sensitivity: "base" })).filter((x) => !q || Object.values(x).filter((v) => typeof v === "string").join(" ").toLowerCase().includes(q));
  return jsxs("div", { style: SCREEN_COL, children: [
    jsx(TopBar, { title: supplier ? "Suppliers" : "Business Partners", onBack }),
    jsxs("div", { style: { padding: "16px 16px 12px", flexShrink: 0, display: "flex", gap: 10, alignItems: "center" }, children: [
      jsx("div", { style: { flexGrow: 1, minWidth: 0 }, children: jsx(ListSearch, { query, setQuery, noun: supplier ? "Suppliers" : "Partners" }) }),
      canAdd && jsx("button", { type: "button", "aria-label": supplier ? "Add supplier" : "Add partner", onClick: () => setAdding(true), style: { width: 48, height: 48, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${C.field}`, backgroundColor: C.white, borderRadius: CARD_RADIUS, padding: 0, cursor: "pointer" }, children: jsx(BsPlusSquare, { size: ICON.size }) })
    ] }),
    adding && jsx(NewPartnerPopup, { supplier: !!supplier, onCancel: () => setAdding(false), onSave: (rec) => { setAdding(false); onAdd(rec); } }),
    jsxs("div", { style: { padding: "0 16px 32px", flexGrow: 1, minHeight: 0, overflowY: "auto", overflowX: "hidden", overscrollBehaviorX: "none", touchAction: "pan-y", scrollSnapType: "y mandatory", scrollPaddingTop: 0 }, children: [q && shown.length === 0 ? jsx("div", { style: { fontFamily: FONT, fontSize: TYPE.body, color: C.text }, children: "No Matches" }) : jsx("div", { style: joinedCard, children: shown.map((p, i) => jsxs(
      "button",
      {
        "aria-label": `Open ${p.name}`,
        onClick: () => onPick(p.id),
        style: { ...rowOf(i === 0), cursor: "pointer", scrollSnapAlign: "start" },
        children: [
          jsx(
            "span",
            {
              style: {
                flexGrow: 1,
                minWidth: 0,
                fontSize: TYPE.body,
                fontWeight: CARD_TEXT.weight,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis"
              },
              children: p.name
            }
          ),
          jsx(ChevronsRight, { strokeWidth: ICON.stroke, size: ICON.size, style: { flexShrink: 0 } })
        ]
      },
      p.id
    )) }) ] })
  ] });
}

function PartnerDetail({ partner, canEdit, onChange, onDelete, onBack }) {
  const [editingId, setEditingId] = useState(null);
  const [confirmDel, setConfirmDel] = useState(false);
  const common = { company: partner, canEdit, editingId, setEditingId, onChange, divider: true };
  const p = partner;
  const rows = [];
  const first = () => rows.length === 0;
  if (p.website)
    rows.push(
      jsx(
        InfoRow,
        {
          compact: true,
          first: first(),
          label: "Website",
          value: p.website.replace(/^https?:\/\//, "").replace(/\/$/, ""),
          kind: "link",
          href: /^https?:/.test(p.website) ? p.website : `https://${p.website}`
        },
        "w"
      )
    );
  if (p.email) rows.push(jsx(InfoRow, { compact: true, first: first(), label: "Email", value: p.email, kind: "copy" }, "e"));
  if (p.phone)
    rows.push(
      jsx(InfoRow, { compact: true, first: first(), label: "Phone", value: p.phone, kind: "call", href: `tel:${p.phone.replace(/[^0-9+]/g, "")}` }, "ph")
    );
  if (p.address) rows.push(jsx(InfoRow, { compact: true, first: first(), label: "Home Address", value: p.address, kind: "map", href: mapsHref(p.address) }, "ad"));
  if (p.account) rows.push(jsx(InfoRow, { compact: true, first: first(), label: "Account Number", value: p.account, kind: "copy" }, "a"));
  if (p.username) rows.push(jsx(InfoRow, { compact: true, first: first(), label: "Username", value: p.username, kind: "copy" }, "u"));
  if (p.password) rows.push(jsx(SecretRow, { first: first(), label: "Password", value: p.password }, "p"));
  if (p.notes) rows.push(jsx(NotesRow, { first: first(), text: p.notes }, "n"));
  if (rows.length === 0) rows.push(jsx(InfoRow, { compact: true, first: true, label: "Details", value: NOT_RECORDED }, "n"));
  return jsxs("div", { children: [
    jsx(TopBar, { title: p.name, onBack }),
    jsx("div", { style: PAGE_BODY, children: jsx(
      Section,
      {
        ...common,
        id: "partnerAccount",
        title: "Account",
        view: jsx(ViewCard, { children: rows }),
        renderEdit: (d, edit) => jsxs(Fragment, { children: [
          jsx(EditField, { label: "Name", value: d.name, onChange: (v) => edit((x) => {
            x.name = v;
          }) }),
          jsx(EditField, { label: "Website", value: d.website, onChange: (v) => edit((x) => {
            x.website = v;
          }) }),
          jsx(EditField, { label: "Email", value: d.email, onChange: (v) => edit((x) => {
            x.email = v;
          }) }),
          jsx(EditField, { label: "Phone", value: d.phone, onChange: (v) => edit((x) => {
            x.phone = v;
          }) }),
          jsx(AddressField, { label: "Address", value: d.address || "", onChange: (v) => edit((x) => {
            x.address = v;
          }) }),
          jsx(EditField, { label: "Account Number", value: d.account, onChange: (v) => edit((x) => {
            x.account = v;
          }) }),
          jsx(EditField, { label: "Username", value: d.username, onChange: (v) => edit((x) => {
            x.username = v;
          }) }),
          jsx(EditField, { secret: true, label: "Password", value: d.password, onChange: (v) => edit((x) => {
            x.password = v;
          }) }),
          jsx("div", { style: { padding: "12px 0" }, children: jsx(EditField, { multiline: true, label: "Notes", value: d.notes, onChange: (v) => edit((x) => {
            x.notes = v;
          }) }) }),
          jsx("div", { style: { padding: "12px 0" }, children: jsx(ActionRow, { buttons: [{ label: "Delete", aria: `Delete ${p.name}`, onClick: () => setConfirmDel(true) }] }) })
        ] })
      }
    ) }),
    confirmDel && jsx("div", { style: { position: "fixed", inset: 0, zIndex: 60 }, children: jsxs(DialogFrame, { buttons: [{ label: "Cancel", onClick: () => setConfirmDel(false) }, { label: "Delete", onClick: () => { setConfirmDel(false); onDelete(p.id); } }], children: [
      jsx("div", { style: { fontSize: TYPE.heading, fontWeight: WEIGHT.bold, color: C.text }, children: p.kind === "supplier" ? "Delete Supplier" : "Delete Partner" }),
      jsx("div", { style: { fontSize: TYPE.body, fontWeight: CARD_TEXT.weight, color: C.text, lineHeight: 1.4 }, children: `Delete ${p.name}? This removes it for everyone and cannot be undone.` })
    ] }) })
  ] });
}

function BusinessHome({ onPick, onBack, attention }) {
  const [counts, setCounts] = useState({});
  useEffect(() => {
    let live = true;
    mailApi.boxes().then((r) => { if (live) setCounts(Object.fromEntries((r.boxes || []).map((b) => [b.id, b.unread]))); }).catch(() => {});
    return () => { live = false; };
  }, []);
  const mail = Object.keys(MAIL_LABELS).filter((k) => k !== "tayler" || SIGNED_IN_AS === "Tayler").map((k) => ({ id: k, label: MAIL_LABELS[k], unread: counts[k] || 0 }));
  const mailEls = mail.map((b) => jsx(MenuTile, { tid: "mail:" + b.id, label: b.label, Icon: BsEnvelope, badge: b.unread, badgeAria: `${b.unread} unread`, onClick: () => onPick("mail:" + b.id), aria: `${b.label} email` }, b.id));
  const bizEls = [...(ACCESS.developer ? [jsx(MenuTile, { label: "Xero Probe", onClick: () => onPick("xeroprobe"), aria: "Xero Payroll Probe" }, "xeroprobe"), jsx(MenuTile, { label: "AroFlo Push", onClick: () => onPick("aroflopush"), aria: "AroFlo Push" }, "aroflopush"), jsx(MenuTile, { label: "AroFlo Job", onClick: () => onPick("aroflojob"), aria: "AroFlo Job" }, "aroflojob")] : []), ...BUSINESS_ROW_TILES.map((t) => jsx(MenuTile, { label: t.label, onClick: () => onPick(t.id), aria: t.label }, t.id)), jsx(MenuTile, { tid: "staff", label: "DFP Team", Icon: BsPeopleFill, oneLine: true, onClick: () => onPick("staff"), aria: "DFP Team" }, "staff")];
  const reqEls = [jsx(MenuTile, { label: "Requests", onClick: () => onPick("teamrequests"), aria: "Team Requests", badge: attention, badgeAria: `${attention} waiting` }, "teamrequests"), ...(ACCESS.developer ? [jsx(MenuTile, { label: "Labour", onClick: () => onPick("labourreport"), aria: "Labour report" }, "labourreport"), ...PEOPLE_CULTURE_TILES.filter((t) => t.id === "accessadmin" || t.id === "bizhours").map((t) => jsx(MenuTile, { tid: t.id, label: t.label, Icon: t.Icon, onClick: () => onPick(t.id), aria: t.label }, t.id))] : [])];
  const padC = `${RXD_GAP}px 12px ${RXD_GAP}px`;
  return jsx(RxDAccentCtx.Provider, { value: RXD_BIZ_ACCENT, children: jsxs(RxDPage, { onBack, home: true, headline: "Business\n*Home* Screen", children: [
    jsx("div", { style: { display: "flex" }, children: jsx(RxDCard, { dark: true, accentColor: "#D8D8D5", label: "Inboxes", headline: "Email *Accounts*", align: "left", pad: padC, children: jsx(RxDGrid, { onGreen: true, cols: 4, quiet: true, children: mailEls }) }) }),
    jsxs("div", { style: { display: "flex", gap: 8, alignItems: "stretch" }, children: [
      jsx("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex" }, children: jsx(RxDCard, { label: "Company", headline: "The *Business*", align: "left", pad: padC, children: jsx(RxDGrid, { cols: 2, quiet: true, children: bizEls }) }) }),
      jsx("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex" }, children: jsx(RxDCard, { dark: true, accentColor: "#D8D8D5", label: "Team", headline: "Team *Requests*", align: "right", pad: padC, children: jsx(RxDGrid, { onGreen: true, cols: 2, quiet: true, children: reqEls }) }) })
    ] })
  ] }) });
}

// Supplier branch contacts for the Operations quick contacts. Branch details as shown on shop.samios.net.au.
var SUPPLIER_BRANCHES = {
  samios: { title: "Samios Plumbing Supplies", branches: [
    { name: "Airport West", address: "77E Mathews Avenue, Airport West VIC 3042", email: "airportwest@samios.net.au", phone: "03 8582 1812" },
    { name: "Geelong", address: "157 Fyans Street, South Geelong VIC 3220", email: "geelong@samios.net.au", phone: "03 5278 7100" },
    { name: "Ballarat", address: "133A Learmonth Street, Ballarat VIC 3350", email: "ballarat@samios.net.au", phone: "03 4318 6324" }
  ] },
  harris: { title: "Harris", branches: [
    { name: "Melton", address: "19 Harrison Court, Melton VIC 3337", email: "melton@harristps.com.au", phone: "03 9746 6755" },
    { name: "Hoppers Crossing", address: "21 Horne Street, Hoppers Crossing VIC 3029", email: "hopperscrossing@harristps.com.au", phone: "03 8360 9500" }
  ] }
};

function SupplierScreen({ supplier, onBack }) {
  const sup = SUPPLIER_BRANCHES[supplier] || { title: "Supplier", branches: [] };
  const [open, setOpen] = useState(null);
  const tel = (v) => `tel:${String(v).replace(/[^0-9+]/g, "")}`;
  const col = { display: "flex", flexDirection: "column", gap: RXD_GAP };
  const list = [...sup.branches].sort((a, b) => a.name.localeCompare(b.name));
  return jsxs(RxDPage, { onBack, headline: "Quick\n*Contacts*", children: [
    jsx(RxDCard, { dark: true, strip: RXD.orange, noRule: true, label: "Supplier", headline: RxDSplitHead(sup.title) }, "top"),
    ...list.map((b) => open === b.name ? jsx(RxDCard, { label: sup.title, headline: RxDSplitHead(b.name), onClick: () => setOpen(null), children: jsxs("div", { style: col, onClick: (e) => e.stopPropagation(), children: [
      b.address ? jsx(RxDFRow, { first: true, label: "Address", value: b.address, kind: "map", href: mapsHref(b.address) }, "a") : jsx(RxDFRow, { first: true, label: "Address", value: NOT_RECORDED }, "a"),
      b.email ? jsx(RxDFRow, { label: "Email", value: b.email, kind: "email", href: `mailto:${b.email}` }, "e") : jsx(RxDFRow, { label: "Email", value: NOT_RECORDED }, "e"),
      b.phone ? jsx(RxDFRow, { label: "Phone Number", value: b.phone, kind: "call", href: tel(b.phone) }, "p") : jsx(RxDFRow, { label: "Phone Number", value: NOT_RECORDED }, "p")
    ] }) }, b.name) : jsx(RxDCard, { label: sup.title, headline: RxDSplitHead(b.name), noRule: true, onClick: () => setOpen(b.name) }, b.name))
  ] });
}

Object.assign(RSV, { renderWorkCover, renderLease, SectionScreen, CompanyDetails, StaffList, StaffMember, PartnerList, PartnerDetail, BusinessHome, SupplierScreen });
