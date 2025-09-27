import React from 'react';

const QueenBeeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12,2C6.48,2,2,6.48,2,12s4.48,10,10,10s10-4.48,10-10S17.52,2,12,2z" fill="#FFB300"/>
        <path d="M12,8c-1.66,0-3,1.34-3,3v2c0,1.66,1.34,3,3,3s3-1.34,3-3v-2C15,9.34,13.66,8,12,8z" fill="#FFFFFF"/>
        <path d="M12,10c-0.55,0-1,0.45-1,1v2c0,0.55,0.45,1,1,1s1-0.45,1-1v-2C13,10.45,12.55,10,12,10z" fill="#6D4C41"/>
        <circle cx="9.5" cy="11" r="1" fill="#212121"/>
        <circle cx="14.5" cy="11" r="1" fill="#212121"/>
        <path d="M8,7c0-1.1-0.9-2-2-2S4,5.9,4,7c0,0.74,0.4,1.38,1,1.72V11h2V8.72C7.6,8.38,8,7.74,8,7z" fill="#81D4FA"/>
        <path d="M16,7c0-1.1,0.9-2,2-2s2,0.9,2,2c0,0.74-0.4,1.38-1,1.72V11h-2V8.72C16.4,8.38,16,7.74,16,7z" fill="#81D4FA"/>
        <path d="M12,1L9,5h6L12,1z M12,6c-0.55,0-1,0.45-1,1s0.45,1,1,1s1-0.45,1-1S12.55,6,12,6z" fill="#FFD600"/>
    </svg>
);

export default QueenBeeIcon;
