import React from 'react';

const ApiaryIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2 11h20" />
    <path d="M2 17h20" />
    <path d="M4 11V6.5a2.5 2.5 0 0 1 2.5-2.5h11A2.5 2.5 0 0 1 20 6.5V11" />
    <path d="M5 17v-3.5a2.5 2.5 0 0 1 2.5-2.5h9A2.5 2.5 0 0 1 19 13.5V17" />
    <path d="M6 20.5a2.5 2.5 0 0 1 2.5-2.5h7A2.5 2.5 0 0 1 18 20.5v0" />
  </svg>
);

export default ApiaryIcon;
