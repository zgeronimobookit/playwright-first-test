import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

test('has title', async ({ page }) => {
  await page.goto(process.env.WAVEURL as string, { waitUntil: 'load' });
    await page.click("button[data-pc-name='button']");
    await page.fill('input[name="loginfmt"]', process.env.VALID_EMAIL as string);
    await page.click('input[value="Next"]');
    await page.fill('input[name="passwd"]', process.env.VALID_PASSWORD as string);
    await page.click('input[value="Sign in"]');
    await page.click("//input[@id='idBtn_Back' and @value='No']")
    await page.locator("//span[normalize-space(text())='Bespoke cruises']").click();
      await page.locator("(//span[normalize-space(text())='Action']/following::input)[2]").fill("Test Bespoke");
});



