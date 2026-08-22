import test from "@playwright/test";

test("Learn Locating strategy using Playwright locators",async({page})=>{
   
    await page.goto("https://leaftaps.com/opentaps/control/login")
    
    //Xpath - Playwright locator
    await page.locator("//input[@id='username']").fill("democsr")
    await page.locator("//input[@id='password']").fill("crmsfa")
    await page.getByRole('button', { name: 'Login' }).click();
})