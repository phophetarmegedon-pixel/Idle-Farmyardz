import React from 'react';

const HornsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M5 6c0-2.5 2-4 4-4 3.5 0 4 2.5 4 2.5" />
    <path d="M19 6c0-2.5-2-4-4-4-3.5 0-4 2.5-4 2.5" />
    <path d="M9 10v10" />
    <path d="M15 10v10" />
    <path d="M9 14h6" />
  </svg>
);

export default HornsIcon;
