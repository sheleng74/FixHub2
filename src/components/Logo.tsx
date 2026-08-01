import { SVGProps } from 'react';

export default function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* 3D Isometric Stack */}
      <g transform="translate(10, 20) scale(0.8)">
        {/* Bottom Panel */}
        <path
          d="M50 85 L10 65 L50 45 L90 65 Z"
          fill="#0B132B"
          stroke="#1C2541"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Middle Panel */}
        <path
          d="M50 70 L10 50 L50 30 L90 50 Z"
          fill="#0B132B"
          stroke="#1C2541"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Top Panel */}
        <path
          d="M50 55 L10 35 L50 15 L90 35 Z"
          fill="#0B132B"
          stroke="#F0F7F4"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        
        {/* Light glares/accents on the panels */}
        <path d="M25 42 L45 52" stroke="#F0F7F4" strokeWidth="2" strokeLinecap="round" />
        <path d="M25 57 L45 67" stroke="#F0F7F4" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Medical-style cross icon badge overlapping the top-right */}
      <g transform="translate(60, 5) scale(0.35)">
        {/* White outline for the cross to separate from dark background */}
        <path
          d="M30 10 H50 V30 H70 V50 H50 V70 H30 V50 H10 V30 H30 Z"
          fill="#D81E5B"
          stroke="#F0F7F4"
          strokeWidth="6"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
