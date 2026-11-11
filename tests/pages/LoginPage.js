export class LoginPage {

    constructor(page) {

        this.page = page;
        this.loginlink = page.locator('//*[@id="login2"]');
        this.username = page.locator('//*[@id="loginusername"]');
        this.password = page.locator('//*[@id="loginpassword"]');
        this.loginButton = page.locator('//*[@id="logInModal"]/div/div/div[3]/button[2]');

    }

    async gotologinpage() {
        await this.page.goto('https://www.demoblaze.com/');
    }

    async login(username, password) {
        await this.loginlink.click();
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }



}