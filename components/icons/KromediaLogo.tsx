import React from 'react';

export const KromediaLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <linearGradient id="logo-shield-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#06b6d4" /> {/* cyan-500 */}
        <stop offset="100%" stopColor="#8b5cf6" /> {/* purple-500 */}
      </linearGradient>
      <filter id="logo-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Outer Shield Shape */}
    <path
      d="M50 2 L95 25 L95 75 L50 98 L5 75 L5 25 Z"
      fill="rgba(17, 24, 39, 0.5)"
      stroke="url(#logo-shield-gradient)"
      strokeWidth="2.5"
      className="logo-shield-path"
      filter="url(#logo-glow)"
    />

    {/* Inner Eye/Core */}
    <g className="logo-core">
      <circle cx="50" cy="50" r="15" fill="none" stroke="#a3e635" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="8" fill="#a3e635" />
    </g>

    {/* Circuit Lines */}
    <g className="logo-circuits" stroke="#4b5563" strokeWidth="1">
      <path d="M5 25 L35 40" />
      <path d="M95 25 L65 40" />
      <path d="M5 75 L35 60" />
      <path d="M95 75 L65 60" />
      <path d="M50 2 L50 20" />
      <path d="M50 98 L50 80" />
    </g>
  </svg>
);
