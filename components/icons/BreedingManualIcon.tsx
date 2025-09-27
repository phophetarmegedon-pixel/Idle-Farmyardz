import React from 'react';

const BreedingManualIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v15H6.5A2.5 2.5 0 0 1 4 14.5V4A2 2 0 0 1 6.5 2z" />
    <path d="M12 6.5c-1.3 1.3-3 3-3 3s1.7 1.7 3 3c1.3-1.3 3-3 3-3s-1.7-1.7-3-3z" fill="currentColor" />
  </svg>
);

export default BreedingManualIcon;