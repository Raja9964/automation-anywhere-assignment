import { config as loadDotenv } from 'dotenv';
import { z } from 'zod';

loadDotenv({ quiet: true });

// A blank value in .env falls back to the default instead of failing validation.
const blankAsUnset = (value: unknown) => (value === '' ? undefined : value);
const url = (fallback: string) => z.preprocess(blankAsUnset, z.url().default(fallback));
const text = (fallback: string) => z.preprocess(blankAsUnset, z.string().default(fallback));

const EnvSchema = z.object({
  CI: z.stringbool().default(false),
  SAUCE_BASE_URL: url('https://www.saucedemo.com'),
  SAUCE_USERNAME: text('standard_user'),
  SAUCE_PASSWORD: text('secret_sauce'),
  BOOKER_BASE_URL: url('https://restful-booker.herokuapp.com'),
  BOOKER_USERNAME: text('admin'),
  BOOKER_PASSWORD: text('password123'),
});

export const env = EnvSchema.parse(process.env);
