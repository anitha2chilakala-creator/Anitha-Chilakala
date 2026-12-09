 /*testcase1
 1. Open the website https://automationexercise.com/products
 2. Hover over the first product
 3. Click the “Add to cart” button that appears in the overlay
 4. WAIT until the popup is visible
 5. Assertion: the popup text is “Your product has been added to cart.”*/

 import { test, expect } from "@playwright/test"

 test("testcase1", async({page})=>{
    await page.goto("https://automationexercise.com/products")
    await page.locator("//img[@alt='ecommerce website products']").first().hover()
    await page.locator("//a[@class='btn btn-default add-to-cart']").first().click()
    await expect(page.locator("//button[text()='Continue Shopping']")).toBeVisible();
    let expectedtext = await page.locator("//p[text()='Your product has been added to cart.']").innerText()
    expect(expectedtext).toBe("Your product has been added to cart.")
    
 })

 /*Test Case 2:
1. Open the website https://www.easemytrip.com
2. Click on the Departure date field
3. WAIT until the calendar is visible
4. Click on date feb 3*/
test("testcase2", async({page})=>{
    await page.goto("https://www.easemytrip.com")
    await page.locator("//*[text()='Departure Date']").click()
    await expect(page.locator("//*[@class='calendar-container secondcompstyle ng-star-inserted']")).toBeVisible()
   await page.locator("//*[text()='Departure Date']").click();
for (let i = 0; i < 12; i++) {
        const monthText = await page.locator("//div[@class='month-labels']").innerText();
        console.log(monthText);
        if (monthText.includes("February")) {
            const allDates = page.locator("//li[text()='3']");
            await allDates.nth(1).click(); // second 3 = February 3
            break;
        }
        await page.locator("#Nxtbtn").click();
 
    }

    
 })

 test.only("testcase3", async ({ page }) => {

    await page.goto("https://www.google.com")
    let searchbox = page.locator("textarea[name='q']")
    await searchbox.fill("play")
    let suggestion = page.locator("li[role='presentation']").filter({ hasText: /^playwright$/i })
    await expect(suggestion).toBeVisible()
    await suggestion.click()
    await expect(page).toHaveURL(/playwright/i)
})

