const MONTHS = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
};

export function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'P';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function isCurrentOrFutureEnd(endValue, now = new Date()) {
  const raw = String(endValue || '').trim();
  if (!raw) return false;

  if (/^(present|current|currently|ongoing|now|till\s*date|to\s*date)$/i.test(raw)) {
    return true;
  }

  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();

  // Check formats like "May 2027", "Expected June 2026", "2027-05"
  const monthYearMatch = raw.match(
    /\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\b[\s,.-]*((?:19|20)\d{2})/i
  );
  if (monthYearMatch) {
    const monthIdx = MONTHS[monthYearMatch[1].toLowerCase()];
    const year = Number(monthYearMatch[2]);
    if (year > currentYear) return true;
    if (year === currentYear && monthIdx > currentMonth) return true;
    return false;
  }

  const isoMatch = raw.match(/((?:19|20)\d{2})[-/](\d{1,2})/);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const monthIdx = Number(isoMatch[2]) - 1;
    if (year > currentYear) return true;
    if (year === currentYear && monthIdx > currentMonth) return true;
    return false;
  }

  const yearOnlyMatch = raw.match(/\b((?:19|20)\d{2})\b/);
  if (yearOnlyMatch) {
    return Number(yearOnlyMatch[1]) > currentYear;
  }

  return false;
}

export function resolveHeroIdentity(portfolio = {}, now = new Date()) {
  const experiences = Array.isArray(portfolio.experience) ? portfolio.experience : [];
  const educations = Array.isArray(portfolio.education) ? portfolio.education : [];

  const activeWork = experiences.find(
    (item) =>
      item &&
      isCurrentOrFutureEnd(item.end, now) &&
      (item.role?.trim() || item.organization?.trim())
  );

  const activeStudy = educations.find(
    (item) =>
      item &&
      isCurrentOrFutureEnd(item.end, now) &&
      (item.degree?.trim() || item.institution?.trim())
  );

  const workLine = activeWork
    ? [activeWork.role?.trim(), activeWork.organization?.trim()].filter(Boolean).join(' at ')
    : '';

  let degreeLine = '';
  let collegeLine = '';
  if (activeStudy) {
    degreeLine = activeStudy.degree?.trim() || '';
    const batch = [activeStudy.start?.trim(), activeStudy.end?.trim()]
      .filter(Boolean)
      .join('–');
    collegeLine = [activeStudy.institution?.trim(), batch].filter(Boolean).join(' · ');
  }

  if (workLine && (degreeLine || collegeLine)) {
    return {
      primary: workLine,
      secondary: [degreeLine, collegeLine].filter(Boolean).join(' · '),
    };
  }

  if (workLine) {
    return {
      primary: workLine,
      secondary: '',
    };
  }

  if (degreeLine || collegeLine) {
    return {
      primary: degreeLine || collegeLine,
      secondary: degreeLine ? collegeLine : '',
    };
  }

  return {
    primary: portfolio.headline?.trim() || '',
    secondary: '',
  };
}
