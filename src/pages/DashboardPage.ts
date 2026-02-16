import { Page, expect } from '@playwright/test';
import { DashboardLocators } from '../locators/dashboard.locators';
import { AppUrls } from '../config/urls';

export class DashboardPage {
    constructor(private page: Page) { }

    async verifyDashboardSections() {
        // rely on locator assertions below which include auto-waiting
        const widgets = this.page.locator(DashboardLocators.widgets);

        // Now it will correctly find ONLY 7 dashboard widgets
        await expect(widgets).toHaveCount(7, { timeout: 60000 });

        for (let i = 0; i < 7; i++) {

            const widget = widgets.nth(i);

            await widget.scrollIntoViewIfNeeded();

            await expect(widget).toBeVisible();

            console.log(`✔ Dashboard widget ${i + 1} visible`);
        }
    }


}
