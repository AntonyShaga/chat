import type { SVGProps } from 'react';

type ArrowDirection =
  | 'right'
  | 'left'
  | 'up'
  | 'down'
  | 'up-right'
  | 'up-left'
  | 'down-right'
  | 'down-left';

type ArrowIconProps = SVGProps<SVGSVGElement> & {
  direction?: ArrowDirection;
};

const rotations: Record<ArrowDirection, number> = {
  right: 0,
  left: 180,
  up: -90,
  down: 90,
  'up-right': -45,
  'up-left': -135,
  'down-right': 45,
  'down-left': 135,
};

export function ArrowIcon({ direction = 'right', ...props }: ArrowIconProps) {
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
      <g transform={`rotate(${rotations[direction]} 12 12)`}>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </g>
    </svg>
  );
}
