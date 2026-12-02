from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for page in ["index.html","weir.html","mail.html"]:
        pg=b.new_page(viewport={"width":390,"height":844}); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e)[:160])); pg.on("console",lambda m: errs.append("console:"+m.text[:120]) if m.type=="error" and "fetch" not in m.text.lower() and "Failed to load resource" not in m.text else None)
        pg.goto("http://localhost:8793/"+page); pg.wait_for_timeout(3000)
        print(page, "errors:", errs[:3] or "none", "| text:", pg.inner_text("body")[:70].replace("\n"," "), "| script:", pg.evaluate("[...document.scripts].map(s=>s.src).filter(x=>x.includes('Reservoir')).join()"))
        pg.close()
    b.close()
