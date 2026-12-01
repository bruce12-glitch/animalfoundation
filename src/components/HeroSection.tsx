import { ArrowRight, Phone } from 'lucide-react';
import { ASSET_PATHS, IMPACT_METRICS, ORGANIZATION_INFO } from '../data/foundationData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onDonateClick: () => void;
  onEmergencyClick: () => void;
  totalAdoptionsCount: number;
  liveRescueCount: number;
}

export function HeroSection({
  onDonateClick,
  onEmergencyClick,
  totalAdoptionsCount,
  liveRescueCount,
}: HeroSectionProps) {
  return (
    <section id="top" className="pt-10 pb-16 sm:pt-14 sm:pb-24 bg-white border-b border-[#E7E1D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#6E655D]">
              <span className="whitespace-nowrap">Sultanpur, New Delhi</span>
              <span aria-hidden="true" className="text-[#D2C9BC]">·</span>
              <span className="whitespace-nowrap">80G Charitable Trust</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#D2C9BC]">·</span>
              <span className="whitespace-nowrap">Open 24 Hours</span>
            </p>

            <h1 className="text-[clamp(2.2rem,3.8vw,3.35rem)] leading-[1.15] font-normal tracking-tight text-[#2B2623] max-w-xl">
              A quiet place to heal, and a gentle hand on the street.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#4E4640] max-w-lg">
              We are a neighborhood rescue home and clinic in New Delhi caring for hurt, hungry,
              and abandoned street animals—helping them recover with dignity, warmth, and patience.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onDonateClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#3D7A63] hover:bg-[#2F614E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D7A63]"
              >
                <span>Support Their Care</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onEmergencyClick}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#C44D42] bg-[#FDF4F3] hover:bg-[#FAE6E3] border border-[#F0D2CE] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C44D42]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Found an Injured Animal?</span>
              </button>
            </div>

            <p className="text-sm text-[#6E655D] pt-1">
              24-hour rescue helpline:{' '}
              <a
                href={ORGANIZATION_INFO.helplineHref}
                className="font-medium text-[#2B2623] underline decoration-[#D2C9BC] underline-offset-4 hover:decoration-[#3D7A63] tabular-nums"
              >
                {ORGANIZATION_INFO.helplineDisplay}
              </a>
            </p>
          </div>

          <div className="lg:col-span-6">
            <figure>
              <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-[#F3EFE8]">
                <SafeImage
                  src={ASSET_PATHS.heroSanctuary}
                  alt="A volunteer kneeling in morning light gently feeding two calm rescued Indian dogs outside our Sultanpur courtyard"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#6E655D]">
                Morning feeding outside our courtyard in Sultanpur, New Delhi.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Calm, unboxed horizontal numbers row */}
        <div
          aria-label="Community care summary"
          className="mt-14 pt-10 border-t border-[#E7E1D8] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6"
        >
          {IMPACT_METRICS.map((metric, idx) => {
            const dynamicValue =
              idx === 0
                ? `${(14820 + liveRescueCount).toLocaleString('en-IN')}+`
                : idx === 2
                  ? `${(1950 + totalAdoptionsCount).toLocaleString('en-IN')}+`
                  : idx === 1
                    ? '6,400+'
                    : metric.value;

            return (
              <div key={metric.label}>
                <p className="font-[var(--font-display)] tabular-nums text-2xl sm:text-3xl font-medium text-[#3D7A63]">
                  {dynamicValue}
                </p>
                <p className="mt-1 text-sm font-medium text-[#2B2623]">{metric.label}</p>
                <p className="mt-0.5 text-xs text-[#6E655D] leading-relaxed">{metric.context}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
