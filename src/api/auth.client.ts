import type { APIRequestContext } from '@playwright/test';
import type { Credentials } from '../data/users';
import { parseJson } from './http';
import { AuthResponseSchema, type AuthResponse } from './schemas';

export class AuthClient {
  constructor(private readonly request: APIRequestContext) {}

  async authenticate(credentials: Credentials): Promise<AuthResponse> {
    const response = await this.request.post('/auth', { data: credentials });
    return parseJson(response, AuthResponseSchema);
  }

  async createToken(credentials: Credentials): Promise<string> {
    const result = await this.authenticate(credentials);
    if ('reason' in result) {
      throw new Error(`Authentication failed: ${result.reason}`);
    }
    return result.token;
  }
}
