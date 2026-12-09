
import { test, expect } from "@playwright/test";

test("auto-retrying-assertion", async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/");

    // url
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
    // await expect(page).toHaveURL(/demowebshop/);

    // title
    await expect(page).toHaveTitle("Demo Web Shop");

    // toBeVisible
    let logo = page.locator("[alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();

    // toHaveValue
    let textfield = page.locator("input#small-searchterms");
    await textfield.fill("amruta playwright trainer");
    await expect(textfield).toHaveValue("amruta playwright trainer");

    // toContainText
    await expect(
        page.getByRole("link", { name: "Register" })
    ).toContainText("Register");

    // toHaveText
    await expect(
        page.getByRole("link", { name: "Register" })
    ).toHaveText("Register");

    // toHaveScreenshot
    await expect(page).toHaveScreenshot("demo.png");
})

test("non-retrying-assertions",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

    let urlofapp:string = await page.url()
    expect(urlofapp).toBe("https://demowebshop.tricentis.com/")

    let titleofapps:string = await page.title()
    expect(titleofapps).toBe("Demo Web Shop")

    let text:string=await page.locator("//a[.='Register']").innerText()
    expect(text).toBe("Register")

    expect (text).toMatch(/Regis/)
    expect (text).toContain("Regis")
    
    let countoflink:number =await page.locator("//a").count()
    expect(countoflink).toBeGreaterThan(10)

    let status=10
    expect(status).toBeTruthy()

    let name ="anitha"
    expect(name).toBeDefined()
})


test("negative assertion", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    await expect(page).not.toHaveURL("https://excalidraw.com/");

    let titleofapp: string = await page.title();
    expect(titleofapp).not.toBe("De Web Shop");
});

test.only("soft assertion", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    await expect.soft(page).toHaveURL("https://demowebshop.trentis.com/");

    //toBeVisible
    let logo = page.locator("[alt='Tricentis Do web Shop']");
    await expect.soft(logo).toBeVisible();

    await expect.soft(page).toHaveTitle("Demo Wehop");

    let text: string = await page.locator("//a[._='Register']").innerText();
    expect.soft(text).toBe("Register");
})

test.only("custom message", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");

    await expect(
        page,
        "page url is incorrect"
    ).toHaveURL("https://demowebshop.trentis.com/");

    let logo = page.locator("[alt='Tricentis Do Web Shop']");

    await expect(
        logo,
        "this logo is not visible on the page"
    ).toBeVisible();

    await expect(
        page,
        "page title is incorrect"
    ).toHaveTitle("Demo Wehop");
})