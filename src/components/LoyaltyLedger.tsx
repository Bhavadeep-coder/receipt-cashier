import { Award, User } from 'lucide-react';
import type { CartItem } from '@/types';
import { finalTotal, inr, loyaltyPoints } from '@/lib';

interface Props {
  items: CartItem[];
  basePoints: number;
}

export default function LoyaltyLedger({ items, basePoints }: Props) {
  const earned = loyaltyPoints(items);
  const total = basePoints + earned;
  const tier = total >= 2000 ? 'Gold' : total >= 1000 ? 'Silver' : 'Bronze';
  const tierColor = total >= 2000 ? 'bg-amber-100 text-amber-700' : total >= 1000 ? 'bg-gray-200 text-gray-700' : 'bg-orange-100 text-orange-700';

  return (
    <div className="rounded-2xl bg-white border border-emerald-100 shadow-sm p-5">
      <div className="flex items-center gap-2 mb-4">
        <Award className="w-5 h-5 text-emerald-600" />
        <h2 className="font-semibold text-gray-900">Loyalty Program</h2>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center">
          <User className="w-6 h-6" />
        </div>
        <div>
          <p className="font-semibold text-gray-900">Aarav Sharma</p>
          <span className={`inline-block mt-0.5 px-2 py-0.5 rounded-full text-[11px] font-medium ${tierColor}`}>
            {tier} Member
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-gray-50 p-3">
          <p className="text-[10px] text-gray-500 uppercase">Previous</p>
          <p className="font-bold text-gray-800">{basePoints}</p>
        </div>
        <div className="rounded-xl bg-emerald-50 p-3">
          <p className="text-[10px] text-emerald-600 uppercase">Earned Now</p>
          <p className="font-bold text-emerald-700">+{earned}</p>
        </div>
        <div className="rounded-xl bg-emerald-600 p-3 text-white">
          <p className="text-[10px] uppercase opacity-80">Total</p>
          <p className="font-bold">{total}</p>
        </div>
      </div>

      <p className="text-xs text-gray-500 mt-3">
        Earn 1 point per $10 spent · Current purchase: {inr(finalTotal(items))}
      </p>
    </div>
  );
}
