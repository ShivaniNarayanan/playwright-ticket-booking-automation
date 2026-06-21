const {
  request,
  expect
} = require('@playwright/test');

async function getToken() {

  const apiContext =
    await request.newContext();

  const response =
    await apiContext.post(
      'https://api.eventhub.rahulshettyacademy.com/api/auth/login',
      {
        data: {
          email:
            'shivanimoorthy5@gmail.com',
          password:
            'Shivani55$'
        }
      }
    );

  expect(response.ok())
    .toBeTruthy();

  const responseJson =
    await response.json();

  return responseJson.token;
}

module.exports = { getToken };