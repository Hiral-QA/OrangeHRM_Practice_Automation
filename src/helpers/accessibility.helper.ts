import { Page } from 'playwright';

export class AccessibilityHelper {
  static async logAccessibilityTree(page: Page) {
    const snapshot = await (page as any).accessibility.snapshot();
    console.log(JSON.stringify(snapshot, null, 2));
  }
}
