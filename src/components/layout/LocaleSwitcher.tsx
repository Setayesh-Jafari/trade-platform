'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { locales, localeNames, type Locale } from '@/i18n/config';
import { Button } from '@/components/ui/button';

export default function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  function switchLocale(nextLocale: Locale) {
    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <div className="flex items-center gap-1 rounded-md border p-1">
      {locales.map((loc) => (
        <Button
          key={loc}
          size="sm"
          variant={locale === loc ? 'default' : 'ghost'}
          className="h-7 px-2 text-xs"
          onClick={() => switchLocale(loc)}
        >
          {localeNames[loc]}
        </Button>
      ))}
    </div>
  );
}