import { APIRequestContext, expect } from '@playwright/test';

export class LearningInstanceAPI {
  constructor(private request: APIRequestContext) {}

  async createInstance() {
    const response = await this.request.post('/api/learning-instance', {
      data: { name: 'TestInstance', type: 'ML' }
    });
    expect(response.status()).toBe(201);
  }
}