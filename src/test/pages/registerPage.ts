import { Page, Locator, expect } from "@playwright/test";

export class RegisterPage {

    readonly page: Page;
    readonly gender: Locator;
    readonly firstname: Locator;
    readonly lastname: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly confirm: Locator;
    readonly registerbtn: Locator;
    readonly successfulmsg: Locator;

    constructor(page: Page) {
        this.page = page;

        this.gender = page.locator("#gender-female");
        this.firstname = page.locator("#FirstName");
        this.lastname = page.locator("#LastName");
        this.email = page.locator("#Email");
        this.password = page.locator("#Password");
        this.confirm = page.locator("#ConfirmPassword");
        this.registerbtn = page.locator("#register-button");
        this.successfulmsg = page.locator(".result");
    }

    async clickgender() {
        await this.gender.check();
    }

    async RegisterAction(firstname: string,lastname: string,email: string,password: string,confirm: string)
    {
        await this.firstname.fill(firstname);
        await this.lastname.fill(lastname);
        await this.email.fill(email);
        await this.password.fill(password);
        await this.confirm.fill(confirm);
    }

    async clickregisterbtn() {
        await this.registerbtn.click();
    }

    async getSuccesfulmsg() {
        await expect(this.successfulmsg).toContainText("Your registration completed");
    }
}