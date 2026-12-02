import { useState } from 'react';
import { ArrowRight, Heart, Search } from 'lucide-react';
import type { AdoptablePet, AdoptionApplication, PetCategory } from '../types/foundation';
import { filterAdoptablePets } from '../utils/foundationLogic';
import { AdoptionModal } from './AdoptionModal';
import { HeartPawMark } from './PetMotifs';
import { SafeImage } from './SafeImage';

interface AdoptionSectionProps {
  pets: AdoptablePet[];
  applications: AdoptionApplication[];
  favoritePetIds: string[];
  onToggleFavorite: (petId: string) => void;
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
  favoritePetIds,
  onToggleFavorite,
  onSubmitApplication,
}: AdoptionSectionProps) {
  const [category, setCategory] = useState<PetCategory>('all');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedPet, setSelectedPet] = useState<AdoptablePet | null>(null);

  const baseFilteredPets = filterAdoptablePets(pets, category, query);
  const filteredPets = onlyFavorites
    ? baseFilteredPets.filter((p) => favoritePetIds.includes(p.id))
    : baseFilteredPets;
  const standardPets = filteredPets.filter((p) => !p.featuredSpecialNeeds);
  const specialNeedsPets = filteredPets.filter((p) => p.featuredSpecialNeeds);

  const getApplicationForPet = (petId: string) =>
    applications.find((app) => app.petId === petId);

  return (
    <section id="adopt" className="scroll-mt-16 py-20 sm:py-28 bg-[#FFFDFD] border-b border-[#F0D9E1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#F0D9E1]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C43E6B] mb-2">Adopt, Don&apos;t Shop</p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#2D1F25]">
              Friends waiting for a home of their own.
            </h2>
            <p className="mt-3 text-base text-[#553F49] leading-relaxed">
              Indian street dogs and cats are gentle, bright, and deeply grateful companions. Every
              animal here is vaccinated, cared for by our doctors, and ready to meet you.
            </p>
          </div>

          <div className="text-sm text-[#7A5F6B] tabular-nums">
            Showing <span className="font-medium text-[#2D1F25]">{filteredPets.length}</span> of{' '}
            <span className="font-medium text-[#2D1F25]">{pets.length}</span> animals
            {applications.length > 0 && (
              <>
                <span aria-hidden="true" className="mx-2 text-[#DFB6C4]">·</span>
                <span className="font-medium text-[#C43E6B]">
                  {applications.length} {applications.length === 1 ? 'request' : 'requests'} sent
                </span>
              </>
            )}
          </div>
        </div>

        {/* Clean rose-petal filter bar */}
        <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="tablist"
              aria-label="Filter adoptable animals by category"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F9EAF0] rounded-xl w-fit"
            >
              {FILTER_TABS.map((tab) => {
                const active = category === tab.id && !onlyFavorites;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => {
                      setOnlyFavorites(false);
                      setCategory(tab.id);
                    }}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-[#C43E6B] shadow-xs'
                        : 'text-[#6A4E5A] hover:text-[#2D1F25]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-pressed={onlyFavorites}
              onClick={() => setOnlyFavorites((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-colors whitespace-nowrap cursor-pointer ${
                onlyFavorites
                  ? 'bg-[#C43E6B] text-white border-[#C43E6B]'
                  : 'bg-[#FFFDFD] text-[#A12F56] border-[#EED3DD] hover:bg-[#FDEBF1]'
              }`}
            >
              <Heart
                className={`w-3.5 h-3.5 ${onlyFavorites || favoritePetIds.length > 0 ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span className="tabular-nums">Saved ({favoritePetIds.length})</span>
            </button>
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="adopt-search" className="sr-only">
              Search adoptable animals by name or neighborhood
            </label>
            <Search
              className="w-4 h-4 text-[#7A5F6B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="adopt-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or area..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-[#FDF5F7] border border-[#EED3DD] rounded-xl text-[#2D1F25] placeholder:text-[#7A5F6B] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
            />
          </div>
        </div>

        {filteredPets.length === 0 ? (
          <div className="mt-10 p-10 text-center bg-[#FDF5F7] border border-[#F0D9E1] rounded-[24px]">
            <HeartPawMark className="w-8 h-8 text-[#E06D92] mx-auto mb-3" />
            <p className="text-base font-medium text-[#2D1F25]">
              No animals matched that search right now.
            </p>
            <p className="mt-1 text-sm text-[#7A5F6B]">
              Try switching back to Everyone or clearing the search box.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setOnlyFavorites(false);
                setQuery('');
              }}
              className="mt-4 px-4 py-2 text-sm font-medium text-[#C43E6B] bg-white border border-[#E4C3CF] rounded-full hover:bg-[#FDEBF1] cursor-pointer"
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
                  const isSaved = favoritePetIds.includes(pet.id);
                  return (
                    <article
                      key={pet.id}
                      className="group flex flex-col bg-white border border-[#F0D9E1] rounded-[24px] p-3.5 shadow-[0_10px_26px_-18px_rgba(161,47,86,0.2)] hover:-translate-y-1 transition-transform duration-200"
                    >
                      <div className="relative aspect-[4/3] rounded-[16px] overflow-hidden bg-[#F9EAF0]">
                        <SafeImage
                          src={pet.imageUrl}
                          alt={pet.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <button
                          type="button"
                          aria-label={isSaved ? `Remove ${pet.name} from favorites` : `Save ${pet.name} to favorites`}
                          aria-pressed={isSaved}
                          onClick={() => onToggleFavorite(pet.id)}
                          className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full inline-flex items-center justify-center transition-all duration-150 cursor-pointer shadow-xs ${
                            isSaved
                              ? 'bg-[#C43E6B] text-white scale-105'
                              : 'bg-white/90 text-[#A12F56] hover:bg-white'
                          }`}
                        >
                          <Heart
                            className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      <div className="pt-4 px-1 pb-1 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-xs text-[#7A5F6B]">
                            <span>{pet.speciesLabel}</span>
                            <span aria-hidden="true" className="mx-1.5">·</span>
                            <span>{pet.age}</span>
                          </p>

                          <div className="mt-1 flex items-baseline justify-between gap-2">
                            <h3 className="text-2xl font-normal text-[#2D1F25]">{pet.name}</h3>
                            {existingApp && (
                              <span className="text-xs font-medium text-[#C43E6B]">
                                Sent ({existingApp.id})
                              </span>
                            )}
                          </div>

                          <p className="mt-2 text-sm text-[#553F49] leading-relaxed">
                            {pet.temperament}
                          </p>

                          <p className="mt-3 text-xs text-[#7A5F6B]">
                            <span>{pet.location}</span>
                            <span aria-hidden="true" className="mx-1.5">·</span>
                            <span>{pet.neutered ? 'Vaccinated & Neutered' : 'Vaccinated'}</span>
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#F7E5EC]">
                          <button
                            type="button"
                            onClick={() => setSelectedPet(pet)}
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#A12F56] bg-[#FDEBF1] hover:bg-[#C43E6B] hover:text-white rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap"
                          >
                            <Heart className="w-3.5 h-3.5" aria-hidden="true" />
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

            {/* Affectionate rose-peach spotlight for Sheru */}
            {specialNeedsPets.map((pet) => {
              const existingApp = getApplicationForPet(pet.id);
              const isSaved = favoritePetIds.includes(pet.id);
              return (
                <article
                  key={pet.id}
                  className="bg-gradient-to-br from-[#FFF4F7] to-[#FFF1ED] border border-[#F0CFD9] rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-[0_14px_32px_-20px_rgba(161,47,86,0.2)]"
                >
                  <div className="relative lg:col-span-5 min-h-[260px] bg-[#F9EAF0]">
                    <SafeImage
                      src={pet.imageUrl}
                      alt={pet.imageAlt}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      aria-label={isSaved ? `Remove ${pet.name} from favorites` : `Save ${pet.name} to favorites`}
                      aria-pressed={isSaved}
                      onClick={() => onToggleFavorite(pet.id)}
                      className={`absolute top-3.5 right-3.5 w-10 h-10 rounded-full inline-flex items-center justify-center transition-all duration-150 cursor-pointer shadow-xs ${
                        isSaved
                          ? 'bg-[#C43E6B] text-white scale-105'
                          : 'bg-white/90 text-[#A12F56] hover:bg-white'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <p className="text-xs font-medium text-[#B83249]">
                          Looking for a quiet home · Free lifetime clinic checkups
                        </p>
                        <HeartPawMark className="w-5 h-5 text-[#E06D92] shrink-0" />
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-2xl sm:text-3xl font-normal text-[#2D1F25]">
                          {pet.name} — {pet.speciesLabel}
                        </h3>
                        {existingApp && (
                          <span className="text-xs font-medium text-[#C43E6B]">
                            Request Sent ({existingApp.id})
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-xs text-[#7A5F6B]">
                        {pet.age} · {pet.gender} · {pet.location}
                      </p>
                      <p className="mt-4 text-sm sm:text-base text-[#553F49] leading-relaxed">
                        {pet.story}
                      </p>
                      <p className="mt-3 text-xs text-[#7A5F6B]">{pet.medicalNotes}</p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#EED3DC] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                      <span className="text-xs text-[#7A5F6B]">
                        No adoption fee · We help with a slow, calm introduction
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedPet(pet)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 text-sm font-medium text-white bg-[#C43E6B] hover:bg-[#A12F56] rounded-full transition-colors shadow-[0_6px_16px_-6px_rgba(196,62,107,0.45)] cursor-pointer whitespace-nowrap"
                      >
                        <Heart className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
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
