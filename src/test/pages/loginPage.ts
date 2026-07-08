import { expect, Locator, Page } from "@playwright/test";

export class LoginPage {

    readonly page: Page;
    readonly loginlink: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly loginbtn: Locator;
    readonly username: Locator;
    readonly errorMessage: Locator;
    constructor(page: Page) {
        this.page = page;
        this.loginlink = page.locator("//a[normalize-space()='Log in']");
        this.email = page.locator("#Email");
        this.password = page.locator("#Password");
        this.loginbtn = page.locator("//input[@value='Log in']");
        this.username = page.locator("//div[@class='header-links']/ul/li[1]/a");
        this.errorMessage = page.locator("//div[@class='validation-summary-errors']");
    }
    async clickLoginLink() {
        await this.loginlink.click();
    }

    async enterEmail(email: string) {
        await this.email.fill(email);
    }

    async enterPassword(password: string) {
        await this.password.fill(password);
    }

    async clickLoginButton() {
        await this.loginbtn.click();
    }

    async verifySuccess() {
        await expect(this.username).toBeVisible();
    }

    async verifyFailure(message: string) {
        await expect(this.errorMessage).toContainText(message);
    }
}