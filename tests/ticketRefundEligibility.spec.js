const { test } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { EventPage } = require('../pages/EventPage');
const { BookingPage } = require('../pages/BookingPage');
const { OrdersPage } = require('../pages/OrdersPage');
const { RefundPage } = require('../pages/RefundPage');

const { getToken } = require('../utils/loginHelper');

test('Single Ticket Refund Eligibility', async ({ page }) => {

  const token = await getToken();

  const loginPage = new LoginPage(page);
  const eventPage = new EventPage(page);
  const bookingPage = new BookingPage(page);
  const ordersPage = new OrdersPage(page);
  const refundPage = new RefundPage(page);

  await loginPage.loginWithToken(token);

  await eventPage.navigateToEvents();

  await eventPage.openFirstEvent();

  await bookingPage.bookTicket(
    'Harikumar Krishnamoorthi',
    'harikumar.kh123@gmail.com',
    '7530020020'
  );

  await ordersPage.openBookings();

  await ordersPage.openFirstBookingDetails();

  await refundPage.checkRefundEligibility();

  await refundPage.verifyEligibleRefund();

});