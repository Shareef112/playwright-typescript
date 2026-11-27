import { Locator, Page } from "@playwright/test"


/**
 * Provides actions and locators for the account registration page.
 */
export class RegisterPage {
    private readonly page: Page;
    /** Locator for the registration page heading. */
    readonly registerHeader: Locator;
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly emailInput: Locator;
    private readonly telephoneInput: Locator;
    private readonly passwordInput: Locator;
    private readonly confirmPasswordInput: Locator;
    private readonly privacyCheckbox: Locator;
    private readonly continueButton: Locator;
    readonly errorAlert: Locator;

    /**
     * Creates the registration page object.
     * @param page - Active Playwright page.
     */
    constructor(page: Page) {
        this.page = page;
        this.registerHeader = this.page.getByRole('heading', { name: 'Register Account', level: 1 });
        this.firstNameInput = this.page.getByPlaceholder('First Name');
        this.lastNameInput = this.page.getByPlaceholder('Last Name');
        this.emailInput = this.page.getByPlaceholder('E-Mail');
        this.telephoneInput = this.page.getByPlaceholder('Telephone');
        this.passwordInput = this.page.getByLabel('Password', { exact: true });
        this.confirmPasswordInput= this.page.getByLabel('Password Confirm', { exact: true });
        this.privacyCheckbox = this.page.locator('input[type="checkbox"][name="agree"]');
        this.continueButton = this.page.getByRole('button', { name: 'Continue' })
        this.errorAlert = this.page.locator(`.alert`);
    }

    /** Enters the user's first name. */
    async setFirstName(firstName: string): Promise<void> {
       await this.firstNameInput.fill( firstName);
    }

    /** Enters the user's last name. */
    async setLastName(lastName: string): Promise<void> {
       await this.lastNameInput.fill(lastName);
    }

    /** Enters the user's email address. */
    async setEmail(email: string): Promise<void> {
       await this.emailInput.fill(email);
    }

    /** Enters the user's telephone number. */
    async setTelephone(telephone: string): Promise<void> {
       await this.telephoneInput.fill(telephone);
    }

    /** Enters the account password. */
    async setPassword(password: string): Promise<void> {
       await this.passwordInput.fill(password);
    }

    /** Confirms the account password. */
    async setConfirmPassword (password: string): Promise<void> {
       await this.confirmPasswordInput.fill(password);
    }

    /** Accepts the privacy agreement. */
    async acceptPrivacyCheckbox(): Promise<void> {
        await this.privacyCheckbox.check();
    }

    /** Submits the registration form. */
    async clickContinueButton(): Promise<void> {
        await this.continueButton.click();
    }

    /**
     * Completes and submits the registration form.
     * @param firstName - User first name.
     * @param lastName - User last name.
     * @param email - User email address.
     * @param phoneNumber - User telephone number.
     * @param password - Account password and confirmation value.
     */
    async completeRegistration(firstName: string, lastName: string, email: string, phoneNumber: string, password: string): Promise<void> {
        await this.setFirstName(firstName);
        await this.setLastName(lastName);
        await this.setEmail(email);
        await this.setTelephone(phoneNumber);
        await this.setPassword(password)
        await this.setConfirmPassword(password);
        await this.acceptPrivacyCheckbox();
        await this.clickContinueButton();
    }


}