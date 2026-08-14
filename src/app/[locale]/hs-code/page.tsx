import { getTranslations } from 'next-intl/server';
import { searchHsCodes } from '@/lib/mock-data/hs-codes';
import HsCodeSearchForm from '@/components/hs-code/HsCodeSearchForm';
import HsCodeCard from '@/components/hs-code/HsCodeCard';
import type { Locale } from '@/i18n/config';

export default async function HsCodeSearchPage({
  params: { locale },
  searchParams,
}: {
  params: { locale: Locale };
  searchParams: { q?: string };
}) {
  const t = await getTranslations('hsCode');
  const query = searchParams.q ?? '';
  const results = searchHsCodes(query);

  return (
    <div className="container py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold">{t('pageTitle')}</h1>
        <p className="mt-2 text-muted-foreground">{t('pageSubtitle')}</p>
      </div>

      <div className="mb-10 flex justify-center">
        <HsCodeSearchForm initialQuery={query} />
      </div>

      <p className="mb-4 text-sm text-muted-foreground">
        {t('resultsCount', { count: results.length })}
      </p>

      {results.length === 0 ? (
        <div className="rounded-lg border border-dashed py-16 text-center text-muted-foreground">
          {t('noResults')}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((item) => (
            <HsCodeCard key={item.code} item={item} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}