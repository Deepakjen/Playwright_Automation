import {test, expect} from '@playwright/test';


test('end to end automation', async({ page }) => {

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await page.getByRole('textbox', { name: 'username:' }).fill("rahulshettyacademy");
    await page.getByRole('textbox', { name: 'password:' }).fill('Learning@830$3mK2');
    await page.getByLabel('Admin').click();
    await page.getByLabel('I Agree to the ').click();
    await page.getByRole('button').click();
    await page.locator(".card-body").filter({ hasText: "Blackberry" });
    await page.locator(".card-footer").last().getByRole("button", {name:"Add"}).click();
    await page.getByText("Checkout").click();
    const product = await page.getByText("Blackberry").textContent();
    console.log(product);
    await page.getByRole('button', {name: 'Checkout' }).click();
    // await page.locator("//input[@id='country']").click();
    // await page.locator("//input[@id='country']").fill("Ind");
    // await page.getByText("India").click();
    await page.getByRole('textbox', { name: 'Please choose your delivery' }).click();
    
    await page.getByRole('textbox', { name: 'Please choose your delivery' }).pressSequentially('I');
    
    await page.getByText('India').click();
    await page.getByText("  I agree with the ").click();
    await page.getByRole('button', {name: 'Purchase'}).click();
    const message = await page.getByText("Success! Thank you! Your order will be delivered in next few weeks :-)").textContent();
    console.log(message);

});