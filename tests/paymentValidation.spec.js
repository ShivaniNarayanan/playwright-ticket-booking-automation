const { test } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { EventPage } = require('../pages/EventPage');
const { BookingPage } = require('../pages/BookingPage');
const { PaymentPage } = require('../pages/PaymentPage');
const { getToken } = require('../utils/loginHelper');

test('Payment Validation', async ({ page }) => {

  const token = await getToken();

  const loginPage = new LoginPage(page);
  const eventPage = new EventPage(page);
  const bookingPage = new BookingPage(page);
  const paymentPage = new PaymentPage(page);

  await loginPage.loginWithToken(token);

  await eventPage.navigateToEvents();

  await eventPage.openFirstEvent();

  await bookingPage.bookTicket(
    'Harikumar',
    'test@gmail.com',
    '7530020020'
  );

  const bookingRef =
    await paymentPage.verifyBookingConfirmation();

  console.log(bookingRef);
});