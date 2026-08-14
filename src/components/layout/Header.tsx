import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Navigation from './Navigation';
import LocaleSwitcher from './LocaleSwitcher';

export default async function Header() {
  const t = await getTranslations('nav');

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-primary">
          <span>TradeHub</span>
        </Link>
        <Navigation />
        <div className="flex items-center gap-3">
          <LocaleSwitcher />
          <Link
            href="/auth/login"
            className="hidden rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent md:inline-block"
          >
            {t('login')}
          </Link>
        </div>
      </div>
    </header>
  );
}