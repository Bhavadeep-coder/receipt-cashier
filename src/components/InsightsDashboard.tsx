import { Package, TrendingUp, TrendingDown, PieChart } from 'lucide-react';
import type { CartItem } from '@/types';
import { categoryBreakdown, cheapest, inr, mostExpensive, totalQuantity } from '@/lib';

interface Props {
  items: CartItem[];
}

export default function InsightsDashboard({ items }: Props) {
  const count = totalQuantity(items);
  const max = mostExpensive(items);
  const min = cheapest(items);
  const breakdown = categoryBreakdown(items);

  const cards = [
    {
      label: 'Total Items Bought',
      value: String(count),
      icon: Package,
      color: 'emerald',
    },
    {
      label: 'Most Expensive Item',
      value: max ? max.name : '—',
      sub: max ? inr(max.price) : '',
      icon: TrendingUp,
      color: 'amber',
    },
    {
      label: 'Cheapest Item',
      value: min ? min.name : '—',
      sub: min ? inr(min.price) : '',
      icon: TrendingDown,
      color: 'sky',
    },
  ];

  const colorMap: Record<string, string> = {
    emerald: 'bg-emerald-50 text-emerald-700',
    amber: 'bg-amber-50 text-amber-700',
    sky: 'bg-sky-50 text-sky-700',
  };

  return (
    <div className="rounded-2xl bg-white border border-emerald-100 shadow-sm p-5">
      <div className="flex items-center gap-2 mb-4">
        <PieChart className="w-5 h-5 text-emerald-600" />
        <h2 className="font-semibold text-gray-900">Customer Insights</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="rounded-xl border border-gray-100 p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${colorMap[c.color]}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[11px] text-gray-500 font-medium">{c.label}</span>
              </div>
              <p className="font-bold text-gray-900 text-sm">{c.value}</p>
              {c.sub && <p className="text-xs text-gray-500">{c.sub}</p>}
            </div>
          );
        })}
      </div>

      <div>
        <h3 className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">Spending by Category</h3>
        {breakdown.length === 0 ? (
          <p className="text-sm text-gray-400">No spending data yet.</p>
        ) : (
          <div className="space-y-2.5">
            {breakdown.map((b) => (
              <div key={b.category}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-gray-700">{b.category}</span>
                  <span className="text-gray-500">{inr(b.amount)}</span>
                </div>
                <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all duration-500"
                    style={{ width: `${b.share * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
