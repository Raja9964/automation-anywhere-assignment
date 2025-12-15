import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { TaskBotPage } from '../../pages/TaskBotPage';

test('Create Message Box Task', async ({ page }) => {
  const login = new LoginPage(page);
  const task = new TaskBotPage(page);

  await login.login(process.env.USERNAME!, process.env.PASSWORD!);
  await task.navigateToTaskBot();
  await task.createMessageBoxTask('Automation Message Task');
});