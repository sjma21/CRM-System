import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const defaultStages = [
  { name: "Prospecting", order: 1, probability: 10, isClosed: false },
  { name: "Qualified", order: 2, probability: 30, isClosed: false },
  { name: "Proposal", order: 3, probability: 50, isClosed: false },
  { name: "Negotiation", order: 4, probability: 70, isClosed: false },
  { name: "Won", order: 5, probability: 100, isClosed: true },
  { name: "Lost", order: 6, probability: 0, isClosed: true }
];

async function main() {
  for (const stage of defaultStages) {
    await prisma.pipelineStage.upsert({
      where: { name: stage.name },
      update: stage,
      create: stage
    });
  }
}

main()
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
