import { test as base } from '@playwright/test';
import type { Product } from '../data/products';
import { CartPage } from '../pages/cart.page';
import { CheckoutCompletePage } from '../pages/checkout-complete.page';
import { CheckoutInfoPage } from '../pages/checkout-info.page';
import { CheckoutOverviewPage } from '../pages/checkout-overview.page';
import { InventoryPage } from '../pages/inventory.page';
import { LoginPage } from '../pages/login.page';

interface UiFixtures {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutInfoPage: CheckoutInfoPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
  seedCart: (items: readonly Product[]) => Promise<void>;
}

export const test = base.extend<UiFixtures>({
  context: async ({ context }, use) => {
    // The demo app ships error telemetry that only adds noise and latency to test runs.
    await context.route(/backtrace\.io/, (route) => route.abort());
    await use(context);
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutInfoPage: async ({ page }, use) => {
    await use(new CheckoutInfoPage(page));
  },
  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },
  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },
  // Writes the cart straight into localStorage so checkout tests skip the inventory clicks.
  seedCart: async ({ page }, use) => {
    await use(async (items) => {
      await page.goto('/inventory.html');
      await page.evaluate(
        (ids) => {
          localStorage.setItem('cart-contents', JSON.stringify(ids));
        },
        items.map((item) => item.id),
      );
    });
  },
});
