import React from 'react';

const BeehiveIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 22.5c-3.5 0-6-1.5-6-3.5v-7c0-2 2.5-3.5 6-3.5s6 1.5 6 3.5v7c0 2-2.5 3.5-6 3.5z" />
    <path d="M18 9c0 2-2.5 3.5-6 3.5S6 11 6 9" />
    <path d="M18 16c0 2-2.5 3.5-6 3.5s-6-1.5-6-3.5" />
    <path d="M12 2v2" />
  </svg>
);

export default BeehiveIcon;
