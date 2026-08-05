import { Lightbulb, Plus } from 'lucide-react';
import { getRecommendations } from '@/data';
import type { CartItem } from '@/types';
import { inr } from '@/lib';

interface Props {
  items: CartItem[];
  onAdd: (name: string, category: CartItem['category'], price: number) => void;
}

export default function RecommendationPanel({ items, onAdd }: Props) {
  const recs = getRecommendations(items.map((i) => i.name));

  return (
    <div className="rounded-2xl bg-white border border-emerald-100 shadow-sm p-5">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-5 h-5 text-amber-500" />
        <h2 className="font-semibold text-gray-900">Smart Recommendations</h2>
      </div>

      {recs.length === 0 ? (
        <p className="text-sm text-gray-400">
          Add items to your cart to see personalized suggestions.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {recs.map((r) => (
            <div
              key={r.name}
              className="rounded-xl border border-gray-100 p-3 flex items-center justify-between hover:border-emerald-200 hover:bg-emerald-50/30 transition-colors"
            >
              <div>
                <p className="font-medium text-gray-900 text-sm">{r.name}</p>
                <p className="text-xs text-gray-500">{r.category} · {inr(r.price)}</p>
                <p className="text-[11px] text-emerald-600 mt-0.5">{r.reason}</p>
              </div>
              <button
                onClick={() => onAdd(r.name, r.category, r.price)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium transition-colors"
              >
                <Plus className="w-3 h-3" /> Add
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
