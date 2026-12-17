import { Code2, ExternalLink, Github, Globe, Linkedin, Mail } from 'lucide-react';

export function SocialLinks({ links = {}, email = '', variant = 'default', compactEmail = true }) {
  const items = [];

  if (email) {
    items.push({
      key: 'email',
      label: compactEmail ? 'Email' : email,
      href: `mailto:${email}`,
      icon: Mail,
      external: false,
    });
  }
  if (links.linkedin) {
    items.push({
      key: 'linkedin',
      label: 'LinkedIn',
      href: links.linkedin,
      icon: Linkedin,
      external: true,
    });
  }
  if (links.github) {
    items.push({
      key: 'github',
      label: 'GitHub',
      href: links.github,
      icon: Github,
      external: true,
    });
  }
  if (links.leetcode) {
    items.push({
      key: 'leetcode',
      label: 'LeetCode',
      href: links.leetcode,
      icon: Code2,
      external: true,
    });
  }
  if (links.website) {
    items.push({
      key: 'website',
      label: 'Website',
      href: links.website,
      icon: Globe,
      external: true,
    });
  }
  if (Array.isArray(links.others)) {
    links.others.forEach((other, index) => {
      if (other?.url) {
        items.push({
          key: `other-${index}`,
          label: other.label || 'Link',
          href: other.url,
          icon: ExternalLink,
          external: true,
        });
      }
    });
  }

  if (items.length === 0) return null;

  const sizeClass =
    variant === 'icon'
      ? 'h-9 w-9 justify-center rounded-xl px-0'
      : 'gap-2 rounded-xl px-3.5 py-2 text-sm';

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.key}
            href={item.href}
            aria-label={item.label}
            title={item.label}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noreferrer' : undefined}
            className={`inline-flex max-w-full cursor-pointer items-center border border-[var(--border)] bg-[var(--surface)] font-medium text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] ${sizeClass}`}
          >
            <Icon className="h-4 w-4 shrink-0 text-[var(--primary)]" />
            {variant !== 'icon' && <span className="truncate">{item.label}</span>}
          </a>
        );
      })}
    </div>
  );
}
