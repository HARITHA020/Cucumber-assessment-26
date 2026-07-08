import { Before, After, Status } from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import { CustomWorld } from "../world/CustomWorld";
import { RegisterPage } from "../test/pages/registerPage";
import { LoginPage } from "../test/pages/loginPage";

Before(async function (this: CustomWorld) {
    this.browser = await chromium.launch({ headless: false });

    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this.registerPage=new RegisterPage(this.page);
    this.loginPage=new LoginPage(this.page);
});

After(async function (this: CustomWorld, scenario) {

    if (scenario.result?.status === Status.FAILED) {
        const path = `reports/screenshots/${Date.now()}.png`;
        await this.page.screenshot({ path });

        console.log(`Scenario Failed: ${scenario.pickle.name}`);
        console.log(`Screenshot saved: ${path}`);
    } else {
        console.log(`Scenario Passed: ${scenario.pickle.name}`);
    }

    await this.page.close();
    await this.context.close();
    await this.browser.close();
});