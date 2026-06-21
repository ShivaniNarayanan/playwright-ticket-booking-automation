const { expect } = require('@playwright/test');

class RefundPage {

  constructor(page) {
    this.page = page;

    this.checkRefundButton =
      page.getByTestId('check-refund-btn');

    this.refundSpinner =
      page.getByTestId('refund-spinner');

    this.refundResult =
      page.locator('#refund-result');
  }

  async checkRefundEligibility() {

    await expect(
      this.checkRefundButton
    ).toBeVisible();

    await this.checkRefundButton.click();

    await expect(
      this.refundSpinner
    ).toBeVisible();

    await expect(
      this.refundSpinner
    ).not.toBeVisible({
      timeout: 10000
    });
  }

  async verifyEligibleRefund() {

    await expect(
      this.refundResult
    ).toBeVisible();

    await expect(
      this.refundResult
    ).toContainText(
      'Eligible for refund'
    );

    await expect(
      this.refundResult
    ).toContainText(
      'Single-ticket bookings qualify for a full refund'
    );
  }

  async verifyNonEligibleRefund() {

    await expect(
      this.refundResult
    ).toBeVisible();

    await expect(
      this.refundResult
    ).toContainText(
      'Not eligible for refund'
    );

    await expect(
      this.refundResult
    ).toContainText(
      'Group bookings (3 tickets) are non-refundable'
    );
  }
}

module.exports = { RefundPage };