/**
 * ControlPanel component.
 * Provides controls for Q&A generation configuration:
 * - Range slider for question count (1-50)
 * - Difficulty level checkboxes
 * - Document title input
 * - Generate button with loading state
 */

'use client';

import { Difficulty, GenerationConfig, DIFFICULTY_META } from '@/types';

interface ControlPanelProps {
  /** Current generation configuration */
  config: GenerationConfig;
  /** Callback when configuration changes */
  onConfigChange: (config: GenerationConfig) => void;
  /** Callback when generate button is clicked */
  onGenerate: () => void;
  /** Whether generation is in progress */
  isProcessing: boolean;
  /** Current processing step description */
  processingStep: string;
  /** Whether a file has been uploaded */
  hasFile: boolean;
}

/** All available difficulty levels */
const ALL_DIFFICULTIES: Difficulty[] = ['simple', 'medium', 'hard', 'diagram'];

/**
 * Control panel for configuring Q&A generation parameters.
 */
export default function ControlPanel({
  config,
  onConfigChange,
  onGenerate,
  isProcessing,
  processingStep,
  hasFile,
}: ControlPanelProps) {
  /**
   * Toggles a difficulty level in the selection.
   */
  const toggleDifficulty = (difficulty: Difficulty) => {
    const newDifficulties = config.difficulties.includes(difficulty)
      ? config.difficulties.filter((d) => d !== difficulty)
      : [...config.difficulties, difficulty];

    // Must have at least one difficulty selected
    if (newDifficulties.length === 0) return;

    onConfigChange({ ...config, difficulties: newDifficulties });
  };

  const canGenerate = hasFile && config.difficulties.length > 0 && !isProcessing;

  return (
    <div className="control-panel">
      {/* Document Title */}
      <div className="control-section">
        <label className="control-label" htmlFor="doc-title">
          Document Title
          <span className="control-label-hint">Used in PDF export header</span>
        </label>
        <input
          id="doc-title"
          type="text"
          className="control-input"
          placeholder="e.g., Chapter 5: Thermodynamics"
          value={config.documentTitle}
          onChange={(e) => onConfigChange({ ...config, documentTitle: e.target.value })}
          disabled={isProcessing}
        />
      </div>

      {/* Question Count Slider */}
      <div className="control-section">
        <label className="control-label" htmlFor="question-count">
          Number of Questions
          <span className="control-value">{config.questionCount}</span>
        </label>
        <input
          id="question-count"
          type="range"
          min="1"
          max="50"
          value={config.questionCount}
          onChange={(e) =>
            onConfigChange({ ...config, questionCount: parseInt(e.target.value) })
          }
          className="control-slider"
          disabled={isProcessing}
        />
        <div className="control-slider-labels">
          <span>1</span>
          <span>25</span>
          <span>50</span>
        </div>
      </div>

      {/* Difficulty Selector */}
      <div className="control-section">
        <span className="control-label">Difficulty Levels</span>
        <div className="difficulty-grid">
          {ALL_DIFFICULTIES.map((diff) => {
            const meta = DIFFICULTY_META[diff];
            const isSelected = config.difficulties.includes(diff);
            return (
              <button
                key={diff}
                className={`difficulty-chip ${isSelected ? 'difficulty-chip--selected' : ''}`}
                onClick={() => toggleDifficulty(diff)}
                disabled={isProcessing}
                style={{
                  '--chip-color': meta.color,
                } as React.CSSProperties}
                aria-pressed={isSelected}
              >
                <span className="difficulty-chip-icon">{meta.icon}</span>
                <span className="difficulty-chip-label">{meta.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Generate Button */}
      <button
        className="generate-btn"
        onClick={onGenerate}
        disabled={!canGenerate}
      >
        {isProcessing ? (
          <>
            <span className="generate-spinner" />
            <span>{processingStep || 'Processing...'}</span>
          </>
        ) : (
          <>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 2l2.5 5.5L18 10l-5.5 2.5L10 18l-2.5-5.5L2 10l5.5-2.5L10 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
            </svg>
            <span>Generate Questions</span>
          </>
        )}
      </button>
    </div>
  );
}
