
import React from 'react';

const AutoCollectorIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 8V2" />
    <path d="M15 5H9" />
    <path d="M20 12l-2-5-2 5" />
    <path d="M4 12l2-5 2 5" />
    <path d="M12 22a8 8 0 0 0 8-8H4a8 8 0 0 0 8 8z" />
  </svg>
);

export default AutoCollectorIcon;
