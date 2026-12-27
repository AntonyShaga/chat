import type { SVGProps } from 'react';

export function HashIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 9h16" />
      <path d="M4 15h16" />
      <path d="m10 3-4 18" />
      <path d="m18 3-4 18" />
    </svg>
  );
}
