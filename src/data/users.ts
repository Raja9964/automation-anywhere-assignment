import { env } from '../config/env';

export interface Credentials {
  username: string;
  password: string;
}

export const users = {
  standard: { username: env.SAUCE_USERNAME, password: env.SAUCE_PASSWORD },
  lockedOut: { username: 'locked_out_user', password: env.SAUCE_PASSWORD },
} satisfies Record<string, Credentials>;
