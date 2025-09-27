import React from 'react';

const SturdyFenceIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 4v16" />
    <path d="M4 10h16" />
    <path d="M10 4v16" />
    <path d="M16 4v16" />
    <path d="M20 4v16" />
    <path d="M4 16h16" />
  </svg>
);

export default SturdyFenceIcon;
