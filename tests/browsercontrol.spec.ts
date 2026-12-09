import { chromium, test } from "@playwright/test";

test("browser details",async({page})=>{
    await page.goto("https://www.google.com")
   /* let size = page.viewportSize()
    console.log(size)

    await page.setViewportSize({width:300,height:500 })
    let size = page.viewportSize()
    console.log(size);*/

    await page.waitForTimeout(3000)
    let titleofapp : string = await page.title()
    let urlofapp : string = page.url()
    console.log(titleofapp);
    console.log(urlofapp);
    
    
    
})

test("context", async({browser})=>{
    let context1= await browser.newContext()
    let page1= await context1.newPage()
    await page1.goto("https://gmail.com")
    console.log(await context1.cookies);
    
    await page1.waitForTimeout(3000)
     let context2= await browser.newContext()
    let page2= await context2.newPage()
    await page2.goto("https://google.com")
    console.log(await context2.cookies);
await page2.waitForTimeout(3000)

    
})

test("instance",async()=>{
    let browser = await chromium.launch()
    let context =await browser.newContext()
    let page = await context.newPage()
    await page.goto("https://instagram.com")
})

test.only("screenshot",async({page})=>{
    await page.goto("https://instagram.com")
    let time = new Date().getTime()
    await page.screenshot({path:`screenshot/instass_${time}.png`})
})