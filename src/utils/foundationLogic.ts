import type {
  AdoptablePet,
  CareBasketItem,
  DonationDesignation,
  DonationFrequency,
  PetCategory,
  RescueUrgency,
  VolunteerRole,
} from '../types/foundation';

export const PAWSITIVE_COSTS = {
  reflectiveCollarInr: 120,
  antiRabiesVaccineInr: 130,
  dewormingDoseInr: 50,
  totalPerDogInr: 300,
} as const;

export interface PawsitiveBreakdown {
  dogCount: number;
  collarCost: number;
  vaccineCost: number;
  dewormingCost: number;
  totalInr: number;
}

export function calculatePawsitiveImpact(rawDogCount: number): PawsitiveBreakdown {
  const sanitized = Number.isFinite(rawDogCount) ? Math.floor(rawDogCount) : 1;
  const dogCount = Math.min(200, Math.max(1, sanitized));
  return {
    dogCount,
    collarCost: dogCount * PAWSITIVE_COSTS.reflectiveCollarInr,
    vaccineCost: dogCount * PAWSITIVE_COSTS.antiRabiesVaccineInr,
    dewormingCost: dogCount * PAWSITIVE_COSTS.dewormingDoseInr,
    totalInr: dogCount * PAWSITIVE_COSTS.totalPerDogInr,
  };
}

export interface DonationImpactSummary {
  amountInr: number;
  mealsProvided: number;
  dogsVaccinatedAndCollared: number;
  annualizedTotalInr: number;
}

export function calculateDonationImpact(
  amountInr: number,
  frequency: DonationFrequency,
): DonationImpactSummary {
  const safeAmount = Number.isFinite(amountInr) && amountInr > 0 ? Math.floor(amountInr) : 0;
  return {
    amountInr: safeAmount,
    mealsProvided: Math.floor(safeAmount / 50),
    dogsVaccinatedAndCollared: Math.floor(safeAmount / PAWSITIVE_COSTS.totalPerDogInr),
    annualizedTotalInr: frequency === 'monthly' ? safeAmount * 12 : safeAmount,
  };
}

export function filterAdoptablePets(
  pets: AdoptablePet[],
  category: PetCategory,
  searchQuery: string,
): AdoptablePet[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return pets.filter((pet) => {
    const matchesCategory = category === 'all' || pet.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const searchable = `${pet.name} ${pet.speciesLabel} ${pet.location} ${pet.temperament}`.toLowerCase();
    return searchable.includes(normalizedQuery);
  });
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidIndianPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, '');
  if (digits.length === 10) {
    return /^[6-9]\d{9}$/.test(digits);
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return /^[6-9]\d{9}$/.test(digits.slice(2));
  }
  return false;
}

export function isValidPan(pan: string): boolean {
  return /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan.trim().toUpperCase());
}

export type ValidationErrors<T extends string> = Partial<Record<T, string>>;

export interface AdoptionFormInput {
  applicantName: string;
  email: string;
  phone: string;
  city: string;
  experience: string;
}

export function validateAdoptionForm(
  input: AdoptionFormInput,
): ValidationErrors<keyof AdoptionFormInput> {
  const errors: ValidationErrors<keyof AdoptionFormInput> = {};
  if (input.applicantName.trim().length < 2) {
    errors.applicantName = 'Please enter your full name.';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isValidIndianPhone(input.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (input.city.trim().length < 2) {
    errors.city = 'Please enter your city or neighborhood.';
  }
  if (input.experience.trim().length < 10) {
    errors.experience = 'Please share a brief note (at least 10 characters) about your home or pet care readiness.';
  }
  return errors;
}

export interface RescueFormInput {
  animalType: string;
  urgency: RescueUrgency | string;
  location: string;
  reporterName: string;
  phone: string;
  description: string;
}

export function validateRescueReport(
  input: RescueFormInput,
): ValidationErrors<keyof RescueFormInput> {
  const errors: ValidationErrors<keyof RescueFormInput> = {};
  if (!input.animalType.trim()) {
    errors.animalType = 'Select the type of animal.';
  }
  if (input.location.trim().length < 6) {
    errors.location = 'Provide a clear landmark, street name, or metro pillar.';
  }
  if (input.reporterName.trim().length < 2) {
    errors.reporterName = 'Enter your name so our rescue team can reach you.';
  }
  if (!isValidIndianPhone(input.phone)) {
    errors.phone = 'Enter a reachable 10-digit Indian mobile number.';
  }
  if (input.description.trim().length < 10) {
    errors.description = 'Briefly describe the injury or condition (at least 10 characters).';
  }
  return errors;
}

export interface DonationFormInput {
  amount: number;
  donorName: string;
  email: string;
  phone: string;
  wants80G: boolean;
  panNumber: string;
}

export function validateDonationForm(
  input: DonationFormInput,
): ValidationErrors<keyof DonationFormInput> {
  const errors: ValidationErrors<keyof DonationFormInput> = {};
  if (!Number.isFinite(input.amount) || input.amount < 100) {
    errors.amount = 'Minimum donation amount is ₹100.';
  }
  if (input.donorName.trim().length < 2) {
    errors.donorName = 'Please enter your full name for the receipt.';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address for receipt delivery.';
  }
  if (!isValidIndianPhone(input.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (input.wants80G && !isValidPan(input.panNumber)) {
    errors.panNumber = 'Enter a valid 10-character PAN (e.g., ABCDE1234F) for 80G tax exemption.';
  }
  return errors;
}

export interface VolunteerFormInput {
  fullName: string;
  email: string;
  phone: string;
  neighborhood: string;
  role: VolunteerRole | string;
}

export function validateVolunteerForm(
  input: VolunteerFormInput,
): ValidationErrors<keyof VolunteerFormInput> {
  const errors: ValidationErrors<keyof VolunteerFormInput> = {};
  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isValidIndianPhone(input.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (input.neighborhood.trim().length < 2) {
    errors.neighborhood = 'Enter your city or locality.';
  }
  if (!input.role.trim()) {
    errors.role = 'Choose a volunteer area.';
  }
  return errors;
}

export interface CareBasketLineItem {
  item: CareBasketItem;
  quantity: number;
  subtotalInr: number;
}

export interface CareBasketSummary {
  lines: CareBasketLineItem[];
  totalItems: number;
  totalInr: number;
  recommendedDesignation: DonationDesignation;
}

export function calculateCareBasketSummary(
  catalog: CareBasketItem[],
  quantities: Record<string, number>,
): CareBasketSummary {
  const lines: CareBasketLineItem[] = [];
  const designationTotals: Partial<Record<DonationDesignation, number>> = {};

  for (const item of catalog) {
    const rawQty = quantities[item.id] ?? 0;
    const quantity = Number.isFinite(rawQty) ? Math.min(25, Math.max(0, Math.floor(rawQty))) : 0;
    if (quantity > 0) {
      const subtotalInr = quantity * item.unitPriceInr;
      lines.push({ item, quantity, subtotalInr });
      designationTotals[item.designation] = (designationTotals[item.designation] ?? 0) + subtotalInr;
    }
  }

  const totalItems = lines.reduce((sum, line) => sum + line.quantity, 0);
  const totalInr = lines.reduce((sum, line) => sum + line.subtotalInr, 0);

  let recommendedDesignation: DonationDesignation = 'Daily Street Food Bowl';
  let highestSpend = -1;
  for (const [desig, spend] of Object.entries(designationTotals) as [DonationDesignation, number][]) {
    if (spend > highestSpend) {
      highestSpend = spend;
      recommendedDesignation = desig;
    }
  }

  return {
    lines,
    totalItems,
    totalInr,
    recommendedDesignation,
  };
}

export interface LoveNoteFormInput {
  authorName: string;
  cityOrPet: string;
  message: string;
}

export function validateLoveNoteForm(
  input: LoveNoteFormInput,
): ValidationErrors<keyof LoveNoteFormInput> {
  const errors: ValidationErrors<keyof LoveNoteFormInput> = {};
  if (input.authorName.trim().length < 2) {
    errors.authorName = 'Please write your name.';
  }
  if (input.cityOrPet.trim().length < 2) {
    errors.cityOrPet = 'Add your city or the pet you are cheering for.';
  }
  const msg = input.message.trim();
  if (msg.length < 6) {
    errors.message = 'Write a short warm wish (at least 6 characters).';
  } else if (msg.length > 220) {
    errors.message = 'Please keep your note under 220 characters.';
  }
  return errors;
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateReferenceId(prefix: 'AF-ADP' | 'RES-2026' | 'AF-80G' | 'AF-VOL', sequence: number): string {
  return `${prefix}-${String(sequence).padStart(3, '0')}`;
}

