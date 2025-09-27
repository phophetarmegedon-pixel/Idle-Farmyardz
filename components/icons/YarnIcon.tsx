
import React from 'react';

const YarnIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 12c0 3 2.5 5 5 5s5-2 5-5-2.5-5-5-5-5 2-5 5z" />
    <path d="M12 12c0-3-2.5-5-5-5s-5 2-5 5 2.5 5 5 5 5-2 5-5z" />
    <path d="M2 12h20" />
    <path d="M12 2v20" />
  </svg>
);

export default YarnIcon;
