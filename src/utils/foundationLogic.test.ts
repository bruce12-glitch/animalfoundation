import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCareBasketSummary,
  calculateDonationImpact,
  calculatePawsitiveImpact,
  filterAdoptablePets,
  formatInr,
  generateReferenceId,
  isValidIndianPhone,
  isValidPan,
  validateAdoptionForm,
  validateDonationForm,
  validateLoveNoteForm,
  validateRescueReport,
  validateVolunteerForm,
} from './foundationLogic';
import { CARE_BASKET_ITEMS, INITIAL_PETS } from '../data/foundationData';

test('calculatePawsitiveImpact computes exact transparent breakdown and clamps bounds', () => {
  const tenDogs = calculatePawsitiveImpact(10);
  assert.equal(tenDogs.dogCount, 10);
  assert.equal(tenDogs.collarCost, 1200);
  assert.equal(tenDogs.vaccineCost, 1300);
  assert.equal(tenDogs.dewormingCost, 500);
  assert.equal(tenDogs.totalInr, 3000);

  const clampedLow = calculatePawsitiveImpact(0);
  assert.equal(clampedLow.dogCount, 1);
  assert.equal(clampedLow.totalInr, 300);

  const clampedHigh = calculatePawsitiveImpact(999);
  assert.equal(clampedHigh.dogCount, 200);
  assert.equal(clampedHigh.totalInr, 60000);
});

test('calculateDonationImpact computes meals, collar packs, and annual impact', () => {
  const oneTime = calculateDonationImpact(1500, 'one-time');
  assert.equal(oneTime.mealsProvided, 30);
  assert.equal(oneTime.dogsVaccinatedAndCollared, 5);
  assert.equal(oneTime.annualizedTotalInr, 1500);

  const monthly = calculateDonationImpact(1000, 'monthly');
  assert.equal(monthly.mealsProvided, 20);
  assert.equal(monthly.annualizedTotalInr, 12000);
});

test('filterAdoptablePets filters cleanly by category and search query', () => {
  const cats = filterAdoptablePets(INITIAL_PETS, 'cat', '');
  assert.equal(cats.length, 2);
  assert.deepEqual(cats.map((pet) => pet.name), ['Meera', 'Tara']);

  const queryMatch = filterAdoptablePets(INITIAL_PETS, 'all', 'bruno');
  assert.equal(queryMatch.length, 1);
  assert.equal(queryMatch[0].id, 'pet-bruno');

  const noMatch = filterAdoptablePets(INITIAL_PETS, 'puppy', 'meera');
  assert.equal(noMatch.length, 0);
});

test('Indian phone and PAN validators accept valid values and reject malformed ones', () => {
  assert.equal(isValidIndianPhone('9811245601'), true);
  assert.equal(isValidIndianPhone('+91 93159 82650'), true);
  assert.equal(isValidIndianPhone('12345'), false);
  assert.equal(isValidIndianPhone('5123456789'), false);

  assert.equal(isValidPan('ABCDE1234F'), true);
  assert.equal(isValidPan('abcde1234f'), true);
  assert.equal(isValidPan('ABC1234'), false);
});

test('validateAdoptionForm flags empty fields and passes valid submission', () => {
  const invalid = validateAdoptionForm({
    applicantName: '',
    email: 'bad-email',
    phone: '123',
    city: '',
    experience: 'short',
  });
  assert.ok(invalid.applicantName);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.city);
  assert.ok(invalid.experience);

  const valid = validateAdoptionForm({
    applicantName: 'Priya Sharma',
    email: 'priya@example.com',
    phone: '9811234567',
    city: 'South Delhi',
    experience: 'We have a pet-friendly ground floor home with enclosed courtyard.',
  });
  assert.equal(Object.keys(valid).length, 0);
});

test('validateRescueReport enforces location, reachable phone, and description', () => {
  const invalid = validateRescueReport({
    animalType: 'Street Dog',
    urgency: 'Critical — Road Accident / Bleeding',
    location: 'Road',
    reporterName: 'A',
    phone: '999',
    description: 'hurt',
  });
  assert.ok(invalid.location);
  assert.ok(invalid.reporterName);
  assert.ok(invalid.phone);
  assert.ok(invalid.description);

  const valid = validateRescueReport({
    animalType: 'Street Dog',
    urgency: 'Critical — Road Accident / Bleeding',
    location: 'Near Saket Metro Gate 2, New Delhi',
    reporterName: 'Karan Mehta',
    phone: '9876543210',
    description: 'Adult dog with bleeding paw near the parking entrance.',
  });
  assert.equal(Object.keys(valid).length, 0);
});

test('validateDonationForm enforces minimum ₹100 and conditional 80G PAN validation', () => {
  const missingPan = validateDonationForm({
    amount: 1500,
    donorName: 'Aarav Patel',
    email: 'aarav@example.com',
    phone: '9820112233',
    wants80G: true,
    panNumber: 'INVALID',
  });
  assert.ok(missingPan.panNumber);

  const lowAmount = validateDonationForm({
    amount: 50,
    donorName: 'Aarav Patel',
    email: 'aarav@example.com',
    phone: '9820112233',
    wants80G: false,
    panNumber: '',
  });
  assert.ok(lowAmount.amount);

  const valid80G = validateDonationForm({
    amount: 3000,
    donorName: 'Aarav Patel',
    email: 'aarav@example.com',
    phone: '9820112233',
    wants80G: true,
    panNumber: 'ABCDE1234F',
  });
  assert.equal(Object.keys(valid80G).length, 0);
});

test('validateVolunteerForm and reference formatting work reliably', () => {
  const invalid = validateVolunteerForm({
    fullName: '',
    email: 'x',
    phone: '000',
    neighborhood: '',
    role: '',
  });
  assert.equal(Object.keys(invalid).length, 5);

  assert.equal(formatInr(3000), '₹3,000');
  assert.equal(generateReferenceId('RES-2026', 419), 'RES-2026-419');
  assert.equal(generateReferenceId('AF-80G', 7), 'AF-80G-007');
});

test('calculateCareBasketSummary totals items, clamps invalid quantities, and selects top designation', () => {
  const summary = calculateCareBasketSummary(CARE_BASKET_ITEMS, {
    'basket-bowl': 2,
    'basket-coat': 1,
    'basket-matka': -3,
  });
  assert.equal(summary.totalItems, 3);
  assert.equal(summary.totalInr, 510);
  assert.equal(summary.lines.length, 2);
  assert.equal(summary.recommendedDesignation, 'Medical Shelter & Surgery');

  const empty = calculateCareBasketSummary(CARE_BASKET_ITEMS, {});
  assert.equal(empty.totalItems, 0);
  assert.equal(empty.totalInr, 0);
});

test('validateLoveNoteForm enforces short friendly note bounds', () => {
  const invalid = validateLoveNoteForm({
    authorName: 'A',
    cityOrPet: '',
    message: 'Hi',
  });
  assert.ok(invalid.authorName);
  assert.ok(invalid.cityOrPet);
  assert.ok(invalid.message);

  const valid = validateLoveNoteForm({
    authorName: 'Kavya',
    cityOrPet: 'For Bruno · Delhi',
    message: 'Sending warm hugs and extra belly rubs to Bruno today!',
  });
  assert.equal(Object.keys(valid).length, 0);
});


