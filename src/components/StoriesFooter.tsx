import { ORGANIZATION_INFO, RECOVERY_STORIES } from '../data/foundationData';
import { HeartPawMark, PetCompanionLineArt } from './PetMotifs';
import { SafeImage } from './SafeImage';

interface StoriesFooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export function StoriesFooter({ onNavigateSection }: StoriesFooterProps) {
  return (
    <>
      <section
        id="stories"
        aria-labelledby="stories-heading"
        className="scroll-mt-16 py-16 sm:py-28 bg-[#FDF5F7] pet-pattern-blush border-b border-[#F0D9E1]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-10 border-b border-[#F0D9E1]">
            <p className="text-sm font-medium text-[#C43E6B] mb-2">Notes from families &amp; neighbors</p>
            <h2
              id="stories-heading"
              className="text-3xl sm:text-4xl font-normal tracking-tight text-[#2D1F25]"
            >
              Small recoveries that stayed with us.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {RECOVERY_STORIES.map((story) => (
              <article
                key={story.id}
                className="bg-white border border-[#F0D9E1] rounded-[28px] overflow-hidden flex flex-col justify-between shadow-[0_12px_30px_-20px_rgba(161,47,86,0.16)]"
              >
                <div>
                  {story.imageUrl && (
                    <div className="p-3 pb-0">
                      <div className="aspect-[16/10] rounded-[18px] bg-[#F9EAF0] overflow-hidden">
                        <SafeImage
                          src={story.imageUrl}
                          alt={story.imageAlt ?? story.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  )}

                  <div className="p-6 sm:p-8 pb-0 sm:pb-0">
                    <p className="text-xs text-[#7A5F6B]">{story.dateLabel}</p>
                    <h3 className="mt-2 text-2xl font-normal text-[#2D1F25] leading-snug">
                      {story.title}
                    </h3>

                    <div className="mt-4 space-y-2.5 text-sm text-[#553F49] leading-relaxed border-y border-[#F3DFE6] py-4">
                      <p>{story.beforeSummary}</p>
                      <p className="text-[#2D1F25]">{story.outcomeSummary}</p>
                    </div>

                    <blockquote className="mt-5 font-[var(--font-display)] italic text-base sm:text-lg text-[#5C3645] leading-relaxed">
                      “{story.quote}”
                    </blockquote>
                  </div>
                </div>

                <footer className="mt-6 px-6 sm:px-8 pb-6 sm:pb-8">
                  <div className="pt-4 border-t border-[#F3DFE6] text-xs flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium text-[#2D1F25]">{story.authorName}</p>
                      <p className="text-[#7A5F6B] mt-0.5">{story.authorRole}</p>
                    </div>
                    <HeartPawMark className="w-4 h-4 text-[#E06D92] shrink-0" />
                  </div>
                </footer>
              </article>
            ))}
          </div>

          {/* Pet-native editorial line art closing frieze */}
          <div className="mt-16 flex flex-col items-center text-center">
            <PetCompanionLineArt />
            <p className="mt-3 font-[var(--font-display)] italic text-sm text-[#7A5F6B]">
              Every paw deserves a soft place to rest.
            </p>
          </div>
        </div>
      </section>

      {/* Clean, light, loving institutional footer */}
      <footer className="bg-[#FFFDFD] text-[#553F49]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#F0D9E1]">
            <div className="md:col-span-5 space-y-3">
              <p className="inline-flex items-center gap-2 font-[var(--font-display)] text-xl font-medium text-[#2D1F25]">
                <HeartPawMark className="w-6 h-6 text-[#C43E6B]" />
                <span>{ORGANIZATION_INFO.name}</span>
              </p>
              <p className="text-sm text-[#7A5F6B] leading-relaxed max-w-md">
                A neighborhood rescue home and veterinary clinic in New Delhi caring for injured,
                abandoned, and community street animals with patience and kindness.
              </p>
              <p className="text-xs text-[#7A5F6B] pt-1">{ORGANIZATION_INFO.registrationNote}</p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="font-medium text-[#2D1F25]">Around the site</p>
              <ul className="space-y-2 text-[#7A5F6B]">
                {[
                  { id: 'programs', label: 'Our Work' },
                  { id: 'pawsitive', label: 'Night Safety Collars' },
                  { id: 'adopt', label: 'Adopt an Animal' },
                  { id: 'care-basket', label: 'Pack a Care Basket' },
                  { id: 'rescue', label: 'Rescue & Helplines' },
                  { id: 'donate', label: 'Donate (80G)' },
                  { id: 'love-wall', label: 'Pawprints of Love' },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSection(link.id);
                      }}
                      className="hover:text-[#C43E6B] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <p className="font-medium text-[#2D1F25]">Visit or reach us</p>
              <address className="not-italic text-[#7A5F6B] space-y-2 leading-relaxed">
                <p>{ORGANIZATION_INFO.address}</p>
                <p>
                  24-Hour Helpline:{' '}
                  <a
                    href={ORGANIZATION_INFO.helplineHref}
                    className="tabular-nums font-medium text-[#2D1F25] underline decoration-[#DFB6C4] underline-offset-4 hover:decoration-[#C43E6B]"
                  >
                    {ORGANIZATION_INFO.helplineDisplay}
                  </a>
                </p>
                <p>
                  Email:{' '}
                  <a
                    href={`mailto:${ORGANIZATION_INFO.email}`}
                    className="text-[#2D1F25] underline decoration-[#DFB6C4] underline-offset-4 hover:decoration-[#C43E6B]"
                  >
                    {ORGANIZATION_INFO.email}
                  </a>
                </p>
              </address>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#7A5F6B]">
            <p>© {new Date().getFullYear()} {ORGANIZATION_INFO.name}. All rights reserved.</p>
            <p>Caring for Delhi&apos;s street animals with love since 2019.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
