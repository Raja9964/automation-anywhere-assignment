import { Page, expect } from '@playwright/test';

export class FormBuilderPage {
  constructor(private page: Page) {}

  async createForm(name: string, filePath: string) {
    await this.page.click('text=Form');
    await this.page.fill('input[name="name"]', name);
    await this.page.setInputFiles('input[type="file"]', filePath);
    await expect(this.page.locator('text=Uploaded')).toBeVisible();
  }
}