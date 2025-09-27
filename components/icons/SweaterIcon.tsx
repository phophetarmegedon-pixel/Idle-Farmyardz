import React from 'react';

const SweaterIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18 7c0-2.21-1.79-4-4-4S10 4.79 10 7H4v13h16V7h-6zm-6-2h4c1.1 0 2 .9 2 2v1H10V7c0-1.1.9-2 2-2zM6 9h12v9H6V9z" fill="#4FC3F7"/>
    <path d="M8 11h2v5H8zM14 11h2v5h-2z" fill="#E1F5FE"/>
  </svg>
);

export default SweaterIcon;