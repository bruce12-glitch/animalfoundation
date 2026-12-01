import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import type { AdoptablePet, AdoptionApplication, PetCategory } from '../types/foundation';
import { filterAdoptablePets } from '../utils/foundationLogic';
import { AdoptionModal } from './AdoptionModal';
import { SafeImage } from './SafeImage';

interface AdoptionSectionProps {
  pets: AdoptablePet[];
  applications: AdoptionApplication[];
  onSubmitApplication: (
    pet: AdoptablePet,
    payload: {
      applicantName: string;
      email: string;
      phone: string;
      city: string;
      homeType: AdoptionApplication['homeType'];
      experience: string;
    },
  ) => AdoptionApplication;
}

const FILTER_TABS: { id: PetCategory; label: string }[] = [
  { id: 'all', label: 'Everyone' },
  { id: 'dog', label: 'Dogs' },
  { id: 'puppy', label: 'Puppies' },
  { id: 'cat', label: 'Cats' },
  { id: 'special-needs', label: 'Needs Extra Love' },
];

export function AdoptionSection({
  pets,
  applications,
  onSubmitApplication,
}: AdoptionSectionProps) {
  const [category, setCategory] = useState<PetCategory>('all');
  const [query, setQuery] = useState('');
  const [selectedPet, setSelectedPet] = useState<AdoptablePet | null>(null);

  const filteredPets = filterAdoptablePets(pets, category, query);
  const standardPets = filteredPets.filter((p) => !p.featuredSpecialNeeds);
  const specialNeedsPets = filteredPets.filter((p) => p.featuredSpecialNeeds);

  const getApplicationForPet = (petId: string) =>
    applications.find((app) => app.petId === petId);

  return (
    <section id="adopt" className="scroll-mt-16 py-20 sm:py-28 bg-white border-b border-[#E7E1D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E7E1D8]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#3D7A63] mb-2">Adopt, Don&apos;t Shop</p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#2B2623]">
              Friends waiting for a home of their own.
            </h2>
            <p className="mt-3 text-base text-[#6E655D] leading-relaxed">
              Indian street dogs and cats are gentle, bright, and deeply grateful companions. Every
              animal here is vaccinated, cared for by our doctors, and ready to meet you.
            </p>
          </div>

          <div className="text-sm text-[#6E655D] tabular-nums">
            Showing <span className="font-medium text-[#2B2623]">{filteredPets.length}</span> of{' '}
            <span className="font-medium text-[#2B2623]">{pets.length}</span> animals
            {applications.length > 0 && (
              <>
                <span aria-hidden="true" className="mx-2 text-[#D2C9BC]">·</span>
                <span className="font-medium text-[#3D7A63]">
                  {applications.length} {applications.length === 1 ? 'request' : 'requests'} sent
                </span>
              </>
            )}
          </div>
        </div>

        {/* Clean filter controls */}
        <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter adoptable animals by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F3EFE8] rounded-lg w-fit"
          >
            {FILTER_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-[#2B2623] shadow-xs'
                      : 'text-[#6E655D] hover:text-[#2B2623]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="adopt-search" className="sr-only">
              Search adoptable animals by name or neighborhood
            </label>
            <Search
              className="w-4 h-4 text-[#6E655D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="adopt-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or area..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-[#FAF8F4] border border-[#E5DED4] rounded-lg text-[#2B2623] placeholder:text-[#6E655D] focus:outline-none focus:bg-white focus:border-[#3D7A63]"
            />
          </div>
        </div>

        {filteredPets.length === 0 ? (
          <div className="mt-10 p-10 text-center bg-[#FAF8F4] border border-[#E7E1D8] rounded-2xl">
            <p className="text-base font-medium text-[#2B2623]">
              No animals matched that search right now.
            </p>
            <p className="mt-1 text-sm text-[#6E655D]">
              Try switching back to Everyone or clearing the search box.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="mt-4 px-4 py-2 text-sm font-medium text-[#3D7A63] bg-white border border-[#DED7CC] rounded-lg hover:bg-[#EDF3EF] cursor-pointer"
            >
              Show Everyone
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {standardPets.length > 0 && (
              <div
                data-testid="adoption-grid"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {standardPets.map((pet) => {
                  const existingApp = getApplicationForPet(pet.id);
                  return (
                    <article key={pet.id} className="flex flex-col">
                      <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F3EFE8]">
                        <SafeImage
                          src={pet.imageUrl}
                          alt={pet.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="pt-4 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-xs text-[#6E655D]">
                            <span>{pet.speciesLabel}</span>
                            <span aria-hidden="true" className="mx-1.5">·</span>
                            <span>{pet.age}</span>
                          </p>

                          <div className="mt-1 flex items-baseline justify-between gap-2">
                            <h3 className="text-2xl font-normal text-[#2B2623]">{pet.name}</h3>
                            {existingApp && (
                              <span className="text-xs font-medium text-[#3D7A63]">
                                Sent ({existingApp.id})
                              </span>
                            )}
                          </div>

                          <p className="mt-2 text-sm text-[#4E4640] leading-relaxed">
                            {pet.temperament}
                          </p>

                          <p className="mt-3 text-xs text-[#6E655D]">
                            <span>{pet.location}</span>
                            <span aria-hidden="true" className="mx-1.5">·</span>
                            <span>{pet.neutered ? 'Vaccinated & Neutered' : 'Vaccinated'}</span>
                          </p>
                        </div>

                        <div className="mt-4">
                          <button
                            type="button"
                            onClick={() => setSelectedPet(pet)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#2F614E] bg-[#EDF3EF] hover:bg-[#3D7A63] hover:text-white rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
                          >
                            <span>
                              {existingApp ? `View Request for ${pet.name}` : `Meet ${pet.name}`}
                            </span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Warm, affectionate feature for Sheru */}
            {specialNeedsPets.map((pet) => {
              const existingApp = getApplicationForPet(pet.id);
              return (
                <article
                  key={pet.id}
                  className="bg-[#FBF6EC] border border-[#EAE0CF] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div className="lg:col-span-5 min-h-[250px] bg-[#EFE8DA]">
                    <SafeImage
                      src={pet.imageUrl}
                      alt={pet.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#9E6324] mb-2">
                        Looking for a quiet home · Free lifetime clinic checkups
                      </p>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-2xl sm:text-3xl font-normal text-[#2B2623]">
                          {pet.name} — {pet.speciesLabel}
                        </h3>
                        {existingApp && (
                          <span className="text-xs font-medium text-[#3D7A63]">
                            Request Sent ({existingApp.id})
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-xs text-[#6E655D]">
                        {pet.age} · {pet.gender} · {pet.location}
                      </p>
                      <p className="mt-4 text-sm sm:text-base text-[#4E4640] leading-relaxed">
                        {pet.story}
                      </p>
                      <p className="mt-3 text-xs text-[#6E655D]">{pet.medicalNotes}</p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#E6DBC8] flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs text-[#6E655D]">
                        No adoption fee · We help with a slow, calm introduction
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedPet(pet)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#3D7A63] hover:bg-[#2F614E] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>
                          {existingApp ? `View Request for ${pet.name}` : `Meet ${pet.name}`}
                        </span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <AdoptionModal
        pet={selectedPet}
        existingApplication={selectedPet ? getApplicationForPet(selectedPet.id) : undefined}
        onClose={() => setSelectedPet(null)}
        onSubmitApplication={onSubmitApplication}
      />
    </section>
  );
}
