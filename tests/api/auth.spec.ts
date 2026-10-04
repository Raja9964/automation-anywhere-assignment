import { AuthResponseSchema } from '../../src/api/schemas';
import { aBooking } from '../../src/data/bookings';
import { expect, test } from '../../src/fixtures';
import { apiCredentials } from '../../src/fixtures/api.fixtures';

test.describe('Auth API', { tag: '@regression' }, () => {
  test('issues a token for valid credentials', { tag: '@smoke' }, async ({ authClient }) => {
    const result = await authClient.authenticate(apiCredentials);

    expect(result).toMatchSchema(AuthResponseSchema);
    expect(result).toEqual({ token: expect.any(String) });
  });

  test('rejects bad credentials', async ({ authClient }) => {
    const result = await authClient.authenticate({ ...apiCredentials, password: 'wrong' });

    expect(result).toEqual({ reason: 'Bad credentials' });
  });

  test('refuses updates without a token', async ({ bookingClient, existingBooking }) => {
    const anonymous = bookingClient.withToken(undefined);

    await expect(anonymous.update(existingBooking.id, aBooking().build())).rejects.toMatchObject({
      status: 403,
    });
    await expect(
      anonymous.patch(existingBooking.id, { firstname: 'Mallory' }),
    ).rejects.toMatchObject({ status: 403 });
  });

  test('refuses deletes with an invalid token', async ({ bookingClient, existingBooking }) => {
    await expect(
      bookingClient.withToken('not-a-real-token').delete(existingBooking.id),
    ).rejects.toMatchObject({ status: 403 });

    expect(await bookingClient.get(existingBooking.id)).toEqual(existingBooking.booking);
  });
});
