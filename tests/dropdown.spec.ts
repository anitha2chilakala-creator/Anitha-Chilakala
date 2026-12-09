
import { test, expect } from "@playwright/test"

test("standard dropdown", async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")

    let country = page.locator("#select3")
    let state = page.locator("#select5")
    let city = page.locator("//label[text()='City']/..//select")

    // value
    await country.selectOption({ value: "India" })

    // label
    // await state.selectOption({ label: "Assam" })

    // index
    // await city.selectOption({ index: 3 })

    // await page.waitForTimeout(2000)

    // fetch all options
    // await page.locator("#select3 option").first().waitFor({ state: "attached" })
    // let allvalue = await country.allTextContents()
    // console.log(allvalue)

    // fetch the value which is currently selected
    let selectedvalue = await country.inputValue()
    console.log(selectedvalue)

    // fetch any option
    let data = page.locator("#select3 option[value='United Kingdom']")
    console.log(await data.textContent())
})

test("multi-select dropdown", async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")

    let multiselectdp = page.locator("#select-multiple-native")

    // By value
    multiselectdp.selectOption([
        { value: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops' },
        { value: 'Mens Casual Premium Slim Fit T-Shirts ' },
        { value: 'Mens Cotton Jacket' }
    ])

    await page.waitForTimeout(2000)

    // By label
    // multiselectdp.selectOption([
    //     { label: "John Hardy Women's L..." },
    //     { label: 'Solid Gold Petite Mi...' }
    // ])

    // By index
    // multiselectdp.selectOption([
    //     { index: 1 },
    //     { index: 3 },
    //     { index: 2 }
    // ])

    // Deselect
    // multiselectdp.selectOption([
    //     { value: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops' },
    //     { value: 'Mens Casual Premium Slim Fit T-Shirts ' }
    // ])

    // Deselect all
    multiselectdp.selectOption([])
    await page.waitForTimeout(2000)
})

test("custom dropdown",async({page})=>{

    await page.goto("https://demoqa.com/select-menu ")
    await page.locator("#selectOne").click()
    await page.waitForTimeout(2000)
    await page.locator("//div[text()='Mr.']").click()
    await page.waitForTimeout(2000)
})

test.only("autosugesstion", async({page})=>{
    await page.goto("https://www.amazon.com")
    await page.locator("#twotabsearchtextbox").fill("shoe")
    let allsuggestion = await page.locator("//div[@role='row']").all()
    for(let suggestion of allsuggestion)
    {
        let text= await suggestion.textContent()
        if(text?.includes("s for women")){
            await suggestion.click();
        break;
        }
    }
})
