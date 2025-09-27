import React from 'react';

const GoatPenIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 15v-2.5a2.5 2.5 0 0 0-5 0V15" />
    <path d="M2 15v-2.5a2.5 2.5 0 0 1 5 0V15" />
    <path d="M17 15H7" />
    <path d="M22 9H2" />
    <path d="M12 9V2l-3 3" />
    <path d="M12 2l3 3" />
  </svg>
);

export default GoatPenIcon;