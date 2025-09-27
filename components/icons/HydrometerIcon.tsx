
import React from 'react';

const HydrometerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 3v13" />
    <path d="M12 21a3 3 0 0 1-3-3V9a3 3 0 0 1 6 0v9a3 3 0 0 1-3 3z" />
    <path d="M9 12h6" />
    <path d="M9 15h6" />
    <path d="M9 9h6" />
  </svg>
);

export default HydrometerIcon;
