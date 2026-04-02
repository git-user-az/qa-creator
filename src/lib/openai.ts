/**
 * OpenAI-compatible client singleton for OpenRouter.
 * Provides a configured OpenAI instance for server-side API calls to Gemma 3.
 * Requires OPENROUTER_API_KEY environment variable.
 */

import OpenAI from 'openai';

/** Singleton OpenAI client instance */
let client: OpenAI | null = null;

/**
 * Returns a configured OpenAI client instance pointing to OpenRouter.
 * Creates the client on first call and reuses it for subsequent calls.
 * @returns Configured OpenAI client
 * @throws Error if OPENROUTER_API_KEY is not set
 */
export function getOpenAIClient(): OpenAI {
  if (!client) {
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      throw new Error(
        'OPENROUTER_API_KEY environment variable is not set. ' +
        'Please add it to your .env.local file.'
      );
    }
    client = new OpenAI({
      apiKey,
      baseURL: 'https://openrouter.ai/api/v1',
      defaultHeaders: {
        'HTTP-Referer': 'https://github.com/git-user-az/qa-creator', // Generic referer
        'X-Title': 'Antigravity QA Creator', // App name for OpenRouter rankings
      },
    });
  }
  return client;
}
