const base = require("@playwright/test");
const LoginPage = require("../pages/LoginPage")


exports.test = base.test.extend({
    launchPage : async({page}, use)=>{
        const launchPage = new LoginPage(page);
        const appPath = "C:/Users/HP/Desktop/QA/Project/login-application/index.html";
        await page.goto(new URL(`file:///${appPath}`).href);
    //    await page.goto("C:/Users/HP/Desktop/QA/Project/login-application/index.html");
        await use(launchPage);
    }
})

exports.expect = base.expect;