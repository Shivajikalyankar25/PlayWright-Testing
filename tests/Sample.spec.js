import { test, expect } from '@playwright/test';

test('Visit Example.com and check title', async ({ page }) => {
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle('Google');
});

test('Verify My Name', async ({ page }) => {
 // await page.goto('https://www.google.com');
   expect('Shivaji').toContain('Shivaji');
});

test('Verify Number', async ({ page }) => {
 // await page.goto('https://www.google.com');
    expect(101).toBe(100);
});