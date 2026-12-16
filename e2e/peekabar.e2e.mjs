import { createRequire } from 'node:module';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { build } from 'esbuild';

const { resolve } = createRequire(import.meta.url);
const PLUGIN = 'dist/js/jquery.peekabar.min.js';
const STYLES = 'dist/css/jquery.peekabar.min.css';

/** Both ends of the supported range, and every major in between. */
const JQUERY_VERSIONS = {
  1.12: resolve('jquery-1'),
  '2.x': resolve('jquery-2'),
  '3.x': resolve('jquery-3'),
  '4.x': 'node_modules/jquery/dist/jquery.js',
};

for (const [version, jquery] of Object.entries(JQUERY_VERSIONS)) {
  test.describe(`jQuery ${version}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.setContent('<!doctype html><main>Page</main>');
      await page.addStyleTag({ path: STYLES });
      await page.addScriptTag({ path: jquery });
      await page.addScriptTag({ path: PLUGIN });
    });

    for (const type of ['slide', 'fade']) {
      test(`shows, interrupts and hides with ${type}`, async ({ page }) => {
        const bar = page.getByRole('status');

        await page.evaluate((type) => {
          window.shown = 0;
          window.bar = $.peekABar({
            html: 'Hello',
            position: 'bottom',
            opacity: 0.8,
            animation: { type, duration: 150 },
            onShow: () => window.shown++,
          });
        }, type);
        await expect(bar).toBeHidden();

        await page.evaluate(() => window.bar.show());
        await page.waitForFunction(() => window.shown === 1);
        const full = await bar.boundingBox();
        const viewport = page.viewportSize();
        expect(full.width).toBe(viewport.width);
        expect(full.y + full.height).toBeCloseTo(viewport.height);

        // Reversing mid-animation must not leave it clipped or transparent.
        await page.evaluate(() => {
          window.bar.hide();
          setTimeout(window.bar.show, 70);
        });
        await page.waitForFunction(() => window.shown === 2);
        await expect(bar).toBeVisible();
        await expect(bar).toHaveCSS('opacity', '0.8');
        expect((await bar.boundingBox()).height).toBeCloseTo(full.height);

        await page.evaluate(() => window.bar.hide());
        await expect(bar).toBeHidden();
      });
    }

    test('closes with the keyboard', async ({ page }) => {
      const bar = page.getByRole('status');
      await page.evaluate(() =>
        $.peekABar({ closeOnClick: true, animation: { duration: 50 } }).show(),
      );
      await expect(bar).toBeVisible();

      await page.keyboard.press('Tab');
      await expect(bar).toBeFocused();
      await page.keyboard.press('Enter');

      await expect(bar).toBeHidden();
    });
  });
}

test.describe('in the page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('about:blank');
    await page.setContent(`<!doctype html><html lang="en"><title>Test</title>
      <main style="height: 3000px; position: relative; z-index: 100">
        <h1>Page</h1>
      </main></html>`);
    await page.addStyleTag({ path: STYLES });
    await page.addScriptTag({ path: JQUERY_VERSIONS['4.x'] });
    await page.addScriptTag({ path: PLUGIN });
  });

  test('stays on top of the page while scrolling', async ({ page }) => {
    const bar = page.getByRole('status');
    await page.evaluate(() =>
      $.peekABar({ animation: { duration: 0 } }).show(),
    );
    await page.evaluate(() => window.scrollTo(0, 1000));

    expect((await bar.boundingBox()).y).toBe(0);
    const topmost = await page.evaluate(
      () => document.elementFromPoint(10, 10).className,
    );
    expect(topmost).toBe('peek-a-bar');
  });

  test('hides by itself with autohide', async ({ page }) => {
    const bar = page.getByRole('status');
    await page.evaluate(() =>
      $.peekABar({
        autohide: true,
        delay: 400,
        animation: { duration: 50 },
      }).show(),
    );

    await expect(bar).toBeVisible();
    await expect(bar).toBeHidden();
  });

  test('has no detectable accessibility problems', async ({ page }) => {
    await page.evaluate(() =>
      $.peekABar({
        html: 'Saved. <a href="#undo" style="color: #000">Undo</a>',
        closeOnClick: true,
        animation: { duration: 0 },
      }).show(),
    );
    await expect(page.getByRole('status')).toBeVisible();

    const { violations } = await new AxeBuilder({ page }).analyze();

    expect(violations).toEqual([]);
  });
});

test.describe('module formats', () => {
  const bundle = async (contents) => {
    const result = await build({
      stdin: { contents, resolveDir: process.cwd() },
      bundle: true,
      write: false,
      logLevel: 'silent',
    });
    return result.outputFiles[0].text;
  };

  test('bundled: attaches to the imported jQuery', async ({ page }) => {
    const content = await bundle(`
      import $ from 'jquery';
      import peekABar from './${PLUGIN}';
      window.result = [
        typeof $.peekABar,
        peekABar === $.peekABar,
        typeof window.jQuery,
      ];
    `);
    await page.addScriptTag({ content });

    expect(await page.evaluate(() => window.result)).toEqual([
      'function',
      true,
      'undefined',
    ]);
  });

  test('bundled: prefers a jQuery that is already global', async ({ page }) => {
    await page.addScriptTag({ path: JQUERY_VERSIONS['3.x'] });
    await page.addScriptTag({ content: await bundle(`import './${PLUGIN}';`) });

    expect(await page.evaluate(() => typeof jQuery.peekABar)).toBe('function');
  });

  test('AMD: depends on "jquery"', async ({ page }) => {
    await page.evaluate(() => {
      window.define = (dependencies) => (window.dependencies = dependencies);
      window.define.amd = {};
    });
    await page.addScriptTag({ path: PLUGIN });

    expect(await page.evaluate(() => window.dependencies)).toEqual(['jquery']);
  });
});
