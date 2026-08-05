import { useMemo, useRef, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { CATALOG, CATEGORIES } from '@/data';
import type { CartItem, Category } from '@/types';

interface Props {
  onAdd: (item: CartItem) => void;
}

export default function CashierInputPanel({ onAdd }: Props) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Category>('Grains');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [discount, setDiscount] = useState(false);
  const [discountPct, setDiscountPct] = useState('10');
  const [showSuggest, setShowSuggest] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  const suggestions = useMemo(() => {
    const q = name.trim().toLowerCase();
    if (!q) return [];
    return CATALOG.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 5);
  }, [name]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const p = parseFloat(price);
    const q = parseInt(quantity, 10);
    if (!name.trim() || isNaN(p) || p <= 0 || isNaN(q) || q <= 0) return;
    onAdd({
      id: crypto.randomUUID(),
      name: name.trim(),
      category,
      price: p,
      quantity: q,
      discount: discount ? parseFloat(discountPct) || 0 : 0,
    });
    setName('');
    setPrice('');
    setQuantity('1');
    setDiscount(false);
    setShowSuggest(false);
    nameRef.current?.focus();
  }

  function applySuggestion(n: string, c: Category, p: number) {
    setName(n);
    setCategory(c);
    setPrice(String(p));
    setShowSuggest(false);
  }

  return (
    <div className="rounded-2xl bg-white border border-emerald-100 shadow-sm p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
          <Plus className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-semibold text-gray-900">Cashier Input</h2>
          <p className="text-xs text-gray-500">Add items to the cart</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <label className="block text-xs font-medium text-gray-600 mb-1">Item Name</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              ref={nameRef}
              value={name}
              onChange={(e) => { setName(e.target.value); setShowSuggest(true); }}
              onFocus={() => setShowSuggest(true)}
              placeholder="Start typing e.g. Rice, Milk…"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-sm"
            />
            {name && showSuggest && suggestions.length > 0 && (
              <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                {suggestions.map((s) => (
                  <button
                    type="button"
                    key={s.name}
                    onClick={() => applySuggestion(s.name, s.category, s.price)}
                    className="w-full flex items-center justify-between px-3 py-2.5 text-sm hover:bg-emerald-50 text-left"
                  >
                    <span className="font-medium text-gray-800">{s.name}</span>
                    <span className="text-xs text-gray-500">{s.category} · ${s.price}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Category</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              placeholder="e.g. Dairy, Grains…"
              list="category-suggestions"
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-sm"
            />
            <datalist id="category-suggestions">
              {CATEGORIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Price ($)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0.00"
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Quantity</label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-sm"
          />
        </div>

        <div className="flex items-center justify-between rounded-xl border border-gray-200 px-3 py-2.5">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={discount}
              onChange={(e) => setDiscount(e.target.checked)}
              className="w-4 h-4 accent-emerald-600"
            />
            Apply Discount
          </label>
          {discount && (
            <div className="flex items-center gap-1">
              <input
                type="number"
                min="0"
                max="100"
                value={discountPct}
                onChange={(e) => setDiscountPct(e.target.value)}
                className="w-16 px-2 py-1.5 rounded-lg border border-gray-200 outline-none text-sm text-right"
              />
              <span className="text-sm text-gray-500">%</span>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add to Cart
        </button>
      </form>
    </div>
  );
}
