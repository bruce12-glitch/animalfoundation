import { useState } from 'react';
import { CheckCircle2, Phone } from 'lucide-react';
import { HELPLINE_DIRECTORY, ORGANIZATION_INFO } from '../data/foundationData';
import type { RescueCase, RescueUrgency } from '../types/foundation';
import { validateRescueReport } from '../utils/foundationLogic';

interface RescueSectionProps {
  rescueCases: RescueCase[];
  onCreateRescueCase: (payload: {
    animalType: RescueCase['animalType'];
    urgency: RescueUrgency;
    location: string;
    reporterName: string;
    phone: string;
    description: string;
  }) => RescueCase;
}

const ANIMAL_TYPES: RescueCase['animalType'][] = [
  'Street Dog',
  'Puppy',
  'Cat / Kitten',
  'Cow / Cattle',
  'Bird / Other',
];

const URGENCY_LEVELS: RescueUrgency[] = [
  'Critical — Road Accident / Bleeding',
  'High — Illness / Dehydration',
  'Standard — Shelter / Vaccination',
];

const DIRECTORY_STATES = [
  'All States',
  ...Array.from(new Set(HELPLINE_DIRECTORY.map((entry) => entry.state))),
];

export function RescueSection({ rescueCases, onCreateRescueCase }: RescueSectionProps) {
  const [animalType, setAnimalType] = useState<RescueCase['animalType']>('Street Dog');
  const [urgency, setUrgency] = useState<RescueUrgency>('Critical — Road Accident / Bleeding');
  const [location, setLocation] = useState('');
  const [reporterName, setReporterName] = useState('');
  const [phone, setPhone] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [latestCreated, setLatestCreated] = useState<RescueCase | null>(null);
  const [selectedState, setSelectedState] = useState<string>('All States');

  const filteredDirectory =
    selectedState === 'All States'
      ? HELPLINE_DIRECTORY
      : HELPLINE_DIRECTORY.filter((entry) => entry.state === selectedState);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateRescueReport({
      animalType,
      urgency,
      location,
      reporterName,
      phone,
      description,
    });
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    const created = onCreateRescueCase({
      animalType,
      urgency,
      location: location.trim(),
      reporterName: reporterName.trim(),
      phone: phone.trim(),
      description: description.trim(),
    });
    setLatestCreated(created);
    setLocation('');
    setReporterName('');
    setPhone('');
    setDescription('');
  };

  return (
    <section
      id="rescue"
      className="scroll-mt-16 py-20 sm:py-28 bg-[#FDF5F7] pet-pattern-blush border-b border-[#F0D9E1]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#F0D9E1]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#B83249] mb-2">
              24-Hour Rescue Helpline &amp; India Directory
            </p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#2D1F25]">
              Found an injured animal? Stay calm—we are here to help.
            </h2>
          </div>

          <a
            href={ORGANIZATION_INFO.helplineHref}
            className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#B83249] hover:bg-[#96253A] text-white text-sm font-medium rounded-full transition-colors shadow-[0_6px_16px_-6px_rgba(184,50,73,0.45)] whitespace-nowrap shrink-0 w-fit"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">Call {ORGANIZATION_INFO.helplineDisplay}</span>
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Calm Emergency Form + Recent Rescues */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#F0D9E1] rounded-[24px] p-6 sm:p-8 shadow-[0_12px_30px_-20px_rgba(161,47,86,0.16)]">
              <h3 className="text-2xl font-normal text-[#2D1F25]">
                Tell our rescue team where you are
              </h3>
              <p className="mt-1.5 text-sm text-[#7A5F6B] leading-relaxed">
                If it is safe, offer a little water and stay nearby until our handler calls you
                from the road.
              </p>

              {latestCreated && (
                <div
                  role="status"
                  className="mt-5 p-4 rounded-2xl bg-[#FDEBF1] border border-[#ECCAD6] flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#C43E6B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-medium text-[#2D1F25]">
                      Rescue Logged: <span className="tabular-nums">{latestCreated.id}</span>
                    </p>
                    <p className="text-xs text-[#553F49] mt-0.5">
                      Our ambulance team has received your location ({latestCreated.location}) and
                      is calling {latestCreated.phone}.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rescue-animal" className="block text-xs font-medium text-[#553F49] mb-1">
                      Animal
                    </label>
                    <select
                      id="rescue-animal"
                      value={animalType}
                      onChange={(e) => setAnimalType(e.target.value as RescueCase['animalType'])}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                    >
                      {ANIMAL_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="rescue-urgency" className="block text-xs font-medium text-[#553F49] mb-1">
                      How urgent is it?
                    </label>
                    <select
                      id="rescue-urgency"
                      value={urgency}
                      onChange={(e) => setUrgency(e.target.value as RescueUrgency)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                    >
                      {URGENCY_LEVELS.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="rescue-location" className="block text-xs font-medium text-[#553F49] mb-1">
                    Landmark &amp; Street Address
                  </label>
                  <input
                    id="rescue-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., Outside Saket Metro Gate 2, near the tea stall"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                  />
                  {errors.location && (
                    <p role="alert" className="mt-1 text-xs text-[#B83249]">
                      {errors.location}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rescue-reporter" className="block text-xs font-medium text-[#553F49] mb-1">
                      Your Name
                    </label>
                    <input
                      id="rescue-reporter"
                      type="text"
                      value={reporterName}
                      onChange={(e) => setReporterName(e.target.value)}
                      placeholder="e.g., Karan Mehta"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                    />
                    {errors.reporterName && (
                      <p role="alert" className="mt-1 text-xs text-[#B83249]">
                        {errors.reporterName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="rescue-phone" className="block text-xs font-medium text-[#553F49] mb-1">
                      Phone Number
                    </label>
                    <input
                      id="rescue-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98765 43210"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs text-[#B83249]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="rescue-desc" className="block text-xs font-medium text-[#553F49] mb-1">
                    What happened?
                  </label>
                  <textarea
                    id="rescue-desc"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Share if the animal is bleeding, able to walk, or resting in a quiet corner."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                  />
                  {errors.description && (
                    <p role="alert" className="mt-1 text-xs text-[#B83249]">
                      {errors.description}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-5 text-sm font-medium text-white bg-[#B83249] hover:bg-[#96253A] rounded-full transition-colors duration-150 shadow-[0_6px_16px_-6px_rgba(184,50,73,0.45)] cursor-pointer whitespace-nowrap"
                >
                  Send Rescue Request
                </button>
              </form>
            </div>

            <div className="bg-white border border-[#F0D9E1] rounded-[24px] p-6 shadow-[0_12px_30px_-20px_rgba(161,47,86,0.14)]">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#F3DFE6]">
                <h3 className="text-lg font-normal text-[#2D1F25]">Today&apos;s Rescues</h3>
                <span className="text-xs tabular-nums text-[#7A5F6B]">
                  {rescueCases.length} cases logged
                </span>
              </div>

              <ul data-testid="rescue-dispatch-list" className="divide-y divide-[#F3DFE6]">
                {rescueCases.slice(0, 5).map((item) => (
                  <li key={item.id} className="py-4 first:pt-4 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#2D1F25] tabular-nums">
                        {item.id} · {item.animalType}
                      </span>
                      <span className="font-medium text-[#C43E6B]">
                        {item.status} · {item.reportedAt}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#2D1F25]">{item.location}</p>
                    <p className="mt-1 text-xs text-[#7A5F6B] leading-relaxed">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Calm India Helpline Directory */}
          <div className="lg:col-span-6 bg-white border border-[#F0D9E1] rounded-[24px] p-6 sm:p-8 shadow-[0_12px_30px_-20px_rgba(161,47,86,0.16)]">
            <div className="pb-5 border-b border-[#F3DFE6]">
              <h3 className="text-2xl font-normal text-[#2D1F25]">
                Rescue Partners Across India
              </h3>
              <p className="mt-1 text-sm text-[#7A5F6B]">
                Calling from another city? Reach a trusted local shelter directly.
              </p>
            </div>

            <div className="mt-5">
              <span className="block text-xs font-medium text-[#7A5F6B] mb-2">
                Choose a state
              </span>
              <div className="flex flex-wrap gap-1.5">
                {DIRECTORY_STATES.map((stateName) => {
                  const active = selectedState === stateName;
                  return (
                    <button
                      key={stateName}
                      type="button"
                      onClick={() => setSelectedState(stateName)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#C43E6B] text-white'
                          : 'bg-[#F9EAF0] text-[#553F49] hover:bg-[#F3DAE4]'
                      }`}
                    >
                      {stateName}
                    </button>
                  );
                })}
              </div>
            </div>

            <div data-testid="helpline-directory-list" className="mt-6 divide-y divide-[#F3DFE6]">
              {filteredDirectory.map((entry) => (
                <div
                  key={entry.id}
                  className="py-4 first:pt-2 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs text-[#7A5F6B]">
                      {entry.state} · {entry.city} · {entry.hours}
                    </p>
                    <p className="mt-0.5 text-base font-medium text-[#2D1F25]">
                      {entry.organization}
                    </p>
                    <p className="mt-0.5 text-xs text-[#7A5F6B]">{entry.specialty}</p>
                  </div>
                  <a
                    href={`tel:${entry.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium tabular-nums text-[#A12F56] bg-[#FDEBF1] hover:bg-[#F9D6E2] rounded-full whitespace-nowrap shrink-0 w-fit"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{entry.phone}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
