import { Page } from 'playwright';

export class NavigationHelper {
  static async navigateTo(page: Page, url: string) {
    await page.goto(url);
  }
}
