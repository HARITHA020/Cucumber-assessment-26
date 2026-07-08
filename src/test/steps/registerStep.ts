import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../../world/CustomWorld";
import { readRegisterData, RegisterUser } from "../../utils/csvReader";
import { config } from "../../utils/config";

let registerUser: RegisterUser;

Given("User on the register page", async function (this: CustomWorld) {
    await this.page.goto(config.registerURL);
});

When("User select gender", async function (this: CustomWorld) {
    await this.registerPage.clickgender();
});

When("User enter the FirstName,LastName,email,password,confirm password",async function (this: CustomWorld) {
        registerUser = readRegisterData()[0];
        console.log(registerUser);
        const email = `haritha${Date.now()}@gmail.com`;
        await this.registerPage.RegisterAction(
            registerUser.firstname,
            registerUser.lastname,
            email,
            registerUser.password,
            registerUser.confirm
        );

    }
);

When("User click the Register button", async function (this: CustomWorld) {
    await this.registerPage.clickregisterbtn();
});

Then( "user should see the successful register message",async function (this: CustomWorld) {
        await this.registerPage.getSuccesfulmsg();
    }
);