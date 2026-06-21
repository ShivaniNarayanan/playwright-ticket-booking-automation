const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { getToken } = require('../utils/loginHelper');

test('Token Login Validation', async ({ page }) => {

  const token = await getToken();

  const loginPage = new LoginPage(page);

  await loginPage.loginWithToken(token);

  await expect(page).toHaveURL(
    'https://eventhub.rahulshettyacademy.com/'
  );
});