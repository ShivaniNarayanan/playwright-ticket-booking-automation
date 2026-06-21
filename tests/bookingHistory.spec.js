const { test } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { OrdersPage } = require('../pages/OrdersPage');
const { getToken } = require('../utils/loginHelper');

test('Booking History Validation',
  async ({ page }) => {

    const token = await getToken();

    const loginPage =
      new LoginPage(page);

    const ordersPage =
      new OrdersPage(page);

    await loginPage.loginWithToken(token);

    await ordersPage.openBookings();

  });