import React from 'react';

const CashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
      d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414-.336.75-.75.75h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125h.375M3 18.75v-9.75a1.125 1.125 0 011.125-1.125h13.5A1.125 1.125 0 0118.75 9v9.75m-16.5 0a1.125 1.125 0 001.125 1.125h13.5A1.125 1.125 0 0018.75 18.75m-16.5 0v.25A2.25 2.25 0 004.5 21h15a2.25 2.25 0 002.25-2.25V18.75m-18 0h18"
    />
  </svg>
);

export default CashIcon;
