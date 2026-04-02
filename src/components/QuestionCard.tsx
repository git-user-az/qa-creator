/**
 * QuestionCard component.
 * Displays a single Q&A pair with difficulty badge,
 * expandable answer section, and copy functionality.
 */

'use client';

import { useState } from 'react';
import { QuestionAnswer, DIFFICULTY_META } from '@/types';

interface QuestionCardProps {
  /** The Q&A data to display */
  qa: QuestionAnswer;
  /** 1-based index for display numbering */
  index: number;
}

/**
 * Card component for displaying a single question and answer.
 * Features an expandable answer and copy-to-clipboard functionality.
 */
export default function QuestionCard({ qa, index }: QuestionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const meta = DIFFICULTY_META[qa.difficulty];

  /**
   * Copies the Q&A text to clipboard.
   */
  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `Q: ${qa.question}\nA: ${qa.answer}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for clipboard API failures
      console.warn('Clipboard write failed');
    }
  };

  return (
    <div
      className={`question-card ${isExpanded ? 'question-card--expanded' : ''}`}
      style={{ '--card-accent': meta.color } as React.CSSProperties}
    >
      <div
        className="question-card-header"
        onClick={() => setIsExpanded(!isExpanded)}
        role="button"
        tabIndex={0}
        aria-expanded={isExpanded}
      >
        <div className="question-card-meta">
          <span className="question-card-number">Q{index}</span>
          <span
            className="question-card-badge"
            style={{ backgroundColor: meta.color + '20', color: meta.color }}
          >
            {meta.icon} {meta.label}
          </span>
        </div>
        <div className="question-card-actions">
          <button
            className="question-card-copy"
            onClick={handleCopy}
            aria-label="Copy to clipboard"
            title="Copy Q&A"
          >
            {copied ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8.5l3 3 7-7" stroke="var(--success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="5" y="5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                <path d="M3 11V3a2 2 0 012-2h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
              </svg>
            )}
          </button>
          <span className={`question-card-chevron ${isExpanded ? 'question-card-chevron--open' : ''}`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>
      </div>
      <p className="question-card-question">{qa.question}</p>
      <div className={`question-card-answer ${isExpanded ? 'question-card-answer--visible' : ''}`}>
        <div className="question-card-answer-inner">
          <span className="question-card-answer-label">Answer</span>
          <p>{qa.answer}</p>
        </div>
      </div>
    </div>
  );
}
