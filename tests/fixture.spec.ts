import {test} from "@playwright/test"

test("page Fixture", async({page})=>{
await page.goto("https://www.google.com")
await page.waitForTimeout(2000)

await page.goto("https://www.gmail.com")
await page.waitForTimeout(2000)
})
test("browser fixture", async({browser})=>{

    let context1 = await browser.newContext()
    let page1= await context1.newPage()
    await page1.goto("https://www.google.com")

    let context2 = await browser.newContext()
    let page2= await context1.newPage()
    await page2.goto("https://www.google.com")
    await page2.waitForTimeout(2000)
})

    test("context and browser name ", async({context, browserName})=>{

        console.log(browserName)
        let page1= await context.newPage()
        await page1.goto("https://www.google.com")

         let page2= await context.newPage()
        await page2.goto("https://www.gmail.com")
        await page2.waitForTimeout(5000)

})

//command : to run all 
//npx playwright test

//run only failed
//npx playwright test --last-failed

//run in headed mode
//npx playwright test --headed
//npx playwright test tests/fixture.spec.ts --headed


//run a test case with teh specific title
//npx playwright test -g "title"

//run on different browser
//npx playwright test --project="chromium"

// run on multiple browser
//npx playwright test --project="chromium"--project="firefox"

//debug inspecting mode
//npx playwright test --debug
//npx playwright test filename --debug