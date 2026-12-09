import {expect, test} from "@playwright/test"
import path from "path"

test("fileupload", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/ ")
      await page.waitForTimeout(3000)
   await page.locator("#singleFileInput").setInputFiles("C:/Users/Qsp/Documents/playwright/html.pdf")
   await page.locator("//button[text()='Upload Single File']").click()
     await page.waitForTimeout(3000)
   await expect(page.locator("#singleFileStatus")).toContainText("html.pdf")

  // multiple file
   await page.locator("#multipleFilesInput").setInputFiles([ "C:/Users/Qsp/Documents/playwright/dropdown.pdf",
     "C:/Users/Qsp/Documents/playwright/Frame.pdf" ])
   await page.locator("//button[text()='Upload Multiple Files']").click()
   await page.waitForTimeout(3000)
   await expect(page.locator("#multipleFilesStatus"))  .toHaveText(/dropdown\.pdf[\s\S]*Frame\.pdf/)

  //-----approch 2------------------

//single file
await page.locator("#singleFileInput").setInputFiles([
    path.join(__dirname,"../uploadfolder/commands.txt")
])

await page.locator("//button[text()='Upload Single File']").click()
await page.waitForTimeout(3000)

await expect(page.locator("#singleFileStatus")).toContainText("commands.txt")

//multiple file

await page.locator("#multipleFilesInput").setInputFiles([
    path.join(__dirname,"../uploadfolder/commands.txt"),
    path.join(__dirname,"../uploadfolder/demo.txt")
])

await page.locator("//button[text()='Upload Multiple Files']").click()

await page.waitForTimeout(3000)

await expect(page.locator("#multipleFilesStatus"))
    .toHaveText(/commands\.txt[\s\S]*demo\.txt/)


//remove the file

await page.locator("#multipleFilesInput").setInputFiles([])

await page.locator("//button[text()='Upload Multiple Files']").click()

await expect(page.locator("#multipleFilesStatus"))
    .toHaveText("No files selected.")

})