import { Link } from '@/i18n/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { HsCode } from '@/types';
import type { Locale } from '@/i18n/config';

export default function HsCodeCard({ item, locale }: { item: HsCode; locale: Locale }) {
  return (
    <Link href={`/hs-code/${item.code}`}>
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm text-muted-foreground">{item.code}</span>
            <Badge variant="secondary">
              {locale === 'fa' ? `فصل ${item.chapter}` : `Ch. ${item.chapter}`}
            </Badge>
          </div>
          <CardTitle className="text-base">
            {locale === 'fa' ? item.title.fa : item.title.en}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {locale === 'fa' ? item.description.fa : item.description.en}
          </p>
          <div className="mt-3 flex flex-wrap gap-1">
            {item.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}