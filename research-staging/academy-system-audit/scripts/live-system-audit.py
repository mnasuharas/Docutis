import json, os, re
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8784"
OUT_JSON = "/home/antigravity/docutis-audit-v24/research-staging/academy-system-audit/data/live-audit-results.json"

results = {
    "phase_b_modules": {},
    "phase_c_integrity": {},
    "phase_d_mobile_matrix": {"chromium": [], "webkit": [], "firefox": [], "safe_area_css": {}},
    "phase_e_trilingual_hits": [],
    "phase_f_performance": {},
    "phase_g_accessibility": {}
}

MODULES = [
    ("home", f"{BASE}/index.html", "h1"),
    ("blick", f"{BASE}/blickdiagnosen.html", "h1"),
    ("focus", f"{BASE}/index.html#focusModule", "#focusApp"),
    ("atlas_melanoma", f"{BASE}/index.html?condition=cutaneous-melanoma#atlasModule", "#atlasModule .aca-title"),
    ("atlas_bcc", f"{BASE}/index.html?condition=basal-cell-carcinoma#atlasModule", "#atlasModule .aca-title"),
    ("atlas_naevus", f"{BASE}/index.html?condition=common-acquired-melanocytic-nevus#atlasModule", "#atlasModule .aca-title"),
    ("dermoscopy_atlas", f"{BASE}/index.html#dermoscopyAtlasModule", "#dermoscopyAtlasModule .acd-card"),
    ("contrastive", f"{BASE}/index.html#contrastiveModule", "#contrastiveModule .acc-grid"),
    ("general_practice", f"{BASE}/index.html#generalPracticeModule", "#generalPracticeModule"),
    ("quiz", f"{BASE}/index.html#quizModule", "#quizModule"),
    ("case_library", f"{BASE}/index.html#caseModule", "#caseModule"),
    ("training", f"{BASE}/index.html#trainingModule", "#trainingModule"),
    ("praxis", f"{BASE}/praxis.html", "h1"),
    ("annotation_wb", f"{BASE}/annotation-workbench.html", "h1"),
    ("clinician_wb", f"{BASE}/clinician-review-workbench.html", "#reviewTitle"),
]

def set_lang_theme(page, lang, dark):
    page.evaluate(f"""() => {{
      localStorage.setItem('docutis-language', '{lang}');
      localStorage.setItem('docutis-ac-mode', '{"dark" if dark else "light"}');
      const sel = document.getElementById('docutisLanguage');
      if (sel) {{ sel.value = '{lang}'; sel.dispatchEvent(new Event('change')); }}
      document.documentElement.classList.toggle('ac-dark', {'true' if dark else 'false'});
    }}""")

with sync_playwright() as p:
    # --- CHROMIUM: Phase B, C, E, F, G + Full 9-width + Landscape Matrix ---
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()

    # Phase B & F & G across all 15 modules
    for name, url, sel in MODULES:
        p_mod = ctx.new_page()
        console_errs = []
        page_errs = []
        failed_reqs = []
        req_urls = []
        p_mod.on("console", lambda m: console_errs.append(m.text) if m.type == "error" else None)
        p_mod.on("pageerror", lambda e: page_errs.append(str(e)))
        p_mod.on("request", lambda r: req_urls.append(r.url))
        p_mod.on("response", lambda r: failed_reqs.append({"url": r.url, "status": r.status}) if r.status >= 400 else None)

        p_mod.goto(url, wait_until="networkidle")
        try:
            p_mod.wait_for_selector(sel, timeout=10000)
        except Exception:
            pass
        p_mod.wait_for_timeout(400)

        audit = p_mod.evaluate("""() => {
          const imgs = [...document.querySelectorAll('img')];
          const visibleImgs = imgs.filter(i => i.offsetParent !== null);
          const brokenImgs = visibleImgs.filter(i => i.complete && i.naturalWidth === 0).map(i => i.getAttribute('src'));
          const noAlt = visibleImgs.filter(i => !i.hasAttribute('alt')).length;
          const filteredImgs = visibleImgs.filter(i => getComputedStyle(i).filter !== 'none').length;
          const visibleH1 = [...document.querySelectorAll('h1')].filter(h => h.offsetParent !== null).map(h => h.textContent.trim());
          const btns = [...document.querySelectorAll('button, a[href], input, select')].filter(el => el.offsetParent !== null);
          const unlabeled = btns.filter(el => {
            const txt = (el.textContent || '').trim();
            const aria = (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.getAttribute('title') || '').trim();
            const id = el.id;
            const lbl = id ? document.querySelector(`label[for="${CSS.escape(id)}"]`) : el.closest('label');
            return !txt && !aria && !lbl;
          }).map(el => el.outerHTML.slice(0, 120));
          const smallTargets24 = btns.filter(el => {
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.height > 0 && (r.width < 24 || r.height < 24);
          }).length;
          const smallTargets44 = btns.filter(el => {
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44);
          }).length;
          const nav = performance.getEntriesByType('navigation')[0];
          const resources = performance.getEntriesByType('resource');
          const transferBytes = resources.reduce((s, r) => s + (r.transferSize || 0), 0);
          const heapMb = performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(2) : null;
          return {
            title: document.title,
            visibleImgs: visibleImgs.length,
            brokenImgs,
            noAlt,
            filteredImgs,
            visibleH1Count: visibleH1.length,
            visibleH1,
            unlabeledCount: unlabeled.length,
            unlabeledSample: unlabeled.slice(0, 5),
            smallTargets24,
            smallTargets44,
            domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
            loadEventMs: nav ? Math.round(nav.loadEventEnd) : null,
            resourceCount: resources.length,
            transferKb: +(transferBytes / 1024).toFixed(1),
            heapMb
          };
        }""")

        # Check duplicate network requests
        dup_reqs = {u: req_urls.count(u) for u in set(req_urls) if req_urls.count(u) > 1}
        results["phase_b_modules"][name] = {
            "url": url,
            "title": audit["title"],
            "console_errors": console_errs,
            "page_errors": page_errs,
            "failed_requests": failed_reqs,
            "broken_images": audit["brokenImgs"],
            "visible_images": audit["visibleImgs"],
        }
        results["phase_f_performance"][name] = {
            "domContentLoadedMs": audit["domContentLoadedMs"],
            "loadEventMs": audit["loadEventMs"],
            "resourceCount": audit["resourceCount"],
            "transferKb": audit["transferKb"],
            "heapMb": audit["heapMb"],
            "duplicateRequests": dup_reqs
        }
        results["phase_g_accessibility"][name] = {
            "visibleH1Count": audit["visibleH1Count"],
            "visibleH1": audit["visibleH1"],
            "imgsWithoutAlt": audit["noAlt"],
            "filteredMedicalImgs": audit["filteredImgs"],
            "unlabeledControls": audit["unlabeledCount"],
            "unlabeledSample": audit["unlabeledSample"],
            "targetsUnder24px": audit["smallTargets24"],
            "targetsUnder44px": audit["smallTargets44"]
        }
        p_mod.close()

    # Real LCP and CLS measurement on Home, Blickdiagnosen, Focus, Melanoma Atlas
    for name, url in [
        ("home", f"{BASE}/index.html"),
        ("blick", f"{BASE}/blickdiagnosen.html"),
        ("focus", f"{BASE}/index.html#focusModule"),
        ("atlas_melanoma", f"{BASE}/index.html?condition=cutaneous-melanoma#atlasModule"),
    ]:
        p2 = ctx.new_page()
        p2.add_init_script("""
          window.__vitals = { lcp: null, cls: 0 };
          new PerformanceObserver(list => {
            const entries = list.getEntries();
            if (entries.length) window.__vitals.lcp = Math.round(entries[entries.length - 1].startTime);
          }).observe({ type: 'largest-contentful-paint', buffered: true });
          new PerformanceObserver(list => {
            for (const e of list.getEntries()) if (!e.hadRecentInput) window.__vitals.cls += e.value;
          }).observe({ type: 'layout-shift', buffered: true });
        """)
        p2.goto(url, wait_until="networkidle")
        p2.wait_for_timeout(800)
        v = p2.evaluate("window.__vitals")
        results["phase_f_performance"][name]["lcpMs"] = v["lcp"]
        results["phase_f_performance"][name]["cls"] = round(v["cls"], 4)
        p2.close()

    # Phase C: Cross-Module Learning Integrity Probes
    p_int = ctx.new_page()
    p_int.goto(f"{BASE}/index.html", wait_until="networkidle")
    results["phase_c_integrity"]["duplicate_lesion_on_main"] = p_int.evaluate("""() => {
      localStorage.clear(); sessionStorage.clear();
      const H = window.DOCUTIS_HISTORY;
      H.expose('case-g26-01', 'atlas');
      return {
        exposed_g26_01_blind: H.status('case-g26-01').blind,
        duplicate_b20261202_12_blind: H.status('case-b20261202-12').blind,
        has_lesion_identity_module: Boolean(window.DOCUTIS_LESIONS)
      };
    }""")

    # Multi-tab concurrent write check
    t1 = ctx.new_page()
    t2 = ctx.new_page()
    t1.goto(f"{BASE}/index.html", wait_until="networkidle")
    t2.goto(f"{BASE}/index.html", wait_until="networkidle")
    t1.evaluate("localStorage.clear(); window.DOCUTIS_HISTORY.append({caseId:'case-g25-01', source:'focus', kind:'attempt', token:'tab1', final:'correct'});")
    t2.evaluate("window.DOCUTIS_HISTORY.append({caseId:'case-g25-02', source:'blick', kind:'attempt', token:'tab2', final:'incorrect'});")
    multi_tab = t1.evaluate("JSON.parse(localStorage.getItem('docutis-learning-v2') || '{}').events.map(e => e.caseId)")
    results["phase_c_integrity"]["multi_tab_events_preserved"] = multi_tab
    t1.close(); t2.close()

    # Corrupted storage handling check
    results["phase_c_integrity"]["corrupted_storage"] = p_int.evaluate("""() => {
      localStorage.setItem('docutis-learning-v2', '{BROKEN_JSON');
      const H = window.DOCUTIS_HISTORY;
      const st = H.status('case-g25-01');
      const rawStillIntact = localStorage.getItem('docutis-learning-v2') === '{BROKEN_JSON';
      return { statusAfterCorruption: st, rawNotOverwritten: rawStillIntact };
    }""")
    p_int.close()

    # Phase E: Trilingual Leak Audit (TR & DE rendered DOM text)
    TR_SUSPECT_EN = re.compile(r"\b(Check answer|Next case|Disease atlas|Explore in Focus|Confidence|Submit|Bookmarks|Clinician review required|Why this diagnosis|Why not the alternatives|Which clues matter|Which findings are non-specific|Return to original|No examples|Search patterns|All roles|All modalities)\b")
    DE_SUSPECT_EN = re.compile(r"\b(Check answer|Next case|Disease atlas|Explore in Focus|Why this diagnosis|Why not the alternatives|Which clues matter|Which findings are non-specific|Clinician review required|Return to original|Search patterns|All roles|All modalities)\b")
    for lang, pat in [("tr", TR_SUSPECT_EN), ("de", DE_SUSPECT_EN)]:
        for name, url, sel in [
            ("home", f"{BASE}/index.html", "h1"),
            ("blick", f"{BASE}/blickdiagnosen.html", "h1"),
            ("focus", f"{BASE}/index.html#focusModule", "#focusApp"),
            ("atlas_melanoma", f"{BASE}/index.html?condition=cutaneous-melanoma#atlasModule", "#atlasModule .aca-title"),
            ("dermoscopy_atlas", f"{BASE}/index.html#dermoscopyAtlasModule", "#dermoscopyAtlasModule .acd-card"),
            ("contrastive", f"{BASE}/index.html#contrastiveModule", "#contrastiveModule .acc-grid"),
            ("clinician_wb", f"{BASE}/clinician-review-workbench.html", "#reviewTitle"),
            ("annotation_wb", f"{BASE}/annotation-workbench.html?lang=" + lang, "h1"),
        ]:
            tp = ctx.new_page()
            tp.goto(url, wait_until="networkidle")
            try: tp.wait_for_selector(sel, timeout=10000)
            except Exception: pass
            set_lang_theme(tp, lang, False)
            tp.wait_for_timeout(450)
            body_text = tp.evaluate("document.body.innerText")
            hits = sorted(set(pat.findall(body_text)))
            if hits:
                results["phase_e_trilingual_hits"].append({"lang": lang, "module": name, "hits": hits})
            tp.close()

    ctx.close()

    # Phase D: Full Mobile & Responsive Matrix (9 portrait widths + 844x390 landscape in Chromium; key widths in WebKit & Firefox)
    browser.close()

    for bname, launcher in [("chromium", p.chromium), ("webkit", p.webkit), ("firefox", p.firefox)]:
        b = launcher.launch()
        viewports = (
            [(320, 568), (360, 800), (375, 812), (390, 844), (393, 852), (430, 932), (844, 390), (768, 1024), (1024, 768), (1440, 900)]
            if bname == "chromium" else
            [(320, 568), (390, 844), (844, 390), (768, 1024), (1440, 900)]
        )
        for (w, h) in viewports:
            c = b.new_context(viewport={"width": w, "height": h}, has_touch=(min(w, h) <= 430))
            pg = c.new_page()
            for slug, url, sel, lang, dark in [
                ("home", f"{BASE}/index.html", "h1", "de" if w <= 360 else "tr", w in (375, 1024)),
                ("blick", f"{BASE}/blickdiagnosen.html", "h1", "tr", w == 390),
                ("focus", f"{BASE}/index.html#focusModule", "#focusApp", "de" if w == 320 else "en", w == 430),
                ("atlas", f"{BASE}/index.html?condition=cutaneous-melanoma#atlasModule", "#atlasModule .aca-title", "tr", w == 768),
                ("derm", f"{BASE}/index.html#dermoscopyAtlasModule", "#dermoscopyAtlasModule .acd-card", "de", w == 393),
                ("review", f"{BASE}/clinician-review-workbench.html", "#reviewTitle", "tr", w == 390),
            ]:
                pg.goto(url, wait_until="networkidle")
                try: pg.wait_for_selector(sel, timeout=10000)
                except Exception: pass
                set_lang_theme(pg, lang, dark)
                pg.wait_for_timeout(200)
                ov = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
                results["phase_d_mobile_matrix"][bname].append({"w": w, "h": h, "page": slug, "lang": lang, "dark": dark, "overflow_px": ov})
            c.close()
        b.close()

# Check safe-area-inset & prefers-reduced-motion in CSS files
css_files = [f for f in os.listdir("/home/antigravity/docutis-audit-v24") if f.endswith(".css")]
safe_area_hits = {}
reduced_motion_hits = {}
for cf in css_files:
    txt = open(os.path.join("/home/antigravity/docutis-audit-v24", cf), encoding="utf8").read()
    sa = len(re.findall(r"safe-area-inset", txt))
    rm = len(re.findall(r"prefers-reduced-motion", txt))
    if sa: safe_area_hits[cf] = sa
    if rm: reduced_motion_hits[cf] = rm
results["phase_d_mobile_matrix"]["safe_area_css"] = safe_area_hits
results["phase_g_accessibility"]["prefers_reduced_motion_css"] = reduced_motion_hits

os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
with open(OUT_JSON, "w", encoding="utf8") as f:
    json.dump(results, f, indent=2, ensure_ascii=False)

# Print compact executive summary of findings
summary = {
    "modules_with_console_errors": {k: v["console_errors"] for k, v in results["phase_b_modules"].items() if v["console_errors"]},
    "modules_with_page_errors": {k: v["page_errors"] for k, v in results["phase_b_modules"].items() if v["page_errors"]},
    "modules_with_404s": {k: v["failed_requests"] for k, v in results["phase_b_modules"].items() if v["failed_requests"]},
    "modules_with_broken_imgs": {k: v["broken_images"] for k, v in results["phase_b_modules"].items() if v["broken_images"]},
    "integrity": results["phase_c_integrity"],
    "mobile_overflows_gt_2px": [
        {"browser": b, **r}
        for b in ["chromium", "webkit", "firefox"]
        for r in results["phase_d_mobile_matrix"][b] if r["overflow_px"] > 2
    ],
    "safe_area_css": safe_area_hits,
    "reduced_motion_css": reduced_motion_hits,
    "trilingual_hits": results["phase_e_trilingual_hits"],
    "vitals_sample": {k: {m: results["phase_f_performance"][k].get(m) for m in ("lcpMs", "cls", "loadEventMs", "transferKb", "heapMb")} for k in ("home", "blick", "focus", "atlas_melanoma")},
    "a11y_issues": {k: {m: v[m] for m in ("visibleH1Count", "imgsWithoutAlt", "filteredMedicalImgs", "unlabeledControls", "targetsUnder24px", "targetsUnder44px")} for k, v in results["phase_g_accessibility"].items() if isinstance(v, dict)}
}
print(json.dumps(summary, indent=2, ensure_ascii=False))
