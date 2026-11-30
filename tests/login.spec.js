const {test,expect} =require("../fixtures/base")
const data = require("../test-data/credentials.json")

test.describe("Bomby's Project Automation", ()=>{

    test("TC_001 Login with valid credentials", async({launchPage,page})=>{
        await launchPage.enterUsername(data.valid_username);
        await launchPage.enterPassword(data.valid_password);
        await launchPage.clickonSubmit();
        await expect(launchPage.dashboardMessage).toBeVisible();
        await expect(launchPage.dashboardMessage).toContainText("Welcome");
        await page.waitForTimeout(2000);
        console.log("TC001 Test complete")
    });

    test("TC_002 Login with invalid username", async({launchPage,page})=>{
        await launchPage.enterUsername(data.invalid_username);
        await launchPage.enterPassword(data.valid_password);
        await launchPage.clickonSubmit();
        await expect(launchPage.errorMessage).toBeVisible();
        await expect(launchPage.errorMessage).toContainText("Invalid Credentials");
        await page.waitForTimeout(2000);
        console.log("TC002 Test complete")
    });

    test("TC_003 Login with invalid password", async({launchPage,page})=>{
        await launchPage.enterUsername(data.valid_username);
        await launchPage.enterPassword(data.invalid_password);
        await launchPage.clickonSubmit();
        await expect(launchPage.errorMessage).toBeVisible();
        await expect(launchPage.errorMessage).toContainText("Invalid Credentials");
        await page.waitForTimeout(2000);
        console.log("TC003 Test complete")
    });




})