import { test } from "@playwright/test"
import E2EPage from "../pages/E2EPage"

let e2e:E2EPage

test.beforeAll(async()=>{

    console.log("Database Connectivity")
})

test.beforeEach(async({page})=>{

    e2e = new E2EPage(page)

    await e2e.launchUrl("https://www.saucedemo.com/")

    await e2e.login(
        "standard_user",
        "secret_sauce"
    )
})

test.afterEach(async()=>{

    await e2e.logout()
})

test.afterAll(async()=>{

    console.log("Close Database Connectivity")
})

test("swaglab1",async()=>{

    await e2e.placeOrder(
        "Anitha",
        "Reddy",
        "500001"
    )
})

test("swaglab2",async()=>{

    await e2e.sortLowToHigh()
})