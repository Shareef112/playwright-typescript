import { Page, Locator } from "@playwright/test";

export class CartPage{
   private readonly page:Page;
   private readonly viewCartLink:Locator;
   readonly prodictName:Locator;
   readonly productQuantity:Locator;
   readonly productTotal:Locator;
   private readonly removeQuantityButton:Locator;

    constructor(page:Page){
       this.page = page;
       this.viewCartLink =this.page.getByText('View Cart', { exact: true })
       this.prodictName = this.page.locator('.table-responsive tbody tr td:nth-child(2) a');
       this.productQuantity= this.page.locator('.table-responsive tbody tr td:nth-child(4) input');
       this.productTotal=this.page.locator('.table-responsive tbody tr td:nth-child(6)')
       this.removeQuantityButton = this.page.locator('.input-group-btn button.btn.btn-danger[type="button"]')
    }

    async clickOnViewCartLink():Promise<void>{
       await this.viewCartLink.click();
    }
    async clickOnRemoveQuantity():Promise<void>{
       await this.removeQuantityButton.click();
    }


}