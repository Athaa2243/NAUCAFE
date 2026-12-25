import React from 'react';

export function CroissantMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.6 13.11 5.79 9.5a2 2 0 0 1 2.75-1.15l1.46.73a2 2 0 0 0 1.79 0l1.46-.73a2 2 0 0 1 2.75 1.15l1.19 3.61a2 2 0 0 1-.87 2.34l-1.57.94a5.5 5.5 0 0 1-5.5 0l-1.57-.94a2 2 0 0 1-.87-2.34Z" />
      <path d="M8.5 9.2 10 15.5" />
      <path d="M15.5 9.2 14 15.5" />
      <path d="M4.5 14.5c-1.1.3-2 1.2-2 2.2 0 1.1.9 1.8 2 1.8.8 0 1.5-.4 1.9-1" />
      <path d="M19.5 14.5c1.1.3 2 1.2 2 2.2 0 1.1-.9 1.8-2 1.8-.8 0-1.5-.4-1.9-1" />
    </svg>
  );
}

export function SmallCroissantBadge({ className = 'w-3 h-3' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.6 13.11 5.79 9.5a2 2 0 0 1 2.75-1.15l1.46.73a2 2 0 0 0 1.79 0l1.46-.73a2 2 0 0 1 2.75 1.15l1.19 3.61a2 2 0 0 1-.87 2.34l-1.57.94a5.5 5.5 0 0 1-5.5 0l-1.57-.94a2 2 0 0 1-.87-2.34Z" />
    </svg>
  );
}
