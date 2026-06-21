const { expect } = require('@playwright/test');

class EventPage {

  constructor(page) {
    this.page = page;
  }

  async navigateToEvents() {

    await this.page
      .locator("nav a[href='/events']")
      .click();

    await expect(this.page)
      .toHaveURL(/.*\/events/);
  }

  async verifyEventCardsVisible() {

    await expect(
      this.page
        .getByTestId('event-card')
        .first()
    ).toBeVisible();
  }

  async openFirstEvent() {

    await this.page
      .getByTestId('event-card')
      .first()
      .getByTestId('book-now-btn')
      .click();
  }
}

module.exports = { EventPage };