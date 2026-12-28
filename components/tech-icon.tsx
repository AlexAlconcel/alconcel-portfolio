"use client";

import React from "react";

export function TechIcon({ icon, color, size = 20 }: { icon: string; color: string; size?: number }) {
  // Custom SVG icons for technologies that don't work well with Simple Icons
  const customSvgIcons: Record<string, React.ReactElement> = {
    // VS Code icon
    vscode: (
      <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
        <path d="M180.828 252.605a15.872 15.872 0 0012.65-.486l52.501-25.262a15.94 15.94 0 009.025-14.364V43.023c0-6.024-3.4-11.544-8.775-14.265L194.65 3.485a15.939 15.939 0 00-18.016 2.608L8.616 123.088c-5.698 5.154-5.936 14.138-.525 19.634l18.608 18.814-18.608 18.815c-5.411 5.495-5.173 14.479.525 19.633l168.018 116.995c2.76 2.42 6.252 3.626 9.744 3.626zm-2.26-17.167L57.316 161.59l37.98-37.98 83.272 68.556V63.413L95.296 131.97l-37.98-37.98 121.252-73.848v214.296z" fill="#007ACC"/>
      </svg>
    ),
    // C# icon
    csharp: (
      <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
        <path d="M0 128v128h256V0H0v128z" fill="#68217A"/>
        <path d="M128 24C68.5 24 24 68.5 24 128s44.5 104 104 104 104-44.5 104-104S187.5 24 128 24zm0 192c-48.6 0-88-39.4-88-88s39.4-88 88-88 88 39.4 88 88-39.4 88-88 88z" fill="#fff"/>
        <path d="M128 56c-39.8 0-72 32.2-72 72s32.2 72 72 72c21.5 0 40.8-9.5 54-24.6l-15.5-12.3c-9.5 11-23.5 17.9-38.5 17.9-27.6 0-50-22.4-50-50s22.4-50 50-50c15 0 29 6.9 38.5 17.9L193 86.6C179.8 65.5 155.5 56 128 56z" fill="#fff"/>
        <path d="M160 108h12v12h12v12h-12v12h-12v-12h-12v-12h12v-12zm24 0h12v12h12v12h-12v12h-12v-12h-12v-12h12v-12z" fill="#fff"/>
      </svg>
    ),
    // CSS3 icon
    css3: (
      <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
        <path d="M41.9 237.5l-20.6-234h213.4l-20.6 234-92.2 25.6-92.2-25.6z" fill="#1572B6"/>
        <path d="M128 243.3l74.6-20.7 17.5-199.1H128v219.8z" fill="#33A9DC"/>
        <path d="M128 123.8H85.4l-2.8-31.6H128V61H48.1l.7 8.3L57 194.5h71v-31.4H88.5l-3.7-41.3H128v-31.6zM128 184.3l-.2.1-39.5-10.7-2.5-28.4H54.4l5 55.5 72.6 20.1.2-.1v-36.5z" fill="#fff"/>
        <path d="M127.8 123.8v31.6h37.1l-3.5 39.1-33.6 9.1v31.4l61.7-17.1.5-5.1 7.1-79.1.7-8.3h-8.4l-61.6.4zm0-62.8v31.4h68.5l.6-6.3 1.4-15.1.7-8.3h-71.2V61z" fill="#fff"/>
      </svg>
    ),
    // Antigravity icon (custom colorful A)
    antigravity: (
      <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
        <defs>
          <linearGradient id="antigravGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#FF6B6B', stopOpacity: 1 }} />
            <stop offset="25%" style={{ stopColor: '#FFA500', stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: '#4CAF50', stopOpacity: 1 }} />
            <stop offset="75%" style={{ stopColor: '#2196F3', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#9C27B0', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <path d="M128 20L228 220H28L128 20z M128 80L70 190H186L128 80z" fill="url(#antigravGrad)"/>
      </svg>
    ),
  };

  // If it's a custom SVG icon, render it directly
  if (customSvgIcons[icon]) {
    return (
      <div 
        style={{ 
          width: size, 
          height: size, 
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {customSvgIcons[icon]}
      </div>
    );
  }

  // Otherwise, load from Simple Icons CDN
  return (
    <div 
      style={{ 
        width: size, 
        height: size, 
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <img
        src={`https://cdn.simpleicons.org/${icon}/${color.replace('#', '')}`}
        alt=""
        width={size}
        height={size}
        style={{ display: 'block' }}
        onError={(e) => {
          // Fallback to a generic code icon if the image fails to load
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
          const parent = target.parentElement;
          if (parent && parent.children.length === 1) {
            parent.innerHTML = `
              <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
              </svg>
            `;
          }
        }}
      />
    </div>
  );
}
