/**
 * Core type definitions for the QA Creator application.
 * Defines interfaces for questions, answers, file uploads, and API communication.
 */

/** Difficulty levels for generated questions */
export type Difficulty = 'simple' | 'medium' | 'hard' | 'diagram';

/** A single generated question-answer pair */
export interface QuestionAnswer {
  /** Unique identifier for the Q&A pair */
  id: string;
  /** The question text */
  question: string;
  /** The answer text */
  answer: string;
  /** Difficulty classification */
  difficulty: Difficulty;
}

/** Represents an uploaded file with metadata */
export interface UploadedFile {
  /** The raw File object */
  file: File;
  /** Display name */
  name: string;
  /** File size in bytes */
  size: number;
  /** MIME type */
  type: string;
  /** Preview data (base64 for images, null for PDFs) */
  preview: string | null;
}

/** Configuration for Q&A generation */
export interface GenerationConfig {
  /** Number of questions to generate (1-50) */
  questionCount: number;
  /** Selected difficulty levels */
  difficulties: Difficulty[];
  /** Optional document/chapter title for export headers */
  documentTitle: string;
}

/** API response from the extract endpoint */
export interface ExtractResponse {
  /** Whether extraction succeeded */
  success: boolean;
  /** Extracted text content */
  text?: string;
  /** Error message if extraction failed */
  error?: string;
}

/** API response from the generate endpoint */
export interface GenerateResponse {
  /** Whether generation succeeded */
  success: boolean;
  /** Generated Q&A pairs */
  questions?: QuestionAnswer[];
  /** Error message if generation failed */
  error?: string;
}

/** Overall application state */
export interface AppState {
  /** Currently uploaded file */
  uploadedFile: UploadedFile | null;
  /** Generation configuration */
  config: GenerationConfig;
  /** Generated Q&A results */
  results: QuestionAnswer[];
  /** Whether processing is in progress */
  isProcessing: boolean;
  /** Current processing step description */
  processingStep: string;
  /** Error message if any */
  error: string | null;
  /** Extracted text (for debugging/preview) */
  extractedText: string | null;
}

/** Difficulty metadata for display */
export const DIFFICULTY_META: Record<Difficulty, { label: string; color: string; icon: string; description: string }> = {
  simple: {
    label: 'Simple',
    color: '#22c55e',
    icon: '📗',
    description: 'Recall-based factual questions',
  },
  medium: {
    label: 'Medium',
    color: '#f59e0b',
    icon: '📙',
    description: 'Conceptual understanding questions',
  },
  hard: {
    label: 'Hard',
    color: '#ef4444',
    icon: '📕',
    description: 'Analytical, apply-to-scenario questions',
  },
  diagram: {
    label: 'Diagram',
    color: '#8b5cf6',
    icon: '📐',
    description: 'Visual representation questions',
  },
};
