import { test as base } from '@playwright/test';
import { AuthClient } from '../api/auth.client';
import { BookingClient } from '../api/booking.client';
import type { Booking } from '../api/schemas';
import { env } from '../config/env';
import { aBooking } from '../data/bookings';

export const apiCredentials = { username: env.BOOKER_USERNAME, password: env.BOOKER_PASSWORD };

interface ApiFixtures {
  authClient: AuthClient;
  bookingClient: BookingClient;
  existingBooking: { id: number; booking: Booking };
}

interface ApiWorkerFixtures {
  apiToken: string;
}

export const test = base.extend<ApiFixtures, ApiWorkerFixtures>({
  apiToken: [
    async ({ playwright }, use) => {
      const request = await playwright.request.newContext({ baseURL: env.BOOKER_BASE_URL });
      const token = await new AuthClient(request).createToken(apiCredentials);
      await request.dispose();
      await use(token);
    },
    { scope: 'worker' },
  ],
  authClient: async ({ request }, use) => {
    await use(new AuthClient(request));
  },
  bookingClient: async ({ request, apiToken }, use) => {
    await use(new BookingClient(request, apiToken));
  },
  existingBooking: async ({ bookingClient }, use) => {
    const { bookingid, booking } = await bookingClient.create(aBooking().build());
    await use({ id: bookingid, booking });
    if (await bookingClient.exists(bookingid)) {
      await bookingClient.delete(bookingid);
    }
  },
});
