import type { Locator } from '@playwright/test';

// One product row; the inventory grid, the cart and the checkout overview share this markup.
export class ProductItem {
  readonly name: Locator;
  readonly price: Locator;
  readonly addButton: Locator;
  readonly removeButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.getByTestId('inventory-item-name');
    this.price = root.getByTestId('inventory-item-price');
    this.addButton = root.getByRole('button', { name: 'Add to cart' });
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async addToCart(): Promise<void> {
    await this.addButton.click();
  }

  async remove(): Promise<void> {
    await this.removeButton.click();
  }
}

export const findProduct = (items: Locator, name: string): ProductItem =>
  new ProductItem(items.filter({ has: items.page().getByText(name, { exact: true }) }));
