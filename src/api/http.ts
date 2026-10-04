import type { APIResponse } from '@playwright/test';
import { z } from 'zod';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly url: string,
    readonly body: string,
  ) {
    super(`${url} responded ${status}: ${body.slice(0, 200)}`);
    this.name = 'ApiError';
  }
}

export async function ensureOk(response: APIResponse): Promise<void> {
  if (!response.ok()) {
    throw new ApiError(response.status(), response.url(), await response.text());
  }
}

export async function parseJson<T>(response: APIResponse, schema: z.ZodType<T>): Promise<T> {
  await ensureOk(response);
  const result = schema.safeParse(await response.json());
  if (!result.success) {
    throw new Error(
      `${response.url()} returned an unexpected shape:\n${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}
