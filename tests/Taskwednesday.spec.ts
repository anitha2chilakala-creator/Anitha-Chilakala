import { expect, test } from "@playwright/test"

test.only("Hold and release", async({page})=>{
    await page.goto("https://yonobusiness.sbi.bank.in/yonobusinesslogin")
    await page.waitForTimeout(4000)
    await page.locator("#password").fill("Anitha")
    let pointer= await page.locator("//img[contains(@src,'icon_eye_close.svg')]")
    await page.mouse.down()
    await page.waitForTimeout(2000)
     await expect(page.locator(".text-green-600")).toContainText("You selected ")
    await page.mouse.up()
    await page.waitForTimeout(2000)

})