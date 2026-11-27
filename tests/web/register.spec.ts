import { CommonConstants } from '../../constants/CommonContants';
import{test,expect} from '../../fixtures/PageFixtures'
import { DataGeneratorUtils } from '../../utils/DataGeneratorUtils';

   
test.beforeEach(async ({homePage,registerPage})=>{
   await homePage.navigateToUrl();
   await homePage.clickOnRegister();
   await expect(registerPage.registerHeader).toBeVisible();

})

test('User Registration flow @web @register @smoke @regression @positive', async ({homePage,registerPage,successPage,myaccountPage}) => {

   const firstName = DataGeneratorUtils.getFirstName();
   const lastName = DataGeneratorUtils.getLastName();
   const email = DataGeneratorUtils.getEmail();
   const phoneNumber = DataGeneratorUtils.getPhoneNumber();
   const password = DataGeneratorUtils.getPassword();
    await test.step('Complete the registration Form', async () => {
       await registerPage.completeRegistration(firstName, lastName, email, phoneNumber, password);
    });
    await test.step('Verify the account creation is success',async () =>{
       await expect(successPage.accountCreatedMessage).toBeVisible();
    })
    await test.step('Navigate to My account and verify My Account is accessible ', async ()=>{
      await successPage.clickOnContinueButton();
      await expect(myaccountPage.myAccountHeader).toBeVisible();
    })

})

test('Duplicate User Registration @web @register @regression @negative', async ({homePage,registerPage,successPage}) =>{
   
   const firstName = DataGeneratorUtils.getFirstName();
   const lastName = DataGeneratorUtils.getLastName();
   const email = DataGeneratorUtils.getEmail();
   const phoneNumber = DataGeneratorUtils.getPhoneNumber();
   const password = DataGeneratorUtils.getPassword();

    await test.step('Complete the registration Form', async () => {
       await registerPage.completeRegistration(firstName, lastName, email, phoneNumber, password);
    });
    await test.step('Verify the account creation is success',async () =>{
       await expect(successPage.accountCreatedMessage).toBeVisible();
    })
    await test.step('Logout from the Account', async()=>{
       await successPage.clickOnLogoutLink()
    })
   

   await test.step('Navigate to Registration Page',async() =>{
        await successPage.clickOnRegisterLink();
    })
    await test.step('Validate registration Header is dsiapler', async() =>{
       await expect(registerPage.registerHeader).toBeVisible();
    })
    await test.step('Complete the registration Form', async () => {
       await registerPage.completeRegistration(firstName, lastName, email, phoneNumber, password);
    });

    await test.step('Verify duplicate Email error message', async()=>{
      await expect(registerPage.errorAlert).toHaveText(CommonConstants.DUPLICATE_EMAIL_ERROR_MESSAGE);
    })
})