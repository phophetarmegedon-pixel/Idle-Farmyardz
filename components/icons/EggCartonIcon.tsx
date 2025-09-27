
import React from 'react';

const EggCartonIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2 10.5h20" />
    <path d="M2 15.5h20" />
    <path d="M5 10.5V6.5a2.5 2.5 0 0 1 2.5-2.5h9A2.5 2.5 0 0 1 19 6.5v4" />
    <path d="M12 10.5V4" />
  </svg>
);

export default EggCartonIcon;
