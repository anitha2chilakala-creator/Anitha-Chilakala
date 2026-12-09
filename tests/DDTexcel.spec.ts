import {test} from "@playwright/test"
import exceljs from "exceljs"
import path from "path"

/*test("Single data", async()=>{
    let book = new exceljs.Workbook()
    await book.xlsx.readFile(path.join(__dirname, "../testData/Testdata.xlsx"))c
    let sheet = book.getWorksheet("single data")
    let data = sheet!.getRow(2).getCell(1).toString()
    let data1 = sheet!.getRow(2).getCell(2).toString()
    let data2 = sheet!.getRow(2).getCell(3).toString()
    console.log(data);
    console.log(data1);
    console.log(data2);
        
})

test("single data with login", async ({ page }) => {
     let book = new exceljs.Workbook()
     await book.xlsx.readFile(path.join(__dirname, "../testData/Testdata.xlsx"))c
    let sheet = book.getWorksheet("single data")
    let data = sheet!.getRow(2).getCell(1).toString()
    let data1 = sheet!.getRow(2).getCell(2).toString()
    let data2 = sheet!.getRow(2).getCell(3).toString()
    await page.goto(data)
    await page.locator("#user-name").fill(data1)
    await page.locator("#password").fill(data2)
    await page.locator("#login-button").click()
})


test.describe("mutipledata", () => {

    const rowcount = 4

    for (let row = 2; row <= rowcount; row++) {

        test.only(`mutiple data ${row}`, async () => {

            let book = new exceljs.Workbook()

            await book.xlsx.readFile(
    path.join(__dirname, "../testData/Testdata.xlsx")
            )

            let sheet = book.getWorksheet("Multiple data")

            for (
                let column = 1;
                column <= sheet!.actualColumnCount;
                column++
            ) {
                let data = sheet!.getRow(row).getCell(column).toString()

                console.log(data)
            }
        })
    }
})*/

test.describe("mutipledata", () => {

    const rowcount = 4

    for (let row = 2; row <= rowcount; row++) {

        test.only(`multiple data ${row}`, async ({ page }) => {

            let book = new exceljs.Workbook()

            await book.xlsx.readFile(
                path.join(__dirname, "../testData/Testdata.xlsx")
            )

            let sheet = book.getWorksheet("Multiple data")

            let url = sheet!.getRow(row).getCell(1).toString()
            let username = sheet!.getRow(row).getCell(2).toString()
            let password = sheet!.getRow(row).getCell(3).toString()

            await page.goto(url)

            await page.locator("#user-name").fill(username)

            await page.locator("#password").fill(password)

            await page.locator("#login-button").click()

        })
    }
})