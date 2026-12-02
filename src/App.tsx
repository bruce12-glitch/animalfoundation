import { useEffect, useState } from 'react';
import { AdoptionSection } from './components/AdoptionSection';
import { CareBasketSection } from './components/CareBasketSection';
import { DonateVolunteerSection } from './components/DonateVolunteerSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LoveWallSection } from './components/LoveWallSection';
import { PawsitiveSection } from './components/PawsitiveSection';
import { ProgramsSection } from './components/ProgramsSection';
import { RescueSection } from './components/RescueSection';
import { ShelterDayTimeline } from './components/ShelterDayTimeline';
import { StoriesFooter } from './components/StoriesFooter';
import {
  INITIAL_LOVE_NOTES,
  INITIAL_PETS,
  INITIAL_RESCUE_CASES,
  ORGANIZATION_INFO,
} from './data/foundationData';
import type {
  AdoptablePet,
  AdoptionApplication,
  DonationDesignation,
  DonationFrequency,
  DonationPledge,
  LoveWallNote,
  PetStampVariant,
  ProgramItem,
  RescueCase,
  RescueUrgency,
  ShelterDayMoment,
  VolunteerRegistration,
  VolunteerRole,
} from './types/foundation';
import { generateReferenceId } from './utils/foundationLogic';

const STORAGE_KEYS = {
  applications: 'af_adoption_applications_v1',
  rescues: 'af_rescue_cases_v1',
  donations: 'af_donations_v1',
  volunteers: 'af_volunteers_v1',
  favorites: 'af_favorite_pets_v1',
  loveNotes: 'af_love_wall_notes_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [applications, setApplications] = useState<AdoptionApplication[]>(() =>
    readStorage<AdoptionApplication[]>(STORAGE_KEYS.applications, []),
  );
  const [rescueCases, setRescueCases] = useState<RescueCase[]>(() =>
    readStorage<RescueCase[]>(STORAGE_KEYS.rescues, INITIAL_RESCUE_CASES),
  );
  const [donations, setDonations] = useState<DonationPledge[]>(() =>
    readStorage<DonationPledge[]>(STORAGE_KEYS.donations, []),
  );
  const [volunteers, setVolunteers] = useState<VolunteerRegistration[]>(() =>
    readStorage<VolunteerRegistration[]>(STORAGE_KEYS.volunteers, []),
  );
  const [favoritePetIds, setFavoritePetIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.favorites, []),
  );
  const [loveNotes, setLoveNotes] = useState<LoveWallNote[]>(() =>
    readStorage<LoveWallNote[]>(STORAGE_KEYS.loveNotes, INITIAL_LOVE_NOTES),
  );

  const [presetDonationAmount, setPresetDonationAmount] = useState<number | null>(null);
  const [presetDonationDesignation, setPresetDonationDesignation] =
    useState<DonationDesignation | null>(null);
  const [presetCareNote, setPresetCareNote] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.applications, JSON.stringify(applications));
    } catch {
      // ignore quota/private mode errors
    }
  }, [applications]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.rescues, JSON.stringify(rescueCases));
    } catch {
      // ignore
    }
  }, [rescueCases]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.donations, JSON.stringify(donations));
    } catch {
      // ignore
    }
  }, [donations]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.volunteers, JSON.stringify(volunteers));
    } catch {
      // ignore
    }
  }, [volunteers]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favoritePetIds));
    } catch {
      // ignore
    }
  }, [favoritePetIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.loveNotes, JSON.stringify(loveNotes));
    } catch {
      // ignore
    }
  }, [loveNotes]);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleProgramAction = (
    target: ProgramItem['actionTarget'],
    presetDesignation?: DonationDesignation,
  ) => {
    if (target === 'donate' && presetDesignation) {
      setPresetDonationDesignation(presetDesignation);
      setPresetCareNote(null);
    }
    scrollToSection(target);
  };

  const handleMomentAction = (
    target: ShelterDayMoment['actionTarget'],
    presetAmountInr?: number,
    presetDesignation?: DonationDesignation,
  ) => {
    if (target === 'donate') {
      if (presetAmountInr) setPresetDonationAmount(presetAmountInr);
      if (presetDesignation) setPresetDonationDesignation(presetDesignation);
      setPresetCareNote(null);
    }
    scrollToSection(target);
  };

  const handleSponsorPawsitive = (amountInr: number) => {
    setPresetDonationAmount(amountInr);
    setPresetDonationDesignation('Pawsitive Protectors (Collars & ARV)');
    setPresetCareNote(null);
    scrollToSection('donate');
  };

  const handleGiftCareBasket = (
    amountInr: number,
    designation: DonationDesignation,
    careNote: string,
  ) => {
    setPresetDonationAmount(amountInr);
    setPresetDonationDesignation(designation);
    setPresetCareNote(careNote || null);
    scrollToSection('donate');
  };

  const handleToggleFavoritePet = (petId: string) => {
    setFavoritePetIds((prev) =>
      prev.includes(petId) ? prev.filter((id) => id !== petId) : [...prev, petId],
    );
  };

  const handleAddLoveNote = (payload: {
    authorName: string;
    cityOrPet: string;
    message: string;
    stamp: PetStampVariant;
  }): LoveWallNote => {
    const created: LoveWallNote = {
      id: `note-${Date.now()}`,
      ...payload,
      createdAtLabel: 'Just now',
    };
    setLoveNotes((prev) => [created, ...prev]);
    return created;
  };

  const handleSubmitApplication = (
    pet: AdoptablePet,
    payload: {
      applicantName: string;
      email: string;
      phone: string;
      city: string;
      homeType: AdoptionApplication['homeType'];
      experience: string;
    },
  ): AdoptionApplication => {
    const created: AdoptionApplication = {
      id: generateReferenceId('AF-ADP', applications.length + 101),
      petId: pet.id,
      petName: pet.name,
      ...payload,
      submittedAt: new Date().toISOString(),
    };
    setApplications((prev) => [created, ...prev]);
    return created;
  };

  const handleCreateRescueCase = (payload: {
    animalType: RescueCase['animalType'];
    urgency: RescueUrgency;
    location: string;
    reporterName: string;
    phone: string;
    description: string;
  }): RescueCase => {
    const nextNumber = 419 + Math.max(0, rescueCases.length - INITIAL_RESCUE_CASES.length);
    const created: RescueCase = {
      id: generateReferenceId('RES-2026', nextNumber),
      ...payload,
      status: 'Ambulance Dispatched',
      reportedAt: 'Just now',
    };
    setRescueCases((prev) => [created, ...prev]);
    return created;
  };

  const handleCreateDonation = (payload: {
    amount: number;
    frequency: DonationFrequency;
    designation: DonationDesignation;
    donorName: string;
    email: string;
    phone: string;
    wants80G: boolean;
    panNumber?: string;
  }): DonationPledge => {
    const created: DonationPledge = {
      id: generateReferenceId('AF-80G', donations.length + 201),
      ...payload,
      createdAt: new Date().toISOString(),
    };
    setDonations((prev) => [created, ...prev]);
    return created;
  };

  const handleRegisterVolunteer = (payload: {
    fullName: string;
    email: string;
    phone: string;
    neighborhood: string;
    role: VolunteerRole;
    availability: VolunteerRegistration['availability'];
  }): VolunteerRegistration => {
    const created: VolunteerRegistration = {
      id: generateReferenceId('AF-VOL', volunteers.length + 313),
      ...payload,
      submittedAt: new Date().toISOString(),
    };
    setVolunteers((prev) => [created, ...prev]);
    return created;
  };

  const monthlyRaisedInr =
    ORGANIZATION_INFO.initialMonthlyRaisedInr +
    donations.reduce((sum, item) => sum + item.amount, 0);

  const userAddedRescueCount = Math.max(0, rescueCases.length - INITIAL_RESCUE_CASES.length);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDFD] text-[#2D1F25]">
      <Header onNavigateSection={scrollToSection} />

      <main className="flex-1">
        <HeroSection
          onDonateClick={() => scrollToSection('donate')}
          onEmergencyClick={() => scrollToSection('rescue')}
          totalAdoptionsCount={applications.length}
          liveRescueCount={userAddedRescueCount}
        />

        <ProgramsSection onProgramAction={handleProgramAction} />

        <ShelterDayTimeline onMomentAction={handleMomentAction} />

        <PawsitiveSection onSponsorPawsitive={handleSponsorPawsitive} />

        <AdoptionSection
          pets={INITIAL_PETS}
          applications={applications}
          favoritePetIds={favoritePetIds}
          onToggleFavorite={handleToggleFavoritePet}
          onSubmitApplication={handleSubmitApplication}
        />

        <CareBasketSection onGiftBasket={handleGiftCareBasket} />

        <RescueSection
          rescueCases={rescueCases}
          onCreateRescueCase={handleCreateRescueCase}
        />

        <DonateVolunteerSection
          presetAmount={presetDonationAmount}
          presetDesignation={presetDonationDesignation}
          presetCareNote={presetCareNote}
          monthlyRaisedInr={monthlyRaisedInr}
          donationsCount={donations.length}
          activeVolunteersCount={ORGANIZATION_INFO.initialActiveVolunteers + volunteers.length}
          onCreateDonation={handleCreateDonation}
          onRegisterVolunteer={handleRegisterVolunteer}
        />

        <LoveWallSection notes={loveNotes} onAddNote={handleAddLoveNote} />

        <StoriesFooter onNavigateSection={scrollToSection} />
      </main>
    </div>
  );
}
