// Runs the local preview in Chromium. Usage: node test_preview.js [screenshot-dir]
const { chromium } = require('playwright'), path = require('path'), assert = require('assert');
(async () => {
  const b = await chromium.launch(), out = process.argv[2]; const url = 'file://' + path.resolve(__dirname, '../preview/index.html'); let clicked = 0;
  for (const [name, w, h] of [['desktop', 1280, 900], ['mobile', 375, 780]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, colorScheme: 'light' }), errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text())); p.on('requestfailed', r => errs.push(r.url()));
    await p.goto(url); const ids = await p.$$eval('#list button', x => x.map(y => y.dataset.id)); assert.equal(ids.length, 110);
    if (out) await p.screenshot({ path: `${out}/${name}-list.png` });
    for (const l of ['tr', 'de', 'en']) {
      await p.click(`[data-l=${l}]`);
      const r = await p.evaluate(async l => { const bad = []; for (const c of window.P23.cases) { document.querySelector(`[data-id="${c.caseId}"]`).click(); const v = document.querySelector('#caseview'), pre = v.innerText.toLowerCase(), img = v.querySelector('img'); await img.decode().catch(() => bad.push(c.caseId + ' image')); for (const x of [c.source.title, c.source.doi, c.attribution]) if (x && v.innerHTML.includes(x)) bad.push(c.caseId + ' leak'); if (pre.split(c.diagnosis[l].toLowerCase()).length !== 2) bad.push(c.caseId + ' diagnosis count before answer'); if (img.alt.toLowerCase().includes(c.diagnosis[l].toLowerCase())) bad.push(c.caseId + ' alt'); const right = c.options.find(o => o.correct); v.querySelector(`[data-k="${right.key}"]`).click(); if (!v.querySelector('.right') || v.querySelectorAll('#result h3').length < 11 || /undefined|null/.test(v.innerText)) bad.push(c.caseId + ' reveal'); if (c.uncertainty.resolve && !v.innerText.includes(c.uncertainty.resolve[l])) bad.push(c.caseId + ' resolve'); if (document.documentElement.scrollWidth > innerWidth) bad.push(c.caseId + ' overflow'); v.querySelector('.nav button').click(); } return bad; }, l);
      assert.deepEqual(r, [], name + l); clicked += 110;
    }
    for (const f of ['category', 'level', 'conf', 'cat', 'lic', 'set', 'work']) { const total = await p.evaluate(f => { const s = document.querySelector('#f-' + f); let n = 0; for (const o of [...s.options].slice(1).map(o => o.value)) { const q = document.querySelector('#f-' + f); q.value = o; q.dispatchEvent(new Event('change')); n += document.querySelectorAll('#list li').length; } const q = document.querySelector('#f-' + f); q.value = ''; q.dispatchEvent(new Event('change')); return n; }, f); assert.equal(total, 110, f); }
    // keyboard only
    await p.focus('#list button'); await p.keyboard.press('Enter'); assert.equal(await p.evaluate(() => document.activeElement.tagName), 'H2');
    await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); assert.equal(await p.evaluate(() => document.activeElement.id), 'result');
    if (out) { await p.click('[data-l=tr]'); await p.screenshot({ path: `${out}/${name}-case.png`, fullPage: true }); }
    assert.deepEqual(errs, []); await p.close();
  }
  await b.close(); console.log('OK: 110 cases x 3 languages x 2 widths,', clicked, 'case views; filters, keyboard, images, neutral pre-answer text');
})().catch(e => { console.error(e); process.exit(1); });
