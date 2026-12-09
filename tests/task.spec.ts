
import { test} from "@playwright/test"
test("asurrondings", async({page})=>{
    await page.goto("https://www.easemytrip.us/")
    await page.locator("//*[@alt='calender']").first().click()
    await page.locator("//div[@class='calendar-month ng-star-inserted']//div[text()=' October 2026 ']/..//span[text()='27'] ").click()
    await page.waitForTimeout(5000)   

})


test("xpathByStarts-with", async ({ page }) => {
  await page.goto("https://www.amazon.in/");

  await page.locator("//input[starts-with(@placeholder,'Search')]").fill("iphone");

  await page.locator("//input[starts-with(@id,'nav')]").click();

  await page
    .locator("//span[starts-with(text(),'iPhone 16 128 GB: 5G Mobile Phone with Camera Control')]")
    .first()
    .click();

  await page.waitForTimeout(2000);
});

test.only("xpathByIndex", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");

  // await page.locator("(//input[@value='Add to cart'])[4]").click()
  // await page.locator("(//input[@value='Add to cart'])[last()]").click()
  // await page.locator("(//input[@value='Add to cart'])[position()=1]").click()
  await page.locator("(//a[normalize-space(text())='Books'])[1]").click();

  await page.waitForTimeout(3000);
});