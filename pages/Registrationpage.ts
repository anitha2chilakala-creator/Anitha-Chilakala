import {Page,Locator} from "@playwright/test"
class Register{
    page: Page;
    FirstName: Locator;
    LastName: Locator;
    Email: Locator;
    MaleRadio: Locator;
    FemaleRadio: Locator;
    OtherRadio: Locator;
    Mobile: Locator;
    Dob: Locator;
    Year: Locator;
    Month: Locator;
    Date: Locator;
    Subject: Locator;
    SportCB: Locator;
    ReadingCB: Locator;
    MusicCB: Locator;
    UploadFile: Locator;
    CurrentAddress: Locator;
    State: Locator;
    City: Locator;
    Submit: Locator;
    constructor(page:Page){
        this.page=page
        this.FirstName= page.locator("#firstName")
        this.LastName =page.locator("#lastName")
        this.Email=page.locator("#userEmail")
        this.MaleRadio=page.locator("#gender-radio-1")
        this.FemaleRadio=page.locator("#gender-radio-2")
        this.OtherRadio=page.locator("#gender-radio-3")
        this.Mobile=page.locator("#userNumber")
        this.Dob=page.locator("#dateOfBirthInput")
        this.Month = page.locator(".react-datepicker__month-select")
        this.Year = page.locator(".react-datepicker__year-select")
        this.Date=page.locator(".react-datepicker__day")
        this.Subject=page.locator("#subjectsInput")
        this.SportCB=page.locator("#hobbies-checkbox-1")
        this.ReadingCB=page.locator("#hobbies-checkbox-2")
        this.MusicCB=page.locator("#hobbies-checkbox-3")
        this.UploadFile=page.locator("#uploadPicture")
        this.CurrentAddress=page.locator("#currentAddress")
        this.State=page.locator("#state")
        this.City=page.locator("#city")
        this.Submit=page.locator("#submit")
    }
     async launchUrl(url: string) {
        await this.page.goto(url)
    }

    async enterdetails(name: string, lastname: string, email: string) {
        await this.FirstName.fill(name)
        await this.LastName.fill(lastname)
        await this.Email.fill(email)
    }

    async selectGender(gender: string) {
        if (gender === "Male") {
            await this.MaleRadio.click()
        }
        else if (gender === "Female") {
            await this.FemaleRadio.click()
        }
        else if (gender === "Others") {
            await this.OtherRadio.click()
        }
    }

    async enterPhoneNumber(mobile: string) {
        await this.Mobile.fill(mobile)
    }

    async selectDate(year: string, month: string) {
        await this.Dob.click()
        await this.Year.selectOption({ label: year })
        await this.Month.selectOption({ label: month })
        await this.Date.first().click()
    }
    async selectSubject(subject: string) {
    await this.Subject.fill(subject)
     await this.page.locator('.subjects-auto-complete__menu')
    .waitFor({ state: 'visible' });

  await this.Subject.press('Enter');
    }
    
    async selectHobbies(hobbies: string[]) {
    for (const hobby of hobbies)
    {
        if (hobby === "Sports") {
        await this.SportCB.click()
        }
        else if (hobby === "Reading")
        {
        await this.ReadingCB.click()
        }
        else if (hobby === "Music") {
        await this.MusicCB.click()
        }
    }
    }
    async file(file: string) {
    await this.UploadFile.setInputFiles(file)
    }

    async enterCurrentAddress(address: string) {
    await this.CurrentAddress.fill(address)
    }

    async selectStateandCity(state: string, city : string){
        await this.State.click()
        await this.page.getByText(state).click()
        await this.City.click()
        await this.page.getByText(city).click()

    }

    async submitform(){
        await this.Submit.click()
    }
}

export default Register
