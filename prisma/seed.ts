import { PrismaClient } from '@prisma/client';
import { mockHsCodes } from '../src/lib/mock-data/hs-codes';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  for (const item of mockHsCodes) {
    await prisma.hsCode.upsert({
      where: { code: item.code },
      update: {},
      create: {
        code: item.code,
        titleEn: item.title.en,
        titleFa: item.title.fa,
        descriptionEn: item.description.en,
        descriptionFa: item.description.fa,
        chapter: item.chapter,
        section: item.section,
        unit: item.unit,
        importDutyRate: item.importDutyRate,
        exportDutyRate: item.exportDutyRate,
        tags: item.tags,
      },
    });
  }

  console.log(`Seeded ${mockHsCodes.length} HS codes.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });