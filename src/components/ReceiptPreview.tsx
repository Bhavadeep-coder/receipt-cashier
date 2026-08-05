import { Sparkles, Lightbulb, PieChart, Package, TrendingUp, TrendingDown } from 'lucide-react';
import type { CartItem } from '@/types';
import { categoryBreakdown, cheapest, finalTotal, inr, lineTotal, loyaltyPoints, mostExpensive, subtotal, taxAmount, totalQuantity, totalSavings } from '@/lib';
import { getRecommendations } from '@/data';

interface Props {
  items: CartItem[];
}

export default function ReceiptPreview({ items }: Props) {
  const now = new Date();
  const sub = subtotal(items);
  const tax = taxAmount(items);
  const total = finalTotal(items);
  const saved = totalSavings(items);
  const recs = getRecommendations(items.map((i) => i.name));
  const count = totalQuantity(items);
  const max = mostExpensive(items);
  const min = cheapest(items);
  const breakdown = categoryBreakdown(items);

  return (
    <div className="rounded-2xl bg-stone-100 border border-stone-200 shadow-sm p-4">
      <div className="max-w-[340px] mx-auto bg-white font-mono text-[12px] text-gray-800 shadow-md rounded-md overflow-hidden">
        {/* Header */}
        <div className="px-5 pt-6 pb-4 text-center border-b border-dashed border-gray-300">
          <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-emerald-600 text-white flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold tracking-widest text-gray-900">RECEIPT CASHIER</h3>
          <p className="text-[10px] text-gray-500 mt-0.5">Premium Grocery Marketplace</p>
          <p className="text-[10px] text-gray-500">San Jose · Milpitas · South Park Victoria Dr</p>
        </div>

        {/* Timestamp */}
        <div className="px-5 py-2 flex justify-between text-[10px] text-gray-500 border-b border-dashed border-gray-300">
          <span>{now.toLocaleDateString('en-IN')}</span>
          <span>{now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
        </div>

        {/* Items */}
        <div className="px-5 py-3 border-b border-dashed border-gray-300">
          <div className="flex justify-between text-[10px] text-gray-400 mb-2 uppercase tracking-wide">
            <span>Item</span>
            <span>Amount</span>
          </div>
          {items.length === 0 ? (
            <p className="text-center text-gray-400 py-4">No items yet</p>
          ) : (
            items.map((it) => (
              <div key={it.id} className="mb-2">
                <div className="flex justify-between">
                  <span className="truncate pr-2">{it.name} ×{it.quantity}</span>
                  <span>{inr(lineTotal(it))}</span>
                </div>
                <div className="flex justify-between text-[10px] text-gray-400">
                  <span>@ {inr(it.price)}{it.discount > 0 ? ` · ${it.discount}% off` : ''}</span>
                  <span>{it.category}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Totals */}
        <div className="px-5 py-3 space-y-1 border-b border-dashed border-gray-300">
          <Row label="Subtotal" value={inr(sub)} />
          <Row label="Tax (5%)" value={inr(tax)} />
          <div className="flex justify-between font-bold text-sm pt-1">
            <span>TOTAL</span>
            <span>{inr(total)}</span>
          </div>
        </div>

        {/* Savings Banner */}
        {saved > 0 && (
          <div className="mx-4 my-3 px-3 py-2 rounded-md bg-amber-50 border border-amber-200 text-center">
            <p className="text-amber-700 font-bold text-[11px]">
              ★ You saved {inr(saved)} today!
            </p>
          </div>
        )}

        {/* Loyalty Points */}
        <div className="mx-4 my-3 px-3 py-2 rounded-md bg-emerald-50 border border-emerald-200 text-center">
          <p className="text-emerald-700 font-bold text-[11px]">
            ⭐ Points earned this visit: {loyaltyPoints(items)}
          </p>
        </div>

        {/* Customer Insights */}
        <div className="mx-4 my-3 rounded-lg overflow-hidden border border-emerald-300 shadow-sm">
          <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 px-3 py-2 flex items-center gap-1.5">
            <PieChart className="w-3.5 h-3.5 text-white" />
            <h3 className="text-[11px] font-bold text-white uppercase tracking-wide">Customer Insights</h3>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-3 space-y-2">
            <div className="grid grid-cols-3 gap-1.5">
              <div className="rounded-md bg-white/80 border border-emerald-100 p-2 text-center">
                <Package className="w-3.5 h-3.5 text-emerald-600 mx-auto mb-1" />
                <p className="text-[9px] text-gray-500 uppercase tracking-wide">Items</p>
                <p className="font-bold text-gray-900 text-sm">{count}</p>
              </div>
              <div className="rounded-md bg-white/80 border border-amber-100 p-2 text-center">
                <TrendingUp className="w-3.5 h-3.5 text-amber-600 mx-auto mb-1" />
                <p className="text-[9px] text-gray-500 uppercase tracking-wide">Top Item</p>
                <p className="font-bold text-gray-900 text-[11px] leading-tight truncate">{max ? max.name : '—'}</p>
                {max && <p className="text-[9px] text-amber-600 font-semibold">{inr(max.price)}</p>}
              </div>
              <div className="rounded-md bg-white/80 border border-sky-100 p-2 text-center">
                <TrendingDown className="w-3.5 h-3.5 text-sky-600 mx-auto mb-1" />
                <p className="text-[9px] text-gray-500 uppercase tracking-wide">Best Value</p>
                <p className="font-bold text-gray-900 text-[11px] leading-tight truncate">{min ? min.name : '—'}</p>
                {min && <p className="text-[9px] text-sky-600 font-semibold">{inr(min.price)}</p>}
              </div>
            </div>
            {breakdown.length > 0 && (
              <div className="pt-1">
                <p className="text-[9px] text-gray-500 uppercase tracking-wide mb-1.5 font-medium">Spending Breakdown</p>
                <div className="space-y-1.5">
                  {breakdown.map((b) => (
                    <div key={b.category}>
                      <div className="flex justify-between text-[10px] mb-0.5">
                        <span className="font-medium text-gray-700">{b.category}</span>
                        <span className="text-gray-500 font-semibold">{inr(b.amount)}</span>
                      </div>
                      <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all duration-500"
                          style={{ width: `${Math.max(b.share * 100, 4)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Smart Recommendations */}
        {recs.length > 0 && (
          <div className="mx-4 my-3 border-t border-dashed border-gray-300 pt-3">
            <div className="flex items-center gap-1.5 mb-2">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <h3 className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">You May Also Like</h3>
            </div>
            <div className="space-y-1.5">
              {recs.slice(0, 4).map((r) => (
                <div key={r.name} className="flex justify-between items-center text-[11px]">
                  <div>
                    <p className="font-medium text-gray-800">{r.name}</p>
                    <p className="text-[10px] text-gray-400">{r.reason}</p>
                  </div>
                  <span className="text-gray-600">{inr(r.price)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="px-5 pb-5 pt-2 text-center text-[10px] text-gray-400">
          <p>Thank you for shopping with us!</p>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-gray-600">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
