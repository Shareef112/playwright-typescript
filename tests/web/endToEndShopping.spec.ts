import { CommonConstants } from '../../constants/CommonContants';
import {test,expect } from '../../fixtures/PageFixtures';
import { requiredEnv } from '../../utils/EnvUtils';


test.beforeEach(async ({homePage,loginPage}) =>{
   await homePage.navigateToUrl();
   await homePage.clickOnLogin();
   await expect(loginPage.returningCustomerHeading).toBeVisible();
})

test('Verify End to End shopping Flow @endtoend @web @regression @positive', async ({loginPage,myaccountPage,searchPage,productPage,cartPage}) =>{
    const email = requiredEnv('EMAIL');
    const password = requiredEnv('PASSWORD');
    const product = requiredEnv('PRODUCT_NAME');
      await test.step('do the login with valid credentials', async ()=>{
            await loginPage.doLogin(email, password)
        })
        await test.step('verify login is successful', async () =>{
             await expect(myaccountPage.myAccountHeader).toBeVisible();
             await expect(myaccountPage.logoutLink).toBeVisible();
        })
        await test.step('Search for the Product and verify search page is displayed', async () =>{
            await myaccountPage.searchTheProduct(product);
            await expect(searchPage.searchTest).toBeVisible();
        })
        await test.step('Product is displayed in search Tab and click on Product', async ()=>{
            await expect(searchPage.getProductLink(product)).toBeVisible();
            await searchPage.clickOnProductLink(product);
        })
        await test.step('Verify product page is opened and add to the cart with quantity',async () =>{
           await expect(productPage.getProductPage(product)).toBeVisible();
           await productPage.filTheQuantityValue(requiredEnv('PRODUCT_QUANTITY'));
           await productPage.clickOnAddToCartButton();
           await expect(productPage.successMessage).toContainText(CommonConstants.CART_SUCCESS_MESSAGE(product));
        })
        await test.step('Navigate to CartPage and Verify the Product details', async () =>{
            await productPage.clickOnCartButton();
            await cartPage.clickOnViewCartLink();
            await expect(cartPage.prodictName).toContainText(product);
            await expect(cartPage.productQuantity).toHaveValue(requiredEnv('PRODUCT_QUANTITY'))
            await expect(cartPage.productTotal).toHaveText(requiredEnv('TOTAL_PRICE'))
        })
        await test.step('Remove the quantity', async ()=>{
            await cartPage.clickOnRemoveQuantity();
        })
})