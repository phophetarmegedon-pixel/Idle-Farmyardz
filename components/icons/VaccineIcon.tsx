import React from 'react';

const VaccineIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m15 5 4 4" />
    <path d="M11.5 6.5 13 8" />
    <path d="m3 21 6-6" />
    <path d="m12.5 11.5 6 6" />
    <path d="m8 13-1.5 1.5" />
    <path d="M16 4h2v2" />
    <path d="M10 10 3 17" />
  </svg>
);

export default VaccineIcon;
