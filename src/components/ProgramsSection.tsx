import { ArrowRight } from 'lucide-react';
import { CORE_PROGRAMS } from '../data/foundationData';
import type { DonationDesignation, ProgramItem } from '../types/foundation';
import { SafeImage } from './SafeImage';

interface ProgramsSectionProps {
  onProgramAction: (target: ProgramItem['actionTarget'], presetDesignation?: DonationDesignation) => void;
}

export function ProgramsSection({ onProgramAction }: ProgramsSectionProps) {
  const medicalProgram = CORE_PROGRAMS[1];
  const weatherProgram = CORE_PROGRAMS[3];

  const handleAction = (program: ProgramItem) => {
    if (program.actionTarget === 'donate') {
      onProgramAction('donate', 'Medical Shelter & Surgery');
      return;
    }
    onProgramAction(program.actionTarget);
  };

  return (
    <section id="programs" className="scroll-mt-16 py-20 sm:py-28 bg-[#FAF8F4] border-b border-[#E7E1D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#3D7A63] mb-2">How we care for them</p>
          <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#2B2623]">
            Simple, steady help every single day.
          </h2>
          <p className="mt-3 text-base text-[#6E655D] leading-relaxed">
            From a quiet bowl of warm rice in the morning to midnight roadside rescues, here is
            what our doctors, handlers, and neighborhood volunteers do all year.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Calm documentary pet-care photographs */}
          <div className="lg:col-span-5 space-y-6">
            <figure>
              {medicalProgram.imageUrl && (
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#EDE8DF]">
                  <SafeImage
                    src={medicalProgram.imageUrl}
                    alt={medicalProgram.imageAlt ?? medicalProgram.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <figcaption className="mt-2.5 text-xs text-[#6E655D] leading-relaxed">
                Dr. Sunita checking a recovering street dog at our Sultanpur clinic before afternoon
                feeding.
              </figcaption>
            </figure>

            <figure>
              {weatherProgram.imageUrl && (
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#EDE8DF]">
                  <SafeImage
                    src={weatherProgram.imageUrl}
                    alt={weatherProgram.imageAlt ?? weatherProgram.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <figcaption className="mt-2.5 text-xs text-[#6E655D] leading-relaxed">
                Shaded earthen clay water bowls placed under neem trees along South Delhi lanes.
              </figcaption>
            </figure>
          </div>

          {/* Clean, open, non-boxy list of the 4 care pillars */}
          <div className="lg:col-span-7 divide-y divide-[#E7E1D8]">
            {CORE_PROGRAMS.map((program) => (
              <article key={program.id} className="py-7 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl sm:text-2xl font-normal text-[#2B2623]">
                    {program.title}
                  </h3>
                  <span className="text-xs text-[#6E655D]">{program.metric}</span>
                </div>
                <p className="mt-2.5 text-sm sm:text-base text-[#4E4640] leading-relaxed">
                  {program.description}
                </p>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => handleAction(program)}
                    className={`inline-flex items-center gap-1.5 text-sm font-medium cursor-pointer whitespace-nowrap ${
                      program.actionTarget === 'rescue'
                        ? 'text-[#C44D42] hover:text-[#A53D33]'
                        : 'text-[#3D7A63] hover:text-[#2F614E]'
                    }`}
                  >
                    <span>{program.actionLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
