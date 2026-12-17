import { Mail, MapPin, Phone } from 'lucide-react';
import MotionReveal from './MotionReveal.jsx';
import SurfaceCard from './SurfaceCard.jsx';
import { SocialLinks } from './SocialLinks.jsx';

export function hasContactData(portfolio) {
  const { email, phone, location, links = {} } = portfolio;
  return Boolean(
    email ||
      phone ||
      location ||
      links.linkedin ||
      links.github ||
      links.leetcode ||
      links.website ||
      (Array.isArray(links.others) && links.others.length > 0)
  );
}

export default function ContactSection({ portfolio }) {
  if (!hasContactData(portfolio)) return null;

  const { email, phone, location, links } = portfolio;

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-20"
    >
      <div className="container-page">
        <MotionReveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--highlight)]">
            Contact
          </p>

          <SurfaceCard padding="p-6 sm:p-10" className="mt-6">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="min-w-0 max-w-xl space-y-2.5">
                <h2 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                  Get in touch
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  Interested in collaborating or discussing an opportunity? Reach out directly.
                </p>

                {(phone || location) && (
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-[var(--text-muted)]">
                    {phone && (
                      <a
                        href={`tel:${phone}`}
                        className="inline-flex items-center gap-2 transition-colors hover:text-[var(--primary)]"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-[var(--highlight)]" />
                        <span>{phone}</span>
                      </a>
                    )}
                    {location && (
                      <span className="wrap-anywhere inline-flex items-center gap-2">
                        <MapPin className="h-4 w-4 shrink-0 text-[var(--highlight)]" />
                        <span>{location}</span>
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="flex w-full min-w-0 flex-col items-start gap-4 lg:w-auto lg:max-w-[50%] lg:items-end">
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="btn-primary wrap-anywhere inline-flex max-w-full items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    <span className="truncate">{email}</span>
                  </a>
                )}

                <SocialLinks links={links} email="" />
              </div>
            </div>
          </SurfaceCard>
        </MotionReveal>
      </div>
    </section>
  );
}
