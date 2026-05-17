import { expect, Locator, Page } from '@playwright/test';
import { BaseOrganism } from './BaseOrganism';

export class LoanCalculatorOrganism extends BaseOrganism {
    readonly amountInput: Locator;
    readonly periodSelect: Locator;
    readonly monthlyPayment: Locator;
    readonly applyButton: Locator;
    readonly lastImageApplyButton: Locator;

    constructor(page: Page) {
        super(page);
        this.amountInput = page.getByTestId('id-small-loan-calculator-field-amount');
        this.periodSelect = page.getByTestId('ib-small-loan-calculator-field-period');
        this.monthlyPayment = page.getByTestId('ib-small-loan-calculator-field-monthlyPayment');
        this.applyButton = page.getByTestId('id-small-loan-calculator-field-apply');
        this.lastImageApplyButton = page.getByTestId('id-image-element-button-image-2');
    }

    async expectOpened(): Promise<void> {
        await expect(this.amountInput).toBeVisible();
        await expect(this.applyButton).toBeVisible();
    }

    async setAmount(amount: string): Promise<void> {
        await this.amountInput.fill(amount);
    }

    async setPeriod(period: string): Promise<void> {
        await this.periodSelect.selectOption(period);
    }

    async checkPeriod(period: string): Promise<void> {
        expect(await this.periodSelect.inputValue()).toBe(period);
    }

    async checkLastImageApplyButton(): Promise<void> {
        await expect(this.lastImageApplyButton).toBeVisible();
        await expect(this.lastImageApplyButton).toBeEnabled();
        await expect(this.monthlyPayment).not.toHaveText('', {timeout: 10000});
    }

    async checkMonthlyPayment(amount: string): Promise<void> {
        expect((await this.monthlyPayment.innerText()).split(' ')[0]).toBe(amount);
    }

    async apply(): Promise<void> {
        await this.applyButton.click();
    }
}