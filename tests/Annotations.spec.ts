import { test } from "@playwright/test"

test("test1", () => {
    console.log("test1 is executed")
})

test.skip("test2", () => {
    console.log("test2 is skipped")
})

test.only("test3", () => {
    console.log("test 3 is executed")
})

test.fail("fail", async ({ page }) => {
    await page.goto("https://www.gmailgmail.com")
})

test.fixme("fixme", async ({ page }) => {
    await page.goto("https://www.gmail.com")
})

test("slow", async ({ page }) => {
    // test.slow()
    test.setTimeout(60000)
    console.log(test.info().timeout)
    await page.goto("https://demowebshop.tricentis.com/")
})

test.describe("login", () => {

    test("valid login feature", async ({ page }) => {
        console.log("valid login")
    })

    test("invalid login feature", async ({ page }) => {
        console.log("invalid login")
    })

})