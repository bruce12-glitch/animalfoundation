import type { CareBasketIconKey, PetStampVariant, ShelterDayMoment } from '../types/foundation';

interface MotifProps {
  className?: string;
}

/**
 * Custom pet-native heart-paw mark where the central metacarpal pad forms a gentle heart.
 */
export function HeartPawMark({ className = 'w-5 h-5' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <ellipse cx="8.2" cy="12.2" rx="2.7" ry="3.6" transform="rotate(-18 8.2 12.2)" fill="currentColor" />
      <ellipse cx="13.6" cy="8.4" rx="2.6" ry="3.7" transform="rotate(-7 13.6 8.4)" fill="currentColor" />
      <ellipse cx="19.6" cy="8.6" rx="2.6" ry="3.7" transform="rotate(8 19.6 8.6)" fill="currentColor" />
      <ellipse cx="24.5" cy="12.8" rx="2.6" ry="3.5" transform="rotate(20 24.5 12.8)" fill="currentColor" />
      <path
        d="M16.1 26.8C16.1 26.8 9.2 22.7 9.2 18.2C9.2 15.8 11.1 14.2 13.2 14.2C14.6 14.2 15.6 15 16.1 16C16.6 15 17.6 14.2 19 14.2C21.1 14.2 23 15.8 23 18.2C23 22.7 16.1 26.8 16.1 26.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Delicate horizontal paw-print trail divider evoking a calm puppy trot across soft paper.
 */
export function PawTrailDivider({ className = '' }: MotifProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-5 py-2 text-[#DF9DB2] select-none ${className}`}
    >
      <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-[#F0D9E1]" />
      <HeartPawMark className="w-3.5 h-3.5 -rotate-12 opacity-60" />
      <HeartPawMark className="w-4 h-4 rotate-6 opacity-85 text-[#C43E6B]" />
      <HeartPawMark className="w-3.5 h-3.5 -rotate-6 opacity-60" />
      <span className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-[#F0D9E1]" />
    </div>
  );
}

/**
 * Custom dog collar with heart ID tag emblem for the Pawsitive Protectors night-safety card.
 */
export function CollarHeartEmblem({ className = 'w-11 h-11' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="48" height="48" rx="14" fill="#FDEBF1" />
      <path
        d="M10 20C14 14.5 34 14.5 38 20"
        stroke="#C43E6B"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M13 21.5C17 17.5 31 17.5 35 21.5"
        stroke="#F29BB8"
        strokeWidth="1.6"
        strokeDasharray="3 3"
        strokeLinecap="round"
      />
      <circle cx="24" cy="21" r="2.2" stroke="#C43E6B" strokeWidth="1.8" fill="#FFFDFD" />
      <path
        d="M24 35.5C24 35.5 17.5 31.3 17.5 27.3C17.5 25.1 19.2 23.6 21.1 23.6C22.4 23.6 23.4 24.4 24 25.4C24.6 24.4 25.6 23.6 26.9 23.6C28.8 23.6 30.5 25.1 30.5 27.3C30.5 31.3 24 35.5 24 35.5Z"
        fill="#C43E6B"
      />
    </svg>
  );
}

/**
 * Hand-crafted rose-ink illustrations for the interactive Pet Care Basket items.
 */
export function CareBasketItemArt({
  iconKey,
  className = 'w-12 h-12',
}: {
  iconKey: CareBasketIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case 'bowl':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <rect width="48" height="48" rx="14" fill="#FDEBF1" />
          {/* Warm food steam & heart */}
          <path d="M18 17C18 14.5 19.8 14.5 19.8 12" stroke="#E06D92" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M30 17C30 14.5 31.8 14.5 31.8 12" stroke="#E06D92" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M24.2 17.6C24.2 17.6 21.2 15.6 21.2 13.7C21.2 12.7 22 12 22.9 12C23.5 12 24 12.4 24.2 12.9C24.4 12.4 24.9 12 25.5 12C26.4 12 27.2 12.7 27.2 13.7C27.2 15.6 24.2 17.6 24.2 17.6Z"
            fill="#C43E6B"
          />
          {/* Pet food bowl */}
          <path d="M11 24H37L34.5 34.5C34.2 35.6 33.2 36.5 32 36.5H16C14.8 36.5 13.8 35.6 13.5 34.5L11 24Z" fill="#FFFDFD" stroke="#C43E6B" strokeWidth="2" strokeLinejoin="round" />
          <path d="M14 24C16.5 20.5 31.5 20.5 34 24" stroke="#E06D92" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="24" cy="30.5" r="2.2" fill="#F2B4C8" />
        </svg>
      );
    case 'coat':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <rect width="48" height="48" rx="14" fill="#FDEBF1" />
          {/* Cozy stitched winter dog coat */}
          <path
            d="M15 17C18 14.5 24 14.5 28 16L35 20V32C35 33.6 33.7 35 32 35H16C14.3 35 13 33.6 13 32V21L15 17Z"
            fill="#FFFDFD"
            stroke="#C43E6B"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M16 23H32" stroke="#E06D92" strokeWidth="1.6" strokeDasharray="3 3" strokeLinecap="round" />
          <path d="M21 29.5L24 27L27 29.5" stroke="#C43E6B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="19" cy="18" r="1.5" fill="#C43E6B" />
        </svg>
      );
    case 'blanket':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <rect width="48" height="48" rx="14" fill="#FDEBF1" />
          {/* Folded soft cotton blanket with fringe */}
          <rect x="11" y="16" width="26" height="17" rx="5" fill="#FFFDFD" stroke="#C43E6B" strokeWidth="2" />
          <path d="M11 23H37" stroke="#E06D92" strokeWidth="1.8" />
          <path d="M15 33V36.5M20 33V36.5M28 33V36.5M33 33V36.5" stroke="#C43E6B" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M24 29.5C24 29.5 21 27.6 21 26C21 25.1 21.7 24.4 22.6 24.4C23.2 24.4 23.7 24.8 24 25.3C24.3 24.8 24.8 24.4 25.4 24.4C26.3 24.4 27 25.1 27 26C27 27.6 24 29.5 24 29.5Z"
            fill="#C43E6B"
          />
        </svg>
      );
    case 'collar':
      return <CollarHeartEmblem className={className} />;
    case 'clinic':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <rect width="48" height="48" rx="14" fill="#FDEBF1" />
          {/* Gentle veterinary first-aid pouch */}
          <rect x="11" y="17" width="26" height="19" rx="5" fill="#FFFDFD" stroke="#C43E6B" strokeWidth="2" />
          <path d="M19 17V14.5C19 13.1 20.1 12 21.5 12H26.5C27.9 12 29 13.1 29 14.5V17" stroke="#C43E6B" strokeWidth="2" />
          <path d="M24 22V31M19.5 26.5H28.5" stroke="#C43E6B" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'matka':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <rect width="48" height="48" rx="14" fill="#FDEBF1" />
          {/* Shaded earthen clay water bowl with ripples */}
          <ellipse cx="24" cy="21" rx="13" ry="4.2" fill="#FFFDFD" stroke="#C43E6B" strokeWidth="2" />
          <path d="M11 21C11 31 16.5 36 24 36C31.5 36 37 31 37 21" fill="#FFFDFD" stroke="#C43E6B" strokeWidth="2" />
          <path d="M17.5 21C20 19.8 28 19.8 30.5 21" stroke="#E06D92" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M24 11.5C24 11.5 21.5 14.4 21.5 15.8C21.5 17.2 22.6 18.2 24 18.2C25.4 18.2 26.5 17.2 26.5 15.8C26.5 14.4 24 11.5 24 11.5Z" fill="#E06D92" />
        </svg>
      );
  }
}

/**
 * Miniature rose-ink illustrations for the 5 Shelter Day Timeline moments.
 */
export function ShelterMomentArt({
  iconKey,
  className = 'w-14 h-14',
}: {
  iconKey: ShelterDayMoment['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'morning-bowl':
      return (
        <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" className={className}>
          <rect width="56" height="56" rx="18" fill="#FDEBF1" />
          <circle cx="28" cy="19" r="5" fill="#F6C3D5" stroke="#C43E6B" strokeWidth="1.8" />
          <path d="M28 10V11.5M19 19H20.5M35.5 19H37M21.5 12.8L22.6 13.9M34.5 12.8L33.4 13.9" stroke="#E06D92" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M14 31H42L39.5 41.5C39.2 42.9 38 44 36.5 44H19.5C18 44 16.8 42.9 16.5 41.5L14 31Z" fill="#FFFDFD" stroke="#C43E6B" strokeWidth="2" strokeLinejoin="round" />
          <path d="M22 37.5H34" stroke="#E06D92" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'clinic-rounds':
      return (
        <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" className={className}>
          <rect width="56" height="56" rx="18" fill="#FDEBF1" />
          <path d="M18 15V26C18 31.5 22.5 36 28 36C33.5 36 38 31.5 38 26V15" stroke="#C43E6B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M28 36V40C28 42.8 30.2 45 33 45H35C37.8 45 40 42.8 40 40V37" stroke="#C43E6B" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="40" cy="34" r="3.2" fill="#FFFDFD" stroke="#C43E6B" strokeWidth="2" />
          <path
            d="M28 29.5C28 29.5 23.2 26.4 23.2 23.6C23.2 22 24.4 20.8 25.9 20.8C26.8 20.8 27.6 21.3 28 22.1C28.4 21.3 29.2 20.8 30.1 20.8C31.6 20.8 32.8 22 32.8 23.6C32.8 26.4 28 29.5 28 29.5Z"
            fill="#C43E6B"
          />
        </svg>
      );
    case 'courtyard-nap':
      return (
        <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" className={className}>
          <rect width="56" height="56" rx="18" fill="#FDEBF1" />
          {/* Curled sleeping body */}
          <path d="M16 40C16 31 22.5 26 30.5 26C37.5 26 43 31 43 40H16Z" fill="#FFFDFD" stroke="#C43E6B" strokeWidth="2" strokeLinejoin="round" />
          {/* Sleeping kitten head cleanly layered in front */}
          <path d="M13 34C13 30.5 14.5 28 15.5 26.8L15 21.5L19.8 25C21.2 24.6 22.8 24.6 24.2 25L29 21.5L28.5 26.8C29.5 28 31 30.5 31 34C31 38 27.5 40 22 40C16.5 40 13 38 13 34Z" fill="#FFFDFD" stroke="#C43E6B" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M17.5 33C18.5 34.2 20 34.2 21 33M23 33C24 34.2 25.5 34.2 26.5 33" stroke="#C43E6B" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M35 16H41L35 21.5H41" stroke="#E06D92" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'evening-walk':
      return <CollarHeartEmblem className={className} />;
    case 'night-watch':
      return (
        <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" className={className}>
          <rect width="56" height="56" rx="18" fill="#FDEBF1" />
          <path
            d="M35.5 34.5C28.5 34.5 23 29 23 22C23 19.3 23.8 16.8 25.3 14.8C19.6 16 15.5 21 15.5 27C15.5 33.9 21.1 39.5 28 39.5C33.4 39.5 38 36 39.7 31.2C38.4 33.2 37.1 34.5 35.5 34.5Z"
            fill="#FFFDFD"
            stroke="#C43E6B"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M36.5 24.8C36.5 24.8 33 22.5 33 20.3C33 19.1 33.9 18.2 35 18.2C35.7 18.2 36.2 18.6 36.5 19.2C36.8 18.6 37.3 18.2 38 18.2C39.1 18.2 40 19.1 40 20.3C40 22.5 36.5 24.8 36.5 24.8Z"
            fill="#C43E6B"
          />
        </svg>
      );
  }
}

/**
 * Adorable miniature pet stamps for the Pawprints of Love guestbook cards.
 */
export function PetStampMark({
  variant,
  className = 'w-8 h-8',
}: {
  variant: PetStampVariant;
  className?: string;
}) {
  switch (variant) {
    case 'heart-paw':
      return (
        <span className={`inline-flex items-center justify-center rounded-full bg-[#FDEBF1] text-[#C43E6B] ${className}`}>
          <HeartPawMark className="w-5 h-5" />
        </span>
      );
    case 'dog-ear':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
          <circle cx="18" cy="18" r="18" fill="#FDEBF1" />
          <path d="M11 16L13 10L16.5 13.5H19.5L23 10L25 16C26 19 24.5 24.5 18 24.5C11.5 24.5 10 19 11 16Z" fill="#FFFDFD" stroke="#C43E6B" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="15.2" cy="17.8" r="1.1" fill="#C43E6B" />
          <circle cx="20.8" cy="17.8" r="1.1" fill="#C43E6B" />
          <ellipse cx="18" cy="20.3" rx="1.6" ry="1.1" fill="#C43E6B" />
        </svg>
      );
    case 'cat-whisker':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
          <circle cx="18" cy="18" r="18" fill="#FDEBF1" />
          <path d="M11.5 15L12.5 10L16 13.2H20L23.5 10L24.5 15C25.2 19.5 23 24 18 24C13 24 10.8 19.5 11.5 15Z" fill="#FFFDFD" stroke="#C43E6B" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8.5 18H12M8.5 20.5H12M24 18H27.5M24 20.5H27.5" stroke="#E06D92" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M15 17.5C15.6 18.2 16.4 18.2 17 17.5M19 17.5C19.6 18.2 20.4 18.2 21 17.5" stroke="#C43E6B" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'sleeping-pup':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
          <circle cx="18" cy="18" r="18" fill="#FDEBF1" />
          <path d="M10 23.5C10 18 13.8 14.5 18.5 14.5C23 14.5 26.5 18 26.5 23.5H10Z" fill="#FFFDFD" stroke="#C43E6B" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M15 19.8C16 20.7 17.4 20.7 18.4 19.8" stroke="#C43E6B" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M22.5 11.5H25.5L22.5 14H25.5" stroke="#E06D92" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

/**
 * Storybook editorial pet frieze: a warm sitting puppy on the left, a cozy sleeping kitten on the right,
 * and a rose-heart & pawprint trail gently joining them.
 */
export function PetCompanionLineArt({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 680 126"
      fill="none"
      aria-hidden="true"
      className={`w-full max-w-2xl h-auto ${className}`}
    >
      {/* Ground resting line & soft blush contact shadows */}
      <path
        d="M24 109H656"
        stroke="#EBC9D5"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse cx="176" cy="109" rx="46" ry="3.6" fill="#F5DAE4" />
      <ellipse cx="504" cy="109" rx="52" ry="3.6" fill="#F5DAE4" />

      {/* LEFT: Friendly sitting puppy (layered fills so every line reads cleanly) */}
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Wagging curved tail behind body */}
        <path
          d="M144 97C127 94 120 79 127 65"
          stroke="#C43E6B"
          strokeWidth="2.4"
        />
        <path
          d="M118 73C116 68 117 63 120 60"
          stroke="#E59BB4"
          strokeWidth="1.5"
        />

        {/* Seated body silhouette */}
        <path
          d="M164 56C150 66 142 82 143 97C143.5 104 148 108 156 108H195C201 108 204 104 203 97C202 82 198 67 191 56Z"
          fill="#FFFDFD"
          stroke="#C43E6B"
          strokeWidth="2.1"
        />
        {/* Soft blush chest fur patch */}
        <path
          d="M182 62C191 67 195 79 193 92C187 92 182 84 181 72Z"
          fill="#FDEBF1"
        />
        {/* Tucked hind thigh contour */}
        <path
          d="M155 79C165 79 171 89 169 101C168.5 104.5 166 107.5 163 108"
          stroke="#C43E6B"
          strokeWidth="1.9"
        />
        {/* Front leg contours */}
        <path d="M180 77V104" stroke="#C43E6B" strokeWidth="1.9" />
        <path d="M192 75V104" stroke="#C43E6B" strokeWidth="1.9" />

        {/* Tidy paws resting cleanly on the ground */}
        <path
          d="M155 108C155 103 165 103 166 108Z"
          fill="#FFFDFD"
          stroke="#C43E6B"
          strokeWidth="2"
        />
        <path
          d="M177 108C177 103 187 103 188 108Z"
          fill="#FFFDFD"
          stroke="#C43E6B"
          strokeWidth="2"
        />
        <path
          d="M191 108C191 103 202 103 203 108Z"
          fill="#FFFDFD"
          stroke="#C43E6B"
          strokeWidth="2"
        />

        {/* Rose collar & heart ID tag */}
        <path
          d="M163 54C172 60 185 60 193 54L194 59.5C185 65.5 172 65.5 162 59.5Z"
          fill="#F5B2C8"
          stroke="#C43E6B"
          strokeWidth="1.7"
        />
        <path
          d="M184 72C184 72 179.2 68.8 179.2 66C179.2 64.5 180.4 63.4 181.8 63.4C182.8 63.4 183.5 64 184 64.8C184.5 64 185.2 63.4 186.2 63.4C187.6 63.4 188.8 64.5 188.8 66C188.8 68.8 184 72 184 72Z"
          fill="#C43E6B"
        />

        {/* Far ear peeking gently behind top-right of head */}
        <path
          d="M185 24C188 14 195 12 199 19C201 24 198 29 194 31Z"
          fill="#FDEBF1"
          stroke="#C43E6B"
          strokeWidth="2"
        />

        {/* Friendly puppy head & rounded snout */}
        <path
          d="M161 41C161 28 169 21 181 21C189 21 195 25 197 32C205 33 212 35.5 212 41.5C212 47 205.5 49.5 197 49.5C193 53.5 186 56.5 177 56.5C167 56.5 161 50.5 161 41Z"
          fill="#FFFDFD"
          stroke="#C43E6B"
          strokeWidth="2.1"
        />

        {/* Soft floppy near ear resting on cheek */}
        <path
          d="M171 25C161 24 154 34 156.5 45C158.5 50.5 165.5 50 168.5 44C171.5 38 173.5 31 171 25Z"
          fill="#FDEBF1"
          stroke="#C43E6B"
          strokeWidth="2"
        />

        {/* Puppy eye, blush cheek, nose & warm smile */}
        <circle cx="187" cy="35" r="2.4" fill="#2D1F25" />
        <circle cx="187.8" cy="34.2" r="0.75" fill="#FFFDFD" />
        <ellipse cx="183" cy="41.5" rx="3.4" ry="1.9" fill="#F8C8D8" opacity="0.9" />
        <ellipse cx="210" cy="38.5" rx="3.3" ry="2.4" fill="#C43E6B" />
        <path
          d="M206 45.2C202 47.2 197.5 46.5 195.5 44.4"
          stroke="#C43E6B"
          strokeWidth="1.6"
        />
      </g>

      {/* CENTER: Gentle dotted arc, miniature pawprints & warm layered heart */}
      <g>
        <path
          d="M236 74Q278 52 308 55"
          stroke="#E7B3C5"
          strokeWidth="1.6"
          strokeDasharray="3 5"
          strokeLinecap="round"
        />
        <path
          d="M372 55Q402 52 440 73"
          stroke="#E7B3C5"
          strokeWidth="1.6"
          strokeDasharray="3 5"
          strokeLinecap="round"
        />

        {/* Left miniature pawprint */}
        <g transform="translate(274 62) rotate(-14)" fill="#E06D92" opacity="0.78">
          <circle cx="-4.2" cy="-3.2" r="1.4" />
          <circle cx="-1.3" cy="-5" r="1.4" />
          <circle cx="1.8" cy="-4.8" r="1.4" />
          <circle cx="4.3" cy="-2.8" r="1.4" />
          <ellipse cx="0" cy="0.6" rx="3.4" ry="2.6" />
        </g>

        {/* Right miniature pawprint */}
        <g transform="translate(406 62) rotate(14)" fill="#E06D92" opacity="0.78">
          <circle cx="-4.2" cy="-2.8" r="1.4" />
          <circle cx="-1.8" cy="-4.8" r="1.4" />
          <circle cx="1.3" cy="-5" r="1.4" />
          <circle cx="4.2" cy="-3.2" r="1.4" />
          <ellipse cx="0" cy="0.6" rx="3.4" ry="2.6" />
        </g>

        {/* Soft heart medallion */}
        <circle cx="340" cy="55" r="24" fill="#FDEBF1" />
        <path
          d="M340 69.5C340 69.5 324 59.5 324 49.5C324 44.1 328.2 40.2 333.1 40.2C336.3 40.2 338.7 41.9 340 44.5C341.3 41.9 343.7 40.2 346.9 40.2C351.8 40.2 356 44.1 356 49.5C356 59.5 340 69.5 340 69.5Z"
          fill="#FFFDFD"
          stroke="#C43E6B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M340 61.8C340 61.8 332.8 57.2 332.8 52.7C332.8 50.2 334.7 48.5 336.9 48.5C338.3 48.5 339.4 49.3 340 50.5C340.6 49.3 341.7 48.5 343.1 48.5C345.3 48.5 347.2 50.2 347.2 52.7C347.2 57.2 340 61.8 340 61.8Z"
          fill="#E06D92"
        />
      </g>

      {/* RIGHT: Cozy curled sleeping kitten (head cleanly layered in front of curled body) */}
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Curled tail resting gracefully behind right hip */}
        <path
          d="M544 103C560 102 567 89 562 78C559 72 551 73 550 79"
          stroke="#C43E6B"
          strokeWidth="2.4"
        />

        {/* Curled sleeping body */}
        <path
          d="M469 108C466 80 484 62 509 62C533 62 548 79 547 101C547 105.5 543 108 538 108H469Z"
          fill="#FFFDFD"
          stroke="#C43E6B"
          strokeWidth="2.1"
        />
        {/* Soft blush tabby markings on sleeping back */}
        <path d="M504 63.5C505 69.5 507 72.5 509 74.5" stroke="#E5A2B9" strokeWidth="2.2" />
        <path d="M514 64.5C515 70 517 73 519 75" stroke="#E5A2B9" strokeWidth="2.2" />
        <path d="M524 67.5C524 72.5 525.5 75.5 527.5 77.5" stroke="#E5A2B9" strokeWidth="2.2" />

        {/* Cat head cleanly layered IN FRONT of the body */}
        <path
          d="M456 84C455 76 458 70.5 460 67.5L459 53.5C459 51 462 50 464 52L472 62.5C476 61.5 481 61.5 485 62.5L493 52C495 50 498 51 498 53.5L497 67.5C500 70.5 502 76 501 84C500 95 491 101 478.5 101C466 101 457 95 456 84Z"
          fill="#FFFDFD"
          stroke="#C43E6B"
          strokeWidth="2.1"
        />
        {/* Soft pink inner ear triangles */}
        <path d="M462.5 64.5L462.2 56L468.5 63Z" fill="#F8C8D8" />
        <path d="M494.5 64.5L494.8 56L488.5 63Z" fill="#F8C8D8" />

        {/* Peaceful closed eyes */}
        <path d="M465.5 80.5C468 83.5 472 83.5 474.5 80.5" stroke="#C43E6B" strokeWidth="1.9" />
        <path d="M482.5 80.5C485 83.5 489 83.5 491.5 80.5" stroke="#C43E6B" strokeWidth="1.9" />

        {/* Blush cheeks, sweet pink nose & tiny sleeping smile */}
        <ellipse cx="464.5" cy="86.5" rx="3.2" ry="1.8" fill="#F8C8D8" opacity="0.9" />
        <ellipse cx="492.5" cy="86.5" rx="3.2" ry="1.8" fill="#F8C8D8" opacity="0.9" />
        <path d="M476.3 85H480.7L478.5 87.6Z" fill="#C43E6B" />
        <path
          d="M475 89.2C476.2 90.6 477.8 90.4 478.5 88.8C479.2 90.4 480.8 90.6 482 89.2"
          stroke="#C43E6B"
          strokeWidth="1.4"
        />

        {/* Symmetrical whiskers on both sides */}
        <path d="M445 80.5L456 82.5M444 86.5L456 86.5" stroke="#E06D92" strokeWidth="1.4" />
        <path d="M501 82.5L512 80.5M501 86.5L513 86.5" stroke="#E06D92" strokeWidth="1.4" />

        {/* Cozy tucked paws resting under chin */}
        <ellipse cx="469" cy="104.5" rx="7.5" ry="3.8" fill="#FFFDFD" stroke="#C43E6B" strokeWidth="2" />
        <ellipse cx="488" cy="104.5" rx="7.5" ry="3.8" fill="#FFFDFD" stroke="#C43E6B" strokeWidth="2" />

        {/* Soft floating sleep z's */}
        <path d="M512 49H518L512 55H518" stroke="#E06D92" strokeWidth="1.5" />
        <path d="M523 36H531L523 44H531" stroke="#E06D92" strokeWidth="1.7" />
      </g>
    </svg>
  );
}
