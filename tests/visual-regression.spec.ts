import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

// Compares the same set of pages (discovered from a local Hugo build by
// global-setup.ts) rendered on two different, already-deployed sites - a
// "before" baseline and an "after" candidate. Driven by
// scripts/vr-url-test.sh, which runs this spec twice: once against
// VR_BEFORE_URL with --update-snapshots to seed the baseline, then again
// against VR_AFTER_URL to compare.
const BEFORE_URL = process.env.VR_BEFORE_URL;
const AFTER_URL = process.env.VR_AFTER_URL;
const PASS = process.env.VR_PASS;

if (!BEFORE_URL || !AFTER_URL) {
  throw new Error('Set VR_BEFORE_URL and VR_AFTER_URL before running the visual regression tests.');
}
if (PASS !== 'before' && PASS !== 'after') {
  throw new Error("Set VR_PASS to 'before' or 'after' before running the visual regression tests.");
}

const targetBase = (PASS === 'before' ? BEFORE_URL : AFTER_URL).replace(/\/$/, '');
// The site's base path with a trailing slash: '/arizona-bootstrap/main/' for
// a review site, '/' for a site served from the root.
const targetBasePath = `${new URL(targetBase).pathname.replace(/\/$/, '')}/`;
// Matches '<base path>docs/' where it starts a path in page text, capturing
// the character before it (see the rewrite in the test below).
const BASE_DOCS_PATTERN = `(^|[\\s"'\`(=])${`${targetBasePath}docs/`.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`;
// What '<base path>docs/' is rewritten to, on both passes.
const NEUTRAL_DOCS_PATH = '/vr-base/docs/';
const pages: string[] = JSON.parse(
  fs.readFileSync(path.join(__dirname, '.vr-pages.json'), 'utf-8'),
);

test.describe(`Visual regression (${PASS}: ${targetBase})`, () => {
  test.describe.configure({ timeout: 45000 });

  for (const pagePath of pages) {
    test(`screenshot: ${pagePath}`, async ({ page }) => {
      // Chart.js (examples/dashboard and dashboard-rtl) animates charts on
      // load, and a screenshot taken mid-animation differs from one taken
      // after it. Playwright's `animations: 'disabled'` covers CSS
      // animations only, not canvas drawing, and Chart.js isn't on the page
      // yet when an init script runs. So catch the moment Chart.js defines
      // window.Chart and turn its animation off before any chart is made.
      await page.addInitScript(() => {
        let chartJs: { defaults?: { animation?: unknown } } | undefined;
        Object.defineProperty(window, 'Chart', {
          configurable: true,
          get: () => chartJs,
          set: (value: typeof chartJs) => {
            chartJs = value;
            if (value?.defaults) {
              value.defaults.animation = false;
            }
          },
        });
      });

      const response = await page.goto(`${targetBase}${pagePath}`, { waitUntil: 'networkidle' });
      if (!response || response.status() === 404) {
        test.skip();
        return;
      }

      if (await page.evaluate(() => (window as { Chart?: unknown }).Chart !== undefined)) {
        test.info().annotations.push({ type: 'settle', description: 'Chart.js animation disabled' });
      }

      // Masonry (examples/masonry) is loaded async from a CDN and positions
      // the cards once, measuring their heights at that moment. If the web
      // font hasn't finished applying yet, those heights are off and the
      // cards stay where they were put, so the layout differs from load to
      // load. Wait for Masonry to start and for the fonts to be ready, then
      // lay the grid out again (without its move animation) so the
      // screenshot always shows the layout for the final card heights.
      if ((await page.locator('[data-masonry]').count()) > 0) {
        test.info().annotations.push({ type: 'settle', description: 'Re-ran Masonry layout after fonts loaded' });
        type MasonryInstance = { options: { transitionDuration?: number | string }; layout: () => void };
        type MasonryWindow = { Masonry?: { data: (element: Element) => MasonryInstance | undefined } };
        await page.waitForFunction(
          () => {
            const { Masonry } = window as MasonryWindow;
            return Masonry !== undefined
              && Array.from(document.querySelectorAll('[data-masonry]')).every((element) => Masonry.data(element) !== undefined);
          },
          undefined,
          { timeout: 10000 },
        );
        await page.evaluate(async () => {
          await document.fonts.ready;
          const { Masonry } = window as MasonryWindow;
          for (const element of document.querySelectorAll('[data-masonry]')) {
            const masonry = Masonry?.data(element);
            if (masonry) {
              masonry.options.transitionDuration = 0;
              masonry.layout();
            }
          }
        });
      }

      await page.waitForTimeout(500);

      // Code samples print absolute asset URLs that include the deployed
      // site's base path (e.g. /arizona-bootstrap/main/docs/... on a review
      // site, /docs/... on a site served from /), so they would differ
      // between any two sites. Rewrite '<base path>docs/' in visible text to
      // a neutral path on both passes, so only real changes to code samples
      // show up as differences. Only rewrite it where it starts a path (at
      // the start of the text or after a quote, space, '(' or '='), so a
      // root site doesn't also rewrite text like 'getbootstrap.com/docs/'.
      await page.evaluate(
        ([source, to]) => {
          const pattern = new RegExp(source, 'g');
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const text = node.nodeValue ?? '';
            const replaced = text.replace(pattern, `$1${to}`);
            if (replaced !== text) {
              node.nodeValue = replaced;
            }
          }
        },
        [BASE_DOCS_PATTERN, NEUTRAL_DOCS_PATH],
      );

      const snapshotName = `${pagePath.replace(/\//g, '-').replace(/^-/, '') || 'index'}.png`;
      await expect(page).toHaveScreenshot(snapshotName, {
        fullPage: true,
        maxDiffPixels: 100,
        // The docs sidebar scrolls itself on load to center the active link
        // (site/assets/js/partials/sidebar.js), and where it lands varies by
        // a pixel or two between loads. Its contents are navigation, not
        // what this test is checking, so leave it out of the comparison.
        mask: [page.locator('.bd-sidebar')],
      });
    });
  }
});
