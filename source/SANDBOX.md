# Sandbox (the safe test environment)

Name: Sandbox, everywhere. Git branch `sandbox`, Worker `sandbox`, database `sandbox`, page address `/sandbox` on the Reservoir site (https://sandbox.directflow.workers.dev is the Worker).

What it is
- Same site, same sign in, same bundle file as live. Only the start page differs: app/public/sandbox.html sets window.RSV_API to the Sandbox Worker, so the bundle that is tested is the exact file that later goes live.
- The Sandbox Worker is Reservoir Worker.js with SANDBOX = "1". It has its own database (a copy of live, made by the Worker itself) and no scheduled jobs. Its only trigger copies the database until finished.
- Lock (all in Reservoir Worker.js, top, "Sandbox lock"): reads from Microsoft, Xero and AroFlo go through. Every email that would be sent goes to tayler@directflow.com.au only, subject starts [Sandbox], nothing saved in Sent Items. Replies and forwards work (drafts are made, redirected, sent). Every other write to Microsoft (move, delete, mark read, categories, flags, SharePoint uploads, subscriptions) is refused with a clear 403. Push notifications and every other outside write are refused. Xero is off (its sign in is never copied and its token call is blocked) until SANDBOX_XERO = demo is set with a Demo Company connection. AroFlo writes are off until SANDBOX_AROFLO = test is set with a test token.

Life cycle with the branches
- develop: edit JSX and the Worker on branch `sandbox`, build the bundle, test.
- test deploy: push the branch (the Sandbox Worker rebuilds itself from it), and put only these additive files on main: the new bundle, sandbox.html (python3 make-sandbox.py ../app/public Reservoir-YYYY.MM.DD-vN) and _headers. Live index.html and the live Worker are untouched.
- test approved, deploy: point index.html at the same bundle and merge the branch into main (JSX, Worker, everything).

Once only setup (Tayler)
1. Cloudflare, D1: create an empty database named `sandbox`. Send Marty its id.
2. Cloudflare, Workers: create a Worker named `sandbox` from the GitHub repo Direct-Flow-Apps/reservoir, production branch `sandbox`, deploy command `npx wrangler deploy --config wrangler.sandbox.jsonc`.
3. On that Worker add variables, copied from reservoir-api: TENANT_ID, CLIENT_ID, ALLOWED_ORIGIN (same value as live), GRAPH_CLIENT_ID, GRAPH_CLIENT_SECRET (secret), GRAPH_SITE_ID, MAIL_SENDER, MAILBOX_ENQUIRIES. Add API_ORIGIN = https://sandbox.directflow.workers.dev. Optional, read only use: AROFLO_TOKEN, GEOSCAPE_KEY. Do not copy any Xero value.
4. Entra, the Reservoir app, single page application redirect addresses: add the Reservoir site address followed by /sandbox.
5. Open https://sandbox.directflow.workers.dev/api/ping to watch the copy: phase goes schema, rows, done. When done, Marty removes the LIVE_DB line from wrangler.sandbox.jsonc and pushes, which cuts the Worker off from live data.

