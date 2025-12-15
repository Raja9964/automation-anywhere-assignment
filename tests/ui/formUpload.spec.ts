import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { FormBuilderPage } from '../../pages/FormBuilderPage';

test('Form Upload Flow', async ({ page }) => {
  const login = new LoginPage(page);
  const form = new FormBuilderPage(page);

  await login.login(process.env.USERNAME!, process.env.PASSWORD!);
  await form.createForm('Upload Form', 'test-data/upload-file.pdf');
});