# How to build and deploy Reservoir (read this first in any new chat)

Repo: Direct-Flow-Apps/reservoir, branch main. Pushing to main deploys by itself (Workers Builds). Checks to watch on the commit: "Workers Builds: reservoir" (app files) and "reservoir-api" (Worker). Both must be success.

Layout: source/ holds the ten sinajee-*.jsx files, build.js, versions.json, make-entries.py, load-check.py. app/public holds what is served (index.html, mail.html, weir.html, the bundle). "Reservoir Worker.js" is the Worker.

Access: if the repo is not in the session, call add_repo for Direct-Flow-Apps/reservoir with push access, clone it, and register it. Never ask Tayler for a Mac folder.

Develop only edits the JSX files (and the Worker file for backend changes). Nothing is built without the command "Build and new bundle please" (or "build and test" / "deploy" as Tayler uses them).

Steps for a bundle
1. In source/ run `npm i esbuild react react-dom` once if node_modules is missing.
2. Pick the name Reservoir-YYYY.MM.DD-vN (Melbourne date, N restarts at v1 each new date, check app/public for existing names).
3. `node build.js ../app/public live Reservoir-YYYY.MM.DD-vN "one line of what changed"`. Live mode bumps the version stamp and log in each changed JSX file, updates versions.json, sets PREVIEW_BYPASS_AUTH false and writes the bundle name into APP_VERSION. APP_VERSION must match the bundle file name or the app reloads to the home screen on every return.
4. Point index.html at the new bundle (both the script src and the onerror retry path), then run `python3 make-entries.py ../app/public` to regenerate mail.html and weir.html.
5. Test: serve app/public with `python3 -m http.server 8793` and run `python3 load-check.py` (needs playwright and chrome). All three pages must load with no errors. Report only failures, or say "100% ready".
6. Worker changes: bump WORKER_BUILD (Reservoir-Worker-YYYY.MM.DD-wN) in Reservoir Worker.js.
7. Commit and push to main. Poll the two check runs until both succeed.
8. Reply "Done" and send the bundle files.

A preview build (`preview` instead of `live`) leaves auth bypass on and does not bump versions. Never deploy a preview bundle.

Sandbox: see source/SANDBOX.md and read its HARD RULES first. Work for a Sandbox idea happens only on branch `sandbox`, and the Sandbox bundle is always Sinajee-Test.js (no version numbers, built with `node build.js ../app/public test Sinajee-Test`). Never touch the live JSX, the live Worker, index.html, versions.json or any Reservoir-YYYY.MM.DD-vN file for a Sandbox idea. Never push the Worker file or JSX to main until Tayler says "test approved". Live Worker and index.html only change at deploy.

## Icon library
Every Little Black Dress icon is one SVG file in source/icons, named by its job (home, Plus, Droplets, Tasks...). Screens ask for an icon by name with iconLibrary("Name") from Core and never import Lucide or draw an icon themselves. build.js copies every .svg in that folder into the bundle (the virtual module "icon-library"). To change an icon everywhere, replace its file and build. A file may carry class, width and height on its root tag; the library applies them.

## Greys, text sizes and form parts
Every grey is a named step in the core of little-black-dress.css (--lbd-grey-d1 to d14 for dark surfaces, l1 to l12 for light text and lines, --lbd-muted-gray #b9b9bf is kept as its own colour, and --lbd-eggshell #ebebee is the main text colour that --ink and --muted point at). Every text size is one of six named sizes (--lbd-text-micro 10, tiny 11, small 12, base 13, body 14, large 15). Rules point at these names, never at a typed in hex or pixel number. The form parts (text field, date picker, tick box, lock switch) are defined once in the core FORM PARTS section.

## Style sheet is its own file
little-black-dress.css is not inside the bundle. build.js copies it to app/public/little-black-dress.css on every build, and index.html, sandbox.html and sinajee.html load it with a link tag (mail.html and weir.html are made from index.html). _headers sets Cache-Control: no-cache on it so browsers check for a new copy on every load. A style only change needs no bundle and no version number: copy source/little-black-dress.css to app/public/little-black-dress.css and push. The Support screen still carries its own copy of some rules inside the bundle, so a rule that exists in both places must be changed in both until the Support copy is removed.
