import {Locator, test, expect} from "@playwright/test"
test("getAltbytext",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
    let logo : Locator = await page.getByAltText("Tricentis Demo Web Shop",{exact: true})
    await expect(logo).toBeVisible()

})

test("getbytext", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let text:Locator = await page.getByText("Newsletter",{exact:true})
    await expect(text).toBeVisible()
})

test("getbyrole",async({page})=>{
 await page.goto("https://demowebshop.tricentis.com/")
    await page.getByRole("link", {name:"Register"}).click()
    await page.getByRole("radio", {name:"Female"}).click()
    await page.getByRole("textbox", {name:"First name:"}).fill("Anitha")
    await page.getByRole("textbox", {name:"last name:"}).fill("Anitha")
    await page.getByRole("textbox", {name:"Email:"}).fill("Anitha@1234.com")
    await page.getByRole("textbox", {name:"Password:",exact:true}).fill("123456")
     await page.getByRole("textbox", {name:"Confirm password:",exact:true}).fill("123456")
    await page.waitForTimeout(5000)
})

test("getbylabel",async({page})=>{
 await page.goto("https://demowebshop.tricentis.com/")
 await page.getByRole("link", {name:"Log in"}).click()
 await page.getByLabel("Email:").fill("anitha.1234@gmail.com")
 await page.getByLabel("Password").fill("12356")
 await page.waitForTimeout(3000)
})

test("getbyplacehodler",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.getByPlaceholder("Search Amazon.in").fill('Anitha')
await page.waitForTimeout(5000)
})

test("getbytitle",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.getByTitle("Show details for $25 Virtual Gift Card").first().click()
await page.waitForTimeout(5000)
})

test.only("getbyTestID",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByTestId("password").fill('123456')
    await page.waitForTimeout(5000)
})