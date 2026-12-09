import { Locator,expect,test } from "@playwright/test";
import loginpage from "../pages/loginpage"

import data from "../testData/login.json"
import dataenv from "dotenv"
dataenv.config({override: true})

test("login", async({page})=>{
    let lp =new loginpage(page)
    await page.goto(process.env.URL!)
    await lp.username.fill(process.env.USERNAME!)
    await lp.username.fill(process.env.PASSWORD!)
    await lp.loginButton.click()

})