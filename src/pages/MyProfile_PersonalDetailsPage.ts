import { Page, expect } from '@playwright/test';
import { PersonalDetailLocators } from '../locators/personaldetailsedit.locators';
import { AppUrls } from '../config/urls';

export class PersonalDetailsPage {
    constructor(private page: Page) { }

    async editersonalDetails() {
        const personalDetailsSection = this.page.locator(PersonalDetailLocators.personalDetailsSection);
        await expect(personalDetailsSection).toBeVisible();
        await expect(this.page.locator(PersonalDetailLocators.firstNameField)).toBeVisible();
        await this.page.fill(PersonalDetailLocators.firstNameField, 'John');
        await expect(this.page.locator(PersonalDetailLocators.middleNameField)).toBeVisible();
        await this.page.fill(PersonalDetailLocators.middleNameField, 'Doe');
        await expect(this.page.locator(PersonalDetailLocators.lastNameField)).toBeVisible();
        await this.page.fill(PersonalDetailLocators.lastNameField, 'Smith');
        await expect(this.page.locator(PersonalDetailLocators.employeeID)).toBeVisible();
        await this.page.fill(PersonalDetailLocators.employeeID, '12345');
        await expect(this.page.locator(PersonalDetailLocators.genderRadioButtonField)).toBeVisible();
        await this.page.click(PersonalDetailLocators.genderRadioButtonField);
    }
}