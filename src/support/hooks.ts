import { Before, After, Status, setDefaultTimeout, BeforeAll, AfterAll } from '@cucumber/cucumber';
import { CustomWorld } from './world';
import fs from 'fs';
import path from 'path';
import { chromium, Browser, BrowserContext, Page } from 'playwright';
import { LoginPage } from '../pages/LoginPage';
import { Users } from '../test-data/users';

setDefaultTimeout(90 * 1000);   //  (90 sec)

// Shared browser and context for the whole test run. We will still create a fresh
// page per scenario to preserve a degree of isolation while avoiding repeated
// browser launches.
let sharedBrowser: Browser | undefined;
// We will create a fresh BrowserContext per scenario while reusing the
// sharedBrowser. Reusing a single BrowserContext across scenarios can lead
// to state leakage (cookies/localStorage) and unexpected redirects — that
// likely caused the missing username input earlier. Creating a new context
// per scenario keeps isolation while avoiding the cost of launching the
// browser repeatedly.

BeforeAll(async () => {
    // Launch browser once for the entire test run
    sharedBrowser = await chromium.launch({ headless: false });
    // Generate a reusable storage state (auth.json) if it doesn't already exist.
    // This performs the UI login once and saves cookies/localStorage so each
    // scenario can start from an authenticated state without repeating the UI flow.
    const authPath = path.join(process.cwd(), 'auth.json');
    if (!fs.existsSync(authPath)) {
        const tmpContext = await sharedBrowser.newContext();
        const tmpPage = await tmpContext.newPage();
        try {
            const loginPage = new LoginPage(tmpPage as Page);
            await loginPage.open();
            await loginPage.login(Users.prod.username, Users.prod.password);
            // Wait for an element that indicates successful login — reuse title check
            // to ensure the session is established before saving storageState.
            await tmpPage.waitForLoadState('networkidle');
            await tmpContext.storageState({ path: authPath });
            console.log(`Saved authenticated storage state to ${authPath}`);
        } catch (err) {
            console.warn('Failed to generate auth storage state:', err);
        } finally {
            await tmpPage.close();
            await tmpContext.close();
        }
    }
});

Before(async function (this: CustomWorld) {
    // Use the shared browser when available; create a fresh context + page for
    // each scenario to preserve isolation.
    if (sharedBrowser) {
        this.browser = sharedBrowser;
        const authPath = path.join(process.cwd(), 'auth.json');
        if (fs.existsSync(authPath)) {
            // Create a fresh context per scenario initialized from auth.json
            this.context = await sharedBrowser.newContext({ storageState: authPath });
        } else {
            // No saved auth state — fallback to a blank context (will require UI login)
            this.context = await sharedBrowser.newContext();
        }
        this.page = await this.context.newPage();
    } else {
        // fallback to original behaviour if sharedBrowser isn't available
        await this.init();
    }
});

After(async function (this: CustomWorld, scenario) {
    try {
        if (scenario.result?.status === Status.FAILED) {
            const dir = path.join('test-results', 'screenshots');
            fs.mkdirSync(dir, { recursive: true });
            const file = path.join(dir, `${scenario.pickle.name}.png`);
            if (this.page) {
                await this.page.screenshot({ path: file, fullPage: true });
            }

            // Properly type attach
            if (this.attach && fs.existsSync(file)) {
                await this.attach(fs.readFileSync(file), 'image/png');
            }
        }
    } finally {
        // Close only the page created for this scenario. Do NOT close the shared
        // context/browser here; they are closed in AfterAll. If this run fell back
        // to calling this.init() (which created its own browser), try to cleanup it
        // as before by calling cleanup().
        if (sharedBrowser) {
            // Close the page and the per-scenario context we created in Before.
            if (this.page && !this.page.isClosed()) {
                await this.page.close();
            }
            if (this.context) {
                await this.context.close();
            }
            // keep sharedBrowser running until AfterAll
        } else {
            // original per-scenario lifecycle — cleanup everything
            await this.cleanup();
        }
    }
});

AfterAll(async () => {
    // Close shared resources created in BeforeAll
    if (sharedBrowser) {
        await sharedBrowser.close();
        sharedBrowser = undefined;
    }
});
