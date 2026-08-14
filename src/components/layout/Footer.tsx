import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export default async function Footer() {
  const t = await getTranslations('footer');

  return (
    <footer className="border-t bg-muted/30">
      <div className="container grid gap-8 py-12 md:grid-cols-4">
        <div>
          <h3 className="mb-3 text-lg font-bold text-primary">TradeHub</h3>
          <p className="text-sm text-muted-foreground">{t('tagline')}</p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">{t('quickLinks')}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/hs-code" className="hover:text-foreground">{t('hsCode')}</Link></li>
            <li><Link href="/statistics" className="hover:text-foreground">{t('statistics')}</Link></li>
            <li><Link href="/suppliers" className="hover:text-foreground">{t('suppliers')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">{t('company')}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/about" className="hover:text-foreground">{t('about')}</Link></li>
            <li><Link href="/contact" className="hover:text-foreground">{t('contact')}</Link></li>
            <li><Link href="/blog" className="hover:text-foreground">{t('blog')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">{t('legal')}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/privacy" className="hover:text-foreground">{t('privacy')}</Link></li>
            <li><Link href="/terms" className="hover:text-foreground">{t('terms')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} TradeHub. {t('rights')}
      </div>
    </footer>
  );
}