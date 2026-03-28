import { test as setup } from '@playwright/test';

type MyFixtures = {
    hello: string;
};

export const test = setup.extend<MyFixtures>({
    hello: ({ }, use) => {
        console.log("Before Test");
        use("Hello World");
        console.log("After Test");
    }
});