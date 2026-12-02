import { ArrowRight, Heart, Phone } from 'lucide-react';
import { ASSET_PATHS, IMPACT_METRICS, ORGANIZATION_INFO } from '../data/foundationData';
import { HeartPawMark } from './PetMotifs';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onDonateClick: () => void;
  onEmergencyClick: () => void;
  totalAdoptionsCount: number;
  liveRescueCount: number;
}

const HERO_PET_PREVIEW = [
  { name: 'Bruno', src: ASSET_PATHS.adoptBruno },
  { name: 'Kaju', src: ASSET_PATHS.adoptKaju },
  { name: 'Tara', src: ASSET_PATHS.adoptTara },
] as const;

export function HeroSection({
  onDonateClick,
  onEmergencyClick,
  totalAdoptionsCount,
  liveRescueCount,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-8 pb-14 sm:pt-16 sm:pb-24 bg-gradient-to-b from-[#FDF2F5] via-[#FFF9FB] to-[#FFFDFD] border-b border-[#F0D9E1]"
    >
      {/* Subtle organic rose-blush ambient bloom behind hero frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#F9DCE6]/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-24 w-[320px] h-[320px] rounded-full bg-[#FDEBF1]/60 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#7A5F6B]">
              <span className="whitespace-nowrap">Sultanpur, New Delhi</span>
              <span aria-hidden="true" className="text-[#DFB6C4]">·</span>
              <span className="whitespace-nowrap">80G Charitable Trust</span>
              <span aria-hidden="true" className="text-[#DFB6C4]">·</span>
              <span className="whitespace-nowrap">Open 24 Hours</span>
            </p>

            <h1 className="text-[clamp(2.1rem,3.9vw,3.45rem)] leading-[1.13] font-normal tracking-tight text-[#2D1F25] max-w-xl">
              A quiet place to{' '}
              <em className="italic text-[#C43E6B] font-normal">heal</em>, and a gentle hand on
              the street.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#553F49] max-w-lg">
              We are a neighborhood rescue home and clinic in New Delhi caring for hurt, hungry,
              and abandoned street animals—helping them recover with dignity, warmth, and patience.
            </p>

            <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onDonateClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#C43E6B] hover:bg-[#A12F56] rounded-full transition-all duration-150 shadow-[0_8px_20px_-6px_rgba(196,62,107,0.5)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C43E6B]"
              >
                <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Support Their Care</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onEmergencyClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#B83249] bg-[#FFF5F7] hover:bg-[#FDE6EC] border border-[#ECC4CF] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83249]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Found an Injured Animal?</span>
              </button>
            </div>

            <div className="pt-2 space-y-3">
              <p className="text-sm text-[#7A5F6B]">
                24-hour rescue helpline:{' '}
                <a
                  href={ORGANIZATION_INFO.helplineHref}
                  className="font-medium text-[#2D1F25] underline decoration-[#DFB6C4] underline-offset-4 hover:decoration-[#C43E6B] tabular-nums"
                >
                  {ORGANIZATION_INFO.helplineDisplay}
                </a>
              </p>

              {/* Pet-native preview strip linking to adoptable dogs & cats */}
              <a
                href="#adopt"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('adopt')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="group inline-flex items-center gap-3.5 pt-1 text-xs sm:text-sm text-[#553F49] hover:text-[#C43E6B] transition-colors"
              >
                <span className="flex -space-x-2.5 shrink-0">
                  {HERO_PET_PREVIEW.map((pet) => (
                    <span
                      key={pet.name}
                      className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#FFFDFD] bg-[#F9EAF0] inline-block"
                    >
                      <SafeImage
                        src={pet.src}
                        alt={pet.name}
                        loading="eager"
                        className="w-full h-full object-cover"
                      />
                    </span>
                  ))}
                </span>
                <span className="leading-snug inline-flex items-center gap-1.5 flex-wrap">
                  <span>
                    <span className="font-medium text-[#2D1F25] group-hover:text-[#C43E6B]">
                      Bruno, Kaju, Tara &amp; 2 more
                    </span>{' '}
                    are waiting for a loving home
                  </span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#C43E6B] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="relative">
              {/* Soft rose offset stationery frame behind hero photo */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-2.5 translate-x-2.5 translate-y-2.5 rounded-[30px] bg-[#F9E3EB] border border-[#F0D1DC]"
              />
              <div className="relative p-2.5 bg-white border border-[#F0D9E1] rounded-[28px] shadow-[0_18px_40px_-20px_rgba(161,47,86,0.2)]">
                <div className="aspect-[16/11] rounded-[20px] overflow-hidden bg-[#F9EAF0]">
                  <SafeImage
                    src={ASSET_PATHS.heroSanctuary}
                    alt="A volunteer kneeling in morning light gently feeding two calm rescued Indian dogs outside our Sultanpur courtyard"
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 px-2 pb-1 flex items-center justify-between gap-3 text-xs text-[#7A5F6B]">
                  <span>Morning feeding outside our courtyard in Sultanpur, New Delhi.</span>
                  <HeartPawMark className="w-4 h-4 text-[#E06D92] shrink-0" />
                </figcaption>
              </div>
            </figure>
          </div>
        </div>

        {/* Calm, unboxed horizontal numbers row */}
        <div
          aria-label="Community care summary"
          className="mt-14 pt-10 border-t border-[#F0D9E1] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6"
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
                <p className="font-[var(--font-display)] tabular-nums text-2xl sm:text-3xl font-medium text-[#C43E6B]">
                  {dynamicValue}
                </p>
                <p className="mt-1 text-sm font-medium text-[#2D1F25]">{metric.label}</p>
                <p className="mt-0.5 text-xs text-[#7A5F6B] leading-relaxed">{metric.context}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
