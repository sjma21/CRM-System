import { Queue } from "bullmq";
import { redisConnection } from "../../utils/redis";

export const reminderQueue = new Queue("reminder-queue", {
  connection: redisConnection
});
