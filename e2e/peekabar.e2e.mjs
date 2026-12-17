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

        // Nor stuck at that height: a longer message has to fit.
        await page.evaluate(() =>
          window.bar.show({ html: 'A longer message. '.repeat(40) }),
        );
        await page.waitForFunction(() => window.shown === 3);
        const [height, needed] = await bar.evaluate((element) => [
          element.clientHeight,
          element.scrollHeight,
        ]);
        expect(height).toBeGreaterThan(full.height);
        expect(height).toBe(needed);

        await page.evaluate(() => window.bar.hide());
        await expect(bar).toBeHidden();
      });
    }

    test('moves the page and the next bar along', async ({ page }) => {
      const top = (selector) =>
        page.evaluate(
          (selector) =>
            document.querySelector(selector).getBoundingClientRect().y,
          selector,
        );
      const before = await top('main');

      await page.evaluate(() => {
        const options = {
          stack: true,
          pushContent: true,
          animation: { duration: 300 },
        };
        window.first = $.peekABar({ ...options, cssClass: 'first' });
        window.second = $.peekABar({ ...options, cssClass: 'second' });
        // Where the page is in every frame, to check that it slides along.
        window.positions = [];
        requestAnimationFrame(function record() {
          const main = document.querySelector('main');
          window.positions.push(main.getBoundingClientRect().y);
          requestAnimationFrame(record);
        });
        window.first.show();
      });
      await page.waitForFunction(() => !$('.first').is(':animated'));
      const height = (await page.locator('.first').boundingBox()).height;
      expect(await top('main')).toBeCloseTo(before + height, 1);
      const positions = await page.evaluate(() => window.positions);
      expect(
        positions.some((y) => y > before + 1 && y < before + height - 1),
      ).toBe(true);

      await page.evaluate(() => window.second.show());
      await page.waitForFunction(() => !$('.second').is(':animated'));
      expect(await top('.second')).toBeCloseTo(height, 1);
      expect(await top('main')).toBeCloseTo(before + height * 2, 1);

      await page.evaluate(() => window.first.hide());
      await expect(page.locator('.first')).toBeHidden();
      await expect.poll(() => top('.second')).toBe(0);
      expect(await top('main')).toBeCloseTo(before + height, 1);

      await page.evaluate(() => window.second.destroy());
      expect(await top('main')).toBe(before);
      expect(
        await page.evaluate(() => document.documentElement.style.length),
      ).toBe(0);
    });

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

  test('has a usable close button', async ({ page, browserName }) => {
    await page.evaluate(() =>
      $.peekABar({
        text: 'A long message that has to wrap. '.repeat(12),
        closeButton: true,
        animation: { duration: 50 },
      }).show(),
    );
    const button = page.getByRole('button', { name: 'Close' });
    const bar = page.locator('.peek-a-bar');
    await expect(button).toBeVisible();
    const icon = await button.evaluate(
      (element) => getComputedStyle(element, '::before').content,
    );
    expect(icon).toBe('"×"');

    const [box, outer, text] = await Promise.all([
      button.boundingBox(),
      bar.boundingBox(),
      page.evaluate(() => {
        const range = document.createRange();
        range.selectNodeContents(document.querySelector('.peek-a-bar-content'));
        return range.getBoundingClientRect().toJSON();
      }),
    ]);
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(24);
    expect(box.x + box.width).toBeLessThanOrEqual(outer.width);
    expect(box.x).toBeGreaterThanOrEqual(text.right);

    if (browserName === 'webkit') {
      // Safari only tabs to buttons if that is turned on in its settings.
      await button.focus();
    } else {
      await page.keyboard.press('Tab');
    }
    await expect(button).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(bar).toBeHidden();
  });

  test('waits to autohide until the pointer leaves', async ({ page }) => {
    const bar = page.locator('.peek-a-bar');
    await page.mouse.move(200, 10);
    await page.evaluate(() =>
      $.peekABar({
        autohide: true,
        pauseOnHover: true,
        delay: 400,
        animation: { duration: 50 },
      }).show(),
    );
    await expect(bar).toBeVisible();
    await page.mouse.move(210, 12);

    await page.waitForTimeout(900);
    await expect(bar).toBeVisible();

    await page.mouse.move(200, 500);
    await expect(bar).toBeHidden();
  });

  test('respects reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });

    const visible = await page.evaluate(() => {
      const bar = $.peekABar({
        respectReducedMotion: true,
        animation: { duration: 5000 },
      });
      const states = [];
      bar.show();
      states.push(bar.bar.is(':visible'));
      bar.hide();
      states.push(bar.bar.is(':visible'));
      return states;
    });

    expect(visible).toEqual([true, false]);
  });

  test('keeps the page clear when the message wraps', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const overlap = () =>
      page.evaluate(() => {
        const bar = document.querySelector('.peek-a-bar');
        const header = document.querySelector('header');
        return (
          bar.getBoundingClientRect().bottom -
          header.getBoundingClientRect().top
        );
      });
    await page.evaluate(() => {
      const style = 'position: fixed; top: var(--peek-a-bar-top, 0px)';
      $('body').prepend(`<header style="${style}">Header</header>`);
      $.peekABar({
        text: 'Some words that wrap. '.repeat(8),
        pushContent: true,
        animation: { duration: 0 },
      }).show();
    });
    const bar = page.locator('.peek-a-bar');
    const { height } = await bar.boundingBox();
    await expect.poll(overlap).toBeCloseTo(0, 1);

    await page.setViewportSize({ width: 320, height: 600 });

    await expect
      .poll(async () => (await bar.boundingBox()).height)
      .toBeGreaterThan(height);
    await expect.poll(overlap).toBeCloseTo(0, 1);
    expect(errors).toEqual([]);
  });

  test('makes room below the page for a bottom bar', async ({ page }) => {
    await page.evaluate(() =>
      $.peekABar({
        position: 'bottom',
        pushContent: true,
        animation: { duration: 0 },
      }).show(),
    );

    await expect
      .poll(() =>
        page.evaluate(() => {
          window.scrollTo(0, document.documentElement.scrollHeight);
          const main = document.querySelector('main').getBoundingClientRect();
          const bar = document
            .querySelector('.peek-a-bar')
            .getBoundingClientRect();
          return main.bottom <= bar.top;
        }),
      )
      .toBe(true);
  });

  for (const key of ['Enter', 'Space']) {
    test(`returns focus after closing with ${key}`, async ({ page }) => {
      await page.evaluate(() => {
        window.clicks = 0;
        $('<button id="opener">Open</button>')
          .on('click', () => window.clicks++)
          .appendTo('main')
          .trigger('focus');
        $.peekABar({
          closeButton: true,
          returnFocus: true,
          animation: { duration: 50 },
        }).show();
      });
      await page.getByRole('button', { name: 'Close' }).focus();

      await page.keyboard.press(key);

      await expect(page.locator('.peek-a-bar')).toBeHidden();
      await expect(page.locator('#opener')).toBeFocused();
      // The key press must not reach the button that gets focus.
      expect(await page.evaluate(() => window.clicks)).toBe(0);
    });
  }

  test('has no detectable accessibility problems', async ({ page }) => {
    await page.evaluate(() =>
      $.peekABar({
        html: 'Saved. <a href="#undo" style="color: #000">Undo</a>',
        closeButton: true,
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
