import { test, expect } from 'playwright/test';

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';

const USER_EMAIL    = 'deepak.jena.sdet@gmail.com';
const USER_PASSWORD = 'Deepak@007';

test.describe.configure({ mode: 'serial' });

async function loginAndGoToBooking(page){

    await page.goto(`${BASE_URL}/login`);

    //Fill email field (locate by placeholder you@email.com)
    await page.getByPlaceholder("you@email.com").fill(USER_EMAIL);

    //Fill password field (locate by label Password)
    await page.getByLabel("password").fill(USER_PASSWORD);

    //Click the login button (locate by id #login-btn)
    await page.locator("#login-btn").click();

    //Assert: link with text Browse Events → is visible (confirms login success)
    await expect(page.getByText("Browse Events →")).toBeVisible();

}

test('Test 1 — Single ticket booking is eligible for refund', async({ page }) => {

    //Step 1 — Login
    //Call your login helper;
    await loginAndGoToBooking(page);

    //Step 2 — Book first event with 1 ticket (default)
    //Navigate to /events
    await page.goto(`${BASE_URL}/events`);

    //Click Book Now on the very first event card (locate data-testid="event-card" → first → data-testid="book-now-btn")
    await page.locator("//a[@data-testid='book-now-btn']").first().click();

    //Fill Full Name, Email (your email), Phone
    await page.getByPlaceholder('Your full name').fill("kajal")
    await page.getByPlaceholder('you@email.com').fill("abc@gmail.com");
    await page.getByPlaceholder('+91 98765 43210').fill("7777777777");

    //Click confirm button (.confirm-booking-btn)
    await page.getByRole('button', {name: 'Confirm Booking'}).click();

    //Step 3 — Navigate to booking detail
    //Click View My Bookings link
    await page.goto(`${BASE_URL}/bookings`);

    //Assert URL is /bookings
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);

    //Click the first View Details link
    await page.getByRole('button', { name: 'View Details'}).first().click();

    //Assert: text Booking Information is visible on the page
    await page.getByText('Booking Information').textContent();

    //Step 4 — Validate booking ref
    //Read booking ref from page
    const bookingRef = await page.locator('span.font-mono.font-bold.text-indigo-600').first().textContent();

    //Read event title from h1
    const eventTitle = await page.getByRole('heading').first().textContent();

    //Assert validation : "first character of booking ref equals first character of event title"
    await expect( bookingRef[0] ).toBe( eventTitle[0] );

    //Step 5 — Check refund eligibility
    //Click the Check Refund Eligibility button
    await page.getByRole('button', { name: 'Check eligibility for refund?'}).click();

    //Assert: spinner element (#refund-spinner) is immediately visible
    await expect(page.locator('#refund-spinner')).toBeVisible();

    //Assert: spinner is no longer visible within 6 seconds
    //await expect(page.getByTestId('refund-result')).toBeVisible();
    await expect(page.locator('#refund-spinner')).toBeHidden();

    //Step 6 — Validate result
    //Locate result element by id #refund-result
    await page.getByTestId('refund-result').textContent();

    //Assert it is visible
    await expect(page.getByTestId('refund-result')).toBeVisible();

    //Assert it contains text Eligible for refund
    await expect(page.getByTestId('refund-result')).toContainText('Eligible for refund.');

    //Assert it contains text Single-ticket bookings qualify for a full refund
    await expect(page.getByTestId('refund-result')).toContainText(' Single-ticket bookings qualify for a full refund.');

});


test.only('Test 2 — Group ticket booking is NOT eligible for refund', async({ page }) => {

    //Steps 1–2 — Same as Test 1, except after navigating to the event detail page, 
    // click the + button twice to increase quantity to 3 before filling the form
    //Step 1 — Login
    //Call your login helper;
    await loginAndGoToBooking(page);

    //Step 2 — Book first event with 1 ticket (default)
    //Navigate to /events
    await page.goto(`${BASE_URL}/events`);

    //Click Book Now on the very first event card (locate data-testid="event-card" → first → data-testid="book-now-btn")
    await page.locator("//a[@data-testid='book-now-btn']").first().click();

    //Locate the increment button with button:has-text("+") and click it twice
    await page.getByRole('button').getByText('+').click({ clickCount: 2 });

    //Step 3 — Navigate to booking detail
    //Click View My Bookings link
    await page.goto(`${BASE_URL}/bookings`);

    //Assert URL is /bookings
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);

    //Click the first View Details link
    await page.getByRole('button', { name: 'View Details'}).first().click();

    //Assert: text Booking Information is visible on the page
    await page.getByText('Booking Information').textContent();

    //Step 4 — Validate booking ref
    //Read booking ref from page
    const bookingRef = await page.locator('span.font-mono.font-bold.text-indigo-600').first().textContent();

    //Read event title from h1
    const eventTitle = await page.getByRole('heading').first().textContent();

    //Assert validation : "first character of booking ref equals first character of event title"
    await expect( bookingRef[0] ).toBe( eventTitle[0] );

    //Step 5 — Check refund eligibility
    //Click the Check Refund Eligibility button
    await page.getByRole('button', { name: 'Check eligibility for refund?'}).click();

    //Assert: spinner element (#refund-spinner) is immediately visible
    await expect(page.locator('#refund-spinner')).toBeVisible();

    //Assert: spinner is no longer visible within 6 seconds
    //await expect(page.getByTestId('refund-result')).toBeVisible();
    await expect(page.locator('#refund-spinner')).toBeHidden();

    //Step 6 — Validate result (different assertions)
    //Assert result contains Not eligible for refund
    await expect(page.getByTestId('refund-result')).toContainText('Not eligible for refund.');
    
    //Assert result contains Group bookings (3 tickets) are non-refundable
    await expect(page.getByTestId('refund-result')).toContainText('Group bookings (3 tickets) are non-refundable.');

});