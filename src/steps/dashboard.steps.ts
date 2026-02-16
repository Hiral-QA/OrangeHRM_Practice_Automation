import { Given, Then } from '@cucumber/cucumber';
import { DashboardPage } from '../pages/DashboardPage';
import { CustomWorld } from '../support/world';

let dashboardPage: DashboardPage;

Given('user is on dashboard page', async function (this: CustomWorld) {
    dashboardPage = new DashboardPage(this.page);

    // If dashboard loads after login automatically, no navigation needed
    // Otherwise use:
    // await this.page.goto('https://your-app-url/dashboard');
});

Then('dashboard should display all sections', async function () {
    await dashboardPage.verifyDashboardSections();
});
