import { Worker } from "bullmq";
import { prisma } from "../prisma/client";
import { redisConnection } from "../utils/redis";

const worker = new Worker(
  "reminder-queue",
  async (job) => {
    if (job.name !== "reminder_due") return;
    const reminderId = Number(job.data.reminderId);

    await prisma.reminder.updateMany({
      where: { id: reminderId, status: "PENDING", dueAt: { lte: new Date() } },
      data: { status: "OVERDUE" }
    });
  },
  { connection: redisConnection }
);

worker.on("completed", (job) => {
  // eslint-disable-next-line no-console
  console.log(`Reminder job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  // eslint-disable-next-line no-console
  console.error(`Reminder job ${job?.id} failed`, err);
});
