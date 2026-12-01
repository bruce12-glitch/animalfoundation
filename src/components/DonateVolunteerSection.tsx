import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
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
    <section id="donate" className="scroll-mt-16 py-20 sm:py-28 bg-white border-b border-[#E7E1D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 7 cols: Calm Donation Box */}
          <div className="lg:col-span-7 bg-[#FAF8F4] border border-[#E7E1D8] rounded-2xl p-6 sm:p-8">
            <p className="text-sm font-medium text-[#3D7A63] mb-2">
              Every contribution is 80G tax-exempt
            </p>
            <h2 className="text-3xl font-normal tracking-tight text-[#2B2623]">
              Help keep our bowls full and clinic open
            </h2>
            <p className="mt-2 text-sm text-[#6E655D] leading-relaxed">
              We are funded entirely by kind neighbors and animal lovers. Every rupee goes straight
              to veterinary medicine, ambulance fuel, vaccines, and warm shelter food.
            </p>

            {/* Gentle Monthly Goal Progress */}
            <div className="mt-6 pb-6 border-b border-[#E7E1D8]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs mb-2">
                <span className="font-medium text-[#2B2623]">
                  December shelter &amp; winter care fund
                </span>
                <span
                  data-testid="monthly-raised-display"
                  className="tabular-nums text-[#3D7A63] font-medium"
                >
                  {formatInr(monthlyRaisedInr)} of {formatInr(ORGANIZATION_INFO.monthlyGoalInr)} (
                  {goalProgressPct}%)
                </span>
              </div>
              <div className="w-full h-2 bg-[#E7E1D8] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#3D7A63] transition-all duration-300"
                  style={{ width: `${goalProgressPct}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-[#6E655D] tabular-nums">
                {142 + donationsCount} kind people have chipped in this month.
              </p>
            </div>

            {receipt ? (
              <div
                data-testid="donation-receipt-card"
                className="mt-6 bg-white border border-[#CFE0D5] rounded-xl p-6 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#3D7A63] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#2F614E] font-medium tabular-nums">
                      Receipt {receipt.id}
                    </p>
                    <h3 className="text-xl font-normal text-[#2B2623] mt-0.5">
                      Thank you so much, {receipt.donorName}
                    </h3>
                  </div>
                </div>

                <dl className="text-sm border-y border-[#EFEAE2] py-4 space-y-2">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6E655D]">Gift</dt>
                    <dd className="tabular-nums font-medium text-[#2B2623]">
                      {formatInr(receipt.amount)} ({receipt.frequency === 'monthly' ? 'Monthly' : 'One-Time'})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6E655D]">Going toward</dt>
                    <dd className="font-medium text-[#2B2623]">{receipt.designation}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6E655D]">80G Tax Certificate</dt>
                    <dd className="font-medium text-[#2F614E]">
                      {receipt.wants80G
                        ? `Issued for PAN ${receipt.panNumber}`
                        : 'Standard thank-you receipt'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6E655D]">Sent to</dt>
                    <dd className="text-[#2B2623]">{receipt.email}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="px-4 py-2.5 text-sm font-medium text-[#2F614E] bg-[#EDF3EF] hover:bg-[#DCE9E1] rounded-lg cursor-pointer"
                >
                  Make Another Gift
                </button>
              </div>
            ) : (
              <form onSubmit={handleDonationSubmit} noValidate className="mt-6 space-y-5">
                <div
                  role="group"
                  aria-label="Donation frequency"
                  className="inline-flex p-1 bg-[#EFEAE2] rounded-lg"
                >
                  {(['one-time', 'monthly'] as const).map((freq) => (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setFrequency(freq)}
                      className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        frequency === freq
                          ? 'bg-white text-[#2B2623] shadow-xs'
                          : 'text-[#6E655D] hover:text-[#2B2623]'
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
                        className={`p-3 rounded-xl text-left border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#3D7A63] text-white border-[#3D7A63]'
                            : 'bg-white text-[#2B2623] border-[#E5DED4] hover:border-[#3D7A63]'
                        }`}
                      >
                        <span className="block tabular-nums text-base font-medium">
                          {tier.label}
                        </span>
                        <span
                          className={`block text-[11px] mt-0.5 leading-snug ${
                            active ? 'text-[#DFEFE7]' : 'text-[#6E655D]'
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
                    <label htmlFor="donate-amount" className="block text-xs font-medium text-[#4E4640] mb-1">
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
                      className="w-full px-3.5 py-2.5 text-sm tabular-nums bg-white border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:border-[#3D7A63]"
                    />
                    {donationErrors.amount && (
                      <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                        {donationErrors.amount}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="donate-designation" className="block text-xs font-medium text-[#4E4640] mb-1">
                      Where should it help?
                    </label>
                    <select
                      id="donate-designation"
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value as DonationDesignation)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:border-[#3D7A63]"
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
                  <p className="text-xs text-[#2F614E] bg-[#EDF3EF] border border-[#D4E3D9] rounded-lg px-3.5 py-2.5 tabular-nums">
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
                    <label htmlFor="donor-name" className="block text-xs font-medium text-[#4E4640] mb-1">
                      Your Name
                    </label>
                    <input
                      id="donor-name"
                      type="text"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="e.g., Aarav Patel"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:border-[#3D7A63]"
                    />
                    {donationErrors.donorName && (
                      <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                        {donationErrors.donorName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="donor-email" className="block text-xs font-medium text-[#4E4640] mb-1">
                      Email for Receipt
                    </label>
                    <input
                      id="donor-email"
                      type="email"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="aarav@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:border-[#3D7A63]"
                    />
                    {donationErrors.email && (
                      <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                        {donationErrors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="donor-phone" className="block text-xs font-medium text-[#4E4640] mb-1">
                      Mobile Number
                    </label>
                    <input
                      id="donor-phone"
                      type="tel"
                      value={donorPhone}
                      onChange={(e) => setDonorPhone(e.target.value)}
                      placeholder="98201 12233"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:border-[#3D7A63]"
                    />
                    {donationErrors.phone && (
                      <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                        {donationErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-1 space-y-3">
                  <label className="inline-flex items-center gap-2.5 text-sm text-[#2B2623] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={wants80G}
                      onChange={(e) => setWants80G(e.target.checked)}
                      className="w-4 h-4 accent-[#3D7A63] rounded cursor-pointer"
                    />
                    <span>Send an 80G Tax Exemption Certificate (India)</span>
                  </label>

                  {wants80G && (
                    <div className="max-w-xs">
                      <label htmlFor="donor-pan" className="block text-xs font-medium text-[#4E4640] mb-1">
                        PAN Number (10 characters)
                      </label>
                      <input
                        id="donor-pan"
                        type="text"
                        maxLength={10}
                        value={panNumber}
                        onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                        placeholder="ABCDE1234F"
                        className="w-full px-3.5 py-2 text-sm uppercase bg-white border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:border-[#3D7A63]"
                      />
                      {donationErrors.panNumber && (
                        <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                          {donationErrors.panNumber}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-medium text-white bg-[#3D7A63] hover:bg-[#2F614E] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  Confirm {formatInr(Math.max(0, Number(customAmountInput) || 0))}{' '}
                  {frequency === 'monthly' ? 'Monthly Gift' : 'Donation'}
                </button>
              </form>
            )}
          </div>

          {/* Right 5 cols: Warm Volunteer & Foster Box with Foster Puppy Photo */}
          <div
            id="volunteer"
            className="scroll-mt-20 lg:col-span-5 bg-[#F3EFE8] border border-[#E5DED4] rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#E7E1D8] mb-6">
                <SafeImage
                  src={ASSET_PATHS.volunteerFosterPup}
                  alt="A smiling volunteer sitting in morning sunlight gently cradling a sleepy rescued puppy wrapped in a soft cotton towel"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-[#6E655D] mb-2">
                <span className="font-medium text-[#3D7A63]">Lend a hand</span>
                <span className="tabular-nums">{activeVolunteersCount} volunteers</span>
              </div>
              <h2 className="text-3xl font-normal tracking-tight text-[#2B2623]">
                Volunteer or Foster
              </h2>
              <p className="mt-2 text-sm text-[#4E4640] leading-relaxed">
                Come spend a quiet Sunday morning walking recovering dogs, joining a collar drive,
                or keeping a vaccinated puppy safe at home for two weeks.
              </p>

              {confirmedVolunteer ? (
                <div
                  data-testid="volunteer-confirmation"
                  className="mt-6 bg-white border border-[#CFE0D5] rounded-xl p-5 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#3D7A63] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#2F614E] font-medium tabular-nums">
                        Volunteer ID {confirmedVolunteer.id}
                      </p>
                      <h3 className="text-lg font-normal text-[#2B2623]">
                        We are glad to have you, {confirmedVolunteer.fullName}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4E4640] leading-relaxed">
                    Signed up for <span className="font-medium">{confirmedVolunteer.role}</span> (
                    {confirmedVolunteer.availability}) around {confirmedVolunteer.neighborhood}.
                    Join us this Sunday at 9:00 AM at our Sultanpur courtyard.
                  </p>
                  <button
                    type="button"
                    onClick={() => setConfirmedVolunteer(null)}
                    className="text-xs font-medium text-[#3D7A63] underline underline-offset-4 cursor-pointer"
                  >
                    Add another volunteer
                  </button>
                </div>
              ) : (
                <form onSubmit={handleVolunteerSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="vol-name" className="block text-xs font-medium text-[#4E4640] mb-1">
                      Your Name
                    </label>
                    <input
                      id="vol-name"
                      type="text"
                      value={volName}
                      onChange={(e) => setVolName(e.target.value)}
                      placeholder="e.g., Meenakshi Iyer"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:border-[#3D7A63]"
                    />
                    {volErrors.fullName && (
                      <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                        {volErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="vol-email" className="block text-xs font-medium text-[#4E4640] mb-1">
                        Email
                      </label>
                      <input
                        id="vol-email"
                        type="email"
                        value={volEmail}
                        onChange={(e) => setVolEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:border-[#3D7A63]"
                      />
                      {volErrors.email && (
                        <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                          {volErrors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="vol-phone" className="block text-xs font-medium text-[#4E4640] mb-1">
                        Mobile Number
                      </label>
                      <input
                        id="vol-phone"
                        type="tel"
                        value={volPhone}
                        onChange={(e) => setVolPhone(e.target.value)}
                        placeholder="98110 98765"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:border-[#3D7A63]"
                      />
                      {volErrors.phone && (
                        <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                          {volErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="vol-neighborhood" className="block text-xs font-medium text-[#4E4640] mb-1">
                      Neighborhood / City
                    </label>
                    <input
                      id="vol-neighborhood"
                      type="text"
                      value={volNeighborhood}
                      onChange={(e) => setVolNeighborhood(e.target.value)}
                      placeholder="e.g., Hauz Khas, New Delhi"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:border-[#3D7A63]"
                    />
                    {volErrors.neighborhood && (
                      <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                        {volErrors.neighborhood}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="vol-role" className="block text-xs font-medium text-[#4E4640] mb-1">
                      How would you like to help?
                    </label>
                    <select
                      id="vol-role"
                      value={volRole}
                      onChange={(e) => setVolRole(e.target.value as VolunteerRole)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:border-[#3D7A63]"
                    >
                      {VOLUNTEER_ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="vol-availability" className="block text-xs font-medium text-[#4E4640] mb-1">
                      When are you usually free?
                    </label>
                    <select
                      id="vol-availability"
                      value={volAvailability}
                      onChange={(e) =>
                        setVolAvailability(e.target.value as VolunteerRegistration['availability'])
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:border-[#3D7A63]"
                    >
                      <option value="Weekends">Weekends</option>
                      <option value="Weekday Mornings">Weekday Mornings</option>
                      <option value="Weekday Evenings">Weekday Evenings</option>
                      <option value="On-Call Emergency">On-Call Emergency</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-5 text-sm font-medium text-[#2F614E] bg-white hover:bg-[#3D7A63] hover:text-white border border-[#3D7A63] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
                  >
                    Join as a Volunteer
                  </button>
                </form>
              )}
            </div>

            <div className="mt-8 pt-5 border-t border-[#E2DAD0] space-y-2 text-xs text-[#4E4640]">
              <p className="font-medium text-[#2B2623]">Weekend meetups</p>
              <div className="flex justify-between gap-2">
                <span>Sunday Shelter Morning</span>
                <span className="tabular-nums text-[#3D7A63]">9:00 AM · Sultanpur</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Evening Collar Walk</span>
                <span className="tabular-nums text-[#3D7A63]">5:30 PM · Saket</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
