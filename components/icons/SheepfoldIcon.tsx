import React from 'react';

const SheepfoldIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2 15h20" />
    <path d="M4 15V9" />
    <path d="M8 15V5" />
    <path d="M12 15V9" />
    <path d="M16 15V5" />
    <path d="M20 15V9" />
    <path d="M2 9h20" />
    <path d="M2 5h20" />
  </svg>
);

export default SheepfoldIcon;