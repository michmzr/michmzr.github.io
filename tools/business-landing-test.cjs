// Run against a root Jekyll build using the Limen browser wrapper and NODE_PATH.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const origin = process.env.SITE_URL || 'http://127.0.0.1:4174';
const output = process.env.REVIEW_OUTPUT || '.bundle/business/screenshots';
fs.mkdirSync(output, { recursive: true });
(async () => {
  const browser = await chromium.connectOverCDP(process.env.LIMEN_CDP_URL);
  const context = await browser.newContext();
  try {
    await context.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.abort());
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    for (const width of [320, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      assert.equal((await page.goto(origin + '/dla-firm/')).status(), 200);
      await page.evaluate(() => document.fonts.ready);
      if (await page.getByRole('button', { name: 'Reject optional', exact: true }).isVisible()) await page.getByRole('button', { name: 'Reject optional', exact: true }).click();
      assert.equal(await page.locator('html').getAttribute('lang'), 'pl');
      assert.equal(await page.locator('h1').count(), 1);
      assert.match(await page.locator('h1').innerText(), /Sprawdź, co spowalnia jeden proces/);
      const nav = page.locator('#site-navigation a[href="/dla-firm/"]');
      assert.equal(await nav.getAttribute('aria-current'), 'page');
      if (width < 1024) {
        await page.locator('[data-menu-toggle]').focus();
        await page.keyboard.press('Enter');
      }
      assert.ok(await nav.isVisible());
      assert.ok(await page.locator('#site-navigation a[href="/consultations.html"]').isVisible());
      assert.ok(await page.locator('#site-navigation a[href="/archive.html"]').isVisible());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'navigation overflow at ' + width);
      await page.screenshot({ path: `${output}/${width}-navigation.png` });
      if (width < 1024) {
        await nav.focus(); await page.keyboard.press('Escape');
        assert.equal(await page.locator('[data-menu-toggle]').getAttribute('aria-expanded'), 'false');
        assert.ok(await page.locator('[data-menu-toggle]').evaluate(el => el === document.activeElement));
      }
      const body = await page.locator('.business-landing').innerText();
      for (const text of ['250 zł netto + VAT', 'Do 60 minut', 'Przygotowanie i pisemne podsumowanie', 'Przykład fikcyjny — nie jest studium przypadku', 'przed spotkaniem', 'Nie gwarantuję oszczędności', 'bez danych klientów', 'co najmniej dwóch dodatkowych maili', 'Nie wybieram narzędzi ani dostawców', 'nie obejmuje wdrożenia ani szczegółowej wyceny wdrożenia', 'Po uzgodnieniu zakresu płacisz', 'Bez danych klientów, poufnych informacji i załączników.']) assert.ok(body.includes(text), text);
      assert.equal(await page.locator('.business-landing a[href="mailto:kontakt@cybershu.eu"]').count(), 2);
      assert.equal(await page.locator('.business-email').innerText(), 'kontakt@cybershu.eu');
      assert.equal(await page.locator('.business-landing form, .business-landing iframe, .business-landing script, .business-landing img').count(), 0);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'landing overflow at ' + width);
      await page.screenshot({ path: `${output}/${width}-landing.png`, fullPage: true });
      await page.getByRole('link', { name: 'Zobacz przykładowy raport', exact: true }).click();
      assert.equal(new URL(page.url()).hash, '#przykladowy-raport');
      await page.waitForFunction(() => { const r = document.querySelector('#przykladowy-raport').getBoundingClientRect(); return r.y >= 0 && r.bottom <= innerHeight; });
      const reportBox = await page.locator('#przykladowy-raport').boundingBox();
      assert.ok(reportBox.y >= 0 && reportBox.y + reportBox.height <= 1000, 'report anchor visible');
      await page.goto(origin + '/dla-firm/');
      await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      if (width < 1024) await page.locator('[data-menu-toggle]').click();
      assert.ok(await page.locator('#site-navigation a').evaluateAll(nodes => nodes.every(n => n.getBoundingClientRect().height <= Math.max(44, parseFloat(getComputedStyle(n).lineHeight)) + 1)), 'navigation labels must not split at 200% text, width ' + width);
      assert.ok(await page.locator('.header-actions button').evaluateAll(nodes => nodes.every(n => getComputedStyle(n).whiteSpace === 'nowrap')), 'header control labels must not split');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), '200% text overflow at ' + width);
      await page.screenshot({ path: `${output}/${width}-text200.png`, fullPage: true });
      await page.screenshot({ path: `${output}/${width}-text200-top.png` });
    }
    await page.goto(origin + '/dla-firm/');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const links = new Set(await page.locator('.business-landing a').evaluateAll(nodes => nodes.map(n => n.href)));
    for (let step = 0; step < 70 && links.size; step++) {
      await page.keyboard.press('Tab');
      const focused = await page.evaluate(() => {
        const el = document.activeElement, css = getComputedStyle(el);
        return { business: !!el.closest('.business-landing'), href: el.href, outline: css.outlineStyle, width: parseFloat(css.outlineWidth), transition: css.transitionDuration };
      });
      if (focused.business && focused.href) {
        assert.notEqual(focused.outline, 'none'); assert.ok(focused.width >= 2);
        assert.equal(focused.transition, '0s'); links.delete(focused.href);
      }
    }
    assert.equal(links.size, 0, 'All landing links must be keyboard reachable');
    await page.screenshot({ path: `${output}/keyboard-focus.png` });
    for (const route of ['/', '/page2/', '/page3/', '/archive.html', '/consultations.html', '/about.html', '/contact.html', '/uses.html', '/404.html']) {
      assert.equal((await page.goto(origin + route)).status(), 200, route);
      assert.equal(await page.locator('#site-navigation a[href="/dla-firm/"]').count(), 1);
      if (route === '/consultations.html') {
        assert.equal(await page.locator('html').getAttribute('lang'), 'en');
        assert.equal(await page.locator('a[href="#book-consultation"]').count(), 2);
        assert.equal(await page.locator('#book-consultation [data-provider="involve.me"]').count(), 1);
      }
    }
    assert.deepEqual(errors, []);
    console.log('PASS: landing copy/links, responsive navigation and page at 4 widths, 200% text at 4 widths, report anchor, keyboard focus, reduced motion, 9 existing routes and mentoring entry. External requests blocked; no mail sent.');
  } finally { await context.close(); }
})().then(() => process.exit(0), error => { console.error(error); process.exit(1); });
