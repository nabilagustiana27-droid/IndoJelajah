import React from 'react';

export function Logo({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M12 2L12 22" />
      <path d="M22 12L2 12" />
      <path d="M19.07 4.93L4.93 19.07" />
      <path d="M19.07 19.07L4.93 4.93" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
  );
}
