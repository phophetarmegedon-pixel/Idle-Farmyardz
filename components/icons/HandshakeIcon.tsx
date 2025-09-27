
import React from 'react';

const HandshakeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m11 17 2 2a1 1 0 1 0 3-3" />
    <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.5-3.5a1 1 0 1 0-3 3" />
    <path d="M9 12.5 4.5 8a1 1 0 1 1 3-3l6 6" />
    <path d="M9 12.5 4.5 8" />
    <path d="M14.5 17.5 10 13" />
    <path d="M2 22l1-1" />
  </svg>
);

export default HandshakeIcon;
