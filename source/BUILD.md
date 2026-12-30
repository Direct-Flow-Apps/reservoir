# How to build and deploy Reservoir (read this first in any new chat)

Repo: Direct-Flow-Apps/reservoir, branch main. Pushing to main deploys by itself (Workers Builds). Checks to watch on the commit: "Workers Builds: reservoir" (app files) and "reservoir-api" (Worker). Both must be success.

Layout: source/ holds "Reservoir Core.jsx" (the new Reservoir, Little Black Dress), the three sinajee-*.jsx files (Core is the current Reservoir, then Weir and PersonalHome), build.js, versions.json, make-entries.py, load-check.py. app/public holds what is served (index.html, mail.html, weir.html, the bundle). "Reservoir Worker.js" is the Worker.

Access: if the repo is not in the session, call add_repo for Direct-Flow-Apps/reservoir with push access, clone it, and register it. Never ask Tayler for a Mac folder.

Develop only edits the JSX files (and the Worker file for backend changes). Nothing is built without the command "Build and new bundle please" (or "build and test" / "deploy" as Tayler uses them).

Steps for a bundle
1. In source/ run `npm i esbuild react react-dom` once if node_modules is missing.
2. Pick the name Reservoir-YYYY.MM.DD-vN (Melbourne date, N restarts at v1 each new date, check app/public for existing names).
3. `node build.js ../app/public live Reservoir-YYYY.MM.DD-vN "Change one: what it is in a sentence; Change two: what it is in a sentence"`. The note is the version history. Every change is its own point: the words before the first colon and space are the dot point, the words after are the explanation line under it, and changes are separated by a semicolon and a space. Never join several changes with commas into one point. This applies to every component and the core, every build. Live mode bumps the version stamp and log in each changed JSX file, updates versions.json, sets PREVIEW_BYPASS_AUTH false and writes the bundle name into APP_VERSION. APP_VERSION must match the bundle file name or the app reloads to the home screen on every return.
3b. The core bundle only gets a new name when the core changed (core-version.json holds the hash of the core's inputs and the name it was built as, and is committed). If the build prints "core unchanged, stays <name>", the core bundle, index.html and the entry pages are left alone: commit only the new component files, components.json, component-history.json, component-versions.json, core-version.json and the style sheet. components.json always names the real current core.
4. Point index.html at the new bundle (both the script src and the onerror retry path), then run `python3 make-entries.py ../app/public` to regenerate mail.html and weir.html.
5. Test: serve app/public with `python3 -m http.server 8793` and run `python3 load-check.py` (needs playwright and chrome). All three pages must load with no errors. Report only failures, or say "100% ready".
6. Worker changes: bump WORKER_BUILD (Reservoir-Worker-YYYY.MM.DD-wN) in Reservoir Worker.js.
7. Commit and push to main. Poll the two check runs until both succeed.
8. Reply "Done" and send the bundle files.

A preview build (`preview` instead of `live`) leaves auth bypass on and does not bump versions. Never deploy a preview bundle.

Sandbox: see source/SANDBOX.md and read its HARD RULES first. Work for a Sandbox idea happens only on branch `sandbox`, and the Sandbox bundle is always Sinajee-Test.js (no version numbers, built with `node build.js ../app/public test Sinajee-Test`). Never touch the live JSX, the live Worker, index.html, versions.json or any Reservoir-YYYY.MM.DD-vN file for a Sandbox idea. Never push the Worker file or JSX to main until Tayler says "test approved". Live Worker and index.html only change at deploy.

## Icon library
Every Little Black Dress icon is one SVG file in source/Reservoir Icons, named by its job (home, Plus, Droplets, Tasks...). Screens ask for an icon by name with iconLibrary("Name") from Core and never import Lucide or draw an icon themselves. build.js copies every .svg in that folder into the bundle (the virtual module "icon-library"). To change an icon everywhere, replace its file and build. A file may carry class, width and height on its root tag; the library applies them.

## Colors, text sizes and form parts
Every colour is defined once, with a name, in the COLORS section at the top of lbd-desktop.css: the named colours first (DFP Dark Gray, DFP Light Gray, DFP Orange, Critical Red, Bumblebee, Muted Gray, Eggshell, Snowball, Espresso, Chartreuse, Bluebird), then the unnamed ones (the grey steps --lbd-grey-d1 to d14 and l1 to l12, shadows and tints). The accent colour of each dashboard (Dashboard Template, Finance, Workplace Culture) is listed in the ACCENT COLORS section just under it, each reading a colour from Colors; the dashboard JSX reads its accent only from that list. All text is Aller in Eggshell by default (--ink points at Eggshell, --muted at Muted Gray). Every text size is one of six named sizes (--lbd-text-micro 10, tiny 11, small 12, base 13, body 14, large 15). Rules point at these names, never at a typed in hex or pixel number. The form parts (text field, date picker, tick box, lock switch) are defined once in the core FORM PARTS section.

## Style sheets are their own files
There are two Little Black Dress style sheets. lbd-desktop.css (LBD Desktop) styles every dashboard on laptops, tablets and iPads. lbd-phone.css (LBD Phone) styles every phone screen. A phone screen is a .lbdp root, never a .sx root, so no desktop rule reaches it and no phone rule reaches a dashboard. They share only the named colours and the font family, both defined once in lbd-desktop.css. Phone sizes and styles are the tokens at the top of lbd-phone.css; a phone style is changed in place, never covered by a later rule.
Neither file is inside the bundle. build.js copies both to app/public on every build, and index.html, sandbox.html and sinajee.html load them with link tags (mail.html and weir.html are made from index.html). _headers sets Cache-Control: no-cache on both so browsers check for a new copy on every load. A style only change needs no bundle and no version number: copy the changed file from source to app/public and push. No dashboard carries its own copy of the shared rules.

## Three independent dashboard files
dashboard-template.jsx, finance.jsx and workplace-culture.jsx each hold one whole dashboard and nothing else. Each imports only React, "Reservoir Core.jsx" and sinajee-Core.jsx, never another dashboard file, never reads RSV for anything but registering itself, and carries no style inside the bundle. Each reads only its own section of lbd-desktop.css (selectors gated by .sx:where(.dt), .sx:where(.fin), .sx:where(.cul)) plus the core. Core mounts them. All three build to their own versioned files (see below). Every card carries the class lbd-blank-card, the one global card look.


Finance fetches its own data. finance.jsx loads and saves its own tasks (/api/dept-tasks/finance), expenses (/api/budget, /api/budget/bills), receipts (/api/receipt-records) and staff names (/api/xero/staff). The core holds none of it and passes Finance only the menu and the bell. Finance still imports the core's shared tools (React, session, workerApi, profileApi).

## Business Phone is its own JS file
business-phone.jsx is the phone version of Reservoir Business (phones only, tablets and iPads open the dashboards). It holds the phone top bar, header bar, footer menu and every phone screen, and imports only React, "Reservoir Core.jsx" and sinajee-Core.jsx for the shared functions (calendar, hub, icons, session). It builds to BusinessPhone-YYYY.MM.DD-vN.js, manifest key "phone", registers BusinessPhone in RSV and draws no styles of its own: every phone style is in lbd-phone.css. The core mounts it with LoadedComponent when Reservoir opens on a phone, and as the Phone screen (Access1 and above) from the More menu of the dashboard top bar on a computer.

## Finance is its own JS file (first separate component)

finance.jsx and workplace-culture.jsx are no longer inside the Reservoir bundle. build.js builds each on its own (buildComponents in build.js) into Finance-YYYY.MM.DD-vN.js and WorkplaceCulture-YYYY.MM.DD-vN.js, written next to the bundle in app/public.
- The file reads the core and React from the page (window.__rsvHost, set by the bundle) and registers FinanceDashboard in RSV. It imports nothing else.
- The version goes up only when the built Finance code changed since the last live build (hash kept in source/component-versions.json, which is committed). N restarts at v1 each new date. The date and version are written into the file and shown when hovering the word Finance in the dashboard header.
- app/public/components.json names the current file per component, for example {"finance": "Finance-2026.12.16-v1.js"}. Every live build rewrites it. It is never cached (_headers).
- The core opens Finance by reading components.json, then loading the file it names (LoadedComponent in Reservoir Core.jsx). A Finance only change therefore needs a new Finance file and a new components.json line, not a new bundle.
- A live build keeps the current and the one previous Finance file and removes older ones, the same as the bundle.
- Preview and test builds write Finance-Test.js and components-test.json, no version numbers. A Sandbox test deploy must put those two files on main with Sinajee-Test.js.
- On deploy, git add must include the new Finance file, components.json, component-versions.json and _headers if changed. Push live only after the load check passes and the Finance dashboard opens.
- The Worker (Reservoir Worker.js) does not serve these files and needed no change. The app update push (APP_FORCE_UPDATE) still follows the bundle name only, so a Finance only deploy reaches an open window the next time it loads Finance after a reload.
- Finance, Workplace Culture and Dashboard Template are all separate files now (DashboardTemplate-YYYY.MM.DD-vN.js, manifest key "template"). Nothing of the Dashboard Template is in the core bundle: the core only has its menu entry and opens it with the same loader as the other two. When the Dashboard Template is copied for a new dashboard, the copy gets its own entry in SEPARATE in build.js and its own LoadedComponent in the core, never an import into the bundle.
