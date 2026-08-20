import mongoose from "mongoose";

import type { ConnectOptions } from "mongoose";

const clientOptions: ConnectOptions = {
  serverApi: {
    version: "1",
    strict: true,
    deprecationErrors: true,
  },
  dbName: "easely",
};

const MAX_CONNECT_ATTEMPTS = 4;
const INITIAL_RETRY_DELAY_MS = 1000;

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const connectToDatabase = async (): Promise<void> => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error("MONGO_URI environment variable is not defined");
  }

  for (let attempt = 1; attempt <= MAX_CONNECT_ATTEMPTS; attempt++) {
    try {
      await mongoose.connect(mongoUri, clientOptions);
      console.info("MongoDB connected");
      return;
    } catch (error) {
      if (attempt === MAX_CONNECT_ATTEMPTS) {
        console.error(
          `Error connecting to MongoDB after ${attempt} attempts:`,
          error
        );
        throw error;
      }

      // Atlas clusters resuming from a pause or mid-election can refuse
      // connections for a minute or so, so back off and try again.
      const delay = INITIAL_RETRY_DELAY_MS * 2 ** (attempt - 1);
      const message = error instanceof Error ? error.message : String(error);
      console.warn(
        `MongoDB connection attempt ${attempt}/${MAX_CONNECT_ATTEMPTS} failed (${message}). Retrying in ${delay}ms`
      );
      await wait(delay);
    }
  }
};

export const disconnectFromDatabase = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    console.info("MongoDB disconnected", {
      timeStamp: new Date().toISOString(),
      options: clientOptions,
    });
  } catch (error) {
    console.error("Error disconnecting from MongoDB:", error);
  }
};
