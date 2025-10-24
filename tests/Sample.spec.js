import { test, expect } from '@playwright/test';

test('Visit Example.com and check title', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  //await page.pause();
  await page.locator('//input[@id="user-name"]').click();
  await page.locator('//input[@id="user-name"]').fill('standard_user');
  await page.locator('//input[@id="password"]').click();
  await page.locator('//input[@id="password"]').fill('secret_sauce');
  await expect(page.locator('//input[@id="login-button"]')).toBeVisible();
  await page.locator('//input[@id="login-button"]').click();
  page.close();

});
