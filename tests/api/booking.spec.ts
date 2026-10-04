import { ApiError } from '../../src/api/http';
import { BookingIdsSchema, BookingSchema, CreatedBookingSchema } from '../../src/api/schemas';
import { aBooking } from '../../src/data/bookings';
import { expect, test } from '../../src/fixtures';

test.describe('Booking API', { tag: '@regression' }, () => {
  test('creates a booking', { tag: '@smoke' }, async ({ bookingClient }) => {
    const payload = aBooking().withTotalPrice(480).withStay(10, 4).build();

    const { bookingid, booking } = await bookingClient.create(payload);

    expect(booking).toEqual(payload);
    expect(await bookingClient.get(bookingid)).toEqual(payload);
    await bookingClient.delete(bookingid);
  });

  test('reads a booking by id', async ({ bookingClient, existingBooking }) => {
    expect(await bookingClient.get(existingBooking.id)).toEqual(existingBooking.booking);
  });

  test('finds a booking by guest name', async ({ bookingClient, existingBooking }) => {
    const { firstname, lastname } = existingBooking.booking;

    const ids = await bookingClient.list({ firstname, lastname });

    expect(ids).toContainEqual({ bookingid: existingBooking.id });
  });

  test('replaces a booking with PUT', async ({ bookingClient, existingBooking }) => {
    const replacement = aBooking()
      .withGuest('Grace', 'Hopper')
      .withTotalPrice(999)
      .withDepositPaid(false)
      .withAdditionalNeeds('Late checkout')
      .build();

    const updated = await bookingClient.update(existingBooking.id, replacement);

    expect(updated).toEqual(replacement);
    expect(await bookingClient.get(existingBooking.id)).toEqual(replacement);
  });

  test('changes selected fields with PATCH', async ({ bookingClient, existingBooking }) => {
    const changes = { firstname: 'Alan', totalprice: 120 };

    const patched = await bookingClient.patch(existingBooking.id, changes);

    expect(patched).toEqual({ ...existingBooking.booking, ...changes });
  });

  test('deletes a booking', async ({ bookingClient, existingBooking }) => {
    await bookingClient.delete(existingBooking.id);

    await expect(bookingClient.get(existingBooking.id)).rejects.toMatchObject({ status: 404 });
  });
});

test.describe('Booking API contract', { tag: '@regression' }, () => {
  test('responses match the published schemas', async ({
    request,
    bookingClient,
    existingBooking,
  }) => {
    const { firstname, lastname } = existingBooking.booking;

    const byId = await request.get(`/booking/${existingBooking.id}`);
    expect(byId.headers()['content-type']).toContain('application/json');
    const booking: unknown = await byId.json();
    expect(booking).toMatchSchema(BookingSchema);

    const search = await request.get('/booking', { params: { firstname, lastname } });
    const ids: unknown = await search.json();
    expect(ids).toMatchSchema(BookingIdsSchema);

    const created = await request.post('/booking', { data: aBooking().build() });
    const createdBody: unknown = await created.json();
    expect(createdBody).toMatchSchema(CreatedBookingSchema);
    await bookingClient.delete(CreatedBookingSchema.parse(createdBody).bookingid);
  });

  test('schema rejects a malformed booking', () => {
    const malformed = { ...aBooking().build(), totalprice: '250', bookingdates: {} };

    expect(malformed).not.toMatchSchema(BookingSchema);
  });

  test('missing bookings surface as typed API errors', async ({ bookingClient }) => {
    const error = await bookingClient.get(999_999_999).catch((e: unknown) => e);

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 404 });
  });
});
