//testcase1
import {Locator, test, expect} from "@playwright/test"
test("testcase1", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
    let links : Locator = await page.locator("//a")
    let count = await links.count();
    for(let i =0; i<count; i++){
        console.log(await links.nth(i).innerText());
        
    }

})

//testcase2
test("testcase2", async ({page}) => {
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("[aria-label='Password']").fill("secret_sauce")
    await page.locator(".submit-button").click()
    let button : Locator[] = await page.locator("//button[contains(@class,'btn_small btn_inventory ')]").all()
    for(let b of button){
       await b.click()
    }

})

//testcase3
test("testcase3", async ({page}) => {
    await page.goto("https://demowebshop.tricentis.com/");
    let products: Locator = page.locator("h2.product-title");
    let count = await products.count();
    console.log(await products.nth(count - 2).innerText());
    console.log(await products.nth(count - 1).innerText());

});

test.only("assertion",async({page})=>{
    await page.goto("https://www.instagram.com/login")
    let actualtitle = page.title()
   

    if(await actualtitle =="https://www.instagram.com/" ){
        console.log("pass");
        
    }
    else
        console.log("fail");
        
})


