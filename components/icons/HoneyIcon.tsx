import React from 'react';

const HoneyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12,2L4,6v8l8,4l8-4V6L12,2z M18,13.33l-6,3l-6-3V6.67l6-3l6,3V13.33z" fill="#FFB300"/>
        <path d="M12,7l4,2v4l-4,2l-4-2V9L12,7z" fill="#FFCA28"/>
    </svg>
);

export default HoneyIcon;
