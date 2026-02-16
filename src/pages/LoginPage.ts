import { BasePage } from './BasePage';
import { LoginLocators } from '../locators/login.locators';
import { NavigationHelper } from '../helpers/navigation.helper';
import { AppUrls } from '../config/urls';

export class LoginPage extends BasePage {
    async open() {
        await NavigationHelper.navigateTo(this.page, AppUrls.login);
    }

    async login(username: string, password: string) {
        await this.fill(LoginLocators.usernameInput, username);
        await this.fill(LoginLocators.passwordInput, password);
        await this.click(LoginLocators.loginButton);
    }
}
