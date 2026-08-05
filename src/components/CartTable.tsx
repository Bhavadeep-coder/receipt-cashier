import { Trash2, Tag } from 'lucide-react';
import type { CartItem } from '@/types';
import { inr, lineTotal } from '@/lib';

interface Props {
  items: CartItem[];
  onRemove: (id: string) => void;
  onQty: (id: string, delta: number) => void;
}

export default function CartTable({ items, onRemove, onQty }: Props) {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl bg-white border border-emerald-100 shadow-sm p-8 text-center">
        <p className="text-gray-400 text-sm">Your cart is empty. Add items to get started.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white border border-emerald-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100">
        <h2 className="font-semibold text-gray-900">Live Cart</h2>
        <p className="text-xs text-gray-500">{items.length} item{items.length !== 1 ? 's' : ''} in cart</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
              <th className="text-left font-medium px-5 py-3">Item</th>
              <th className="text-left font-medium px-3 py-3">Category</th>
              <th className="text-right font-medium px-3 py-3">Price</th>
              <th className="text-center font-medium px-3 py-3">Qty</th>
              <th className="text-right font-medium px-3 py-3">Disc.</th>
              <th className="text-right font-medium px-5 py-3">Total</th>
              <th className="px-3 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-emerald-50/40 transition-colors">
                <td className="px-5 py-3 font-medium text-gray-900">{item.name}</td>
                <td className="px-3 py-3">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium">
                    {item.category}
                  </span>
                </td>
                <td className="px-3 py-3 text-right text-gray-600">{inr(item.price)}</td>
                <td className="px-3 py-3">
                  <div className="flex items-center justify-center gap-1.5">
                    <button
                      onClick={() => onQty(item.id, -1)}
                      className="w-6 h-6 rounded-md border border-gray-200 hover:bg-gray-100 text-gray-600 text-xs font-bold"
                    >−</button>
                    <span className="w-6 text-center font-medium text-gray-800">{item.quantity}</span>
                    <button
                      onClick={() => onQty(item.id, 1)}
                      className="w-6 h-6 rounded-md border border-gray-200 hover:bg-gray-100 text-gray-600 text-xs font-bold"
                    >+</button>
                  </div>
                </td>
                <td className="px-3 py-3 text-right">
                  {item.discount > 0 ? (
                    <span className="inline-flex items-center gap-1 text-amber-600 text-xs font-medium">
                      <Tag className="w-3 h-3" /> {item.discount}%
                    </span>
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </td>
                <td className="px-5 py-3 text-right font-semibold text-gray-900">{inr(lineTotal(item))}</td>
                <td className="px-3 py-3 text-right">
                  <button
                    onClick={() => onRemove(item.id)}
                    className="text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
