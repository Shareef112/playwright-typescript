import { Locator, Page } from "@playwright/test";

/**
 * Represents the login page.
 */
export class LoginPage {
    private readonly page: Page;
    private readonly emailInput:Locator
    private readonly passwordInput:Locator
    private readonly loginButton:Locator
    readonly returningCustomerHeading:Locator;
    readonly errorAlert:Locator;

    /**
     * Creates the login page object.
     * @param page - Active Playwright page.
     */
    constructor(page: Page) {
        this.page = page;
        this.emailInput=this.page.getByRole('textbox', { name: 'E-Mail Address', exact: true });
        this.passwordInput = this.page.getByRole('textbox', { name: 'Password', exact: true });
        this.loginButton = this.page.getByRole('button', { name: 'Login', exact: true });
        this.returningCustomerHeading=this.page.getByRole('heading', { name: 'Returning Customer', exact: true, level: 2 })
        this.errorAlert = this.page.locator(`.alert`);
    }

    async setEmail(email:string):Promise<void>{
        await this.emailInput.fill(email);
    }

    async setPassword(password:string):Promise<void>{
        await this.passwordInput.fill(password);
    }

    async clickOnLogin():Promise<void>{
        await this.loginButton.click();
    }

    async doLogin(email:string,password:string):Promise<void>{
        await this.setEmail(email);
        await this.setPassword(password);
        await this.clickOnLogin();
    }
}