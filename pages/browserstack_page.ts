import { Locator, Page } from '@playwright/test';


export class BrowserStackPage {

    readonly signInButton: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly submitButton: Locator;
    readonly userNameOption: Locator;
    readonly passwordOption: Locator;

    constructor(page: Page) {
        this.signInButton = page.locator('[id="Sign In"]');
        this.usernameInput = page.getByText("Select Username");
        this.passwordInput = page.getByText("Select Password");
        this.submitButton = page.getByRole('button', { name: 'Log In' });
        this.userNameOption = page.getByText("demouser").nth(1);
        this.passwordOption = page.getByText("testingisfun99").nth(1);
    }

    public async login(username: string, password: string) {
        await this.signInButton.click();
        await this.usernameInput.click();
        await this.userNameOption.click();
        await this.passwordInput.click();
        await this.passwordOption.click();
        await this.submitButton.click();
    }

}