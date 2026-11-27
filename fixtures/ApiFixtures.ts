import { test as base, expect, APIRequestContext } from '@playwright/test';
import { BookingClient } from '../api/clients/booking.client';
import { Booking } from '../api/schemas/booking.schema';
import { apiConfig } from '../utils/EnvUtils';
import { AuthClient } from '../api/clients/auth.client';
import { DataGeneratorUtils } from '../utils/DataGeneratorUtils';



type apiFixtures = {
   bookingClient : BookingClient
   createBooking : {id:number, data: Booking}
}

type workerFixtures = {
     apiContext: APIRequestContext;
     authToken: string;
}

export const test = base.extend<apiFixtures,workerFixtures>({
    // Reuse the authenticated request context across tests handled by the same worker.
    apiContext:[
         async ({ playwright }, use) => {
            const context = await playwright.request.newContext({
                baseURL:apiConfig.baseURL,
                timeout:apiConfig.timeout,
                extraHTTPHeaders:{ Accept: 'application/json', 'Content-Type': 'application/json' },
            });
            await use(context)
            await context.dispose()
         },
         {scope:'worker'}
    ],
    authToken:[
    async ({ apiContext }, use) => {
      const res = await new AuthClient(apiContext).login(apiConfig.username, apiConfig.password);
      if (!res.body.token) throw new Error(`Auth failed: ${res.body.reason ?? res.status}`);
      await use(res.body.token);
    },
    { scope: 'worker' },
  ],

  bookingClient : async ({ apiContext, authToken }, use) =>{
    await use(new BookingClient(apiContext,authToken));
  },

  createBooking: async ({bookingClient},use) => {
     const data = DataGeneratorUtils.buildBooking();
     const res = await bookingClient.create(data);
     expect(res.status).toBe(200);
     await use({id:res.body.bookingid,data});
     await bookingClient.delete(res.body.bookingid)
  }

});

export {expect}