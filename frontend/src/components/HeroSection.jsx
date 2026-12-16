import { MapPin, Phone } from 'lucide-react';
import MotionReveal from './MotionReveal.jsx';
import { SocialLinks } from './SocialLinks.jsx';

export default function HeroSection({ portfolio, photoDataUrl }) {
  const { name, headline, location, email, phone, links } = portfolio;

  return (
    <section id="hero" className="scroll-mt-20 py-14 sm:py-20">
      <MotionReveal>
        <div className="flex flex-col-reverse items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1 space-y-4">
            <h1 className="wrap-anywhere text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl">
              {name || 'Portfolio'}
            </h1>

            {headline && (
              <p className="wrap-anywhere max-w-2xl text-lg font-medium leading-relaxed text-[var(--text-muted)] sm:text-xl">
                {headline}
              </p>
            )}

            {(location || phone) && (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--text-faint)]">
                {location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span className="wrap-anywhere">{location}</span>
                  </span>
                )}
                {phone && (
                  <a
                    href={`tel:${phone}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>{phone}</span>
                  </a>
                )}
              </div>
            )}

            <div className="pt-2">
              <SocialLinks links={links} email={email} variant="compact" />
            </div>
          </div>

          {photoDataUrl && (
            <div className="shrink-0">
              <img
                src={photoDataUrl}
                alt={name ? `${name} portrait` : 'Profile portrait'}
                className="h-28 w-28 rounded-2xl border border-[var(--border)] object-cover shadow-sm sm:h-36 sm:w-36"
              />
            </div>
          )}
        </div>
      </MotionReveal>
    </section>
  );
}
