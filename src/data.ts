import type { CatalogProduct, Category, Recommendation } from './types';

export const CATEGORIES: Category[] = [
  'Grains',
  'Dairy',
  'Bakery',
  'Fruits',
  'Vegetables',
  'Meat',
  'Pantry',
  'Beverages',
];

// Prices reflect Apni Mandi (apnimandi.net) Bay Area Indian grocery store pricing
export const CATALOG: CatalogProduct[] = [
  { name: 'Basmati Rice 10lb', category: 'Grains', price: 14.99 },
  { name: 'Sona Masoori Rice 10lb', category: 'Grains', price: 11.99 },
  { name: 'Wheat Atta 10lb', category: 'Grains', price: 8.99 },
  { name: 'Toor Dal 4lb', category: 'Grains', price: 7.49 },
  { name: 'Moong Dal 2lb', category: 'Grains', price: 4.99 },
  { name: 'Chana Dal 2lb', category: 'Grains', price: 4.49 },
  { name: 'Whole Milk 1gal', category: 'Dairy', price: 4.49 },
  { name: 'Paneer 1lb', category: 'Dairy', price: 6.99 },
  { name: 'Yogurt 32oz', category: 'Dairy', price: 3.49 },
  { name: 'Butter 1lb', category: 'Dairy', price: 5.49 },
  { name: 'Cheese Block 8oz', category: 'Dairy', price: 4.99 },
  { name: 'Naan 4ct', category: 'Bakery', price: 2.99 },
  { name: 'Roti 10ct', category: 'Bakery', price: 3.49 },
  { name: 'Samosa 6ct', category: 'Bakery', price: 5.99 },
  { name: 'Banana 1lb', category: 'Fruits', price: 0.69 },
  { name: 'Apple 3lb', category: 'Fruits', price: 3.99 },
  { name: 'Mango 2lb', category: 'Fruits', price: 4.99 },
  { name: 'Orange 4lb', category: 'Fruits', price: 4.49 },
  { name: 'Tomato 2lb', category: 'Vegetables', price: 2.49 },
  { name: 'Onion 3lb', category: 'Vegetables', price: 2.99 },
  { name: 'Potato 5lb', category: 'Vegetables', price: 3.49 },
  { name: 'Okra 1lb', category: 'Vegetables', price: 2.99 },
  { name: 'Spinach 1lb', category: 'Vegetables', price: 1.99 },
  { name: 'Green Chili 4oz', category: 'Vegetables', price: 0.99 },
  { name: 'Chicken Drumsticks 2lb', category: 'Meat', price: 6.99 },
  { name: 'Ground Chicken 1lb', category: 'Meat', price: 4.99 },
  { name: 'Eggs 1doz', category: 'Meat', price: 3.49 },
  { name: 'Cooking Oil 5lb', category: 'Pantry', price: 12.99 },
  { name: 'Garam Masala 7oz', category: 'Pantry', price: 3.99 },
  { name: 'Turmeric Powder 7oz', category: 'Pantry', price: 2.49 },
  { name: 'Sugar 4lb', category: 'Pantry', price: 3.99 },
  { name: 'Salt 2lb', category: 'Pantry', price: 1.49 },
  { name: 'Tea 100ct', category: 'Beverages', price: 5.99 },
  { name: 'Coffee 14oz', category: 'Beverages', price: 7.99 },
  { name: 'Mango Juice 1L', category: 'Beverages', price: 2.99 },
];

// Map item name -> recommendations (pairs well with common Indian cooking)
const RECO_MAP: Record<string, { name: string; category: Category; price: number }[]> = {
  'Basmati Rice 10lb': [
    { name: 'Toor Dal 4lb', category: 'Grains', price: 7.49 },
    { name: 'Cooking Oil 5lb', category: 'Pantry', price: 12.99 },
    { name: 'Garam Masala 7oz', category: 'Pantry', price: 3.99 },
  ],
  'Whole Milk 1gal': [
    { name: 'Tea 100ct', category: 'Beverages', price: 5.99 },
    { name: 'Paneer 1lb', category: 'Dairy', price: 6.99 },
    { name: 'Yogurt 32oz', category: 'Dairy', price: 3.49 },
  ],
  'Roti 10ct': [
    { name: 'Butter 1lb', category: 'Dairy', price: 5.49 },
    { name: 'Paneer 1lb', category: 'Dairy', price: 6.99 },
    { name: 'Garam Masala 7oz', category: 'Pantry', price: 3.99 },
  ],
  'Apple 3lb': [
    { name: 'Banana 1lb', category: 'Fruits', price: 0.69 },
    { name: 'Orange 4lb', category: 'Fruits', price: 4.49 },
    { name: 'Mango Juice 1L', category: 'Beverages', price: 2.99 },
  ],
  'Chicken Drumsticks 2lb': [
    { name: 'Garam Masala 7oz', category: 'Pantry', price: 3.99 },
    { name: 'Basmati Rice 10lb', category: 'Grains', price: 14.99 },
    { name: 'Onion 3lb', category: 'Vegetables', price: 2.99 },
  ],
  'Paneer 1lb': [
    { name: 'Tomato 2lb', category: 'Vegetables', price: 2.49 },
    { name: 'Naan 4ct', category: 'Bakery', price: 2.99 },
    { name: 'Garam Masala 7oz', category: 'Pantry', price: 3.99 },
  ],
  'Toor Dal 4lb': [
    { name: 'Basmati Rice 10lb', category: 'Grains', price: 14.99 },
    { name: 'Turmeric Powder 7oz', category: 'Pantry', price: 2.49 },
  ],
  'Cooking Oil 5lb': [
    { name: 'Mustard Oil 1L', category: 'Pantry', price: 5.99 },
    { name: 'Garam Masala 7oz', category: 'Pantry', price: 3.99 },
  ],
};

export function getRecommendations(cartNames: string[]): Recommendation[] {
  const seen = new Set(cartNames.map((n) => n.toLowerCase()));
  const out: Recommendation[] = [];
  for (const name of cartNames) {
    const recs = RECO_MAP[name] ?? [];
    for (const r of recs) {
      if (seen.has(r.name.toLowerCase())) continue;
      seen.add(r.name.toLowerCase());
      out.push({ ...r, reason: `Pairs well with ${name.split(' ')[0]}` });
    }
  }
  return out.slice(0, 6);
}
