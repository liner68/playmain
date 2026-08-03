export class logincloth {
    constructor(page) {
        this.page = page;
        this.email = page.locator('//*[@id="form"]/div/div/div[1]/div/form/input[2]');
        this.password = page.locator('//*[@id="form"]/div/div/div[1]/div/form/input[3]');
        this.loginButton = page.locator('//*[@id="form"]/div/div/div[1]/div/form/button');
    }

    async gotologinpage() {
        await this.page.goto('https://automationexercise.com/login');
    }

    async login(email, password) {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}
