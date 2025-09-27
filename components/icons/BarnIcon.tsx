import React from 'react';

const BarnIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 2L2 9h20L12 2z" />
    <path d="M4 9v11h16V9" />
    <path d="M8 9v11" />
    <path d="M16 9v11" />
    <path d="M10 14h4v6h-4z" />
  </svg>
);

export default BarnIcon;
