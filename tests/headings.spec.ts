import { test, expect, type Page } from '@playwright/test';
import path from 'path';
import * as sass from 'sass';

// Heading modes (.az-headings-mixed, .az-headings-serif) and the heading
// custom properties, checked as computed styles on a page that loads freshly
// compiled Arizona Bootstrap CSS. Run with `npm run test:headings`.
//
// Sizes are checked at 1200px wide, where every fluid size reaches its desktop
// value. Values are [font size, line height] in px.

const root = path.join(__dirname, '..');

function compile(prelude = ''): string {
  return sass.compileString(`${prelude}\n@import "scss/arizona-bootstrap";`, {
    loadPaths: [root, path.join(root, 'node_modules')],
    logger: sass.Logger.silent,
  }).css;
}

const SANS: Record<number, [number, number]> = { 1: [44, 52], 2: [38, 46], 3: [32, 40], 4: [28, 36], 5: [22, 30], 6: [18, 26] };
const SERIF: Record<number, [number, number]> = { 1: [48, 56], 2: [42, 50], 3: [36, 44], 4: [30, 38], 5: [24, 32], 6: [20, 28] };
const LEVELS = [1, 2, 3, 4, 5, 6];

type Heading = { fontSize: number; lineHeight: number; serif: boolean; fontFamily: string };

async function load(page: Page, css: string, body: string, width = 1200) {
  await page.setViewportSize({ width, height: 800 });
  await page.setContent(`<!doctype html><html><head><style>${css}</style></head><body>${body}</body></html>`);
}

async function heading(page: Page, selector: string): Promise<Heading> {
  return page.locator(selector).evaluate((el) => {
    const cs = getComputedStyle(el);
    return {
      fontSize: Math.round(parseFloat(cs.fontSize)),
      lineHeight: Math.round(parseFloat(cs.lineHeight)),
      serif: cs.fontFamily.startsWith('garamond-premier-pro'),
      fontFamily: cs.fontFamily,
    };
  });
}

async function expectHeading(page: Page, selector: string, serif: boolean, size: [number, number]) {
  const h = await heading(page, selector);
  expect({ selector, fontSize: h.fontSize, lineHeight: h.lineHeight, serif: h.serif })
    .toEqual({ selector, fontSize: size[0], lineHeight: size[1], serif });
}

function allLevels(prefix: string, useClasses = false): string {
  return LEVELS.map((n) => (useClasses
    ? `<p class="h${n}" id="${prefix}-c${n}">Heading</p>`
    : `<h${n} id="${prefix}-h${n}">Heading</h${n}>`)).join('');
}

test.describe('default heading scale', () => {
  let css: string;
  test.beforeAll(() => {
    css = compile();
  });

  test('no mode: every level in the body font at the default sizes', async ({ page }) => {
    await load(page, css, allLevels('d') + allLevels('d', true));
    const bodyFont = await page.locator('body').evaluate((el) => getComputedStyle(el).fontFamily);
    for (const n of LEVELS) {
      await expectHeading(page, `#d-h${n}`, false, SANS[n]);
      await expectHeading(page, `#d-c${n}`, false, SANS[n]);
      expect((await heading(page, `#d-h${n}`)).fontFamily).toBe(bodyFont);
    }
  });

  test('mixed mode: h1-h3 serif, h4-h6 sans', async ({ page }) => {
    await load(page, css, `<div class="az-headings-mixed">${allLevels('m')}${allLevels('m', true)}</div>`);
    for (const n of LEVELS) {
      const serif = n <= 3;
      await expectHeading(page, `#m-h${n}`, serif, serif ? SERIF[n] : SANS[n]);
      await expectHeading(page, `#m-c${n}`, serif, serif ? SERIF[n] : SANS[n]);
    }
  });

  test('serif mode: every level serif', async ({ page }) => {
    await load(page, css, `<div class="az-headings-serif">${allLevels('s')}${allLevels('s', true)}</div>`);
    for (const n of LEVELS) {
      await expectHeading(page, `#s-h${n}`, true, SERIF[n]);
      await expectHeading(page, `#s-c${n}`, true, SERIF[n]);
    }
  });

  test('mixed mode nested in serif mode: the inner mode wins', async ({ page }) => {
    await load(page, css, `<div class="az-headings-serif">
      <h4 id="outer-h4">Heading</h4>
      <section class="az-headings-mixed">${allLevels('n')}${allLevels('n', true)}</section>
    </div>`);
    await expectHeading(page, '#outer-h4', true, SERIF[4]);
    for (const n of LEVELS) {
      const serif = n <= 3;
      await expectHeading(page, `#n-h${n}`, serif, serif ? SERIF[n] : SANS[n]);
      await expectHeading(page, `#n-c${n}`, serif, serif ? SERIF[n] : SANS[n]);
    }
  });

  test('serif mode nested in mixed mode: the inner mode wins', async ({ page }) => {
    await load(page, css, `<div class="az-headings-mixed">
      <h4 id="outer-h4">Heading</h4>
      <section class="az-headings-serif">${allLevels('n')}${allLevels('n', true)}</section>
    </div>`);
    await expectHeading(page, '#outer-h4', false, SANS[4]);
    for (const n of LEVELS) {
      await expectHeading(page, `#n-h${n}`, true, SERIF[n]);
      await expectHeading(page, `#n-c${n}`, true, SERIF[n]);
    }
  });

  test('a heading class decides font and size over its element', async ({ page }) => {
    await load(page, css, `<div class="az-headings-mixed">
      <h2 class="h4" id="h2-as-h4">Heading</h2>
      <h4 class="h2" id="h4-as-h2">Heading</h4>
    </div>
    <div class="az-headings-serif"><section class="az-headings-mixed">
      <h3 class="h5" id="nested-h3-as-h5">Heading</h3>
    </section></div>`);
    await expectHeading(page, '#h2-as-h4', false, SANS[4]);
    await expectHeading(page, '#h4-as-h2', true, SERIF[2]);
    await expectHeading(page, '#nested-h3-as-h5', false, SANS[5]);
  });

  test('scoped runtime overrides', async ({ page }) => {
    await load(page, css, `<style>:root { --az-font-size-fluid-h5: 1rem; }</style>
    <div class="az-headings-mixed">
      <aside style="--az-heading-h4-font-size: 2rem">
        <h4 id="scoped-h4">Heading</h4>
        <p class="h4" id="scoped-c4">Heading</p>
      </aside>
      <h4 id="unscoped-h4">Heading</h4>
      <h5 id="root-h5">Heading</h5>
      <h4 id="inline-font" style="--az-heading-font-family: monospace">Heading</h4>
      <h4 id="inline-size" style="--az-heading-h4-font-size: 3rem">Heading</h4>
    </div>
    <div class="az-headings-serif"><h5 id="serif-h5">Heading</h5></div>
    <div class="az-headings-serif" style="--az-heading-font-family: monospace">
      <h2 id="serif-font-h2">Heading</h2>
      <h5 id="serif-font-h5">Heading</h5>
    </div>
    <div class="az-headings-mixed" style="--az-heading-font-family: monospace">
      <h2 id="mixed-font-h2">Heading</h2>
      <h4 id="mixed-font-h4">Heading</h4>
    </div>`);
    await expectHeading(page, '#scoped-h4', false, [32, SANS[4][1]]);
    await expectHeading(page, '#scoped-c4', false, [32, SANS[4][1]]);
    await expectHeading(page, '#unscoped-h4', false, SANS[4]);
    // Changing a scale value at :root changes the default size only.
    await expectHeading(page, '#root-h5', false, [16, SANS[5][1]]);
    await expectHeading(page, '#serif-h5', true, SERIF[5]);
    // A single heading can still switch its font, keeping its size.
    const inline = await heading(page, '#inline-font');
    expect(inline.fontFamily).toBe('monospace');
    expect([inline.fontSize, inline.lineHeight]).toEqual(SANS[4]);
    await expectHeading(page, '#inline-size', false, [48, SANS[4][1]]);
    // The font set on a serif container reaches every level, at the serif sizes.
    for (const [id, size] of [['#serif-font-h2', SERIF[2]], ['#serif-font-h5', SERIF[5]]] as const) {
      const h = await heading(page, id);
      expect({ id, fontFamily: h.fontFamily, size: [h.fontSize, h.lineHeight] })
        .toEqual({ id, fontFamily: 'monospace', size });
    }
    // On a mixed container it reaches the sans levels only.
    await expectHeading(page, '#mixed-font-h2', true, SERIF[2]);
    const mixed = await heading(page, '#mixed-font-h4');
    expect([mixed.fontFamily, mixed.fontSize, mixed.lineHeight]).toEqual(['monospace', ...SANS[4]]);
  });

  test('heading font override at :root', async ({ page }) => {
    await load(page, css, `<style>:root { --az-heading-font-family: monospace; }</style>
    <h4 id="default-h4">Heading</h4>
    <div class="az-headings-mixed"><h2 id="mixed-h2">Heading</h2><h4 id="mixed-h4">Heading</h4></div>
    <div class="az-headings-serif"><h4 id="serif-h4">Heading</h4>
      <div class="az-headings-mixed"><h4 id="nested-mixed-h4">Heading</h4></div>
    </div>`);
    // Default and mixed sans headings follow it; serif headings keep Garamond.
    for (const id of ['#default-h4', '#mixed-h4', '#nested-mixed-h4']) {
      expect({ id, fontFamily: (await heading(page, id)).fontFamily }).toEqual({ id, fontFamily: 'monospace' });
    }
    await expectHeading(page, '#mixed-h2', true, SERIF[2]);
    await expectHeading(page, '#serif-h4', true, SERIF[4]);
  });
});

test.describe('custom $headings-scale without serif sizes', () => {
  let css: string;
  test.beforeAll(() => {
    css = compile(`$headings-scale: (
      1: (font-size: 3rem, line-height: 3.5rem, font-weight: 600),
      2: (font-size: 2.5rem, line-height: 3rem, font-weight: 600),
      3: (font-size: 2rem, line-height: 2.5rem, font-weight: 600),
      4: (font-size: 1.5rem, line-height: 2rem, font-weight: 600),
      5: (font-size: 1.25rem, line-height: 1.75rem, font-weight: 600),
      6: (font-size: 1rem, line-height: 1.5rem, font-weight: 600)
    );`);
  });

  test('serif headings switch font but keep the map sizes', async ({ page }) => {
    await load(page, css, `<h4 id="h4">Heading</h4>
      <div class="az-headings-serif"><h4 id="serif-h4">Heading</h4></div>
      <div class="az-headings-mixed"><h2 id="mixed-h2">Heading</h2><h4 id="mixed-h4">Heading</h4></div>`);
    await expectHeading(page, '#h4', false, [24, 32]);
    await expectHeading(page, '#serif-h4', true, [24, 32]);
    await expectHeading(page, '#mixed-h2', true, [40, 48]);
    await expectHeading(page, '#mixed-h4', false, [24, 32]);
  });
});

test.describe('custom $headings-scale with lg sizes', () => {
  let css: string;
  test.beforeAll(() => {
    css = compile(`$headings-scale: (
      1: (font-size: 3rem, line-height: 3.5rem, font-weight: 600, font-size-lg: 4rem, line-height-lg: 4.5rem),
      2: (font-size: 2.5rem, line-height: 3rem, font-weight: 600, font-size-lg: 3rem, line-height-lg: 3.5rem, font-size-serif: 2.75rem, line-height-serif: 3.25rem),
      3: (font-size: 2rem, line-height: 2.5rem, font-weight: 600),
      4: (font-size: 1.5rem, line-height: 2rem, font-weight: 600),
      5: (font-size: 1.25rem, line-height: 1.75rem, font-weight: 600),
      6: (font-size: 1rem, line-height: 1.5rem, font-weight: 600)
    );`);
  });

  const body = `<h1 id="h1">Heading</h1><h2 id="h2">Heading</h2>
    <div class="az-headings-serif"><h1 id="serif-h1">Heading</h1><h2 id="serif-h2">Heading</h2></div>`;

  test('below lg: base sizes, and serif sizes where the map has them', async ({ page }) => {
    await load(page, css, body, 991);
    await expectHeading(page, '#h1', false, [48, 56]);
    await expectHeading(page, '#h2', false, [40, 48]);
    await expectHeading(page, '#serif-h1', true, [48, 56]);
    await expectHeading(page, '#serif-h2', true, [44, 52]);
  });

  test('at lg: lg sizes, except where serif sizes apply', async ({ page }) => {
    await load(page, css, body, 992);
    await expectHeading(page, '#h1', false, [64, 72]);
    await expectHeading(page, '#h2', false, [48, 56]);
    await expectHeading(page, '#serif-h1', true, [64, 72]);
    await expectHeading(page, '#serif-h2', true, [44, 52]);
  });
});
