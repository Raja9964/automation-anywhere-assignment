import { buildCustomer } from '../../src/data/customers';
import { catalog, products, TAX_RATE, totalOf, type Product } from '../../src/data/products';
import { expect, test } from '../../src/fixtures';
import { formatPrice } from '../../src/utils/money';

const { backpack, bikeLight, boltTShirt, fleeceJacket } = products;

const expectedSummary = (items: readonly Product[]) => {
  const itemTotal = totalOf(items);
  const tax = Math.round(itemTotal * TAX_RATE);
  return { itemTotal, tax, total: itemTotal + tax };
};

const baskets = [
  { label: 'a single item', items: [fleeceJacket] },
  { label: 'two items', items: [bikeLight, boltTShirt] },
  { label: 'the whole catalog', items: catalog },
];

const missingFieldCases = [
  { field: 'first name', customer: buildCustomer({ firstName: '' }), error: 'First Name' },
  { field: 'last name', customer: buildCustomer({ lastName: '' }), error: 'Last Name' },
  { field: 'postal code', customer: buildCustomer({ postalCode: '' }), error: 'Postal Code' },
];

test.describe('Checkout', { tag: '@regression' }, () => {
  test(
    'places an order end to end',
    { tag: '@smoke' },
    async ({
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
      checkoutCompletePage,
    }) => {
      const order = [backpack, bikeLight];

      await inventoryPage.goto();
      await inventoryPage.addToCart(...order.map((item) => item.name));
      await inventoryPage.header.openCart();
      await cartPage.checkout();
      await checkoutInfoPage.submit(buildCustomer());

      await expect(checkoutOverviewPage.itemNames).toHaveText(order.map((item) => item.name));
      expect(await checkoutOverviewPage.priceSummary()).toEqual(expectedSummary(order));

      await checkoutOverviewPage.finish();

      await expect(checkoutCompletePage.confirmation).toBeVisible();
      await expect(checkoutCompletePage.header.cartBadge).toBeHidden();
    },
  );

  for (const { label, items } of baskets) {
    test(`prices ${label} with 8% tax`, async ({
      seedCart,
      checkoutInfoPage,
      checkoutOverviewPage,
    }) => {
      await seedCart(items);
      await checkoutInfoPage.goto();
      await checkoutInfoPage.submit(buildCustomer());

      await expect(checkoutOverviewPage.itemPrices).toHaveText(
        items.map((item) => formatPrice(item.priceCents)),
      );
      const summary = await checkoutOverviewPage.priceSummary();
      expect(summary).toEqual(expectedSummary(items));
      expect(summary.total).toBe(summary.itemTotal + summary.tax);
    });
  }

  for (const { field, customer, error } of missingFieldCases) {
    test(`requires a ${field}`, async ({ page, checkoutInfoPage }) => {
      await checkoutInfoPage.goto();
      await checkoutInfoPage.submit(customer);

      await expect(checkoutInfoPage.errorMessage).toHaveText(`Error: ${error} is required`);
      await expect(page).toHaveURL(/checkout-step-one\.html$/);
    });
  }
});
