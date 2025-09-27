import React from 'react';

const GoatIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M18,6H6C4.34,6,3,7.34,3,9v6c0,1.66,1.34,3,3,3h12c1.66,0,3-1.34,3-3V9C21,7.34,19.66,6,18,6z" fill="#BCAAA4"/>
        <path d="M12,12v2c0,1.1-0.9,2-2,2h-1v-2h1c0.55,0,1-0.45,1-1H12z" fill="#EFEBE9"/>
        <path d="M12,12v2c0,1.1,0.9,2,2,2h1v-2h-1c-0.55,0-1-0.45-1-1H12z" fill="#EFEBE9"/>
        <circle cx="9.5" cy="10.5" r="1" fill="#3E2723"/>
        <circle cx="14.5" cy="10.5" r="1" fill="#3E2723"/>
        <path d="M10,4.5c0-0.83,0.67-1.5,1.5-1.5h1c0.83,0,1.5,0.67,1.5,1.5V6h-4V4.5z" fill="#8D6E63"/>
        <path d="M12,15v2l-1,1h2l-1-1v-2z" fill="#8D6E63"/>
    </svg>
);

export default GoatIcon;
