export type PetCategory = 'all' | 'dog' | 'puppy' | 'cat' | 'special-needs';

export interface AdoptablePet {
  id: string;
  name: string;
  category: Exclude<PetCategory, 'all'>;
  speciesLabel: string;
  age: string;
  gender: 'Male' | 'Female';
  location: string;
  vaccinated: boolean;
  neutered: boolean;
  imageUrl: string;
  imageAlt: string;
  temperament: string;
  story: string;
  medicalNotes: string;
  featuredSpecialNeeds?: boolean;
}

export interface AdoptionApplication {
  id: string;
  petId: string;
  petName: string;
  applicantName: string;
  email: string;
  phone: string;
  city: string;
  homeType: 'Apartment' | 'Independent House' | 'Farmhouse / Courtyard';
  experience: string;
  submittedAt: string;
}

export type RescueUrgency = 'Critical — Road Accident / Bleeding' | 'High — Illness / Dehydration' | 'Standard — Shelter / Vaccination';

export interface RescueCase {
  id: string;
  animalType: 'Street Dog' | 'Puppy' | 'Cat / Kitten' | 'Cow / Cattle' | 'Bird / Other';
  urgency: RescueUrgency;
  location: string;
  reporterName: string;
  phone: string;
  description: string;
  status: 'Ambulance Dispatched' | 'Veterinarian Assigned' | 'Admitted to Shelter';
  reportedAt: string;
}

export interface HelplineEntry {
  id: string;
  state: string;
  city: string;
  organization: string;
  phone: string;
  hours: string;
  specialty: string;
}

export type DonationFrequency = 'one-time' | 'monthly';

export type DonationDesignation =
  | 'Emergency Rescue & Ambulance'
  | 'Pawsitive Protectors (Collars & ARV)'
  | 'Medical Shelter & Surgery'
  | 'Daily Street Food Bowl';

export interface DonationPledge {
  id: string;
  amount: number;
  frequency: DonationFrequency;
  designation: DonationDesignation;
  donorName: string;
  email: string;
  phone: string;
  wants80G: boolean;
  panNumber?: string;
  createdAt: string;
}

export type VolunteerRole =
  | 'Field Rescue Assistant'
  | 'Pawsitive Collar & Vaccination Drive'
  | 'Shelter Care & Feeding'
  | 'Short-Term Fostering'
  | 'Community Awareness & Documentation';

export interface VolunteerRegistration {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  neighborhood: string;
  role: VolunteerRole;
  availability: 'Weekends' | 'Weekday Mornings' | 'Weekday Evenings' | 'On-Call Emergency';
  submittedAt: string;
}

export interface ProgramItem {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  metric: string;
  description: string;
  highlights: string[];
  actionLabel: string;
  actionTarget: 'rescue' | 'donate' | 'pawsitive' | 'volunteer';
  imageUrl?: string;
  imageAlt?: string;
}

export interface RecoveryStory {
  id: string;
  title: string;
  dateLabel: string;
  beforeSummary: string;
  outcomeSummary: string;
  quote: string;
  authorName: string;
  authorRole: string;
  imageUrl?: string;
  imageAlt?: string;
}

export type CareBasketIconKey =
  | 'bowl'
  | 'coat'
  | 'blanket'
  | 'collar'
  | 'clinic'
  | 'matka';

export interface CareBasketItem {
  id: string;
  name: string;
  subtitle: string;
  unitPriceInr: number;
  iconKey: CareBasketIconKey;
  designation: DonationDesignation;
}

export interface ShelterDayMoment {
  id: string;
  timeLabel: string;
  title: string;
  highlight: string;
  description: string;
  iconKey: 'morning-bowl' | 'clinic-rounds' | 'courtyard-nap' | 'evening-walk' | 'night-watch';
  actionLabel: string;
  actionTarget: 'donate' | 'volunteer' | 'pawsitive' | 'rescue';
  presetAmountInr?: number;
  presetDesignation?: DonationDesignation;
}

export type PetStampVariant = 'dog-ear' | 'cat-whisker' | 'heart-paw' | 'sleeping-pup';

export interface LoveWallNote {
  id: string;
  authorName: string;
  cityOrPet: string;
  message: string;
  stamp: PetStampVariant;
  createdAtLabel: string;
}

