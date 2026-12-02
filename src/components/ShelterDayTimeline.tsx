import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SHELTER_DAY_MOMENTS } from '../data/foundationData';
import type { DonationDesignation, ShelterDayMoment } from '../types/foundation';
import { ShelterMomentArt } from './PetMotifs';

interface ShelterDayTimelineProps {
  onMomentAction: (
    target: ShelterDayMoment['actionTarget'],
    presetAmountInr?: number,
    presetDesignation?: DonationDesignation,
  ) => void;
}

export function ShelterDayTimeline({ onMomentAction }: ShelterDayTimelineProps) {
  const [activeId, setActiveId] = useState<string>(SHELTER_DAY_MOMENTS[0].id);
  const activeMoment =
    SHELTER_DAY_MOMENTS.find((moment) => moment.id === activeId) ?? SHELTER_DAY_MOMENTS[0];

  return (
    <section
      id="shelter-day"
      aria-labelledby="shelter-day-heading"
      className="scroll-mt-16 py-14 sm:py-22 bg-[#FFFDFD] border-b border-[#F0D9E1]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C43E6B] mb-2">
              A gentle day in Sultanpur
            </p>
            <h2
              id="shelter-day-heading"
              className="text-3xl sm:text-4xl font-normal tracking-tight text-[#2D1F25]"
            >
              From warm morning bowls to midnight watch.
            </h2>
          </div>
          <p className="text-sm text-[#7A5F6B] max-w-sm">
            Tap any hour below to peek inside a calm day at our rescue courtyard.
          </p>
        </div>

        {/* Interactive 5-hour storybook rail (2+2+1 balanced grid on mobile, 5 cols on sm+) */}
        <div
          role="tablist"
          aria-label="Hours of the day at Animal Foundation"
          className="mt-7 sm:mt-8 grid grid-cols-2 sm:grid-cols-5 gap-2.5"
        >
          {SHELTER_DAY_MOMENTS.map((moment, index) => {
            const active = moment.id === activeMoment.id;
            const isLast = index === SHELTER_DAY_MOMENTS.length - 1;
            return (
              <button
                key={moment.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveId(moment.id)}
                className={`text-left p-3.5 sm:p-4 rounded-2xl border transition-all duration-150 cursor-pointer ${
                  isLast ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  active
                    ? 'bg-[#C43E6B] text-white border-[#C43E6B] shadow-[0_10px_22px_-10px_rgba(196,62,107,0.5)]'
                    : 'bg-[#FDF5F7] text-[#2D1F25] border-[#F0D9E1] hover:bg-[#F9EAF0] hover:border-[#E4C3CF]'
                }`}
              >
                <span
                  className={`block text-xs tabular-nums font-medium ${
                    active ? 'text-[#FDEBF1]' : 'text-[#C43E6B]'
                  }`}
                >
                  0{index + 1} · {moment.timeLabel}
                </span>
                <span className="mt-1.5 block text-sm font-medium leading-snug">
                  {moment.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active hour calm editorial card */}
        <div
          role="tabpanel"
          data-testid="shelter-day-panel"
          className="mt-5 sm:mt-6 bg-gradient-to-br from-[#FDF5F7] to-[#FFF9FB] border border-[#F0D9E1] rounded-[28px] p-5 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center"
        >
          <div className="md:col-span-2 flex md:justify-center">
            <ShelterMomentArt iconKey={activeMoment.iconKey} className="w-16 h-16 sm:w-20 sm:h-20" />
          </div>

          <div className="md:col-span-7 space-y-2">
            <p className="text-xs font-medium text-[#C43E6B] tabular-nums">
              {activeMoment.timeLabel} · {activeMoment.highlight}
            </p>
            <h3 className="text-2xl sm:text-3xl font-normal text-[#2D1F25]">
              {activeMoment.title}
            </h3>
            <p className="text-sm sm:text-base text-[#553F49] leading-relaxed">
              {activeMoment.description}
            </p>
          </div>

          <div className="md:col-span-3 flex md:justify-end">
            <button
              type="button"
              onClick={() =>
                onMomentAction(
                  activeMoment.actionTarget,
                  activeMoment.presetAmountInr,
                  activeMoment.presetDesignation,
                )
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#A12F56] bg-white hover:bg-[#C43E6B] hover:text-white border border-[#E6C7D2] hover:border-[#C43E6B] rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <span>{activeMoment.actionLabel}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
