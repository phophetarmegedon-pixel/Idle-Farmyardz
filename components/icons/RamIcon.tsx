import React from 'react';

const RamIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12,2c-3.31,0-6,2.69-6,6c0,2.25,1.24,4.2,3,5.18V13c-2.76,0-5,2.24-5,5v2h2v-2c0-1.65,1.35-3,3-3h8 c1.65,0,3,1.35,3,3v2h2v-2c0-2.76-2.24-5-5-5v-0.18c1.76-0.99,3-2.93,3-5.18C18,4.69,15.31,2,12,2z" fill="#CFD8DC"/>
        <path d="M12,4c-2.21,0-4,1.79-4,4s1.79,4,4,4s4-1.79,4-4S14.21,4,12,4z" fill="#B0BEC5"/>
        <circle cx="10" cy="8" r="1" fill="#263238"/>
        <circle cx="14" cy="8" r="1" fill="#263238"/>
        <path d="M5.5,11C4.67,11,4,10.33,4,9.5S4.67,8,5.5,8C7.43,8,9,9.57,9,11.5c0,1.38-1.12,2.5-2.5,2.5 C5.67,14,5,13.33,5,12.5" fill="none" stroke="#78909C" strokeWidth="2" strokeLinecap="round"/>
        <path d="M18.5,11c0.83,0,1.5-0.67,1.5-1.5S19.33,8,18.5,8c-1.93,0-3.5,1.57-3.5,3.5c0,1.38,1.12,2.5,2.5,2.5 c0.83,0,1.5-0.67,1.5-1.5" fill="none" stroke="#78909C" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

export default RamIcon;
