import {expect, test } from "@playwright/test"

test("generic screen shot method",async ({page}) => {
  
        await page.goto("https://demowebshop.tricentis.com")
        let timestamp =Date.now()
        await page.screenshot({path:'screenshot/logo'+timestamp+'.png',fullPage:true})

        //webelement
        let logo= page.getByAltText("Tricentis Demo web Shop")
        await logo.screenshot({path:'screenshot/Demo'+timestamp+'.png'})
   
})

test.only("Screenshot with Config", async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

})