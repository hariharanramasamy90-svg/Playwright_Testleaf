import test from "@playwright/test";

test("Handleing Alert", async ({ page }) => {
  // 1. Launch the browser and open the site
  await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm");

  //Wait for the page to load completely
  await page.waitForTimeout(8000);  

  //Click Try IT button
  await page.locator("//button[text()='Try it']").click();

  await page.waitForTimeout(5000);

  await page.frameLocator("#iframeResult").locator("//button[text()='Try it']").click();

  // Handle the alert
  page.on("dialog", async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept(); // Accept the alert
  });
});
  


