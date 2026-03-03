import React from 'react';

interface FigLogoProps {
  size?: number;
}

export default function FigLogo({ size = 80 }: FigLogoProps) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Stem */}
      <path d="M50 22 Q53 12 56 6" stroke="#5C6B2E" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      {/* Leaf */}
      <path d="M56 6 Q66 2 68 10 Q62 16 56 6Z" fill="#7A9240" opacity="0.9" />
      {/* Fig body outer */}
      <path d="M50 26 C30 26, 14 52, 14 74 C14 100, 30 122, 50 122 C70 122, 86 100, 86 74 C86 52, 70 26, 50 26Z" fill="#4A2060" />
      {/* Fig body inner */}
      <path d="M50 28 C35 28, 22 52, 22 72 C22 94, 35 116, 50 116 C65 116, 78 94, 78 72 C78 52, 65 28, 50 28Z" fill="#6B3FA0" />
      {/* Inner flesh */}
      <ellipse cx="50" cy="80" rx="22" ry="28" fill="#C44B8C" opacity="0.85" />
      <ellipse cx="50" cy="80" rx="14" ry="18" fill="#E8739E" opacity="0.7" />
      {/* Seeds */}
      <ellipse cx="50" cy="65" rx="2.2" ry="3" fill="#FDF0E8" opacity="0.9" />
      <ellipse cx="56" cy="68" rx="2.2" ry="3" fill="#FDF0E8" opacity="0.9" transform="rotate(20 56 68)" />
      <ellipse cx="44" cy="68" rx="2.2" ry="3" fill="#FDF0E8" opacity="0.9" transform="rotate(-20 44 68)" />
      <ellipse cx="60" cy="75" rx="2.2" ry="3" fill="#FDF0E8" opacity="0.9" transform="rotate(40 60 75)" />
      <ellipse cx="40" cy="75" rx="2.2" ry="3" fill="#FDF0E8" opacity="0.9" transform="rotate(-40 40 75)" />
      <ellipse cx="58" cy="83" rx="2.2" ry="3" fill="#FDF0E8" opacity="0.9" transform="rotate(60 58 83)" />
      <ellipse cx="42" cy="83" rx="2.2" ry="3" fill="#FDF0E8" opacity="0.9" transform="rotate(-60 42 83)" />
      <ellipse cx="50" cy="88" rx="2.2" ry="3" fill="#FDF0E8" opacity="0.9" transform="rotate(90 50 88)" />
      {/* Centre dot */}
      <circle cx="50" cy="78" r="3" fill="#F0B8C8" opacity="0.6" />
    </svg>
  );
}
