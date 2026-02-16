import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';
import { PersonalDetailLocators } from '../locators/personaldetailsedit.locators';
import { expect } from '@playwright/test';

When('user clicks on My Info menu', async function (this: CustomWorld) {
    // Use an explicit locator with XPath since locators are XPath strings
    const myInfo = this.page.locator(`xpath=${PersonalDetailLocators.myinfolink}`);
    await myInfo.click();
});

Then('My Info page should be displayed', async function (this: CustomWorld) {
    const pimLabel = this.page.locator(`xpath=${PersonalDetailLocators.pimLabel}`);
    await expect(pimLabel).toBeVisible();
});

Then('Personal Details section should be visible', async function (this: CustomWorld) {
    const section = this.page.locator(`xpath=${PersonalDetailLocators.personalDetailsSection}`);
    // Wait longer for the Personal Details section to render before checking fields
    await expect(section).toBeVisible({ timeout: 10000 });
});

Then('First Name field should be visible', async function (this: CustomWorld) {
    const el = this.page.locator(`xpath=${PersonalDetailLocators.firstNameField}`);
    await expect(el).toBeVisible();
});

Then('Middle Name field should be visible', async function (this: CustomWorld) {
    const el = this.page.locator(`xpath=${PersonalDetailLocators.middleNameField}`);
    await expect(el).toBeVisible();
});

Then('Last Name field should be visible', async function (this: CustomWorld) {
    const el = this.page.locator(`xpath=${PersonalDetailLocators.lastNameField}`);
    await expect(el).toBeVisible();
});

Then('Employee Id field should be visible', async function (this: CustomWorld) {
    const el = this.page.locator(`xpath=${PersonalDetailLocators.employeeID}`);
    await expect(el).toBeVisible();
});

Then('Gender Radio Button should be visible', async function (this: CustomWorld) {
    const el = this.page.locator(`xpath=${PersonalDetailLocators.genderRadioButtonField}`);
    await expect(el).toBeVisible();
});
