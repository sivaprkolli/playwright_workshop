//import { test } from '@playwright/test';
import { test } from '../fixtures/pages_fixture';


test('Simple Test', { tag: ["@BS"] }, async ({ page, browserstackPage }) => {
    await page.goto("https://testathon.live/");
    await browserstackPage.login("demouser", "testingisfun99");
});