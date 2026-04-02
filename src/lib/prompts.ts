/**
 * Structured prompts for AI Q&A generation.
 * Contains prompt templates for different generation scenarios.
 */

import { Difficulty } from '@/types';

/**
 * Builds the system prompt for Q&A generation.
 * Instructs the AI on roles, categories, and output format.
 * @returns System prompt string
 */
export function getSystemPrompt(): string {
  return `You are an expert educational content creator specializing in generating high-quality questions and answers from academic and professional texts.

Your task is to analyze the provided text and generate questions categorized by difficulty level. Follow these category definitions precisely:

**Simple**: Direct recall-based factual questions. The answer can be found explicitly stated in the text. These test memory and basic comprehension.

**Medium**: Conceptual understanding questions. These require the reader to synthesize information, explain relationships, or demonstrate understanding beyond simple recall.

**Hard**: Analytical or "apply-to-scenario" questions. These require critical thinking, application of concepts to new situations, or evaluation of arguments presented in the text.

**Diagram-Based**: Questions that identify sections best explained visually. Generate questions like "Draw a diagram illustrating..." or "Create a flowchart showing..." with detailed descriptions of what the diagram should contain.

CRITICAL RULES:
1. Every question must be directly grounded in the provided text.
2. Answers must be comprehensive yet concise.
3. Distribute questions across the requested difficulty categories as evenly as possible.
4. Each question must have a unique ID string.
5. Return ONLY valid JSON — no markdown, no code fences, no extra text.`;
}

/**
 * Builds the user prompt for Q&A generation with specific parameters.
 * @param text - The source text to generate questions from
 * @param questionCount - Total number of questions to generate
 * @param difficulties - Array of difficulty levels to include
 * @returns Formatted user prompt string
 */
export function getUserPrompt(
  text: string,
  questionCount: number,
  difficulties: Difficulty[]
): string {
  const difficultyList = difficulties.join(', ');

  return `Generate exactly ${questionCount} questions and answers from the following text.

Distribute questions across these difficulty categories: ${difficultyList}

Return the result as a JSON array with this exact structure:
[
  {
    "id": "q1",
    "question": "What is...?",
    "answer": "The answer is...",
    "difficulty": "simple"
  }
]

The "difficulty" field must be one of: ${difficultyList}

SOURCE TEXT:
---
${text.slice(0, 12000)}
---

Remember: Return ONLY the JSON array, nothing else.`;
}

/**
 * Builds the prompt for OCR text extraction from images.
 * @returns Image OCR prompt string
 */
export function getOCRPrompt(): string {
  return `Extract ALL text from this image exactly as written. Maintain the original structure, including:
- Headings and subheadings
- Paragraph breaks
- Bullet points and numbered lists
- Table data (format as plain text tables)
- Any captions or labels

If the image contains diagrams or figures, describe them briefly in [brackets].
Return ONLY the extracted text, nothing else.`;
}
