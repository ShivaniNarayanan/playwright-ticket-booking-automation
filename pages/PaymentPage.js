const { expect } = require('@playwright/test');

class PaymentPage {

  constructor(page) {
    this.page = page;
  }

  async verifyBookingConfirmation() {

    await expect(
      this.page
        .getByText(/Booking/i)
        .first()
    ).toBeVisible();

    return "Booking Created";
  }
}

module.exports = { PaymentPage };