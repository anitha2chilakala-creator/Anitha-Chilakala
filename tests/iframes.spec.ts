/*import { test ,expect} from "@playwright/test"

test.only("single iframe", async({ page }) => {
    await page.goto("https://ui.vision/demo/webtest/frames/")
    let frame1= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})
    await frame1!.locator("[name='mytext']").fill("Anitha")
})*/

import { test, expect } from "@playwright/test"

/*test("single iframe", async ({ page }) => {

    await page.goto("https://ui.vision/demo/webtest/frames/")

    // page.frame
     let frame1 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1' })
     await frame1!.locator("[name='mytext1']").fill("amruta")

    // page.frameLocator
    // let frame1 = page.frameLocator("//frame[@src='frame_1.html']")
    // await frame1!.locator("[name='mytext1']").fill("amruta")

    // contentFrame
    //let frame1 = page.locator("//frame[@src='frame_1.html']").contentFrame()
    //await frame1!.locator("[name='mytext1']").fill("amruta")

})

test("multiple iframe", async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    let frame1 = page.locator("//frame[@src='frame_1.html']").contentFrame()
    await frame1!.locator("[name='mytext1']").fill("amruta")
    let frame2 = await page.frameLocator("//frame[@src='frame_2.html']")
    await frame2!.locator("[name='mytext2']").fill("amruta")
     let frame3 = await page.locator("//frame[@src='frame_3.html']").contentFrame()
    await frame3!.locator("[name='mytext3']").fill("amruta")
let frame4 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_4' })
     await frame4!.locator("[name='mytext4']").fill("amruta")
     let frame5 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_5' })
     await frame5!.locator("[name='mytext5']").fill("amruta")
      await page.waitForTimeout(2000)
})*/

test("nested iframe",async({page})=>{
     await page.goto("https://ui.vision/demo/webtest/frames/")
    let parentframe = page.frameLocator("//frame[@src='frame_3.html']")
    let innerframe = parentframe.locator("//iframe")
    await page.waitForTimeout(5000)
    let radiobtn = innerframe.locator("//span[text()='I am a human']/../../..//div[@class='AB7Lab Id5V1']")
    await radiobtn.click()
    await expect(radiobtn).toBeChecked()

})