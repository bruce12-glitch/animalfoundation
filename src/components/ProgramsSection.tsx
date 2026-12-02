import { ArrowRight } from 'lucide-react';
import { CORE_PROGRAMS } from '../data/foundationData';
import type { DonationDesignation, ProgramItem } from '../types/foundation';
import { PawTrailDivider } from './PetMotifs';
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
    <section
      id="programs"
      className="scroll-mt-16 py-20 sm:py-28 bg-[#FDF5F7] pet-pattern-blush border-b border-[#F0D9E1]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#C43E6B] mb-2">How we care for them</p>
          <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#2D1F25]">
            Simple, steady love every single day.
          </h2>
          <p className="mt-3 text-base text-[#553F49] leading-relaxed">
            From a quiet bowl of warm rice in the morning to midnight roadside rescues, here is
            what our doctors, handlers, and neighborhood volunteers do all year.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Calm pet-care photography in tactile stationery frames */}
          <div className="lg:col-span-5 space-y-6">
            <figure className="p-2.5 bg-white border border-[#F0D9E1] rounded-[24px] shadow-[0_12px_28px_-18px_rgba(161,47,86,0.18)]">
              {medicalProgram.imageUrl && (
                <div className="aspect-[4/3] rounded-[16px] overflow-hidden bg-[#F9EAF0]">
                  <SafeImage
                    src={medicalProgram.imageUrl}
                    alt={medicalProgram.imageAlt ?? medicalProgram.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <figcaption className="mt-2.5 px-1.5 pb-1 text-xs text-[#7A5F6B] leading-relaxed">
                Dr. Sunita checking a recovering street dog at our Sultanpur clinic before afternoon
                feeding.
              </figcaption>
            </figure>

            <figure className="p-2.5 bg-white border border-[#F0D9E1] rounded-[24px] shadow-[0_12px_28px_-18px_rgba(161,47,86,0.18)]">
              {weatherProgram.imageUrl && (
                <div className="aspect-[4/3] rounded-[16px] overflow-hidden bg-[#F9EAF0]">
                  <SafeImage
                    src={weatherProgram.imageUrl}
                    alt={weatherProgram.imageAlt ?? weatherProgram.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <figcaption className="mt-2.5 px-1.5 pb-1 text-xs text-[#7A5F6B] leading-relaxed">
                Shaded earthen clay water bowls placed under neem trees along South Delhi lanes.
              </figcaption>
            </figure>
          </div>

          {/* Clean, open, editorial care pillars */}
          <div className="lg:col-span-7 bg-white/85 border border-[#F0D9E1] rounded-[28px] px-6 sm:px-9 py-2 divide-y divide-[#F0D9E1]">
            {CORE_PROGRAMS.map((program) => (
              <article key={program.id} className="py-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl sm:text-2xl font-normal text-[#2D1F25]">
                    <span className="text-[#C43E6B] tabular-nums mr-2">0{program.number}.</span>
                    {program.title}
                  </h3>
                  <span className="text-xs text-[#7A5F6B]">{program.metric}</span>
                </div>
                <p className="mt-2.5 text-sm sm:text-base text-[#553F49] leading-relaxed">
                  {program.description}
                </p>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => handleAction(program)}
                    className={`group inline-flex items-center gap-1.5 text-sm font-medium cursor-pointer whitespace-nowrap transition-colors ${
                      program.actionTarget === 'rescue'
                        ? 'text-[#B83249] hover:text-[#96253A]'
                        : 'text-[#C43E6B] hover:text-[#A12F56]'
                    }`}
                  >
                    <span>{program.actionLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <PawTrailDivider className="mt-14" />
      </div>
    </section>
  );
}
