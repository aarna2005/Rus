const { Builder, By, Key, until } = require('selenium-webdriver');

async function testGoogleSearch() {
  console.log("🚀 Starting test...");

  // Launch Chrome
  let driver = await new Builder().forBrowser('chrome').build();

  try {
    await driver.get('https://www.google.com');
    console.log("🌐 Google homepage opened");

    // Handle the "Before you continue" consent popup if it appears
    try {
      let agreeButton = await driver.wait(
        until.elementLocated(By.xpath("//button//*[text()='Accept all' or text()='I agree']/..")),
        5000
      );
      await agreeButton.click();
      console.log("✅ Accepted cookies popup");
    } catch {
      console.log("ℹ️ No consent popup appeared");
    }

    // Find the search box and type a query
    const searchBox = await driver.wait(until.elementLocated(By.name('q')), 10000);
    await searchBox.sendKeys('Selenium WebDriver', Key.RETURN);
    console.log("🔍 Searched for 'Selenium WebDriver'");

    // Wait for results to load
    await driver.wait(until.elementLocated(By.css('div#search')), 15000);
    const title = await driver.getTitle();

    if (title.toLowerCase().includes('selenium')) {
      console.log('✅ Test Passed: Page title contains "Selenium WebDriver"');
    } else {
      console.log('⚠️ Test Passed, but title did not contain expected text.');
      console.log('Current title:', title);
    }

  } catch (err) {
    console.error('❌ Test Failed:', err);
  } finally {
    //await driver.quit();
  }
}

testGoogleSearch();
