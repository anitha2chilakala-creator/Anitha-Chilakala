import { test, expect, Locator } from "@playwright/test"
import fs from "fs"

const path = "testdata/storeData.json"
let data = JSON.parse(fs.readFileSync(path, 'utf-8'))

test("Fill the form", async({page})=>{
    await page.goto(data.url)
    await page.locator("//*[@id='firstName']").fill(data.Name)
    await page.locator("//*[@id='lastName']").fill(data.Lastname)
    await page.locator("//*[@id='userEmail']").fill(data.Email)
    await page.locator("//*[@id='gender-radio-2']").click()
    await expect(page.locator("//*[@for='gender-radio-2']")).toContainText(data.Gender);
    await page.locator("//*[@id='userNumber']").fill(data.Mobile)
    await page.locator("//*[@id='dateOfBirthInput']").fill(data.DOB)
    await page.locator("#subjectsInput").fill(data.Subjects);
    await page.getByLabel(data.Hobbies).check();
    await page.locator("#uploadPicture").setInputFiles(data.Picture);
    await page.locator("#state").click();
    await page.locator("//div[text()='" + data.Stateandcity + "']").click();
    await page.locator("#city").click();
    await page.locator("//div[text()='" + data.city + "']").click();

    
 })

 

test("DemoQA Student Registration Form", async ({ page }) => {
  // Navigate to application
  await page.goto("https://demoqa.com/automation-practice-form");

  // Personal Details
  await page.locator("#firstName").fill(data.firstName);
  await page.locator("#lastName").fill(data.lastName);
  await page.locator("#userEmail").fill(data.email);
  await page.getByText(data.gender, { exact: true }).click();
  await page.locator("#userNumber").fill(data.mobile);

  // Date of Birth
  await page.locator("#dateOfBirthInput").click();
  await page
    .locator(".react-datepicker__month-select")
    .selectOption({ label: data.month });
  await page
    .locator(".react-datepicker__year-select")
    .selectOption(data.year);
  await page.getByText(data.day, { exact: true }).click();

  // Subjects
  await page.locator("#subjectsInput").fill(data.subject);
  await page.locator("#subjectsInput").press("Enter");

  // Hobbies
  await page.getByText(data.hobby, { exact: true }).click();

  // Upload Picture
  await page.locator("#uploadPicture").setInputFiles(data.picturePath);

  // Address
  await page.locator("#currentAddress").fill(data.address);

  // State and City
  await page.locator("#state").click();
  await page.getByText(data.state, { exact: true }).click();

  await page.locator("#city").click();
  await page.getByText(data.city, { exact: true }).click();

  // Submit Form
  await page.locator("#submit").click();

  // Validation
  await expect(
    page.locator("#example-modal-sizes-title-lg")
  ).toHaveText("Thanks for submitting the form");
});