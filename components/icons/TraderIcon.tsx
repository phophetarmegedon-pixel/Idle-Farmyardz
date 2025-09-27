import React from 'react';

const TraderIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 16.5a2.5 2.5 0 1 1-5 0" />
    <path d="M12 1a4 4 0 0 0-4 4v2h8V5a4 4 0 0 0-4-4Z" />
    <path d="M12 7.5c-2 0-4.5 1.5-4.5 4v.5a3.5 3.5 0 0 0 3.5 3.5h2a3.5 3.5 0 0 0 3.5-3.5v-.5c0-2.5-2.5-4-4.5-4Z" />
    <path d="M15 21a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2" />
    <path d="m18 13 1.25-2.5" />
    <path d="m6 13-1.25-2.5" />
  </svg>
);

export default TraderIcon;
