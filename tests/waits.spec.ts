//file:///d%3A/Playwright/tests/register.html
import { expect, test} from "@playwright/test"

/*test.use({
    actionTimeout:50000
})
test("Absoulte xpath", async({page})=>{

    page.setDefaultTimeout(2000) 
    await page.goto("file:///d%3A/Playwright/tests/register.html")
    await page.locator('xpath=/html/body/form/input[1]').fill("Anitha")
    await page.locator('xpath=/html/body/form/input[2]').fill("CH")
    await page.locator('xpath=/html/body/form/input[3]').fill("Anitha.ch@gmail.com")
    await page.locator('xpath=/html/body/form/input[4]').click({timeout:2000})
    await page.locator('xpath=/html/body/form/input[6]').check
    await page.waitForTimeout(4000)


})
test("xpathByAttribute", async ({page}) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//input[@name='username']").fill("Admin")
    await page.locator("//input[@name='password']").fill("admin123")
    await page.locator("//button[@type='submit']").click()
    await page.waitForTimeout(2000)
})

test("xpathByText", async ({page}) => {
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("[aria-label='Password']").fill("secret_sauce")
    await page.locator(".submit-button").click()
    await page.locator("//div[text()='Sauce Labs Backpack']").click()
    await page.waitForTimeout(2000)
})

test("xpathbycontains",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("//input[contains(@role,'searchbox')]").fill("iphone")
    await page.locator("//input[contains(@id,'nav')]").click()
    await page.locator("//span[@class='a-truncate-full a-offscreen'][contains(text(),'Works with AirPods; Ultramarine')]").first().click()
    await page.waitForTimeout(2000)
})

test("xpathmultipleattrubute",async({page})=>{
    await page.goto("https://en.wikipedia.org/wiki/Main_Page")
    await page.locator("//input[@name='search' and @id='searchInput']").fill("Anitha")
    await page.waitForTimeout(2000)
})

test("navigatetoyoutube",async({page})=>{
    await page.goto("https://www.youtube.com/")
    let path = page.locator("//*[@name='search_query']")
    await path.click()
    await path.fill('melody telugu songs')
    await page.locator("//*[@title='Search']").click()
    await page.locator("//a[@id='video-title' and contains(@title ,'The Magic of Sirivennela Seetharama Sastry')]").click()
    await page.waitForTimeout(6000)
})

test("asurrondings", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/gift-cards")
    await page.locator("//a[text()='$25 Virtual Gift Card']/../..//input[@value='Add to cart']").click()
    await page.waitForTimeout(3000)
})


test("elementbasedwait", async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    //await page.locator("//div[@role='row']", {hasText:'s for woman'}).waitFor()
    //await page.locator("//div[@role='row']").first().waitFor({timeout:2000})
    // await page.locator("//div[@role='row']").first().waitFor({state:'visible'})
    await page.waitForSelector("//div[@role='row']")
    let alltext:string[] = await page.locator("//div[@role='row']").allInnerTexts()
    console.log(alltext)
})*/

test("pagebasedwait-waitfornavigation", async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/login")
    await page.locator("#username").fill("tomsmith")
    await page.locator("#password").fill("SuperSecretPassword!")
    
    await Promise.all([
        page.waitForNavigation(),
        page.locator("[type='submit']").click()
    ])

    await expect(page).toHaveURL(/secure/)
})

test("pagebasedwait-waitforloadstate", async ({page}) => {
    await page.goto("https://www.amazon.in/")
    await page.locator("#nav-cart-count").click()

    // await page.waitForLoadState('domcontentloaded')
    // await page.waitForLoadState('load')
    await page.waitForLoadState('networkidle')

    await expect(page).toHaveURL(/cart/)
})

test("pagebasedwait for event" ,async({page})=>{
 await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
 await page.locator("#writeArea").fill("wanted to download")
let [downloadfile]=await Promise.all([
    page.waitForEvent('download'),
    page.locator("#downloadButton").click()
])
console.log(await downloadfile.path());

})

test("customwait", async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.waitForTimeout(2000)
    await page.locator("//button[text()='Continue shopping']").click()
    await page.locator("#nav-cart-count").click()

    await page.waitForFunction(()=>{
        return document.readyState==='complete' // this will check in the dom
    })

    await expect(page).toHaveURL(/cart/)
})

test.only("customwait2", async({page})=>{
    await page.goto("https://www.amazon.in/")
 //await page.locator("//button[text()='Continue shopping']").click()
    await page.locator("input#twotabsearchtextbox").fill("shoes")

    await page.waitForFunction(()=>{
        let ele = document.querySelectorAll(".s-suggestion-container")
        ele.length>1
    })

    let alltext:string[] = await page.locator("//div[@role='row']").allInnerTexts()
    console.log(alltext)
})