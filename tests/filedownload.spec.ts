import {expect, test} from "@playwright/test"
import path from "path"
import fs from "fs"

test.only("file download", async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("i am downloading a file")
    //change the filename
    await page.locator("#fileName").fill("Anitha.txt")

    let[downloadfile]= await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()
    ])

    console.log(await downloadfile.path());// temp location
    console.log(downloadfile.suggestedFilename());// filename of the site

    
 /*   //store file in the folder
    let downloadfolder= "D:/Playwright/download"
    let file= downloadfile.suggestedFilename()
    downloadfile.saveAs(path.join(downloadfolder,file))*/

    //stor file in local system folder
     let downloadfolder= "C:/Users/kasir/OneDrive/Desktop"
    let file= downloadfile.suggestedFilename()
    downloadfile.saveAs(path.join(downloadfolder,file))

    //to read the data
    let filename= path.join(downloadfolder,file)
    //fs is nodes's build in file system module
    let data = fs.readFileSync(filename,'utf-8')
    //return the content as normal text
    await expect(data).toContain("i am downloading a file")
})