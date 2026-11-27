import {test,expect} from '../../fixtures/ApiFixtures'
import {
  bookingSchema, bookingIdListSchema, createBookingResponseSchema,
}  from '../../api/schemas/booking.schema';
import { DataGeneratorUtils } from '../../utils/DataGeneratorUtils';
import { AuthClient } from '../../api/clients/auth.client';

test.describe('Booking CRUD operations',() => {
     test('list bookings returns valid contract @smoke @api', async ({ bookingClient }) => {
    const res = await bookingClient.getAll();
    expect(res.status).toBe(200);
    expect(bookingIdListSchema.safeParse(res.body).success).toBe(true);
    expect(res.durationMs).toBeLessThan(3000);
  });

  test('Create booking @smoke @api', async ({ bookingClient }) =>{
        const payload = DataGeneratorUtils.buildBooking();
        const res = await bookingClient.create(payload);

    expect(res.status).toBe(200);
    const parsed = createBookingResponseSchema.parse(res.body);
    expect(parsed.booking).toEqual(payload);

    await bookingClient.delete(parsed.bookingid);
  });

  test('get by booking by id @regression @api', async ({ bookingClient, createBooking }) => {
    const res = await bookingClient.getByID(createBooking.id);
    expect(res.status).toBe(200);
    expect(bookingSchema.parse(res.body)).toEqual(createBooking.data);
  });

  test('full update (PUT) @regression @api', async ({ bookingClient, createBooking }) => {
    const updated = DataGeneratorUtils.buildBooking({ firstname: 'Updated' });
    const res = await bookingClient.update(createBooking.id, updated);
    expect(res.status).toBe(200);
    expect(res.body.firstname).toBe('Updated');
  });

  test('partial update (PATCH) @regression @api', async ({ bookingClient, createBooking }) => {
    const res = await bookingClient.partialUpdate(createBooking.id, { lastname: 'Patched' });
    expect(res.status).toBe(200);
    expect(res.body.lastname).toBe('Patched');
    expect(res.body.firstname).toBe(createBooking.data.firstname); // untouched
  });

  test('delete booking, then verify 404 @regression @api', async ({ bookingClient }) => {
    const { body } = await bookingClient.create(DataGeneratorUtils.buildBooking());
    const del = await bookingClient.delete(body.bookingid);
    expect(del.status).toBe(201); // Restful-Booker quirk

    const get = await bookingClient.getByID(body.bookingid);
    expect(get.status).toBe(404);
  });
  test('non-existent booking returns 404 @regression @api', async ({ bookingClient }) => {
    const res = await bookingClient.getByID(99999999);
    expect(res.status).toBe(404);
  });

  test('delete without auth is forbidden @regression @api', async ({ bookingClient, createBooking }) => {
    const res = await bookingClient.deleteWithoutAuth(createBooking.id);
    expect(res.status).toBe(403);
  });

  test('login with bad credentials returns no token @regression @api', async ({ apiContext }) => {
    const res = await new AuthClient(apiContext).login('wrong', 'wrong');
    expect(res.body.token).toBeUndefined();
    expect(res.body.reason).toBe('Bad credentials');
  });
  
})