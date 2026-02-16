import { Browser, BrowserContext, Page, chromium } from 'playwright';
import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber';
import path from 'path';

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  constructor(options: IWorldOptions) {
    super(options);
  }

  async init() {
    this.browser = await chromium.launch({ headless: false }); // only one browser window
    this.context = await this.browser.newContext();            // no video context
    this.page = await this.context.newPage();                  // single page/tab

  }

  async cleanup() {
    await this.context.close();
    await this.browser.close();
  }
}
setWorldConstructor(CustomWorld);
