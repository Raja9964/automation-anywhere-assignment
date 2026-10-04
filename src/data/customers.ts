export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const buildCustomer = (overrides: Partial<Customer> = {}): Customer => ({
  firstName: 'Ada',
  lastName: 'Lovelace',
  postalCode: '560001',
  ...overrides,
});
