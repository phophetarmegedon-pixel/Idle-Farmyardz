import React from 'react';

const WoolIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12,2C6.48,2,2,6.48,2,12s4.48,10,10,10s10-4.48,10-10S17.52,2,12,2z" fill="#ECEFF1"/>
        <path d="M12,4c-4.42,0-8,3.58-8,8s3.58,8,8,8s8-3.58,8-8S16.42,4,12,4z" fill="none" stroke="#B0BEC5" strokeWidth="1.5"/>
        <path d="M8,16c0-2.21,1.79-4,4-4s4,1.79,4,4" fill="none" stroke="#B0BEC5" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M8,8c0,2.21,1.79,4,4,4s4-1.79,4-4" fill="none" stroke="#B0BEC5" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
);

export default WoolIcon;
