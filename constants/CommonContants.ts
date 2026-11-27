/**
 * Stores shared application constants.
 */
export class CommonConstants{
    /** Base path of the application's UI routes. */
    static UI_PATH:string = '/ui/';
    static DUPLICATE_EMAIL_ERROR_MESSAGE='Warning: E-Mail Address is already registered!';
    static INVALID_LOGIN='Warning: No match for E-Mail Address and/or Password.';
    static NON_NULL_PRODUCT='Product Name should not be null'
    static CART_SUCCESS_MESSAGE(product: string): string {
        return `Success: You have added ${product} to your shopping cart!`;
    }
}