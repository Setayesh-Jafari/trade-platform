import { getTranslations } from 'next-intl/server';
import { Search, TrendingUp, Users, FileText, BookOpen, Wrench } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockHsCodes } from '@/lib/mock-data/hs-codes';
import HsCodeCard from '@/components/hs-code/HsCodeCard';
import type { Locale } from '@/i18n/config';

const features = [
  { icon: Search, key: 'hsCode', href: '/hs-code' },
  { icon: TrendingUp, key: 'statistics', href: '/statistics' },
  { icon: Users, key: 'suppliers', href: '/suppliers' },
  { icon: FileText, key: 'customs', href: '/customs' },
  { icon: BookOpen, key: 'blog', href: '/blog' },
  { icon: Wrench, key: 'tools', href: '/tools' },
] as const;

export default async function HomePage({ params: { locale } }: { params: { locale: Locale } }) {
  const t = await getTranslations('home');
  const tFeatures = await getTranslations('features');
  const featuredCodes = mockHsCodes.slice(0, 3);

  return (
    <div>
      <section className="border-b bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="container flex flex-col items-center text-center">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
            {t('heroTitle')}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{t('heroSubtitle')}</p>
          <div className="mt-8 flex gap-4">
            <Button size="lg" asChild>
              <Link href="/hs-code">{t('ctaSearch')}</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/suppliers">{t('ctaSuppliers')}</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <h2 className="mb-8 text-center text-2xl font-bold">{t('featuresTitle')}</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Link key={feature.key} href={feature.href}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardHeader className="flex flex-row items-center gap-3">
                  <feature.icon className="h-6 w-6 text-primary" />
                  <CardTitle className="text-base">{tFeatures(`${feature.key}.title`)}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {tFeatures(`${feature.key}.description`)}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="container pb-20">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold">{t('featuredHsCodes')}</h2>
          <Link href="/hs-code" className="text-sm font-medium text-primary hover:underline">
            {t('viewAll')}
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCodes.map((item) => (
            <HsCodeCard key={item.code} item={item} locale={locale} />
          ))}
        </div>
      </section>
    </div>
  );
}