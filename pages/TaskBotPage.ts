import { Page, expect } from '@playwright/test';

export class TaskBotPage {
  constructor(private page: Page) {}

  async navigateToTaskBot() {
    await this.page.click('text=Automation');
    await this.page.click('text=Create');
    await this.page.click('text=Task Bot');
  }

  async createMessageBoxTask(name: string) {
    await this.page.fill('input[name="name"]', name);
    await this.page.click('text=Create');
    await expect(this.page.locator('text=Message Box')).toBeVisible();
  }
}