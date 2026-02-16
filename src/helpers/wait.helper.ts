import { Page } from 'playwright';

/**
 * Deprecated helper — avoid using networkidle waits.
 * Prefer targeted locator/assertion waits (expect/locator) which are more reliable.
 */
export class WaitHelper {
  static async waitForNetworkIdle(_page: Page) {
    // no-op fallback to avoid breaking imports; use explicit waits instead
    // Example replacement: await expect(page.locator('selector')).toBeVisible();
    console.warn('Deprecated: WaitHelper.waitForNetworkIdle called. Prefer explicit locator/expect waits.');
    return;
  }
}