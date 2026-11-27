import { Page,Locator } from "@playwright/test";

export class ProductPage{
    private readonly page:Page;
    private readonly quantityInput:Locator;
    private readonly addToCartButton:Locator;
    readonly successMessage: Locator;
    private readonly cartButton:Locator;
    
    constructor(page:Page){
       this.page = page;
       this.quantityInput=this.page.getByRole('textbox', { name: 'Qty', exact: true })
       this.addToCartButton = this.page.getByRole('button', { name: 'Add to Cart', exact: true });
       this.successMessage = this.page.locator('.alert-success');
       this.cartButton = this.page.locator(`#cart-total`)
    }

    getProductPage(product:string):Locator{
        return this.page.getByRole('heading', { name: `${product}`, exact: true, level: 1 });
    }

    async filTheQuantityValue(quantity:string):Promise<void>{
        await this.quantityInput.clear();
        await this.quantityInput.fill(quantity);
    }

    async clickOnAddToCartButton():Promise<void>{
        await this.addToCartButton.click();
    }

    async clickOnCartButton():Promise<void>{
        await this.cartButton.click();
    }
}