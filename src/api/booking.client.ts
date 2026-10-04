import type { APIRequestContext } from '@playwright/test';
import { ensureOk, parseJson } from './http';
import {
  BookingIdsSchema,
  BookingSchema,
  CreatedBookingSchema,
  type Booking,
  type BookingIds,
  type CreatedBooking,
} from './schemas';

export type BookingFilter = Partial<Record<'firstname' | 'lastname', string>>;

export class BookingClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly token?: string,
  ) {}

  withToken(token: string | undefined): BookingClient {
    return new BookingClient(this.request, token);
  }

  private get authHeaders(): Record<string, string> {
    return this.token ? { Cookie: `token=${this.token}` } : {};
  }

  async list(filter: BookingFilter = {}): Promise<BookingIds> {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(filter)) {
      if (value) params.set(key, value);
    }
    return parseJson(await this.request.get('/booking', { params }), BookingIdsSchema);
  }

  async get(id: number): Promise<Booking> {
    return parseJson(await this.request.get(`/booking/${id}`), BookingSchema);
  }

  async exists(id: number): Promise<boolean> {
    const response = await this.request.get(`/booking/${id}`);
    return response.ok();
  }

  async create(booking: Booking): Promise<CreatedBooking> {
    return parseJson(await this.request.post('/booking', { data: booking }), CreatedBookingSchema);
  }

  async update(id: number, booking: Booking): Promise<Booking> {
    const response = await this.request.put(`/booking/${id}`, {
      data: booking,
      headers: this.authHeaders,
    });
    return parseJson(response, BookingSchema);
  }

  async patch(id: number, changes: Partial<Booking>): Promise<Booking> {
    const response = await this.request.patch(`/booking/${id}`, {
      data: changes,
      headers: this.authHeaders,
    });
    return parseJson(response, BookingSchema);
  }

  async delete(id: number): Promise<void> {
    await ensureOk(await this.request.delete(`/booking/${id}`, { headers: this.authHeaders }));
  }
}
