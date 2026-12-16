import { MapPin } from 'lucide-react';
import MotionReveal from './MotionReveal.jsx';
import { SocialLinks } from './SocialLinks.jsx';
import { getInitials, resolveHeroIdentity } from '../utils/heroIdentity.js';

export default function HeroSection({ portfolio, photoDataUrl }) {
  const { name, location, email, links } = portfolio;
  const identity = resolveHeroIdentity(portfolio);
  const initials = getInitials(name);

  return (
    <section
      id="hero"
      className="hero-backdrop scroll-mt-20 border-b border-[var(--border)] py-14 sm:py-20"
    >
      <div className="container-page relative z-10">
        <MotionReveal immediate>
          <div className="max-w-3xl space-y-5">
            {photoDataUrl ? (
              <img
                src={photoDataUrl}
                alt={name ? `${name} portrait` : 'Profile portrait'}
                className="h-24 w-24 rounded-2xl border border-[var(--border)] object-cover shadow-sm sm:h-28 sm:w-28"
              />
            ) : (
              <div
                aria-hidden="true"
                className="font-heading flex h-20 w-20 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)] text-2xl font-bold tracking-tight text-[var(--accent-text)] sm:h-24 sm:w-24 sm:text-3xl"
              >
                {initials}
              </div>
            )}

            <div className="space-y-2">
              <h1 className="wrap-anywhere text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl">
                {name || 'Portfolio'}
              </h1>

              {identity.primary && (
                <p className="wrap-anywhere text-lg font-medium leading-snug text-[var(--text)] sm:text-xl">
                  {identity.primary}
                </p>
              )}

              {identity.secondary && (
                <p className="wrap-anywhere text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {identity.secondary}
                </p>
              )}
            </div>

            {location && (
              <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span className="wrap-anywhere">{location}</span>
              </div>
            )}

            <div className="pt-1">
              <SocialLinks links={links} email={email} />
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
