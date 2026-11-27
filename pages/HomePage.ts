import { Page, Locator } from "@playwright/test"

/**
 * Provides navigation actions for the application home page.
 */
export class HomePage {
    private readonly page: Page;
    private readonly myAccount: Locator;
    private readonly register: Locator;
    private readonly login:Locator;

    /**
     * Creates the home page object.
     * @param page - Active Playwright page.
     */
    constructor(page: Page) {
        this.page = page;
        this.myAccount = this.page.getByRole('link', { name: 'My Account' }).first();
        this.register = page.getByRole('link', { name: 'Register' });
        this.login = page.getByRole('link', { name: 'Login' });
    }

    /**
     * Opens the application at the supplied URL.
     * @param webUrl - Relative or absolute URL to open.
     */
    async navigateToUrl(webUrl: string = './'): Promise<void> {
        await this.page.goto(webUrl);
    }

    /** Opens the My Account menu and navigates to the registration page. */
    async clickOnRegister(): Promise<void> {
        await this.myAccount.click();
        await this.register.click()
    }

    /** Opens the My Account menu and navigates to the login page. */
    async clickOnLogin(): Promise<void> {
        await this.myAccount.click();
        await this.login.click()
    }
}

