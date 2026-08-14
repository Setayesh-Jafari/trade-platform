'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Search } from 'lucide-react';
import { useRouter } from '@/i18n/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function HsCodeSearchForm({ initialQuery = '' }: { initialQuery?: string }) {
  const t = useTranslations('hsCode');
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    router.push(`/hs-code?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-2xl gap-2">
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t('searchPlaceholder')}
        className="h-12 text-base"
      />
      <Button type="submit" size="lg" className="h-12 gap-2">
        <Search className="h-4 w-4" />
        {t('searchButton')}
      </Button>
    </form>
  );
}