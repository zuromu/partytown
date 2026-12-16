import { expect, test } from '@playwright/test';

test('visibilitychange handler reads do not wait for the main thread', async ({ page }) => {
  await page.goto('/tests/platform/visibility/');
  await page.waitForSelector('#ready:has-text("ready")');

  // Dispatch the event, then keep the main thread busy. A hidden page can be
  // frozen like this right after the event, and the worker's handler must not
  // need the main thread to answer its page reads.
  const dispatchTime = await page.evaluate(() => {
    document.cookie = 'pt_visibility=1; path=/';
    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      get: () => 'hidden',
    });
    const time = Date.now();
    document.dispatchEvent(new Event('visibilitychange'));
    const start = Date.now();
    while (Date.now() - start < 3000) {}
    delete (document as any).visibilityState;
    return time;
  });

  await expect(page.locator('#handlerEnd')).toHaveText(/^\d+$/);
  const handlerEnd = Number(await page.locator('#handlerEnd').textContent());
  expect(handlerEnd - dispatchTime).toBeLessThan(1000);

  await expect(page.locator('#handlerValues')).toHaveText(
    /^hidden\|pt_visibility=1\|(true|false)\|Visibility\|/
  );
});
