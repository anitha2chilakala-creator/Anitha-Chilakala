import {Locator, test, expect} from "@playwright/test"
test("allinnerText", async ({page}) => {
    await page.goto("https://demowebshop.tricentis.com/")
    let alltext: Locator = page.locator("//h2[@class='product-title']")
    console.log(alltext)
   // console.log(await alltext.allInnerTexts())
})

test("alltextcontent", async ({page}) => {
    await page.goto("https://demowebshop.tricentis.com/")
    let alltext: Locator = page.locator("//h2[@class='product-title']")
    //console.log(alltext)
    console.log(await alltext.allTextContents())
})

test("all", async ({page}) => {
    await page.goto("https://demowebshop.tricentis.com/")
    let alltext: Locator[] = await page.locator("//h2[@class='product-title']").all()
    for (let a of alltext) {
        console.log(await a.innerText())
    }
})

test("inputvalue", async ({page}) => {
    await page.goto("https://demowebshop.tricentis.com/")
    let textfield = page.locator("#small-searchterms")
    await textfield.fill("hello")
    console.log(await textfield.inputValue())
})

test("getattribute", async ({page}) => {
    await page.goto("https://demowebshop.tricentis.com/")
    let textfield = page.locator("#small-searchterms")
    await textfield.fill("hello")
    console.log(await textfield.getAttribute("type"))
    console.log(await textfield.getAttribute("id"))
    console.log(await textfield.getAttribute("class"))
})

test("isvisible", async ({page})=>{
     await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("[aria-label='Password']").fill("secret_sauce")
    await page.locator(".submit-button").click()
    let img: Locator = await page.locator("//img[@alt='Sauce Labs Bike Light']")
    console.log(await img.isVisible());
    
})

test("isenabled", async ({page})=>{
     await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("[aria-label='Password']").fill("secret_sauce")
    await page.locator(".submit-button").click()
    let img: Locator = await page.locator("//img[@alt='Sauce Labs Bike Light']")
    console.log(await img.isEnabled());
    
})
test("isdisabled", async ({page})=>{
     await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("[aria-label='Password']").fill("secret_sauce")
    await page.locator(".submit-button").click()
    let img: Locator = await page.locator("//img[@alt='Sauce Labs Bike Light']")
    console.log(await img.isDisabled());
    
})

test("iseditable", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let textfield =page.locator("#small-searchterms")
    console.log(await textfield.isEditable());
    
})

test("check and checkboxes", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com")
    //radio
    await page.locator("#female").check()
    await page.waitForTimeout(5000)   

    //checkboxes
    await page.locator("#tuesday").check()
    await page.locator("#saturday").check()
     await page.waitForTimeout(5000)
     await page.locator("#tuesday").uncheck()
    await page.locator("#saturday").uncheck()
})

test("ischeck", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com")
    //radio
    await page.locator("#female").isChecked()
   await page.locator("#female").check()
   await page.locator("#female").isChecked()
})

test.only("waitfor", async ({page})=>{
     await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("[aria-label='Password']").fill("secret_sauce")
    await page.locator(".submit-button").click()
    let image:Locator = await page.locator("//img[@alt='Sauce Labs Backpack']")
    await page.locator("//img[@alt='Sauce Labs Backpack']").waitFor({state:'visible',timeout:2000})
    console.log(await image.isVisible());
    
})
