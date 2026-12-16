# Sandbox (the safe test environment)

HARD RULES (Tayler, 08.12.2026, in capitals because they were broken once)
- Never touch the Reservoir live files for a Sandbox idea. The live JSX files, the live Worker, index.html, mail.html, weir.html, the live version numbers (Reservoir-YYYY.MM.DD-vN) and versions.json are changed only by an approved deploy ("test approved").
- A Sandbox idea is developed only on the git branch `sandbox`, in the JSX files and Worker on that branch (the branch starts as a copy of live). Main is never edited for it.
- The Sandbox bundle is always named Sinajee-Test.js (said aloud: synergy test). No version numbers, no date, no vN. It is overwritten each time. Build it with `node build.js ../app/public test Sinajee-Test` (test mode never bumps a version stamp or versions.json) and write the page with `python3 make-sandbox.py ../app/public`.
- Test numbering must never reach live numbering: 36 Sandbox tries must not make the next live bundle v37.
- Only these files go on main for a test deploy: app/public/Sinajee-Test.js and app/public/sandbox.html (and _headers if it changed). Nothing else.
- If the idea is dropped, the `sandbox` branch is reset to main and live was never touched.
- Sinajee-Test.js is also what app/public/sinajee.html loads, so a new Sandbox bundle replaces what the /sinajee page shows.

Name: Sandbox, everywhere. Git branch `sandbox`, Worker `sandbox`, database `sandbox`, bundle Sinajee-Test.js, page address `/sandbox` on the Reservoir site (https://sandbox.directflow.workers.dev is the Worker).

What it is
- Same site and sign in as live, but its own bundle file (Sinajee-Test.js). app/public/sandbox.html sets window.RSV_API to the Sandbox Worker.
- The Sandbox Worker is Reservoir Worker.js with SANDBOX = "1". It has its own database (a copy of live, made by the Worker itself) and no scheduled jobs. Its only trigger copies the database until finished.
- Lock (all in Reservoir Worker.js, top, "Sandbox lock"): reads from Microsoft, Xero and AroFlo go through. Every email that would be sent goes to tayler@directflow.com.au only, subject starts [Sandbox], nothing saved in Sent Items. Replies and forwards work (drafts are made, redirected, sent). Every other write to Microsoft (move, delete, mark read, categories, flags, SharePoint uploads, subscriptions) is refused with a clear 403. Push notifications and every other outside write are refused. Xero is off (its sign in is never copied and its token call is blocked) until SANDBOX_XERO = demo is set with a Demo Company connection. AroFlo writes are off until SANDBOX_AROFLO = test is set with a test token.

Life cycle with the branches
- develop: edit JSX and the Worker on branch `sandbox` (first merge main into it so it starts from live), build Sinajee-Test.js in test mode, test.
- test deploy: push the branch (the Sandbox Worker rebuilds itself from it), and put only these additive files on main: Sinajee-Test.js, sandbox.html (python3 make-sandbox.py ../app/public) and _headers. Live index.html and the live Worker are untouched.
- test approved, deploy: merge the branch into main, then do a normal live build (`node build.js ../app/public live Reservoir-YYYY.MM.DD-vN`) so the live bundle gets the next live number, and point index.html at it. Sinajee-Test.js is never used live.

Once only setup (Tayler)
1. Cloudflare, D1: create an empty database named `sandbox`. Send Marty its id.
2. Cloudflare, Workers: create a Worker named `sandbox` from the GitHub repo Direct-Flow-Apps/reservoir, production branch `sandbox`, deploy command `npx wrangler deploy --config wrangler.sandbox.jsonc`.
3. On that Worker add variables, copied from reservoir-api: TENANT_ID, CLIENT_ID, ALLOWED_ORIGIN (same value as live), GRAPH_CLIENT_ID, GRAPH_CLIENT_SECRET (secret), GRAPH_SITE_ID, MAIL_SENDER, MAILBOX_ENQUIRIES. Add API_ORIGIN = https://sandbox.directflow.workers.dev. Optional, read only use: AROFLO_TOKEN, GEOSCAPE_KEY. Do not copy any Xero value.
4. Entra, the Reservoir app, single page application redirect addresses: add the Reservoir site address followed by /sandbox.
5. Open https://sandbox.directflow.workers.dev/api/ping to watch the copy: phase goes schema, rows, done. When done, Marty removes the LIVE_DB line from wrangler.sandbox.jsonc and pushes, which cuts the Worker off from live data.


Finance is a separate file now. A test build also writes Finance-Test.js and components-test.json. A test deploy puts those two files on main beside Sinajee-Test.js and sandbox.html (they are additive and never touch the live components.json). See BUILD.md, "Finance is its own JS file".
