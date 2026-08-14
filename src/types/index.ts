export interface HsCode {
  code: string;
  title: { en: string; fa: string };
  description: { en: string; fa: string };
  chapter: string;
  section: string;
  unit: string;
  importDutyRate: number;
  exportDutyRate: number;
  relatedCodes: string[];
  tags: string[];
}

export interface HsCodeSearchParams {
  query?: string;
  chapter?: string;
}