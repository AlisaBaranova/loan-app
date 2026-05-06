import {Locator, Page, expect} from "@playwright/test";

export class LoanDetailsPage {
    readonly page: Page;
    readonly finalBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.finalBtn = page.getByTestId('final-page-continue-button')
    }

    async expectSuccess() {
        await expect(this.finalBtn).toBeVisible();
    }
}