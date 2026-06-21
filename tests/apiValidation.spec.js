const { test, expect, request } =
  require('@playwright/test');

test('Login API Validation', async () => {

  const apiContext =
    await request.newContext();

  const response =
    await apiContext.post(
      'https://api.eventhub.rahulshettyacademy.com/api/auth/login',
      {
        data: {
          email: 'shivanimoorthy5@gmail.com',
          password: 'Shivani55$'
        }
      }
    );

  expect(response.status()).toBe(200);
});