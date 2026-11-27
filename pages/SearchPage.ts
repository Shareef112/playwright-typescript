import { Page,Locator } from "@playwright/test";

export class SearchPage{
    private readonly page:Page;
    readonly searchTest:Locator;


    constructor(page:Page){
       this.page = page;
       this.searchTest = page.getByRole('link', { name: 'Search', exact: true })
    }

    getProductLink(product:string|undefined):Locator{
        return this.page.locator(`//div[@class='caption']//a[text()='${product}']`)
        
    }

    async clickOnProductLink(product:string):Promise<void>{
        await this.getProductLink(product).click();
    }
}