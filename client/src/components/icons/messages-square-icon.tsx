import type { SVGProps } from 'react';

export function MessagesSquareIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M14 9a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-4h6a2 2 0 0 0 2-2Z" />
      <path d="M18 14l4 4V6a2 2 0 0 0-2-2H9" />
    </svg>
  );
}
