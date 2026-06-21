const { expect } = require('@playwright/test');

class OrdersPage {

  constructor(page) {
    this.page = page;

    this.myBookingsLink =
      page.getByTestId('nav-bookings');
  }

  async openBookings() {

    await this.myBookingsLink.click();

    await expect(this.page)
      .toHaveURL(/.*\/bookings/);
  }

  async openFirstBookingDetails() {

    await this.page
      .getByRole('button', {
        name: 'View Details'
      })
      .first()
      .click();

    await expect(
      this.page.getByText(
        'Booking Information'
      )
    ).toBeVisible();
  }
}

module.exports = { OrdersPage };