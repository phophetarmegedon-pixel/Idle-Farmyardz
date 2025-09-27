import React from 'react';

const BullIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M18,6H6C4.34,6,3,7.34,3,9v6c0,1.66,1.34,3,3,3h12c1.66,0,3-1.34,3-3V9C21,7.34,19.66,6,18,6z" fill="#6D4C41"/>
        <path d="M12,12c-2.21,0-4,1.79-4,4h8C16,13.79,14.21,12,12,12z" fill="#A1887F"/>
        <path d="M5,7c-1.1,0-2,0.9-2,2c0,1.1,0.9,2,2,2h0c1.1,0,2-0.9,2-2C7,7.9,6.1,7,5,7z" fill="#A1887F"/>
        <path d="M19,7c1.1,0,2,0.9,2,2c0,1.1-0.9,2-2,2h0c-1.1,0-2-0.9-2-2C17,7.9,17.9,7,19,7z" fill="#A1887F"/>
        <path d="M9,3c-0.55,0-1,0.45-1,1v2c0,0.55,0.45,1,1,1s1-0.45,1-1V4C10,3.45,9.55,3,9,3z" fill="#D7CCC8" transform="rotate(-15 9 5)"/>
        <path d="M15,3c0.55,0,1,0.45,1,1v2c0,0.55-0.45,1-1,1s-1-0.45-1-1V4C14,3.45,14.45,3,15,3z" fill="#D7CCC8" transform="rotate(15 15 5)"/>
        <circle cx="9.5" cy="11.5" r="1.2" fill="#3E2723"/>
        <circle cx="14.5" cy="11.5" r="1.2" fill="#3E2723"/>
        <path d="M12,16c-0.83,0-1.5,0.67-1.5,1.5S11.17,19,12,19s1.5-0.67,1.5-1.5S12.83,16,12,16zm0,1c-0.28,0-0.5,0.22-0.5,0.5 s0.22,0.5,0.5,0.5s0.5-0.22,0.5-0.5S12.28,17,12,17z" fill="#FFD700"/>
    </svg>
);

export default BullIcon;
