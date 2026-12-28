"use client";

import { useEffect, useState } from "react";

export function GitHubContributions({ username }: { username: string }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check the current theme
    const checkTheme = () => {
      const theme = document.documentElement.getAttribute('data-theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDarkMode(theme === 'dark' || (theme !== 'light' && prefersDark));
    };

    checkTheme();

    // Watch for theme changes
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    // Watch for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => checkTheme();
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  // Use green theme for both light and dark modes
  const gitHubTheme = isDarkMode ? 'green' : 'default';

  return (
    <div className="github-contributions-wrapper">
      <div className="github-contributions-container">
        <img
          src={`https://ghchart.rshah.org/${gitHubTheme}/${username}`}
          alt={`${username}'s GitHub contributions`}
          className="github-contributions-chart"
          loading="lazy"
        />
      </div>
      <div className="github-contributions-footer">
        <span className="github-contributions-text">
          Contributions on{' '}
          <a 
            href={`https://github.com/${username}`} 
            target="_blank" 
            rel="noreferrer" 
            className="github-link"
          >
            GitHub
          </a>
        </span>
      </div>
    </div>
  );
}
