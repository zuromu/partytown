import { test, expect } from '@playwright/test';

test('base href', async ({ page }) => {
  await page.goto('/tests/platform/base-href/');

  await page.waitForSelector('.testLocationHref');
  const testLocationHref = page.locator('#testLocationHref');
  await expect(testLocationHref).toHaveText(new URL('/tests/platform/base-href/', page.url()).href);

  await page.waitForSelector('.testAnchorPath');
  const testAnchorPath = page.locator('#testAnchorPath');
  await expect(testAnchorPath).toHaveText('/some/other/path');

  const buttonPushState = page.locator('#buttonPushState');
  await buttonPushState.click();
  await page.waitForSelector('.testPushStateHref');
  const testPushStateHref = page.locator('#testPushStateHref');
  await expect(testPushStateHref).toHaveText(
    new URL('/tests/platform/base-href/pushed', page.url()).href
  );
});
