import React from 'react';

const SheepIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12,2c-3.31,0-6,2.69-6,6c0,2.25,1.24,4.2,3,5.18V13c-2.76,0-5,2.24-5,5v2h2v-2c0-1.65,1.35-3,3-3h8 c1.65,0,3,1.35,3,3v2h2v-2c0-2.76-2.24-5-5-5v-0.18c1.76-0.99,3-2.93,3-5.18C18,4.69,15.31,2,12,2z" fill="#ECEFF1"/>
        <path d="M12,4c-2.21,0-4,1.79-4,4s1.79,4,4,4s4-1.79,4-4S14.21,4,12,4z" fill="#FFFFFF"/>
        <circle cx="10" cy="8" r="1" fill="#3A3736"/>
        <circle cx="14" cy="8" r="1" fill="#3A3736"/>
    </svg>
);

export default SheepIcon;
