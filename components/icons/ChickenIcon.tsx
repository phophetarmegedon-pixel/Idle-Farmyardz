import React from 'react';

const ChickenIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fill="#F44336" d="M11.5 4.5c0-1.1-0.9-2-2-2S7.5 3.4 7.5 4.5c0 0.6 0.2 1.1 0.6 1.5H7c-0.6 0-1 0.4-1 1s0.4 1 1 1h1.1c-0.1 0.3-0.1 0.7-0.1 1c0 2.8 2.2 5 5 5s5-2.2 5-5c0-0.3 0-0.7-0.1-1H18c0.6 0 1-0.4 1-1s-0.4-1-1-1h-1.1c0.4-0.4 0.6-0.9 0.6-1.5c0-1.1-0.9-2-2-2s-2 0.9-2 2h-1z"/>
    <path fill="#FFF" d="M17 12c0 2.8-2.2 5-5 5s-5-2.2-5-5c0-0.3 0-0.7 0.1-1h9.8C17 11.3 17 11.7 17 12z"/>
    <path fill="#FFC107" d="M12 11.5c-0.8 0-1.5 0.7-1.5 1.5s0.7 1.5 1.5 1.5s1.5-0.7 1.5-1.5S12.8 11.5 12 11.5z"/>
    <circle fill="#3A3736" cx="10" cy="12.5" r="1"/>
    <circle fill="#3A3736" cx="14" cy="12.5" r="1"/>
  </svg>
);

export default ChickenIcon;
