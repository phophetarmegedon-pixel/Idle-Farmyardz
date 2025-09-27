import React from 'react';

const CowIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M5,3C3.9,3,3,3.9,3,5v1c0,0.55,0.45,1,1,1h1V5C5,3.9,5.9,3,7,3h0C6.45,3,6,3.45,6,4v3h1c0.55,0,1-0.45,1-1V5 C8,3.9,7.1,3,6,3H5z" fill="#A1887F" transform="translate(-1, 0)"/>
        <path d="M19,3c1.1,0,2,0.9,2,2v1c0,0.55-0.45,1-1,1h-1V5c0-1.1-0.9-2-2-2h0c0.55,0,1,0.45,1,1v3h-1c-0.55,0-1-0.45-1-1V5 C16,3.9,16.9,3,18,3H19z" fill="#A1887F" transform="translate(1, 0)"/>
        <path d="M18,8H6c-1.66,0-3,1.34-3,3v5c0,1.66,1.34,3,3,3h12c1.66,0,3-1.34,3-3v-5C21,9.34,19.66,8,18,8z" fill="#FFFFFF"/>
        <ellipse cx="12" cy="16" rx="4" ry="2.5" fill="#FFCDD2"/>
        <circle cx="10" cy="12" r="1.5" fill="#3A3736"/>
        <circle cx="14" cy="12" r="1.5" fill="#3A3736"/>
        <ellipse cx="10.5" cy="16.25" rx="0.5" ry="0.75" fill="#3A3736"/>
        <ellipse cx="13.5" cy="16.25" rx="0.5" ry="0.75" fill="#3A3736"/>
        <path d="M7,10c-1.1,0-2-0.9-2-2s0.9-2,2-2s2,0.9,2,2S8.1,10,7,10z" fill="#3A3736" transform="translate(0, 3)"/>
    </svg>
);

export default CowIcon;
