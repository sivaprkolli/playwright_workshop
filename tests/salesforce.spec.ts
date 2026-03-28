//import { test } from '@playwright/test';
import { test } from '../fixtures/simple_fixture';


test('Salesforce Login', { tag: ["@sf", "@login"] }, async ({ page, hello }) => {
    await page.goto("https://www.salesforce.com/in/form/signup/free-crm/?d=pb&noskip=true")
    //await page.locator('[name="UserFirstName"]').fill("Siva");
    await page.getByTestId('UserFirstName').fill("Siva");
    await page.getByPlaceholder('Company').fill("TestAutomation");
    await page.waitForTimeout(2000);
});