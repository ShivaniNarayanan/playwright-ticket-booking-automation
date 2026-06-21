class LoginPage {

  constructor(page) {
    this.page = page;
  }

  async loginWithToken(token) {

    await this.page.addInitScript(
      value => {
        window.localStorage.setItem(
          'eventhub_token',
          value
        );
      },
      token
    );

    await this.page.goto(
      'https://eventhub.rahulshettyacademy.com'
    );
  }
}

module.exports = { LoginPage };