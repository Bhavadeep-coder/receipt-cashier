import { useState } from 'react';
import { ShoppingBag, Store } from 'lucide-react';
import CashierInputPanel from '@/components/CashierInputPanel';
import CartTable from '@/components/CartTable';
import ReceiptPreview from '@/components/ReceiptPreview';
import type { CartItem } from '@/types';

export default function App() {
  const [items, setItems] = useState<CartItem[]>([]);
  function addItem(item: CartItem) {
    setItems((prev) => [...prev, item]);
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  function changeQty(id: string, delta: number) {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i))
        .filter((i) => i.quantity > 0)
    );
  }

  function quickAdd(name: string, category: CartItem['category'], price: number) {
    addItem({
      id: crypto.randomUUID(),
      name,
      category,
      price,
      quantity: 1,
      discount: 0,
    });
  }

  return (
    <div className="min-h-screen bg-stone-50 text-gray-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">Receipt Cashier</h1>
              <p className="text-[11px] text-gray-500">Smart Receipt & POS Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <ShoppingBag className="w-4 h-4 text-emerald-600" />
            <span className="font-medium">{items.length} items</span>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Input + Cart */}
          <div className="lg:col-span-5 space-y-5">
            <CashierInputPanel onAdd={addItem} />
            <CartTable items={items} onRemove={removeItem} onQty={changeQty} />
          </div>

          {/* Middle: Receipt */}
          <div className="lg:col-span-7 space-y-5">
            <ReceiptPreview items={items} />
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-center text-xs text-gray-400">
        Receipt Cashier Smart Receipt System · Prototype
      </footer>
    </div>
  );
}
