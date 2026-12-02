# Builds the Sandbox start page (app/public/sandbox.html) from index.html, pointing at one named bundle and the Sandbox Worker.
# usage: python3 make-sandbox.py /path/to/app/public Reservoir-YYYY.MM.DD-vN
# The bundle is the exact file that goes live later. Only this page decides which Worker it talks to (window.RSV_API), so the bundle is never rebuilt for Sandbox.
import re, sys, os
pub, bundle = sys.argv[1], sys.argv[2]
assert re.fullmatch(r"Reservoir-\d{4}\.\d{2}\.\d{2}-v\d+", bundle), "bad bundle name"
assert os.path.exists(os.path.join(pub, bundle + ".js")), "bundle file not found in " + pub
core = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "sinajee-Core.jsx"), encoding="utf-8").read()
assert "window.RSV_API" in core, "Core does not read window.RSV_API yet, so this page would talk to the live Worker"
API = "https://sandbox.directflow.workers.dev"
h = open(os.path.join(pub, "index.html"), encoding="utf-8").read()
h = h.replace("<title>Reservoir</title>", "<title>Sandbox</title>")
h = h.replace('<meta name="apple-mobile-web-app-title" content="Reservoir">', '<meta name="apple-mobile-web-app-title" content="Sandbox">')
h = h.replace('<meta name="theme-color" content="#434343">', '<meta name="theme-color" content="#C0392B">')
h = re.sub(r'<link rel="apple-touch-icon" href="[^"]*">', '<link rel="apple-touch-icon" href="/sinajee-icon-180.png">', h, count=1)
h = re.sub(r'<link rel="icon" type="image/png" href="[^"]*">', '<link rel="icon" type="image/png" href="/sinajee-icon-512.png">', h, count=1)
h = re.sub(r"Reservoir-\d{4}\.\d{2}\.\d{2}-v\d+", bundle, h)
ribbon = ('<div style="position:fixed;top:0;left:0;right:0;height:8px;background:#C0392B;z-index:2147483647;pointer-events:none"></div>'
          '<div style="position:fixed;top:0;right:12px;background:#C0392B;color:#fff;font:700 20px Arial,sans-serif;letter-spacing:.08em;padding:2px 12px;border-radius:0 0 6px 6px;z-index:2147483647;pointer-events:none">SANDBOX</div>'
          '<div style="position:fixed;top:0;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;z-index:2147483646;pointer-events:none;overflow:hidden"><span style="font:800 22vw Arial,sans-serif;letter-spacing:.06em;color:#C0392B;opacity:.07;transform:rotate(-18deg);white-space:nowrap;user-select:none">SANDBOX</span></div>')
h = h.replace('<div id="root"></div>', '<div id="root"></div>' + ribbon, 1)
first = re.search(r'<script src="/Reservoir-', h)
assert first, "script tag not found"
h = h[:first.start()] + '<script>window.RSV_API="' + API + '"</script>\n' + h[first.start():]
assert h.count("RSV_API") == 1 and bundle in h and "Sandbox</title>" in h
open(os.path.join(pub, "sandbox.html"), "w", encoding="utf-8").write(h)
print("sandbox.html written for", bundle)
