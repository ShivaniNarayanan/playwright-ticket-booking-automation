const { test } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { EventPage } = require('../pages/EventPage');
const { getToken } = require('../utils/loginHelper');

test('Event Search Validation', async ({ page }) => {

  const token = await getToken();

  const loginPage = new LoginPage(page);
  const eventPage = new EventPage(page);

  await loginPage.loginWithToken(token);

  await eventPage.navigateToEvents();

  await eventPage.verifyEventCardsVisible();
});