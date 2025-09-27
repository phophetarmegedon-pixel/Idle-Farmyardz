import React from 'react';

const BeeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12,2C6.48,2,2,6.48,2,12s4.48,10,10,10s10-4.48,10-10S17.52,2,12,2z" fill="#FFC107"/>
        <path d="M12,6c-1.66,0-3,1.34-3,3v2c0,1.66,1.34,3,3,3s3-1.34,3-3V9C15,7.34,13.66,6,12,6z" fill="#FFFFFF"/>
        <path d="M12,8c-0.55,0-1,0.45-1,1v4c0,0.55,0.45,1,1,1s1-0.45,1-1V9C13,8.45,12.55,8,12,8z" fill="#795548"/>
        <circle cx="9" cy="10" r="1" fill="#212121"/>
        <circle cx="15" cy="10" r="1" fill="#212121"/>
        <path d="M7,6c0-1.1-0.9-2-2-2S3,4.9,3,6c0,0.74,0.4,1.38,1,1.72V10h2V7.72C6.6,7.38,7,6.74,7,6z" fill="#B3E5FC"/>
        <path d="M17,6c0-1.1,0.9-2,2-2s2,0.9,2,2c0,0.74-0.4,1.38-1,1.72V10h-2V7.72C17.4,7.38,17,6.74,17,6z" fill="#B3E5FC"/>
    </svg>
);

export default BeeIcon;
