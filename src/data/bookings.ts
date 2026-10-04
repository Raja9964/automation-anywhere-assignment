import { randomUUID } from 'node:crypto';
import type { Booking } from '../api/schemas';

const isoDate = (daysFromToday: number): string => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + daysFromToday);
  return date.toISOString().slice(0, 10);
};

export class BookingBuilder {
  // Unique surname so a booking can be found again on a shared public server.
  private booking: Booking = {
    firstname: 'Ada',
    lastname: `Lovelace-${randomUUID().slice(0, 8)}`,
    totalprice: 250,
    depositpaid: true,
    bookingdates: { checkin: isoDate(30), checkout: isoDate(33) },
    additionalneeds: 'Breakfast',
  };

  withGuest(firstname: string, lastname: string): this {
    this.booking = { ...this.booking, firstname, lastname };
    return this;
  }

  withTotalPrice(totalprice: number): this {
    this.booking = { ...this.booking, totalprice };
    return this;
  }

  withDepositPaid(depositpaid: boolean): this {
    this.booking = { ...this.booking, depositpaid };
    return this;
  }

  withStay(startInDays: number, nights: number): this {
    this.booking = {
      ...this.booking,
      bookingdates: { checkin: isoDate(startInDays), checkout: isoDate(startInDays + nights) },
    };
    return this;
  }

  withAdditionalNeeds(additionalneeds: string): this {
    this.booking = { ...this.booking, additionalneeds };
    return this;
  }

  build(): Booking {
    return structuredClone(this.booking);
  }
}

export const aBooking = (): BookingBuilder => new BookingBuilder();
