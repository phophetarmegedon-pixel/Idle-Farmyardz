import React from 'react';

const MeadIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M8 3h8v2H8z" fill="#A1887F"/>
    <path d="M16 5H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm-1 12h-6v-2h6v2zm0-4h-6v-2h6v2z" fill="#FFC107"/>
  </svg>
);

export default MeadIcon;