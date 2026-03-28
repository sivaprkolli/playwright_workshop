import { test, Locator } from '@playwright/test';


test.beforeAll('Test Setup', async () => {
    console.log("This will run before all tests");
});

test.afterAll('Test Teardown', async () => {
    console.log("This will run after all tests");
});

test('testname', async ({ page }) => {
    await page.goto('https://testathon.live/');
    //await page.locator('[id="Sign In"]').click();
    const signInButton: Locator = page.locator('[id="Sign In"]');
    await signInButton.click();

    const userNameInput: Locator = page.getByText("Select Username");
    await userNameInput.click();

    await page.getByText("demouser").nth(1).click();

    await page.getByText("Select Password").click();

    await page.getByText("testingisfun99").nth(1).click();

    const submitButton: Locator = page.getByRole('button', { name: 'Log In' });
    await submitButton.click();
});