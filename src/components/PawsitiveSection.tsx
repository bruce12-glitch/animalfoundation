import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSET_PATHS } from '../data/foundationData';
import {
  PAWSITIVE_COSTS,
  calculatePawsitiveImpact,
  formatInr,
} from '../utils/foundationLogic';
import { CollarHeartEmblem } from './PetMotifs';
import { SafeImage } from './SafeImage';

interface PawsitiveSectionProps {
  onSponsorPawsitive: (amountInr: number, dogCount: number) => void;
}

const PRESET_DOG_COUNTS = [5, 10, 25, 50] as const;

export function PawsitiveSection({ onSponsorPawsitive }: PawsitiveSectionProps) {
  const [dogCount, setDogCount] = useState<number>(5);
  const breakdown = calculatePawsitiveImpact(dogCount);

  return (
    <section
      id="pawsitive"
      className="scroll-mt-16 py-20 sm:py-28 bg-[#F9EAF0] border-b border-[#F0D9E1]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left narrative + natural dusk photograph */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#C43E6B] mb-2">
                Pawsitive Protectors · Night Safety
              </p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#2D1F25]">
                Helping street dogs stay seen and safe after dark.
              </h2>
              <p className="mt-3 text-base text-[#553F49] leading-relaxed">
                Most road injuries happen at dusk when drivers simply cannot see a resting dog in
                time. Every Sunday evening, neighbors walk local lanes fitting bright reflective
                collars, giving anti-rabies shots, and deworming whole street packs.
              </p>
            </div>

            <figure className="p-2.5 bg-white border border-[#EED3DD] rounded-[24px] shadow-[0_14px_30px_-18px_rgba(161,47,86,0.2)]">
              <div className="aspect-[4/3] rounded-[16px] overflow-hidden bg-[#F4DFE7]">
                <SafeImage
                  src={ASSET_PATHS.pawsitiveCollar}
                  alt="A gentle Indian street dog walking along a quiet evening lane wearing a bright glowing reflective safety collar"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 px-1.5 pb-1 text-xs text-[#7A5F6B]">
                One reflective collar catches headlights from over 100 meters away.
              </figcaption>
            </figure>
          </div>

          {/* Right crisp white sponsorship calculator with pet-native collar emblem */}
          <div className="lg:col-span-6 bg-white border border-[#EED3DD] rounded-[28px] p-6 sm:p-8 shadow-[0_16px_36px_-20px_rgba(161,47,86,0.18)]">
            <div className="flex items-start gap-4">
              <CollarHeartEmblem className="w-12 h-12 shrink-0" />
              <div>
                <h3 className="text-2xl font-normal text-[#2D1F25]">
                  Protect a neighborhood pack
                </h3>
                <p className="mt-1.5 text-sm text-[#7A5F6B] leading-relaxed">
                  {formatInr(PAWSITIVE_COSTS.totalPerDogInr)} covers one reflective collar, one
                  anti-rabies vaccine, and deworming for a community dog.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <span className="block text-xs font-medium text-[#7A5F6B] mb-2.5">
                Choose how many dogs to help
              </span>
              <div
                role="group"
                aria-label="Preset number of dogs to sponsor"
                className="grid grid-cols-2 sm:grid-cols-4 gap-2"
              >
                {PRESET_DOG_COUNTS.map((count) => {
                  const active = breakdown.dogCount === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setDogCount(count)}
                      className={`py-2.5 px-3 rounded-xl text-sm font-medium tabular-nums transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#C43E6B] text-white shadow-[0_4px_12px_-4px_rgba(196,62,107,0.45)]'
                          : 'bg-[#FDF5F7] text-[#553F49] hover:bg-[#F7E3EB]'
                      }`}
                    >
                      {count} dogs
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-xs text-[#7A5F6B] mb-2">
                <label htmlFor="pawsitive-dog-count">Or choose any number (1–100)</label>
                <span className="tabular-nums text-sm font-medium text-[#2D1F25]">
                  {breakdown.dogCount} {breakdown.dogCount === 1 ? 'dog' : 'dogs'}
                </span>
              </div>
              <input
                id="pawsitive-dog-count"
                type="range"
                min={1}
                max={100}
                value={Math.min(100, breakdown.dogCount)}
                onChange={(e) => setDogCount(Number(e.target.value))}
                className="w-full accent-[#C43E6B] cursor-pointer"
              />
            </div>

            <dl className="mt-6 border-t border-[#F3DFE6] divide-y divide-[#F9EAF0] text-sm">
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#7A5F6B]">
                  Reflective safety collars ({breakdown.dogCount} × ₹120)
                </dt>
                <dd className="tabular-nums text-[#2D1F25] font-medium shrink-0">
                  {formatInr(breakdown.collarCost)}
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#7A5F6B]">
                  Anti-rabies vaccine doses ({breakdown.dogCount} × ₹130)
                </dt>
                <dd className="tabular-nums text-[#2D1F25] font-medium shrink-0">
                  {formatInr(breakdown.vaccineCost)}
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#7A5F6B]">
                  Deworming medicine ({breakdown.dogCount} × ₹50)
                </dt>
                <dd className="tabular-nums text-[#2D1F25] font-medium shrink-0">
                  {formatInr(breakdown.dewormingCost)}
                </dd>
              </div>
              <div className="py-4 flex items-center justify-between gap-4">
                <dt className="font-medium text-[#2D1F25]">Total cost</dt>
                <dd
                  data-testid="pawsitive-total"
                  className="font-[var(--font-display)] tabular-nums text-2xl font-medium text-[#C43E6B] shrink-0"
                >
                  {formatInr(breakdown.totalInr)}
                </dd>
              </div>
            </dl>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => onSponsorPawsitive(breakdown.totalInr, breakdown.dogCount)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#C43E6B] hover:bg-[#A12F56] rounded-full transition-colors duration-150 shadow-[0_8px_18px_-6px_rgba(196,62,107,0.45)] cursor-pointer whitespace-nowrap"
              >
                <span>
                  Sponsor {breakdown.dogCount} {breakdown.dogCount === 1 ? 'Dog' : 'Dogs'} (
                  {formatInr(breakdown.totalInr)})
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <p className="mt-2.5 text-xs text-[#7A5F6B] text-center">
                Pre-fills the donation form below with your chosen pack.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
