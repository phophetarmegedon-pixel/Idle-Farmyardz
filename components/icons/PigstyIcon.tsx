import React from 'react';

const PigstyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M10 10v10" />
    <path d="M14 10v10" />
    <path d="M4 20h16" />
    <path d="M6 10h12" />
    <path d="M2 10l10-7 10 7" />
  </svg>
);

export default PigstyIcon;
