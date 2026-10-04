import { catalog, type Product } from '../../src/data/products';
import { expect, test } from '../../src/fixtures';
import type { SortOption } from '../../src/pages/inventory.page';
import { formatPrice } from '../../src/utils/money';

const byName = (a: Product, b: Product) => a.name.localeCompare(b.name);
const byPrice = (a: Product, b: Product) => a.priceCents - b.priceCents;
const names = (items: readonly Product[]) => items.map((item) => item.name);
const prices = (items: readonly Product[]) => items.map((item) => formatPrice(item.priceCents));

// Two products share a price, so price sorts are checked on the price column only.
const sortCases: { option: SortOption; column: 'itemNames' | 'itemPrices'; expected: string[] }[] =
  [
    { option: 'Name (A to Z)', column: 'itemNames', expected: names(catalog.toSorted(byName)) },
    {
      option: 'Name (Z to A)',
      column: 'itemNames',
      expected: names(catalog.toSorted(byName).toReversed()),
    },
    {
      option: 'Price (low to high)',
      column: 'itemPrices',
      expected: prices(catalog.toSorted(byPrice)),
    },
    {
      option: 'Price (high to low)',
      column: 'itemPrices',
      expected: prices(catalog.toSorted(byPrice).toReversed()),
    },
  ];

test.describe('Inventory', { tag: '@regression' }, () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('lists every product with its price', async ({ inventoryPage }) => {
    await expect(inventoryPage.itemNames).toHaveText(names(catalog.toSorted(byName)));

    for (const product of catalog) {
      await expect(inventoryPage.product(product.name).price).toHaveText(
        formatPrice(product.priceCents),
      );
    }
  });

  for (const { option, column, expected } of sortCases) {
    test(`sorts by ${option}`, async ({ inventoryPage }) => {
      await inventoryPage.sortBy(option);

      await expect(inventoryPage.activeSort).toHaveText(option);
      await expect(inventoryPage[column]).toHaveText(expected);
    });
  }
});
