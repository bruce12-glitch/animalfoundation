import { useState } from 'react';
import { ArrowRight, Heart, Minus, Plus, RotateCcw } from 'lucide-react';
import { CARE_BASKET_ITEMS } from '../data/foundationData';
import type { DonationDesignation } from '../types/foundation';
import { calculateCareBasketSummary, formatInr } from '../utils/foundationLogic';
import { CareBasketItemArt, HeartPawMark } from './PetMotifs';

interface CareBasketSectionProps {
  onGiftBasket: (
    amountInr: number,
    designation: DonationDesignation,
    careNote: string,
  ) => void;
}

const QUICK_BUNDLES = [
  {
    id: 'puppy-welcome',
    label: 'Puppy Welcome Kit',
    quantities: { 'basket-bowl': 3, 'basket-blanket': 1, 'basket-matka': 1 },
  },
  {
    id: 'winter-warmth',
    label: 'Winter Warmth Pack',
    quantities: { 'basket-coat': 2, 'basket-blanket': 1, 'basket-bowl': 2 },
  },
  {
    id: 'street-guardian',
    label: 'Night Street Guardian',
    quantities: { 'basket-collar': 5, 'basket-bowl': 4, 'basket-clinic': 1 },
  },
] as const;

export function CareBasketSection({ onGiftBasket }: CareBasketSectionProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'basket-bowl': 2,
    'basket-blanket': 1,
  });
  const [careNote, setCareNote] = useState('');

  const summary = calculateCareBasketSummary(CARE_BASKET_ITEMS, quantities);

  const adjustQuantity = (itemId: string, delta: number) => {
    setQuantities((prev) => {
      const next = Math.min(25, Math.max(0, (prev[itemId] ?? 0) + delta));
      return { ...prev, [itemId]: next };
    });
  };

  const applyBundle = (bundleQuantities: Record<string, number>) => {
    setQuantities({ ...bundleQuantities });
  };

  const clearBasket = () => {
    setQuantities({});
    setCareNote('');
  };

  return (
    <section
      id="care-basket"
      className="scroll-mt-16 py-20 sm:py-28 bg-[#F9EAF0] border-b border-[#F0D9E1]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#EED3DD]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C43E6B] mb-2">
              Pack a Care Basket
            </p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#2D1F25]">
              Send little comforts straight to a wagging tail.
            </h2>
            <p className="mt-3 text-base text-[#553F49] leading-relaxed">
              Pick the exact meals, warm coats, soft blankets, or water bowls you want to share
              with our Sultanpur courtyard, and add a loving note for the caretakers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {QUICK_BUNDLES.map((bundle) => (
              <button
                key={bundle.id}
                type="button"
                onClick={() => applyBundle(bundle.quantities)}
                className="px-3.5 py-2 text-xs font-medium text-[#A12F56] bg-white hover:bg-[#FDEBF1] border border-[#E6C7D2] rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                {bundle.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: Illustrated pet care item cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CARE_BASKET_ITEMS.map((item) => {
              const qty = quantities[item.id] ?? 0;
              const selected = qty > 0;
              return (
                <div
                  key={item.id}
                  className={`p-5 rounded-[24px] border bg-white transition-all duration-150 flex flex-col justify-between gap-4 ${
                    selected
                      ? 'border-[#C43E6B] shadow-[0_12px_26px_-18px_rgba(196,62,107,0.4)]'
                      : 'border-[#EED3DD]'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <CareBasketItemArt iconKey={item.iconKey} className="w-12 h-12 shrink-0" />
                    <div className="min-w-0">
                      <h3 className="text-base font-medium text-[#2D1F25] leading-snug">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#7A5F6B] leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#F7E5EC] flex items-center justify-between gap-3">
                    <span className="font-[var(--font-display)] tabular-nums text-lg font-medium text-[#C43E6B]">
                      {formatInr(item.unitPriceInr)}
                    </span>

                    <div className="inline-flex items-center gap-1.5 bg-[#FDF5F7] border border-[#F0D9E1] rounded-full p-1">
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        disabled={qty === 0}
                        onClick={() => adjustQuantity(item.id, -1)}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#A12F56] hover:bg-white disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span
                        data-testid={`basket-qty-${item.id}`}
                        className="min-w-[1.5rem] text-center text-sm font-medium tabular-nums text-[#2D1F25]"
                      >
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Add ${item.name}`}
                        onClick={() => adjustQuantity(item.id, 1)}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-full bg-[#C43E6B] text-white hover:bg-[#A12F56] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 5 cols: Warm woven stationery Care Basket summary */}
          <div className="lg:col-span-5 bg-white border border-[#EED3DD] rounded-[28px] p-6 sm:p-8 shadow-[0_16px_36px_-22px_rgba(161,47,86,0.22)]">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#F3DFE6]">
              <div className="flex items-center gap-2.5">
                <HeartPawMark className="w-6 h-6 text-[#C43E6B]" />
                <div>
                  <h3 className="text-xl font-normal text-[#2D1F25]">Your Love Basket</h3>
                  <p className="text-xs text-[#7A5F6B] tabular-nums">
                    {summary.totalItems} {summary.totalItems === 1 ? 'comfort item' : 'comfort items'} packed
                  </p>
                </div>
              </div>

              {summary.totalItems > 0 && (
                <button
                  type="button"
                  onClick={clearBasket}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#7A5F6B] hover:text-[#C43E6B] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {summary.lines.length === 0 ? (
              <div className="py-10 text-center space-y-2">
                <p className="text-sm font-medium text-[#2D1F25]">Your basket is waiting</p>
                <p className="text-xs text-[#7A5F6B] max-w-xs mx-auto leading-relaxed">
                  Tap + on any meal, blanket, or coat on the left—or choose a quick pack above.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#F9EAF0] text-sm my-3">
                {summary.lines.map((line) => (
                  <li key={line.item.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium text-[#2D1F25]">{line.item.name}</p>
                      <p className="text-xs text-[#7A5F6B] tabular-nums">
                        {line.quantity} × {formatInr(line.item.unitPriceInr)}
                      </p>
                    </div>
                    <span className="tabular-nums font-medium text-[#2D1F25]">
                      {formatInr(line.subtotalInr)}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-4 pt-4 border-t border-[#F3DFE6] space-y-4">
              <div>
                <label
                  htmlFor="basket-love-note"
                  className="block text-xs font-medium text-[#553F49] mb-1.5"
                >
                  Optional love note for our caretakers
                </label>
                <input
                  id="basket-love-note"
                  type="text"
                  maxLength={120}
                  value={careNote}
                  onChange={(e) => setCareNote(e.target.value)}
                  placeholder="e.g., Give Bruno & Sheru an extra belly rub!"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] placeholder:text-[#7A5F6B] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                />
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#2D1F25]">Basket Total</p>
                  <p className="text-xs text-[#7A5F6B]">Minimum ₹100 for 80G receipt</p>
                </div>
                <p
                  data-testid="care-basket-total"
                  className="font-[var(--font-display)] tabular-nums text-2xl font-medium text-[#C43E6B]"
                >
                  {formatInr(summary.totalInr)}
                </p>
              </div>

              <button
                type="button"
                disabled={summary.totalInr < 100}
                onClick={() =>
                  onGiftBasket(
                    summary.totalInr,
                    summary.recommendedDesignation,
                    careNote.trim(),
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#C43E6B] hover:bg-[#A12F56] disabled:opacity-45 disabled:cursor-not-allowed rounded-full transition-colors duration-150 shadow-[0_8px_18px_-6px_rgba(196,62,107,0.45)] cursor-pointer whitespace-nowrap"
              >
                <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>
                  {summary.totalInr >= 100
                    ? `Gift This Care Basket (${formatInr(summary.totalInr)})`
                    : 'Add at least ₹100 to Gift'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
