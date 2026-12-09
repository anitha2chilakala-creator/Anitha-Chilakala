import { Page, Locator } from "@playwright/test";

class LoginPage {
    page: Page;
    username: Locator;
    password: Locator;
    loginButton: Locator;

    constructor(page: Page) {
        this.page = page
        this.username = page.locator("#user-name")
        this.password = page.locator("#password")
        this.loginButton = page.locator("#login-button")
    }

    async loginMethod(url: string, username: string, password: string) {
        await this.page.goto(url)
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginButton.click()
    }
}

export default LoginPage;