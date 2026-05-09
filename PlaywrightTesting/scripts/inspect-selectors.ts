import { chromium } from "playwright";
import { Config } from "../src/utils/config";

/**
 * Inspect script to find correct CSS selectors on booking form
 * Run: npx ts-node scripts/inspect-selectors.ts
 */
async function inspectSelectors() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    console.log("🔍 Inspecting page selectors...\n");

    // Navigate to login page
    console.log(
      `📍 Navigating to login: ${Config.BASE_URL}${Config.LOGIN_PAGE}`,
    );
    await page.goto(`${Config.BASE_URL}${Config.LOGIN_PAGE}`);
    await page.waitForLoadState("networkidle");

    // Login
    const userEmail = Config.getUserEmail();
    const userPassword = Config.getUserPassword();

    console.log(`🔐 Logging in as ${userEmail}...`);
    await page.fill('input[placeholder="you@example.com"]', userEmail);
    await page.fill('input[placeholder="Enter your password"]', userPassword);
    await page.click('button:has-text("Sign In")');
    await page.waitForURL(/.*dashboard.*/, { timeout: 10000 });
    console.log("✅ Logged in successfully\n");

    // Navigate to booking page
    console.log(
      `📍 Navigating to booking: ${Config.BASE_URL}${Config.BOOKING_PAGE}`,
    );
    await page.goto(`${Config.BASE_URL}${Config.BOOKING_PAGE}`);
    await page.waitForLoadState("networkidle");

    // Get page HTML and extract form elements
    const html = await page.content();

    // Find all input fields
    console.log("\n📝 FORM INPUTS:");
    const inputs = await page.locator("input").all();
    for (let i = 0; i < inputs.length; i++) {
      const input = inputs[i];
      const name = await input.getAttribute("name");
      const id = await input.getAttribute("id");
      const type = await input.getAttribute("type");
      const placeholder = await input.getAttribute("placeholder");
      console.log(
        `  [${i}] <input type="${type}" name="${name}" id="${id}" placeholder="${placeholder}" />`,
      );
    }

    // Find all select fields
    console.log("\n📋 SELECT FIELDS:");
    const selects = await page.locator("select").all();
    for (let i = 0; i < selects.length; i++) {
      const select = selects[i];
      const name = await select.getAttribute("name");
      const id = await select.getAttribute("id");
      console.log(`  [${i}] <select name="${name}" id="${id}">`);
      const options = await select.locator("option").all();
      for (const option of options) {
        const value = await option.getAttribute("value");
        const text = await option.textContent();
        console.log(`      - value="${value}": ${text}`);
      }
    }

    // Find all buttons
    console.log("\n🔘 BUTTONS:");
    const buttons = await page.locator("button").all();
    for (let i = 0; i < buttons.length; i++) {
      const button = buttons[i];
      const text = await button.textContent();
      const id = await button.getAttribute("id");
      const className = await button.getAttribute("class");
      console.log(
        `  [${i}] <button id="${id}" class="${className}">${text}</button>`,
      );
    }

    // Find all form labels
    console.log("\n📌 LABELS:");
    const labels = await page.locator("label").all();
    for (let i = 0; i < labels.length; i++) {
      const label = labels[i];
      const text = await label.textContent();
      const htmlFor = await label.getAttribute("for");
      console.log(`  [${i}] <label for="${htmlFor}">${text}</label>`);
    }

    // Find tabs
    console.log("\n📑 TABS/NAVIGATION:");
    const tabs = await page
      .locator("[role='tab'], .tab, .nav-item, button[aria-selected]")
      .all();
    for (let i = 0; i < tabs.length; i++) {
      const tab = tabs[i];
      const text = await tab.textContent();
      const ariaSelected = await tab.getAttribute("aria-selected");
      console.log(`  [${i}] ${text} (aria-selected: ${ariaSelected})`);
    }

    // Find error messages
    console.log("\n⚠️ ERROR/MESSAGE ELEMENTS:");
    const errorElements = await page
      .locator(".error, .error-message, .alert, .warning, [role='alert']")
      .all();
    for (let i = 0; i < errorElements.length; i++) {
      const elem = errorElements[i];
      const text = await elem.textContent();
      const className = await elem.getAttribute("class");
      console.log(`  [${i}] <div class="${className}">${text}</div>`);
    }

    // Save HTML to file for manual inspection
    const fs = require("fs");
    fs.writeFileSync("./test-results/page-inspection.html", html);
    console.log(
      "\n✅ Full page HTML saved to test-results/page-inspection.html",
    );

    console.log("\n✅ Inspection complete!");
  } catch (error) {
    console.error("❌ Error during inspection:", error);
  } finally {
    await browser.close();
  }
}

inspectSelectors();
