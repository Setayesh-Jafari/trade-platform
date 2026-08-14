import type { HsCode } from '@/types';

export const mockHsCodes: HsCode[] = [
  {
    code: '0901.21',
    title: { en: 'Coffee, roasted, not decaffeinated', fa: 'قهوه، برشته‌شده، بدون کافئین‌زدایی' },
    description: {
      en: 'Roasted coffee beans, not decaffeinated, packaged for retail or bulk export.',
      fa: 'دانه‌های قهوه برشته‌شده که کافئین‌زدایی نشده‌اند، بسته‌بندی خرده‌فروشی یا صادراتی فله.',
    },
    chapter: '09',
    section: 'II',
    unit: 'kg',
    importDutyRate: 15,
    exportDutyRate: 0,
    relatedCodes: ['0901.22', '0901.11'],
    tags: ['agriculture', 'food', 'beverages'],
  },
  {
    code: '5201.00',
    title: { en: 'Cotton, not carded or combed', fa: 'پنبه، حلاجی‌نشده یا شانه‌نزده' },
    description: {
      en: 'Raw cotton fiber prior to carding or combing processes, used in textile manufacturing.',
      fa: 'الیاف خام پنبه پیش از فرآیند حلاجی یا شانه‌زنی، مورد استفاده در تولید نساجی.',
    },
    chapter: '52',
    section: 'XI',
    unit: 'kg',
    importDutyRate: 4,
    exportDutyRate: 0,
    relatedCodes: ['5203.00', '5202.10'],
    tags: ['textiles', 'raw-material'],
  },
  {
    code: '7208.10',
    title: { en: 'Flat-rolled iron/steel, coiled, patterns in relief', fa: 'آهن/فولاد نورد تخت، به‌صورت طومار، دارای نقش برجسته' },
    description: {
      en: 'Hot-rolled flat steel products in coils with relief patterns, used in construction and manufacturing.',
      fa: 'محصولات فولادی تخت گرم‌نورد به‌صورت طومار با نقوش برجسته، مورد استفاده در ساخت‌وساز و تولید.',
    },
    chapter: '72',
    section: 'XV',
    unit: 'ton',
    importDutyRate: 10,
    exportDutyRate: 5,
    relatedCodes: ['7208.25', '7209.15'],
    tags: ['metals', 'steel', 'industrial'],
  },
  {
    code: '2709.00',
    title: { en: 'Petroleum oils, crude', fa: 'روغن‌های نفتی، خام' },
    description: {
      en: 'Crude petroleum oils and oils obtained from bituminous minerals, unrefined.',
      fa: 'روغن‌های نفتی خام و روغن‌های به‌دست‌آمده از مواد معدنی قیری، تصفیه‌نشده.',
    },
    chapter: '27',
    section: 'V',
    unit: 'barrel',
    importDutyRate: 0,
    exportDutyRate: 0,
    relatedCodes: ['2710.12', '2711.11'],
    tags: ['energy', 'minerals', 'oil'],
  },
  {
    code: '8471.30',
    title: { en: 'Portable automatic data processing machines', fa: 'ماشین‌های خودکار پردازش داده قابل‌حمل' },
    description: {
      en: 'Laptops and portable computers weighing not more than 10 kg.',
      fa: 'لپ‌تاپ‌ها و رایانه‌های قابل‌حمل با وزن حداکثر ۱۰ کیلوگرم.',
    },
    chapter: '84',
    section: 'XVI',
    unit: 'unit',
    importDutyRate: 5,
    exportDutyRate: 0,
    relatedCodes: ['8471.41', '8471.49'],
    tags: ['electronics', 'technology', 'machinery'],
  },
  {
    code: '3004.90',
    title: { en: 'Medicaments, for therapeutic use, packaged for retail', fa: 'داروها، جهت مصارف درمانی، بسته‌بندی خرده‌فروشی' },
    description: {
      en: 'Pharmaceutical products in measured doses or packaged for retail sale.',
      fa: 'فرآورده‌های دارویی به‌صورت دوز اندازه‌گیری‌شده یا بسته‌بندی خرده‌فروشی.',
    },
    chapter: '30',
    section: 'VI',
    unit: 'kg',
    importDutyRate: 0,
    exportDutyRate: 0,
    relatedCodes: ['3003.90', '3002.90'],
    tags: ['pharmaceuticals', 'chemicals', 'healthcare'],
  },
  {
    code: '0805.10',
    title: { en: 'Oranges, fresh or dried', fa: 'پرتقال، تازه یا خشک' },
    description: {
      en: 'Fresh or dried oranges intended for direct consumption or processing.',
      fa: 'پرتقال تازه یا خشک جهت مصرف مستقیم یا فرآوری.',
    },
    chapter: '08',
    section: 'II',
    unit: 'kg',
    importDutyRate: 20,
    exportDutyRate: 0,
    relatedCodes: ['0805.20', '0805.40'],
    tags: ['agriculture', 'fruits', 'food'],
  },
  {
    code: '6802.91',
    title: { en: 'Marble, travertine and alabaster, worked', fa: 'سنگ مرمر، تراورتن و آلاباستر، کار شده' },
    description: {
      en: 'Worked marble, travertine, and alabaster stone used in construction and decoration.',
      fa: 'سنگ مرمر، تراورتن و آلاباستر کار شده، مورد استفاده در ساخت‌وساز و تزئینات.',
    },
    chapter: '68',
    section: 'XIII',
    unit: 'm2',
    importDutyRate: 8,
    exportDutyRate: 2,
    relatedCodes: ['2515.11', '6802.93'],
    tags: ['minerals', 'construction', 'stone'],
  },
];

export function findHsCodeByCode(code: string): HsCode | undefined {
  return mockHsCodes.find((item) => item.code === code);
}

export function searchHsCodes(query: string): HsCode[] {
  if (!query.trim()) return mockHsCodes;
  const q = query.toLowerCase();
  return mockHsCodes.filter(
    (item) =>
      item.code.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q) ||
      item.title.fa.includes(query) ||
      item.tags.some((tag) => tag.toLowerCase().includes(q))
  );
}