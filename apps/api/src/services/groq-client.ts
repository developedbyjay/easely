/* eslint-disable no-console */

import Groq from "groq-sdk";

export const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

/**
 * Chat model used for store and product generation.
 *
 * Groq retires models without notice — `llama-3.3-70b-versatile` started
 * returning 404 `model_not_found`, and because both generators swallow errors
 * and fall back, every store was silently built from the offline defaults
 * instead of the prompt. Override with GROQ_MODEL if this one is retired too.
 */
export const GROQ_MODEL = process.env.GROQ_MODEL ?? "openai/gpt-oss-120b";

/**
 * Falling back is correct, but doing it silently hid a total outage of the AI
 * path. Every failure is logged so the next retirement is visible in the logs.
 */
export function logGenerationFailure(stage: string, error: unknown): void {
  const message = error instanceof Error ? error.message : String(error);
  console.error(
    `[generation] ${stage} fell back to offline defaults using model "${GROQ_MODEL}": ${message}`,
  );
}
