# Builds the Weir Mail and Task List start pages from index.html, so they always point at the same bundle. Run after index.html has its new bundle name.
# usage: python3 make-entries.py /path/to/app/public
import re, sys, json, shutil, os
pub = sys.argv[1]
src = open(os.path.join(pub, "index.html"), encoding="utf-8").read()
apps = [
  ("mail", "Weir Mail", "weir-mail", "#434343", "mail"),
  ("weir", "Weir Mail", "weir-mail", "#434343", "mail"),
]
for key, title, icon, theme, start in apps:
    h = src
    h = h.replace("<title>Reservoir Central</title>", f"<title>{title}</title>")
    h = h.replace('<meta name="apple-mobile-web-app-title" content="Reservoir Central">', f'<meta name="apple-mobile-web-app-title" content="{title}">')
    h = h.replace('<meta name="theme-color" content="#434343">', f'<meta name="theme-color" content="{theme}">')
    h = re.sub(r'<link rel="apple-touch-icon" href="[^"]*">', f'<link rel="apple-touch-icon" href="/{icon}-apple-180.png">', h)
    h = re.sub(r'<link rel="icon" type="image/png" href="[^"]*">', f'<link rel="icon" type="image/png" href="/{icon}-192.png"><link rel="manifest" href="/{key}.webmanifest">', h)
    h = re.sub(r'(<script src="/?Reservoir-[^"]+\.js")', f'<script>window.RSV_START="{start}"</script>\n\\1', h, count=1)
    h = h.replace('src="Reservoir-', 'src="/Reservoir-')
    assert "RSV_START" in h and f'/{key}.webmanifest' in h and f'/{icon}-apple-180.png' in h and f"<title>{title}</title>" in h
    open(os.path.join(pub, f"{key}.html"), "w", encoding="utf-8").write(h)
    man = {"id": f"/{key}", "name": title, "short_name": title, "start_url": f"/{key}", "scope": "/", "display": "standalone",
           "background_color": theme, "theme_color": theme,
           "icons": [{"src": f"/{icon}-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"}, {"src": f"/{icon}-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"}]}
    open(os.path.join(pub, f"{key}.webmanifest"), "w", encoding="utf-8").write(json.dumps(man, indent=2) + "\n")
print("entry pages written")
