import { test} from "@playwright/test"
test("css selector", async({page})=>{
    await page.goto("https://sauce-demo.myshopify.com/")
    await page.locator("div#customer_login_link").click()
    await page.waitForTimeout(5000)
})