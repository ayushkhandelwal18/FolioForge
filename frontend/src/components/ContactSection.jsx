import { Mail, MapPin, Phone } from 'lucide-react';
import MotionReveal from './MotionReveal.jsx';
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
    <section id="contact" className="scroll-mt-20 border-t border-[var(--border)] py-12 sm:py-16">
      <MotionReveal>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
          Contact
        </h2>

        <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-[var(--text-muted)]">
            {email && (
              <a
                href={`mailto:${email}`}
                className="wrap-anywhere inline-flex items-center gap-2 font-medium text-[var(--text)] transition-colors hover:text-[var(--accent-text)]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{email}</span>
              </a>
            )}
            {phone && (
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text)]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{phone}</span>
              </a>
            )}
            {location && (
              <span className="wrap-anywhere inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{location}</span>
              </span>
            )}
          </div>

          <div className="mt-5">
            <SocialLinks links={links} email="" />
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
