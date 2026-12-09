import {test} from "@playwright/test"
import exceljs from "exceljs"
import path from "path"

test.only("writetoexcel",async()=>{
    let book= new exceljs.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"..//testdata/Testdata.xlsx"))
    let sheet=book.getWorksheet("sheet1")
    if(!sheet){
        sheet= book.addWorksheet("sheet1")
    }
    sheet.getRow(1).getCell(1).value="playwright"
    await book.xlsx.writeFile(path.join(__dirname,"..//testdata/Testdata.xlsx"))
})

test.only("write data back to excel from application", async ({ page }) => {

    let book = new exceljs.Workbook()
   await book.xlsx.readFile(path.join(__dirname,"..//testdata/Testdata.xlsx"))
    let sheet = book.getWorksheet("sheet2")
    if (!sheet) {
        sheet = book.addWorksheet("sheet2")
    }

    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("books")
    await page.locator("//div[@role='row']").first().waitFor()

    let data = await page.locator("//div[@role='row']").allTextContents()

    for (let i = 0; i <= data.length; i++) {
        sheet!.getRow(i + 1).getCell(1).value = data[i]
    }

    await book.xlsx.writeFile(path.join(__dirname,"..//testdata/Testdata.xlsx"))
    

})