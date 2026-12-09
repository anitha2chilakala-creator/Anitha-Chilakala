import { test, expect } from "@playwright/test"
import fs from "fs"

const path = "testdata/data.json"
let data = JSON.parse(fs.readFileSync(path, 'utf-8'))

test("single set data", async() => {
    console.log(data.url)
    console.log(data.username)
    console.log(data.password)
    console.log(data.assertion)
})

test.only("saucedemo login with single data", async({ page }) => {
    await page.goto(data.url)
    await page.locator("#user-name").fill(data.username)
    await page.locator("#password").fill(data.password)
    await page.locator("#login-button").click()
    await expect(page).toHaveURL(data.assertion)
})

for (const d of data) {

    test(`multiple set data ${d.id}`, async () => {
        console.log(d.url)
        console.log(d.username)
        console.log(d.password)
        console.log(d.assertion)
    })

}

for (const { url, username, password, assertion, id } of data) {

    test.only(`saucedemo login multiple set data ${id}`, async ({ page }) => {

        await page.goto(url)

        await page.locator("#user-name").fill(username)
        await page.locator("#password").fill(password)
        await page.locator("#login-button").click()

        await expect(page).toHaveURL(assertion)

    })

}

test.describe.only("login with valid and invalid set of data", () => {

  for (const { url, username, password, assertion, id } of data.valid) {
    test(`saucedemo login with valid set data ${id}`, async ({ page }) => {
      // test steps
    });
  }

  for (const { url, username, password, assertion, id } of data.invalid) {
    test(`saucedemo login with invalid set data ${id}`, async ({ page }) => {
      // test steps
    });
  }

})