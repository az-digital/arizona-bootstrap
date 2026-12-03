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
// The site's base path with a trailing slash, e.g. '/arizona-bootstrap/main/'.
const targetBasePath = `${new URL(targetBase).pathname.replace(/\/$/, '')}/`;
// What targetBasePath is rewritten to in page text before screenshotting.
const NEUTRAL_BASE_PATH = '/arizona-bootstrap/vr-base/';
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
      // site's base path (e.g. /arizona-bootstrap/main/docs/... vs
      // /arizona-bootstrap/issue/1234/docs/...), so they would differ between
      // any two review sites. Rewrite that prefix in visible text to a
      // neutral one on both passes, so only real changes to code samples show
      // up as differences.
      if (targetBasePath !== '/') {
        await page.evaluate(
          ([from, to]) => {
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
              if (node.nodeValue?.includes(from)) {
                node.nodeValue = node.nodeValue.split(from).join(to);
              }
            }
          },
          [targetBasePath, NEUTRAL_BASE_PATH],
        );
      }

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
