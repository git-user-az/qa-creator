/**
 * UploadZone component.
 * Provides a drag-and-drop area for PDF and image file uploads.
 * Features visual feedback on drag hover, file preview, and validation.
 */

'use client';

import { useCallback, useState, useRef } from 'react';
import { UploadedFile } from '@/types';

/** Accepted file MIME types */
const ACCEPTED_TYPES = [
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
];

/** Human-readable accepted extensions */
const ACCEPTED_EXTENSIONS = '.pdf, .png, .jpg, .jpeg, .webp';

/** Maximum file size in bytes (10MB) */
const MAX_SIZE = 10 * 1024 * 1024;

interface UploadZoneProps {
  /** Currently uploaded file, if any */
  uploadedFile: UploadedFile | null;
  /** Callback when a file is uploaded */
  onFileUpload: (file: UploadedFile) => void;
  /** Callback when the uploaded file is removed */
  onFileRemove: () => void;
  /** Whether the zone should be disabled (e.g., during processing) */
  disabled?: boolean;
}

/**
 * Formats a byte count into a human-readable string.
 * @param bytes - Number of bytes
 * @returns Formatted string (e.g., "1.5 MB")
 */
function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Drag-and-drop file upload zone with validation and preview.
 */
export default function UploadZone({ uploadedFile, onFileUpload, onFileRemove, disabled }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /**
   * Validates and processes a selected/dropped file.
   */
  const processFile = useCallback(
    async (file: File) => {
      setError(null);

      if (!ACCEPTED_TYPES.includes(file.type)) {
        setError(`Unsupported file type. Please upload: ${ACCEPTED_EXTENSIONS}`);
        return;
      }

      if (file.size > MAX_SIZE) {
        setError('File size exceeds 10MB limit.');
        return;
      }

      let preview: string | null = null;
      if (file.type.startsWith('image/')) {
        preview = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
      }

      onFileUpload({
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        preview,
      });
    },
    [onFileUpload]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setIsDragging(true);
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      if (disabled) return;

      const file = e.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [disabled, processFile]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) processFile(file);
      // Reset input so same file can be re-selected
      e.target.value = '';
    },
    [processFile]
  );

  const handleClick = useCallback(() => {
    if (!disabled && !uploadedFile) {
      inputRef.current?.click();
    }
  }, [disabled, uploadedFile]);

  // File preview state
  if (uploadedFile) {
    return (
      <div className="upload-zone upload-zone--has-file">
        <div className="upload-preview">
          <div className="upload-preview-icon">
            {uploadedFile.type === 'application/pdf' ? (
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <rect x="6" y="2" width="28" height="36" rx="3" stroke="var(--accent)" strokeWidth="2" fill="var(--accent-ghost)" />
                <text x="12" y="26" fontSize="10" fontWeight="700" fill="var(--accent)">PDF</text>
              </svg>
            ) : (
              uploadedFile.preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={uploadedFile.preview} alt="Preview" className="upload-preview-image" />
              ) : (
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <rect x="4" y="4" width="32" height="32" rx="4" stroke="var(--accent)" strokeWidth="2" fill="var(--accent-ghost)" />
                  <circle cx="15" cy="16" r="4" stroke="var(--accent)" strokeWidth="1.5" fill="none" />
                  <path d="M4 30l10-8 6 5 6-4 10 7" stroke="var(--accent)" strokeWidth="1.5" fill="none" />
                </svg>
              )
            )}
          </div>
          <div className="upload-preview-info">
            <p className="upload-preview-name">{uploadedFile.name}</p>
            <p className="upload-preview-size">{formatFileSize(uploadedFile.size)}</p>
          </div>
          <button
            className="upload-remove-btn"
            onClick={onFileRemove}
            disabled={disabled}
            aria-label="Remove file"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <line x1="5" y1="5" x2="13" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <line x1="13" y1="5" x2="5" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`upload-zone ${isDragging ? 'upload-zone--dragging' : ''} ${disabled ? 'upload-zone--disabled' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label="Upload file area"
    >
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_EXTENSIONS}
        onChange={handleInputChange}
        className="upload-input"
        aria-hidden="true"
      />
      <div className="upload-content">
        <div className="upload-icon">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path d="M24 32V16M24 16l-7 7M24 16l7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M8 32v4a4 4 0 004 4h24a4 4 0 004-4v-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <p className="upload-text">
          <span className="upload-text-primary">Drop your file here</span>
          <span className="upload-text-secondary">or click to browse</span>
        </p>
        <p className="upload-hint">PDF, PNG, JPG, WEBP — up to 10MB</p>
      </div>
      {error && <p className="upload-error">{error}</p>}
    </div>
  );
}
