import{test,expect} from '../../fixtures/PageFixtures'
import { CommonConstants } from '../../constants/CommonContants';
import { DataGeneratorUtils } from '../../utils/DataGeneratorUtils';
import { DataReaderUtils } from '../../utils/DataReaderUtils';
import path from 'path';
import { requiredEnv } from '../../utils/EnvUtils';

test.beforeEach(async ({homePage,loginPage})=>{
   await homePage.navigateToUrl();
   await homePage.clickOnLogin();
   await expect(loginPage.returningCustomerHeading).toBeVisible();
})

test.describe('Verify Login functionality', async () =>{
     test('verify Successful Login with valid credentials @web @login @positive @smoke @regression', async ({homePage,loginPage,myaccountPage}) =>{
        const email = requiredEnv('EMAIL');
        const password = requiredEnv('PASSWORD');
        await test.step('do the login with valid credentials', async ()=>{
            await loginPage.doLogin(email, password)
        })
        await test.step('verify login is successful', async () =>{
             await expect(myaccountPage.myAccountHeader).toBeVisible();
             await expect(myaccountPage.logoutLink).toBeVisible();
        })
     })
     test('Verify login with invalid credentials @web @login @regression @nagative',async ({loginPage})=>{
        await test.step('do the login with invalid credentials', async ()=>{
            await loginPage.doLogin(DataGeneratorUtils.getEmail(), DataGeneratorUtils.getPassword())
        })
        await test.step('verify the login error message', async ()=>{
            await expect(loginPage.errorAlert).toHaveText(CommonConstants.INVALID_LOGIN);
        })
     })
})

interface loginDataRow{
   testName:string,
   email:string,
   password:string,
   expected:string
}

const loginData:loginDataRow[] =DataReaderUtils.readJson(path.resolve(__dirname,'../../testData/opencart_logindata.json'));

loginData.forEach((data,index) =>{
    test(`Login with - ${data.testName} [row ${index+1}] @web @datadriver @web @regression`, async ({loginPage,myaccountPage}) =>{
       await test.step('Enter the Credentials with test data', async () =>{
         const email = data.email.trim();
         const password = data.password.trim();
         if(email){
             await loginPage.setEmail(email)
         }
         if(password){
            await loginPage.setPassword(password)
         }
         await loginPage.clickOnLogin();
       })
       await test.step('Validate the login result',async ()=>{
        if(data.expected === 'success'){
           await expect(myaccountPage.myAccountHeader).toBeVisible();
            await expect(myaccountPage.logoutLink).toBeVisible();
        }
        else{
            await expect(loginPage.errorAlert).toHaveText(data.expected);
        }
       })
    })
})