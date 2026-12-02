import { useEffect, useRef, useState } from 'react';
import {
  BookHeart,
  ChevronRight,
  Clock,
  Gift,
  HandHeart,
  Heart,
  Home,
  Menu,
  MessageCircleHeart,
  PawPrint,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import { ORGANIZATION_INFO } from '../data/foundationData';
import { HeartPawMark } from './PetMotifs';

interface HeaderProps {
  onNavigateSection: (sectionId: string) => void;
}

const DESKTOP_NAV_LINKS = [
  { id: 'programs', label: 'Our Work' },
  { id: 'pawsitive', label: 'Night Collars' },
  { id: 'adopt', label: 'Adopt' },
  { id: 'rescue', label: 'Help an Animal' },
  { id: 'volunteer', label: 'Volunteer' },
] as const;

const MOBILE_DRAWER_SECTIONS = [
  { id: 'top', label: 'Home', hint: 'Sanctuary overview & quick help', Icon: Home },
  { id: 'programs', label: 'Our Work', hint: 'Rescue, hospital & daily feeding', Icon: Stethoscope },
  { id: 'shelter-day', label: 'A Day in Sultanpur', hint: 'Hourly life at our courtyard', Icon: Clock },
  { id: 'pawsitive', label: 'Night Collars', hint: 'Reflective collars & vaccines', Icon: ShieldCheck },
  { id: 'adopt', label: 'Adopt a Friend', hint: 'Dogs, puppies & cats waiting', Icon: PawPrint },
  { id: 'care-basket', label: 'Pack a Care Basket', hint: 'Meals, blankets & winter coats', Icon: Gift },
  { id: 'rescue', label: 'Rescue & Helplines', hint: 'Report injury & India directory', Icon: Phone },
  { id: 'donate', label: 'Donate (80G)', hint: 'Tax-exempt shelter support', Icon: Sparkles },
  { id: 'volunteer', label: 'Volunteer or Foster', hint: 'Sunday walks & home fostering', Icon: HandHeart },
  { id: 'love-wall', label: 'Pawprints of Love', hint: 'Pin a warm wish for our pets', Icon: MessageCircleHeart },
  { id: 'stories', label: 'Recovery Stories', hint: 'Notes from adopting families', Icon: BookHeart },
] as const;

export function Header({ onNavigateSection }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Track which section is currently in view so the drawer highlights the visitor's location
  useEffect(() => {
    const ids = MOBILE_DRAWER_SECTIONS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.2, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Coordinate smooth CSS slide-in / slide-out mount lifecycle
  useEffect(() => {
    if (mobileOpen) {
      setDrawerMounted(true);
      const raf = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setDrawerVisible(true);
        });
      });
      return () => window.cancelAnimationFrame(raf);
    }

    setDrawerVisible(false);
    const timer = window.setTimeout(() => {
      setDrawerMounted(false);
    }, 280);
    return () => window.clearTimeout(timer);
  }, [mobileOpen]);

  // Lock background scroll, bind Escape key, and manage focus while drawer is open
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleCloseDrawer = () => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  };

  const handleLinkClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileOpen(false);
    window.requestAnimationFrame(() => {
      onNavigateSection(sectionId);
    });
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FFFDFD]/95 backdrop-blur-md border-b border-[#F0D9E1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2.5 md:gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('top');
            }}
            className="inline-flex items-center gap-2 font-[var(--font-display)] text-base sm:text-xl font-medium tracking-tight text-[#2D1F25] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C43E6B]"
          >
            <HeartPawMark className="w-6 h-6 text-[#C43E6B] shrink-0" />
            <span>Animal Foundation</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#7A5F6B]"
          >
            {DESKTOP_NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className="py-1 border-b-2 border-transparent hover:border-[#C43E6B] hover:text-[#2D1F25] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C43E6B]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('donate')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-medium text-white bg-[#C43E6B] hover:bg-[#A12F56] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_4px_14px_-4px_rgba(196,62,107,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C43E6B]"
            >
              <Heart className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>Donate</span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-2xl border border-[#E8C8D4] bg-[#FDF5F7] text-[#A12F56] hover:bg-[#FDEBF1] active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C43E6B]"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out pink & petal mobile navigation drawer */}
      {drawerMounted && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Translucent plum-rose scrim */}
          <div
            onClick={handleCloseDrawer}
            aria-hidden="true"
            className={`fixed inset-0 bg-[#2D1F25]/35 backdrop-blur-[2px] transition-opacity duration-250 ${
              drawerVisible ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Right slide-out drawer */}
          <aside
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className={`fixed top-0 right-0 bottom-0 w-[min(86vw,340px)] max-h-dvh bg-[#FFFDFD] border-l border-[#F0D9E1] shadow-[-18px_0_44px_-16px_rgba(161,47,86,0.3)] flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              drawerVisible ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            {/* Drawer Header */}
            <div className="px-5 py-4 bg-[#FDF5F7] pet-pattern-blush border-b border-[#F0D9E1] flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-2xl bg-[#FDEBF1] border border-[#F0CFD9] text-[#C43E6B] inline-flex items-center justify-center shrink-0">
                  <HeartPawMark className="w-6 h-6" />
                </span>
                <div className="min-w-0">
                  <p className="font-[var(--font-display)] text-base font-medium text-[#2D1F25] truncate">
                    Animal Foundation
                  </p>
                  <p className="text-xs text-[#7A5F6B] truncate">
                    Sultanpur · New Delhi
                  </p>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Close navigation menu"
                className="w-10 h-10 rounded-2xl border border-[#E6C7D2] bg-white text-[#553F49] hover:text-[#C43E6B] hover:bg-[#FDEBF1] inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C43E6B]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Foundation Sections */}
            <nav
              aria-label="Mobile foundation sections"
              className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1"
            >
              <p className="px-2.5 pb-2 text-xs font-medium text-[#C43E6B]">
                Jump to any section
              </p>

              {MOBILE_DRAWER_SECTIONS.map(({ id, label, hint, Icon }) => {
                const isActive = activeSection === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(id);
                    }}
                    className={`group flex items-center justify-between gap-3 px-2.5 py-2.5 rounded-2xl border transition-colors ${
                      isActive
                        ? 'bg-[#FDF5F7] border-[#F0CFD9] text-[#A12F56]'
                        : 'bg-transparent border-transparent text-[#2D1F25] hover:bg-[#FDF5F7] hover:border-[#F5E2E9]'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-9 h-9 rounded-xl inline-flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? 'bg-[#C43E6B] text-white shadow-[0_4px_10px_-4px_rgba(196,62,107,0.5)]'
                            : 'bg-[#FDEBF1] text-[#C43E6B] group-hover:bg-[#F9DCE6]'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium leading-tight truncate">
                          {label}
                        </span>
                        <span className="block text-[11px] text-[#7A5F6B] leading-snug mt-0.5 truncate">
                          {hint}
                        </span>
                      </span>
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                        isActive ? 'text-[#C43E6B]' : 'text-[#CFA8B7]'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </nav>

            {/* Drawer Footer: Quick Donate + 24-Hr Helpline */}
            <div className="p-4 bg-[#FDF5F7] border-t border-[#F0D9E1] space-y-2.5 shrink-0">
              <button
                type="button"
                onClick={() => handleLinkClick('donate')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#C43E6B] hover:bg-[#A12F56] rounded-full transition-colors shadow-[0_8px_18px_-6px_rgba(196,62,107,0.5)] cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Donate &amp; Support Care</span>
              </button>

              <a
                href={ORGANIZATION_INFO.helplineHref}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-white border border-[#ECC4CF] hover:bg-[#FFF5F7] transition-colors"
              >
                <span className="flex items-center gap-2 text-xs text-[#7A5F6B]">
                  <Phone className="w-3.5 h-3.5 text-[#B83249] shrink-0" aria-hidden="true" />
                  <span>24-Hr Helpline</span>
                </span>
                <span className="text-xs font-semibold tabular-nums text-[#B83249]">
                  {ORGANIZATION_INFO.helplineDisplay}
                </span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
