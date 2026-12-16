import { z } from 'zod';

const str = z.string().catch('');
const strArr = z.array(str).catch([]);

export const portfolioDataSchema = z.object({
  isResume: z.boolean().default(true),
  name: str,
  headline: str,
  summary: str,
  location: str,
  email: str,
  phone: str,
  links: z
    .object({
      linkedin: str,
      github: str,
      leetcode: str,
      website: str,
      others: z
        .array(
          z.union([
            z.object({ label: str, url: str }),
            z.string().transform((url) => ({ label: 'Link', url })),
          ])
        )
        .catch([]),
    })
    .catch({ linkedin: '', github: '', leetcode: '', website: '', others: [] }),
  skills: z
    .array(
      z.object({
        category: str,
        items: strArr,
      })
    )
    .catch([]),
  experience: z
    .array(
      z.object({
        role: str,
        organization: str,
        type: str,
        start: str,
        end: str,
        points: strArr,
      })
    )
    .catch([]),
  education: z
    .array(
      z.object({
        degree: str,
        institution: str,
        start: str,
        end: str,
        score: str,
      })
    )
    .catch([]),
  projects: z
    .array(
      z.object({
        title: str,
        description: str,
        points: strArr,
        tech: strArr,
        repoUrl: str,
        demoUrl: str,
      })
    )
    .catch([]),
  certifications: strArr,
  achievements: strArr,
  hackathons: z
    .array(
      z.object({
        name: str,
        result: str,
        description: str,
        url: str,
      })
    )
    .catch([]),
  additionalSections: z
    .array(
      z.object({
        title: str,
        items: strArr,
      })
    )
    .catch([]),
});

export function normalizeUrlForComparison(raw) {
  if (!raw || typeof raw !== 'string') return '';
  let cleaned = raw.trim().toLowerCase();
  cleaned = cleaned.replace(/^https?:\/\//, '');
  cleaned = cleaned.replace(/^www\./, '');
  cleaned = cleaned.replace(/\/+$/, '');
  return cleaned;
}

function isAllowedHttpUrl(url, allowedNormalizedSet) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  let candidate = trimmed;
  if (!/^https?:\/\//i.test(candidate)) {
    if (/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(candidate)) {
      candidate = `https://${candidate}`;
    } else {
      return false;
    }
  }
  const normalized = normalizeUrlForComparison(candidate);
  return allowedNormalizedSet.has(normalized);
}

function coerceHttpUrl(url) {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/**
 * Remove any URL that was not present in the PDF text or link annotations.
 */
export function sanitizePortfolioUrls(portfolio, allowedUrls) {
  const allowedSet = new Set(
    allowedUrls.map((u) => normalizeUrlForComparison(u)).filter(Boolean)
  );

  const filterUrl = (value) =>
    isAllowedHttpUrl(value, allowedSet) ? coerceHttpUrl(value) : '';

  return {
    ...portfolio,
    links: {
      linkedin: filterUrl(portfolio.links.linkedin),
      github: filterUrl(portfolio.links.github),
      leetcode: filterUrl(portfolio.links.leetcode),
      website: filterUrl(portfolio.links.website),
      others: portfolio.links.others
        .map((item) => ({
          label: item.label?.trim() || 'Link',
          url: filterUrl(item.url),
        }))
        .filter((item) => Boolean(item.url)),
    },
    projects: portfolio.projects.map((project) => ({
      ...project,
      repoUrl: filterUrl(project.repoUrl),
      demoUrl: filterUrl(project.demoUrl),
    })),
    hackathons: portfolio.hackathons.map((hackathon) => ({
      ...hackathon,
      url: filterUrl(hackathon.url),
    })),
  };
}
