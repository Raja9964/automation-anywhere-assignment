export interface Product {
  id: number;
  name: string;
  priceCents: number;
}

export const TAX_RATE = 0.08;

export const products = {
  backpack: { id: 4, name: 'Sauce Labs Backpack', priceCents: 2999 },
  bikeLight: { id: 0, name: 'Sauce Labs Bike Light', priceCents: 999 },
  boltTShirt: { id: 1, name: 'Sauce Labs Bolt T-Shirt', priceCents: 1599 },
  fleeceJacket: { id: 5, name: 'Sauce Labs Fleece Jacket', priceCents: 4999 },
  onesie: { id: 2, name: 'Sauce Labs Onesie', priceCents: 799 },
  redTShirt: { id: 3, name: 'Test.allTheThings() T-Shirt (Red)', priceCents: 1599 },
} as const satisfies Record<string, Product>;

export const catalog: readonly Product[] = Object.values(products);

export const totalOf = (items: readonly Product[]): number =>
  items.reduce((sum, item) => sum + item.priceCents, 0);
