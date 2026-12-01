import { useEffect, useState } from 'react';
import { AdoptionSection } from './components/AdoptionSection';
import { DonateVolunteerSection } from './components/DonateVolunteerSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PawsitiveSection } from './components/PawsitiveSection';
import { ProgramsSection } from './components/ProgramsSection';
import { RescueSection } from './components/RescueSection';
import { StoriesFooter } from './components/StoriesFooter';
import {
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
  ProgramItem,
  RescueCase,
  RescueUrgency,
  VolunteerRegistration,
  VolunteerRole,
} from './types/foundation';
import { generateReferenceId } from './utils/foundationLogic';

const STORAGE_KEYS = {
  applications: 'af_adoption_applications_v1',
  rescues: 'af_rescue_cases_v1',
  donations: 'af_donations_v1',
  volunteers: 'af_volunteers_v1',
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

  const [presetDonationAmount, setPresetDonationAmount] = useState<number | null>(null);
  const [presetDonationDesignation, setPresetDonationDesignation] =
    useState<DonationDesignation | null>(null);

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
    }
    scrollToSection(target);
  };

  const handleSponsorPawsitive = (amountInr: number) => {
    setPresetDonationAmount(amountInr);
    setPresetDonationDesignation('Pawsitive Protectors (Collars & ARV)');
    scrollToSection('donate');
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
    <div className="min-h-screen flex flex-col bg-white text-[#2B2623]">
      <Header onNavigateSection={scrollToSection} />

      <main className="flex-1">
        <HeroSection
          onDonateClick={() => scrollToSection('donate')}
          onEmergencyClick={() => scrollToSection('rescue')}
          totalAdoptionsCount={applications.length}
          liveRescueCount={userAddedRescueCount}
        />

        <ProgramsSection onProgramAction={handleProgramAction} />

        <PawsitiveSection onSponsorPawsitive={handleSponsorPawsitive} />

        <AdoptionSection
          pets={INITIAL_PETS}
          applications={applications}
          onSubmitApplication={handleSubmitApplication}
        />

        <RescueSection
          rescueCases={rescueCases}
          onCreateRescueCase={handleCreateRescueCase}
        />

        <DonateVolunteerSection
          presetAmount={presetDonationAmount}
          presetDesignation={presetDonationDesignation}
          monthlyRaisedInr={monthlyRaisedInr}
          donationsCount={donations.length}
          activeVolunteersCount={ORGANIZATION_INFO.initialActiveVolunteers + volunteers.length}
          onCreateDonation={handleCreateDonation}
          onRegisterVolunteer={handleRegisterVolunteer}
        />

        <StoriesFooter onNavigateSection={scrollToSection} />
      </main>
    </div>
  );
}
