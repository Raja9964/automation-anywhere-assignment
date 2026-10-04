import { expect, test } from '../../src/fixtures';

test.describe('Logout', { tag: '@regression' }, () => {
  test(
    'ends the session and returns to login',
    { tag: '@smoke' },
    async ({ page, loginPage, inventoryPage }) => {
      await inventoryPage.goto();
      await inventoryPage.header.logout();

      await expect(page).toHaveURL(/\/$/);
      await expect(loginPage.loginButton).toBeVisible();

      await inventoryPage.goto();
      await expect(loginPage.errorMessage).toContainText('when you are logged in');
    },
  );
});
