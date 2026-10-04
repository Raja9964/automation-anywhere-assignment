import { products } from '../../src/data/products';
import { expect, test } from '../../src/fixtures';

const { backpack, bikeLight, onesie } = products;

test.describe('Cart', { tag: '@regression' }, () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test(
    'adding a product updates the badge and button',
    { tag: '@smoke' },
    async ({ inventoryPage }) => {
      await inventoryPage.addToCart(backpack.name);

      await expect(inventoryPage.header.cartBadge).toHaveText('1');
      await expect(inventoryPage.product(backpack.name).removeButton).toBeVisible();
    },
  );

  test('removing a product from the inventory clears the badge', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(backpack.name);
    await inventoryPage.product(backpack.name).remove();

    await expect(inventoryPage.header.cartBadge).toBeHidden();
    await expect(inventoryPage.product(backpack.name).addButton).toBeVisible();
  });

  test('cart lists the added products in order', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(backpack.name, bikeLight.name, onesie.name);
    await inventoryPage.header.openCart();

    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.itemNames).toHaveText([backpack.name, bikeLight.name, onesie.name]);
    await expect(inventoryPage.header.cartBadge).toHaveText('3');
  });

  test('removing a product from the cart page', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(backpack.name, bikeLight.name);
    await inventoryPage.header.openCart();
    await cartPage.item(backpack.name).remove();

    await expect(cartPage.itemNames).toHaveText([bikeLight.name]);
    await expect(cartPage.header.cartBadge).toHaveText('1');
  });

  test('cart survives a page reload', async ({ page, inventoryPage }) => {
    await inventoryPage.addToCart(onesie.name);
    await page.reload();

    await expect(inventoryPage.header.cartBadge).toHaveText('1');
    await expect(inventoryPage.product(onesie.name).removeButton).toBeVisible();
  });
});
