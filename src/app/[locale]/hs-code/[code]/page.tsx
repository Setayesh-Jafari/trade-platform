import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { findHsCodeByCode, mockHsCodes } from '@/lib/mock-data/hs-codes';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';

export function generateStaticParams() {
  return mockHsCodes.map((item) => ({ code: item.code }));
}

export default async function HsCodeDetailPage({
  params: { locale, code },
}: {
  params: { locale: Locale; code: string };
}) {
  const t = await getTranslations('hsCode');
  const item = findHsCodeByCode(decodeURIComponent(code));

  if (!item) notFound();

  const title = locale === 'fa' ? item.title.fa : item.title.en;
  const description = locale === 'fa' ? item.description.fa : item.description.en;

  return (
    <div className="container max-w-4xl py-12">
      <nav className="mb-6 text-sm text-muted-foreground">
        <Link href="/hs-code" className="hover:text-foreground">{t('pageTitle')}</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{item.code}</span>
      </nav>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <span className="rounded-md bg-primary/10 px-3 py-1 font-mono text-lg font-semibold text-primary">
          {item.code}
        </span>
        <Badge variant="secondary">
          {locale === 'fa' ? `فصل ${item.chapter}` : `Chapter ${item.chapter}`}
        </Badge>
        <Badge variant="outline">
          {locale === 'fa' ? `بخش ${item.section}` : `Section ${item.section}`}
        </Badge>
      </div>

      <h1 className="mb-3 text-3xl font-bold">{title}</h1>
      <p className="mb-8 text-lg text-muted-foreground">{description}</p>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader><CardTitle className="text-sm text-muted-foreground">{t('unit')}</CardTitle></CardHeader>
          <CardContent className="text-xl font-semibold">{item.unit}</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-sm text-muted-foreground">{t('importDuty')}</CardTitle></CardHeader>
          <CardContent className="text-xl font-semibold">{item.importDutyRate}%</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-sm text-muted-foreground">{t('exportDuty')}</CardTitle></CardHeader>
          <CardContent className="text-xl font-semibold">{item.exportDutyRate}%</CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <h2 className="mb-3 text-lg font-semibold">{t('relatedCodes')}</h2>
        <div className="flex flex-wrap gap-2">
          {item.relatedCodes.map((rc) => (
            <Link key={rc} href={`/hs-code/${rc}`}>
              <Badge variant="outline" className="font-mono">{rc}</Badge>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <h2 className="mb-3 text-lg font-semibold">{t('tags')}</h2>
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </div>
    </div>
  );
}