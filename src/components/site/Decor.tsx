import type { SVGProps } from "react";

/** Hand-drawn olive branch used as a quiet botanical accent. */
export function OliveBranch(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 60" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 42c40 6 84 2 122-12 22-8 44-16 70-18"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {[22, 48, 74, 100, 126, 152].map((x, i) => (
        <g key={x} opacity={0.9}>
          <ellipse
            cx={x}
            cy={i % 2 ? 30 - i : 50 - i}
            rx="11"
            ry="5"
            transform={`rotate(${i % 2 ? -28 : 24} ${x} ${i % 2 ? 30 - i : 50 - i})`}
            fill="currentColor"
            opacity="0.5"
          />
        </g>
      ))}
    </svg>
  );
}

/** Thin gold rule with a centred leaf mark. */
export function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="gold-divider max-w-28 flex-1" />
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold" fill="none">
        <path
          d="M12 3c5 3 7 6 7 9a7 7 0 1 1-14 0c0-3 2-6 7-9Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M12 7v12" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <span className="gold-divider max-w-28 flex-1" />
    </div>
  );
}

/** Soft organic blob used behind sections. */
export function OrganicShape({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M330 92c30 42 24 108-6 152s-86 66-140 58-102-46-110-98 30-108 82-136 144-18 174 24Z"
      />
    </svg>
  );
}
