/**
 * API Route: /api/extract
 * Handles text extraction from uploaded PDF and image files.
 * - PDFs are parsed using pdf-parse
 * - Images are processed using OpenAI GPT-4o Vision for OCR
 */

import { NextRequest, NextResponse } from 'next/server';
import { extractTextFromPDF } from '@/lib/pdf-parser';
import { getOpenAIClient } from '@/lib/openai';
import { getOCRPrompt } from '@/lib/prompts';

/** Maximum file size: 10MB */
const MAX_FILE_SIZE = 10 * 1024 * 1024;

/** Supported MIME types */
const SUPPORTED_TYPES = [
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
];

/**
 * POST handler for file text extraction.
 * Accepts multipart form data with a single file.
 * @param request - Incoming request with file upload
 * @returns JSON response with extracted text or error
 */
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, error: 'File size exceeds 10MB limit' },
        { status: 400 }
      );
    }

    // Validate file type
    if (!SUPPORTED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: `Unsupported file type: ${file.type}. Supported: PDF, PNG, JPG, WEBP` },
        { status: 400 }
      );
    }

    let extractedText: string;

    if (file.type === 'application/pdf') {
      // Extract text from PDF
      const buffer = await file.arrayBuffer();
      extractedText = await extractTextFromPDF(buffer);
    } else {
      // Extract text from image using OpenAI Vision
      const openai = getOpenAIClient();
      const buffer = await file.arrayBuffer();
      const base64 = Buffer.from(buffer).toString('base64');
      const dataUri = `data:${file.type};base64,${base64}`;

      const response = await openai.chat.completions.create({
        model: 'google/gemma-3-27b-it',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: getOCRPrompt() },
              { type: 'image_url', image_url: { url: dataUri } },
            ],
          },
        ],
        max_tokens: 4096,
      });

      extractedText = response.choices[0]?.message?.content?.trim() || '';

      if (!extractedText) {
        throw new Error('Failed to extract text from image. The image may not contain readable text.');
      }
    }

    return NextResponse.json({
      success: true,
      text: extractedText,
    });
  } catch (error) {
    console.error('Extraction error:', error);
    const message = error instanceof Error ? error.message : 'An unexpected error occurred during text extraction';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
