import {test, expect} from "playwright/test"

test("Verify the title of teh page", async({page})=>{
    await page.goto("https://google.com")
    await expect(page).toHaveTitle("Google")
    let titleofpage : string =await page.title();
    console.log(titleofpage);
    
})

//print url
test("Verify the URL of teh page", async({page})=>{
    await page.goto("https://www.google.com/")
    await expect(page).toHaveURL("https://www.google.com/")
    let urlforpage : string =await page.url();
    console.log(urlforpage);
    
})