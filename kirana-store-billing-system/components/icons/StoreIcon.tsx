import React from 'react';

const StoreIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    {...props}
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="M13.5 21v-7.5A.75.75 0 0114.25 12h.75c.414 0 .75.336.75.75v7.5c0 .414-.336.75-.75.75h-.75a.75.75 0 01-.75-.75zM9 12h4.5M3 13.5V6a.75.75 0 01.75-.75h16.5a.75.75 0 01.75.75v7.5m-18 0h18M3 13.5a.75.75 0 00-.75.75v4.5c0 .414.336.75.75.75h18a.75.75 0 00.75-.75v-4.5a.75.75 0 00-.75-.75M3 13.5h18" 
    />
  </svg>
);

export default StoreIcon;
