import { Locator, test, expect } from "@playwright/test"
import loginpage from "../pages/loginpage"

import data from "../testData/login.json"

test("login+pom", async ({ page }) => {
    let lp = new loginpage(page)
    // updating th edteails
    await page.goto("https://www.saucedemo.com/")
    await lp.username.fill("standard_user")
    await lp.password.fill("secret_sauce")
    await lp.loginButton.click()
})

test("login+pom+ddt", async ({ page }) => {
    let lp = new loginpage(page)

    await page.goto(data.url)
    await lp.username.fill(data.username)
    await lp.password.fill(data.password)
    await lp.loginButton.click()
})

test("login+pommethod+ddt", async ({ page }) => {
    let lp = new loginpage(page)

    await lp.loginMethod(
        data.url,
        data.username,
        data.password
    )
})