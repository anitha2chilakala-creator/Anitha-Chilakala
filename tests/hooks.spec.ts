import { test } from "@playwright/test"

test.beforeAll(async () => {
    console.log(" database connectivity-->beforeall")
})

test.beforeEach(async () => {
    console.log("navigating and login-->beforeeach")
})

test.afterEach(async () => {
    console.log("closing the browser and logout--aftereach")
})

test.afterAll(async () => {
    console.log("closing database connection-->afterall")
})

test("test1", async () => {
    console.log("add the employee")
})

test("test2", async () => {
    console.log("edit the employee")
})

test("test3", async () => {
    console.log("delete the employee")
})