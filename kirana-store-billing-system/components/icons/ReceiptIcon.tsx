import React from 'react';

const ReceiptIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
      d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-12h1.5a2.25 2.25 0 002.25-2.25V5.25A2.25 2.25 0 009.75 3h-1.5A2.25 2.25 0 006 5.25v.75A2.25 2.25 0 008.25 9H18M8.25 9H18M8.25 9H18M8.25 9h7.5M8.25 9h7.5m-7.5 3H18M8.25 12H18m-9.75 3H18m-9.75 3H18M3.75 6.75h.008v.008H3.75V6.75z"
    />
  </svg>
);

export default ReceiptIcon;