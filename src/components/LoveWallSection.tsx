import { useState } from 'react';
import { CheckCircle2, Heart } from 'lucide-react';
import type { LoveWallNote, PetStampVariant } from '../types/foundation';
import { validateLoveNoteForm } from '../utils/foundationLogic';
import { PetStampMark } from './PetMotifs';

interface LoveWallSectionProps {
  notes: LoveWallNote[];
  onAddNote: (payload: {
    authorName: string;
    cityOrPet: string;
    message: string;
    stamp: PetStampVariant;
  }) => LoveWallNote;
}

const STAMP_OPTIONS: { id: PetStampVariant; label: string }[] = [
  { id: 'heart-paw', label: 'Heart Paw' },
  { id: 'dog-ear', label: 'Happy Pup' },
  { id: 'cat-whisker', label: 'Sweet Kitty' },
  { id: 'sleeping-pup', label: 'Cozy Nap' },
];

export function LoveWallSection({ notes, onAddNote }: LoveWallSectionProps) {
  const [authorName, setAuthorName] = useState('');
  const [cityOrPet, setCityOrPet] = useState('');
  const [message, setMessage] = useState('');
  const [stamp, setStamp] = useState<PetStampVariant>('heart-paw');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [justPosted, setJustPosted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateLoveNoteForm({ authorName, cityOrPet, message });
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setJustPosted(false);
      return;
    }
    setErrors({});
    onAddNote({
      authorName: authorName.trim(),
      cityOrPet: cityOrPet.trim(),
      message: message.trim(),
      stamp,
    });
    setAuthorName('');
    setCityOrPet('');
    setMessage('');
    setJustPosted(true);
  };

  return (
    <section
      id="love-wall"
      aria-labelledby="love-wall-heading"
      className="scroll-mt-16 py-20 sm:py-26 bg-[#F9EAF0] border-b border-[#F0D9E1]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#EED3DD]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C43E6B] mb-2">
              Pawprints of Love · Community Wall
            </p>
            <h2
              id="love-wall-heading"
              className="text-3xl sm:text-4xl font-normal tracking-tight text-[#2D1F25]"
            >
              Kind wishes pinned for our shelter animals.
            </h2>
          </div>
          <p className="text-sm text-[#7A5F6B] tabular-nums">
            <span className="font-medium text-[#2D1F25]">{notes.length}</span> loving notes pinned
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: Crisp white stationery note cards on soft rose-petal */}
          <div
            data-testid="love-wall-list"
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {notes.slice(0, 6).map((note) => (
              <article
                key={note.id}
                className="bg-white border border-[#EED3DD] rounded-[24px] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_10px_24px_-18px_rgba(161,47,86,0.18)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <PetStampMark variant={note.stamp} className="w-9 h-9 shrink-0" />
                  <span className="text-xs text-[#7A5F6B]">{note.createdAtLabel}</span>
                </div>

                <p className="font-[var(--font-display)] italic text-base text-[#3D2530] leading-relaxed">
                  “{note.message}”
                </p>

                <div className="pt-3 border-t border-[#F3DFE6] text-xs">
                  <p className="font-medium text-[#2D1F25]">{note.authorName}</p>
                  <p className="text-[#7A5F6B] mt-0.5">{note.cityOrPet}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Right 5 cols: Pin your own loving note card */}
          <div className="lg:col-span-5 bg-white border border-[#F0D9E1] rounded-[28px] p-6 sm:p-8 shadow-[0_14px_34px_-22px_rgba(161,47,86,0.2)]">
            <h3 className="text-2xl font-normal text-[#2D1F25]">Pin a warm wish</h3>
            <p className="mt-1.5 text-sm text-[#7A5F6B] leading-relaxed">
              Send encouragement to a recovering dog, celebrate an adoption, or thank our street
              feeders.
            </p>

            {justPosted && (
              <div
                role="status"
                className="mt-4 p-3.5 rounded-2xl bg-[#FDEBF1] border border-[#ECCAD6] flex items-center gap-2.5 text-xs text-[#A12F56] font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-[#C43E6B] shrink-0" aria-hidden="true" />
                <span>Your loving note is now pinned on the wall!</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div>
                <span className="block text-xs font-medium text-[#553F49] mb-2">
                  Pick a pet stamp
                </span>
                <div
                  role="group"
                  aria-label="Choose a pet stamp for your note"
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                >
                  {STAMP_OPTIONS.map((option) => {
                    const active = stamp === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setStamp(option.id)}
                        className={`p-2.5 sm:p-2 rounded-xl border flex flex-row sm:flex-col items-center justify-center gap-2 sm:gap-1 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FDEBF1] border-[#C43E6B] text-[#A12F56]'
                            : 'bg-[#FFFDFD] border-[#F0D9E1] text-[#7A5F6B] hover:bg-[#FDF5F7]'
                        }`}
                      >
                        <PetStampMark variant={option.id} className="w-7 h-7 shrink-0" />
                        <span className="text-xs sm:text-[11px] font-medium whitespace-nowrap">
                          {option.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="love-author" className="block text-xs font-medium text-[#553F49] mb-1">
                    Your Name
                  </label>
                  <input
                    id="love-author"
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g., Kavya Nair"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                  />
                  {errors.authorName && (
                    <p role="alert" className="mt-1 text-xs text-[#B83249]">
                      {errors.authorName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="love-city" className="block text-xs font-medium text-[#553F49] mb-1">
                    City or Pet Name
                  </label>
                  <input
                    id="love-city"
                    type="text"
                    value={cityOrPet}
                    onChange={(e) => setCityOrPet(e.target.value)}
                    placeholder="e.g., For Bruno · Delhi"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                  />
                  {errors.cityOrPet && (
                    <p role="alert" className="mt-1 text-xs text-[#B83249]">
                      {errors.cityOrPet}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <label htmlFor="love-message" className="font-medium text-[#553F49]">
                    Your Kind Note
                  </label>
                  <span className="text-[#7A5F6B] tabular-nums">{message.length}/220</span>
                </div>
                <textarea
                  id="love-message"
                  rows={3}
                  maxLength={220}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a warm wish for our puppies, kitties, or rescue caretakers..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FDF5F7] border border-[#E6C7D2] rounded-xl text-[#2D1F25] focus:outline-none focus:bg-white focus:border-[#C43E6B]"
                />
                {errors.message && (
                  <p role="alert" className="mt-1 text-xs text-[#B83249]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-medium text-white bg-[#C43E6B] hover:bg-[#A12F56] rounded-full transition-colors shadow-[0_8px_18px_-6px_rgba(196,62,107,0.45)] cursor-pointer whitespace-nowrap"
              >
                <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Pin Note to the Wall</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
