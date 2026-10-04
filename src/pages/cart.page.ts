import type { Locator, Page } from '@playwright/test';
import { Header } from './components/header';
import { findProduct, type ProductItem } from './components/product-item';

export class CartPage {
  readonly header: Header;
  readonly title: Locator;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page);
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/cart.html');
  }

  item(name: string): ProductItem {
    return findProduct(this.items, name);
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
