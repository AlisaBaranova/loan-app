import { test, expect } from '@playwright/test';
import {SmallLoanPage} from "../poms/pages/SmallLoanPage";
import {AuthPage} from "../poms/pages/AuthPage";
import {LoanDetailsPage} from "../poms/pages/LoanDetailsPage";
import {BaseOrganism} from "../poms/organisms/BaseOrganism";
import {LoanCalculatorOrganism} from "../poms/organisms/LoanCalculatorOrganism";

// test('default flow with mock', async ({page}) => {
//     // we have to define mock before navigation to the page
//     // our json response is
//     // {"paymentAmountMonthly":42.8}
//     // response code is 200
//     // response headers is application/json
//     // route to intercept is https:
//
//     // define the response body as json object
//     const amountValue: string = '22.3'
//     const amountResponse = {paymentAmountMonthly: amountValue};
//
//     // intercept the route only for specific query parameters (default values)
//     await page.route('**/api/loan-calc?amount=500&period=12', async route => {
//         await route.fulfill({
//             json: amountResponse,
//             // status: 200 by default
//             // status: 400 in case of error
//         });
//     });
//
//     await page.goto(serviceURL);
//     await expect(page.getByTestId('ib-small-loan-calculator-field-monthlyPayment')).toBeVisible();
//     const textContentElement = await page.getByTestId('ib-small-loan-calculator-field-monthlyPayment').textContent()
//     console.log(textContentElement)
//     const monthlyValue = textContentElement?.replace('€', '').trim() ?? ''
//     expect(monthlyValue).toBe(amountValue);
// })

// test('main flow', async ({ page }) => {
//   await page.goto(serviceURL);
//   await page.getByTestId('id-small-loan-calculator-field-apply').click();
//   await page.getByTestId('login-popup-username-input').click();
//   await page.getByTestId('login-popup-username-input').fill('user');
//   await page.getByTestId('login-popup-username-input').press('Tab');
//   await page.getByTestId('login-popup-password-input').fill('pwd');
//   await page.getByTestId('login-popup-continue-button').click();
//   await page.getByTestId('final-page-continue-button').click();
//   await page.getByTestId('final-page-success-ok-button').click();
// });

// test('redirect flow', async ({ page, request }) => {
//   await page.goto(serviceURL);
//   await page.getByTestId('id-image-element-button-image-1').click();
//   await expect( page.getByTestId('id-small-loan-calculator-field-apply') ).toBeInViewport()
//   await page.getByTestId('id-image-element-button-image-2').click();
//   await expect( page.getByTestId('id-small-loan-calculator-field-apply') ).toBeInViewport()
// })
test('Critical path code 200 + incorrect body', async ({ page }) => {
    const smallLoanPage = new SmallLoanPage(page);
    const authPage = new AuthPage(page);
    const detailsPage = new LoanDetailsPage(page);
    const serviceURL = 'https://loan-app.tallinn-learning.ee/small-loan'
    const mockedMonthlyAmount = 1;
    const amount = '500';
    const period = '24';

    await page.route(`**/api/loan-calc**`, async route => {
        console.log(route.request().url);
        await route.fulfill({
            status: 200,
            body: JSON.stringify({paymentAmountMonthly: 1}),
            contentType: 'application/json',
        })
    })
    await smallLoanPage.goToPage(serviceURL);
    await smallLoanPage.calculator.setAmount(amount);

    const loanCalcResponse = page.waitForResponse('**/api/loan-calc?**')
    await smallLoanPage.calculator.setPeriod(period);
    await loanCalcResponse;

    await smallLoanPage.calculator.checkPeriod(period);
    await smallLoanPage.calculator.checkMonthlyPayment(`${mockedMonthlyAmount}`);

    await smallLoanPage.calculator.checkLastImageApplyButton();
    await smallLoanPage.calculator.apply();
    await authPage.signUp('test1', 'test2');

    await detailsPage.expectSuccess();
    await page.waitForTimeout(3000)
})

test('Critical path code 500 and no body', async ({ page, request }) => {
    const smallLoanPage = new SmallLoanPage(page);
    const serviceURL = 'https://loan-app.tallinn-learning.ee/small-loan'



    await page.route(`**/api/loan-calc**`, async route => {
        await route.fulfill({
            status: 500,
            body: '',
            contentType: 'application/json'
        })
})

    await smallLoanPage.goToPage(serviceURL);

    const loanCalcResponse = page.waitForResponse('**/api/loan-calc?**')

    await loanCalcResponse;

    const error = page.locator('text=Oops, something went wrong');
    await expect (error).toBeVisible();
})

test('Code 200 and no body', async ({ page, request }) => {
    const smallLoanPage = new SmallLoanPage(page);
    const serviceURL = 'https://loan-app.tallinn-learning.ee/small-loan'
    const amount = '500';
    const period = '24'

    await page.route(`**/api/loan-calc**`, async route => {
        await route.fulfill({
            status: 200,
            body: '',
            contentType: 'application/json'
        })
    })
        await smallLoanPage.goToPage(serviceURL);
        await smallLoanPage.calculator.setAmount(amount);

        const loanCalcResponse = page.waitForResponse('**/api/loan-calc?**')
        await smallLoanPage.calculator.setPeriod(period);
        await loanCalcResponse;

        await smallLoanPage.calculator.checkPeriod(period);
        const error = page.locator('text=undefined');
        await expect (error).toBeVisible();

})
