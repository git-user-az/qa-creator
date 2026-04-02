/**
 * API Route: /api/generate
 * Generates categorized Q&A pairs from extracted text using OpenAI GPT-4o.
 * Accepts text content, question count, and difficulty preferences.
 */

import { NextRequest, NextResponse } from 'next/server';
import { getOpenAIClient } from '@/lib/openai';
import { getSystemPrompt, getUserPrompt } from '@/lib/prompts';
import { Difficulty, QuestionAnswer } from '@/types';

/**
 * POST handler for Q&A generation.
 * @param request - JSON body with text, questionCount, and difficulties
 * @returns JSON response with categorized Q&A pairs
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, questionCount, difficulties } = body as {
      text: string;
      questionCount: number;
      difficulties: Difficulty[];
    };

    // Validation
    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'No text content provided' },
        { status: 400 }
      );
    }

    if (!questionCount || questionCount < 1 || questionCount > 50) {
      return NextResponse.json(
        { success: false, error: 'Question count must be between 1 and 50' },
        { status: 400 }
      );
    }

    if (!difficulties || difficulties.length === 0) {
      return NextResponse.json(
        { success: false, error: 'At least one difficulty level must be selected' },
        { status: 400 }
      );
    }

    const openai = getOpenAIClient();

    const response = await openai.chat.completions.create({
      model: 'google/gemma-3-27b-it',
      messages: [
        { role: 'system', content: getSystemPrompt() },
        { role: 'user', content: getUserPrompt(text, questionCount, difficulties) },
      ],
      temperature: 0.7,
      max_tokens: 8192,
    });

    const content = response.choices[0]?.message?.content?.trim() || '';

    // Parse the JSON response
    let questions: QuestionAnswer[];
    try {
      // Handle potential markdown code fences in response
      const cleanContent = content
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();
      questions = JSON.parse(cleanContent);
    } catch {
      console.error('Failed to parse AI response:', content);
      return NextResponse.json(
        { success: false, error: 'Failed to parse AI response. Please try again.' },
        { status: 500 }
      );
    }

    // Validate and sanitize the response
    if (!Array.isArray(questions)) {
      return NextResponse.json(
        { success: false, error: 'AI returned invalid format. Please try again.' },
        { status: 500 }
      );
    }

    // Ensure each question has required fields
    const validQuestions: QuestionAnswer[] = questions
      .filter((q) => q.question && q.answer && q.difficulty)
      .map((q, index) => ({
        id: q.id || `q${index + 1}`,
        question: String(q.question),
        answer: String(q.answer),
        difficulty: difficulties.includes(q.difficulty as Difficulty)
          ? (q.difficulty as Difficulty)
          : difficulties[0],
      }));

    return NextResponse.json({
      success: true,
      questions: validQuestions,
    });
  } catch (error) {
    console.error('Generation error:', error);
    const message = error instanceof Error ? error.message : 'An unexpected error occurred during Q&A generation';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
