import { cn } from "@/lib/utils";

interface BrandMarkProps {
  /** Unique suffix for the SVG gradient id (header/footer appear on the same page). */
  id: string;
  className?: string;
}

export function BrandMark({ id, className }: BrandMarkProps) {
  const gradientId = `brand-mark-${id}`;

  return (
    <svg
      className={cn(
        "size-[42px] shrink-0 drop-shadow-[0_4px_10px_rgba(5,150,105,0.3)]",
        className,
      )}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Cuba Yerdys Tour"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#059669" />
          <stop offset="1" stopColor="#064e3b" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill={`url(#${gradientId})`} />
      <g fill="#fdf8f0">
        <path d="M32 52c-.9 0-1.6-.7-1.6-1.6V33.5c0-.9.7-1.6 1.6-1.6s1.6.7 1.6 1.6v16.9c0 .9-.7 1.6-1.6 1.6z" />
        <path d="M32.7 32.9c-1.2-1.2-1.1-3.1.2-4.2 2.6-2.3 5.8-3.1 9.2-2.3-2.9.8-5.4 2.4-7.4 4.7-.5.6-1.4.6-2-.2z" />
        <path d="M31.3 31.2c1.4-1 .7-3-.7-3.7-2.9-1.4-6.2-1.3-9.1.3 2.8-.2 5.4.7 7.7 2.5.7.5 1.5.5 2.1.9z" />
        <path d="M32.6 29.3c-1.5-.7-1.6-2.7-.3-3.6 2.6-1.8 5.9-2.2 9-1-3 .1-5.7 1.2-7.9 3.2-.6.5-1.3.7-1.8 1.4z" />
        <path d="M31.4 28.3c1.6-.4 2.2-2.3 1.1-3.5-2.2-2.4-5.4-3.4-8.7-2.8 2.9.9 5.2 2.6 6.9 4.9.4.6 1 .9 1.3 1.4z" />
        <path d="M33.8 27.1c-1.7 0-2.7-1.7-2-3.2 1.5-3 4.3-5 7.8-5.4-2.6 1.6-4.5 3.9-5.6 6.7-.2.7-1.1 1.9-1.6 1.9z" />
        <circle cx="32" cy="50" r="2" fill="#fbbf24" />
      </g>
    </svg>
  );
}
