import {test, expect} from '@playwright/test';

test('basic test', async ({ page }) => {

  await page.goto("https://rahulshettyacademy.com/loginpagePractise");
  await page.locator("input#username").type("rahulshettyacademy"),
  await page.locator('[type="password"]').fill("Deepak"),
  await page.locator('[type="submit"]').click();
  console.log(await page.locator('[style="display: none;"]').textContent());
  
});

test.only('playwright in bulit locators ', async ({ page })=> {
    
  await page.goto("https://rahulshettyacademy.com/angularpractice/");
  await page.getByRole('name').fill("Deepak");
});