
import React from 'react';

const SpindleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 2v20" />
    <path d="M4 12h16" />
    <path d="M6 6l12 12" />
    <path d="M6 18L18 6" />
  </svg>
);

export default SpindleIcon;
