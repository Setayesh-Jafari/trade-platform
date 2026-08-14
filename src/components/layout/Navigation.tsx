'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

const links = [
  { href: '/', key: 'home' },
  { href: '/hs-code', key: 'hsCode' },
  { href: '/statistics', key: 'statistics' },
  { href: '/suppliers', key: 'suppliers' },
  { href: '/directory', key: 'directory' },
  { href: '/blog', key: 'blog' },
] as const;

export default function Navigation() {
  const t = useTranslations('nav');
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-6 md:flex">
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
              isActive && 'font-semibold text-foreground'
            )}
          >
            {t(link.key)}
          </Link>
        );
      })}
    </nav>
  );
}