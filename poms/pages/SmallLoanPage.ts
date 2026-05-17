import {Locator, Page, expect} from '@playwright/test'
import {LoanCalculatorOrganism} from "../organisms/LoanCalculatorOrganism";


export class SmallLoanPage {
    readonly page: Page
    readonly amount: Locator
    readonly period: Locator
    readonly applyBtn: Locator
    readonly infoImage: Locator
    readonly calculator: LoanCalculatorOrganism;

    constructor(page: Page) {
        this.page = page;
        this.amount = page.getByTestId('id-small-loan-calculator-field-amount')
        this.period = page.getByTestId('ib-small-loan-calculator-field-period')
        this.applyBtn = page.getByTestId('id-small-loan-calculator-field-apply')
        this.infoImage = page.getByTestId('id-image-element-button-image-2')
        this.calculator = new LoanCalculatorOrganism(page);
    }

    async goToPage(url: string) {
        await this.page.goto(url);
    }

    async createNewLoan(amount: string, period :string): Promise<void> {
        await this.amount.fill(amount)
        await this.period.selectOption(period)
    }

    async imageIsVisible(): Promise<void> {
        await expect(this.infoImage).toBeVisible();
        await expect(this.infoImage).toBeEnabled();
        await this.infoImage.scrollIntoViewIfNeeded()
        await expect(this.infoImage).toBeInViewport()
    }

    async clickApply(): Promise<void> {
        await this.applyBtn.click()
    }

}