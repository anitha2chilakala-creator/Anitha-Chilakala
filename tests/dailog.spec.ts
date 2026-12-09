import { test ,expect} from "@playwright/test"
test.only("dialogwithpage.on", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    page.once('dialog',(dialog)=>{
        console.log(dialog.type())
        console.log(dialog.message())

        if(dialog.type()==="alert"){
            expect(dialog.message()).toContain("I am an alert box!")
            dialog.accept()
        }
        else if(dialog.type()==="confirm"){
            expect(dialog.message()).toContain("Press a button!")
            dialog.accept()
            //dialog.dismiss()
        }
        else if(dialog.type()==="prompt"){
            expect(dialog.message()).toContain("Please enter your name:")
            expect(dialog.defaultValue()).toContain("Harry Potter")
            dialog.accept("amruta")
        }
    })

    //simple alert
    await page.locator("#alertBtn").click()

    //confirm alert
    await page.locator("#confirmBtn").click()
    expect(page.locator("#demo")).toHaveText("You pressed Cancel!")

    //prompt alert
    await page.locator("#promptBtn").click()
    expect(page.locator("#demo")).toHaveText("User cancelled the prompt.")
})


test.only("dialogwithpage.once", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    page.on('dialog',(dialog)=>{
        console.log(dialog.type())
        console.log(dialog.message())

        if(dialog.type()==="alert"){
            expect(dialog.message()).toContain("I am an alert box!")
            dialog.accept()
        }
        else if(dialog.type()==="confirm"){
            expect(dialog.message()).toContain("Press a button!")
            dialog.accept()
            //dialog.dismiss()
        }
        else if(dialog.type()==="prompt"){
            expect(dialog.message()).toContain("Please enter your name:")
            expect(dialog.defaultValue()).toContain("Harry Potter")
            dialog.accept("amruta")
        }
    })

    //simple alert
    await page.locator("#alertBtn").click()

    //confirm alert
    await page.locator("#confirmBtn").click()
    expect(page.locator("#demo")).toHaveText("You pressed OK!")

    //prompt alert
    await page.locator("#promptBtn").click()
    expect(page.locator("#demo")).toHaveText("Hello amruta! How are you today?")
})


