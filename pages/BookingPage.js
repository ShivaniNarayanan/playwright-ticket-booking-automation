class BookingPage {

  constructor(page) {
    this.page = page;
  }

  async bookTicket(
    name,
    email,
    phone
  ) {

    await this.page
      .getByLabel('Full Name')
      .fill(name);

    await this.page
      .locator('#customer-email')
      .fill(email);

    await this.page
      .getByPlaceholder(
        '+91 98765 43210'
      )
      .fill(phone);

    await this.page
      .locator('.confirm-booking-btn')
      .click();
  }
}

module.exports = { BookingPage };