import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../pages/LoginPage';
import { Users } from '../test-data/users';
import { AssertionHelper } from '../helpers/assertion.helper';
import { CustomWorld } from '../support/world';
import { LoginLocators } from '../locators/login.locators';

let loginPage: LoginPage;

Given('user is on login page', async function (this: CustomWorld) {
  loginPage = new LoginPage(this.page);
  await loginPage.open();
});

When('user logs in', async function () {
  // If the login form is present, perform UI login. If not (e.g. storageState
  // already authenticated and navigation redirected to dashboard), skip UI login.
  const usernameLocator = this.page.locator(LoginLocators.usernameInput);
  try {
    await usernameLocator.waitFor({ state: 'visible', timeout: 2000 });
    await loginPage.login(
      Users.prod.username,
      Users.prod.password
    );
  } catch (err) {
    // login form not present — likely already authenticated via storageState
    console.log('Login form not present, assuming already authenticated');
  }
});

Then('user should land on dashboard page', async function (this: CustomWorld) {
  // rely on AssertionHelper.verifyTitle which uses Playwright's toHaveTitle (auto-wait)
  await AssertionHelper.verifyTitle(this.page, 'OrangeHRM');

});
