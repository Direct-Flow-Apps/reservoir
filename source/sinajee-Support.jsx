// sinajee-Support-2026.12.15-v11
// log sinajee-Support-2026.12.15-v11: Little Black Dress style file, Dashboard Template, Support blue 0E86FF from Business Support section, Personal tab cards
// log sinajee-Support-2026.12.15-v10: Team Profiles: Employment, Credentials, Financial, Pay and Leave tabs
// log sinajee-Support-2026.12.15-v9: Team Profiles: slim tabs, selector in header, tile layout, Financial tab
// log sinajee-Support-2026.12.15-v8: Payslip History restored, Team Profiles on Workplace Culture dashboard, leave hours in staff pay details
// log sinajee-Support-2026.12.15-v7: Finance tasks: order daily, weekly or monthly tasks, Due Today shows daily then weekly then monthly
// log sinajee-Support-2026.12.15-v6: Workplace Culture dashboard, shared dashboard template, Business Support blue, add task no longer shifts the dashboard, payslips team screen removed, Incentives to Business
// log sinajee-Support-2026.12.15-v5: Receipts: note box, disabled buttons while sending, Reimbursement Complete, decline reason in history, chevron
// log sinajee-Support-2026.12.15-v4: Receipts: Pending Requests, Processed button, decline note, history eye only, empty state
// log sinajee-Support-2026.12.15-v3: Payroll payday view, department alert bars, Expense Transfer label
// log sinajee-Support-2026.12.15-v2: Payroll week posted and filed indicator, Finance workspace list alphabetical, Due Today daily tasks first in order
// log sinajee-Support-2026.12.15-v1: Expenses closed weeks and remaining, Finance Tasks daily filter and order, expense archive, monthly tasks next business day
// log sinajee-Support-2026.12.14-v14: Expenses: Weekly Expenses header, Active Weeks, remaining on current week only, close week asks before ticking, checkbox 20px
// log sinajee-Support-2026.12.14-v13: Expenses in right column as expanding weeks, global checkbox half second, Payroll circle dollar icon, tile amounts aligned right
// log sinajee-Support-2026.12.14-v12: Payroll screen: five tiles, Payroll Payments card, totals rows removed
// log sinajee-Support-2026.12.14-v11: Little Black Dress: bottom gap equals top gap on main header and subheader cards
// log sinajee-Support-2026.12.14-v10: Little Black Dress global header style, Payroll Details screen, dashboard headers, white totals, Workspace Tasks one line
// log sinajee-Support-2026.12.14-v9: Finance tasks: Due Today and Completed Today rows, red overdue dates; Worker stores completion details
// log sinajee-Support-2026.12.14-v8: DFP Accounts card with Xero balances in place of Need Help on the Finance Overview
// log sinajee-Support-2026.12.14-v7: Fiskil Test button in Need Help card, Copy Log and Save As Text File on the Microsoft Log
// log sinajee-Support-2026.12.14-v6: Weir mailbox tiles always show; Microsoft refusals recorded with a Microsoft Log; Recycled Water swoosh blue
// log sinajee-Support-2026.12.14-v5: Dashboard header dark with corner swoosh on every dashboard, swoosh off Need Help
// log sinajee-Support-2026.12.14-v4: Dashboard lock only on dashboards, menu column gaps equal
// log sinajee-Support-2026.12.14-v3: Finance task details chevron, Edit and Add Task form fills the card, space before completed by name
// log sinajee-Support-2026.12.14-v2: Ticked tasks show the tick for one second before leaving
// log sinajee-Support-2026.12.14-v1: Timesheet new days use company hours; Weir Add Note in email options; dashboard tiles fixed size
// log sinajee-Support-2026.12.13-v6: Finance tiles icon and name only, End Of Month
// log sinajee-Support-2026.12.13-v5: Workspace Tasks label, fade between dark screens, locked dashboard card height, Overview card padding
// log sinajee-Support-2026.12.13-v4: Finance Overview header, payroll list tick boxes grey, only next person tickable, one second pause before moving down
// log sinajee-Support-2026.12.13-v3: Payroll payments merged into one scrolling card, menu column narrower, hamburger beside avatar, wider header line
// log sinajee-Support-2026.12.13-v2: Finance Payroll tile with payment list, Overview rows aligned, Assigned To, Completed Today names
// log sinajee-Support-2026.12.13-v1: Finance: tiles two rows of three, Invoices and Credits removed, finance task storage and Expense Transfer, overview order, 30 minute refresh
// log sinajee-Support-2026.12.08-v2: Recycled Water is one card per address, chevron to its own screen with BPC, consent, house connect and the three stages (task number, status, inspection)
// Support: administration dashboard (Tayler only for now). Own look (Sandbox only): its own top menu and its own styles, all inside the .sx container.
import React, { useEffect, useState } from "react";
import { ALLER_FONT, DFP_LOGO_SRC, SEED_USER_NAME, StaffAvatar, fmtDMY, parseISO, normName, ageFrom, tenureText, fmtMoney, shortFundName, jsx, jsxs, profileApi, preferredFull, nextBusinessDay, DEPT_ALERT, navAccentColour } from "./sinajee-Core.jsx";
import { RSV, CHECK_HOLD_MS } from "./sinajee-Core.jsx";
import { Plus as L_Plus, Check as L_Check, FolderPlus as L_FolderPlus, Droplets as L_Droplets, ClipboardCheck as L_ClipboardCheck, ChevronLeft as L_ChevronLeft, Clock as L_Clock, Coins as L_Coins, FileText as L_FileText, CalendarDays as L_CalendarDays, Receipt as L_Receipt, FileMinus as L_FileMinus, CalendarCheck as L_CalendarCheck, Wallet as L_Wallet, Archive as L_Archive, Gauge as L_Gauge } from "lucide-react";

import { UserPlus as L_UserPlus, UserMinus as L_UserMinus, Handshake as L_Handshake, BookOpen as L_BookOpen, FileSignature as L_FileSignature, Trophy as L_Trophy, Megaphone as L_Megaphone } from "lucide-react";
import { MapPin as L_MapPin, Mail as L_Mail, Phone as L_Phone, UserRound as L_UserRound } from "lucide-react";
import { LayoutDashboard as L_Dash, Hourglass as L_Hg, Wallet as L_Wl, CircleDollarSign as L_Banknote, Users as L_Users, Landmark as L_Landmark } from "lucide-react";

const SX_PATHS = {"cogs": "<path d=\"M14.14 9.81L15.37 10.74L14.73 12.27L13.21 12.06L12.06 13.21L12.27 14.73L10.74 15.37L9.81 14.14L8.19 14.14L7.26 15.37L5.73 14.73L5.94 13.21L4.79 12.06L3.27 12.27L2.63 10.74L3.86 9.81L3.86 8.19L2.63 7.26L3.27 5.73L4.79 5.94L5.94 4.79L5.73 3.27L7.26 2.63L8.19 3.86L9.81 3.86L10.74 2.63L12.27 3.27L12.06 4.79L13.21 5.94L14.73 5.73L15.37 7.26L14.14 8.19Z\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"M20.62 16.09L21.74 16.43L21.74 17.97L20.62 18.31L19.88 19.61L20.13 20.74L18.80 21.51L17.95 20.72L16.45 20.72L15.60 21.51L14.27 20.74L14.52 19.61L13.78 18.31L12.66 17.97L12.66 16.43L13.78 16.09L14.52 14.79L14.27 13.66L15.60 12.89L16.45 13.68L17.95 13.68L18.80 12.89L20.13 13.66L19.88 14.79Z\"/><circle cx=\"17.2\" cy=\"17.2\" r=\"1.3\"/>", "headset": "<path d=\"M4 14v-2a8 8 0 0 1 16 0v2\"/><rect x=\"3\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/><rect x=\"17\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/><path d=\"M19 20c0 1.5-1.5 2-4 2h-2\"/>", "more": "<path d=\"M4 7h16M4 12h16M4 17h16\"/>", "home": "<path d=\"m3 10 9-7 9 7v11h-6v-7H9v7H3z\"/>", "people": "<circle cx=\"9\" cy=\"7\" r=\"3\"/><path d=\"M2 21v-3a7 7 0 0 1 14 0v3M17 4a3 3 0 0 1 0 6m1 4a5 5 0 0 1 4 5v2\"/>", "policies": "<path d=\"M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h8\"/>", "safety": "<path d=\"M3 17h18v3H3zM5 17v-4a7 7 0 0 1 14 0v4M12 6v7\"/>", "training": "<path d=\"m2 9 10-5 10 5-10 5zM6 11v6l6 3 6-3v-6m4-2v8\"/>", "resources": "<path d=\"m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5\"/>", "calendar": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 2v6m10-6v6M3 11h18\"/>", "search": "<circle cx=\"10\" cy=\"10\" r=\"6\"/><path d=\"m15 15 6 6\"/>", "bell": "<path d=\"M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 21h4\"/>", "grid": "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/>", "target": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"m12 12 9-9\"/>", "news": "<path d=\"m3 9 17-5v16L3 15zM6 16l2 5h4l-2-5\"/>", "help": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9 9a3 3 0 1 1 4 3l-1 2m0 3v1\"/>", "arrow": "<path d=\"m9 5 7 7-7 7\"/>", "briefcase": "<rect x=\"2\" y=\"7\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M8 7V4h8v3M2 12l10 3 10-3m-12 2h4\"/>", "checklist": "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><path d=\"m8 11 2 2 5-5m-7 9h8\"/>", "finance": "<path d=\"M3 21h18M5 21V12h3v9m3 0V8h3v13m3 0V3h3v18\"/>", "settings": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"m10 2-1 3-2 1-3-1-2 4 2 2v2l-2 2 2 4 3-1 2 1 1 3h4l1-3 2-1 3 1 2-4-2-2v-2l2-2-2-4-3 1-2-1-1-3z\"/>", "profile": "<circle cx=\"12\" cy=\"8\" r=\"3.5\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>", "link": "<path d=\"m11 13 2-2m-5 6-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m2 8a4 4 0 0 0 6 0l5-5a4 4 0 0 0-6-6l-2 2\" transform=\"translate(2 2) scale(.83)\"/>", "external": "<path d=\"M13 4h7v7m0-7-9 9m7 0v7H4V6h7\"/>", "book": "<path d=\"M12 6v15M12 6C8 3 4 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-2-1-6-1-10 2Z\"/>", "tools": "<path d=\"m14 6 3 3 4-4a6 6 0 0 1-7 8l-8 8-3-3 8-8a6 6 0 0 1 8-7Zm-9-3 3 3m8 10 5 5 2-2-5-5\"/>", "plus": "<path d=\"M12 4v16M4 12h16\"/>", "pin": "<path d=\"M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 1 1 14 0Z\"/><circle cx=\"12\" cy=\"9\" r=\"2\"/>", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2\"/>", "cloud": "<path d=\"M6 20a4 4 0 1 1 1-8 5 5 0 0 1 9-2 5 5 0 1 1 3 10z\"/>", "partly": "<path d=\"M20 10a4 4 0 1 0-7-4m4-5v2m5 2 1-1m-1 6h2M5 21a4 4 0 1 1 1-8 5 5 0 0 1 9-2 5 5 0 1 1 3 10z\"/>"};
const SX_RIBBON = `
<symbol id="sx-corner-ribbon" viewBox="0 0 532 442" preserveAspectRatio="none"><defs>
<linearGradient id="sx-flow-sweep" gradientUnits="userSpaceOnUse" x1="445" y1="409" x2="525" y2="168"><stop stop-color="currentColor" stop-opacity="0"/><stop offset=".38" stop-color="currentColor" stop-opacity=".26"/><stop offset=".76" stop-color="currentColor" stop-opacity=".65"/><stop offset="1" stop-color="currentColor" stop-opacity=".94"/></linearGradient>
<linearGradient id="sx-flow-fold" gradientUnits="userSpaceOnUse" x1="460" y1="457" x2="377" y2="340"><stop stop-color="currentColor" stop-opacity="0"/><stop offset=".45" stop-color="currentColor" stop-opacity=".16"/><stop offset="1" stop-color="currentColor" stop-opacity=".28"/></linearGradient>
<radialGradient id="sx-flow-line" gradientUnits="userSpaceOnUse" cx="405" cy="363" r="163"><stop stop-color="currentColor" stop-opacity=".93"/><stop offset=".55" stop-color="currentColor" stop-opacity=".6"/><stop offset="1" stop-color="currentColor" stop-opacity=".08"/></radialGradient>
<filter id="sx-flow-glow" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="4"/></filter>
<path id="sx-flow-seams" d="M335 442C359 418 382 390 405 363C456 304 492 243 532 166M205 442C279 427 350 397 405 363C451 338 492 311 532 286"/></defs>
<path fill="url(#sx-flow-sweep)" d="M335 442C359 418 382 390 405 363C456 304 492 243 532 166V442Z"/>
<path fill="url(#sx-flow-fold)" d="M205 442C279 427 350 397 405 363C451 338 492 311 532 286V442Z"/>
<use href="#sx-flow-seams" fill="none" stroke="url(#sx-flow-line)" stroke-width="5" opacity=".56" filter="url(#sx-flow-glow)"/>
<use href="#sx-flow-seams" fill="none" stroke="url(#sx-flow-line)" stroke-width="1.5"/></symbol>
`;
const sxIcon = (name, cls) => jsx("svg", { className: (cls || "sx-icon") + " sxi", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: SX_PATHS[name] || SX_PATHS.grid } });

const SX_CSS = `
.sx{--accent:#ff873f;--ink:#f4f4f6;--muted:#b9b9bf;--line:#414247;--dark-text:#16171a;--curve:15px;--r-card:var(--curve);--r-tile:12px;--r-field:8px;--btn-w:138px;--btn-cancel-w:77px;--shadow:0 7px 15px #0005;font-family:${ALLER_FONT};font-weight:400;color:var(--ink);color-scheme:dark;height:100%;overflow-y:auto;background:radial-gradient(ellipse at 58% -14%,#3c3d44,#26272d 46%,#17181c 93%);box-sizing:border-box}
.sx *{box-sizing:border-box;font-weight:400}
.sx strong,.sx b{font-weight:400}
.sx button,.sx input,.sx select{font:inherit;color:inherit}
.sx button{cursor:pointer;border:0;background:transparent;margin:0}
.sx button:disabled{cursor:default}
.sx button:focus-visible,.sx input:focus-visible,.sx select:focus-visible{outline:2px solid #e06f25;outline-offset:2px}
.sx h1,.sx h2,.sx p{margin:0}
.sx h1{font-size:var(--lbd-dash-font);letter-spacing:-.04em;line-height:1.12}
.sx h2{font-size:var(--lbd-main-font);letter-spacing:-.025em;line-height:1.2}
.sx .sxi *{vector-effect:non-scaling-stroke}
.sx .sx-icon{display:inline-block;flex:none;width:23px;height:23px;vertical-align:middle}
.sx .sx-sr{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}
.sx .sx-shell{width:min(100%,1550px);padding:17px 3.6% 32px;margin-inline:auto}
.sx .surface{background:linear-gradient(145deg,#2c2d32,#1e1f23 83%);border:1px solid var(--line);border-radius:var(--curve);box-shadow:var(--shadow)}
.sx .light{background:linear-gradient(140deg,#f9f9f9,#ebebee);color:var(--dark-text);border-color:#dedee1}
.sx .topbar,.sx .topnav{display:flex;align-items:center;background:linear-gradient(145deg,#222326,#16171a)}
.sx .topbar{min-height:60px;padding:7px 2.6%;gap:clamp(13px,2.2vw,35px);margin:0 0 34px;position:relative}
.sx .topact{display:flex;align-items:center;gap:14px;flex:none}
.sx .launcher{display:grid;place-items:center;padding:5px 25px 5px 4px;border-right:1px solid #44454b}
.sx .launcher img{width:34px;height:34px;border-radius:0;display:block}
.sx .brand{font-size:clamp(18px,2.1vw,29px);white-space:nowrap;margin-right:auto;letter-spacing:-.035em}
.sx .search-form{display:flex;align-items:center;gap:9px;border:1px solid #494a50;border-radius:24px;padding:0 12px;background:#28292d;width:32%}
.sx .search-form input{border:0;background:transparent;width:100%;min-width:0;min-height:36px;font-size:14px;outline:none}
.sx .search-form input::placeholder{color:#cbcbce}
.sx .notification{position:relative;padding:6px;display:grid;place-items:center}
.sx .notification .badge{position:absolute;right:-4px;top:-3px;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:var(--accent);color:#1a0d03;font-size:11px;line-height:18px;text-align:center}
.sx .profile{width:38px;height:38px;flex:none;border-radius:0;display:grid;place-items:center;padding:0}
.sx .navwrap{position:relative;margin:0 0 19px}
.sx .navalert{position:absolute;left:0;right:0;top:100%;margin-top:2px;padding:0 10px;display:flex;gap:2px;pointer-events:none}.sx .navalert>div{flex:1 1 0;min-width:0;padding:0 12px}.sx .navalert span{display:block;height:4px;border-radius:2px}
.sx .navwrap.narrow{width:calc((100% - 30px)*.4);margin-bottom:34px}
.sx .topnav{justify-content:space-between;gap:2px;min-height:55px;padding:7px 10px}
.sx .topnav button{position:relative;flex:1 1 0;min-width:0;display:flex;justify-content:center;align-items:center;border-radius:12px;padding:8px 0}
.sx .topnav .sx-icon{width:26px;height:26px}
.sx .topnav button:not(.selected):hover{background:#393a3f}
.sx .topnav .selected,.sx .primary{background:var(--accent);color:#1a0d03}
.sx .morepanel{position:absolute;right:0;top:calc(100% + 6px);z-index:30;min-width:230px;padding:6px;border-radius:12px}
.sx .morerow{display:flex;align-items:center;gap:12px;width:100%;height:44px;padding:0 10px;border-radius:8px;font-size:15px;text-align:left}
.sx .morerow:hover:not(:disabled){background:#393a3f}
.sx .morerow:disabled{opacity:.7}
.sx .desktop-main,.sx .desktop-secondary{display:grid;gap:15px;align-items:start}
.sx .desktop-main{grid-template-columns:minmax(0,33.15fr) minmax(0,26fr) minmax(0,38.35fr);align-items:stretch}
.sx .desktop-main>:nth-child(1){grid-area:1/1}
.sx .desktop-main>:nth-child(2){grid-area:2/1}
.sx .desktop-main>:nth-child(3){grid-area:3/1}
.sx .desktop-main>:nth-child(4){grid-area:1/2/3/3}
.sx .desktop-main>:nth-child(5){grid-area:3/2}
.sx .desktop-main>:nth-child(6){grid-area:1/3/3/4}
.sx .desktop-main>:nth-child(7){grid-area:3/3}
/* One locked height for the two tall cards on every dashboard, so Support, Finance and the rest are the same size. */
.sx .desktop-main:not(.xopen)>:nth-child(4),.sx .desktop-main:not(.xopen)>:nth-child(6){min-height:467px;max-height:467px;overflow:hidden}
.sx .desktop-main>.column{grid-template-rows:auto 1fr}
/* Left column on every dashboard: header and tiles sit at the bottom of their space so the gap above the tiles and the gap below them match. */
.sx .desktop-main>.column:has(>.welcome){grid-template-rows:auto auto;align-content:end}
.sx .desktop-main>.surface,.sx .desktop-main>.column>.surface{height:100%}
.sx .shortcuts{grid-auto-rows:1fr}
.sx .desktop-secondary{grid-template-columns:minmax(0,28.5fr) minmax(0,43.5fr) minmax(0,26fr);margin-top:15px;align-items:stretch}
.sx .column{display:grid;gap:15px;min-width:0}
.sx .welcome{display:flex;align-items:center;justify-content:space-between;gap:9px;min-height:98px;padding:17px 17px 17px 19px}
.sx .welcome>div{padding-left:15px;border-left:6px solid var(--accent)}
.sx .welcome p{color:#34353a;margin-top:6px;font-size:14px;line-height:1.35}
.sx .welcome-date{align-self:flex-start;display:flex;align-items:center;gap:6px;font-size:12px;white-space:nowrap;padding-top:6px}
.sx .welcome-date .sx-icon{width:17px;height:17px}
/* Finance header: dark card with the corner swoosh in its bottom right. */
.sx .welcome.xfin{position:relative;overflow:hidden;isolation:isolate}
.sx .welcome.xfin p{color:var(--muted)}
.sx .welcome.xfin>div{border-left-color:transparent}
.sx .welcome.xfin .corner-ribbon{left:auto;width:86%}
.sx .shortcuts{display:grid;gap:8px;grid-template-columns:repeat(3,minmax(0,1fr))}
/* One fixed tile size on every dashboard, so the left column never changes height from screen to screen. */
@media (min-width:701px){.sx .shortcuts{grid-template-rows:repeat(2,114px);height:236px}.sx .shortcuts .tile{min-height:0;overflow:hidden}}
.sx .tile{position:relative;min-height:100px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:7px;background:linear-gradient(150deg,#44454a,#26272c 80%);border:1px solid #46474d;border-radius:var(--r-tile);box-shadow:0 5px 10px #0004;padding:8px 3px;font-size:14px;text-align:center}
.sx .tile svg{width:32px;height:32px;color:var(--accent)}
.sx .tile.blank{background:linear-gradient(150deg,#3a3b40,#222328 80%)}
.sx .tile .count{position:absolute;right:8px;top:7px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:var(--accent);color:#1a0d03;font-size:12px;line-height:20px}
.sx .tile small{font-size:11px;color:var(--muted)}
.sx .tile:not(:disabled):hover{filter:brightness(1.12)}
.sx .tasks,.sx .dates,.sx .updates,.sx .quick-links,.sx .resources,.sx .supportpanel{padding:14px clamp(12px,1.65vw,23px);min-width:0}
.sx .card-heading,.sx .heading-label{display:flex;align-items:center;gap:9px}
.sx .card-heading{justify-content:space-between;margin-bottom:var(--lbd-main-under)}
.sx .heading-label>.sx-icon{color:var(--accent);width:var(--lbd-main-icon);height:var(--lbd-main-icon)}
.sx .light .heading-label>.sx-icon{color:var(--dark-text)}
.sx .text-action{white-space:nowrap;padding:4px 0;color:var(--accent);font-size:12px;display:flex;align-items:center;gap:3px}
.sx .light .text-action{color:#576800}
.sx .text-action .sx-icon{width:13px;height:13px}
.sx .task-content{display:flex;justify-content:center;align-items:center;gap:clamp(10px,2.1vw,28px);margin-top:0}
.sx .task-ring{width:clamp(68px,6.4vw,95px);aspect-ratio:1;display:grid;place-items:center;border-radius:50%;background:conic-gradient(var(--accent) 0 64%,#53545a 64%)}
.sx .task-ring>div{width:80%;height:80%;display:grid;align-content:center;justify-items:center;border-radius:50%;background:#232428}
.sx .task-ring strong{font-size:clamp(20px,2.1vw,32px)}
.sx .task-list{flex:1;min-width:0}
.sx .task-item{display:flex;align-items:center;gap:8px;width:100%;text-align:left;padding:5px 0;font-size:13px}
.sx .task-item+.task-item{border-top:1px solid #404145}
.sx .task-item .sx-icon{margin-left:auto;width:14px;height:14px}
.sx .task-count{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#777880;color:#fff;flex:none}
.sx .task-item:first-child .task-count{background:var(--accent);color:#1a0d03}
.sx .task-num{min-width:20px;text-align:center;color:var(--muted);flex:none}
.sx .xfocus:nth-child(2) .task-num{color:var(--accent)}
.sx .xfocus{padding-right:5px}
.sx .xfocus .sx-icon{transform:rotate(90deg)}
.sx .xtasklist{margin-top:0}
.sx .tasks .card-heading{justify-content:space-between}
.sx .xplus{display:grid;place-items:center;width:24px;height:24px;padding:0;border-radius:8px;border:1px solid #5b5c63;color:var(--accent);flex:none}
.sx .xplus svg{width:14px;height:14px}
.sx .xtl{display:flex;flex-direction:column;min-height:0;overflow:hidden;contain:size}
.sx .xtl .xtasklist{flex:1;min-height:0;overflow-y:auto;scrollbar-width:thin}
.sx .xtl .xempty{flex:1;display:grid;place-items:center;text-align:center;color:var(--accent);font-size:clamp(15px,1.38vw,21px)}
.sx .xdnm{display:flex;align-items:center}
.sx .xdby{flex:none;margin:0 5px 0 0 !important;color:var(--muted);white-space:nowrap}
.sx .xover{color:#e5484d !important}
.sx .xtdue{margin-top:0 !important;flex:none;white-space:nowrap}
.sx .xtdue.xhd{margin-right:-5px}
.sx .xnote{margin:0;padding:8px 4px 4px 30px;font-size:12px;line-height:1.4;color:var(--muted);overflow-wrap:anywhere}
.sx .xnote p{margin:0;white-space:pre-wrap}
.sx .xnote .xnh{display:block;margin:0 0 2px !important;font-size:12px !important;color:#a8ce38 !important}
.sx .xedt{margin-left:auto;display:grid;place-items:center;width:24px;height:28px;padding:0;color:var(--accent);flex:none}
.sx .xedt .sx-icon{width:18px;height:18px}
.sx .xph{margin-left:auto;font-size:var(--lbd-sub-font);color:#e8872b}
.sx .xph.filed{color:var(--accent)}
.sx .xpay .xptl b.xtoday{color:var(--accent)}
.sx .xhb{display:flex;align-items:center;gap:8px}
.sx .xkinds{display:flex;gap:8px;margin:0 0 10px}
.sx .xkinds button{height:28px;padding:0 14px;border-radius:8px;border:1px solid #5b5c63;color:var(--accent);font-size:12px}
.sx .xkinds button:hover{background:var(--accent);border-color:var(--accent);color:#1b1c1f}
.sx .xplus.on{background:var(--accent);border-color:var(--accent);color:#1b1c1f}
.sx .xon{flex:none;font-size:12px;color:var(--accent);margin-right:8px}
.sx .xgrip{margin-left:auto;display:grid;place-items:center;width:28px;height:32px;padding:0;color:var(--accent);flex:none;touch-action:none;cursor:grab;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.sx .xgrip .sx-icon{width:18px;height:18px}
.sx .xtl .card-heading{margin-bottom:var(--lbd-main-under)}
/* Add or edit task: the middle card grows down into the Resources space. A hidden spacer holds the same locked height for the top two rows so nothing else on the dashboard moves or resizes. */
.sx .desktop-main:has(.xtedit)::before{content:"";grid-area:1/2/3/3;min-height:467px;pointer-events:none}
.sx .desktop-main:has(.xtedit)>:nth-child(4){grid-area:1/2/4/3;min-height:0;max-height:none;overflow:hidden;contain:size}
.sx .desktop-main:has(.xtedit)>:nth-child(5){display:none}
.sx .xtedit .card-heading{margin-bottom:4px}
.sx .xtedit{display:flex;flex-direction:column;gap:8px;min-height:0;font-size:12px}
.sx .xtedit .xfield{font-size:10px;gap:3px}
.sx .xtedit .xin,.sx .xtedit input,.sx .xtedit textarea,.sx .xtedit select{font-size:12px !important;height:32px;min-height:32px;padding:0 10px}
.sx .xtedit textarea.xin.xtxt{height:112px;padding:7px 10px;resize:none;font-family:inherit;line-height:1.35}
.sx .xtedit .xdate .xdtxt{font-size:12px;left:10px}
.sx .xtedit .xdate .xdico{width:14px;height:14px;margin-top:-7px;right:10px}
.sx .xtedit .xtwo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
.sx .xtedit .xbtn{font-size:12px}
.sx .xtedit .xrow{display:flex;justify-content:flex-end;gap:10px;min-height:0;margin-top:16px}
.sx .xtasklist .xedit{padding:8px 0;border-top:1px solid #404145}
.sx .xtasklist .update-row strong{font-size:12px}
.sx .xtasklist .update-row small{font-size:10px}
.sx .xtasklist .note{font-size:13px;color:var(--muted)}
.sx .card-rows{margin-top:0}
.sx .date-row,.sx .update-row,.sx .quick-row,.sx .menu-row{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:6px 0;font-size:14px;min-height:42px}
.sx .date-row+.date-row,.sx .update-row+.update-row,.sx .menu-row+.menu-row{border-top:1px solid #85858d36}
.sx .date-row{min-height:56px}
.sx .date-row>.sx-icon:last-child,.sx .quick-row>.sx-icon:last-child{width:16px;height:16px;margin-left:auto}
.sx .date-row small,.sx .update-row small{display:block;font-size:13px;line-height:1.3;color:var(--muted);margin-top:2px}
.sx .light .date-row small,.sx .light .update-row small{color:#393a3f}
.sx .date-badge{display:grid;justify-items:center;width:46px;flex:none;padding:4px;border-radius:8px;background:#0000000b}
.sx .date-badge strong{font-size:17px}
.sx .update-dot{width:10px;height:10px;flex:none;border-radius:50%;background:#777980}
.sx .update-row:first-child .update-dot{background:#a7c100}
.sx .row-copy{flex:1;min-width:0}
.sx .row-time{font-size:12px;white-space:nowrap;color:var(--muted)}
.sx .light .row-time{color:#4a4b50}
.sx .quick-row{background:#41424778;min-height:32px;margin-top:3px;padding:5px 10px;border-radius:var(--r-tile)}
.sx .resources{display:flex;flex-direction:column}
.sx .resources-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:0;gap:10px;flex:1;min-height:0}
.sx .resources-grid .tile{min-height:88px;font-size:13px}
.sx .resources-grid .tile svg{width:30px;height:30px}
.sx .supportpanel{position:relative;overflow:hidden;isolation:isolate}
.sx .corner-ribbon{position:absolute;right:0;bottom:0;width:100%;height:100%;z-index:-1;pointer-events:none}
.sx .supportpanel p{font-size:14px;line-height:1.4;color:var(--muted);margin:10px 0;max-width:210px}
.sx .primary{display:inline-flex;align-items:center;gap:5px;border-radius:var(--r-tile);min-height:40px;padding:0 16px;font-size:13px}
.sx .primary:disabled{opacity:.5}
.sx .primary .sx-icon{width:15px;height:15px}
.sx .primary.xnew{width:var(--btn-w);justify-content:center;padding:0;white-space:nowrap}
.sx .pagehead{display:flex;align-items:center;gap:14px;margin:0 4px 14px}
.sx .backbtn{display:flex;align-items:center;gap:4px;height:36px;padding:0 12px 0 6px;border-radius:18px;background:#2c2d32;border:1px solid var(--line);font-size:13px}
.sx .backbtn:hover{background:#393a3f}
.sx .backbtn svg{width:18px;height:18px}
.sx .stack{display:grid;gap:12px;max-width:980px;margin:0 4px}
.sx .card{padding:14px clamp(12px,1.65vw,23px)}
.sx .note{font-size:13px;line-height:1.35;color:var(--muted)}
.sx .note.red{color:#ff8a80}
.sx .addr{font-size:15px;letter-spacing:-.02em;line-height:1.25;overflow-wrap:anywhere}
.sx .rowline{display:flex;gap:8px;flex-wrap:wrap}
.sx .quad{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.sx .quad .wide{grid-column:1 / -1}
.sx .card.insp .heading-label h2{color:var(--bs-accent)}
.sx .quad .field{min-width:110px}
@media (max-width:820px){.sx .quad{grid-template-columns:minmax(0,1fr)}}
.sx .missing{font-size:12px;color:var(--accent);white-space:nowrap;flex:none;display:inline-flex;align-items:center;gap:4px}
.sx .inp.ro.done{background-image:linear-gradient(rgba(108,154,208,0.12),rgba(108,154,208,0.12))}
.sx .inp.ro{opacity:1;color:#cfd0d6;background:#202125;font-size:15px !important}
.sx .rowline.tri{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr) minmax(0,7fr);gap:8px}
.sx .rowline.tri .field{min-width:0}
.sx .rowline.m{margin-top:10px}
.sx .field{display:flex;flex-direction:column;gap:4px;flex:1 1 0;min-width:160px}
.sx .field span{font-size:12px;color:var(--muted)}
.sx .inp{height:40px;border-radius:var(--r-field);border:1px solid #494a50;background:#17181b;padding:0 12px;font-size:14px;min-width:0;width:100%}
.sx .inp:disabled{opacity:.6}
.sx .inp::placeholder{color:#8a8b92}
.sx .chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
.sx .chip{height:34px;border-radius:17px;padding:0 14px;background:#393a3f;font-size:13px}
.sx .chip[aria-pressed=true]{background:var(--accent);color:#1a0d03}
.sx .jobrow{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:14px 18px}
.sx .jobrow:hover{filter:brightness(1.1)}
.sx .stagebox{width:30px;height:30px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:13px;border:1px solid #6a6b72;flex:none}
.sx .stagebox.done{background:#1E9E4E;border-color:#1E9E4E;color:#fff}
.sx .stagebox.booked{background:var(--accent);border-color:var(--accent);color:#1a0d03}
.sx .chev{width:34px;height:34px;border-radius:8px;background:#393a3f;display:grid;place-items:center;flex:none}
.sx .chev svg{width:18px;height:18px}
.sx .modalback{position:fixed;inset:0;z-index:50;background:#0b0b0cbd;display:grid;place-items:center}
.sx .modal{width:min(94%,470px);max-height:80vh;overflow:auto;background:#242529;border:1px solid #53545b;border-radius:16px;padding:21px}
.sx .modal h2{margin:0 0 12px}
.sx .modal .menu-row:hover{background:#393a40}
.sx .modalclose{float:right;font-size:26px;width:38px;height:38px;border-radius:8px}
.sx .modalclose:hover{background:#393a40}
/* Phone layout: one column, the app footer does the navigation, every card and tile fits the width. */
.sx .tile.on{background:linear-gradient(150deg,color-mix(in srgb,var(--accent) 24%,#44454a),color-mix(in srgb,var(--accent) 12%,#26272c) 80%);border:2px solid var(--accent);padding:7px 2px}
.sx .xf{transition:opacity .22s ease}
.sx .xfadeout .xf,.sx .xfadeout .xpane{opacity:0}
.sx .xpane{transition:opacity .22s ease}
.sx .xanim .xf,.sx .xanim .xpane{animation:sxfadein .26s ease both}
@keyframes sxfadein{from{opacity:0}to{opacity:1}}
.sx .desktop-main>.xpane{grid-area:1/2/4/4;position:relative;overflow:hidden;min-height:0;padding:0;background:none;border:0;box-shadow:none}
.sx .xscroll{position:absolute;inset:0;overflow-y:auto;padding:0 2px 2px 0;scrollbar-width:thin}
.sx .xexp,.sx .xform{display:grid;gap:12px;align-content:start}
.sx .xhead{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px clamp(12px,1.65vw,23px)}
.sx .xhead small{display:block;font-size:10px;color:color-mix(in srgb,var(--accent) 45%,#fff)}
.sx .xexp>.xhead{min-height:58px;height:58px;padding-top:0;padding-bottom:0}
.sx .xclosed span,.sx .xclosed small,.sx .xclosed .xt,.sx .xclosed .xamt{color:var(--muted)}
.sx .xslide{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s cubic-bezier(.4,0,.2,1)}
.sx .xslide.open{grid-template-rows:1fr}
.sx .xslide>div{overflow:hidden;min-height:0}
.sx .xempty{padding:4px clamp(12px,1.65vw,23px) 14px;font-size:13px;color:var(--muted)}
.sx .xrw{border-top:1px solid #85858d36}
.sx .xovw{display:flex;flex-direction:column;gap:15px;min-height:467px;padding:0;min-width:0}
.sx .xovh{padding:14px clamp(12px,1.65vw,23px)}
.sx .xovh .card-heading{margin:0}
.sx .desktop-main:not(.xopen)>.xovw.xovt{grid-area:1/3/4/4;min-height:0;max-height:none}
.sx .xacc{flex:none;height:154px}
.sx .xaccg{flex:1;min-height:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));grid-auto-flow:column;column-gap:24px}
.sx .xar{display:flex;justify-content:space-between;align-items:center;min-height:0}
.sx .xar:not(:nth-child(3n)){border-bottom:1px solid var(--line)}
.sx .xar small{font-size:11px;color:var(--muted);display:flex;align-items:center;gap:var(--mg)}
.sx .xar .xac{width:8px;height:8px;flex:none}
.sx .xar b{font-weight:400;font-size:14px;color:#fff}
.sx .xovg{flex:1;min-height:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:15px}
.sx .xpay{flex:1 1 0;min-height:0;overflow:hidden;contain:none}
.sx .xtasklist .xpr strong{font-size:14px;font-weight:400}
.sx .xpr b.xpa{font-weight:400;font-size:14px;font-variant-numeric:tabular-nums;margin-left:auto}
.sx .xpr.done strong,.sx .xpr.done b.xpa{text-decoration:line-through;color:#85858d}
.sx .xtasklist .xpr.next strong,.sx .xpr.next b.xpa{font-size:16px;color:var(--accent)}
.sx .xpay .xptl{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:var(--mg);margin-bottom:10px}
.sx .xpay .xptl>div{background:#41424778;border-radius:var(--r-tile);padding:10px 8px;display:flex;flex-direction:column;gap:6px;justify-content:center;min-width:0;min-height:60px}
.sx .xpay .xptl small{font-size:11px;color:var(--muted);white-space:nowrap}
.sx .xpay .xptl b{font-size:13px;font-weight:400;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:right}
.sx .xpay .xptl>div:last-child b{text-align:center}
.sx .xpay.xpayTop{flex:none}
.sx .xprofone{flex:1 1 0;min-height:0;padding:0;contain:none;overflow:hidden}
.sx .xpick{position:relative;display:flex;align-items:center;gap:6px;color:#fff;font-size:15px;cursor:pointer;min-width:0}
.sx .xpick span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:240px}
.sx .xpick .sx-icon{width:14px;height:14px;flex:none;transform:rotate(90deg)}
.sx .xpick span.sel{color:var(--accent)}
.sx .xpick select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:15px}
.sx .xprofbody{flex:1 1 0;min-height:0;overflow-y:auto;scrollbar-width:thin;padding:6px clamp(12px,1.65vw,23px) 0}
.sx .xproftabs{flex:none;display:flex;justify-content:space-between;gap:2px;padding:0 clamp(12px,1.65vw,23px);border-bottom:1px solid #ffffff1a}
.sx .xproftabs button{flex:1 1 auto;white-space:nowrap;background:none;border:0;border-bottom:2px solid transparent;margin-bottom:-1px;padding:14px 4px 12px;font:inherit;font-size:13px;font-weight:400;color:var(--muted);cursor:pointer}
.sx .xproftabs button.on{color:var(--accent);border-bottom-color:var(--accent)}
.sx .xprofbody{padding-top:14px;padding-bottom:14px}
.sx .xpgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:16px}
.sx .xpt{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#41424778;border-radius:var(--r-tile);padding:11px 14px;min-width:0;min-height:56px}
.sx .xpt{grid-column:span 2}
.sx .xpcard{background:#41424778;border-radius:var(--r-tile);padding:2px 14px 4px;margin-bottom:16px}
.sx .xprw{display:flex;gap:14px;border-top:1px solid #ffffff1a;padding:11px 0;min-height:56px;box-sizing:border-box;align-items:center}
.sx .xprw:first-child{border-top:0}
.sx .xprw>.xcl{display:flex;align-items:center;justify-content:space-between;gap:10px;min-width:0;flex-basis:0;flex-shrink:1}
.sx .xcl>div{display:flex;flex-direction:column;gap:5px;min-width:0}
.sx .xcl small{font-size:11px;color:var(--muted)}
.sx .xcl span{font-size:14px;color:#fff;overflow-wrap:anywhere}
.sx .xcl span.none{color:var(--muted)}
.sx .xpsubtop{margin:var(--lbd-sub-top,12px) 0 var(--lbd-sub-under,10px)}
.sx .xpsub{margin:12px 0 4px;border-top:1px solid #ffffff1a;padding-top:14px}
.sx .xpflip{margin:0 0 16px;background:#41424778;border-radius:var(--r-tile);padding:12px 14px 10px}
.sx .xpflip>div{border:0 !important;padding:0 !important;margin:0 !important;height:auto !important;min-height:0 !important}
.sx .xpflip>div>span:first-child{color:#fff !important;font-size:11px !important;font-weight:400 !important}
.sx .xpflip .dfp-flip+div{color:#fff !important;opacity:1 !important}
.sx .xpsplit{grid-column:span 2;display:grid;grid-template-columns:65fr 35fr;gap:10px;min-width:0}
.sx .xpsplit .xpt{grid-column:auto}
.sx .xpt.wide{grid-column:1/-1}
.sx .xpt>div{display:flex;flex-direction:column;gap:5px;min-width:0}
.sx .xpt small{font-size:11px;color:var(--muted)}
.sx .xpt span{font-size:14px;color:#fff;overflow-wrap:anywhere}
.sx .xpt span.none{color:var(--muted)}
.sx .xpt span.xover{color:#e5484d !important}
.sx .xpact{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:8px;color:var(--accent)}
.sx .xpact:hover{background:#ffffff14}
.sx .xexpc .xbhd{display:flex;align-items:center;justify-content:space-between;gap:12px}
.sx .xexpc .xwr2{border-top:1px solid #85858d36}
.sx .xexpc .xwr2:first-child{border-top:0}
.sx .xexpc .xwh{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:6px 0;text-align:left;border:0;background:none;color:inherit;cursor:pointer}
.sx .xexpc .xwn{display:grid;flex:1;min-width:0;font-size:15px}
.sx .xexpc .xwn small{font-size:12px;color:var(--muted)}
.sx .xexpc .xwm{font-size:13px;color:var(--muted);white-space:nowrap}
.sx .xexpc .xwm.acc{color:var(--accent)}
.sx .xexpc .xt.xcur{color:var(--accent)}
.sx .xexpc .xclh{margin-top:var(--lbd-sub-top)}
.sx .xexpc .xchev{width:16px;height:16px;flex:none;color:var(--muted);transition:transform .3s}
.sx .xexpc .xwr2.open .xchev{transform:rotate(180deg)}
.sx .xexpc .xwb{padding:0 0 4px 8px}
.sx .xexpc .xelist{flex:1 1 0;min-height:0;overflow-y:auto;scrollbar-width:thin}
.sx .xovw>.xform{flex:1;min-height:0}
.sx .xpay .xtasklist{flex:1 1 0;min-height:0;overflow-y:auto;scrollbar-width:thin}
.sx .xchk.lock{opacity:.45}
.sx .xrc .xrhead{padding:14px 16px;flex:none}
.sx .xrc .xrin{flex:none;height:268px;display:flex;flex-direction:column}
.sx .xrc .xrlist{flex:1 1 auto;overflow-y:auto;scrollbar-width:thin;min-height:0}
.sx .xrc .xrsel{width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 8px;background:transparent;border:0;border-bottom:1px solid #85858d36;color:var(--ink);font:inherit;font-size:14px;cursor:pointer;text-align:left}
.sx .xrc .xrsel .xrr{display:flex;align-items:center;gap:8px}
.sx .xrc .xrexp .xchev{transform:rotate(180deg)}
.sx .xrc .xrsel .xrd{color:var(--muted);font-size:13px}
.sx .xrc .xrexp .xrsel{border-bottom:0}
.sx .xrc .xrin>.xempty{flex:1;display:grid;place-items:center;text-align:center;padding:0 16px;color:var(--accent);font-size:clamp(15px,1.38vw,21px)}
.sx .xrc .xrexp{display:flex;flex-direction:column;min-height:100%}
.sx .xrc .xrmid{flex:1 1 auto;min-height:0;padding:0 16px 8px;display:flex;flex-direction:column;gap:6px}
.sx .xrc .xrnt{font-size:10px;gap:3px;flex:1;min-height:0;display:flex;flex-direction:column}
.sx .xrc .xrnt textarea.xin.xtxt{flex:1;min-height:0;font-size:12px !important;padding:7px 10px;resize:none;font-family:inherit;line-height:1.35}
.sx .xrc .xrnt textarea.xin.xtxt:focus{border-color:#494a50}
.sx .xrc .xrnt textarea.xin.xtxt[readonly]{cursor:default}
.sx .xrc .xrmsg{flex:1;display:grid;place-items:center;text-align:center;color:var(--accent);font-size:clamp(15px,1.38vw,21px)}
.sx .xrc .xrbtns{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:4px 8px 12px;margin-top:auto}
.sx .xrc .xrstep{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:6px 0 10px;padding-top:10px;border-top:1px solid #85858d36}
.sx .xrc .xrstep small{display:block;font-size:12px;color:var(--muted);margin-top:2px}
.sx .xrc .xrstl{font-size:14px;color:var(--accent)}
.sx .xrc .xrstl.bad,.sx .xrc .xrbad{color:#ff6b5a}
.sx .xrc .xdtile{width:40px;height:40px;flex:none;border-radius:var(--r-tile);background:#44454a;display:grid;place-content:center;text-align:center;line-height:1}
.sx .xrc .xdtile b{font-size:18px;font-weight:400}
.sx .xrc .xdtile small{font-size:9px;letter-spacing:.06em;color:var(--muted);margin-top:2px}
.sx .xrc{overflow:hidden;contain:size;min-height:0}
.sx .xrc>section{flex:none}
.sx .xrc .xrch{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
.sx .xrc .xrch .xelist{flex:1 1 auto;min-height:0;overflow-y:auto;scrollbar-width:thin}
.sx .xrc .xamt{margin-right:6px}
.sx .xrc .xrow .xicons{margin-left:6px}
.sx .xerr{font-size:12px;color:#ff6b5a;padding:0 0 8px 8px;line-height:1.3}
.sx .xerr.ok{color:var(--accent)}
.sx .xfull{grid-column:1/-1}
.sx .xdrop{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:52px;padding:0 10px 0 12px;border:1px dashed #5b5c63;border-radius:var(--r-field);font-size:13px;color:var(--muted)}
.sx .xdrop.over{border-color:var(--accent)}
.sx .xdrop.bad{border-color:#ff6b5a;color:#ff6b5a}
.sx .xrfile{display:flex;align-items:center;gap:10px;min-height:44px;border-top:1px solid #85858d36;font-size:14px}
.sx .xrfile .xt{flex:1;min-width:0}
/* One padding on all four sides for the four Overview cards; nothing inside adds more at the bottom. */
.sx .xoc{display:flex;flex-direction:column;min-width:0;min-height:0;padding:var(--lbd-sub-top) 14px var(--lbd-sub-bottom)}
.sx .xpay{padding-top:var(--lbd-sub-top);padding-bottom:var(--lbd-sub-bottom)}
.sx .xh3{margin:0 0 var(--lbd-sub-under);display:flex;align-items:center;gap:7px;font-size:var(--lbd-sub-font);line-height:var(--lbd-sub-icon);font-weight:400;color:#fff}
.sx .xhi{width:var(--lbd-sub-icon);height:var(--lbd-sub-icon);color:var(--accent)}
.sx .xtm{flex:1;display:flex;gap:4px;min-height:0;margin-top:0;padding-bottom:0}
.sx .xtc{display:flex;flex-direction:column;gap:4px;min-width:0}
.sx .xtb{min-height:30px;display:flex;flex-direction:column;justify-content:space-between;padding:7px 8px;border-radius:var(--r-tile);background:#00000033;border:1px solid var(--line);min-width:0;overflow:hidden}
.sx .xtc:first-child .xtb{background:#a8ce3818}
.sx .xtb small,.sx .xlv small{font-size:10px;color:var(--muted);white-space:nowrap}
.sx .xtb b{font-weight:400;font-size:14px;white-space:nowrap}
.sx .xlv{flex:1;display:flex;flex-direction:column;justify-content:space-between;padding:2px 0 0;min-height:0}
.sx .xlt{display:flex;flex-direction:column;gap:6px}
.sx .xer{display:flex;justify-content:space-between;align-items:center}
.sx .xer small{font-size:11px;color:var(--muted)}
.sx .xer span{font-size:14px;color:#fff}
.sx .xmid{flex:1;display:flex;flex-direction:column;justify-content:center;gap:10px;border-top:1px solid var(--line);margin-top:6px;min-height:0}
.sx .xer b{font-weight:400;font-size:14px;color:var(--accent);line-height:1.1;text-align:right}
.sx .xseg{display:flex;gap:2px;height:16px}
.sx .xseg i{flex:1;border-radius:2px;background:#ffffff14}
.sx .xseg i.on{background:#a8ce38}
.sx .xrws{display:flex;flex-direction:column;gap:6px}
.sx .xln{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:6px}
.sx .xln span{font-size:14px;color:#fff}
.sx{--mg:8px}
.sx .xbp{flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:0;padding:2px 0 0;min-height:0}
.sx .xbr{flex:1;display:flex;justify-content:space-between;align-items:center;position:relative;padding-left:calc(3px + var(--mg));min-height:0}
.sx .xbr + .xbr{border-top:1px solid var(--line)}
.sx .xbr::before{content:"";position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:2px;background:var(--rc)}
.sx .xbr small{font-size:11px;color:var(--muted)}
.sx .xbr b{font-weight:400;font-size:14px;color:var(--rc)}
.sx .xag{flex:1;display:flex;flex-direction:column;justify-content:space-between;padding:2px 0 0;min-height:0}
.sx .xrt{display:flex;align-items:center;gap:var(--mg)}
.sx .xrt .xdt{width:8px;height:8px;border-radius:50%;flex:none}
.sx .xrt small{flex:1;font-size:11px;color:var(--muted)}
.sx .xrt b{font-weight:400;font-size:14px;color:#fff}
.sx .xag .xrt{flex:1}
.sx .xagb{display:flex;gap:3px;flex:1;align-items:center}
.sx .xagb i{border-radius:3px;min-width:10px;height:16px}
.sx .xagk{display:contents}
.sx .xagk div{flex:1;display:flex;align-items:center;gap:var(--mg);border-top:1px solid var(--line)}
.sx .xagk .xdt{width:8px;height:8px;border-radius:50%;flex:none}
.sx .xagk small{flex:1;font-size:11px;color:var(--muted)}
.sx .xagk b{font-weight:400;font-size:14px}
.sx .xwide{display:flex;align-items:center;gap:12px;background:#00000026;border:1px solid var(--line);border-radius:var(--r-tile);padding:8px 12px}
.sx .xwide svg{width:22px;height:22px;color:var(--accent);flex:none}
.sx .xwide b{font-weight:400;font-size:clamp(16px,1.6vw,22px);line-height:1.15}
.sx .xwide div{display:flex;flex-direction:column;min-width:0}
.sx .xwide small{font-size:10px;color:var(--muted)}
.sx .xwide .xr{margin-left:auto;text-align:right;font-size:12px;color:var(--ink)}
.sx .xrow{display:flex;align-items:center;gap:10px;min-height:48px}
.sx .xrow.done .xt{text-decoration:line-through;color:var(--muted)}
.sx .xchk{width:20px;height:20px;flex:none;display:grid;place-items:center;padding:0;border-radius:6px;border:1px solid #5c5d64;background:#2a2b30;color:#1a0d03}
.sx .xchk.on{background:var(--accent);border-color:var(--accent)}
.sx .xchk.lock{cursor:default}
.sx .xpay .xchk.on{background:var(--muted);border-color:var(--muted)}
.sx .xchk.xsp{visibility:hidden;border:0;background:none}
.sx .xchk.lock.on{background:var(--muted);border-color:var(--muted)}
.sx .xchk svg{width:14px;height:14px}
.sx .xmain{display:flex;align-items:center;gap:10px;flex:1;min-width:0;text-align:left;padding:6px 0}
.sx .xname{display:grid;flex:1;min-width:0}
.sx .xt{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:14px}
.sx .xname small{font-size:12px;color:var(--muted)}
.sx .xname small.late{color:#ff6b5a}
.sx .xamt{font-size:14px;white-space:nowrap}
.sx .xamt.miss{color:var(--accent)}
.sx .xsub{display:flex;align-items:center;gap:10px;padding:2px 0 10px 32px}
.sx .xsubtxt{display:grid;flex:1;min-width:0;font-size:13px}
.sx .xsubtxt small{font-size:12px;color:var(--muted)}
.sx .xicons,.sx .xtiles{display:flex;gap:8px}
.sx .xtile{width:44px;height:44px;flex:none;display:grid;place-items:center;border-radius:var(--r-tile);border:1px solid #46474d;background:linear-gradient(150deg,#44454a,#26272c 80%);box-shadow:0 5px 10px #0004}
.sx .xtile svg{width:22px;height:22px;color:var(--accent)}
.sx .xtile.go{background:var(--accent);border-color:var(--accent)}
.sx .xtile.go svg{color:#1a0d03}
.sx .xtile.bad svg{color:#ff6b5a}
.sx .xtile.sm{width:34px;height:34px;border-radius:var(--r-tile)}
.sx .xtile.sm svg{width:17px;height:17px}
.sx .xtile:disabled{opacity:.45}
.sx .xfields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 16px;padding:16px clamp(12px,1.65vw,23px)}
.sx .xfield{display:grid;gap:5px;font-size:12px;color:var(--muted);min-width:0}
.sx .xin{width:100%;min-height:42px;height:42px;box-sizing:border-box;border:1px solid #494a50;border-radius:var(--r-field);background:#28292d;padding:0 12px;font-size:15px;color:var(--ink);outline:none}
.sx .xin:focus{border-color:var(--accent)}
.sx .xin:focus-visible{outline:none}
.sx .xin::placeholder{color:#7c7d85;opacity:1}
.sx .xform>.xhead{min-height:58px;height:58px;padding-top:0;padding-bottom:0}
.sx .xdate{position:relative;display:block}
.sx .xdate .xin{position:relative;color:transparent;cursor:pointer}
.sx .xdate .xin::-webkit-datetime-edit{opacity:0}
.sx .xdate .xin::-webkit-calendar-picker-indicator{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.sx .xdate .xdtxt{position:absolute;left:12px;top:0;bottom:0;display:flex;align-items:center;font-size:15px;color:var(--ink);pointer-events:none}
.sx .xdate .xdtxt.ph{color:#7c7d85}
.sx .xdate .xdico{position:absolute;right:12px;top:50%;width:18px;height:18px;margin-top:-9px;color:var(--muted);pointer-events:none}
.sx .xswitch{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:14px;color:var(--ink);align-self:end;min-height:42px}
.sx .xsw{width:46px;height:26px;border-radius:13px;background:#53545a;position:relative;flex:none;transition:background .2s}
.sx .xsw i{position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .2s}
.sx .xsw.on{background:var(--accent)}
.sx .xsw.on i{left:23px}
.sx .xinline{display:flex;flex-direction:column;gap:15px;min-height:0}
.sx .xinline>.xhead{flex:none;height:58px;min-height:58px;padding-top:0;padding-bottom:0}
.sx .xinline>.xfields{flex:1;min-height:0;overflow-y:auto;grid-template-columns:repeat(2,minmax(0,1fr));align-content:start;scrollbar-width:thin}
.sx .xinline>.xfields>.xfield:nth-child(-n+2){grid-column:1/-1}
.sx.xediting *{pointer-events:none}
.sx.xediting .xinline,.sx.xediting .xinline *{pointer-events:auto}
.sx .xinline>.xhead,.sx .xinline>.xeditcard{outline:2px solid #fff;outline-offset:-2px}
.sx .xinline .xbtn.go{background:#fff;border-color:#fff;color:#1a1b1e}
.sx .xinline>.xhead h2{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sx .xinline>.xhead .heading-label{min-width:0;flex:1}
.sx .xactions{grid-column:1/-1;display:flex;justify-content:flex-end;gap:10px;padding-top:4px}
.sx .xbtn{width:var(--btn-cancel-w);justify-content:center;text-align:center;white-space:nowrap;min-height:40px;padding:0;border-radius:var(--r-tile);border:1px solid #5b5c63;background:transparent;color:var(--ink);font-size:13px}
.sx .xbtn.go{width:var(--btn-w);background:var(--accent);border-color:var(--accent);color:#1a0d03}
.sx .xbtn:disabled{opacity:.5}
.sx .xsubmit{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px clamp(12px,1.65vw,23px)}
.sx .xsubmit small{display:block;font-size:12px;color:var(--muted);margin-top:2px}
.sx .xdlg{position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:#000a;padding:16px}
.sx .xdlgbox{width:min(360px,100%);padding:20px;display:grid;gap:10px}
.sx .xbtn.xdel{width:40px;display:inline-flex;align-items:center;justify-content:center}
.sx .xbtn.xdel .sx-icon{width:18px;height:18px}
.sx .xdlgbox p{font-size:14px;color:var(--muted)}
.sx .xdlgbox .xtiles{justify-content:flex-end;gap:10px;margin-top:6px}
.sx .xdlgbox .heading-label{display:flex;align-items:center;gap:10px}
@media (max-width:700px){
.sx .xtl{contain:none}
.sx .desktop-main>.xpane{grid-area:auto !important;position:static;overflow:visible;order:2}
.sx .desktop-main.xopen>.quick-links{order:3}
.sx .xscroll{position:static;overflow:visible;padding:0}
.sx .xfields{grid-template-columns:minmax(0,1fr)}
.sx .sx-shell{padding:10px 12px 96px}
.sx .topbar{min-height:52px;padding:6px 10px;gap:10px;margin:0 0 14px}
.sx .launcher{padding:3px 12px 3px 2px}
.sx .launcher img{width:30px;height:30px}
.sx .brand{display:none}
.sx .search-form{flex:1 1 auto;width:auto;min-width:0;margin-left:0}
.sx .profile{width:34px;height:34px}
.sx .navwrap,.sx .navwrap.narrow{display:none}
.sx .hdrmore{display:none}
.sx .desktop-main,.sx .desktop-secondary{grid-template-columns:minmax(0,1fr);gap:12px}
.sx .desktop-main>*{grid-area:auto !important}
.sx .desktop-main>.column{grid-template-rows:none}
.sx .desktop-main>:nth-child(4):not(.xovw),.sx .desktop-main>:nth-child(6):not(.xovw){min-height:0;max-height:none;overflow:visible}
.sx .desktop-main>.surface,.sx .desktop-main>.column>.surface{height:auto}
.sx .desktop-secondary{margin-top:12px}
.sx .welcome{min-height:0;flex-wrap:wrap;padding:14px}
.sx .shortcuts{grid-template-columns:repeat(2,minmax(0,1fr))}
.sx .tile{min-height:92px;padding:8px 6px;text-align:center}
.sx .tile.blank:not(.keep){display:none}
.sx .resources-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
.sx .task-content{flex-wrap:wrap;gap:14px}
.sx .task-ring{width:84px}
.sx .date-row,.sx .update-row{min-width:0}
.sx .row-copy{overflow-wrap:anywhere}
.sx .supportpanel p{max-width:none}
.sx .pagehead{margin:0 0 12px;flex-wrap:wrap}
.sx .stack{margin:0;max-width:none}
.sx .rowline,.sx .rowline.tri{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}
.sx .field{min-width:0}
.sx .quad{grid-template-columns:minmax(0,1fr)}
.sx .jobrow{padding:12px}
.sx .morepanel{right:0;max-width:calc(100vw - 24px)}
.sx .modal{padding:16px}
}
`;

// Tasks icon in the same line style as the Support tile icons: three rows, the first ticked.
const L_Meter = ({ strokeWidth = 1.2 }) => jsxs("svg", { className: "sxi", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [jsx("circle", { cx: "12", cy: "12", r: "9" }), jsx("path", { d: "M1 12H3M21 12H23" }), jsx("rect", { x: "5.6", y: "9.7", width: "3.2", height: "4.6" }), jsx("rect", { x: "10.4", y: "9.7", width: "3.2", height: "4.6" }), jsx("rect", { x: "15.2", y: "9.7", width: "3.2", height: "4.6" })] });
const L_Tasks = ({ className }) => jsxs("svg", { className: "sxi" + (className ? " " + className : ""), viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: [jsx("path", { fillRule: "evenodd", d: "M5 11.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M3.854 2.146a.5.5 0 0 1 0 .708l-1.5 1.5a.5.5 0 0 1-.708 0l-.5-.5a.5.5 0 1 1 .708-.708L2 3.293l1.146-1.147a.5.5 0 0 1 .708 0m0 4a.5.5 0 0 1 0 .708l-1.5 1.5a.5.5 0 0 1-.708 0l-.5-.5a.5.5 0 1 1 .708-.708L2 7.293l1.146-1.147a.5.5 0 0 1 .708 0m0 4a.5.5 0 0 1 0 .708l-1.5 1.5a.5.5 0 0 1-.708 0l-.5-.5a.5.5 0 0 1 .708-.708l.146.147 1.146-1.147a.5.5 0 0 1 .708 0" })] });
// Generic edit icon for the whole app (the square pen), same line style as the other new dress icons.
const L_Filter = ({ strokeWidth = 1.2, className }) => jsx("svg", { className: "sxi" + (className ? " " + className : ""), viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: jsx("path", { d: "M22 3H2l8 9.46V19l4 2v-8.54z" }) });
const L_Grip = ({ strokeWidth = 1.2, className }) => jsxs("svg", { className: "sxi" + (className ? " " + className : ""), viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [jsx("path", { d: "M4 6h16" }), jsx("path", { d: "M4 12h16" }), jsx("path", { d: "M4 18h16" })] });
const L_SquarePen = ({ strokeWidth = 1.2, className }) => jsxs("svg", { className: "sxi" + (className ? " " + className : ""), viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [jsx("path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }), jsx("path", { d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" })] });

const STAGES = [["r1", "R1", "Undergrounds"], ["r2", "R2", "Rough In"], ["r3", "R3", "Fit Off"]];
const APP_STAGE = ["r4", "", "Appliances"];
// The four stage cards. The inspection shown on a card is the AroFlo task named R1, R2 or R3: R1 sits on Undergrounds, R2 on Rough In, and R3 on Appliances (it is booked with the appliances visit). Fit Off has none.
const CARDS = [["r1", "Undergrounds", ["r1", "R1"]], ["r2", "Rough In", ["r2", "R2"]], ["r4", "Appliances", ["r3", "R3"]]];
const NP_SAMPLE = { builder: "Escape Homes", address: "12 Sample Street, Geelong VIC 3220" };
const SX_UPDATES = [["System Upgrade This Weekend", "Access May Be Limited", "Today"], ["Policy Review", "Safety And Compliance", "2 Days Ago"]];
const SX_DATES = [["10", "Nov", "Team Meeting", "10:00 AM"], ["15", "Nov", "Training Session", "1:00 PM"], ["22", "Nov", "Company Event", "All Day"]];
const SX_QUICK = [["Document Library", "policies"], ["Forms", "checklist"], ["Support", "help"]];
const SX_RES = [["Templates", "policies"], ["Guides", "book"], ["SOPs", "resources"]];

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
  return jsxs("label", { className: "field", children: [
    jsx("span", { children: label }),
    jsx("input", { className: "inp", "aria-label": label, value: v, placeholder: placeholder || "", maxLength: maxLength || 30, disabled, onChange: (e) => setV(e.target.value), onBlur: () => { if (v.trim() !== (value || "")) onSave(v.trim()); } })
  ] });
}

// A field that only shows what AroFlo sent. It cannot be typed in.
const properCaseText = (x) => String(x || "").toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());
function ROField({ label, value, placeholder, aria, done }) {
  return jsxs("label", { className: "field", children: [
    jsx("span", { children: label }),
    jsx("input", { className: "inp ro" + (done ? " done" : ""), "aria-label": typeof label === "string" ? label : aria, value: value || "", placeholder: placeholder || "", readOnly: true, tabIndex: -1 })
  ] });
}
// How many details are still empty on a property: BPC, consent, house connect, and the AroFlo task number of each of the three stages.
const supportGaps = (j) => ["consent", "hc"].filter((k) => !String(j[k] || "").trim()).length + [STAGES[0], STAGES[1], APP_STAGE].filter(([k]) => !String((j[k] || {}).t || "").trim()).length + ["r1", "r2", "r3"].filter((k) => !String((j[k] || {}).it || "").trim()).length;
// The Recycled Water Overview tiles. Everything comes from AroFlo: a stage task Completed with its inspection task still Not Started means that inspection needs booking; R3 needs booking once the Appliances task is scheduled; Booked And Upcoming is any inspection scheduled today or later.
const aroIs = (v, w) => String(v || "").trim().toLowerCase() === w;
const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const REC_TESTS = {
  all: () => true,
  tb1: (j) => aroIs((j.r1 || {}).st, "completed") && aroIs((j.r1 || {}).ist, "not started"),
  tb2: (j) => aroIs((j.r2 || {}).st, "completed") && aroIs((j.r2 || {}).ist, "not started"),
  tb3: (j) => !!(j.r4 || {}).sd && aroIs((j.r3 || {}).ist, "not started"),
  booked: (j) => ["r1", "r2", "r3"].some((k) => (j[k] || {}).isd && (j[k] || {}).isd >= todayISO()),
  missing: (j) => supportGaps(j) > 0
};
const REC_TILES = [["all", "Total Properties", L_Droplets, "Properties"], ["tb1", "To Book R1", L_ClipboardCheck, "To Book"], ["tb2", "To Book R2", L_ClipboardCheck, "To Book"], ["tb3", "To Book R3", L_ClipboardCheck, "To Book"], ["booked", "Booked And Upcoming", L_CalendarDays, "Scheduled"], ["missing", "Missing Tasks", L_FileText, "Properties"]];

const card = (title, iconName, children, key, extra) => jsxs("section", { className: `card surface${extra ? " " + extra : ""}`, "aria-label": title, children: [
  jsx("div", { className: "card-heading", children: jsx("div", { className: "heading-label", children: [iconName ? sxIcon(iconName) : null, jsx("h2", { children: title })] }) }),
  jsx("div", { className: "card-rows", children })
] }, key || title);

// Payroll and Finance home tiles: id (the existing screen it opens), label, icon, small line.
const PAYROLL_TILE = ["payroll", "Payroll", L_Banknote, "This Week"];
const PAYFIN_TILES = [["expenses", "Expenses", L_Wallet, "Weekly"], ["financereceipts", "Receipts", L_Receipt, "To Check"], ["financeeom", "End Of Month", L_CalendarCheck, "Month End"]];

// One screen, two departments: Support (the default) and Payroll and Finance (dept "payfin"), which share the same new look.
function SupportScreen({ onBack, nav, bell, onAvatar, dept, counts, onTile, expensesApi, receiptsApi, focusApi, profilesApi }) {
  const payfin = dept === "payfin";
  const cult = dept === "culture";
  const [fin, setFin] = useState(null);
  useEffect(() => {
    if (!payfin) return void 0;
    let live = true;
    const load = () => profileApi("/api/support/finstats").then((j) => { if (live) setFin(j && j.ok ? j : { ok: false }); }).catch(() => { if (live) setFin({ ok: false }); });
    load();
    const t = setInterval(load, 1800000);
    return () => { live = false; clearInterval(t); };
  }, [payfin]);
  const [payOn, setPayOn] = useState(false);
  const [expOn, setExpOn] = useState(false);
  const [rcpOn, setRcpOn] = useState(false);
  const [pay, setPay] = useState(null);
  useEffect(() => {
    if (!payfin) return void 0;
    let live = true;
    profileApi("/api/support/payroll").then((j) => { if (live) setPay(j && j.ok ? j : { ok: false }); }).catch(() => { if (live) setPay({ ok: false }); });
    return () => { live = false; };
  }, [payfin, payOn]);
  const [payHold, setPayHold] = useState(null);
  const tickPay = (r) => {
    if (!pay || !pay.run) return;
    const done = !r.done;
    if (done) { setPayHold(r.id); setTimeout(() => setPayHold(null), CHECK_HOLD_MS); }
    setPay((p) => ({ ...p, rows: p.rows.map((x) => x.id === r.id ? { ...x, done } : x) }));
    profileApi("/api/support/payroll", { method: "POST", body: JSON.stringify({ run: pay.run.id, id: r.id, done }) }).catch(() => setPay((p) => ({ ...p, rows: p.rows.map((x) => x.id === r.id ? { ...x, done: !done } : x) })));
  };
  const [focus, setFocus] = useState("today");
  const [taskAdd, setTaskAdd] = useState(false);
  const [orderKind, setOrderKind] = useState("");
  const [profOn, setProfOn] = useState(false);
  const [profPeople, setProfPeople] = useState(null);
  const [profSel, setProfSel] = useState("");
  const [profTab, setProfTab] = useState(0);
  const [profPay, setProfPay] = useState(null);
  useEffect(() => {
    if (!cult || !profOn || profPeople) return void 0;
    let live = true;
    profileApi("/api/xero/staff").then((j) => { if (live) setProfPeople(j && Array.isArray(j.employees) ? j.employees : []); }).catch(() => { if (live) setProfPeople([]); });
    return () => { live = false; };
  }, [cult, profOn]);
  useEffect(() => {
    const who = (profPeople || []).find((x) => (x.id || x.name) === profSel);
    if (!cult || !who || !who.id) { setProfPay(null); return void 0; }
    let live = true;
    setProfPay(null);
    profileApi("/api/xero/staffpay?id=" + encodeURIComponent(who.id)).then((j) => { if (live) setProfPay(j && j.found ? j : { found: false }); }).catch(() => { if (live) setProfPay({ found: false }); });
    return () => { live = false; };
  }, [cult, profSel, profPeople]);
  const [kindMenu, setKindMenu] = useState(false);
  const [dragO, setDragO] = useState(null);
  const [nt, setNt] = useState({ title: "", due: "", note: "", rep: "", who: "" });
  const [editOrig, setEditOrig] = useState(null);
  const [editId, setEditId] = useState(null);
  const [delAsk, setDelAsk] = useState(false);
  const [tickedIds, setTickedIds] = useState([]);
  const [tickHold, setTickHold] = useState([]);
  const [detId, setDetId] = useState(null);
  useEffect(() => { setDetId(null); }, [focus]);
  const [pane, setPane] = useState("home");
  const [shown, setShown] = useState("home");
  const [fade, setFade] = useState("in");
  const [anim, setAnim] = useState(false);
  const [rowLock, setRowLock] = useState(null);
  const mainRef = React.useRef(null);
  const goPane = (next) => {
    if (next === pane) return;
    setPane(next);
    if (next !== "home" && mainRef.current && window.innerWidth > 700) setRowLock(getComputedStyle(mainRef.current).gridTemplateRows);
    setFade("out");
    setTimeout(() => { setShown(next); setAnim(true); setFade("in"); if (next === "home") setRowLock(null); }, 230);
  };
  useEffect(() => { if (expensesApi && expensesApi.onPane) expensesApi.onPane(payfin && expOn); }, [expOn]);
  const [jobs, setJobs] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState(null);
  const [openId, setOpenId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [adding, setAdding] = useState({ address: "", client: "", bpc: "" });
  const [npOpen, setNpOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [modal, setModal] = useState(null);
  useEffect(() => {
    if (payfin || cult) return;
    profileApi("/api/support/recycled").then((j) => { if (j && j.ok) setJobs(j.jobs); else setErr(String(j && j.error || "Support could not be read.")); }).catch((e) => setErr(String(e && e.message || "Support could not be read.")));
  }, []);
  const [gapsOnly, setGapsOnly] = useState(false);
  const [syncing, setSyncing] = useState(false);
  // Every property is looked up in AroFlo by its address and every field on its screens is filled from there. One property when its screen is open, or the whole list in rounds. Only the AroFlo fields are taken over, so the inspection choices made meanwhile are never lost.
  const mergeAro = (rows) => {
    const by = {}; rows.forEach((x) => { by[x.id] = x; });
    setJobs((cur) => cur ? cur.map((x) => { const n = by[x.id]; if (!n) return x; const m = { ...x, bpc: n.bpc || "", consent: n.consent || "", hc: n.hc || "", client: n.client || x.client || "", pn: n.pn || "", ap: n.ap || "", ja: n.ja || "", ae: n.ae || "" }; ["r1", "r2", "r3", "r4"].forEach((k) => { m[k] = { ...x[k], it: (n[k] || {}).it || "", ist: (n[k] || {}).ist || "", isd: (n[k] || {}).isd || "", ie: (n[k] || {}).ie || "", t: (n[k] || {}).t || "", st: (n[k] || {}).st || "", ss: (n[k] || {}).ss || "", sa: (n[k] || {}).sa || "", se: (n[k] || {}).se || "", sd: (n[k] || {}).sd || "", ld: (n[k] || {}).ld ? 1 : 0 }; }); return m; }) : cur);
  };
  const syncAro = async (id) => {
    setSyncing(true);
    const since = new Date().toISOString();
    try {
      for (let n = 0; n < 60; n++) {
        const j = await profileApi("/api/support/recycled/sync?" + (id ? "id=" + encodeURIComponent(id) : "since=" + encodeURIComponent(since)));
        if (!(j && j.ok && Array.isArray(j.jobs))) { setErr("AroFlo: " + String(j && j.error || "the details could not be read.")); break; }
        mergeAro(j.jobs);
        setErr(j.error ? "AroFlo: " + j.error : "");
        if (id || j.error || !j.remaining || !j.processed) break;
      }
    } catch (e) { setErr("AroFlo: " + String(e && e.message || "the details could not be read.")); }
    setSyncing(false);
  };
  const syncKey = (view === "recycled" || view === "recyclist") && jobs ? (openId || "all") : "";
  useEffect(() => { if (syncKey) syncAro(syncKey === "all" ? "" : syncKey); }, [syncKey]);
  const save = (next, after) => {
    const before = jobs;
    setJobs(next);
    setBusy(true);
    profileApi("/api/support/recycled", { method: "PUT", body: JSON.stringify({ jobs: next }) }).then((j) => { if (j && j.ok) { setErr(""); if (after) after(); } else { setJobs(before); setErr(String(j && j.error || "That did not save.")); } }).catch((e) => { setJobs(before); setErr(String(e && e.message || "That did not save.")); }).finally(() => setBusy(false));
  };
  const setJob = (id, patch) => save(jobs.map((j) => j.id === id ? { ...j, ...patch } : j));
  const setStage = (id, k, patch, after) => save(jobs.map((j) => j.id === id ? { ...j, [k]: { ...j[k], ...patch } } : j), after);
  const addJob = () => {
    const address = adding.address.trim();
    if (!address) return;
    save([{ id: `r${Date.now().toString(36)}`, address, client: adding.client.trim(), bpc: adding.bpc.trim(), consent: "", hc: "", ref1: "", ref2: "", ug: "", r1: { s: "" }, r2: { s: "" }, r3: { s: "" }, r4: { s: "" } }, ...jobs]);
    setAdding({ address: "", client: "", bpc: "" });
  };
  const list = jobs || [];
  const placed = list.map((j) => ({ j, p: supportPlace(j) }));
  const count = (key) => placed.filter((x) => x.p.key === key).length;
  const open = list.length - count("done");
  const goHome = () => { setView(null); setNpOpen(false); setOpenId(null); };
  const selfId = payfin ? "payfin" : cult ? "culture" : "support";
  const pick = (id) => { setMore(false); if (id === selfId) goHome(); else nav.onPick(id); };
  const goSupport = (v, id) => { if (v === "tasks") { nav.onPick("todo"); return; }
    setModal(null); setMore(false); setNpOpen(false); setOpenId(id || null); setView(v); };
  const sample = (label) => setModal({ title: label, body: jsx("p", { className: "note", children: "Module preview. Connect your intranet data to populate this view." }) });
  const unread = bell && bell.unreadCount || 0;

  const NAV_ICON = { home: "home", operations: "cogs", support: "headset", company: "briefcase", audit: "checklist", culture: "people", payfin: "finance" };
  const navButton = (it) => jsxs("button", { type: "button", onClick: () => pick(it.id), "aria-label": it.label, title: it.label, "aria-current": it.id === selfId ? "page" : void 0, className: it.id === selfId ? "selected" : "", children: [sxIcon(NAV_ICON[it.id] || "grid")] }, it.id);
  const moreRow = (it) => jsxs("button", { type: "button", className: "morerow", disabled: !!it.noClick, onClick: () => pick(it.id), children: [it.icon(false), jsx("span", { children: it.label })] }, it.id);
  const onSearch = (e) => {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get("query") || "").trim().toLowerCase();
    if (!q) return;
    const hits = [];
    [...nav.main, ...nav.more].filter((it) => !it.noClick && it.label.toLowerCase().includes(q)).forEach((it) => hits.push([it.label, () => { setModal(null); pick(it.id); }]));
    (payfin || cult ? [] : [["New Projects", "newprojects"], ["Recycled Water", "recycled"], ["Compliance Certificates", "certs"]]).filter(([n]) => n.toLowerCase().includes(q)).forEach(([n, v]) => hits.push([`Support, ${n}`, () => goSupport(v)]));
    if (!payfin && !cult && `${NP_SAMPLE.builder} ${NP_SAMPLE.address}`.toLowerCase().includes(q)) hits.push([`New Projects, ${NP_SAMPLE.address}`, () => { goSupport("newprojects"); setNpOpen(true); }]);
    (payfin || cult ? [] : list).filter((j) => `${j.address} ${j.client || ""}`.toLowerCase().includes(q)).slice(0, 12).forEach((j) => hits.push([`Recycled Water, ${j.address}`, () => goSupport("recycled", j.id)]));
    setModal({ title: "Search results", body: hits.length ? hits.map(([label, go]) => jsxs("button", { type: "button", className: "menu-row", onClick: go, children: [jsx("span", { children: label }), sxIcon("arrow")] }, label)) : jsx("p", { className: "note", children: "No matching items." }) });
  };

  const header = jsxs("header", { className: "topbar surface", children: [
    jsx("button", { type: "button", className: "launcher", onClick: goHome, "aria-label": "Support home", children: jsx("img", { src: DFP_LOGO_SRC, alt: "" }) }),
    jsx("p", { className: "brand", children: "Reservoir" }),
    jsxs("form", { className: "search-form", role: "search", onSubmit: onSearch, children: [sxIcon("search"), jsx("label", { className: "sx-sr", htmlFor: "sx-search", children: "Search Reservoir" }), jsx("input", { id: "sx-search", type: "search", name: "query", placeholder: "Search People, Resources, Forms…", required: true })] }),
    jsxs("div", { className: "topact", children: [
      jsxs("button", { type: "button", className: "notification", onClick: () => bell && bell.onBell && bell.onBell(), "aria-label": unread > 0 ? `Notifications, ${unread} waiting` : "Notifications", children: [sxIcon("bell"), unread > 0 ? jsx("span", { className: "badge", children: unread > 9 ? "9+" : unread }) : null] }),
      jsx("button", { type: "button", className: "profile", onClick: () => onAvatar && onAvatar(), "aria-label": "Profile", children: jsx(StaffAvatar, { name: SEED_USER_NAME || "Tayler", size: 38 }) }),
      jsxs("button", { type: "button", className: "notification hdrmore", onClick: () => setMore(!more), "aria-expanded": more, "aria-label": "More", title: "More", children: sxIcon("more") })
    ] }),
    more ? jsxs("div", { children: [jsx("div", { style: { position: "fixed", inset: 0, zIndex: 20 }, onClick: () => setMore(false) }), jsx("div", { className: "morepanel surface", role: "menu", children: nav.more.map(moreRow) })] }) : null
  ] });
  const navBar = (home) => jsxs("div", { className: home ? "navwrap" : "navwrap narrow", children: [
    jsxs("nav", { className: "topnav surface", "aria-label": "Main menu", children: [
      ...nav.main.map(navButton)
    ] }),
    jsx("div", { className: "navalert", "aria-hidden": "true", children: nav.main.map((it) => jsx("div", { children: DEPT_ALERT[it.id] > 0 ? jsx("span", { style: { backgroundColor: it.id === "payfin" ? "#A8CE38" : navAccentColour(it.id) } }) : null }, it.id)) })
  ] });
  const modalEl = modal ? jsx("div", { className: "modalback", onClick: () => setModal(null), children: jsxs("div", { className: "modal", role: "dialog", "aria-label": modal.title, onClick: (e) => e.stopPropagation(), children: [jsx("button", { type: "button", className: "modalclose", "aria-label": "Close", onClick: () => setModal(null), children: "×" }), jsx("h2", { children: modal.title }), modal.body] }) }) : null;
  const errEl = err ? jsx("p", { className: "note red", style: { margin: "0 4px 12px" }, children: err }, "err") : null;
  const pageHead = (title, onBackClick) => jsxs("div", { className: "pagehead", children: [jsxs("button", { type: "button", className: "backbtn", onClick: onBackClick, children: [jsx(L_ChevronLeft, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: onBackClick === goHome ? "Support" : "Back" })] }), jsx("h1", { children: title })] });
  const shell = (content, opts) => jsxs("div", { className: "sx", style: payfin ? { "--accent": "#A8CE38" } : cult ? { "--accent": "#ff873f" } : { "--accent": "var(--bs-accent)" }, children: [jsx("style", { children: SX_CSS }), jsx("svg", { "aria-hidden": "true", width: 0, height: 0, style: { position: "absolute", overflow: "hidden", color: payfin ? "#A8CE38" : cult ? "#ff873f" : "var(--bs-accent)" }, dangerouslySetInnerHTML: { __html: `<defs>${SX_RIBBON}</defs>` } }), jsxs("div", { className: "sx-shell", children: [header, opts && opts.home ? null : navBar(false), errEl, content] }), modalEl] });
  const chip = (on, label, onClick) => jsx("button", { type: "button", className: "chip", onClick, "aria-pressed": on, children: label }, label);
  const heading = (label, icon2, onClick) => jsxs("div", { className: "heading-label", children: [icon2, jsx("h2", { children: label })] });

  const openJob = openId ? list.find((x) => x.id === openId) : null;
  if ((view === "recycled" || view === "recyclist") && openJob) {
    const j = openJob;
    const stageCards = ([k, name, insp]) => {
      const st = j[k] || { s: "" };
      const ix = j[insp[0]] || {};
      const read = !!j.ja;
      const head = [`${insp[1]} Task`, read && !ix.it ? jsx("span", { style: { color: "var(--accent)" }, children: " (Missing)" }) : ""];
      return [
        card(k === "r1" && st.ld ? "Lead In/Dry Tap" : name, "checklist", [
          jsxs("div", { className: "rowline tri", children: [
            jsx(ROField, { label: "AroFlo Task", value: st.t, placeholder: syncing ? "Reading AroFlo" : "" }),
            jsx(ROField, { label: "AroFlo Status", value: properCaseText(st.st), placeholder: syncing && !st.sa ? "Reading AroFlo" : "" }),
            jsx(ROField, { label: "AroFlo Substatus", value: properCaseText(st.ss) })
          ] }, "a"),
          st.se ? jsx("p", { className: "note red", style: { marginTop: 8 }, children: st.se }, "e") : null
        ], k),
        card(`${insp[1]} Inspection`, "checklist", [
          jsxs("div", { className: "rowline tri", children: [
            jsx(ROField, { label: head, aria: `${insp[1]} Task`, value: ix.it }),
            jsx(ROField, { label: `${insp[1]} Status`, value: properCaseText(ix.ist), done: /^completed$/i.test(String(ix.ist || "").trim()) }),
            jsx(ROField, { label: `${insp[1]} Scheduled`, value: ix.isd ? fmtDMY(parseISO(ix.isd)) : "" })
          ] }, "b"),
          ix.ie ? jsx("p", { className: "note red", style: { marginTop: 8 }, children: ix.ie }, "i") : null
        ], k + "i", "insp")
      ];
    };
    return shell(jsxs("div", { children: [
      pageHead("Recycled Inspection Details", () => setOpenId(null)),
      jsxs("div", { className: "stack", children: [
        jsx("section", { className: "card surface", children: [jsx("div", { className: "addr", children: j.address }, "a"), j.ae ? jsx("p", { className: "note red", style: { marginTop: 8 }, children: j.ae }, "e") : null] }),
        jsxs("div", { className: "quad", children: [
          card("The Numbers", "checklist", [
            jsxs("div", { className: "rowline", children: [
              jsx(ROField, { label: "Client", value: j.client, placeholder: syncing && !j.ja ? "Reading AroFlo" : "" }),
              jsx(ROField, { label: "Consent Number", value: j.consent }),
              jsx(ROField, { label: "HC/PS Number", value: j.hc })
            ] }, "a")
          ], "numbers", "wide"),
          ...CARDS.flatMap(stageCards)
        ] })

      ] })
    ] }));
  }
  if (view === "recyclist") {
    const rows = list.filter((j) => REC_TESTS[filter] ? REC_TESTS[filter](j) : true).map((j) => ({ j }));
    const field = { className: "inp" };
    return shell(jsxs("div", { children: [
      pageHead((REC_TILES.find((t) => t[0] === filter) || ["", "Recycled Water"])[1], () => setView("recycled")),
      jsxs("div", { className: "stack", children: [
        !jobs ? jsx("p", { className: "note", children: "Loading." }, "load") : rows.length === 0 ? jsx("p", { className: "note", children: "Nothing here." }, "none") : null,
        ...rows.map(({ j }) => jsx("button", { type: "button", className: "jobrow surface", onClick: () => setOpenId(j.id), "aria-label": `Open ${j.address}`, children: [
          jsx("div", { style: { display: "flex", gap: 4, flexShrink: 0 }, children: STAGES.map(([k, label]) => { const sv = (j[k] || {}).s; return jsx("div", { className: `stagebox${sv === "done" ? " done" : sv === "booked" ? " booked" : ""}`, children: label }, k); }) }),
          jsx("div", { className: "addr", style: { flexGrow: 1, minWidth: 0 }, children: j.address }),
          supportGaps(j) > 0 ? jsxs("span", { className: "missing", children: [sxIcon("checklist"), `${supportGaps(j)} Missing`] }) : null,
          jsx("span", { className: "chev", children: sxIcon("arrow") })
        ] }, j.id)),
        card("Add A Property", "plus", [
          jsxs("div", { className: "rowline", children: [
            jsx("input", { ...field, "aria-label": "Property Address", placeholder: "Address", maxLength: 200, value: adding.address, onChange: (e) => setAdding({ ...adding, address: e.target.value }), style: { flexBasis: "100%" } }),
            jsx("input", { ...field, "aria-label": "Client", placeholder: "Client", maxLength: 80, value: adding.client, onChange: (e) => setAdding({ ...adding, client: e.target.value }), style: { flex: "1 1 0" } }),
            jsx("input", { ...field, "aria-label": "BPC Certificate Number", placeholder: "BPC Certificate Number", maxLength: 30, value: adding.bpc, onChange: (e) => setAdding({ ...adding, bpc: e.target.value }), style: { flex: "1 1 0" } })
          ] }, "a"),
          jsx("button", { type: "button", className: "primary", style: { marginTop: 10 }, onClick: addJob, disabled: busy || !adding.address.trim() || !jobs, children: "Add Property" }, "b")
        ], "add")
      ] })
    ] }));
  }
  if (view === "newprojects" && npOpen) {
    const folder = (title, iconName, note) => card(title, iconName, jsx("p", { className: "note", children: note }));
    return shell(jsxs("div", { children: [
      pageHead("New Project", () => setNpOpen(false)),
      jsxs("div", { className: "stack", children: [
        jsxs("section", { className: "card surface", children: [jsx("div", { className: "note", children: NP_SAMPLE.builder }), jsx("div", { className: "addr", children: NP_SAMPLE.address })] }),
        folder("POs", "finance", "Nothing here yet. Purchase orders with prices will be kept here."),
        folder("Documents", "policies", "Nothing here yet. Plans, colours and other documents the team can read, and the No Prices copies of each PO, will be kept here."),
        folder("Summary", "news", "Nothing here yet. The consent to connect and the plumbing summary of the job will show here.")
      ] })
    ] }));
  }
  if (view === "newprojects") {
    return shell(jsxs("div", { children: [
      pageHead("New Projects", goHome),
      jsx("div", { className: "stack", children: jsxs("button", { type: "button", className: "jobrow surface", onClick: () => setNpOpen(true), "aria-label": `Open ${NP_SAMPLE.address}`, children: [
        jsxs("div", { style: { flexGrow: 1, minWidth: 0 }, children: [jsx("div", { className: "note", children: `${NP_SAMPLE.builder} (sample)` }), jsx("div", { className: "addr", children: NP_SAMPLE.address })] }),
        jsx("span", { className: "chev", children: sxIcon("arrow") })
      ] }) })
    ] }));
  }
  if (view === "certs") {
    return shell(jsxs("div", { children: [
      pageHead("Compliance Certificates", goHome),
      jsx("div", { className: "stack", children: card("To Issue", "checklist", jsx("p", { className: "note", children: "Nothing here yet. Jobs will appear once a Fit Off goes to invoice." })) })
    ] }));
  }

  // Support home, in the new look. Sample cards keep their sample content for now.
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
  const tiles = [["New Projects", L_FolderPlus, 1, "To Load", "newprojects"], ["Recycled Water", L_Droplets, jobs ? open : 0, "Open", "recycled"], ["Book Water Meter", L_Meter, 0, "Coming Soon", "watermeter"], ["Compliance Certificates", L_ClipboardCheck, 0, "To Issue", "certs"], ["Daily Tasks", L_Tasks, 0, "To Do", "tasks"]];
  const tileEl = ([label, Icon, n, sub, v]) => jsxs("button", { type: "button", className: payfin && (v === "payroll" ? payOn && pane === "home" : v === "expenses" && expensesApi ? expOn && pane === "home" : v === "financereceipts" && receiptsApi ? rcpOn && pane === "home" : v === "home" ? pane === "home" && !payOn && !expOn && !rcpOn : pane === v) ? "tile on" : "tile", onClick: v === "watermeter" ? void 0 : () => payfin ? (v === "payroll" ? (setExpOn(false), setRcpOn(false), setPayOn(true), goPane("home")) : v === "expenses" && expensesApi ? (setPayOn(false), setRcpOn(false), setExpOn(true), goPane("home")) : v === "financereceipts" && receiptsApi ? (setPayOn(false), setExpOn(false), setRcpOn(true), goPane("home")) : (setPayOn(false), setExpOn(false), setRcpOn(false), v === "home" ? goPane("home") : expensesApi ? goPane(v) : onTile && onTile(v))) : goSupport(v), "aria-label": v === "home" ? "Dashboard Home" : `${label}, ${n} ${sub}`, "aria-current": payfin && (v === "payroll" ? payOn && pane === "home" : v === "expenses" && expensesApi ? expOn && pane === "home" : v === "financereceipts" && receiptsApi ? rcpOn && pane === "home" : v === "home" ? pane === "home" && !payOn && !expOn && !rcpOn : pane === v) ? "page" : void 0, children: [n > 0 ? jsx("span", { className: "count", children: n }) : null, jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label }), ] }, label);
  const CULT_TILES = [["home", "Dashboard", L_Dash, false, true], ["staff", "Team Profiles", L_Users], ["performance", "Performance", L_Handshake, true], ["teamcontracts", "Onboarding", L_UserPlus], ["offboarding", "Offboarding", L_UserMinus, true], ["policyadmin", "Policies", L_FileText]];
  const cultTile = ([v, label, Icon, off]) => { const n = counts && counts[v] || 0; const isOn = v === "home" ? !profOn : v === "staff" ? profOn : false; return jsxs("button", { type: "button", className: isOn ? "tile on" : "tile", disabled: !!off, "aria-current": isOn ? "page" : void 0, onClick: off ? void 0 : v === "home" ? () => setProfOn(false) : v === "staff" ? () => setProfOn(true) : () => onTile && onTile(v), "aria-label": n > 0 ? `${label}, ${n} waiting` : label, children: [n > 0 ? jsx("span", { className: "count", children: n }) : null, jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, v); };
  const CULT_CHANGES = [["teambank", "Account"], ["teamsuper", "Super"], ["teamprofile", "Profile"]];
  const cultChanges = jsxs("section", { className: "quick-links surface", "aria-label": "Team Changes", children: [
    jsx("div", { className: "card-heading", children: heading("Team Changes", jsx(L_Users, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true })) }),
    jsx("div", { className: "card-rows", children: CULT_CHANGES.map(([v, l]) => { const n = counts && counts[v] || 0; return jsxs("button", { type: "button", className: "quick-row", onClick: () => onTile && onTile(v), "aria-label": n > 0 ? `${l}, ${n} waiting` : l, children: [jsx("strong", { children: l }), jsxs("span", { style: { display: "flex", alignItems: "center", gap: 8, marginLeft: "auto" }, children: [n > 0 ? jsx("span", { className: "task-count", style: { background: "var(--accent)", color: "#1a0d03" }, children: n }) : null, sxIcon("arrow")] })] }, v); }) })
  ] });
  const blankTile = (i) => jsx("button", { type: "button", className: cult ? "tile blank keep" : "tile blank", disabled: true, "aria-hidden": "true", tabIndex: -1 }, `b${i}`);
  const rowBtn = (label, inner, cls) => jsx("button", { type: "button", className: cls, onClick: () => sample(label), children: inner }, label);
  const recDash = view === "recycled";
  const welcome = jsxs("section", { className: "welcome surface xfin", children: [jsx("svg", { className: "corner-ribbon", "aria-hidden": "true", focusable: "false", dangerouslySetInnerHTML: { __html: '<use href="#sx-corner-ribbon" width="100%" height="100%"/>' } }), jsx("div", { children: jsx("h1", { children: recDash ? "Recycled Water" : payfin ? "Finance" : cult ? "Workplace Culture" : "Business Support" }) })] });
  const fApi = focusApi ? focusApi : { none: true, people: [], tasks: [], group: cult ? "Workplace Culture" : payfin ? "Finance" : "Support", onToggle() {}, onUntick() {}, onEdit() {}, onAdd() {}, onArchive() {}, onOrder() {} };
  const fTasks = fApi ? fApi.tasks : null;
  const tdy = todayISO();
  const fOpen = fTasks ? fTasks.filter((t) => !t.done) : [];
  const fOpenToday = fOpen.filter((t) => t.due && t.due <= tdy);
  const byTitle = (x, y) => String(x.title).localeCompare(String(y.title), void 0, { sensitivity: "base", numeric: true });
  const isDaily = (t) => !!(t.repeat && t.repeat.type === "daily");
  const kindRank = (t) => { const k = t.repeat && t.repeat.type; return k === "daily" ? 0 : k === "weekly" ? 1 : k === "monthly" ? 2 : 3; };
  const ordOf = (t) => Number(t.ord) > 0 ? Number(t.ord) : 1e9;
  const fToday = (fTasks ? fTasks.filter((t) => (!t.done && t.due && t.due <= tdy) || tickHold.includes(t.id)) : fOpenToday).slice().sort((x, y) => (kindRank(x) - kindRank(y)) || (kindRank(x) < 3 ? ordOf(x) - ordOf(y) : 0) || byTitle(x, y));
  const fTotal = fOpen.slice().sort(byTitle);
  const dailyList = fOpen.filter((t) => !!(t.repeat && t.repeat.type === (orderKind || "daily"))).map((t, i) => ({ t, i })).sort((a, b) => ((Number(a.t.ord) > 0 ? Number(a.t.ord) : 1e9) - (Number(b.t.ord) > 0 ? Number(b.t.ord) : 1e9)) || a.i - b.i).map((o) => o.t);
  const tickTask = (t) => { setDetId(null); setTickedIds((l) => l.includes(t.id) ? l : [...l, t.id]); setTickHold((l) => l.includes(t.id) ? l : [...l, t.id]); setTimeout(() => setTickHold((l) => l.filter((x) => x !== t.id)), CHECK_HOLD_MS); fApi.onToggle(t.id); };
  const untickTask = (t) => { setTickedIds((l) => l.filter((x) => x !== t.id)); fApi.onUntick(t.id); };
  const fDoneToday = (fTasks || []).filter((t) => t.done && (tickedIds.includes(t.id) || t.doneOn === tdy));
  const doneToday = fDoneToday.length > 0;
  const startEdit = (t) => { setTaskAdd(false); setEditId(t.id); setEditOrig(t.repeat || null); setNt({ title: t.title, due: t.due || "", note: t.note || "", rep: t.repeat && t.repeat.type ? t.repeat.type : "", who: t.assignedTo || "" }); };
  const closeForm = () => { setTaskAdd(false); setEditId(null); setEditOrig(null); setNt({ title: "", due: "", note: "", rep: "", who: "" }); };
  const addTask = () => {
    const title = nt.title.trim();
    if (!title) return;
    const dd = nt.due ? parseISO(nt.due) : null;
    const o = (editId ? editOrig : null) || {};
    const repeat = nt.rep === "daily" ? { type: "daily" } : nt.rep === "weekly" ? { type: "weekly", dow: o.type === "weekly" ? o.dow : dd ? (dd.getDay() + 6) % 7 : 0 } : nt.rep === "monthly" ? { type: "monthly", dom: o.type === "monthly" ? o.dom : dd ? dd.getDate() : 1 } : null;
    const data = { title, note: nt.note.trim(), due: nt.rep === "monthly" && nt.due ? nextBusinessDay(nt.due) : nt.due || "", repeat, assignedTo: nt.who || "" };
    if (editId) fApi.onEdit(editId, data); else fApi.onAdd(data);
    closeForm();
  };
  const editForm = (isNew) => jsxs("form", { className: "xtedit", onSubmit: (e) => { e.preventDefault(); addTask(); }, children: [
    jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(isNew ? L_Plus : L_SquarePen, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: isNew ? "Add Task" : "Edit Task" }) })] }) }),
    jsxs("label", { className: "xfield", children: ["Task Name", jsx("input", { className: "xin", autoFocus: true, value: nt.title, onChange: (e) => setNt({ ...nt, title: e.target.value }) })] }),
    jsxs("label", { className: "xfield", children: ["Details", jsx("textarea", { className: "xin xtxt", value: nt.note, onChange: (e) => setNt({ ...nt, note: e.target.value }) })] }),
    jsxs("div", { className: "xtwo", children: [
      jsxs("div", { className: "xfield", children: [isNew ? "Start Date" : "Date", jsxs("div", { className: "xdate", children: [
        jsx("input", { className: "xin", "aria-label": "Due date", type: "date", value: nt.due, onClick: (e) => { try { e.currentTarget.showPicker && e.currentTarget.showPicker(); } catch (_) {} }, onChange: (e) => setNt({ ...nt, due: e.target.value }) }),
        jsx("span", { className: "xdtxt" + (nt.due ? "" : " ph"), children: nt.due ? fmtDMY(parseISO(nt.due)) : "Select Date" }),
        jsx(L_CalendarDays, { className: "xdico", strokeWidth: 1.4 })
      ] })] }),
      jsxs("label", { className: "xfield", children: ["Frequency", jsxs("select", { className: "xin", value: nt.rep, onChange: (e) => setNt({ ...nt, rep: e.target.value }), children: [
        jsx("option", { value: "", children: "Does Not Repeat" }), jsx("option", { value: "daily", children: "Daily" }), jsx("option", { value: "weekly", children: "Weekly" }), jsx("option", { value: "monthly", children: "Monthly" })
      ] })] })
    ] }),
    jsxs("label", { className: "xfield", children: ["Assigned To", jsxs("select", { className: "xin", value: nt.who || "", onChange: (e) => setNt({ ...nt, who: e.target.value }), children: [
      jsx("option", { value: "", children: "Not Assigned" }),
      ...[...new Set([...((fApi && fApi.people) || []), ...(nt.who ? [nt.who] : [])])].sort((a, b) => preferredFull(a).localeCompare(preferredFull(b), "en-AU", { sensitivity: "base" })).map((n) => jsx("option", { value: n, children: preferredFull(n) }, n))
    ] })] }),
    jsxs("div", { className: "xrow", children: [
      isNew ? null : jsx("button", { type: "button", className: "xbtn xdel", "aria-label": "Archive task", onClick: () => setDelAsk(true), children: jsx(L_Archive, { className: "sx-icon", strokeWidth: 1.4 }) }),
      jsx("button", { type: "button", className: "xbtn", onClick: closeForm, children: "Cancel" }),
      jsx("button", { type: "submit", className: "xbtn go", disabled: !nt.title.trim(), children: "Confirm Changes" })
    ] }),
    delAsk ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface", role: "dialog", "aria-label": "Archive Task", children: [
      jsxs("div", { className: "heading-label", children: [jsx(L_Archive, { className: "sx-icon", strokeWidth: 1.2 }), jsx("h2", { children: "Archive Task" })] }),
      jsx("p", { children: "This task will stop and move to history." }),
      jsxs("div", { className: "xtiles", children: [
        jsx("button", { type: "button", className: "xbtn", onClick: () => setDelAsk(false), children: "Cancel" }),
        jsx("button", { type: "button", className: "xbtn go", onClick: () => { const id = editId; setDelAsk(false); closeForm(); if (fApi && fApi.onArchive) fApi.onArchive(id); }, children: "Confirm Archive" })
      ] })
    ] }) }) : null
  ] });
  const tasks = fTasks
    ? jsxs("section", { className: "tasks surface", "aria-label": "Today's Focus", children: [
      jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [sxIcon("target"), jsx("div", { children: jsx("h2", { children: "Today’s Focus" }) })] }) }),
      jsxs("div", { className: "task-content", children: [
        jsx("div", { className: "task-ring", style: { background: `conic-gradient(var(--accent) 0 ${fOpen.length ? Math.round(fOpenToday.length / fOpen.length * 100) : 0}%,#53545a 0)` }, "aria-label": `${fOpenToday.length} due today`, children: jsx("div", { children: jsx("strong", { children: fOpenToday.length }) }) }),
        jsx("div", { className: "task-list", children: [["all", fOpen.length, "Workspace Tasks"], ["today", fOpenToday.length, "Due Today"], ["done", fDoneToday.length, "Completed Today"]].map(([k, n, l]) => jsxs("button", { type: "button", key: k, className: "task-item xfocus" + (focus === k ? " on" : ""), "aria-pressed": focus === k, onClick: () => setFocus(k), children: [jsx("span", { className: "task-num", children: n }), jsx("span", { children: l }), sxIcon("arrow")] })) })
      ] })
    ] })
    : jsxs("section", { className: "tasks surface", "aria-label": "Today's Focus", children: [
    jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [sxIcon("target"), jsx("div", { children: jsx("h2", { children: "Today’s Focus" }) })] }) }),
    jsxs("div", { className: "task-content", children: [
      jsx("div", { className: "task-ring", "aria-label": "3 active tasks", children: jsx("div", { children: jsx("strong", { children: "3" }) }) }),
      jsx("div", { className: "task-list", children: [[2, "Due Today"], [1, "Due This Week"]].map(([n, l]) => rowBtn(l, [jsx("span", { className: "task-count", children: n }, "c"), jsx("span", { children: l }, "l"), sxIcon("arrow")], "task-item")) })
    ] })
  ] });
  const focusList = fTasks ? (focus === "today" ? fToday : focus === "done" ? fDoneToday : orderKind ? dailyList : fTotal) : [];
  const dailyView = !!fTasks && !!orderKind && focus === "all";
  const dragStart = (e, t, idx) => {
    e.preventDefault();
    const box = e.currentTarget.closest(".xtasklist");
    if (!box) return;
    const rects = Array.from(box.querySelectorAll("[data-xo]")).map((r) => r.getBoundingClientRect());
    if (!rects[idx]) return;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) { }
    setDragO({ id: t.id, from: idx, to: idx, y0: e.clientY, dy: 0, mids: rects.map((r) => r.top + r.height / 2), h: rects[idx].height });
  };
  const dragMove = (e) => {
    if (!dragO) return;
    const dy = e.clientY - dragO.y0;
    const cy = dragO.mids[dragO.from] + dy;
    let to = dragO.from, best = Infinity;
    dragO.mids.forEach((m, i) => { const d = Math.abs(m - cy); if (d < best) { best = d; to = i; } });
    setDragO({ ...dragO, dy, to });
  };
  const dragEnd = () => {
    const d = dragO;
    setDragO(null);
    if (!d || d.to === d.from || !fApi || !fApi.onOrder) return;
    const ids = dailyList.map((x) => x.id);
    const [m] = ids.splice(d.from, 1);
    ids.splice(d.to, 0, m);
    const changes = [];
    ids.forEach((id, k) => { const x = dailyList.find((y) => y.id === id); if (x && Number(x.ord) !== k + 1) changes.push({ id, ord: k + 1 }); });
    if (changes.length) fApi.onOrder(changes);
  };
  const rowShift = (i) => {
    if (!dragO) return void 0;
    if (i === dragO.from) return { transform: `translateY(${dragO.dy}px)`, position: "relative", zIndex: 3, background: "#34353a", boxShadow: "0 4px 14px #0008", borderRadius: 8 };
    const sh = dragO.from < dragO.to && i > dragO.from && i <= dragO.to ? -dragO.h : dragO.from > dragO.to && i >= dragO.to && i < dragO.from ? dragO.h : 0;
    return { transform: `translateY(${sh}px)`, transition: "transform 180ms ease" };
  };
  const updates = fTasks
    ? jsxs("section", { className: "updates surface xtl", "aria-label": focus === "today" ? "Tasks due today" : "All tasks", children: [
      editId || taskAdd ? editForm(!editId) : null,
      editId || taskAdd ? null : jsxs("div", { className: "card-heading", children: [
        jsxs("div", { className: "heading-label", children: [jsx(L_Tasks, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: focus === "today" ? "Due Today" : focus === "done" ? "Completed Today" : orderKind ? `${orderKind[0].toUpperCase()}${orderKind.slice(1)} Tasks` : `${fApi.group} Tasks` }) })] }),
        focus === "all" && !fApi.none ? jsxs("span", { className: "xhb", children: [jsx("button", { type: "button", className: "xplus", "aria-label": "Add task", "aria-expanded": taskAdd, onClick: () => { setEditId(null); setNt({ title: "", due: "", note: "", rep: "", who: "" }); setTaskAdd((v) => !v); }, children: jsx(L_Plus, { strokeWidth: 1.4 }) }), jsx("button", { type: "button", className: "xplus" + (orderKind || kindMenu ? " on" : ""), "aria-label": "Put daily, weekly or monthly tasks in order", "aria-pressed": !!orderKind, onClick: () => { setDragO(null); if (orderKind) { setOrderKind(""); setKindMenu(false); } else setKindMenu((v) => !v); }, children: jsx(L_Filter, { strokeWidth: 1.4 }) })] }) : null
      ] }),
      kindMenu && !orderKind && !editId && !taskAdd ? jsx("div", { className: "xkinds", role: "group", "aria-label": "Choose which tasks to put in order", children: [["daily", "Daily"], ["weekly", "Weekly"], ["monthly", "Monthly"]].map(([k, l]) => jsx("button", { type: "button", key: k, onClick: () => { setOrderKind(k); setKindMenu(false); }, children: l })) }) : null,
      editId || taskAdd ? null : focusList.length ? jsx("div", { className: "card-rows xtasklist", children: (focus === "today" && focusList.some((x) => x.id === detId) ? focusList.filter((x) => x.id === detId) : focusList).flatMap((t, ti) => [jsxs("div", { className: "update-row xtask", ...(dailyView ? { "data-xo": "1", style: rowShift(ti) } : {}), children: [
        focus === "today" ? (tickHold.includes(t.id) ? jsx("button", { type: "button", className: "xchk on", role: "checkbox", "aria-checked": true, "aria-label": `${t.label || t.title} done`, children: jsx(L_Check, { strokeWidth: 2 }) }) : jsx("button", { type: "button", className: "xchk", role: "checkbox", "aria-checked": false, "aria-label": `Mark ${t.label || t.title} done`, onClick: () => tickTask(t) })) : focus === "done" ? jsx("button", { type: "button", className: "xchk on", role: "checkbox", "aria-checked": true, "aria-label": `Mark ${t.title} not done`, onClick: () => untickTask(t), children: jsx(L_Check, { strokeWidth: 2 }) }) : null,
        focus === "today" ? [jsx("span", { className: "row-copy xdnm", children: jsx("strong", { children: t.label || t.title }) }, "n"), jsx("small", { className: "xtdue" + (String(t.note || "").trim() ? " xhd" : "") + (t.due && t.due < tdy ? " xover" : ""), children: t.due ? fmtDMY(parseISO(t.due)) : "No Due Date" }, "d")] : focus === "done" ? [jsx("span", { className: "row-copy xdnm", children: jsx("strong", { children: t.label || t.title }) }, "n"), t.doneBy ? jsx("small", { className: "xdby", children: String(t.doneBy).split(" ")[0] }, "m") : null] : focus === "all" ? [dailyView ? jsx("span", { className: "xon", children: String(ti + 1).padStart(2, "0") }, "o") : null, jsx("span", { className: "row-copy xdnm", children: jsx("strong", { children: t.label || t.title }) }, "n"), jsx("small", { className: "xtdue xhd" + (!t.done && t.due && t.due < tdy ? " xover" : ""), children: t.due ? fmtDMY(parseISO(t.due)) : "No Due Date" }, "d")] : jsxs("span", { className: "row-copy", children: [jsx("strong", { children: t.label || t.title }), jsx("small", { className: !t.done && t.due && t.due < tdy ? "xover" : undefined, children: t.due ? fmtDMY(parseISO(t.due)) : "No Due Date" })] }),
        focus === "all" ? (dailyView ? jsx("button", { type: "button", className: "xgrip", "aria-label": `Hold and drag to move ${t.title}`, onPointerDown: (e) => dragStart(e, t, ti), onPointerMove: dragMove, onPointerUp: dragEnd, onPointerCancel: dragEnd, onContextMenu: (e) => e.preventDefault(), children: jsx(L_Grip, { className: "sx-icon" }) }) : jsx("button", { type: "button", className: "xedt", "aria-label": `Edit ${t.title}`, onClick: () => startEdit(t), children: jsx(L_SquarePen, { className: "sx-icon" }) })) : null,
        focus === "today" && String(t.note || "").trim() ? jsx("button", { type: "button", className: "xedt xdet", "aria-label": detId === t.id ? `Hide details of ${t.title}` : `Show details of ${t.title}`, "aria-expanded": detId === t.id, onClick: () => setDetId(detId === t.id ? null : t.id), style: { transform: detId === t.id ? "rotate(-90deg)" : "rotate(90deg)" }, children: sxIcon("arrow") }) : null
      ] }, t.id), ...(focus === "today" && detId === t.id && String(t.note || "").trim() ? [jsxs("div", { className: "xnote", children: [jsx("small", { className: "xnh", children: "Details" }), jsx("p", { children: t.note })] }, t.id + "n")] : [])]) }) : taskAdd ? null : jsx("h2", { className: "xempty", children: focus === "today" ? (doneToday ? "Tasks Completed Today" : "No Tasks Due Today") : focus === "done" ? "Nothing Completed Today" : `No ${fApi.group} Tasks` })
    ] })
    : jsxs("section", { className: "updates surface", "aria-label": "Company Updates", children: [
    jsxs("div", { className: "card-heading", children: [heading("Company Updates", sxIcon("news")), rowBtn("Company Updates", ["View All ", sxIcon("arrow")], "text-action")] }),
    jsx("div", { className: "card-rows", children: SX_UPDATES.map(([l, s, t]) => rowBtn(l, [jsx("span", { className: "update-dot" }, "d"), jsxs("span", { className: "row-copy", children: [jsx("strong", { children: l }), jsx("small", { children: s })] }, "c"), jsx("span", { className: "row-time", children: t }, "t")], "update-row")) })
  ] });
  const keyDates = jsxs("section", { className: "dates surface", "aria-label": "Key Dates", children: [
    jsxs("div", { className: "card-heading", children: [heading("Key Dates", sxIcon("calendar")), rowBtn("Calendar", ["View Calendar ", sxIcon("arrow")], "text-action")] }),
    jsx("div", { className: "card-rows", children: SX_DATES.map(([d, m, l, t]) => rowBtn(l, [jsxs("span", { className: "date-badge", children: [jsx("strong", { children: d }), jsx("small", { children: m })] }, "b"), jsxs("span", { children: [jsx("strong", { children: l }), jsx("small", { children: t })] }, "c"), sxIcon("arrow")], "date-row")) })
  ] });
  const quick = jsxs("section", { className: "quick-links surface", "aria-label": "Quick Links", children: [
    jsx("div", { className: "card-heading", children: heading("Quick Links", sxIcon("link")) }),
    jsx("div", { className: "card-rows", children: SX_QUICK.map(([l]) => rowBtn(l, [jsx("strong", { children: l }, "l"), sxIcon("external")], "quick-row")) })
  ] });
  const resources = jsxs("section", { className: "resources surface xf", "aria-label": "Resources", children: [
    jsx("div", { className: "card-heading", children: heading("Resources", sxIcon("resources")) }),
    jsx("div", { className: "resources-grid", children: SX_RES.map(([l, g]) => rowBtn(l, [sxIcon(g), jsx("span", { children: l }, "l")], "tile")) })
  ] });
  const help = jsxs("section", { className: "supportpanel surface xf", "aria-label": "Need Help?", children: [
    jsx("div", { className: "card-heading", children: heading("Need Help?", sxIcon("help")) }),
    jsx("p", { children: "Find answers, submit a request or contact support." }),
    jsxs("button", { type: "button", className: "primary", onClick: () => sample("Support"), children: ["Get Support ", sxIcon("arrow")] })
  ] });
  const aud = (n) => n == null ? "\u2014" : "$" + Math.round(n).toLocaleString("en-AU");
  const dayName = new Date().toLocaleString("en-AU", { weekday: "long", timeZone: "Australia/Melbourne" });
  const monthName = new Date().toLocaleString("en-AU", { month: "long" });
  const FD = fin && fin.ok ? fin : null;
  const expStats = (() => {
    if (!expensesApi || !RSV.expenseDates || !RSV.expenseWeeks) return null;
    const { expenses, paid, amounts } = expensesApi;
    const td = parseISO(tdy);
    const amtOf = (e, d, key) => e.fixed === false ? (amounts[key] != null ? amounts[key] : d === e.due ? e.amount : null) : e.amount;
    const sumRange = (from, to, unpaidOnly) => { let t = 0; expenses.forEach((e) => RSV.expenseDates(e, from, to).forEach((d) => { const key = `${e.id}|${d}`; if (unpaidOnly && paid[key]) return; t += Number(amtOf(e, d, key)) || 0; })); return t; };
    const w = RSV.expenseWeeks(td).find((x) => td >= x.start && td <= x.end);
    const ms = new Date(td.getFullYear(), td.getMonth(), 1), me = new Date(td.getFullYear(), td.getMonth() + 1, 0);
    return { range: w ? fmtDMY(w.start) + " to " + fmtDMY(w.end) : "", weekTotal: w ? sumRange(w.start, w.end, false) : 0, weekLeft: w ? sumRange(w.start, w.end, true) : 0, monthLeft: sumRange(ms, me, true) };
  })();
  const sup = FD ? [["Galvins", FD.suppliers.galvins], ["Samios", FD.suppliers.samios], ["Burnetts", FD.suppliers.burnetts]] : [["Galvins", null], ["Samios", null], ["Burnetts", null]];
  const maxSup = Math.max(1, ...sup.map((x) => x[1] || 0));
  const bl = FD ? FD.bills : null;
  const ico = (I) => jsx(I, { className: "sx-icon xhi", strokeWidth: 1.2, absoluteStrokeWidth: true });
  const xh = (I, t) => jsxs("h3", { className: "xh3", children: [ico(I), t] });
  const supW = (v) => (v > 0 ? v : 1);
  const supSorted = sup.map(([n, v]) => [n, v]).sort((x, y) => supW(y[1]) - supW(x[1]));
  const supTot = supSorted.reduce((t, x) => t + supW(x[1]), 0);
  const supBlk = (x, i) => jsxs("div", { className: "xtb", style: { flex: supW(x[1]) + " 1 0" }, children: [jsx("small", { children: x[0] }), jsx("b", { children: aud(x[1]) })] }, x[0]);
  const supCard = jsxs("section", { className: "surface xoc", "aria-label": "Supplier Invoices", children: [xh(L_FileText, "Supplier Invoices"), jsxs("div", { className: "xtm", children: [jsx("div", { className: "xtc", style: { flex: "1 1 0" }, children: supBlk(supSorted[0]) }), jsx("div", { className: "xtc", style: { flex: "1 1 0" }, children: supSorted.slice(1).map(supBlk) })] })] });
  const billRow = (label, amt, col) => jsxs("div", { className: "xbr", style: { "--rc": col }, children: [jsx("small", { children: label }), jsx("b", { children: aud(amt) })] }, label);
  const billTot = bl && bl.total ? bl.total.v : null;
  const billCard = jsxs("section", { className: "surface xoc", "aria-label": "Bills To Pay", children: [xh(L_Wl, "Bills To Pay"), jsxs("div", { className: "xbp", children: [billRow("Total Bills", billTot, "#ffffff"), billRow("Overdue", bl ? bl.overdue.v : null, "#e5484d"), billRow("Due Today", bl ? bl.today.v : null, "#a8ce38"), billRow("End Of Week", bl ? bl.week.v : null, "#e8872b"), billRow(monthName, bl ? bl.month.v : null, "#8a8a93")] })] });
  const expCard = jsxs("section", { className: "surface xoc", "aria-label": "Expenses", children: [xh(L_Wl, "Expenses"), jsxs("div", { className: "xlv", children: [jsxs("div", { className: "xlt", children: [jsx("small", { children: expStats ? expStats.range : "" }), jsxs("div", { className: "xer", children: [jsx("small", { children: "Week Total" }), jsx("span", { children: aud(expStats ? expStats.weekTotal : null) })] }), ] }), jsxs("div", { className: "xmid", children: [jsxs("div", { className: "xer", children: [jsx("small", { children: "Week Remaining" }), jsx("b", { children: aud(expStats ? expStats.weekLeft : null) })] }), jsx("div", { className: "xseg", children: Array.from({ length: 22 }, (_, i) => jsx("i", { className: expStats && expStats.weekTotal > 0 && i < Math.round((expStats.weekTotal - expStats.weekLeft) / expStats.weekTotal * 22) ? "on" : "" }, i)) })] }), jsxs("div", { className: "xrws", children: [jsxs("div", { className: "xln", children: [jsx("small", { children: monthName + " Remaining" }), jsx("span", { children: aud(expStats ? expStats.monthLeft : null) })] })] })] })] });
  const accRows = [["Operating", "operating", "#a8ce38"], ["Expenses", "expenses", "#a8ce38"], ["Team Expenses", "team", "#a8ce38"], ["Annual Budgets", "budgets", "#e8872b"], ["Reserve", "reserve", "#e5484d"], ["Amex", "amex", "#a8ce38"]];
  const accBal = FD && FD.accounts ? FD.accounts : {};
  const accMoney = (n) => n == null ? "\u2014" : (n < 0 ? "-" : "") + "$" + Math.abs(n).toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const accCard = jsxs("section", { className: "surface xoc xacc", "aria-label": "DFP Accounts", children: [xh(L_Landmark, "DFP Accounts"), jsx("div", { className: "xaccg", children: accRows.map(([l, k, c]) => jsxs("div", { className: "xar", children: [jsxs("small", { children: [jsx("svg", { className: "xac", viewBox: "0 0 8 8", "aria-hidden": true, children: jsx("path", { d: "M0 0L8 4L0 8Z", fill: c }) }), l] }), jsx("b", { style: k === "operating" ? { color: "var(--accent)" } : void 0, children: accMoney(accBal[k]) })] }, k)) })] });
  const agedRows = [["0 to 27 Days", FD ? FD.aged.a.v : null, "#a8ce38"], ["28 to 44 Days", FD ? FD.aged.b.v : null, "#e8872b"], ["> 45 Days", FD ? FD.aged.c.v : null, "#e5484d"]];
  const recCard = jsxs("section", { className: "surface xoc", "aria-label": "Receivables", children: [xh(L_Hg, "Receivables"), jsxs("div", { className: "xag", children: [jsxs("div", { className: "xrt", children: [jsx("span", { className: "xdt", style: { background: "#fff" } }), jsx("small", { children: "Total Receivables" }), jsx("b", { children: aud(FD ? FD.aged.a.v + FD.aged.b.v + FD.aged.c.v : null) })] }), jsx("div", { className: "xagb", children: agedRows.map(([l, v, c]) => jsx("i", { style: { flex: (v > 0 ? v : 1) + " 1 0", background: v == null ? "#ffffff1f" : c } }, l)) }), jsx("div", { className: "xagk", children: agedRows.slice().reverse().map(([l, v, c]) => jsxs("div", { children: [jsx("span", { className: "xdt", style: { background: c } }), jsx("small", { children: l }), jsx("b", { style: { color: c }, children: aud(v) })] }, l)) })] })] });
  const dmyOf = (iso) => String(iso || "").slice(0, 10).split("-").reverse().join(".");
  const dayOf = (iso) => { const d = parseISO(String(iso || "").slice(0, 10)); return d ? new Intl.DateTimeFormat("en-AU", { weekday: "long" }).format(d) : ""; };
  const payMoney = (n) => "$" + Number(n || 0).toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const payRows = pay && pay.ok && pay.rows ? pay.rows : [];
  const payEff = (r) => r.done && r.id !== payHold;
  const payNextRow = payRows.find((r) => !payEff(r));
  const payNextId = payNextRow ? payNextRow.id : null;
  const payToday = new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Melbourne" });
  const payLocked = !!(pay && pay.run && String(pay.run.paymentDate).slice(0, 10) > payToday);
  const payDue = !!(pay && pay.ok && pay.run && !payLocked && payRows.some((r) => !r.done));
  const payShown = [...payRows.filter((r) => !payEff(r)), ...payRows.filter((r) => payEff(r))];
  const payCard = jsxs("div", { className: "dates xf xovw xovt", children: [
    jsx("section", { className: "surface xovh", "aria-label": "Payroll Details", children: jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(L_Banknote, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Payroll Details" }) })] }) }) }),
    jsxs("section", { className: "updates surface xtl xpay xpayTop", "aria-label": "Payroll Totals", children: [
      jsxs("h3", { className: "xh3", children: [ico(L_CalendarDays), pay && pay.ok && pay.run && pay.run.periodStart && pay.run.periodEnd ? dmyOf(pay.run.periodStart) + " to " + dmyOf(pay.run.periodEnd) : "Payroll Week", pay && pay.ok && pay.run && (pay.run.filed || String(pay.run.paymentDate).slice(0, 10) !== payToday) ? jsx("span", { className: "xph" + (pay.run.filed ? " filed" : ""), children: pay.run.filed ? "Week Filed" : "New Week Posted" }) : null] }),
      pay && pay.ok && pay.run ? jsx("div", { className: "xptl", children: [["Gross", pay.totals ? payMoney(pay.totals.gross) : "\u2014"], ["PAYG", pay.totals ? payMoney(pay.totals.tax) : "\u2014"], ["Super", pay.totals ? payMoney(pay.totals.super) : "\u2014"], ["Net Pay", payMoney(pay.total)], ["Payment Date", String(pay.run.paymentDate).slice(0, 10) === payToday ? "Today" : dmyOf(pay.run.paymentDate)]].map(([l, v]) => jsxs("div", { children: [jsx("small", { children: l }), jsx("b", { className: v === "Today" ? "xtoday" : void 0, children: v })] }, l)) }) : null,
    ] }),
    jsxs("section", { className: "updates surface xtl xpay", "aria-label": "Payroll Payments", children: [
      xh(L_Banknote, "Payroll Payments"),
      pay == null ? jsx("h2", { className: "xempty", children: "Loading" }) : !pay.ok ? jsx("h2", { className: "xempty", children: "Payroll Could Not Be Read" }) : !pay.run ? jsx("h2", { className: "xempty", children: "No Pay Run Stored Yet" }) : jsxs("div", { className: "card-rows xtasklist", children: [
        ...payShown.map((r) => jsxs("div", { className: "update-row xtask xpr" + (r.done ? " done" : (!payLocked && r.id === payNextId ? " next" : "")) + (payLocked ? " xpre" : ""), children: [payLocked ? null : (r.done || r.id === payNextId) ? jsx("button", { type: "button", className: "xchk" + (r.done ? " on" : "") + (payLocked ? " lock" : ""), role: "checkbox", "aria-checked": r.done, "aria-disabled": payLocked, "aria-label": `Mark ${r.name} paid`, onClick: () => { if (!payLocked) tickPay(r); }, children: r.done ? jsx(L_Check, { strokeWidth: 2 }) : null }) : jsx("span", { className: "xchk xsp", "aria-hidden": "true" }), jsx("span", { className: "row-copy", children: jsx("strong", { children: r.name }) }), jsx("b", { className: "xpa", children: payMoney(r.net) })] }, r.id))
      ] }),
    ] })
  ] });
  const profList = (profPeople || []).filter((x) => !x.status || x.status === "ACTIVE");
  const profWho = profList.find((x) => (x.id || x.name) === profSel) || null;
  const profSeed = profWho && profilesApi && profilesApi.staff ? (profilesApi.staff.find((q) => normName(q.name) === normName(profWho.name) || (profWho.preferredName && normName(q.name) === normName(profWho.preferredName + " " + String(profWho.name).trim().split(/\s+/).pop()))) || null) : null;
  const pdmy = (iso) => iso ? fmtDMY(parseISO(iso)) : "";
  const pAct = (kind, v) => !v ? null : jsx("a", { className: "xpact", href: kind === "map" ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(v) : kind === "call" ? "tel:" + String(v).replace(/[^0-9+]/g, "") : "mailto:" + v, target: kind === "map" ? "_blank" : void 0, rel: "noopener noreferrer", "aria-label": kind === "map" ? "Open map" : kind === "call" ? "Call" : "Send email", children: jsx(kind === "map" ? L_MapPin : kind === "call" ? L_Phone : L_Mail, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) });
  const prow = (l, v, over, kind, wide, span) => jsxs("div", { className: "xpt" + (wide ? " wide" : "") + (span ? " " + span : ""), children: [jsxs("div", { children: [jsx("small", { children: l }), jsx("span", { className: (over ? "xover" : "") + (v ? "" : " none"), children: v || "Not Recorded" })] }), kind ? pAct(kind, v) : null] }, l);
  const pcell = (l, v, over, kind, grow) => jsxs("div", { className: "xcl", style: { flexGrow: grow }, children: [jsxs("div", { children: [jsx("small", { children: l }), jsx("span", { className: (over ? "xover" : "") + (v ? "" : " none"), children: v || "Not Recorded" })] }), kind ? pAct(kind, v) : null] }, l);
  const pline = (k, cells) => jsx("div", { className: "xprw", children: cells }, k);
  const pgrid = (k, items) => jsx("div", { className: "xpgrid", children: items }, k);
  const mask = (v) => { const t = String(v || "").replace(/\s/g, ""); return t ? "\u2022\u2022\u2022\u2022 " + t.slice(-3) : ""; };
  const pExpiry = (iso) => iso ? { v: pdmy(iso), over: iso < tdy } : { v: "" };
  const S = profSeed || {};
  const cE = (l, iso) => iso ? prow(l, pdmy(iso) + (iso < tdy ? ", expired" : ""), iso < tdy) : null;
  const cV = (l, v, wide) => v ? prow(l, v, 0, 0, wide) : null;
  const credSecs = [
    ["Licences", L_ClipboardCheck, [cV("Plumbing Registration Number", S.plumbRegNo), cE("Plumbing Registration Expiry", S.plumbRegExpiry), cV("Driver Licence Number", S.driverNo), cE("Driver Licence Expiry", S.driverExpiry), cV("Truck Licence Class", S.truckClass, 1), cV("Truck Licence Number", S.truckNo), cE("Truck Licence Expiry", S.truckExpiry), cV("Forklift Licence Number", S.forkliftNo), cE("Forklift Expiry", S.forkliftExpiry), cV("Excavator Licence Number", S.excavatorNo), cE("Excavator Expiry", S.excavatorExpiry)].filter(Boolean)],
    ["Compliance", L_FileSignature, [cV("White Card", S.whiteCard && S.whiteCard !== true ? String(S.whiteCard) : S.whiteCard ? "On file" : ""), cV("Working With Children Number", S.wwccNo), cE("Working With Children Expiry", S.wwccExpiry)].filter(Boolean)],
    ["Training", L_BookOpen, [cV("Unique Student Identifier", S.usi, 1), cE("First Aid Expiry", S.firstAidExpiry), cE("CPR Expiry", S.cprExpiry), ...(S.training || []).filter((t) => t.name).flatMap((t) => [prow("Additional Training", t.name, 0, 0, 1), cV("Date Completed", t.completed ? pdmy(t.completed) : ""), cE("Expiry", t.expiry)].filter(Boolean))].filter(Boolean)]
  ];
  const pm = (n) => n == null ? "" : "$" + Number(n).toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const phrs = (n) => n == null ? "" : `${Math.round(Number(n) * 100) / 100} hours`;
  const pp = profPay && profPay.found ? profPay : null;
  const W = profWho || {};
  const pEnd = W.commenced ? RSV.probationEnd(W.commenced) : "";
  const psup = pp && pp.superMemberships && pp.superMemberships[0];
  const perHr = (v) => v === null || v === void 0 ? "" : `${fmtMoney(v)} per hour`;
  const payCells = !pp ? [] : (pp.annualSalary > 0 ? [["Annual Salary", fmtMoney(pp.annualSalary).replace(/\.00$/, "")], ["Weekly Gross", fmtMoney(pp.annualSalary / 52)], ...(pp.weekHours > 0 ? [["Hourly Rate", perHr(pp.annualSalary / 52 / pp.weekHours)]] : [])] : [["Ordinary", perHr(pp.rates && pp.rates.ordinary)], ...(pp.hasOvertime ? [["Overtime < 2 Hours", perHr(pp.rates && pp.rates.ot15)], ["Overtime > 2 Hours", perHr(pp.rates && pp.rates.ot2)]] : [])]).concat(pp.superPct > 0 ? [["Superannuation", `${Math.round(pp.superPct * 10) / 10}%`]] : [], pp.leaveLoading === true ? [["Annual Leave Loading", `${Math.round(RSV.ANNUAL_LEAVE_LOADING * 1000) / 10}%`]] : []);
  const profTabs = [["Personal", [
      jsxs("div", { className: "xpcard", children: [
        jsxs("h3", { className: "xh3 xpsubtop", children: [ico(L_UserRound), "Personal Details"] }, "ph"),
        pline("n", [pcell("Name", W.name, 0, 0, 2), pcell("Preferred Name", W.preferredName, 0, 0, 1)]),
        pline("m", [pcell("Date Of Birth", W.dob ? pdmy(W.dob) : "", 0, 0, 1.3), pcell("Age", W.dob ? String(ageFrom(W.dob)) : "", 0, 0, 0.7), pcell("Mobile", W.mobile, 0, "call", 2)]),
        pline("a", [pcell("Address", W.address, 0, "map", 1)]),
        pline("pe", [pcell("Personal Email", W.personalEmail, 0, "mail", 1)]),
        pline("we", [pcell("Work Email", W.email, 0, "mail", 1)])
      ] }, "pcard"),
      jsxs("div", { className: "xpcard", children: [
        jsxs("h3", { className: "xh3 xpsubtop", children: [ico(L_Phone), "Emergency Contact"] }, "es"),
        pline("e1", [pcell("Name", W.emName, 0, 0, 1), pcell("Contact Number", W.emMobile, 0, "call", 1)]),
        pline("e2", [pcell("Relationship", W.emRelationship, 0, 0, 1), pcell("Email", W.emEmail, 0, "mail", 1)])
      ] }, "ecard")]],
    ["Employment", [
      xh(L_FileSignature, "Employment"),
      pgrid("e1", [prow("Job Title", W.title), prow("Employment Basis", pp && pp.employmentType ? String(pp.employmentType).charAt(0) + String(pp.employmentType).slice(1).toLowerCase() : ""), prow("Classification / Award", pp && pp.classification, 0, 0, 1), prow("Date Commenced", pdmy(W.commenced)), prow(pEnd && tdy > pEnd ? "Probation Completed" : "Probation Completion Date", pEnd ? pdmy(pEnd) : "")]),
      W.commenced ? jsx("div", { className: "xpflip", children: jsx(RSV.TenureFlip, { iso: W.commenced, first: false, plain: true }) }, "tenure") : null,
      xh(L_CalendarDays, "Leave Entitlements"),
      pgrid("e2", [prow("Annual Leave", pp && pp.leave && pp.leave.hasLeave ? RSV.ANNUAL_LEAVE_DAYS_PER_YEAR + " days a year" : ""), prow("Personal Leave", pp && pp.leave && pp.leave.hasLeave ? RSV.PERSONAL_LEAVE_DAYS_PER_YEAR + " days a year" : "")])]],
    ["Credentials", [
      ...credSecs.flatMap(([ttl, Ic, rows]) => [xh(Ic, ttl), pgrid("c" + ttl, rows.length ? rows : [prow("Nothing Recorded", "", 0, 0, 1)])])]],
    ["Financial", [
      xh(L_Landmark, "Bank Details"),
      pgrid("f1", [prow("Account Name", W.accountName, 0, 0, 1), prow("BSB", W.bsb), prow("Account Number", W.accountNumber)]),
      xh(L_Coins, "LeavePlus"),
      pgrid("f3", [prow("LeavePlus", profSeed && profSeed.leavePlus, 0, 0, 1)]),
      xh(L_Landmark, "Superannuation"),
      profPay == null ? pgrid("f0", [prow("Fund Name", "Loading", 0, 0, 1)]) : pgrid("f2", [prow("Fund Name", psup && psup.fundName ? shortFundName(psup.fundName) : "", 0, 0, 1), prow("Member Number", psup && psup.memberNumber), prow("USI", psup && psup.usi)])]],
    ["Pay and Leave", [
      xh(L_Banknote, "Pay Rates"),
      profPay == null ? pgrid("y0", [prow("Pay", "Loading", 0, 0, 1)]) : !pp ? pgrid("y0", [prow("Pay", "No Pay Details Saved Yet", 0, 0, 1)]) : pgrid("y1", payCells.map((c) => prow(c[0], c[1]))),
      pp && pp.leave ? xh(L_CalendarDays, "Leave Balances") : null,
      pp && pp.leave ? pgrid("y2", [prow("Annual Leave", pp.leave.hasLeave ? phrs(pp.leave.annualHours) : "No Leave"), prow("Personal Leave", pp.leave.hasLeave ? phrs(pp.leave.personalHours) : "No Leave")]) : null]]];
  const profCard = jsxs("div", { className: "dates xf xovw xovt", children: [
    jsx("section", { className: "surface xovh", "aria-label": "Team Profiles", children: jsxs("div", { className: "card-heading", children: [jsxs("div", { className: "heading-label", children: [jsx(L_Users, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Team Profiles" }) })] }),
      jsxs("label", { className: "xpick", children: [jsx("span", { className: profWho ? "sel" : void 0, children: profWho ? preferredFull(profWho.name) : profPeople == null ? "Loading" : "Select Team Member" }), sxIcon("arrow"),
        jsxs("select", { "aria-label": "Select team member", value: profSel, onChange: (e) => setProfSel(e.target.value), children: [jsx("option", { value: "", children: "Select Team Member" }), ...profList.map((x) => jsx("option", { value: x.id || x.name, children: preferredFull(x.name) }, x.id || x.name))] })] })
    ] }) }),
    jsxs("section", { className: "updates surface xtl xprofone", "aria-label": "Team Member", children: [
      jsx("div", { className: "xproftabs", role: "tablist", "aria-label": "Team member sections", children: profTabs.map(([l], i) => jsx("button", { type: "button", role: "tab", "aria-selected": profTab === i, className: profTab === i ? "on" : void 0, onClick: () => setProfTab(i), children: l }, l)) }),
      jsx("div", { className: "xprofbody xprofgap", children: profWho ? profTabs[profTab][1] : null })
    ] })
  ] });
  const finStats = jsxs("div", { className: "dates xf xovw xovt", children: [
    jsx("section", { className: "surface xovh", "aria-label": "Overview", children: jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(L_Gauge, { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("div", { children: jsx("h2", { children: "Finance Overview" }) })] }) }) }),
    accCard,
    jsxs("div", { className: "xovg", children: [expCard, supCard, recCard, billCard] })
  ] });
  return shell(jsxs("main", { children: [
    jsxs("div", { ref: mainRef, className: "desktop-main" + (payfin && shown !== "home" ? " xopen" : "") + (fade === "out" ? " xfadeout" : "") + (anim ? " xanim" : ""), style: payfin && shown !== "home" && rowLock ? { gridTemplateRows: rowLock } : void 0, children: [
      navBar(true),
      jsxs("div", { className: "column", children: [welcome, jsxs("section", { className: "shortcuts", "aria-label": payfin ? "Finance" : cult ? "Workplace Culture" : "Support", children: cult ? CULT_TILES.map((t, i) => t ? cultTile(t) : blankTile(i)) : recDash ? REC_TILES.map(([key, label, Icon, sub]) => { const n = list.filter(REC_TESTS[key]).length; return jsxs("button", { type: "button", className: "tile", onClick: () => { setFilter(key); setView("recyclist"); }, "aria-label": `${label}, ${n} ${sub}`, children: [n > 0 ? jsx("span", { className: "count", children: n }) : null, jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, key); }) : payfin ? [["home", "Dashboard", L_Dash, "Home"], ...PAYFIN_TILES.slice(0, 2), PAYROLL_TILE, null, ...PAYFIN_TILES.slice(2)].map((t, i) => t ? tileEl([t[1], t[2], t[0] === "payroll" ? (payDue ? 1 : 0) : counts && counts[t[0]] || 0, t[3], t[0]]) : blankTile(i)) : [...tiles.slice(0, 4).map(tileEl), blankTile(1), tileEl(tiles[4])] })] }),
      quick,
      ...(payfin && shown !== "home" ? [jsx("section", { className: "xpane surface", "aria-label": (PAYFIN_TILES.find((t) => t[0] === shown) || [0, "Finance"])[1], children: jsx("div", { className: "xscroll", children: (() => { const pt = PAYFIN_TILES.find((t) => t[0] === shown); return jsx("div", { className: "xexp", children: jsxs("section", { className: "surface xhead", children: [jsxs("div", { className: "heading-label", children: [pt ? jsx(pt[2], { className: "sx-icon", strokeWidth: 1.2, absoluteStrokeWidth: true }) : null, jsxs("div", { children: [jsx("h2", { children: pt ? pt[1] : "Finance" }), jsx("small", { children: "Not In The New Dress Yet" })] })] }), jsxs("button", { type: "button", className: "text-action", onClick: () => onTile && onTile(shown), children: ["Open Current Screen ", sxIcon("arrow")] })] }) }); })() }) }, "xpane")] : [
        jsxs("div", { className: "column xf", children: [tasks, updates] }),
        resources,
        payfin ? (payOn ? payCard : expOn && expensesApi && RSV.SxExpenses ? jsx(RSV.SxExpenses, { ...expensesApi }) : rcpOn && receiptsApi && RSV.SxReceipts ? jsx(RSV.SxReceipts, { ...receiptsApi }) : finStats) : cult && profOn ? profCard : keyDates,
        payfin || (cult && profOn) ? null : help
      ])
    ] })
  ] }), { home: true });
}

Object.assign(RSV, { SupportScreen });
