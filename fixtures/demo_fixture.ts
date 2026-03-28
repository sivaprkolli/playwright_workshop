import { test as setup, chromium, Page } from '@playwright/test';

type MyFixtures = {
    login: Page;
};

// setup('Test Setup', async ({ page }) => {
//     page.goto("https://demoqa.com/login");
//     await page.getByRole('textbox', { name: 'UserName' }).fill("sivareddy9");
//     await page.getByRole('textbox', { name: 'Password' }).fill("Playwright@123");
//     await page.getByRole('button', { name: 'Login' }).click();
// });

export const test = setup.extend<MyFixtures>({
    login: async ({ page }, use: (page: Page) => Promise<void>) => {
        // const browser = await chromium.launch({ headless: false, slowMo: 1000 });
        // const context = await browser.newContext({ viewport: null });
        // const page = await context.newPage();

        await page.goto("https://demoqa.com/login");
        await page.getByRole('textbox', { name: 'UserName' }).fill("sivareddy9");
        await page.getByRole('textbox', { name: 'Password' }).fill("Playwright@123");
        await page.getByRole('button', { name: 'Login' }).click();
        await use(page);
        //await browser.close();
    }
});