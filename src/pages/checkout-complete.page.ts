import type { Locator, Page } from '@playwright/test';
import { Header } from './components/header';

export class CheckoutCompletePage {
  readonly header: Header;
  readonly confirmation: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.header = new Header(page);
    this.confirmation = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
  }
}
