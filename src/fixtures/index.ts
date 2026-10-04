import { expect as baseExpect, mergeTests } from '@playwright/test';
import { z } from 'zod';
import { test as apiTest } from './api.fixtures';
import { test as uiTest } from './ui.fixtures';

export const test = mergeTests(uiTest, apiTest);

export const expect = baseExpect.extend({
  toMatchSchema(received: unknown, schema: z.ZodType) {
    const result = schema.safeParse(received);
    return {
      name: 'toMatchSchema',
      pass: result.success,
      message: () =>
        result.success
          ? 'Expected value not to match the schema'
          : `Expected value to match the schema:\n${z.prettifyError(result.error)}`,
    };
  },
});
