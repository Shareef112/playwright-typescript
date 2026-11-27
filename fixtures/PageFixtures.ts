import {test as base} from '@playwright/test'

import { RegisterPage } from '../pages/RegisterPage'
import { HomePage } from '../pages/HomePage'
import { SuccessPage } from '../pages/SuccessPage'
import { MyAccountPage } from '../pages/MyaccountPage'
import { LoginPage } from '../pages/LoginPage'
import { SearchPage } from '../pages/SearchPage'
import { ProductPage } from '../pages/ProductPage'
import { CartPage } from '../pages/CartPage'

type PageFixtures = {
   homePage : HomePage 
   registerPage : RegisterPage
   successPage : SuccessPage
   myaccountPage : MyAccountPage
   loginPage: LoginPage
   searchPage: SearchPage
   productPage: ProductPage
   cartPage: CartPage
}

export const test = base.extend<PageFixtures>({
   homePage: async ({page},use) =>{
      await use(new HomePage(page))
   },
   registerPage: async ({page},use) => {
      await use(new RegisterPage(page))
   },
   successPage: async ({page},use) => {
      await use(new SuccessPage(page))
   },
   myaccountPage: async ({page},use) =>{
      await use(new MyAccountPage(page))
   },
   loginPage: async ({page}, use) =>{
      await use(new LoginPage(page))
   },
   searchPage: async ({page},use) =>{
      await use(new SearchPage(page))
   },
   productPage : async ({page},use)=>{
      await use(new ProductPage(page))
   },
   cartPage : async ({page},use) =>{
      await use(new CartPage(page))
   },
});

export {expect} from '@playwright/test'