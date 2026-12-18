(()=>{var U=Object.create;var w=Object.defineProperty;var A=Object.getOwnPropertyDescriptor;var P=Object.getOwnPropertyNames;var H=Object.getPrototypeOf,F=Object.prototype.hasOwnProperty;var m=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(s){throw t=0,s}};var B=(r,t,s,l)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of P(t))!F.call(r,i)&&i!==s&&w(r,i,{get:()=>t[i],enumerable:!(l=A(t,i))||l.enumerable});return r};var g=(r,t,s)=>(s=r!=null?U(H(r)):{},B(t||!r||!r.__esModule?w(s,"default",{value:r,enumerable:!0}):s,r));var v=m((Z,b)=>{b.exports=window.__rsvHost.react});var y=m((ee,f)=>{f.exports=window.__rsvHost.core});var T=g(v());var u=`/* ##################################################################################################
   # SECTION: DASHBOARD TEMPLATE (only the Dashboard Template component reads from this section)      #
   ################################################################################################## */

:root {
  /* Accent colour: the yellow (bumblebee) the Dashboard Template uses for its accents */
  --dt-accent: var(--lbd-bumblebee);
}

.sx.sx:where(.dt){--accent:var(--dt-accent);--ink:var(--lbd-eggshell);--muted:var(--lbd-eggshell);--line:var(--lbd-grey-d10);--dark-text:var(--lbd-grey-d1);--curve:15px;--r-card:var(--curve);--r-tile:12px;--r-field:8px;--btn-w:var(--lbd-btn-confirm-w);--btn-cancel-w:var(--lbd-btn-cancel-w);--shadow:0 7px 15px #0005;font-family:var(--lbd-font-family);font-weight:400;color:var(--ink);color-scheme:dark;height:100%;overflow-y:auto;background:radial-gradient(ellipse at 58% -14%,var(--lbd-grey-d9),var(--lbd-grey-d5) 46%,var(--lbd-grey-d1) 93%);box-sizing:border-box}
.sx.sx:where(.dt) .primary{background:var(--accent);color:var(--lbd-espresso)}
.sx.sx:where(.dt) .desktop-main,.sx.sx:where(.dt) .desktop-secondary{display:grid;gap:15px;align-items:start}
.sx.sx:where(.dt) .desktop-main>:nth-child(5){grid-area:1/3}
.sx.sx:where(.dt) .desktop-main>:nth-child(6){grid-area:2/3}
.sx.sx:where(.dt) .desktop-main>:nth-child(7){grid-area:3/3}
/* One locked height for the two tall cards on every dashboard, so Support, Finance and the rest are the same size. */
/* Resources and Need Help keep their natural height. The screen fading out sets a fixed height on its fourth and sixth cards, so this puts them back. */
.sx.sx:where(.dt) .desktop-main:not(.xopen)>:nth-child(4),.sx.sx:where(.dt) .desktop-main:not(.xopen)>:nth-child(7),.sx.sx:where(.dt) .desktop-main:not(.xopen)>:nth-child(6):not(.xovw){min-height:0;max-height:none;overflow:visible}
/* Left column on every dashboard: header and tiles sit at the bottom of their space so the gap above the tiles and the gap below them match. */
.sx.sx:where(.dt) .desktop-main>.surface,.sx.sx:where(.dt) .desktop-main>.column>.surface{height:100%}
.sx.sx:where(.dt) .desktop-secondary{grid-template-columns:minmax(0,28.5fr) minmax(0,43.5fr) minmax(0,26fr);margin-top:15px;align-items:stretch}
.sx.sx:where(.dt) .light .heading-label>.sx-icon{color:var(--dark-text)}
.sx.sx:where(.dt) .text-action{white-space:nowrap;padding:4px 0;color:var(--accent);font-size:var(--lbd-text-small);display:flex;align-items:center;gap:3px}
.sx.sx:where(.dt) .light .text-action{color:var(--accent)}
.sx.sx:where(.dt) .text-action .sx-icon{width:13px;height:13px}
/* Add or edit task: the middle card grows down into the Resources space. A hidden spacer holds the same locked height for the top two rows so nothing else on the dashboard moves or resizes. */
.sx.sx:where(.dt) .xtedit .xin,.sx.sx:where(.dt) .xtedit input,.sx.sx:where(.dt) .xtedit textarea,.sx.sx:where(.dt) .xtedit select{font-size:var(--lbd-text-small) !important;height:32px;min-height:32px;padding:0 10px}
.sx.sx:where(.dt) .xtasklist .xedit{padding:8px 0;border-top:1px solid var(--lbd-grey-d10)}
.sx.sx:where(.dt) .date-row,.sx.sx:where(.dt) .update-row,.sx.sx:where(.dt) .quick-row,.sx.sx:where(.dt) .menu-row{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:6px 0;font-size:var(--lbd-text-body);min-height:42px}
.sx.sx:where(.dt) .date-row+.date-row,.sx.sx:where(.dt) .update-row+.update-row,.sx.sx:where(.dt) .menu-row+.menu-row{border-top:1px solid var(--lbd-row-divider)}
.sx.sx:where(.dt) .date-row{min-height:56px}
.sx.sx:where(.dt) .date-row>.sx-icon:last-child,.sx.sx:where(.dt) .quick-row>.sx-icon:last-child{width:16px;height:16px;margin-left:auto}
.sx.sx:where(.dt) .date-row,.sx.sx:where(.dt) .update-row{font-size:var(--lbd-row-main-font)}
.sx.sx:where(.dt) .date-row small,.sx.sx:where(.dt) .update-row small{display:block;font-size:var(--lbd-row-detail-font);line-height:1.3;color:var(--muted);margin-top:2px}
.sx.sx:where(.dt) .light .date-row small,.sx.sx:where(.dt) .light .update-row small{color:var(--lbd-grey-d8)}
.sx.sx:where(.dt) .update-dot{width:10px;height:10px;flex:none;border-radius:50%;background:var(--lbd-grey-l2)}
.sx.sx:where(.dt) .update-row:first-child .update-dot{background:var(--accent)}
.sx.sx:where(.dt) .row-time{font-size:var(--lbd-text-small);white-space:nowrap;color:var(--muted)}
.sx.sx:where(.dt) .light .row-time{color:var(--lbd-grey-d12)}
.sx.sx:where(.dt) .supportpanel{position:relative;overflow:hidden;isolation:isolate}
.sx.sx:where(.dt) .supportpanel p{font-size:var(--lbd-text-body);line-height:1.4;color:var(--muted);margin:10px 0;max-width:210px}
.sx.sx:where(.dt) .primary{display:inline-flex;align-items:center;gap:5px;border-radius:var(--r-tile);min-height:40px;padding:0 16px;font-size:var(--lbd-text-base)}
.sx.sx:where(.dt) .primary:disabled{opacity:.5}
.sx.sx:where(.dt) .primary .sx-icon{width:15px;height:15px}
.sx.sx:where(.dt) .primary.xnew{width:var(--btn-w);justify-content:center;padding:0;white-space:nowrap}
.sx.sx:where(.dt) .pagehead{display:flex;align-items:center;gap:14px;margin:0 4px 14px}
.sx.sx:where(.dt) .backbtn{display:flex;align-items:center;gap:4px;height:36px;padding:0 12px 0 6px;border-radius:18px;background:var(--lbd-grey-d6);border:1px solid var(--line);font-size:var(--lbd-text-base)}
.sx.sx:where(.dt) .backbtn:hover{background:var(--lbd-grey-d8)}
.sx.sx:where(.dt) .backbtn svg{width:18px;height:18px}
.sx.sx:where(.dt) .stack{display:grid;gap:12px;max-width:980px;margin:0 4px}
.sx.sx:where(.dt) .card{padding:14px clamp(12px,1.65vw,23px)}
.sx.sx:where(.dt) .rowline{display:flex;gap:8px;flex-wrap:wrap}
.sx.sx:where(.dt) .quad{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.sx.sx:where(.dt) .quad .wide{grid-column:1 / -1}
.sx.sx:where(.dt) .card.insp .heading-label h2{color:var(--lbd-bluebird)}
.sx.sx:where(.dt) .quad .field{min-width:110px}
@media (max-width:820px){.sx.sx:where(.dt) .quad{grid-template-columns:minmax(0,1fr)}}
.sx.sx:where(.dt) .rowline.tri{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr) minmax(0,7fr);gap:8px}
.sx.sx:where(.dt) .rowline.tri .field{min-width:0}
.sx.sx:where(.dt) .rowline.m{margin-top:10px}
.sx.sx:where(.dt) .chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
.sx.sx:where(.dt) .chip{height:34px;border-radius:17px;padding:0 14px;background:var(--lbd-grey-d8);font-size:var(--lbd-text-base)}
.sx.sx:where(.dt) .chip[aria-pressed=true]{background:var(--accent);color:var(--lbd-espresso)}
.sx.sx:where(.dt) .jobrow{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:14px 18px}
.sx.sx:where(.dt) .jobrow:hover{filter:brightness(1.1)}
.sx.sx:where(.dt) .stagebox{width:30px;height:30px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:var(--lbd-text-base);border:1px solid var(--lbd-grey-l1);flex:none}
.sx.sx:where(.dt) .stagebox.done{background:var(--accent);border-color:var(--accent);color:var(--lbd-snowball)}
.sx.sx:where(.dt) .stagebox.booked{background:var(--accent);border-color:var(--accent);color:var(--lbd-espresso)}
.sx.sx:where(.dt) .chev{width:34px;height:34px;border-radius:8px;background:var(--lbd-grey-d8);display:grid;place-items:center;flex:none}
.sx.sx:where(.dt) .chev svg{width:18px;height:18px}
/* Phone layout: one column, the app footer does the navigation, every card and tile fits the width. */
.sx.sx:where(.dt) .xfadeout .xf,.sx.sx:where(.dt) .xfadeout .xpane{opacity:0}
.sx.sx:where(.dt) .xpane{transition:opacity .22s ease}
.sx.sx:where(.dt) .xanim .xf,.sx.sx:where(.dt) .xanim .xpane{animation:sxfadein .26s ease both}
@keyframes sxfadein{from{opacity:0}to{opacity:1}}
.sx.sx:where(.dt) .desktop-main>.xpane{grid-area:1/2/4/4;position:relative;overflow:hidden;min-height:0;padding:0;background:none;border:0;box-shadow:none}
.sx.sx:where(.dt) .xscroll{position:absolute;inset:0;overflow-y:auto;padding:0 2px 2px 0;scrollbar-width:thin}
.sx.sx:where(.dt) .xexp,.sx.sx:where(.dt) .xform{display:grid;gap:12px;align-content:start}
.sx.sx:where(.dt) .xpay{flex:1 1 0;min-height:0;overflow:hidden;contain:none}
.sx.sx:where(.dt) .xpick{position:relative;display:flex;align-items:center;gap:6px;color:var(--muted);font-size:var(--lbd-text-large);cursor:pointer;min-width:0}
.sx.sx:where(.dt) .xpick span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:240px}
.sx.sx:where(.dt) .xpick .sx-icon{width:14px;height:14px;flex:none;transform:rotate(90deg)}
.sx.sx:where(.dt) .xpick span.sel{color:var(--accent)}
.sx.sx:where(.dt) .xpick select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:var(--lbd-text-large)}
.sx.sx:where(.dt) .xpgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:16px}
.sx.sx:where(.dt) .xpt{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#41424778;border-radius:var(--r-tile);padding:11px 14px;min-width:0;min-height:56px}
.sx.sx:where(.dt) .xpt{grid-column:span 2}
.sx.sx:where(.dt) .xpcard{background:#41424778;border-radius:var(--r-tile);padding:2px 14px 4px;margin-bottom:16px}
.sx.sx:where(.dt) .xcl>div{display:flex;flex-direction:column;gap:5px;min-width:0}
.sx.sx:where(.dt) .xcl small{font-size:var(--lbd-text-tiny);color:var(--muted)}
.sx.sx:where(.dt) .xcl span{font-size:var(--lbd-text-body);color:var(--muted);overflow-wrap:anywhere}
.sx.sx:where(.dt) .xcl span.none{color:var(--muted)}
.sx.sx:where(.dt) .xpsubtop{margin:var(--lbd-sub-top,12px) 0 var(--lbd-sub-under,10px)}
.sx.sx:where(.dt) .xpsub{margin:12px 0 4px;border-top:1px solid #ffffff1a;padding-top:14px}
.sx.sx:where(.dt) .xpflip{margin:0 0 16px;background:#41424778;border-radius:var(--r-tile);padding:12px 14px 10px}
.sx.sx:where(.dt) .xpflip>div{border:0 !important;padding:0 !important;margin:0 !important;height:auto !important;min-height:0 !important}
.sx.sx:where(.dt) .xpflip>div>span:first-child{color:var(--muted) !important;font-size:var(--lbd-text-tiny) !important;font-weight:400 !important}
.sx.sx:where(.dt) .xpflip .dfp-flip+div{color:var(--muted) !important;opacity:1 !important}
.sx.sx:where(.dt) .xpsplit{grid-column:span 2;display:grid;grid-template-columns:65fr 35fr;gap:10px;min-width:0}
.sx.sx:where(.dt) .xpsplit .xpt{grid-column:auto}
.sx.sx:where(.dt) .xpt.wide{grid-column:1/-1}
.sx.sx:where(.dt) .xpt>div{display:flex;flex-direction:column;gap:5px;min-width:0}
.sx.sx:where(.dt) .xpt small{font-size:var(--lbd-text-tiny);color:var(--muted)}
.sx.sx:where(.dt) .xpt span{font-size:var(--lbd-text-body);color:var(--muted);overflow-wrap:anywhere}
.sx.sx:where(.dt) .xpt span.none{color:var(--muted)}
.sx.sx:where(.dt) .xpt span.xover{color:var(--lbd-critical-red) !important}
.sx.sx:where(.dt) .xpact{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:8px;color:var(--accent)}
.sx.sx:where(.dt) .xpact:hover{background:#ffffff14}
.sx.sx:where(.dt) .xrc .xrstl.bad,.sx.sx:where(.dt) .xrc .xrbad{color:var(--lbd-critical-red)}
.sx.sx:where(.dt) .xfull{grid-column:1/-1}
.sx.sx:where(.dt) .xdrop{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:52px;padding:0 10px 0 12px;border:1px dashed var(--lbd-grey-d14);border-radius:var(--r-field);font-size:var(--lbd-text-base);color:var(--muted)}
.sx.sx:where(.dt) .xdrop.over{border-color:var(--accent)}
.sx.sx:where(.dt) .xdrop.bad{border-color:var(--lbd-critical-red);color:var(--lbd-critical-red)}
/* One padding on all four sides for the four Overview cards; nothing inside adds more at the bottom. */
.sx.sx:where(.dt) .xtb small,.sx.sx:where(.dt) .xlv small{font-size:var(--lbd-text-micro);color:var(--muted);white-space:nowrap}
.sx.sx:where(.dt){--mg:8px}
.sx.sx:where(.dt).xediting .xinline,.sx.sx:where(.dt).xediting .xinline *{pointer-events:auto}
.sx.sx:where(.dt) .xinline>.lbd-rhead,.sx.sx:where(.dt) .xinline>.xeditcard{outline:2px solid #fff;outline-offset:-2px}
.sx.sx:where(.dt) .xsubmit{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px clamp(12px,1.65vw,23px)}
.sx.sx:where(.dt) .xsubmit small{display:block;font-size:var(--lbd-text-small);color:var(--muted);margin-top:2px}

/* Dashboard template: the template draws no styles of its own, everything comes from this file. */
.sx.sx:where(.dt){--accent:var(--dt-accent)}



/* Mirror of the left and middle component rules above, for the Dashboard Template only. While the screen before it fades out, its own styles are still on the page and would override these; this copy outranks them. Generated from the sections above: change the sections above and regenerate. */
.sx.sx:where(.dt) h1{font-size:var(--lbd-dash-font);letter-spacing:var(--lbd-dh-letter-spacing);line-height:var(--lbd-dh-line-height)}
.sx.sx:where(.dt) .welcome.surface{position:relative;overflow:hidden;isolation:isolate;display:flex;align-items:center;justify-content:space-between;gap:var(--lbd-dh-gap);min-height:var(--lbd-dh-min-height);padding:var(--lbd-dh-padding);background:var(--lbd-dh-bg);border:var(--lbd-dh-border);border-radius:var(--lbd-dh-radius);box-shadow:var(--lbd-dh-shadow)}
.sx.sx:where(.dt) .welcome>div{padding-left:var(--lbd-dh-text-inset);border-left:var(--lbd-dh-bar-width) solid transparent}
.sx.sx:where(.dt) .welcome p{color:var(--muted);margin-top:6px;font-size:var(--lbd-text-body);line-height:1.35}
.sx.sx:where(.dt) .welcome-date{align-self:flex-start;display:flex;align-items:center;gap:6px;font-size:var(--lbd-text-small);white-space:nowrap;padding-top:6px}
.sx.sx:where(.dt) .welcome-date .sx-icon{width:17px;height:17px}
.sx.sx:where(.dt) .shortcuts{display:grid;gap:var(--lbd-tile-gap);grid-template-columns:repeat(var(--lbd-ft-columns),minmax(0,1fr));grid-auto-rows:1fr}
@media (min-width:701px){.sx.sx:where(.dt) .shortcuts{grid-template-rows:repeat(var(--lbd-ft-rows),var(--lbd-ft-height));height:calc(var(--lbd-ft-rows) * var(--lbd-ft-height) + (var(--lbd-ft-rows) - 1) * var(--lbd-tile-gap))}.sx.sx:where(.dt) .shortcuts .tile{min-height:0;overflow:hidden}}
.sx.sx:where(.dt) .tile svg{width:var(--lbd-ft-icon);height:var(--lbd-ft-icon);color:var(--accent)}
.sx.sx:where(.dt) .tile.on{background:linear-gradient(150deg,color-mix(in srgb,var(--accent) var(--lbd-ft-on-tint),var(--lbd-grey-d11)),color-mix(in srgb,var(--accent) var(--lbd-ft-on-tint-end),var(--lbd-grey-d5)) 80%);border:var(--lbd-ft-on-border-width) solid var(--accent);padding:7px 2px}
.sx.sx:where(.dt) .task-content{display:flex;justify-content:center;align-items:center;gap:var(--lbd-tf-content-gap);margin-top:0}
.sx.sx:where(.dt) .task-ring{width:var(--lbd-tf-ring-size);aspect-ratio:1;display:grid;place-items:center;border-radius:50%;background:conic-gradient(var(--accent) 0 64%,var(--lbd-tf-ring-track) 64%)}
.sx.sx:where(.dt) .task-ring>div{width:var(--lbd-tf-ring-hole-size);height:var(--lbd-tf-ring-hole-size);display:grid;align-content:center;justify-items:center;border-radius:50%;background:var(--lbd-tf-ring-hole)}
.sx.sx:where(.dt) .task-ring strong{font-size:var(--lbd-tf-ring-number-font)}
.sx.sx:where(.dt) .task-item+.task-item{border-top:var(--lbd-tf-row-line)}
.sx.sx:where(.dt) .task-item .sx-icon{margin-left:auto;width:var(--lbd-tf-chevron);height:var(--lbd-tf-chevron)}
.sx.sx:where(.dt) .task-num{min-width:var(--lbd-tf-number-width);text-align:center;color:var(--muted);flex:none}
.sx.sx:where(.dt) .card-heading,.sx.sx:where(.dt) .heading-label{display:flex;align-items:center;gap:9px}
.sx.sx:where(.dt) .xh3{margin:var(--lbd-sub-top) 0 var(--lbd-sub-under);display:flex;align-items:center;gap:7px;font-size:var(--lbd-sub-font);line-height:var(--lbd-sub-icon);font-weight:400;color:var(--lbd-snowball)}
/* Ring progress for the template: no tasks, so the ring is empty. Sits after the mirror so the mirror does not override it. */
.sx.sx:where(.dt) .task-ring{background:conic-gradient(var(--accent) 0 0%,var(--lbd-grey-d13) 0)}
`;var e=g(y()),k="Dashboard Template 2026.12.19 v1",h=(0,e.iconLibrary)("Square"),W=(0,e.iconLibrary)("LayoutDashboard"),N="Dashboard Template",d=(r,t)=>(0,e.jsx)((0,e.iconLibrary)(r),{className:t||"sx-icon"}),G=[["10","Nov","Team Meeting","10:00 AM"],["15","Nov","Training Session","1:00 PM"],["22","Nov","Company Event","All Day"]],K=[["Document Library","policies"],["Forms","checklist"],["Support","help"]],Q=[["Templates","policies"],["Guides","book"],["SOPs","resources"],["Updates","updates"]],X=[["Dashboard",W,!0],["Tile One",h],["Tile Two",h],["Tile Three",h],["Tile Four",h],["Tile Five",h]],p=(r,t)=>(0,e.jsxs)("div",{className:"heading-label",children:[t,(0,e.jsx)("h2",{children:r})]});function J({nav:r,bell:t,onAvatar:s}){let l=N,i=(0,e.useLbdTaskLists)(N),[o,c]=(0,T.useState)(()=>(0,e.lbdUpdReopen)()),z=(0,e.useLbdUpdateWaiting)("template",k),S=(0,e.jsx)(e.LbdTopBar,{nav:r,bell:t,onAvatar:s,self:e.CID.dt}),D=(0,e.jsx)(e.LbdMenuBar,{nav:r,self:e.CID.dt}),O=(0,e.jsxs)("section",{className:"welcome surface xfin",children:[(0,e.jsx)("span",{className:"lbd-swoosh","aria-hidden":"true"}),(0,e.jsx)("div",{children:(0,e.jsx)("h1",{children:l})})]}),_=(0,e.jsx)("section",{className:"shortcuts","aria-label":l,children:X.map(([a,x,n])=>(0,e.jsxs)("button",{type:"button",className:n&&!o?"tile on":"tile","aria-current":n&&!o?"page":void 0,"aria-label":a,onClick:n?()=>c(!1):void 0,children:[(0,e.jsx)(x,{strokeWidth:1.2,absoluteStrokeWidth:!0}),(0,e.jsx)("span",{children:a})]},a))}),L=(0,e.jsxs)("section",{className:"quick-links surface","aria-label":"Quick Links",children:[(0,e.jsx)("div",{className:"card-heading",children:p("Quick Links",d("link"))}),(0,e.jsx)("div",{className:"quick-grid",children:Q.map(([a,x])=>(0,e.jsxs)("button",{type:"button",className:a==="Updates"&&o?"tile on":"tile",onClick:a==="Updates"?()=>c(!0):void 0,children:[a==="Updates"&&z?(0,e.jsx)("span",{className:"count upd",role:"status","aria-label":"Update waiting"}):null,d(x),(0,e.jsx)("span",{children:a})]},a))})]}),E=(0,e.jsx)(e.LbdTodaysFocus,{tl:i}),j=(0,e.jsx)(e.LbdComponentTasks,{tl:i}),C=(0,e.jsxs)("section",{className:"resources surface xf","aria-label":"Resources",children:[(0,e.jsx)("div",{className:"card-heading",children:p("Resources",d("resources"))}),(0,e.jsx)("div",{className:"card-rows",children:K.map(([a])=>(0,e.jsxs)("button",{type:"button",className:"quick-row",children:[(0,e.jsx)("strong",{children:a}),d("external")]},a))})]}),q=(0,e.jsx)("section",{className:"surface lbd-rhead","aria-label":"Key Dates",children:(0,e.jsxs)("div",{className:"card-heading",children:[p("Key Dates",d("calendar")),(0,e.jsxs)("button",{type:"button",className:"lbd-rhead-link",children:["View Calendar ",d("arrow")]})]})}),R=(0,e.jsx)("section",{className:"rc-body surface","aria-label":"Dates",children:(0,e.jsx)("div",{className:"lbd-rows",children:G.map(([a,x,n,M])=>(0,e.jsxs)("button",{type:"button",className:"lbd-row",children:[(0,e.jsxs)("span",{className:"date-tile",children:[(0,e.jsx)("strong",{children:a}),(0,e.jsx)("small",{children:x})]}),(0,e.jsxs)("span",{className:"lbd-row-text",children:[(0,e.jsx)("span",{children:n}),(0,e.jsx)("small",{children:M})]}),d("arrow")]},n))})}),I=(0,e.jsxs)("section",{className:"rc-help surface xf","aria-label":"Need Help?",children:[(0,e.jsx)("div",{className:"card-heading",children:p("Need Help?",d("help"))}),(0,e.jsx)("p",{children:"Find answers, submit a request or contact support."}),(0,e.jsxs)("button",{type:"button",className:"rc-btn",children:["Get Support ",d("arrow")]})]});return(0,e.jsxs)("div",{className:"sx dt lbd-screen-background",children:[(0,e.jsx)("style",{children:u}),(0,e.jsxs)("div",{className:"sx-shell",children:[S,(0,e.jsx)("main",{children:(0,e.jsxs)("div",{className:"desktop-main",children:[D,(0,e.jsxs)("div",{className:"column",children:[O,_,L]}),(0,e.jsxs)("div",{className:"column xf",children:[E,j]}),C,o?(0,e.jsx)(e.LbdUpdates,{name:"Dashboard Template",version:k,mkey:"template"}):q,o?null:R,o?null:I]})})]})]})}Object.assign(e.RSV,{DashboardTemplate:J});})();
