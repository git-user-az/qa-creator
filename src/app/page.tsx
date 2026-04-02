/**
 * Main page for QA Creator.
 * Orchestrates the full workflow: upload → configure → generate → export.
 * Manages all application state and API communication.
 */

'use client';

import { useState, useCallback } from 'react';
import Header from '@/components/Header';
import UploadZone from '@/components/UploadZone';
import ControlPanel from '@/components/ControlPanel';
import ResultsGallery from '@/components/ResultsGallery';
import ExportBar from '@/components/ExportBar';
import { UploadedFile, GenerationConfig, QuestionAnswer } from '@/types';

/**
 * Root page component — manages the complete Q&A generation workflow.
 */
export default function Home() {
  // File upload state
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);

  // Generation configuration
  const [config, setConfig] = useState<GenerationConfig>({
    questionCount: 10,
    difficulties: ['simple', 'medium', 'hard'],
    documentTitle: '',
  });

  // Results and processing state
  const [results, setResults] = useState<QuestionAnswer[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState('');
  const [error, setError] = useState<string | null>(null);

  /**
   * Handles file upload from the UploadZone.
   */
  const handleFileUpload = useCallback((file: UploadedFile) => {
    setUploadedFile(file);
    setResults([]);
    setError(null);
  }, []);

  /**
   * Handles file removal — resets to initial state.
   */
  const handleFileRemove = useCallback(() => {
    setUploadedFile(null);
    setResults([]);
    setError(null);
  }, []);

  /**
   * Executes the full generation pipeline:
   * 1. Extract text from uploaded file
   * 2. Send text to AI for Q&A generation
   * 3. Update results state
   */
  const handleGenerate = useCallback(async () => {
    if (!uploadedFile) return;

    setIsProcessing(true);
    setError(null);
    setResults([]);

    try {
      // Step 1: Extract text
      setProcessingStep('Extracting text from document...');
      const formData = new FormData();
      formData.append('file', uploadedFile.file);

      const extractRes = await fetch('/api/extract', {
        method: 'POST',
        body: formData,
      });

      const extractData = await extractRes.json();
      if (!extractData.success) {
        throw new Error(extractData.error || 'Failed to extract text');
      }

      // Step 2: Generate Q&A
      setProcessingStep('Generating questions with AI...');
      const generateRes = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: extractData.text,
          questionCount: config.questionCount,
          difficulties: config.difficulties,
        }),
      });

      const generateData = await generateRes.json();
      if (!generateData.success) {
        throw new Error(generateData.error || 'Failed to generate questions');
      }

      setResults(generateData.questions);
      setProcessingStep('');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(message);
      setProcessingStep('');
    } finally {
      setIsProcessing(false);
    }
  }, [uploadedFile, config]);

  return (
    <>
      <Header />
      <main className="main">
        <div className="container">
          {/* Hero Section */}
          <section className="hero">
            <h2 className="hero-title">
              Transform documents into
              <span className="hero-gradient"> intelligent Q&A</span>
            </h2>
            <p className="hero-subtitle">
              Upload a PDF or image, and let AI generate categorized questions and answers — 
              ready to export and share.
            </p>
          </section>

          {/* Workspace */}
          <div className="workspace">
            {/* Left Column: Upload + Controls */}
            <div className="workspace-sidebar">
              <div className="panel">
                <h3 className="panel-title">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M9 14V4M9 4L5 8M9 4l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 12v2a2 2 0 002 2h10a2 2 0 002-2v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  Upload Document
                </h3>
                <UploadZone
                  uploadedFile={uploadedFile}
                  onFileUpload={handleFileUpload}
                  onFileRemove={handleFileRemove}
                  disabled={isProcessing}
                />
              </div>

              <div className="panel">
                <h3 className="panel-title">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M3 5h12M3 9h8M3 13h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  Configuration
                </h3>
                <ControlPanel
                  config={config}
                  onConfigChange={setConfig}
                  onGenerate={handleGenerate}
                  isProcessing={isProcessing}
                  processingStep={processingStep}
                  hasFile={!!uploadedFile}
                />
              </div>
            </div>

            {/* Right Column: Results */}
            <div className="workspace-main">
              {error && (
                <div className="error-banner">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    <line x1="10" y1="6" x2="10" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <circle cx="10" cy="14" r="0.75" fill="currentColor"/>
                  </svg>
                  <span>{error}</span>
                  <button onClick={() => setError(null)} className="error-dismiss">✕</button>
                </div>
              )}

              {results.length > 0 && (
                <>
                  <ExportBar results={results} documentTitle={config.documentTitle} />
                  <ResultsGallery results={results} />
                </>
              )}

              {!isProcessing && results.length === 0 && !error && (
                <div className="empty-state">
                  <div className="empty-state-icon">
                    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                      <rect x="12" y="8" width="32" height="44" rx="4" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.3"/>
                      <rect x="20" y="16" width="32" height="44" rx="4" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.6"/>
                      <line x1="26" y1="28" x2="46" y2="28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
                      <line x1="26" y1="34" x2="42" y2="34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
                      <line x1="26" y1="40" x2="38" y2="40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
                      <circle cx="46" cy="46" r="12" stroke="currentColor" strokeWidth="2" fill="none"/>
                      <text x="42" y="51" fontSize="14" fontWeight="bold" fill="currentColor">?</text>
                    </svg>
                  </div>
                  <h3 className="empty-state-title">Ready to generate</h3>
                  <p className="empty-state-text">
                    Upload a document, configure your preferences, and click <strong>Generate Questions</strong> to get started.
                  </p>
                </div>
              )}

              {isProcessing && (
                <div className="processing-state">
                  <div className="processing-animation">
                    <div className="processing-ring" />
                    <div className="processing-ring processing-ring--delayed" />
                  </div>
                  <h3 className="processing-title">{processingStep}</h3>
                  <p className="processing-text">This may take a moment depending on document length.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>Built with Next.js, OpenAI & Tailwind CSS — <a href="https://github.com/git-user-az/qa-creator" target="_blank" rel="noopener noreferrer">Source Code</a></p>
      </footer>
    </>
  );
}
