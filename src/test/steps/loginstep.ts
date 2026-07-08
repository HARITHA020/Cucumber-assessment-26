import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../../world/CustomWorld";
import { config } from "../../utils/config";
Given('the user is on the Demo Web Shop login page', async function (this: CustomWorld) {
    await this.page.goto(config.baseUrl);
});

When('the user clicks the Login link', async function (this: CustomWorld) {
    await this.loginPage.clickLoginLink();
});

When('the user enters the email {string}', async function (this: CustomWorld, email: string) {
    await this.loginPage.enterEmail(email);
});

When('the user enters the password {string}', async function (this: CustomWorld, password: string) {
    await this.loginPage.enterPassword(password);
});

When('the user clicks the Log in button', async function (this: CustomWorld) {
    await this.loginPage.clickLoginButton();
});

Then('the login result should be {string}', async function (this: CustomWorld, result: string) {
    if (result === "success") {
        await this.loginPage.verifySuccess();
    }
});

Then('the message {string} should be displayed', async function (this: CustomWorld, message: string) {
    if (message !== "fail") {
        await this.loginPage.verifyFailure(message);
    }

});