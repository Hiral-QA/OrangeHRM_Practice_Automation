import { Page, expect } from '@playwright/test';

export class AssertionHelper {
  static async verifyTitle(page: Page, expectedTitle: string) {
    const actualTitle = await page.title();
    console.log(`Actual Title → ${actualTitle}`);

    await expect(page).toHaveTitle(expectedTitle, { timeout: 15000 });
  }
}
