import { useEffect, useState } from 'react';
import { CheckCircle2, Heart, X } from 'lucide-react';
import type { AdoptablePet, AdoptionApplication } from '../types/foundation';
import { validateAdoptionForm } from '../utils/foundationLogic';
import { HeartPawMark } from './PetMotifs';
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
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D1F25]/55 backdrop-blur-[2px] p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-3xl bg-white border border-[#F0D9E1] rounded-[28px] overflow-hidden my-auto max-h-[92vh] flex flex-col shadow-[0_24px_54px_-20px_rgba(45,31,37,0.35)]">
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#FDF5F7] border-b border-[#F0D9E1]">
          <div className="flex items-center gap-3">
            <HeartPawMark className="w-6 h-6 text-[#C43E6B] shrink-0" />
            <div>
              <p className="text-xs text-[#7A5F6B]">
                {pet.speciesLabel} · {pet.location}
              </p>
              <h3 id="adoption-modal-title" className="text-xl font-normal text-[#2D1F25]">
                Meet {pet.name}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${pet.name} adoption dialog`}
            className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-[#E4C3CF] bg-white text-[#553F49] hover:bg-[#F9EAF0] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 space-y-4">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F9EAF0]">
              <SafeImage
                src={pet.imageUrl}
                alt={pet.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <dl className="text-xs space-y-2 border-t border-[#F3DFE6] pt-3">
              <div className="flex justify-between gap-2">
                <dt className="text-[#7A5F6B]">Age &amp; Gender</dt>
                <dd className="font-medium text-[#2D1F25]">
                  {pet.age} · {pet.gender}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#7A5F6B]">Vaccines</dt>
                <dd className="font-medium text-[#C43E6B]">
                  {pet.vaccinated ? 'Up to date' : 'Scheduled'}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#7A5F6B]">Sterilization</dt>
                <dd className="font-medium text-[#2D1F25]">
                  {pet.neutered ? 'Done' : 'Free voucher included'}
                </dd>
              </div>
            </dl>

            <div className="border-t border-[#F3DFE6] pt-3 space-y-2 text-xs text-[#553F49] leading-relaxed">
              <p className="font-medium text-[#2D1F25]">About {pet.name}</p>
              <p>{pet.story}</p>
              <p className="font-medium text-[#2D1F25] pt-1">Health Notes</p>
              <p>{pet.medicalNotes}</p>
            </div>
          </div>

          <div className="md:col-span-7">
            {confirmedApp ? (
              <div className="bg-[#FDF5F7] border border-[#ECCAD6] rounded-2xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#C43E6B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#A12F56] font-medium tabular-nums">
                      Reference {confirmedApp.id}
                    </p>
                    <h4 className="text-lg font-medium text-[#2D1F25] mt-0.5">
                      We received your note about {pet.name}
                    </h4>
                  </div>
                </div>
                <p className="text-sm text-[#553F49] leading-relaxed">
                  Thank you, <span className="font-medium text-[#2D1F25]">{confirmedApp.applicantName}</span>.
                  Someone from our shelter team will call{' '}
                  <span className="tabular-nums font-medium">{confirmedApp.phone}</span> within a day
                  to arrange a calm visit so you can meet {pet.name} in person.
                </p>
                <dl className="text-xs border-t border-[#EED3DD] pt-3 space-y-1.5 text-[#7A5F6B]">
                  <div className="flex justify-between">
                    <dt>Home</dt>
                    <dd className="text-[#2D1F25] font-medium">{confirmedApp.homeType}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Neighborhood</dt>
                    <dd className="text-[#2D1F25] font-medium">{confirmedApp.city}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Next step</dt>
                    <dd className="text-[#A12F56] font-medium">Friendly phone chat</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#C43E6B] hover:bg-[#A12F56] rounded-full transition-colors cursor-pointer"
                >
                  Back to Animals
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <h4 className="text-base font-medium text-[#2D1F25]">
                    Ask to meet {pet.name}
                  </h4>
                  <p className="text-xs text-[#7A5F6B] mt-1">
                    There is no adoption fee. We simply have a relaxed conversation to make sure{' '}
                    {pet.name} will feel safe and happy with you.
                  </p>
                </div>

                <div>
                  <label htmlFor="adopt-name" className="block text-xs font-medium text-[#553F49] mb-1">
                    Your Name
                  </label>
                  <input
                    id="adopt-name"
                    type="text"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="e.g., Priya Sharma"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                  />
                  {errors.applicantName && (
                    <p role="alert" className="mt-1 text-xs text-[#B83249]">
                      {errors.applicantName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="adopt-email" className="block text-xs font-medium text-[#553F49] mb-1">
                      Email
                    </label>
                    <input
                      id="adopt-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-[#B83249]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="adopt-phone" className="block text-xs font-medium text-[#553F49] mb-1">
                      Phone Number
                    </label>
                    <input
                      id="adopt-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98110 12345"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs text-[#B83249]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="adopt-city" className="block text-xs font-medium text-[#553F49] mb-1">
                      Neighborhood / City
                    </label>
                    <input
                      id="adopt-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g., Saket, New Delhi"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                    />
                    {errors.city && (
                      <p role="alert" className="mt-1 text-xs text-[#B83249]">
                        {errors.city}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="adopt-home" className="block text-xs font-medium text-[#553F49] mb-1">
                      Home Type
                    </label>
                    <select
                      id="adopt-home"
                      value={homeType}
                      onChange={(e) => setHomeType(e.target.value as AdoptionApplication['homeType'])}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                    >
                      <option value="Apartment">Apartment</option>
                      <option value="Independent House">Independent House</option>
                      <option value="Farmhouse / Courtyard">Farmhouse / Courtyard</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="adopt-exp" className="block text-xs font-medium text-[#553F49] mb-1">
                    A little about your home
                  </label>
                  <textarea
                    id="adopt-exp"
                    rows={3}
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="Who lives at home, your daily routine, and whether you have other pets."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                  />
                  {errors.experience && (
                    <p role="alert" className="mt-1 text-xs text-[#B83249]">
                      {errors.experience}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 text-sm font-medium text-[#7A5F6B] hover:text-[#2D1F25] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#C43E6B] hover:bg-[#A12F56] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Heart className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>Send Adoption Request</span>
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
