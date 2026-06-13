/* eslint-disable no-console */

import { Queue, QueueEvents } from "bullmq";
import { createClient, type RedisClientType } from "redis";

// Redis connection configuration
export const getRedisConnection = () => {
  const redisUrl = process.env.REDIS_URL || "redis://localhost:6379";

  return {
    url: redisUrl,
    host: process.env.REDIS_HOST || "localhost",
    port: parseInt(process.env.REDIS_PORT || "10800", 10),
    password: process.env.REDIS_PASSWORD,
    db: parseInt(process.env.REDIS_DB || "0", 10),
  };
};

// Initialize Redis client for generic use
export const redisClient: RedisClientType = createClient({
  socket: getRedisConnection(),
});

// Store generation queue configuration
const queueName = "store-generation";

const queueConfig = {
  connection: getRedisConnection(),
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: "exponential" as const,
      delay: 2000,
    },
    removeOnComplete: true,
    removeOnFail: true,
  },
};

export const storeGenerationQueue = new Queue(queueName, queueConfig);

// Queue events for monitoring
export const queueEvents = new QueueEvents(queueName, {
  connection: getRedisConnection(),
});

// Queue event listeners
export const setupQueueEventListeners = () => {
  queueEvents.on("progress", (args) => {
    console.log(`Job ${args.jobId} progress: ${args.data}%`);
  });

  queueEvents.on("failed", (args) => {
    console.error(`Job ${args.jobId} failed:`, args.failedReason);
  });

  queueEvents.on("completed", (args) => {
    console.log(`Job ${args.jobId} completed`);
  });
};

// Clean up function
export const closeQueueConnections = async () => {
  await storeGenerationQueue.close();
  await queueEvents.close();
  if (redisClient.isOpen) {
    await redisClient.quit();
  }
};


