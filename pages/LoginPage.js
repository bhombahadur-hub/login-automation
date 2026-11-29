class LoginPage{

    constructor(page){
        this.page=page;
        this.userName = page.locator('//input[@id="username"]');
        this.passWord = page.locator('//input[@id="password"]');
        this.submitBtn = page.locator('//button[@type="submit"]');
        this.dashboardMessage = page.locator('//h1');
        this.errorMessage = page.locator('//p[@id="login-message"]')

    }
    async enterUsername(username){
        await this.userName.fill(username);
    }
    async enterPassword(password){
        await this.passWord.fill(password);
    }
    async clickonSubmit(){
        await this.submitBtn.click();
    }

}

module.exports = LoginPage;