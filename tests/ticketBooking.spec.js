const { test } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { EventPage } = require('../pages/EventPage');
const { BookingPage } = require('../pages/BookingPage');
const { getToken } = require('../utils/loginHelper');

test('Ticket Booking Validation', async ({ page }) => {

  const token = await getToken();

  const loginPage = new LoginPage(page);
  const eventPage = new EventPage(page);
  const bookingPage = new BookingPage(page);

  await loginPage.loginWithToken(token);

  await eventPage.navigateToEvents();

  await eventPage.openFirstEvent();

  await bookingPage.bookTicket(
    'Harikumar',
    'test@gmail.com',
    '7530020020'
  );
});