import { expect, test } from '@playwright/test';

// The demo page loads its libraries from CDNs, so this checks updates to them.
// The plugin itself comes from dist/ instead of the last published version.
test.describe.configure({ retries: process.env.CI ? 2 : 0 });

test.beforeEach(async ({ page }) => {
  const plugin = '**/unpkg.com/@kunalnagarco/jquery-peek-a-bar/dist/';
  await page.route(`${plugin}**/*.css`, (route) =>
    route.fulfill({ path: 'dist/css/jquery.peekabar.min.css' }),
  );
  await page.route(`${plugin}**/*.js`, (route) =>
    route.fulfill({ path: 'dist/js/jquery.peekabar.min.js' }),
  );
  await page.route('**/*google-analytics.com/**', (route) =>
    route.fulfill({ contentType: 'text/javascript', body: '' }),
  );
  await page.route('http://docs.test/**', (route) => {
    const { pathname } = new URL(route.request().url());
    return route.fulfill({
      path: `docs${pathname === '/' ? '/index.html' : pathname}`,
    });
  });
});

test('the page loads without errors or missing files', async ({ page }) => {
  const problems = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('requestfailed', (request) => problems.push(request.url()));
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(response.url());
  });

  await page.goto('http://docs.test/', { waitUntil: 'networkidle' });

  expect(problems).toEqual([]);
  // Prism has highlighted the examples.
  await expect(page.locator('code .token').first()).toBeVisible();
});

test('every demo shows and hides its bar', async ({ page }) => {
  await page.goto('http://docs.test/');
  const bar = page.locator('.peek-a-bar:visible');

  for (const name of [
    'default',
    'override',
    'padding',
    'bgcolorbar',
    'animationbar',
    'cssclass',
    'opacity',
    'posbar',
  ]) {
    await test.step(name, async () => {
      await page.locator(`.btn-${name}-show`).click();
      await expect(bar).toHaveCount(1);
      // Hidden through a DOM click: a top bar can cover the button.
      await page.locator(`.btn-${name}-hide`).dispatchEvent('click');
      await expect(bar).toHaveCount(0);
    });
  }
});

test('the mobile menu opens', async ({ page }) => {
  await page.setViewportSize({ width: 400, height: 800 });
  await page.goto('http://docs.test/');
  const link = page.getByRole('link', { name: 'Getting Started' });
  await expect(link).toBeHidden();

  await page.getByRole('button', { name: 'Toggle navigation' }).click();

  await expect(link).toBeVisible();
});
