import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { AdoptablePet, AdoptionApplication } from '../types/foundation';
import { validateAdoptionForm } from '../utils/foundationLogic';
import { SafeImage } from './SafeImage';

interface AdoptionModalProps {
  pet: AdoptablePet | null;
  existingApplication?: AdoptionApplication;
  onClose: () => void;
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

export function AdoptionModal({
  pet,
  existingApplication,
  onClose,
  onSubmitApplication,
}: AdoptionModalProps) {
  const [applicantName, setApplicantName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [homeType, setHomeType] = useState<AdoptionApplication['homeType']>('Apartment');
  const [experience, setExperience] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedApp, setConfirmedApp] = useState<AdoptionApplication | null>(null);

  useEffect(() => {
    setApplicantName('');
    setEmail('');
    setPhone('');
    setCity('');
    setHomeType('Apartment');
    setExperience('');
    setErrors({});
    setConfirmedApp(existingApplication ?? null);
  }, [pet, existingApplication]);

  useEffect(() => {
    if (!pet) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pet, onClose]);

  if (!pet) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateAdoptionForm({
      applicantName,
      email,
      phone,
      city,
      experience,
    });
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    const created = onSubmitApplication(pet, {
      applicantName: applicantName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      homeType,
      experience: experience.trim(),
    });
    setConfirmedApp(created);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="adoption-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B2623]/50 p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-3xl bg-white border border-[#E5DED4] rounded-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#FAF8F4] border-b border-[#E7E1D8]">
          <div>
            <p className="text-xs text-[#6E655D]">
              {pet.speciesLabel} · {pet.location}
            </p>
            <h3 id="adoption-modal-title" className="text-xl font-normal text-[#2B2623]">
              Meet {pet.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${pet.name} adoption dialog`}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E0D8CC] bg-white text-[#4E4640] hover:bg-[#F3EFE8] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 space-y-4">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F3EFE8]">
              <SafeImage
                src={pet.imageUrl}
                alt={pet.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <dl className="text-xs space-y-2 border-t border-[#ECE6DD] pt-3">
              <div className="flex justify-between gap-2">
                <dt className="text-[#6E655D]">Age &amp; Gender</dt>
                <dd className="font-medium text-[#2B2623]">
                  {pet.age} · {pet.gender}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#6E655D]">Vaccines</dt>
                <dd className="font-medium text-[#3D7A63]">
                  {pet.vaccinated ? 'Up to date' : 'Scheduled'}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#6E655D]">Sterilization</dt>
                <dd className="font-medium text-[#2B2623]">
                  {pet.neutered ? 'Done' : 'Free voucher included'}
                </dd>
              </div>
            </dl>

            <div className="border-t border-[#ECE6DD] pt-3 space-y-2 text-xs text-[#4E4640] leading-relaxed">
              <p className="font-medium text-[#2B2623]">About {pet.name}</p>
              <p>{pet.story}</p>
              <p className="font-medium text-[#2B2623] pt-1">Health Notes</p>
              <p>{pet.medicalNotes}</p>
            </div>
          </div>

          <div className="md:col-span-7">
            {confirmedApp ? (
              <div className="bg-[#EDF3EF] border border-[#CFE0D5] rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#3D7A63] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#2F614E] font-medium tabular-nums">
                      Reference {confirmedApp.id}
                    </p>
                    <h4 className="text-lg font-medium text-[#2B2623] mt-0.5">
                      We received your note about {pet.name}
                    </h4>
                  </div>
                </div>
                <p className="text-sm text-[#4E4640] leading-relaxed">
                  Thank you, <span className="font-medium text-[#2B2623]">{confirmedApp.applicantName}</span>.
                  Someone from our shelter team will call{' '}
                  <span className="tabular-nums font-medium">{confirmedApp.phone}</span> within a day
                  to arrange a calm visit so you can meet {pet.name} in person.
                </p>
                <dl className="text-xs border-t border-[#D6E4DB] pt-3 space-y-1.5 text-[#6E655D]">
                  <div className="flex justify-between">
                    <dt>Home</dt>
                    <dd className="text-[#2B2623] font-medium">{confirmedApp.homeType}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Neighborhood</dt>
                    <dd className="text-[#2B2623] font-medium">{confirmedApp.city}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Next step</dt>
                    <dd className="text-[#2F614E] font-medium">Friendly phone chat</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#3D7A63] hover:bg-[#2F614E] rounded-lg transition-colors cursor-pointer"
                >
                  Back to Animals
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <h4 className="text-base font-medium text-[#2B2623]">
                    Ask to meet {pet.name}
                  </h4>
                  <p className="text-xs text-[#6E655D] mt-1">
                    There is no adoption fee. We simply have a relaxed conversation to make sure{' '}
                    {pet.name} will feel safe and happy with you.
                  </p>
                </div>

                <div>
                  <label htmlFor="adopt-name" className="block text-xs font-medium text-[#4E4640] mb-1">
                    Your Name
                  </label>
                  <input
                    id="adopt-name"
                    type="text"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="e.g., Priya Sharma"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:bg-white focus:border-[#3D7A63]"
                  />
                  {errors.applicantName && (
                    <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                      {errors.applicantName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="adopt-email" className="block text-xs font-medium text-[#4E4640] mb-1">
                      Email
                    </label>
                    <input
                      id="adopt-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:bg-white focus:border-[#3D7A63]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="adopt-phone" className="block text-xs font-medium text-[#4E4640] mb-1">
                      Phone Number
                    </label>
                    <input
                      id="adopt-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98110 12345"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:bg-white focus:border-[#3D7A63]"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="adopt-city" className="block text-xs font-medium text-[#4E4640] mb-1">
                      Neighborhood / City
                    </label>
                    <input
                      id="adopt-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g., Saket, New Delhi"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:bg-white focus:border-[#3D7A63]"
                    />
                    {errors.city && (
                      <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                        {errors.city}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="adopt-home" className="block text-xs font-medium text-[#4E4640] mb-1">
                      Home Type
                    </label>
                    <select
                      id="adopt-home"
                      value={homeType}
                      onChange={(e) => setHomeType(e.target.value as AdoptionApplication['homeType'])}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:bg-white focus:border-[#3D7A63]"
                    >
                      <option value="Apartment">Apartment</option>
                      <option value="Independent House">Independent House</option>
                      <option value="Farmhouse / Courtyard">Farmhouse / Courtyard</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="adopt-exp" className="block text-xs font-medium text-[#4E4640] mb-1">
                    A little about your home
                  </label>
                  <textarea
                    id="adopt-exp"
                    rows={3}
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="Who lives at home, your daily routine, and whether you have other pets."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DDD5C9] rounded-lg text-[#2B2623] focus:outline-none focus:bg-white focus:border-[#3D7A63]"
                  />
                  {errors.experience && (
                    <p role="alert" className="mt-1 text-xs text-[#C44D42]">
                      {errors.experience}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 text-sm font-medium text-[#6E655D] hover:text-[#2B2623] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-medium text-white bg-[#3D7A63] hover:bg-[#2F614E] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Send Adoption Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
