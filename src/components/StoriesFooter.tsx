import { PawPrint } from 'lucide-react';
import { ORGANIZATION_INFO, RECOVERY_STORIES } from '../data/foundationData';
import { SafeImage } from './SafeImage';

interface StoriesFooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export function StoriesFooter({ onNavigateSection }: StoriesFooterProps) {
  return (
    <>
      <section aria-labelledby="stories-heading" className="py-20 sm:py-28 bg-[#FAF8F4] border-b border-[#E7E1D8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-10 border-b border-[#E7E1D8]">
            <p className="text-sm font-medium text-[#3D7A63] mb-2">Notes from families &amp; neighbors</p>
            <h2
              id="stories-heading"
              className="text-3xl sm:text-4xl font-normal tracking-tight text-[#2B2623]"
            >
              Small recoveries that stayed with us.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {RECOVERY_STORIES.map((story) => (
              <article
                key={story.id}
                className="bg-white border border-[#E7E1D8] rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {story.imageUrl && (
                    <div className="aspect-[16/10] bg-[#F3EFE8] overflow-hidden">
                      <SafeImage
                        src={story.imageUrl}
                        alt={story.imageAlt ?? story.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-6 sm:p-8 pb-0 sm:pb-0">
                    <p className="text-xs text-[#6E655D]">{story.dateLabel}</p>
                    <h3 className="mt-2 text-2xl font-normal text-[#2B2623] leading-snug">
                      {story.title}
                    </h3>

                    <div className="mt-4 space-y-2.5 text-sm text-[#4E4640] leading-relaxed border-y border-[#EFEAE2] py-4">
                      <p>{story.beforeSummary}</p>
                      <p className="text-[#2B2623]">{story.outcomeSummary}</p>
                    </div>

                    <blockquote className="mt-5 font-[var(--font-display)] italic text-base sm:text-lg text-[#3D4A42] leading-relaxed">
                      “{story.quote}”
                    </blockquote>
                  </div>
                </div>

                <footer className="mt-6 px-6 sm:px-8 pb-6 sm:pb-8">
                  <div className="pt-4 border-t border-[#EFEAE2] text-xs">
                    <p className="font-medium text-[#2B2623]">{story.authorName}</p>
                    <p className="text-[#6E655D] mt-0.5">{story.authorRole}</p>
                  </div>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Clean, light, calm institutional footer */}
      <footer className="bg-white text-[#4E4640]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E7E1D8]">
            <div className="md:col-span-5 space-y-3">
              <p className="inline-flex items-center gap-2 font-[var(--font-display)] text-xl font-medium text-[#2B2623]">
                <PawPrint className="w-5 h-5 text-[#3D7A63]" aria-hidden="true" />
                <span>{ORGANIZATION_INFO.name}</span>
              </p>
              <p className="text-sm text-[#6E655D] leading-relaxed max-w-md">
                A neighborhood rescue home and veterinary clinic in New Delhi caring for injured,
                abandoned, and community street animals with patience and kindness.
              </p>
              <p className="text-xs text-[#6E655D] pt-1">{ORGANIZATION_INFO.registrationNote}</p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="font-medium text-[#2B2623]">Around the site</p>
              <ul className="space-y-2 text-[#6E655D]">
                {[
                  { id: 'programs', label: 'Our Work' },
                  { id: 'pawsitive', label: 'Night Safety Collars' },
                  { id: 'adopt', label: 'Adopt an Animal' },
                  { id: 'rescue', label: 'Rescue & Helplines' },
                  { id: 'donate', label: 'Donate (80G)' },
                  { id: 'volunteer', label: 'Volunteer' },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSection(link.id);
                      }}
                      className="hover:text-[#3D7A63] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <p className="font-medium text-[#2B2623]">Visit or reach us</p>
              <address className="not-italic text-[#6E655D] space-y-2 leading-relaxed">
                <p>{ORGANIZATION_INFO.address}</p>
                <p>
                  24-Hour Helpline:{' '}
                  <a
                    href={ORGANIZATION_INFO.helplineHref}
                    className="tabular-nums font-medium text-[#2B2623] underline decoration-[#D2C9BC] underline-offset-4 hover:decoration-[#3D7A63]"
                  >
                    {ORGANIZATION_INFO.helplineDisplay}
                  </a>
                </p>
                <p>
                  Email:{' '}
                  <a
                    href={`mailto:${ORGANIZATION_INFO.email}`}
                    className="text-[#2B2623] underline decoration-[#D2C9BC] underline-offset-4 hover:decoration-[#3D7A63]"
                  >
                    {ORGANIZATION_INFO.email}
                  </a>
                </p>
              </address>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#6E655D]">
            <p>© {new Date().getFullYear()} {ORGANIZATION_INFO.name}. All rights reserved.</p>
            <p>Caring for Delhi&apos;s street animals since 2019.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
