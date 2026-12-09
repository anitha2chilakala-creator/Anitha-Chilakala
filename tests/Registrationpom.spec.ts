import { test } from "@playwright/test";
import Register from "../pages/Registrationpage";
import data from "../testData/storeData.json";

/*test("Registration Form Using POM and JSON", async ({ page }) => {
    const regp = new Register(page);
    await regp.launchUrl(data.url);
    await regp.enterdetails(
        data.Name,
        data.Lastname,
        data.Email
    )
    await regp.selectGender(data.Gender[1])
    await regp.enterPhoneNumber(data.Mobile)
    const dob = data.DOB.split(" ")
    await regp.selectDate(
        dob[2],   
        dob[1]    
    )
    await regp.selectSubject(data.Subjects)
    await regp.selectHobbies(data.Hobbies)
    await regp.file(data.Picture)
    await regp.enterCurrentAddress(
        data.CurrentAddress
    )
    await regp.selectStateandCity(
        data.Stateandcity,
        data.city
    )
    await regp.submitform();
})*/

for (const user of data) {

    test(`Registration for ${user.Name}`, async ({ page }) => {
        const reg = new Register(page)
        await reg.launchUrl(user.url)
        await reg.enterdetails(
            user.Name,
            user.Lastname,
            user.Email
        )
        await reg.selectGender(user.Gender)
        await reg.enterPhoneNumber(user.Mobile)
        let dob = user.DOB.split(" ")
        await reg.selectDate(
            dob[2], 
            dob[1]  
        )
        await reg.selectSubject(user.Subjects)
        await reg.selectHobbies(user.Hobbies)
        await reg.file(user.Picture)
        await reg.enterCurrentAddress(
            user.CurrentAddress
        )
        await reg.selectStateandCity(
            user.Stateandcity,
            user.city
        )
        await page.waitForTimeout(5000)  
        await reg.submitform()
    })

}