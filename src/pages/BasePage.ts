import { Page } from 'playwright';

export abstract class BasePage {
    constructor(protected page: Page) { }

    async click(selector: string) {
        await this.page.click(selector);
    }

    async fill(selector: string, value: string) {
        await this.page.fill(selector, value);
    }
}