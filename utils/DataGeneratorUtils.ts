import {faker} from '@faker-js/faker';
import { Booking } from '../api/schemas/booking.schema';

/**
 * Generates randomized test data using Faker.
 */
export class DataGeneratorUtils {
    /** Returns a randomized first name. */
    static getFirstName(): string {
        return faker.person.firstName();
    }

    /** Returns a randomized last name. */
    static getLastName(): string {
        return faker.person.lastName();
    }

    /** Returns a randomized email address. */
    static getEmail(): string {
        return faker.internet.email();
    }

    /** Returns a randomized phone number. */
    static getPhoneNumber(): string {
        return faker.phone.number();
    }

    /**
     * Returns a randomized password.
     * @param length - Password length.
     */
    static getPassword(length: number = 10): string {
           return faker.internet.password({length})
    }

    private static formatDate(d:Date):string{
        return d.toISOString().split('T')[0]
    }

    static  buildBooking = (overrides: Partial<Booking> = {}): Booking => ({
  firstname: this.getFirstName(),
  lastname: this.getLastName(),
  totalprice: faker.number.int({ min: 100, max: 1000 }),
  depositpaid: faker.datatype.boolean(),
  bookingdates: {
    checkin: this.formatDate(faker.date.soon({ days: 5 })),
    checkout: this.formatDate(faker.date.soon({ days: 15, refDate: new Date(Date.now() + 6 * 864e5) })),
  },
  additionalneeds: 'Breakfast',
  ...overrides,
});
}
