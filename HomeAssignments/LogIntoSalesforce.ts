//Log in to Salesforce using the provided credentials and return the access token

const { chromium } = require("playwright");

(async () => {
  // Launch Chromium in non-headless mode
  const browser = await chromium.launch({ headless: false });

  // Create a new browser context
  const context = await browser.newContext();

  // Open a new page
  const page = await context.newPage();

  // Load the Salesforce login page
  await page.goto("https://login.salesforce.com/");

  // Enter your Salesforce credentials
  await page.fill("#username", "");
  await page.fill("#password", "");

  // Click the Login button
  await page.click("input[type='submit']");

  // Wait for 10 seconds
  await page.waitForTimeout(10000);

  // Print the page title and current URL
  console.log("Page Title:", await page.title());
  console.log("Current URL:", page.url());

  // Close the browser
  await browser.close();

})();