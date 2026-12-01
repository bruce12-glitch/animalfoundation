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
    <section id="rescue" className="scroll-mt-16 py-20 sm:py-28 bg-[#FAF8F4] border-b border-[#E7E1D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E7E1D8]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C44D42] mb-2">
              24-Hour Rescue Helpline &amp; India Directory
            </p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#2B2623]">
              Found an injured animal? Stay calm—we are here to help.
            </h2>
          </div>

          <a
            href={ORGANIZATION_INFO.helplineHref}
            className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#C44D42] hover:bg-[#A53D33] text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 w-fit"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">Call {ORGANIZATION_INFO.helplineDisplay}</span>
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Calm Emergency Form + Recent Rescues */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#E7E1D8] rounded-2xl p-6 sm:p-8">
              <h3 className="text-2xl font-normal text-[#2B2623]">
                Tell our rescue team where you are
              </h3>
              <p className="mt-1.5 text-sm text-[#6E655D] leading-relaxed">
                If it is safe, offer a little water and stay nearby until our handler calls you
                from the road.
              </p>

              {latestCreated && (
                <div
                  role="status"
                  className="mt-5 p-4 rounded-xl bg-[#EDF3EF] border border-[#CFE0D5] flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#3D7A63] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-medium text-[#2B2623]">
                      Rescue Logged: <span className="tabular-nums">{latestCreated.id}</span>
                    </p>
                    <p className="text-xs text-[#4E4640] mt-0.5">
                      Our ambulance team has received your location ({latestCreated.location}) and
                      is calling {latestCreated.phone}.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rescue-animal" className="block text-xs font-medium text-[#4E4640] mb-1">
                      Animal
                    </label>
                    <select
                      id="rescue-animal"
                      value={animalType}
                      onChange={(e) => setAnimalType(e.target.value as RescueCase['animalType'])}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:bg-white focus:border-[#3D7A63]"
                    >
                      {ANIMAL_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="rescue-urgency" className="block text-xs font-medium text-[#4E4640] mb-1">
                      How urgent is it?
                    </label>
                    <select
                      id="rescue-urgency"
                      value={urgency}
                      onChange={(e) => setUrgency(e.target.value as RescueUrgency)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:bg-white focus:border-[#3D7A63]"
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
                  <label htmlFor="rescue-location" className="block text-xs font-medium text-[#4E4640] mb-1">
                    Landmark &amp; Street Address
                  </label>
                  <input
                    id="rescue-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., Outside Saket Metro Gate 2, near the tea stall"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:bg-white focus:border-[#3D7A63]"
                  />
                  {errors.location && (
                    <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                      {errors.location}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rescue-reporter" className="block text-xs font-medium text-[#4E4640] mb-1">
                      Your Name
                    </label>
                    <input
                      id="rescue-reporter"
                      type="text"
                      value={reporterName}
                      onChange={(e) => setReporterName(e.target.value)}
                      placeholder="e.g., Karan Mehta"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:bg-white focus:border-[#3D7A63]"
                    />
                    {errors.reporterName && (
                      <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                        {errors.reporterName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="rescue-phone" className="block text-xs font-medium text-[#4E4640] mb-1">
                      Phone Number
                    </label>
                    <input
                      id="rescue-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98765 43210"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:bg-white focus:border-[#3D7A63]"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="rescue-desc" className="block text-xs font-medium text-[#4E4640] mb-1">
                    What happened?
                  </label>
                  <textarea
                    id="rescue-desc"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Share if the animal is bleeding, able to walk, or resting in a quiet corner."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:bg-white focus:border-[#3D7A63]"
                  />
                  {errors.description && (
                    <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                      {errors.description}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-5 text-sm font-medium text-white bg-[#C44D42] hover:bg-[#A53D33] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  Send Rescue Request
                </button>
              </form>
            </div>

            <div className="bg-white border border-[#E7E1D8] rounded-2xl p-6">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#EFEAE2]">
                <h3 className="text-lg font-normal text-[#2B2623]">Today&apos;s Rescues</h3>
                <span className="text-xs tabular-nums text-[#6E655D]">
                  {rescueCases.length} cases logged
                </span>
              </div>

              <ul data-testid="rescue-dispatch-list" className="divide-y divide-[#EFEAE2]">
                {rescueCases.slice(0, 5).map((item) => (
                  <li key={item.id} className="py-4 first:pt-4 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#2B2623] tabular-nums">
                        {item.id} · {item.animalType}
                      </span>
                      <span className="font-medium text-[#3D7A63]">
                        {item.status} · {item.reportedAt}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#2B2623]">{item.location}</p>
                    <p className="mt-1 text-xs text-[#6E655D] leading-relaxed">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Calm India Helpline Directory */}
          <div className="lg:col-span-6 bg-white border border-[#E7E1D8] rounded-2xl p-6 sm:p-8">
            <div className="pb-5 border-b border-[#EFEAE2]">
              <h3 className="text-2xl font-normal text-[#2B2623]">
                Rescue Partners Across India
              </h3>
              <p className="mt-1 text-sm text-[#6E655D]">
                Calling from another city? Reach a trusted local shelter directly.
              </p>
            </div>

            <div className="mt-5">
              <span className="block text-xs font-medium text-[#6E655D] mb-2">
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
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#3D7A63] text-white'
                          : 'bg-[#F3EFE8] text-[#4E4640] hover:bg-[#E7E0D5]'
                      }`}
                    >
                      {stateName}
                    </button>
                  );
                })}
              </div>
            </div>

            <div data-testid="helpline-directory-list" className="mt-6 divide-y divide-[#EFEAE2]">
              {filteredDirectory.map((entry) => (
                <div
                  key={entry.id}
                  className="py-4 first:pt-2 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs text-[#6E655D]">
                      {entry.state} · {entry.city} · {entry.hours}
                    </p>
                    <p className="mt-0.5 text-base font-medium text-[#2B2623]">
                      {entry.organization}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6E655D]">{entry.specialty}</p>
                  </div>
                  <a
                    href={`tel:${entry.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium tabular-nums text-[#2F614E] bg-[#EDF3EF] hover:bg-[#DCE9E1] rounded-lg whitespace-nowrap shrink-0 w-fit"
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
