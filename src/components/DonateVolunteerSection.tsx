import { useEffect, useState } from 'react';
import { CheckCircle2, Heart } from 'lucide-react';
import { ASSET_PATHS, ORGANIZATION_INFO } from '../data/foundationData';
import { SafeImage } from './SafeImage';
import type {
  DonationDesignation,
  DonationFrequency,
  DonationPledge,
  VolunteerRegistration,
  VolunteerRole,
} from '../types/foundation';
import {
  calculateDonationImpact,
  formatInr,
  validateDonationForm,
  validateVolunteerForm,
} from '../utils/foundationLogic';

interface DonateVolunteerSectionProps {
  presetAmount: number | null;
  presetDesignation: DonationDesignation | null;
  presetCareNote?: string | null;
  monthlyRaisedInr: number;
  donationsCount: number;
  activeVolunteersCount: number;
  onCreateDonation: (payload: {
    amount: number;
    frequency: DonationFrequency;
    designation: DonationDesignation;
    donorName: string;
    email: string;
    phone: string;
    wants80G: boolean;
    panNumber?: string;
  }) => DonationPledge;
  onRegisterVolunteer: (payload: {
    fullName: string;
    email: string;
    phone: string;
    neighborhood: string;
    role: VolunteerRole;
    availability: VolunteerRegistration['availability'];
  }) => VolunteerRegistration;
}

const PRESET_TIERS = [
  { amount: 500, label: '₹500', note: 'Feeds 10 dogs' },
  { amount: 1500, label: '₹1,500', note: '5 collars + vaccines' },
  { amount: 3500, label: '₹3,500', note: 'Emergency medicine' },
  { amount: 7500, label: '₹7,500', note: 'Full clinic recovery' },
] as const;

const DESIGNATIONS: DonationDesignation[] = [
  'Emergency Rescue & Ambulance',
  'Pawsitive Protectors (Collars & ARV)',
  'Medical Shelter & Surgery',
  'Daily Street Food Bowl',
];

const VOLUNTEER_ROLES: VolunteerRole[] = [
  'Field Rescue Assistant',
  'Pawsitive Collar & Vaccination Drive',
  'Shelter Care & Feeding',
  'Short-Term Fostering',
  'Community Awareness & Documentation',
];

export function DonateVolunteerSection({
  presetAmount,
  presetDesignation,
  presetCareNote,
  monthlyRaisedInr,
  donationsCount,
  activeVolunteersCount,
  onCreateDonation,
  onRegisterVolunteer,
}: DonateVolunteerSectionProps) {
  const [frequency, setFrequency] = useState<DonationFrequency>('one-time');
  const [amount, setAmount] = useState<number>(1500);
  const [customAmountInput, setCustomAmountInput] = useState<string>('1500');
  const [designation, setDesignation] = useState<DonationDesignation>(
    'Emergency Rescue & Ambulance',
  );
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [wants80G, setWants80G] = useState(false);
  const [panNumber, setPanNumber] = useState('');
  const [donationErrors, setDonationErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<DonationPledge | null>(null);

  const [volName, setVolName] = useState('');
  const [volEmail, setVolEmail] = useState('');
  const [volPhone, setVolPhone] = useState('');
  const [volNeighborhood, setVolNeighborhood] = useState('');
  const [volRole, setVolRole] = useState<VolunteerRole>('Pawsitive Collar & Vaccination Drive');
  const [volAvailability, setVolAvailability] =
    useState<VolunteerRegistration['availability']>('Weekends');
  const [volErrors, setVolErrors] = useState<Record<string, string>>({});
  const [confirmedVolunteer, setConfirmedVolunteer] = useState<VolunteerRegistration | null>(null);

  useEffect(() => {
    if (presetAmount && presetAmount >= 100) {
      setAmount(presetAmount);
      setCustomAmountInput(String(presetAmount));
      setReceipt(null);
    }
    if (presetDesignation) {
      setDesignation(presetDesignation);
    }
  }, [presetAmount, presetDesignation]);

  const impact = calculateDonationImpact(amount, frequency);
  const goalProgressPct = Math.min(
    100,
    Math.round((monthlyRaisedInr / ORGANIZATION_INFO.monthlyGoalInr) * 100),
  );

  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(customAmountInput);
    const validation = validateDonationForm({
      amount: numericAmount,
      donorName,
      email: donorEmail,
      phone: donorPhone,
      wants80G,
      panNumber,
    });
    if (Object.keys(validation).length > 0) {
      setDonationErrors(validation);
      return;
    }
    setDonationErrors({});
    const created = onCreateDonation({
      amount: Math.floor(numericAmount),
      frequency,
      designation,
      donorName: donorName.trim(),
      email: donorEmail.trim(),
      phone: donorPhone.trim(),
      wants80G,
      panNumber: wants80G ? panNumber.trim().toUpperCase() : undefined,
    });
    setReceipt(created);
    setDonorName('');
    setDonorEmail('');
    setDonorPhone('');
    setPanNumber('');
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateVolunteerForm({
      fullName: volName,
      email: volEmail,
      phone: volPhone,
      neighborhood: volNeighborhood,
      role: volRole,
    });
    if (Object.keys(validation).length > 0) {
      setVolErrors(validation);
      return;
    }
    setVolErrors({});
    const created = onRegisterVolunteer({
      fullName: volName.trim(),
      email: volEmail.trim(),
      phone: volPhone.trim(),
      neighborhood: volNeighborhood.trim(),
      role: volRole,
      availability: volAvailability,
    });
    setConfirmedVolunteer(created);
    setVolName('');
    setVolEmail('');
    setVolPhone('');
    setVolNeighborhood('');
  };

  return (
    <section id="donate" className="scroll-mt-16 py-20 sm:py-28 bg-[#FFFDFD] border-b border-[#F0D9E1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 7 cols: Loving Blush Donation Box */}
          <div className="lg:col-span-7 bg-[#FDF5F7] border border-[#F0D9E1] rounded-[28px] p-6 sm:p-8">
            <p className="text-sm font-medium text-[#C43E6B] mb-2">
              Every contribution is 80G tax-exempt
            </p>
            <h2 className="text-3xl font-normal tracking-tight text-[#2D1F25]">
              Help keep our bowls full and clinic open
            </h2>
            <p className="mt-2 text-sm text-[#553F49] leading-relaxed">
              We are funded entirely by kind neighbors and animal lovers. Every rupee goes straight
              to veterinary medicine, ambulance fuel, vaccines, and warm shelter food.
            </p>

            {/* Gentle Monthly Goal Progress */}
            <div className="mt-6 pb-6 border-b border-[#F0D9E1]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs mb-2">
                <span className="font-medium text-[#2D1F25]">
                  December shelter &amp; winter care fund
                </span>
                <span
                  data-testid="monthly-raised-display"
                  className="tabular-nums text-[#C43E6B] font-medium"
                >
                  {formatInr(monthlyRaisedInr)} of {formatInr(ORGANIZATION_INFO.monthlyGoalInr)} (
                  {goalProgressPct}%)
                </span>
              </div>
              <div className="w-full h-2.5 bg-[#F2DCE4] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#DF628C] to-[#C43E6B] rounded-full transition-all duration-300"
                  style={{ width: `${goalProgressPct}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-[#7A5F6B] tabular-nums">
                {142 + donationsCount} kind people have chipped in this month.
              </p>
            </div>

            {receipt ? (
              <div
                data-testid="donation-receipt-card"
                className="mt-6 bg-white border border-[#ECCAD6] rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#C43E6B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#A12F56] font-medium tabular-nums">
                      Receipt {receipt.id}
                    </p>
                    <h3 className="text-xl font-normal text-[#2D1F25] mt-0.5">
                      Thank you so much, {receipt.donorName}
                    </h3>
                  </div>
                </div>

                <dl className="text-sm border-y border-[#F3DFE6] py-4 space-y-2">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#7A5F6B]">Gift</dt>
                    <dd className="tabular-nums font-medium text-[#2D1F25]">
                      {formatInr(receipt.amount)} ({receipt.frequency === 'monthly' ? 'Monthly' : 'One-Time'})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#7A5F6B] shrink-0">Going toward</dt>
                    <dd className="font-medium text-[#2D1F25] text-right break-words min-w-0">{receipt.designation}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#7A5F6B] shrink-0">80G Tax Certificate</dt>
                    <dd className="font-medium text-[#A12F56] text-right break-words min-w-0">
                      {receipt.wants80G
                        ? `Issued for PAN ${receipt.panNumber}`
                        : 'Standard thank-you receipt'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#7A5F6B] shrink-0">Sent to</dt>
                    <dd className="text-[#2D1F25] text-right break-all min-w-0">{receipt.email}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium text-[#A12F56] bg-[#FDEBF1] hover:bg-[#F9D6E2] rounded-full cursor-pointer"
                >
                  Make Another Gift
                </button>
              </div>
            ) : (
              <form onSubmit={handleDonationSubmit} noValidate className="mt-6 space-y-5">
                {presetCareNote && (
                  <p className="text-xs text-[#A12F56] bg-white border border-[#ECCAD6] rounded-xl px-3.5 py-2.5">
                    Care Basket note attached: <span className="italic">“{presetCareNote}”</span>
                  </p>
                )}
                <div
                  role="group"
                  aria-label="Donation frequency"
                  className="grid grid-cols-2 sm:inline-flex p-1 bg-[#F4DFE7] rounded-xl w-full sm:w-auto"
                >
                  {(['one-time', 'monthly'] as const).map((freq) => (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setFrequency(freq)}
                      className={`px-4 py-2.5 sm:py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                        frequency === freq
                          ? 'bg-white text-[#C43E6B] shadow-xs'
                          : 'text-[#6A4E5A] hover:text-[#2D1F25]'
                      }`}
                    >
                      {freq === 'one-time' ? 'One-Time Gift' : 'Monthly Care'}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {PRESET_TIERS.map((tier) => {
                    const active = Number(customAmountInput) === tier.amount;
                    return (
                      <button
                        key={tier.amount}
                        type="button"
                        onClick={() => {
                          setAmount(tier.amount);
                          setCustomAmountInput(String(tier.amount));
                        }}
                        className={`p-3 rounded-2xl text-left border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C43E6B] text-white border-[#C43E6B] shadow-[0_6px_16px_-6px_rgba(196,62,107,0.45)]'
                            : 'bg-white text-[#2D1F25] border-[#EED3DD] hover:border-[#C43E6B]'
                        }`}
                      >
                        <span className="block tabular-nums text-base font-medium">
                          {tier.label}
                        </span>
                        <span
                          className={`block text-[11px] mt-0.5 leading-snug ${
                            active ? 'text-[#FDEBF1]' : 'text-[#7A5F6B]'
                          }`}
                        >
                          {tier.note}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="donate-amount" className="block text-xs font-medium text-[#553F49] mb-1">
                      Amount (INR)
                    </label>
                    <input
                      id="donate-amount"
                      type="number"
                      min={100}
                      step={50}
                      value={customAmountInput}
                      onChange={(e) => {
                        setCustomAmountInput(e.target.value);
                        const parsed = Number(e.target.value);
                        if (Number.isFinite(parsed) && parsed > 0) {
                          setAmount(parsed);
                        }
                      }}
                      className="w-full px-3.5 py-2.5 text-sm tabular-nums bg-white border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:border-[#C43E6B]"
                    />
                    {donationErrors.amount && (
                      <p role="alert" className="mt-1 text-xs text-[#B83249]">
                        {donationErrors.amount}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="donate-designation" className="block text-xs font-medium text-[#553F49] mb-1">
                      Where should it help?
                    </label>
                    <select
                      id="donate-designation"
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value as DonationDesignation)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:border-[#C43E6B]"
                    >
                      {DESIGNATIONS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {impact.amountInr >= 100 && (
                  <p className="text-xs text-[#A12F56] bg-[#FDEBF1] border border-[#F0CFD9] rounded-xl px-3.5 py-2.5 tabular-nums">
                    This helps provide{' '}
                    <span className="font-medium">{impact.mealsProvided} warm meals</span> or{' '}
                    <span className="font-medium">
                      {impact.dogsVaccinatedAndCollared} reflective collar &amp; vaccine packs
                    </span>
                    {frequency === 'monthly'
                      ? ` (${formatInr(impact.annualizedTotalInr)} across a year).`
                      : '.'}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label htmlFor="donor-name" className="block text-xs font-medium text-[#553F49] mb-1">
                      Your Name
                    </label>
                    <input
                      id="donor-name"
                      type="text"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="e.g., Aarav Patel"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:border-[#C43E6B]"
                    />
                    {donationErrors.donorName && (
                      <p role="alert" className="mt-1 text-xs text-[#B83249]">
                        {donationErrors.donorName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="donor-email" className="block text-xs font-medium text-[#553F49] mb-1">
                      Email for Receipt
                    </label>
                    <input
                      id="donor-email"
                      type="email"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="aarav@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:border-[#C43E6B]"
                    />
                    {donationErrors.email && (
                      <p role="alert" className="mt-1 text-xs text-[#B83249]">
                        {donationErrors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="donor-phone" className="block text-xs font-medium text-[#553F49] mb-1">
                      Mobile Number
                    </label>
                    <input
                      id="donor-phone"
                      type="tel"
                      value={donorPhone}
                      onChange={(e) => setDonorPhone(e.target.value)}
                      placeholder="98201 12233"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:border-[#C43E6B]"
                    />
                    {donationErrors.phone && (
                      <p role="alert" className="mt-1 text-xs text-[#B83249]">
                        {donationErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-1 space-y-3">
                  <label className="inline-flex items-center gap-2.5 text-sm text-[#2D1F25] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={wants80G}
                      onChange={(e) => setWants80G(e.target.checked)}
                      className="w-4 h-4 accent-[#C43E6B] rounded cursor-pointer"
                    />
                    <span>Send an 80G Tax Exemption Certificate (India)</span>
                  </label>

                  {wants80G && (
                    <div className="max-w-xs">
                      <label htmlFor="donor-pan" className="block text-xs font-medium text-[#553F49] mb-1">
                        PAN Number (10 characters)
                      </label>
                      <input
                        id="donor-pan"
                        type="text"
                        maxLength={10}
                        value={panNumber}
                        onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                        placeholder="ABCDE1234F"
                        className="w-full px-3.5 py-2 text-sm uppercase bg-white border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:border-[#C43E6B]"
                      />
                      {donationErrors.panNumber && (
                        <p role="alert" className="mt-1 text-xs text-[#B83249]">
                          {donationErrors.panNumber}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-medium text-white bg-[#C43E6B] hover:bg-[#A12F56] rounded-full transition-colors duration-150 shadow-[0_8px_20px_-6px_rgba(196,62,107,0.45)] cursor-pointer whitespace-nowrap"
                >
                  <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>
                    Confirm {formatInr(Math.max(0, Number(customAmountInput) || 0))}{' '}
                    {frequency === 'monthly' ? 'Monthly Gift' : 'Donation'}
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* Right 5 cols: Warm Petal Volunteer & Foster Box with Foster Puppy Photo */}
          <div
            id="volunteer"
            className="scroll-mt-20 lg:col-span-5 bg-[#F9EAF0] border border-[#EED3DD] rounded-[28px] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="p-2 bg-white border border-[#EED3DD] rounded-[20px] mb-6">
                <div className="aspect-[16/10] rounded-[13px] overflow-hidden bg-[#F4DFE7]">
                  <SafeImage
                    src={ASSET_PATHS.volunteerFosterPup}
                    alt="A smiling volunteer sitting in morning sunlight gently cradling a sleepy rescued puppy wrapped in a soft cotton towel"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-[#7A5F6B] mb-2">
                <span className="font-medium text-[#C43E6B]">Lend a hand</span>
                <span className="tabular-nums">{activeVolunteersCount} volunteers</span>
              </div>
              <h2 className="text-3xl font-normal tracking-tight text-[#2D1F25]">
                Volunteer or Foster
              </h2>
              <p className="mt-2 text-sm text-[#553F49] leading-relaxed">
                Come spend a quiet Sunday morning walking recovering dogs, joining a collar drive,
                or keeping a vaccinated puppy safe at home for two weeks.
              </p>

              {confirmedVolunteer ? (
                <div
                  data-testid="volunteer-confirmation"
                  className="mt-6 bg-white border border-[#ECCAD6] rounded-2xl p-5 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#C43E6B] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#A12F56] font-medium tabular-nums">
                        Volunteer ID {confirmedVolunteer.id}
                      </p>
                      <h3 className="text-lg font-normal text-[#2D1F25]">
                        We are glad to have you, {confirmedVolunteer.fullName}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#553F49] leading-relaxed">
                    Signed up for <span className="font-medium">{confirmedVolunteer.role}</span> (
                    {confirmedVolunteer.availability}) around {confirmedVolunteer.neighborhood}.
                    Join us this Sunday at 9:00 AM at our Sultanpur courtyard.
                  </p>
                  <button
                    type="button"
                    onClick={() => setConfirmedVolunteer(null)}
                    className="text-xs font-medium text-[#C43E6B] underline underline-offset-4 cursor-pointer"
                  >
                    Add another volunteer
                  </button>
                </div>
              ) : (
                <form onSubmit={handleVolunteerSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="vol-name" className="block text-xs font-medium text-[#553F49] mb-1">
                      Your Name
                    </label>
                    <input
                      id="vol-name"
                      type="text"
                      value={volName}
                      onChange={(e) => setVolName(e.target.value)}
                      placeholder="e.g., Meenakshi Iyer"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:border-[#C43E6B]"
                    />
                    {volErrors.fullName && (
                      <p role="alert" className="mt-1 text-xs text-[#B83249]">
                        {volErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="vol-email" className="block text-xs font-medium text-[#553F49] mb-1">
                        Email
                      </label>
                      <input
                        id="vol-email"
                        type="email"
                        value={volEmail}
                        onChange={(e) => setVolEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:border-[#C43E6B]"
                      />
                      {volErrors.email && (
                        <p role="alert" className="mt-1 text-xs text-[#B83249]">
                          {volErrors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="vol-phone" className="block text-xs font-medium text-[#553F49] mb-1">
                        Mobile Number
                      </label>
                      <input
                        id="vol-phone"
                        type="tel"
                        value={volPhone}
                        onChange={(e) => setVolPhone(e.target.value)}
                        placeholder="98110 98765"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:border-[#C43E6B]"
                      />
                      {volErrors.phone && (
                        <p role="alert" className="mt-1 text-xs text-[#B83249]">
                          {volErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="vol-neighborhood" className="block text-xs font-medium text-[#553F49] mb-1">
                      Neighborhood / City
                    </label>
                    <input
                      id="vol-neighborhood"
                      type="text"
                      value={volNeighborhood}
                      onChange={(e) => setVolNeighborhood(e.target.value)}
                      placeholder="e.g., Hauz Khas, New Delhi"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:border-[#C43E6B]"
                    />
                    {volErrors.neighborhood && (
                      <p role="alert" className="mt-1 text-xs text-[#B83249]">
                        {volErrors.neighborhood}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="vol-role" className="block text-xs font-medium text-[#553F49] mb-1">
                      How would you like to help?
                    </label>
                    <select
                      id="vol-role"
                      value={volRole}
                      onChange={(e) => setVolRole(e.target.value as VolunteerRole)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:border-[#C43E6B]"
                    >
                      {VOLUNTEER_ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="vol-availability" className="block text-xs font-medium text-[#553F49] mb-1">
                      When are you usually free?
                    </label>
                    <select
                      id="vol-availability"
                      value={volAvailability}
                      onChange={(e) =>
                        setVolAvailability(e.target.value as VolunteerRegistration['availability'])
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:border-[#C43E6B]"
                    >
                      <option value="Weekends">Weekends</option>
                      <option value="Weekday Mornings">Weekday Mornings</option>
                      <option value="Weekday Evenings">Weekday Evenings</option>
                      <option value="On-Call Emergency">On-Call Emergency</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-5 text-sm font-medium text-[#A12F56] bg-white hover:bg-[#C43E6B] hover:text-white border border-[#C43E6B] rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap"
                  >
                    Join as a Volunteer
                  </button>
                </form>
              )}
            </div>

            <div className="mt-8 pt-5 border-t border-[#E6C7D2] space-y-2 text-xs text-[#553F49]">
              <p className="font-medium text-[#2D1F25]">Weekend meetups</p>
              <div className="flex justify-between gap-2">
                <span>Sunday Shelter Morning</span>
                <span className="tabular-nums text-[#C43E6B] font-medium">9:00 AM · Sultanpur</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Evening Collar Walk</span>
                <span className="tabular-nums text-[#C43E6B] font-medium">5:30 PM · Saket</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
