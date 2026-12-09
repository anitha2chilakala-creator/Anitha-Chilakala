import {expect, test } from "@playwright/test"

test.beforeAll(async () => {
   console.log("launch browser");
   
})

test.beforeEach(async ({page}) => {
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()
    
})

test.afterEach(async ({page}) => {
    await page.locator("#react-burger-menu-btn").click()
    await page.locator("#logout_sidebar_link").click()
})

test.afterAll(async () => {
   console.log("exit browser");
   
})

test("Swag Lab1", async ({page}) => {
   await page.locator("#add-to-cart-sauce-labs-backpack").click()
   await page.locator(".shopping_cart_link").click()
   await page.locator("#checkout").click()
   await page.locator("#first-name").fill("abc")
   await page.locator("#last-name").fill("def")
   await page.locator("#postal-code").fill("123456")
   await page.locator("#continue").click()
   await page.locator("#finish").click()
   await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!")
   
})

test("Swag Lab2",  async ({page}) => {
    await page.locator(".product_sort_container").click()
    await page.locator(".product_sort_container").selectOption("Price (low to high)")
    await page.locator(".inventory_item button").first().click()
})
