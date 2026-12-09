import { expect, test } from "@playwright/test"

test("drag and drop", async({page})=>{

    // using drag to
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2 N")
    let source  = await page.locator("//div[text()='Mobile Charger']")
    let target = await page.locator("//div[text()='Mobile Accessories']/parent::div")
    await source.dragTo(target)
    await page.waitForTimeout(2000)

    //using hover, down and up
    await page.locator("//div[text()='Laptop Charger']").hover()
    await page.mouse.down()
    await page.locator("//div[text()='Laptop Accessories']/parent::div").hover()
    await page.mouse.up()
    await page.waitForTimeout(2000)

    //using move up and down
    await page.locator("//div[text()='Mobile Cover']").hover()
    await page.mouse.down()
    let newtarget= await page.locator("//div[text()='Mobile Accessories']/parent::div").boundingBox()

    await page.mouse.move(
        newtarget!.x + newtarget!.width / 2,
        newtarget!.y + newtarget!.height / 2,

    )
    await page.mouse.up()
    await page.waitForTimeout(2000)
})

test.only("scrolling", async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
    //mouse.wheel
    await page.mouse.wheel(0,1000)
    await page.waitForTimeout(5000)
    await page.mouse.wheel(0,-500)
    await page.waitForTimeout(2000)

    //scrollintoview if needed
    await page.goto("https://doodles.google/")
    await page.locator("#monthDropdown").scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

})