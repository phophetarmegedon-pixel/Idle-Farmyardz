
import React from 'react';

const GearIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z" />
    <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
    <path d="M12 2v2" />
    <path d="M12 22v-2" />
    <path d="M20 12h2" />
    <path d="M2 12h2" />
    <path d="m19.07 4.93-1.41 1.41" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 19.07-1.41-1.41" />
    <path d="m6.34 6.34-1.41-1.41" />
  </svg>
);

export default GearIcon;
