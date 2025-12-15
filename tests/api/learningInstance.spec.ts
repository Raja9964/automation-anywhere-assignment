import { test, request } from '@playwright/test';
import { LearningInstanceAPI } from '../../pages/LearningInstanceAPI';

test('Create Learning Instance API', async () => {
  const context = await request.newContext({
    baseURL: 'https://www.automationanywhere.com',
    extraHTTPHeaders: {
      Authorization: `Bearer ${process.env.TOKEN}`
    }
  });

  const api = new LearningInstanceAPI(context);
  await api.createInstance();
});