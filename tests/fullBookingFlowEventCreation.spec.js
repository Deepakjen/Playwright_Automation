import { test, expect } from '@playwright/test';
import { parse } from 'node:path';

test('Full E2E of Booking app', async({ page }) => {

    //Step 1 — Login
    //Navigate to /login
    await page.goto("https://eventhub.rahulshettyacademy.com");

    //Fill email field (locate by placeholder you@email.com)
    await page.getByPlaceholder("you@email.com").fill("deepak.jena.sdet@gmail.com");

    //Fill password field (locate by label Password)
    await page.getByLabel("password").fill("Deepak@007");

    //Click the login button (locate by id #login-btn)
    await page.locator("#login-btn").click();

    //Assert: link with text Browse Events → is visible (confirms login success)
    await expect(page.getByText("Browse Events →")).toBeVisible();

    // //Step 2 — Create a new event
    // //Navigate to /admin/events
    // await page.getByRole('button', { name: 'Admin'}).click();
    // await page.getByRole('link').filter({ hasText: 'Manage Events'}).first().click();

    // //Fill Title field (locate by id #event-title-input)
    // await page.getByRole('textbox', { name: 'Title'}).fill("AI Testing");

    // //Fill Description textarea (locate using #admin-event-form textarea)
    // await page.getByPlaceholder('Describe the event…').fill("An interactive workshop covering Playwright automation, API testing, CI/CD integration, and best practices for building scalable test automation frameworks.");

    // //Fill Category field
    // await page.getByLabel('Category*').selectOption('Workshop');

    // //Fill City field (locate by label City)
    // await page.getByPlaceholder('e.g. Bangalore').fill("Hyderabad");

    // //Fill Venue field (locate by label Venue)
    // await page.getByPlaceholder('Venue name & address').fill("Gate no 4, JP MORGAN TOWERS, SALARPURIA SATTVA KNOWLEDGE CITY, Silpa Gram Craft Village, HITEC City, Craft, Hyderabad, Telangana 500032");

    // //Fill Event Date & Time field (locate by label Event Date & Time) — use your futureDateValue() helper
    // await page.getByRole('textbox', { name: 'Event Date & Time*' }).fill('2026-08-15T10:00');

    // //Fill Price ($) field (locate by label Price ($)) — use any number e.g. 100
    // await page.getByPlaceholder('0.00').fill("30");

    // //Fill Total Seats field (locate by label Total Seats) — use 50
    // await page.getByPlaceholder('e.g. 500').fill("1000");

    // //Click the submit button (locate by id #add-event-btn)
    // await page.getByRole('button',{ name: '+ Add Event'}).click();

    // //Assert: toast message Event created! is visible
    // await expect(page.getByText("Event Created")).toBeVisible();

    
    //Step 3 — Find the event card and capture seats

    //Navigate to /events
    await page.getByRole('button', { name: 'Events'}).click();

    //Get all event cards (locate by data-testid="event-card")
    await  page.locator("//article[@id='event-card']");

    //Assert the first card is visible (confirms page loaded)
    await expect(page.getByText("Dilli Diwali Mela")).toBeVisible();

    //From all cards, filter for the one that contains your event title text
    await page.locator("//article[@data-testid='event-card']").filter({ hasText: 'AI Testing'});

    //Assert the matched card is visible (timeout 5 seconds)
    await expect(page.getByText("AI Testing")).toBeVisible();

    //Read the seat count text from that card (locate element containing text seat, parse integer from its inner text) — store this as seatsBeforeBooking
    const seatText = await page.locator("//span[@class='text-xs font-semibold text-emerald-600']").textContent();
    const seatsBeforeBooking = parseInt(seatText);    

    //Step 4 — Start booking
    //On the matched event card, click the Book Now button (locate by data-testid="book-now-btn" inside the card)
    await page.locator("//a[@data-testid='book-now-btn']").last().click();

    //Step 5 — Fill booking form
    //Assert: element with id #ticket-count has text 1 (default quantity)
    await expect(page.getByText('1', { exact: true })).toBeVisible();

    //Fill Full Name (locate by label Full Name)
    await page.getByPlaceholder('Your full name').fill("Deepak Jena");

    //Fill Email (locate by id #customer-email)
    await page.getByPlaceholder('you@email.com').fill("deepak.jena.sdet@gmail.com");

    //Fill Phone (locate by placeholder +91 98765 43210)
    await page.getByPlaceholder('+91 98765 43210').fill("+91 7077396752");

    //Click the confirm button (locate by CSS class .confirm-booking-btn)
    await page.getByRole('button', {name: 'Confirm Booking'}).click();

    //Step 6 — Verify booking confirmation
    //Locate the booking reference element (locate by CSS class .booking-ref, take .first())
    await page.locator('.booking-ref').first();

    //Assert it is visible
    await expect(page.locator('.booking-ref')).toBeVisible();

    //Read its inner text, trim it — store as bookingRef
    const bookingRef = await page.locator('.booking-ref').innerText();

    //Step 7 — Verify in My Bookings
    //Click the link View My Bookings
    await page.getByRole('button', { name: 'View My Bookings'}).click();

    //Assert: URL is BASE_URL/bookings
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings");

    //Get all booking cards (locate by id #booking-card)
    await  page.locator("//div[@data-testid='booking-card']");

    //Assert the first booking card is visible
    await expect(page.getByTestId('booking-id')).toBeVisible();

    //Filter booking cards for the one that contains an element with class .booking-ref matching your bookingRef text
    await page.locator('.booking-ref').filter({ hasText: bookingRef }).first();

    //Assert that matched card is visible
    await expect(page.locator('.booking-ref').filter({ hasText: bookingRef })).toBeVisible();

    //Assert that matched booking card contains your eventTitle text
    await expect(page.locator('div[data-testid="booking-card"]').filter({ hasText: bookingRef })).toContainText('AI Testing');

    //Step 8 — Verify seat reduction
    //Navigate back to /events
    await page.locator("//a[@data-testid='nav-events']").click();

    //Assert the first event card is visible
    await expect(page.getByText("Dilli Diwali Mela")).toBeVisible();

    //Filter cards again using hasText: eventTitle
    await page.locator('div[data-testid="booking-card"]').filter({ hasText: 'AI Testing'});

    //Assert the card is visible
    await expect(page.getByText('AI Testing')).toBeVisible();

    //Read the seat count text again (same as Step 3) — store as seatsAfterBooking
    const seatsMius = await page.locator("//span[@class='text-xs font-semibold text-emerald-600']").textContent();
    const seatsAfterBooking = parseInt(seatsMius);

    //Assert: seatsAfterBooking === seatsBeforeBooking - 1
    await expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);

});