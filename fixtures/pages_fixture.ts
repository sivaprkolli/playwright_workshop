import { test as base } from '@playwright/test';
import { BrowserStackPage } from '../pages/browserstack_page';
import { SalesforcePage } from '../pages/salesforce_page';

type MyFixtures = {
    browserstackPage: BrowserStackPage;
    salesforcePage: SalesforcePage;
};

export const test = base.extend<MyFixtures>({
    browserstackPage: async ({ page }, use) => {
        const browserStackPage = new BrowserStackPage(page);
        await use(browserStackPage);
    },

    salesforcePage: async ({ page }, use) => {
        const salesforcePage = new SalesforcePage(page);
        await use(salesforcePage);
    }
})