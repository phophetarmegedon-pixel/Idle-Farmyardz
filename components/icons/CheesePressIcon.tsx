import React from 'react';

const CheesePressIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 2v4" />
    <path d="M20 2v4" />
    <path d="M4 6h16" />
    <path d="M4 12h16" />
    <path d="M4 18h16" />
    <path d="M4 22h16" />
    <path d="M8 6v16" />
    <path d="M16 6v16" />
  </svg>
);

export default CheesePressIcon;