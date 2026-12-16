// sinajee-Support-2026.12.16-v12
// log sinajee-Support-2026.12.16-v12: Finance on shared task cards, checkbox hold and task lists in the core, Finance as its own file, Active staff names for task assign list
// log sinajee-Support-2026.12.16-v11: Empty State Message style, End Of Month dead tile
// log sinajee-Support-2026.12.16-v10: eggshell main text colour, muted gray kept
// log sinajee-Support-2026.12.16-v9: snowball for headers and function tiles, all other text muted gray, checkbox accent and ticked rows muted, muted gray colour
// log sinajee-Support-2026.12.16-v8: checkbox ticked uses accent, ticked rows muted no strike through, date tile gap tighter, Finance alert bar and menu on accent
// log sinajee-Support-2026.12.16-v7: Date tile 34x34
// log sinajee-Support-2026.12.16-v6: Date tile 38x39 numbers 12/11 from style file, Receipts header full width
// log sinajee-Support-2026.12.16-v5: Receipts column points at style file, Finance chartreuse points at Finance accent
// log sinajee-Support-2026.12.16-v4: Little Black Dress: payroll tiles, named action buttons, date tile on receipts, Finance accent, End Of Month tile empty
// log sinajee-Support-2026.12.16-v3: Little Black Dress: dollar font size 14 for every money figure
// log sinajee-Support-2026.12.16-v2: Little Black Dress: named greys and text sizes, form parts, row title and detail, brand name 28, drag shadow, date tile
// log sinajee-Support-2026.12.16-v1: Global style: icon library, action buttons, colour names, Payroll SHOW and HIDE, task functions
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
import { ALLER_FONT, DFP_LOGO_SRC, SEED_USER_NAME, StaffAvatar, fmtDMY, parseISO, jsx, jsxs, profileApi, preferredFull, nextBusinessDay, DEPT_ALERT, navAccentColour, iconLibrary } from "./sinajee-Core.jsx";
import { RSV, useCheckHold } from "./sinajee-Core.jsx";
// Icons come from the icon library (source/icons), by name.
const I_Plus = iconLibrary("Plus"), I_Check = iconLibrary("Check"), I_FolderPlus = iconLibrary("FolderPlus"), I_Droplets = iconLibrary("Droplets"), I_ClipboardCheck = iconLibrary("ClipboardCheck"), I_ChevronLeft = iconLibrary("ChevronLeft"), I_FileText = iconLibrary("FileText"), I_CalendarDays = iconLibrary("CalendarDays"), I_Archive = iconLibrary("Archive");
const I_Meter = iconLibrary("Meter"), I_Tasks = iconLibrary("Tasks"), I_Grip = iconLibrary("Grip"), I_Filter = iconLibrary("Funnel"), I_SquarePen = iconLibrary("SquarePen");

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
const sxIcon = (name, cls) => jsx(iconLibrary(name), { className: cls || "sx-icon" });

const SX_CSS = `
.sx{--accent:var(--lbd-dfp-orange);--ink:var(--lbd-eggshell);--muted:var(--lbd-eggshell);--line:var(--lbd-grey-d10);--dark-text:var(--lbd-grey-d1);--curve:15px;--r-card:var(--curve);--r-tile:12px;--r-field:8px;--btn-w:138px;--btn-cancel-w:77px;--shadow:0 7px 15px #0005;font-family:${ALLER_FONT};font-weight:400;color:var(--ink);color-scheme:dark;height:100%;overflow-y:auto;background:radial-gradient(ellipse at 58% -14%,var(--lbd-grey-d9),var(--lbd-grey-d5) 46%,var(--lbd-grey-d1) 93%);box-sizing:border-box}
.sx *{box-sizing:border-box;font-weight:400}
.sx strong,.sx b{font-weight:400}
.sx button,.sx input,.sx select{font:inherit;color:inherit}
.sx button{cursor:pointer;border:0;background:transparent;margin:0}
.sx button:disabled{cursor:default}
.sx button:focus-visible,.sx input:focus-visible,.sx select:focus-visible{outline:2px solid var(--lbd-dfp-orange);outline-offset:2px}
.sx h1,.sx h2,.sx p{margin:0}
.sx h1{font-size:var(--lbd-dash-font);letter-spacing:-.04em;line-height:1.12}
.sx h2{font-size:var(--lbd-main-font);letter-spacing:-.025em;line-height:1.2}
.sx .sxi *{vector-effect:non-scaling-stroke}
.sx .sx-icon{display:inline-block;flex:none;width:23px;height:23px;vertical-align:middle}
.sx .sx-sr{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}
.sx .sx-shell{width:min(100%,1550px);padding:17px 3.6% 32px;margin-inline:auto}
.sx .surface{background:linear-gradient(145deg,var(--lbd-grey-d6),var(--lbd-grey-d3) 83%);border:1px solid var(--line);border-radius:var(--curve);box-shadow:var(--shadow)}
.sx .light{background:linear-gradient(140deg,var(--lbd-grey-l12),var(--lbd-grey-l10));color:var(--dark-text);border-color:var(--lbd-grey-l9)}
.sx .topbar,.sx .topnav{display:flex;align-items:center;background:linear-gradient(145deg,var(--lbd-grey-d4),var(--lbd-grey-d1))}
.sx .topbar{min-height:60px;padding:7px 2.6%;gap:clamp(13px,2.2vw,35px);margin:0 0 34px;position:relative}
.sx .topact{display:flex;align-items:center;gap:14px;flex:none}
.sx .launcher{display:grid;place-items:center;padding:5px 25px 5px 4px;border-right:1px solid var(--lbd-grey-d11)}
.sx .launcher img{width:34px;height:34px;border-radius:0;display:block}
.sx .brand{font-size:var(--lbd-brand-font);white-space:nowrap;margin-right:auto;letter-spacing:-.035em}
.sx .search-form{display:flex;align-items:center;gap:9px;border:1px solid var(--lbd-grey-d12);border-radius:24px;padding:0 12px;background:var(--lbd-grey-d5);width:32%}
.sx .search-form input{border:0;background:transparent;width:100%;min-width:0;min-height:36px;font-size:var(--lbd-text-body);outline:none}
.sx .search-form input::placeholder{color:var(--lbd-grey-l7)}
.sx .notification{position:relative;padding:6px;display:grid;place-items:center}
.sx .profile{width:38px;height:38px;flex:none;border-radius:0;display:grid;place-items:center;padding:0}
.sx .navwrap{position:relative;margin:0 0 19px}
.sx .navalert{position:absolute;left:0;right:0;top:100%;margin-top:2px;padding:0 10px;display:flex;gap:2px;pointer-events:none}.sx .navalert>div{flex:1 1 0;min-width:0;padding:0 12px}.sx .navalert span{display:block;height:4px;border-radius:2px}
.sx .navwrap.narrow{width:calc((100% - 30px)*.4);margin-bottom:34px}
.sx .topnav{justify-content:space-between;gap:2px;min-height:55px;padding:7px 10px}
.sx .topnav button{position:relative;flex:1 1 0;min-width:0;display:flex;justify-content:center;align-items:center;border-radius:12px;padding:8px 0}
.sx .topnav .sx-icon{width:26px;height:26px}
.sx .topnav button:not(.selected):hover{background:var(--lbd-grey-d8)}
.sx .topnav .selected,.sx .primary{background:var(--accent);color:var(--lbd-espresso)}
.sx .morepanel{position:absolute;right:0;top:calc(100% + 6px);z-index:30;min-width:230px;padding:6px;border-radius:12px}
.sx .morerow{display:flex;align-items:center;gap:12px;width:100%;height:44px;padding:0 10px;border-radius:8px;font-size:var(--lbd-text-large);text-align:left}
.sx .morerow:hover:not(:disabled){background:var(--lbd-grey-d8)}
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
.sx .welcome p{color:var(--lbd-grey-d7);margin-top:6px;font-size:var(--lbd-text-body);line-height:1.35}
.sx .welcome-date{align-self:flex-start;display:flex;align-items:center;gap:6px;font-size:var(--lbd-text-small);white-space:nowrap;padding-top:6px}
.sx .welcome-date .sx-icon{width:17px;height:17px}
/* Finance header: dark card with the corner swoosh in its bottom right. */
.sx .welcome.xfin{position:relative;overflow:hidden;isolation:isolate}
.sx .welcome.xfin p{color:var(--muted)}
.sx .welcome.xfin>div{border-left-color:transparent}
.sx .welcome.xfin .corner-ribbon{left:auto;width:86%}
.sx .shortcuts{display:grid;gap:8px;grid-template-columns:repeat(3,minmax(0,1fr))}
/* One fixed tile size on every dashboard, so the left column never changes height from screen to screen. */
@media (min-width:701px){.sx .shortcuts{grid-template-rows:repeat(2,114px);height:236px}.sx .shortcuts .tile{min-height:0;overflow:hidden}}
.sx .tile{position:relative;min-height:100px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:7px;background:linear-gradient(150deg,var(--lbd-grey-d11),var(--lbd-grey-d5) 80%);border:1px solid var(--lbd-grey-d11);border-radius:var(--r-tile);box-shadow:0 5px 10px #0004;padding:8px 3px;font-size:var(--lbd-text-body);text-align:center}
.sx .tile svg{width:32px;height:32px;color:var(--accent)}
.sx .tile.blank{background:linear-gradient(150deg,var(--lbd-grey-d8),var(--lbd-grey-d4) 80%)}
.sx .tile .count{position:absolute;right:8px;top:7px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:var(--accent);color:var(--lbd-espresso);font-size:var(--lbd-text-small);line-height:20px}
.sx .tile small{font-size:var(--lbd-text-tiny);color:var(--muted)}
.sx .tile:not(:disabled):hover{filter:brightness(1.12)}
.sx .tasks,.sx .dates,.sx .updates,.sx .quick-links,.sx .resources,.sx .supportpanel{padding:14px clamp(12px,1.65vw,23px);min-width:0}
.sx .card-heading,.sx .heading-label{display:flex;align-items:center;gap:9px}
.sx .card-heading{justify-content:space-between;margin-bottom:var(--lbd-main-under)}
.sx .heading-label>.sx-icon{color:var(--accent);width:var(--lbd-main-icon);height:var(--lbd-main-icon)}
.sx .light .heading-label>.sx-icon{color:var(--dark-text)}
.sx .text-action{white-space:nowrap;padding:4px 0;color:var(--accent);font-size:var(--lbd-text-small);display:flex;align-items:center;gap:3px}
.sx .light .text-action{color:var(--accent)}
.sx .text-action .sx-icon{width:13px;height:13px}
.sx .task-content{display:flex;justify-content:center;align-items:center;gap:clamp(10px,2.1vw,28px);margin-top:0}
.sx .task-ring{width:clamp(68px,6.4vw,95px);aspect-ratio:1;display:grid;place-items:center;border-radius:50%;background:conic-gradient(var(--accent) 0 64%,var(--lbd-grey-d13) 64%)}
.sx .task-ring>div{width:80%;height:80%;display:grid;align-content:center;justify-items:center;border-radius:50%;background:var(--lbd-grey-d4)}
.sx .task-ring strong{font-size:clamp(20px,2.1vw,32px)}
.sx .task-list{flex:1;min-width:0}
.sx .task-item{display:flex;align-items:center;gap:8px;width:100%;text-align:left;padding:5px 0;font-size:var(--lbd-text-base)}
.sx .task-item+.task-item{border-top:1px solid var(--lbd-grey-d10)}
.sx .task-item .sx-icon{margin-left:auto;width:14px;height:14px}
.sx .task-num{min-width:20px;text-align:center;color:var(--muted);flex:none}
.sx .xfocus:nth-child(2) .task-num{color:var(--accent)}
.sx .xfocus{padding-right:5px}
.sx .xfocus .sx-icon{transform:rotate(90deg)}
.sx .xtasklist{margin-top:0}
.sx .tasks .card-heading{justify-content:space-between}
.sx .xplus{display:grid;place-items:center;width:24px;height:24px;padding:0;border-radius:8px;border:1px solid var(--lbd-grey-d14);color:var(--accent);flex:none}
.sx .xplus svg{width:14px;height:14px}
.sx .xtl{display:flex;flex-direction:column;min-height:0;overflow:hidden;contain:size}
.sx .xtl .xtasklist{flex:1;min-height:0;overflow-y:auto;scrollbar-width:thin}
.sx .xdnm{display:flex;align-items:center}
.sx .xdby{flex:none;margin:0 5px 0 0 !important;color:var(--muted);white-space:nowrap}
.sx .xover{color:var(--lbd-critical-red) !important}
.sx .xtdue{margin-top:0 !important;flex:none;white-space:nowrap}
.sx .xtdue.xhd{margin-right:-5px}
.sx .xnote{margin:0;padding:8px 4px 4px 30px;font-size:var(--lbd-text-small);line-height:1.4;color:var(--muted);overflow-wrap:anywhere}
.sx .xnote p{margin:0;white-space:pre-wrap}
.sx .xnote .xnh{display:block;margin:0 0 2px !important;font-size:var(--lbd-text-small) !important;color:var(--accent) !important}
.sx .xedt{margin-left:auto;display:grid;place-items:center;width:24px;height:28px;padding:0;color:var(--accent);flex:none}
.sx .xedt .sx-icon{width:18px;height:18px}
.sx .xph{margin-left:auto;font-size:var(--lbd-sub-font);color:var(--lbd-dfp-orange)}
.sx .xph.filed{color:var(--accent)}
.sx .xpay .ptiles b.xtoday{color:var(--accent)}
.sx .xhb{display:flex;align-items:center;gap:8px}
.sx .xkinds{display:flex;gap:8px;margin:0 0 10px}
.sx .xkinds button{height:28px;padding:0 14px;border-radius:8px;border:1px solid var(--lbd-grey-d14);color:var(--accent);font-size:var(--lbd-text-small)}
.sx .xkinds button:hover{background:var(--accent);border-color:var(--accent);color:var(--lbd-grey-d2)}
.sx .xplus.on{background:var(--accent);border-color:var(--accent);color:var(--lbd-grey-d2)}
.sx .xon{flex:none;font-size:var(--lbd-text-small);color:var(--accent);margin-right:8px}
.sx .xgrip{margin-left:auto;display:grid;place-items:center;width:28px;height:32px;padding:0;color:var(--accent);flex:none;touch-action:none;cursor:grab;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.sx .xgrip .sx-icon{width:18px;height:18px}
.sx .dragging{position:relative;z-index:3;background:var(--lbd-grey-d7);box-shadow:var(--lbd-drag-shadow);border-radius:var(--lbd-drag-radius)}
.sx .xtl .card-heading{margin-bottom:var(--lbd-main-under)}
/* Add or edit task: the middle card grows down into the Resources space. A hidden spacer holds the same locked height for the top two rows so nothing else on the dashboard moves or resizes. */
.sx .desktop-main:has(.xtedit)::before{content:"";grid-area:1/2/3/3;min-height:467px;pointer-events:none}
.sx .desktop-main:has(.xtedit)>:nth-child(4){grid-area:1/2/4/3;min-height:0;max-height:none;overflow:hidden;contain:size}
.sx .desktop-main:has(.xtedit)>:nth-child(5){display:none}
.sx .xtedit .card-heading{margin-bottom:4px}
.sx .xtedit{display:flex;flex-direction:column;gap:8px;min-height:0;font-size:var(--lbd-text-small)}
.sx .xtedit .xfield{font-size:var(--lbd-text-micro);gap:3px}
.sx .xtedit .xin,.sx .xtedit input,.sx .xtedit textarea,.sx .xtedit select{font-size:var(--lbd-text-small) !important;height:32px;min-height:32px;padding:0 10px}
.sx .xtedit textarea.xin.xtxt{height:112px;padding:7px 10px;resize:none;font-family:inherit;line-height:1.35}
.sx .xtedit .xdate .xdtxt{font-size:var(--lbd-text-small);left:10px}
.sx .xtedit .xdate .xdico{width:14px;height:14px;margin-top:-7px;right:10px}
.sx .xtedit .xtwo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
.sx .xtedit .xbtn{font-size:var(--lbd-text-small)}
.sx .xtedit .xrow{display:flex;justify-content:flex-end;gap:10px;min-height:0;margin-top:16px}
.sx .xtasklist .xedit{padding:8px 0;border-top:1px solid var(--lbd-grey-d10)}
.sx .xtasklist .update-row strong{font-size:var(--lbd-text-small)}
.sx .xtasklist .update-row small{font-size:var(--lbd-text-micro)}
.sx .xtasklist .note{font-size:var(--lbd-text-base);color:var(--muted)}
.sx .card-rows{margin-top:0}
.sx .date-row,.sx .update-row,.sx .quick-row,.sx .menu-row{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:6px 0;font-size:var(--lbd-text-body);min-height:42px}
.sx .date-row+.date-row,.sx .update-row+.update-row,.sx .menu-row+.menu-row{border-top:1px solid var(--lbd-row-divider)}
.sx .date-row{min-height:56px}
.sx .date-row>.sx-icon:last-child,.sx .quick-row>.sx-icon:last-child{width:16px;height:16px;margin-left:auto}
.sx .date-row,.sx .update-row{font-size:var(--lbd-row-title-font)}
.sx .date-row small,.sx .update-row small{display:block;font-size:var(--lbd-row-detail-font);line-height:1.3;color:var(--muted);margin-top:2px}
.sx .light .date-row small,.sx .light .update-row small{color:var(--lbd-grey-d8)}
.sx .date-tile{display:grid;justify-items:center;align-content:center;width:var(--lbd-date-tile-width);height:var(--lbd-date-tile-height);box-sizing:border-box;flex:none;padding:0;border-radius:var(--lbd-ft-radius);background:var(--lbd-ft-bg);border:var(--lbd-ft-border);box-shadow:var(--lbd-ft-shadow)}
.sx .date-tile strong{font-size:var(--lbd-date-tile-number-font);line-height:1}
.sx .date-tile small{display:block;font-size:var(--lbd-date-tile-month-font);line-height:1;color:var(--muted);margin-top:0}
.sx .update-dot{width:10px;height:10px;flex:none;border-radius:50%;background:var(--lbd-grey-l2)}
.sx .update-row:first-child .update-dot{background:var(--accent)}
.sx .row-copy{flex:1;min-width:0}
.sx .row-time{font-size:var(--lbd-text-small);white-space:nowrap;color:var(--muted)}
.sx .light .row-time{color:var(--lbd-grey-d12)}
.sx .quick-row{background:#41424778;min-height:32px;margin-top:3px;padding:5px 10px;border-radius:var(--r-tile)}
.sx .resources{display:flex;flex-direction:column}
.sx .resources-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:0;gap:10px;flex:1;min-height:0}
.sx .resources-grid .tile{min-height:88px;font-size:var(--lbd-text-base)}
.sx .resources-grid .tile svg{width:30px;height:30px}
.sx .supportpanel{position:relative;overflow:hidden;isolation:isolate}
.sx .corner-ribbon{position:absolute;right:0;bottom:0;width:100%;height:100%;z-index:-1;pointer-events:none}
.sx .supportpanel p{font-size:var(--lbd-text-body);line-height:1.4;color:var(--muted);margin:10px 0;max-width:210px}
.sx .primary{display:inline-flex;align-items:center;gap:5px;border-radius:var(--r-tile);min-height:40px;padding:0 16px;font-size:var(--lbd-text-base)}
.sx .primary:disabled{opacity:.5}
.sx .primary .sx-icon{width:15px;height:15px}
.sx .primary.xnew{width:var(--btn-w);justify-content:center;padding:0;white-space:nowrap}
.sx .pagehead{display:flex;align-items:center;gap:14px;margin:0 4px 14px}
.sx .backbtn{display:flex;align-items:center;gap:4px;height:36px;padding:0 12px 0 6px;border-radius:18px;background:var(--lbd-grey-d6);border:1px solid var(--line);font-size:var(--lbd-text-base)}
.sx .backbtn:hover{background:var(--lbd-grey-d8)}
.sx .backbtn svg{width:18px;height:18px}
.sx .stack{display:grid;gap:12px;max-width:980px;margin:0 4px}
.sx .card{padding:14px clamp(12px,1.65vw,23px)}
.sx .note{font-size:var(--lbd-text-base);line-height:1.35;color:var(--muted)}
.sx .note.red{color:var(--lbd-critical-red)}
.sx .addr{font-size:var(--lbd-text-large);letter-spacing:-.02em;line-height:1.25;overflow-wrap:anywhere}
.sx .rowline{display:flex;gap:8px;flex-wrap:wrap}
.sx .quad{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.sx .quad .wide{grid-column:1 / -1}
.sx .card.insp .heading-label h2{color:var(--bs-accent)}
.sx .quad .field{min-width:110px}
@media (max-width:820px){.sx .quad{grid-template-columns:minmax(0,1fr)}}
.sx .missing{font-size:var(--lbd-text-small);color:var(--accent);white-space:nowrap;flex:none;display:inline-flex;align-items:center;gap:4px}
.sx .rowline.tri{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr) minmax(0,7fr);gap:8px}
.sx .rowline.tri .field{min-width:0}
.sx .rowline.m{margin-top:10px}
.sx .field{display:flex;flex-direction:column;gap:4px;flex:1 1 0;min-width:160px}
.sx .field span{font-size:var(--lbd-text-small);color:var(--muted)}
.sx .chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
.sx .chip{height:34px;border-radius:17px;padding:0 14px;background:var(--lbd-grey-d8);font-size:var(--lbd-text-base)}
.sx .chip[aria-pressed=true]{background:var(--accent);color:var(--lbd-espresso)}
.sx .jobrow{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:14px 18px}
.sx .jobrow:hover{filter:brightness(1.1)}
.sx .stagebox{width:30px;height:30px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:var(--lbd-text-base);border:1px solid var(--lbd-grey-l1);flex:none}
.sx .stagebox.done{background:var(--accent);border-color:var(--accent);color:var(--lbd-snowball)}
.sx .stagebox.booked{background:var(--accent);border-color:var(--accent);color:var(--lbd-espresso)}
.sx .chev{width:34px;height:34px;border-radius:8px;background:var(--lbd-grey-d8);display:grid;place-items:center;flex:none}
.sx .chev svg{width:18px;height:18px}
.sx .modalback{position:fixed;inset:0;z-index:50;background:#0b0b0cbd;display:grid;place-items:center}
.sx .modal{width:min(94%,470px);max-height:80vh;overflow:auto;background:var(--lbd-grey-d4);border:1px solid var(--lbd-grey-d13);border-radius:16px;padding:21px}
.sx .modal h2{margin:0 0 12px}
.sx .modal .menu-row:hover{background:var(--lbd-grey-d8)}
.sx .modalclose{float:right;font-size:26px;width:38px;height:38px;border-radius:8px}
.sx .modalclose:hover{background:var(--lbd-grey-d8)}
/* Phone layout: one column, the app footer does the navigation, every card and tile fits the width. */
.sx .tile.on{background:linear-gradient(150deg,color-mix(in srgb,var(--accent) 24%,var(--lbd-grey-d11)),color-mix(in srgb,var(--accent) 12%,var(--lbd-grey-d5)) 80%);border:2px solid var(--accent);padding:7px 2px}
.sx .xf{transition:opacity .22s ease}
.sx .xfadeout .xf,.sx .xfadeout .xpane{opacity:0}
.sx .xpane{transition:opacity .22s ease}
.sx .xanim .xf,.sx .xanim .xpane{animation:sxfadein .26s ease both}
@keyframes sxfadein{from{opacity:0}to{opacity:1}}
.sx .desktop-main>.xpane{grid-area:1/2/4/4;position:relative;overflow:hidden;min-height:0;padding:0;background:none;border:0;box-shadow:none}
.sx .xscroll{position:absolute;inset:0;overflow-y:auto;padding:0 2px 2px 0;scrollbar-width:thin}
.sx .xexp,.sx .xform{display:grid;gap:12px;align-content:start}
.sx .xhead{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px clamp(12px,1.65vw,23px)}
.sx .xhead small{display:block;font-size:var(--lbd-text-micro);color:color-mix(in srgb,var(--accent) 45%,#fff)}
.sx .xexp>.xhead{min-height:58px;height:58px;padding-top:0;padding-bottom:0}
.sx .xclosed span,.sx .xclosed small,.sx .xclosed .xt,.sx .xclosed .xamt{color:var(--muted)}
.sx .xempty{flex:1;display:grid;place-items:center;text-align:center;padding:14px 16px;color:var(--accent);font-size:var(--lbd-esm-font);font-weight:400}
.sx .xrw{border-top:1px solid var(--lbd-row-divider)}
.sx .xovw{display:flex;flex-direction:column;gap:15px;min-height:467px;padding:0;min-width:0}
.sx .xovh{padding:14px clamp(12px,1.65vw,23px)}
.sx .xovh .card-heading{margin:0}
.sx .desktop-main:not(.xopen)>.xovw.xovt{grid-area:1/3/4/4;min-height:0;max-height:none}
.sx .xacc{flex:none;height:154px}
.sx .xaccg{flex:1;min-height:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));grid-auto-flow:column;column-gap:24px}
.sx .xar{display:flex;justify-content:space-between;align-items:center;min-height:0}
.sx .xar:not(:nth-child(3n)){border-bottom:1px solid var(--line)}
.sx .xar small{font-size:var(--lbd-text-tiny);color:var(--muted);display:flex;align-items:center;gap:var(--mg)}
.sx .xar .xac{width:8px;height:8px;flex:none}
.sx .xar b{font-weight:400;font-size:var(--lbd-dollar-font);color:var(--muted)}
.sx .xovg{flex:1;min-height:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:15px}
.sx .xpay{flex:1 1 0;min-height:0;overflow:hidden;contain:none}
.sx .xtasklist .xpr strong{font-size:var(--lbd-text-body);font-weight:400}
.sx .xpr b.xpa{font-weight:400;font-size:var(--lbd-dollar-font);font-variant-numeric:tabular-nums;margin-left:auto}
.sx .xpr.done strong,.sx .xpr.done b.xpa{color:var(--muted)}
.sx .xtasklist .xpr.next strong{font-size:calc(var(--lbd-text-body) + 1px);color:var(--accent)}
.sx .xpr.next b.xpa{font-size:calc(var(--lbd-dollar-font) + 1px);color:var(--accent)}
.sx .xpay .ptiles{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:var(--mg);margin-bottom:10px}
.sx .xpay .ptiles>div{background:var(--lbd-ft-bg);border:var(--lbd-ft-border);border-radius:var(--lbd-ft-radius);box-shadow:var(--lbd-ft-shadow);padding:10px 8px;display:flex;flex-direction:column;align-items:center;gap:6px;justify-content:center;min-width:0;min-height:60px;text-align:center}
.sx .xpay .ptiles small{font-size:var(--lbd-pt-label-font);color:var(--muted);white-space:nowrap}
.sx .xpay .ptiles b{font-size:var(--lbd-pt-amount-font);font-weight:400;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;text-align:center}
.sx .xpay.xpayTop{flex:none}
.sx .xprofone{flex:1 1 0;min-height:0;padding:0;contain:none;overflow:hidden}
.sx .xpick{position:relative;display:flex;align-items:center;gap:6px;color:var(--muted);font-size:var(--lbd-text-large);cursor:pointer;min-width:0}
.sx .xpick span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:240px}
.sx .xpick .sx-icon{width:14px;height:14px;flex:none;transform:rotate(90deg)}
.sx .xpick span.sel{color:var(--accent)}
.sx .xpick select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:var(--lbd-text-large)}
.sx .xprofbody{flex:1 1 0;min-height:0;overflow-y:auto;scrollbar-width:thin;padding:6px clamp(12px,1.65vw,23px) 0}
.sx .xproftabs{flex:none;display:flex;justify-content:space-between;gap:2px;padding:0 clamp(12px,1.65vw,23px);border-bottom:1px solid #ffffff1a}
.sx .xproftabs button{flex:1 1 auto;white-space:nowrap;background:none;border:0;border-bottom:2px solid transparent;margin-bottom:-1px;padding:14px 4px 12px;font:inherit;font-size:var(--lbd-text-base);font-weight:400;color:var(--muted);cursor:pointer}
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
.sx .xcl small{font-size:var(--lbd-text-tiny);color:var(--muted)}
.sx .xcl span{font-size:var(--lbd-text-body);color:var(--muted);overflow-wrap:anywhere}
.sx .xcl span.none{color:var(--muted)}
.sx .xpsubtop{margin:var(--lbd-sub-top,12px) 0 var(--lbd-sub-under,10px)}
.sx .xpsub{margin:12px 0 4px;border-top:1px solid #ffffff1a;padding-top:14px}
.sx .xpflip{margin:0 0 16px;background:#41424778;border-radius:var(--r-tile);padding:12px 14px 10px}
.sx .xpflip>div{border:0 !important;padding:0 !important;margin:0 !important;height:auto !important;min-height:0 !important}
.sx .xpflip>div>span:first-child{color:var(--muted) !important;font-size:var(--lbd-text-tiny) !important;font-weight:400 !important}
.sx .xpflip .dfp-flip+div{color:var(--muted) !important;opacity:1 !important}
.sx .xpsplit{grid-column:span 2;display:grid;grid-template-columns:65fr 35fr;gap:10px;min-width:0}
.sx .xpsplit .xpt{grid-column:auto}
.sx .xpt.wide{grid-column:1/-1}
.sx .xpt>div{display:flex;flex-direction:column;gap:5px;min-width:0}
.sx .xpt small{font-size:var(--lbd-text-tiny);color:var(--muted)}
.sx .xpt span{font-size:var(--lbd-text-body);color:var(--muted);overflow-wrap:anywhere}
.sx .xpt span.none{color:var(--muted)}
.sx .xpt span.xover{color:var(--lbd-critical-red) !important}
.sx .xpact{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:8px;color:var(--accent)}
.sx .xpact:hover{background:#ffffff14}
.sx .xovw>.xform{flex:1;min-height:0}
.sx .xpay .xtasklist{flex:1 1 0;min-height:0;overflow-y:auto;scrollbar-width:thin}
.sx .xrc .xrin{flex:none;height:268px;display:flex;flex-direction:column}
.sx .xrc .xrlist{flex:1 1 auto;overflow-y:auto;scrollbar-width:thin;min-height:0}
.sx .xrc .xrsel{width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 8px;background:transparent;border:0;border-bottom:1px solid var(--lbd-row-divider);color:var(--ink);font:inherit;font-size:var(--lbd-row-title-font);cursor:pointer;text-align:left}
.sx .xrc .xrsel .xrr{display:flex;align-items:center;gap:8px}
.sx .xrc .xrexp .xchev{transform:rotate(180deg)}
.sx .xrc .xrsel .xrd{color:var(--muted);font-size:var(--lbd-row-detail-font)}
.sx .xrc .xrexp .xrsel{border-bottom:0}
.sx .xrc .xrexp{display:flex;flex-direction:column;min-height:100%}
.sx .xrc .xrmid{flex:1 1 auto;min-height:0;padding:0 16px 8px;display:flex;flex-direction:column;gap:6px}
.sx .xrc .xrnt{font-size:var(--lbd-text-micro);gap:3px;flex:1;min-height:0;display:flex;flex-direction:column}
.sx .xrc .xrnt textarea.xin.xtxt{flex:1;min-height:0;font-size:var(--lbd-text-small) !important;padding:7px 10px;resize:none;font-family:inherit;line-height:1.35}
.sx .xrc .xrnt textarea.xin.xtxt:focus{border-color:var(--lbd-grey-d12)}
.sx .xrc .xrnt textarea.xin.xtxt[readonly]{cursor:default}
.sx .xrc .xrmsg{flex:1;display:grid;place-items:center;text-align:center;color:var(--accent);font-size:var(--lbd-esm-font)}
.sx .xrc .xrbtns{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:4px 8px 12px;margin-top:auto}
.sx .xrc .xrstep{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:6px 0 10px;padding-top:10px;border-top:1px solid var(--lbd-row-divider)}
.sx .xrc .xrstep small{display:block;font-size:var(--lbd-row-detail-font);color:var(--muted);margin-top:2px}
.sx .xrc .xrstl{font-size:var(--lbd-row-title-font);color:var(--accent)}
.sx .xrc .xrstl.bad,.sx .xrc .xrbad{color:var(--lbd-critical-red)}
.sx .xrc{overflow:hidden;contain:size;min-height:0}
.sx .xrc>section{flex:none}
.sx .xrc .xrch{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
.sx .xrc .xrch .xelist{flex:1 1 auto;min-height:0;overflow-y:auto;scrollbar-width:thin}
.sx .xrc .xamt{margin-right:6px}
.sx .xrc .xrow .xicons{margin-left:6px}
.sx .xerr{font-size:var(--lbd-text-small);color:var(--lbd-critical-red);padding:0 0 8px 8px;line-height:1.3}
.sx .xerr.ok{color:var(--accent)}
.sx .xfull{grid-column:1/-1}
.sx .xdrop{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:52px;padding:0 10px 0 12px;border:1px dashed var(--lbd-grey-d14);border-radius:var(--r-field);font-size:var(--lbd-text-base);color:var(--muted)}
.sx .xdrop.over{border-color:var(--accent)}
.sx .xdrop.bad{border-color:var(--lbd-critical-red);color:var(--lbd-critical-red)}
.sx .xrfile{display:flex;align-items:center;gap:10px;min-height:44px;border-top:1px solid var(--lbd-row-divider);font-size:var(--lbd-text-body)}
.sx .xrfile .xt{flex:1;min-width:0}
/* One padding on all four sides for the four Overview cards; nothing inside adds more at the bottom. */
.sx .xoc{display:flex;flex-direction:column;min-width:0;min-height:0;padding:var(--lbd-sub-top) 14px var(--lbd-sub-bottom)}
.sx .xpay{padding-top:var(--lbd-sub-top);padding-bottom:var(--lbd-sub-bottom)}
.sx .xh3{margin:0 0 var(--lbd-sub-under);display:flex;align-items:center;gap:7px;font-size:var(--lbd-sub-font);line-height:var(--lbd-sub-icon);font-weight:400;color:var(--lbd-snowball)}
.sx .xhi{width:var(--lbd-sub-icon);height:var(--lbd-sub-icon);color:var(--accent)}
.sx .xtm{flex:1;display:flex;gap:4px;min-height:0;margin-top:0;padding-bottom:0}
.sx .xtc{display:flex;flex-direction:column;gap:4px;min-width:0}
.sx .xtb{min-height:30px;display:flex;flex-direction:column;justify-content:space-between;padding:7px 8px;border-radius:var(--r-tile);background:#00000033;border:1px solid var(--line);min-width:0;overflow:hidden}
.sx .xtc:first-child .xtb{background:color-mix(in srgb, var(--accent) 9%, transparent)}
.sx .xtb small,.sx .xlv small{font-size:var(--lbd-text-micro);color:var(--muted);white-space:nowrap}
.sx .xtb b{font-weight:400;font-size:var(--lbd-dollar-font);white-space:nowrap}
.sx .xlv{flex:1;display:flex;flex-direction:column;justify-content:space-between;padding:2px 0 0;min-height:0}
.sx .xlt{display:flex;flex-direction:column;gap:6px}
.sx .xer{display:flex;justify-content:space-between;align-items:center}
.sx .xer small{font-size:var(--lbd-text-tiny);color:var(--muted)}
.sx .xer span{font-size:var(--lbd-dollar-font);color:var(--muted)}
.sx .xmid{flex:1;display:flex;flex-direction:column;justify-content:center;gap:10px;border-top:1px solid var(--line);margin-top:6px;min-height:0}
.sx .xer b{font-weight:400;font-size:var(--lbd-dollar-font);color:var(--accent);line-height:1.1;text-align:right}
.sx .xseg{display:flex;gap:2px;height:16px}
.sx .xseg i{flex:1;border-radius:2px;background:#ffffff14}
.sx .xseg i.on{background:var(--accent)}
.sx .xrws{display:flex;flex-direction:column;gap:6px}
.sx .xln{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:6px}
.sx .xln span{font-size:var(--lbd-text-body);color:var(--muted)}
.sx{--mg:8px}
.sx .xbp{flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:0;padding:2px 0 0;min-height:0}
.sx .xbr{flex:1;display:flex;justify-content:space-between;align-items:center;position:relative;padding-left:calc(3px + var(--mg));min-height:0}
.sx .xbr + .xbr{border-top:1px solid var(--line)}
.sx .xbr::before{content:"";position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:2px;background:var(--rc)}
.sx .xbr small{font-size:var(--lbd-text-tiny);color:var(--muted)}
.sx .xbr b{font-weight:400;font-size:var(--lbd-dollar-font);color:var(--rc)}
.sx .xag{flex:1;display:flex;flex-direction:column;justify-content:space-between;padding:2px 0 0;min-height:0}
.sx .xrt{display:flex;align-items:center;gap:var(--mg)}
.sx .xrt .xdt{width:8px;height:8px;border-radius:50%;flex:none;background:var(--rc)}
.sx .xrt small{flex:1;font-size:var(--lbd-text-tiny);color:var(--muted)}
.sx .xrt b{font-weight:400;font-size:var(--lbd-dollar-font);color:var(--rc,var(--muted))}
.sx .xag .xrt{flex:1}
.sx .xagb{display:flex;gap:3px;flex:1;align-items:center}
.sx .xagb i{border-radius:3px;min-width:10px;height:16px}
.sx .xagk{display:contents}
.sx .xagk div{flex:1;display:flex;align-items:center;gap:var(--mg);border-top:1px solid var(--line)}
.sx .xagk .xdt{width:8px;height:8px;border-radius:50%;flex:none}
.sx .xagk small{flex:1;font-size:var(--lbd-text-tiny);color:var(--muted)}
.sx .xagk b{font-weight:400;font-size:var(--lbd-text-body)}
.sx .xrow{display:flex;align-items:center;gap:10px;min-height:48px}
.sx .xrow.done .xt,.sx .xrow.done .xname small,.sx .xrow.done .xamt{color:var(--muted)}
.sx .xmain{display:flex;align-items:center;gap:10px;flex:1;min-width:0;text-align:left;padding:6px 0}
.sx .xname{display:grid;flex:1;min-width:0}
.sx .xt{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:var(--lbd-row-title-font)}
.sx .xname small{font-size:var(--lbd-row-detail-font);color:var(--muted)}
.sx .xname small.late{color:var(--lbd-critical-red)}
.sx .xamt{font-size:var(--lbd-dollar-font);white-space:nowrap}
.sx .xamt.miss{color:var(--accent)}
.sx .xsub{display:flex;align-items:center;gap:10px;padding:2px 0 10px 32px}
.sx .xsubtxt{display:grid;flex:1;min-width:0;font-size:var(--lbd-text-base)}
.sx .xsubtxt small{font-size:var(--lbd-text-small);color:var(--muted)}
.sx .xicons,.sx .xtiles{display:flex;gap:8px}
.sx .xtile{width:44px;height:44px;flex:none;display:grid;place-items:center;border-radius:var(--r-tile);border:1px solid var(--lbd-grey-d11);background:linear-gradient(150deg,var(--lbd-grey-d11),var(--lbd-grey-d5) 80%);box-shadow:0 5px 10px #0004}
.sx .xtile svg{width:22px;height:22px;color:var(--accent)}
.sx .xtile.go{background:var(--accent);border-color:var(--accent)}
.sx .xtile.go svg{color:var(--lbd-espresso)}
.sx .xtile.decline svg,.sx .xtile.delete svg,
.sx .xtile.bad svg{color:var(--lbd-critical-red)}
.sx .xtile.sm{width:34px;height:34px;border-radius:var(--r-tile)}
.sx .xtile.sm svg{width:17px;height:17px}
.sx .xtile:disabled{opacity:.45}
.sx .xfields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 16px;padding:16px clamp(12px,1.65vw,23px)}
.sx .xfield{display:grid;gap:5px;font-size:var(--lbd-text-small);color:var(--muted);min-width:0}
.sx .xform>.xhead{min-height:58px;height:58px;padding-top:0;padding-bottom:0}
.sx .xinline{display:flex;flex-direction:column;gap:15px;min-height:0}
.sx .xinline>.xhead{flex:none;height:58px;min-height:58px;padding-top:0;padding-bottom:0}
.sx .xinline>.xfields{flex:1;min-height:0;overflow-y:auto;grid-template-columns:repeat(2,minmax(0,1fr));align-content:start;scrollbar-width:thin}
.sx .xinline>.xfields>.xfield:nth-child(-n+2){grid-column:1/-1}
.sx.xediting *{pointer-events:none}
.sx.xediting .xinline,.sx.xediting .xinline *{pointer-events:auto}
.sx .xinline>.xhead,.sx .xinline>.xeditcard{outline:2px solid #fff;outline-offset:-2px}
.sx .xinline .xbtn.main-action{background:#fff;border-color:var(--muted);color:var(--lbd-grey-d2)}
.sx .xinline>.xhead h2{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sx .xinline>.xhead .heading-label{min-width:0;flex:1}
.sx .xactions{grid-column:1/-1;display:flex;justify-content:flex-end;gap:10px;padding-top:4px}
.sx .xbtn{width:var(--btn-cancel-w);justify-content:center;text-align:center;white-space:nowrap;min-height:40px;padding:0;border-radius:var(--r-tile);border:1px solid var(--lbd-grey-d14);background:transparent;color:var(--ink);font-size:var(--lbd-text-base)}
.sx .xbtn.main-action{width:var(--btn-w);background:var(--accent);border-color:var(--accent);color:var(--lbd-espresso)}
.sx .xbtn:disabled{opacity:.5}
.sx .xsubmit{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px clamp(12px,1.65vw,23px)}
.sx .xsubmit small{display:block;font-size:var(--lbd-text-small);color:var(--muted);margin-top:2px}
.sx .xdlg{position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:#000a;padding:16px}
.sx .xdlgbox{width:min(360px,100%);padding:20px;display:grid;gap:10px}
.sx .xbtn.xdel{width:40px;display:inline-flex;align-items:center;justify-content:center}
.sx .xbtn.xdel .sx-icon{width:18px;height:18px}
.sx .xdlgbox p{font-size:var(--lbd-text-body);color:var(--muted)}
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
const REC_TILES = [["all", "Total Properties", I_Droplets, "Properties"], ["tb1", "To Book R1", I_ClipboardCheck, "To Book"], ["tb2", "To Book R2", I_ClipboardCheck, "To Book"], ["tb3", "To Book R3", I_ClipboardCheck, "To Book"], ["booked", "Booked And Upcoming", I_CalendarDays, "Scheduled"], ["missing", "Missing Tasks", I_FileText, "Properties"]];

const card = (title, iconName, children, key, extra) => jsxs("section", { className: `card surface${extra ? " " + extra : ""}`, "aria-label": title, children: [
  jsx("div", { className: "card-heading", children: jsx("div", { className: "heading-label", children: [iconName ? sxIcon(iconName) : null, jsx("h2", { children: title })] }) }),
  jsx("div", { className: "card-rows", children })
] }, key || title);

// The Support dashboard (Business Support): Recycled Water, New Projects and Compliance Certificates.
function SupportScreen({ nav, bell, onAvatar }) {
  const [focus, setFocus] = useState("today");
  const [taskAdd, setTaskAdd] = useState(false);
  const [orderKind, setOrderKind] = useState("");
  const [kindMenu, setKindMenu] = useState(false);
  const [dragO, setDragO] = useState(null);
  const [nt, setNt] = useState({ title: "", due: "", note: "", rep: "", who: "" });
  const [editOrig, setEditOrig] = useState(null);
  const [editId, setEditId] = useState(null);
  const [delAsk, setDelAsk] = useState(false);
  const [tickedIds, setTickedIds] = useState([]);
  const tickHoldFn = useCheckHold();
  const tickHold = tickHoldFn.held;
  const [detId, setDetId] = useState(null);
  useEffect(() => { setDetId(null); }, [focus]);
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
  const selfId = "support";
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
    [["New Projects", "newprojects"], ["Recycled Water", "recycled"], ["Compliance Certificates", "certs"]].filter(([n]) => n.toLowerCase().includes(q)).forEach(([n, v]) => hits.push([`Support, ${n}`, () => goSupport(v)]));
    if (`${NP_SAMPLE.builder} ${NP_SAMPLE.address}`.toLowerCase().includes(q)) hits.push([`New Projects, ${NP_SAMPLE.address}`, () => { goSupport("newprojects"); setNpOpen(true); }]);
    list.filter((j) => `${j.address} ${j.client || ""}`.toLowerCase().includes(q)).slice(0, 12).forEach((j) => hits.push([`Recycled Water, ${j.address}`, () => goSupport("recycled", j.id)]));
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
    jsx("div", { className: "navalert", "aria-hidden": "true", children: nav.main.map((it) => jsx("div", { children: DEPT_ALERT[it.id] > 0 ? jsx("span", { style: { backgroundColor: navAccentColour(it.id) } }) : null }, it.id)) })
  ] });
  const modalEl = modal ? jsx("div", { className: "modalback", onClick: () => setModal(null), children: jsxs("div", { className: "modal", role: "dialog", "aria-label": modal.title, onClick: (e) => e.stopPropagation(), children: [jsx("button", { type: "button", className: "modalclose", "aria-label": "Close", onClick: () => setModal(null), children: "×" }), jsx("h2", { children: modal.title }), modal.body] }) }) : null;
  const errEl = err ? jsx("p", { className: "note red", style: { margin: "0 4px 12px" }, children: err }, "err") : null;
  const pageHead = (title, onBackClick) => jsxs("div", { className: "pagehead", children: [jsxs("button", { type: "button", className: "backbtn", onClick: onBackClick, children: [jsx(I_ChevronLeft, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: onBackClick === goHome ? "Support" : "Back" })] }), jsx("h1", { children: title })] });
  const shell = (content, opts) => jsxs("div", { className: "sx", style: { "--accent": "var(--bs-accent)" }, children: [jsx("style", { children: SX_CSS }), jsx("svg", { "aria-hidden": "true", width: 0, height: 0, style: { position: "absolute", overflow: "hidden", color: "var(--bs-accent)" }, dangerouslySetInnerHTML: { __html: `<defs>${SX_RIBBON}</defs>` } }), jsxs("div", { className: "sx-shell", children: [header, opts && opts.home ? null : navBar(false), errEl, content] }), modalEl] });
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
  const tiles = [["New Projects", I_FolderPlus, 1, "To Load", "newprojects"], ["Recycled Water", I_Droplets, jobs ? open : 0, "Open", "recycled"], ["Book Water Meter", I_Meter, 0, "Coming Soon", "watermeter"], ["Compliance Certificates", I_ClipboardCheck, 0, "To Issue", "certs"], ["Daily Tasks", I_Tasks, 0, "To Do", "tasks"]];
  const tileEl = ([label, Icon, n, sub, v]) => jsxs("button", { type: "button", className: "tile", onClick: v === "watermeter" ? void 0 : () => goSupport(v), "aria-label": `${label}, ${n} ${sub}`, children: [n > 0 ? jsx("span", { className: "count", children: n }) : null, jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, label);
  const blankTile = (i) => jsx("button", { type: "button", className: "tile blank", disabled: true, "aria-hidden": "true", tabIndex: -1 }, `b${i}`);
  const rowBtn = (label, inner, cls) => jsx("button", { type: "button", className: cls, onClick: () => sample(label), children: inner }, label);
  const recDash = view === "recycled";
  const welcome = jsxs("section", { className: "welcome surface xfin", children: [jsx("svg", { className: "corner-ribbon", "aria-hidden": "true", focusable: "false", dangerouslySetInnerHTML: { __html: '<use href="#sx-corner-ribbon" width="100%" height="100%"/>' } }), jsx("div", { children: jsx("h1", { children: recDash ? "Recycled Water" : "Business Support" }) })] });
  const fApi = { none: true, people: [], tasks: [], group: "Support", onToggle() {}, onUntick() {}, onEdit() {}, onAdd() {}, onArchive() {}, onOrder() {} };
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
  const tickTask = (t) => { setDetId(null); setTickedIds((l) => l.includes(t.id) ? l : [...l, t.id]); tickHoldFn.hold(t.id); fApi.onToggle(t.id); };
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
    jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(isNew ? I_Plus : I_SquarePen, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: isNew ? "Add Task" : "Edit Task" }) })] }) }),
    jsxs("label", { className: "xfield", children: ["Task Name", jsx("input", { className: "xin", autoFocus: true, value: nt.title, onChange: (e) => setNt({ ...nt, title: e.target.value }) })] }),
    jsxs("label", { className: "xfield", children: ["Details", jsx("textarea", { className: "xin xtxt", value: nt.note, onChange: (e) => setNt({ ...nt, note: e.target.value }) })] }),
    jsxs("div", { className: "xtwo", children: [
      jsxs("div", { className: "xfield", children: [isNew ? "Start Date" : "Date", jsxs("div", { className: "xdate", children: [
        jsx("input", { className: "xin", "aria-label": "Due date", type: "date", value: nt.due, onClick: (e) => { try { e.currentTarget.showPicker && e.currentTarget.showPicker(); } catch (_) {} }, onChange: (e) => setNt({ ...nt, due: e.target.value }) }),
        jsx("span", { className: "xdtxt" + (nt.due ? "" : " ph"), children: nt.due ? fmtDMY(parseISO(nt.due)) : "Select Date" }),
        jsx(I_CalendarDays, { className: "xdico", strokeWidth: 1.4 })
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
      isNew ? null : jsx("button", { type: "button", className: "xbtn xdel", "aria-label": "Archive task", onClick: () => setDelAsk(true), children: jsx(I_Archive, { className: "sx-icon", strokeWidth: 1.4 }) }),
      jsx("button", { type: "button", className: "xbtn cancel", onClick: closeForm, children: "Cancel" }),
      jsx("button", { type: "submit", className: "xbtn main-action", disabled: !nt.title.trim(), children: "Confirm Changes" })
    ] }),
    delAsk ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface", role: "dialog", "aria-label": "Archive Task", children: [
      jsxs("div", { className: "heading-label", children: [jsx(I_Archive, { className: "sx-icon", strokeWidth: 1.2 }), jsx("h2", { children: "Archive Task" })] }),
      jsx("p", { children: "This task will stop and move to history." }),
      jsxs("div", { className: "xtiles", children: [
        jsx("button", { type: "button", className: "xbtn cancel", onClick: () => setDelAsk(false), children: "Cancel" }),
        jsx("button", { type: "button", className: "xbtn main-action", onClick: () => { const id = editId; setDelAsk(false); closeForm(); if (fApi && fApi.onArchive) fApi.onArchive(id); }, children: "Confirm Archive" })
      ] })
    ] }) }) : null
  ] });
  const tasks = fTasks
    ? jsxs("section", { className: "tasks surface", "aria-label": "Today's Focus", children: [
      jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [sxIcon("target"), jsx("div", { children: jsx("h2", { children: "Today’s Focus" }) })] }) }),
      jsxs("div", { className: "task-content", children: [
        jsx("div", { className: "task-ring", style: { background: `conic-gradient(var(--accent) 0 ${fOpen.length ? Math.round(fOpenToday.length / fOpen.length * 100) : 0}%,var(--lbd-grey-d13) 0)` }, "aria-label": `${fOpenToday.length} due today`, children: jsx("div", { children: jsx("strong", { children: fOpenToday.length }) }) }),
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
    if (i === dragO.from) return { transform: `translateY(${dragO.dy}px)` };
    const sh = dragO.from < dragO.to && i > dragO.from && i <= dragO.to ? -dragO.h : dragO.from > dragO.to && i >= dragO.to && i < dragO.from ? dragO.h : 0;
    return { transform: `translateY(${sh}px)`, transition: "transform 180ms ease" };
  };
  const updates = fTasks
    ? jsxs("section", { className: "updates surface xtl", "aria-label": focus === "today" ? "Tasks due today" : "All tasks", children: [
      editId || taskAdd ? editForm(!editId) : null,
      editId || taskAdd ? null : jsxs("div", { className: "card-heading", children: [
        jsxs("div", { className: "heading-label", children: [jsx(I_Tasks, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: focus === "today" ? "Due Today" : focus === "done" ? "Completed Today" : orderKind ? `${orderKind[0].toUpperCase()}${orderKind.slice(1)} Tasks` : `${fApi.group} Tasks` }) })] }),
        focus === "all" && !fApi.none ? jsxs("span", { className: "xhb", children: [jsx("button", { type: "button", className: "xplus", "aria-label": "Add task", "aria-expanded": taskAdd, onClick: () => { setEditId(null); setNt({ title: "", due: "", note: "", rep: "", who: "" }); setTaskAdd((v) => !v); }, children: jsx(I_Plus, { strokeWidth: 1.4 }) }), jsx("button", { type: "button", className: "xplus" + (orderKind || kindMenu ? " on" : ""), "aria-label": "Put daily, weekly or monthly tasks in order", "aria-pressed": !!orderKind, onClick: () => { setDragO(null); if (orderKind) { setOrderKind(""); setKindMenu(false); } else setKindMenu((v) => !v); }, children: jsx(I_Filter, { strokeWidth: 1.4 }) })] }) : null
      ] }),
      kindMenu && !orderKind && !editId && !taskAdd ? jsx("div", { className: "xkinds", role: "group", "aria-label": "Choose which tasks to put in order", children: [["daily", "Daily"], ["weekly", "Weekly"], ["monthly", "Monthly"]].map(([k, l]) => jsx("button", { type: "button", key: k, onClick: () => { setOrderKind(k); setKindMenu(false); }, children: l })) }) : null,
      editId || taskAdd ? null : focusList.length ? jsx("div", { className: "card-rows xtasklist", children: (focus === "today" && focusList.some((x) => x.id === detId) ? focusList.filter((x) => x.id === detId) : focusList).flatMap((t, ti) => [jsxs("div", { className: "update-row xtask" + (dragO && dragO.from === ti ? " dragging" : ""), ...(dailyView ? { "data-xo": "1", style: rowShift(ti) } : {}), children: [
        focus === "today" ? (tickHold.includes(t.id) ? jsx("button", { type: "button", className: "xchk on", role: "checkbox", "aria-checked": true, "aria-label": `${t.label || t.title} done`, children: jsx(I_Check, {}) }) : jsx("button", { type: "button", className: "xchk", role: "checkbox", "aria-checked": false, "aria-label": `Mark ${t.label || t.title} done`, onClick: () => tickTask(t) })) : focus === "done" ? jsx("button", { type: "button", className: "xchk on", role: "checkbox", "aria-checked": true, "aria-label": `Mark ${t.title} not done`, onClick: () => untickTask(t), children: jsx(I_Check, {}) }) : null,
        focus === "today" ? [jsx("span", { className: "row-copy xdnm", children: jsx("strong", { children: t.label || t.title }) }, "n"), jsx("small", { className: "xtdue" + (String(t.note || "").trim() ? " xhd" : "") + (t.due && t.due < tdy ? " xover" : ""), children: t.due ? fmtDMY(parseISO(t.due)) : "No Due Date" }, "d")] : focus === "done" ? [jsx("span", { className: "row-copy xdnm", children: jsx("strong", { children: t.label || t.title }) }, "n"), t.doneBy ? jsx("small", { className: "xdby", children: String(t.doneBy).split(" ")[0] }, "m") : null] : focus === "all" ? [dailyView ? jsx("span", { className: "xon", children: String(ti + 1).padStart(2, "0") }, "o") : null, jsx("span", { className: "row-copy xdnm", children: jsx("strong", { children: t.label || t.title }) }, "n"), jsx("small", { className: "xtdue xhd" + (!t.done && t.due && t.due < tdy ? " xover" : ""), children: t.due ? fmtDMY(parseISO(t.due)) : "No Due Date" }, "d")] : jsxs("span", { className: "row-copy", children: [jsx("strong", { children: t.label || t.title }), jsx("small", { className: !t.done && t.due && t.due < tdy ? "xover" : undefined, children: t.due ? fmtDMY(parseISO(t.due)) : "No Due Date" })] }),
        focus === "all" ? (dailyView ? jsx("button", { type: "button", className: "xgrip", "aria-label": `Hold and drag to move ${t.title}`, onPointerDown: (e) => dragStart(e, t, ti), onPointerMove: dragMove, onPointerUp: dragEnd, onPointerCancel: dragEnd, onContextMenu: (e) => e.preventDefault(), children: jsx(I_Grip, { className: "sx-icon" }) }) : jsx("button", { type: "button", className: "xedt", "aria-label": `Edit ${t.title}`, onClick: () => startEdit(t), children: jsx(I_SquarePen, { className: "sx-icon" }) })) : null,
        focus === "today" && String(t.note || "").trim() ? jsx("button", { type: "button", className: "xedt xdet", "aria-label": detId === t.id ? `Hide details of ${t.title}` : `Show details of ${t.title}`, "aria-expanded": detId === t.id, onClick: () => setDetId(detId === t.id ? null : t.id), style: { transform: detId === t.id ? "rotate(-90deg)" : "rotate(90deg)" }, children: sxIcon("arrow") }) : null
      ] }, t.id), ...(focus === "today" && detId === t.id && String(t.note || "").trim() ? [jsxs("div", { className: "xnote", children: [jsx("small", { className: "xnh", children: "Details" }), jsx("p", { children: t.note })] }, t.id + "n")] : [])]) }) : taskAdd ? null : jsx("h2", { className: "xempty", children: focus === "today" ? (doneToday ? "All tasks completed" : "No tasks due today") : focus === "done" ? "Nothing completed today" : `No ${String(fApi.group).toLowerCase()} tasks` })
    ] })
    : jsxs("section", { className: "updates surface", "aria-label": "Company Updates", children: [
    jsxs("div", { className: "card-heading", children: [heading("Company Updates", sxIcon("news")), rowBtn("Company Updates", ["View All ", sxIcon("arrow")], "text-action")] }),
    jsx("div", { className: "card-rows", children: SX_UPDATES.map(([l, s, t]) => rowBtn(l, [jsx("span", { className: "update-dot" }, "d"), jsxs("span", { className: "row-copy", children: [jsx("strong", { children: l }), jsx("small", { children: s })] }, "c"), jsx("span", { className: "row-time", children: t }, "t")], "update-row")) })
  ] });
  const keyDates = jsxs("section", { className: "dates surface", "aria-label": "Key Dates", children: [
    jsxs("div", { className: "card-heading", children: [heading("Key Dates", sxIcon("calendar")), rowBtn("Calendar", ["View Calendar ", sxIcon("arrow")], "text-action")] }),
    jsx("div", { className: "card-rows", children: SX_DATES.map(([d, m, l, t]) => rowBtn(l, [jsxs("span", { className: "date-tile", children: [jsx("strong", { children: d }), jsx("small", { children: m })] }, "b"), jsxs("span", { children: [jsx("strong", { children: l }), jsx("small", { children: t })] }, "c"), sxIcon("arrow")], "date-row")) })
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
  return shell(jsxs("main", { children: [
    jsxs("div", { className: "desktop-main", children: [
      navBar(true),
      jsxs("div", { className: "column", children: [welcome, jsx("section", { className: "shortcuts", "aria-label": "Support", children: recDash ? REC_TILES.map(([key, label, Icon, sub]) => { const n = list.filter(REC_TESTS[key]).length; return jsxs("button", { type: "button", className: "tile", onClick: () => { setFilter(key); setView("recyclist"); }, "aria-label": `${label}, ${n} ${sub}`, children: [n > 0 ? jsx("span", { className: "count", children: n }) : null, jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }), jsx("span", { children: label })] }, key); }) : [...tiles.slice(0, 4).map(tileEl), blankTile(1), tileEl(tiles[4])] })] }),
      quick,
      jsxs("div", { className: "column xf", children: [tasks, updates] }),
      resources,
      keyDates,
      help
    ] })
  ] }), { home: true });
}

Object.assign(RSV, { SupportScreen });
