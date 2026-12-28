"use client";

import { useEffect, useState } from "react";

interface ContributionData {
  totalContributions: number;
  year: number;
}

export function GitHubContributions({ username }: { username: string }) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [contributionData, setContributionData] = useState<ContributionData | null>(null);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    // Fetch contribution data from GitHub
    const fetchContributions = async () => {
      try {
        setLoading(true);
        
        // Using GitHub's GraphQL API through a proxy service
        const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch contributions');
        }
        
        const data = await response.json();
        
        // Calculate total contributions from the data
        const total = data.total?.lastYear || 0;
        const currentYear = new Date().getFullYear();
        
        setContributionData({
          totalContributions: total,
          year: currentYear
        });
      } catch (error) {
        console.error('Error fetching GitHub contributions:', error);
        // Set default values on error
        setContributionData({
          totalContributions: 0,
          year: new Date().getFullYear()
        });
      } finally {
        setLoading(false);
      }
    };

    fetchContributions();
    
    // Refresh every 30 minutes
    const interval = setInterval(fetchContributions, 1800000);
    
    return () => clearInterval(interval);
  }, [username]);

  // Use green theme for both light and dark modes
  const gitHubTheme = isDarkMode ? 'green' : 'default';
  
  // Add timestamp to force fresh load - updates every 6 hours
  const cacheTimestamp = Math.floor(Date.now() / (1000 * 60 * 60 * 6));

  return (
    <div className="github-contributions-wrapper">
      <div className="github-contributions-stats">
        {loading ? (
          <div className="github-stat-skeleton">
            <div className="skeleton-box" />
          </div>
        ) : (
          <div className="github-stat">
            <span className="github-stat-value">
              {contributionData?.totalContributions.toLocaleString() || '0'}
            </span>
            <span className="github-stat-label">
              contributions in the last year
            </span>
          </div>
        )}
      </div>
      
      <div className="github-contributions-container">
        <img
          src={`https://ghchart.rshah.org/${gitHubTheme}/${username}?ts=${cacheTimestamp}`}
          alt={`${username}'s GitHub contributions`}
          className="github-contributions-chart"
          loading="eager"
          onError={(e) => {
            // Fallback to removing cache param if it fails
            const img = e.target as HTMLImageElement;
            if (img.src.includes('?ts=')) {
              img.src = `https://ghchart.rshah.org/${gitHubTheme}/${username}`;
            }
          }}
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
