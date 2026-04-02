/**
 * OpenAI client singleton.
 * Provides a configured OpenAI instance for server-side API calls.
 * Requires OPENAI_API_KEY environment variable.
 */

import OpenAI from 'openai';

/** Singleton OpenAI client instance */
let client: OpenAI | null = null;

/**
 * Returns a configured OpenAI client instance.
 * Creates the client on first call and reuses it for subsequent calls.
 * @returns Configured OpenAI client
 * @throws Error if OPENAI_API_KEY is not set
 */
export function getOpenAIClient(): OpenAI {
  if (!client) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error(
        'OPENAI_API_KEY environment variable is not set. ' +
        'Please add it to your .env.local file.'
      );
    }
    client = new OpenAI({ apiKey });
  }
  return client;
}
