import test from "@playwright/test";

test("PVR Cinemas booking flow", async ({ page }) => {
  // 1. Launch the browser and open the site
  await page.goto("https://www.pvrcinemas.com/");

  //Wait for the page to load completely
  await page.waitForTimeout(8000);
  
  await page.locator("//h6[text()='Chennai']").first().click();
  await page.waitForTimeout(8000);
    // 2. Click on the "Book Now" button for a specific movie
  await page.locator("(//span[text()='SPIDERMAN BRAND NEW DA...'])[1]").first().click();

  await page.waitForTimeout(8000);

  // 3. Select a date for the movie //h5[text()='08']
  await page.locator("//h5[text()='10']").first().click();
  await page.waitForTimeout(8000);

 //4. Select a time for the movie
    await page.locator("//h5[text()='12:30 PM']//parent::div").first().click();
await page.waitForTimeout(8000);

// 5. Accept the terms and conditions
const acceptButton = page.locator("//button[text()='Accept']");

if (await acceptButton.isVisible()) {
  await acceptButton.click();
  console.log("Clicked on Accept button");
  await page.waitForTimeout(8000);
} else {
  console.log("Accept button is not visible, skipping click");
}

//6. Select the number of tickets
await page.locator("//span[@id='PE.PRIME|D:5']").first().click();
await page.locator("//span[@id='PE.PRIME|D:6']").first().click();

//7. Click on the "Proceed" button
await page.locator("//button[@class='sc-bbbBoY kbsOBB btn-proceeded']").first().click();
await page.waitForTimeout(8000);

});