const { expect } = require('@playwright/test');

class PaymentPage {

  constructor(page) {
    this.page = page;
  }

  async verifyBookingConfirmation() {

    const bookingRefElement =
      this.page.locator('.booking-ref').first();

    await expect(
      bookingRefElement
    ).toBeVisible();

    return (
      await bookingRefElement.textContent()
    ).trim();
  }
}

module.exports = { PaymentPage };