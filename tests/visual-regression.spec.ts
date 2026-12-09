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
      const response = await page.goto(`${targetBase}${pagePath}`, { waitUntil: 'networkidle' });
      if (!response || response.status() === 404) {
        test.skip();
        return;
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
