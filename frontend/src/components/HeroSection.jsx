import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { SocialLinks } from './SocialLinks.jsx';
import { resolveHeroIdentity } from '../utils/heroIdentity.js';

const HERO_STAGGER = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const HERO_ITEM = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroSection({ portfolio }) {
  const { name, location, email, links } = portfolio;
  const identity = resolveHeroIdentity(portfolio);

  return (
    <section
      id="hero"
      className="hero-backdrop scroll-mt-20 border-b border-[var(--border)] py-16 sm:py-24"
    >
      <div className="container-page relative z-10">
        <motion.div
          variants={HERO_STAGGER}
          initial="hidden"
          animate="show"
          className="max-w-3xl space-y-5"
        >
          <motion.div variants={HERO_ITEM} className="space-y-3">
            <h1 className="wrap-anywhere text-4xl font-bold tracking-tight text-[var(--text)] sm:text-6xl sm:leading-[1.06]">
              {name || 'Portfolio'}
            </h1>

            {identity.primary && (
              <p className="wrap-anywhere font-heading text-lg font-medium leading-snug text-[var(--text)] sm:text-2xl">
                {identity.primary}
              </p>
            )}

            {identity.secondary && (
              <p className="wrap-anywhere text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                {identity.secondary}
              </p>
            )}
          </motion.div>

          {location && (
            <motion.div
              variants={HERO_ITEM}
              className="flex items-center gap-2 text-sm text-[var(--text-muted)]"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[var(--highlight)]" />
              <span className="wrap-anywhere">{location}</span>
            </motion.div>
          )}

          <motion.div variants={HERO_ITEM} className="pt-2">
            <SocialLinks links={links} email={email} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
