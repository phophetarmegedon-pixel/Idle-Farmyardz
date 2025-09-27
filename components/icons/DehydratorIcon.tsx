import React from 'react';

const DehydratorIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2 9.5h20" />
    <path d="M2 14.5h20" />
    <path d="M5 2v20" />
    <path d="M19 2v20" />
    <path d="M2 2h20v20H2z" />
  </svg>
);

export default DehydratorIcon;