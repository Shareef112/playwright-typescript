import { Locator, Page } from "@playwright/test";

/**
 * Represents the account-created confirmation page.
 */
export class SuccessPage {
    private readonly page: Page;
    /** Locator for the account-created heading. */
    readonly accountCreatedMessage: Locator;
    private readonly continueButton: Locator;
    private readonly logoutLink:Locator;
    private readonly registerLink:Locator;

    /**
     * Creates the success page object.
     * @param page - Active Playwright page.
     */
    constructor(page: Page) {
        this.page = page;
        this.accountCreatedMessage = this.page.getByRole('heading', { name: 'Your Account Has Been Created!', exact: true, level: 1 });
        this.continueButton = this.page.getByText('Continue');
        this.logoutLink = this.page.getByRole('link', { name: 'Logout', exact: true })
        this.registerLink = this.page.getByRole('link',{name:'Register',exact:true});
    }

    /**
     * Continues from the account-created page.
     */
    async clickOnContinueButton(): Promise<void> {
        await this.continueButton.click();
    }

    /**
     * Logout from the application.
     */
    async clickOnLogoutLink(): Promise<void>{
        await this.logoutLink.click();
    }

     /**
     * Click on Register Link.
     */
    async clickOnRegisterLink(): Promise<void>{
        await this.registerLink.click();
    }
}