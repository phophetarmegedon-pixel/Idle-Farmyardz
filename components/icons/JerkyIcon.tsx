import React from 'react';

const JerkyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fill="#8D6E63" d="M5 5c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2v14c0 1.1-.9 2-2 2H7c-1.1 0-2-.9-2-2V5z"/>
    <path fill="#A1887F" d="M7 6h8v12H7z"/>
  </svg>
);

export default JerkyIcon;