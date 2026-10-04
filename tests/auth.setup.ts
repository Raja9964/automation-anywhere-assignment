import { STORAGE_STATE } from '../src/config/paths';
import { users } from '../src/data/users';
import { expect, test as setup } from '../src/fixtures';

setup('sign in as the standard user', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.goto();
  await loginPage.login(users.standard);
  await expect(inventoryPage.title).toHaveText('Products');
  await page.context().storageState({ path: STORAGE_STATE });
});
