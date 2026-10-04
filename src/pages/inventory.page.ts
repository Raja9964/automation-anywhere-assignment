import type { Locator, Page } from '@playwright/test';
import { Header } from './components/header';
import { findProduct, type ProductItem } from './components/product-item';

export type SortOption =
  'Name (A to Z)' | 'Name (Z to A)' | 'Price (low to high)' | 'Price (high to low)';

export class InventoryPage {
  readonly header: Header;
  readonly title: Locator;
  readonly sortSelect: Locator;
  readonly activeSort: Locator;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page);
    this.title = page.getByTestId('title');
    this.sortSelect = page.getByRole('combobox', { name: 'Sort products' });
    this.activeSort = page.getByTestId('active-option');
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
  }

  async goto(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  product(name: string): ProductItem {
    return findProduct(this.items, name);
  }

  async addToCart(...names: string[]): Promise<void> {
    for (const name of names) {
      await this.product(name).addToCart();
    }
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortSelect.selectOption({ label: option });
  }
}
