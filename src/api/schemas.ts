import { z } from 'zod';

export const BookingSchema = z.strictObject({
  firstname: z.string(),
  lastname: z.string(),
  totalprice: z.number().int().nonnegative(),
  depositpaid: z.boolean(),
  bookingdates: z.strictObject({
    checkin: z.iso.date(),
    checkout: z.iso.date(),
  }),
  additionalneeds: z.string().optional(),
});

export const CreatedBookingSchema = z.strictObject({
  bookingid: z.number().int().positive(),
  booking: BookingSchema,
});

export const BookingIdsSchema = z.array(z.strictObject({ bookingid: z.number().int().positive() }));

// Restful Booker answers bad credentials with 200 and a reason instead of a 401.
export const AuthResponseSchema = z.union([
  z.strictObject({ token: z.string().min(1) }),
  z.strictObject({ reason: z.string() }),
]);

export type Booking = z.infer<typeof BookingSchema>;
export type CreatedBooking = z.infer<typeof CreatedBookingSchema>;
export type BookingIds = z.infer<typeof BookingIdsSchema>;
export type AuthResponse = z.infer<typeof AuthResponseSchema>;
