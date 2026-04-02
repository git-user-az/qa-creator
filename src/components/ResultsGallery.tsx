/**
 * ResultsGallery component.
 * Displays generated Q&A pairs in a filterable card grid.
 * Features tab-based filtering by difficulty category.
 */

'use client';

import { useState } from 'react';
import { QuestionAnswer, Difficulty, DIFFICULTY_META } from '@/types';
import QuestionCard from './QuestionCard';

interface ResultsGalleryProps {
  /** Array of generated Q&A pairs */
  results: QuestionAnswer[];
}

/**
 * Gallery component with tab filtering and responsive card grid.
 */
export default function ResultsGallery({ results }: ResultsGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | Difficulty>('all');

  if (results.length === 0) return null;

  // Get unique difficulty levels present in results
  const availableDifficulties = Array.from(
    new Set(results.map((r) => r.difficulty))
  ) as Difficulty[];

  // Filter results based on active tab
  const filteredResults =
    activeFilter === 'all'
      ? results
      : results.filter((r) => r.difficulty === activeFilter);

  // Count per difficulty
  const countByDifficulty = results.reduce(
    (acc, r) => {
      acc[r.difficulty] = (acc[r.difficulty] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="results-gallery">
      <div className="results-header">
        <h2 className="results-title">
          Generated Questions
          <span className="results-count">{results.length}</span>
        </h2>
      </div>

      {/* Filter Tabs */}
      <div className="results-tabs">
        <button
          className={`results-tab ${activeFilter === 'all' ? 'results-tab--active' : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          All
          <span className="results-tab-count">{results.length}</span>
        </button>
        {availableDifficulties.map((diff) => {
          const meta = DIFFICULTY_META[diff];
          return (
            <button
              key={diff}
              className={`results-tab ${activeFilter === diff ? 'results-tab--active' : ''}`}
              onClick={() => setActiveFilter(diff)}
              style={{ '--tab-color': meta.color } as React.CSSProperties}
            >
              {meta.icon} {meta.label}
              <span className="results-tab-count">{countByDifficulty[diff] || 0}</span>
            </button>
          );
        })}
      </div>

      {/* Card Grid */}
      <div className="results-grid">
        {filteredResults.map((qa, idx) => (
          <QuestionCard key={qa.id} qa={qa} index={idx + 1} />
        ))}
      </div>

      {filteredResults.length === 0 && (
        <p className="results-empty">No questions match the selected filter.</p>
      )}
    </div>
  );
}
