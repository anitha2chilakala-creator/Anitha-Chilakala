import { expect, test } from "@playwright/test"

test("click", async ({ page }) => {

  /*  await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")

     await page.locator("#btn").click()

    await expect(page.locator(".text-green-600")).toContainText("You selected");*/

    await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")

    //await page.locator("#btn_a").click({button:'right', clickCount:2, delay:1000})

    //await page.locator("//div[text()='Yes']").click()

    let box = await page.locator("#btn_a").boundingBox()

    await page.mouse.click(
        box!.x + box!.width / 2,
        box!.y + box!.height / 2,
        { button: "right" }
    )

    await page.locator("//div[text()='Yes']").click()
    console.log(box);
    

})

test.only("doubleclick", async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
    await page.waitForTimeout(2000)
    await page.locator("#btn_a").dblclick()
    //await page.locator("#btn_a").click({clickCount:2})
    let box = await page.locator("#btn_a").boundingBox()
   /* await page.mouse.click(
        box!.x + box!.width / 2,
        box!.y + box!.height / 2,
        { clickCount : 2 }
    )*/
    await page.mouse.dblclick(
        box!.x + box!.width / 2,
        box!.y + box!.height / 2,
    )

    await expect(page.locator(".text-green-600")).toContainText("You selected ")

})

test.only("click and hold", async({page}) => {
    await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
    // await page.locator("#circle").hover()
    let circle = await page.locator("#circle").boundingBox()
    await page.mouse.move(circle!.x+circle!.width/2, circle!.y+circle!.height/2)
    await page.mouse.down()
    await page.waitForTimeout(2000)
    await page.mouse.up()
    await page.waitForTimeout(2000)
})