import { Page, Locator } from "@playwright/test"

class e2epage {

    page: Page
    UserName: Locator
    Password: Locator
    LoginButton: Locator
    Menu: Locator
    Logout: Locator
    AddToCart: Locator
    Cart: Locator
    Checkout: Locator
    FirstName: Locator
    LastName: Locator
    ZipCode: Locator
    Continue: Locator
    Finish: Locator
    Sort: Locator

    constructor(page: Page) {

        this.page = page

        this.UserName = page.locator("#user-name")
        this.Password = page.locator("#password")
        this.LoginButton = page.locator("#login-button")
        this.Menu = page.locator("#react-burger-menu-btn")
        this.Logout = page.locator("#logout_sidebar_link")
        this.AddToCart = page.locator("#add-to-cart-sauce-labs-backpack")
        this.Cart = page.locator(".shopping_cart_link")
        this.Checkout = page.locator("#checkout")
        this.FirstName = page.locator("#first-name")
        this.LastName = page.locator("#last-name")
        this.ZipCode = page.locator("#postal-code")
        this.Continue = page.locator("#continue")
        this.Finish = page.locator("#finish")
        this.Sort = page.locator(".product_sort_container")
    }

    async launchUrl(url: string) {
        await this.page.goto(url)
    }

    async login(username: string, password: string) {
        await this.UserName.fill(username)
        await this.Password.fill(password)
        await this.LoginButton.click()
    }

    async logout() {
        await this.Menu.click()
        await this.Logout.click()
    }
    async placeOrder(fname: string, lname: string, zip: string) {

        await this.AddToCart.click()

        await this.Cart.click()

        await this.Checkout.click()

        await this.FirstName.fill(fname)
        await this.LastName.fill(lname)
        await this.ZipCode.fill(zip)

        await this.Continue.click()

        await this.Finish.click()
    }

    async sortLowToHigh() {
        await this.Sort.selectOption("lohi")
        await this.page.locator(".inventory_item button").first().click()
    }
}

export default e2epage