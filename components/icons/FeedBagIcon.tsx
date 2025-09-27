import React from 'react';

const FeedBagIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M20 12v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6" />
    <path d="M16 12A8 8 0 104 12" />
    <path d="M12 12V4" />
    <path d="M10 6L12 4l2 2" />
  </svg>
);

export default FeedBagIcon;
