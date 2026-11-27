import { Page,Locator } from "@playwright/test";

/**
 * Represents the customer's My Account page.
 */
export class MyAccountPage {
    private readonly page: Page;
    /** Locator for the My Account page heading. */
    readonly myAccountHeader: Locator;
    readonly logoutLink:Locator;
    private readonly searchInput:Locator;
    private readonly searchButton:Locator;

    /**
     * Creates the My Account page object.
     * @param page - Active Playwright page.
     */
    constructor(page: Page) {
        this.page = page;
        this.myAccountHeader = this.page.getByRole('heading', { name: 'My Account', exact: true, level: 2 });
        this.logoutLink = this.page.getByRole('link', { name: 'Logout', exact: true });
        this.searchInput = this.page.getByRole('textbox', { name: 'Search', exact: true })
        this.searchButton = this.page.locator('#search button[type="button"]');
    }

    async searchTheProduct(product:string):Promise<void>{
        await this.searchInput.fill(product);
        await this.searchButton.click();

    }
}