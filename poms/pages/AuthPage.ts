import {expect, Locator, Page} from "@playwright/test";

export class AuthPage {
    readonly page: Page;
    readonly login: Locator;
    readonly password: Locator;
    readonly signupBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.login = page.getByTestId('login-popup-username-input')
        this.password = page.getByTestId('login-popup-password-input')
        this.signupBtn = page.getByTestId('login-popup-continue-button')
    }
    async signUp(login: string, password: string): Promise<void> {
        await this.page.getByTestId('login-popup-username-input').fill(login);
        await this.page.getByTestId('login-popup-password-input').fill(password);
        await this.page.getByTestId('login-popup-continue-button').click();
        await expect(this.page.getByTestId('final-page-continue-button')).toBeVisible()
    }
}