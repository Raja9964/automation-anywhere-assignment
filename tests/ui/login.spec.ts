import { users } from '../../src/data/users';
import { expect, test } from '../../src/fixtures';

test.use({ storageState: { cookies: [], origins: [] } });

const invalidLogins = [
  {
    scenario: 'a wrong password',
    credentials: { username: users.standard.username, password: 'not-the-password' },
    error: 'Username and password do not match any user in this service',
  },
  {
    scenario: 'an unknown user',
    credentials: { username: 'no_such_user', password: users.standard.password },
    error: 'Username and password do not match any user in this service',
  },
  {
    scenario: 'a missing username',
    credentials: { username: '', password: users.standard.password },
    error: 'Username is required',
  },
  {
    scenario: 'a missing password',
    credentials: { username: users.standard.username, password: '' },
    error: 'Password is required',
  },
];

test.describe('Login', { tag: '@regression' }, () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test(
    'standard user lands on the inventory',
    { tag: '@smoke' },
    async ({ page, loginPage, inventoryPage }) => {
      await loginPage.login(users.standard);

      await expect(page).toHaveURL(/\/inventory\.html$/);
      await expect(inventoryPage.title).toHaveText('Products');
    },
  );

  test('locked out user is refused', async ({ page, loginPage }) => {
    await loginPage.login(users.lockedOut);

    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Sorry, this user has been locked out.',
    );
    await expect(page).not.toHaveURL(/inventory/);
  });

  for (const { scenario, credentials, error } of invalidLogins) {
    test(`shows an error for ${scenario}`, async ({ page, loginPage }) => {
      await loginPage.login(credentials);

      await expect(loginPage.errorMessage).toHaveText(`Epic sadface: ${error}`);
      await expect(page).not.toHaveURL(/inventory/);
    });
  }

  test('protected pages redirect anonymous visitors to login', async ({
    loginPage,
    inventoryPage,
  }) => {
    await inventoryPage.goto();

    await expect(loginPage.errorMessage).toHaveText(
      "Epic sadface: You can only access '/inventory.html' when you are logged in.",
    );
  });
});
