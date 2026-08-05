import type { CartItem } from './types';

export const TAX_RATE = 0.05;
export const POINTS_PER_RUPEE = 10; // 1 point per $10 spent

export function lineTotal(item: CartItem): number {
  const discounted = item.price * (1 - item.discount / 100);
  return discounted * item.quantity;
}

export function lineSavings(item: CartItem): number {
  return (item.price * item.discount) / 100 * item.quantity;
}

export function subtotal(items: CartItem[]): number {
  return items.reduce((s, i) => s + lineTotal(i), 0);
}

export function totalSavings(items: CartItem[]): number {
  return items.reduce((s, i) => s + lineSavings(i), 0);
}

export function taxAmount(items: CartItem[]): number {
  return subtotal(items) * TAX_RATE;
}

export function finalTotal(items: CartItem[]): number {
  return subtotal(items) + taxAmount(items);
}

export function loyaltyPoints(items: CartItem[]): number {
  return Math.floor(finalTotal(items) / POINTS_PER_RUPEE);
}

export function totalQuantity(items: CartItem[]): number {
  return items.reduce((s, i) => s + i.quantity, 0);
}

export function mostExpensive(items: CartItem[]): CartItem | null {
  if (items.length === 0) return null;
  return items.reduce((max, i) => (i.price > max.price ? i : max));
}

export function cheapest(items: CartItem[]): CartItem | null {
  if (items.length === 0) return null;
  return items.reduce((min, i) => (i.price < min.price ? i : min));
}

export interface CategorySpend {
  category: string;
  amount: number;
  share: number; // 0-1
}

export function categoryBreakdown(items: CartItem[]): CategorySpend[] {
  const map = new Map<string, number>();
  for (const i of items) {
    map.set(i.category, (map.get(i.category) ?? 0) + lineTotal(i));
  }
  const total = [...map.values()].reduce((a, b) => a + b, 0) || 1;
  return [...map.entries()]
    .map(([category, amount]) => ({ category, amount, share: amount / total }))
    .sort((a, b) => b.amount - a.amount);
}

export function inr(n: number): string {
  return `${n.toFixed(2)}`;
}
