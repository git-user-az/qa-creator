/**
 * Header component for QA Creator.
 * Displays the app branding, logo, and tagline.
 */

'use client';

/**
 * Application header with branding and navigation.
 * Features a gradient logo icon and descriptive tagline.
 */
export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="header-logo">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="4" width="16" height="20" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
              <line x1="6" y1="10" x2="14" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="6" y1="14" x2="14" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="6" y1="18" x2="11" y2="18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="21" cy="19" r="6" stroke="currentColor" strokeWidth="2" fill="none" />
              <text x="18.5" y="22" fontSize="8" fontWeight="bold" fill="currentColor">?</text>
            </svg>
          </div>
          <div>
            <h1 className="header-title">QA Creator</h1>
            <p className="header-tagline">AI-Powered Question & Answer Generator</p>
          </div>
        </div>
        <a
          href="https://github.com/git-user-az/qa-creator"
          target="_blank"
          rel="noopener noreferrer"
          className="header-github"
          aria-label="View source on GitHub"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        </a>
      </div>
    </header>
  );
}
