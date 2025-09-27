import React from 'react';

const CoopIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 2L2 9l10 7 10-7L12 2z" />
    <path d="M2 9v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9" />
    <path d="M12 22V16" />
    <path d="M16 13h-3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h3" />
  </svg>
);

export default CoopIcon;
