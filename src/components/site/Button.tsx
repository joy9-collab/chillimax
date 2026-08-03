import { useCallback, type AnchorHTMLAttributes, type MouseEvent } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "outline";
};

/** Anchor styled as a site button, with a subtle ripple micro-interaction. */
export function RippleLink({ variant = "primary", className = "", children, ...rest }: Props) {
  const onClick = useCallback(
    (e: MouseEvent<HTMLAnchorElement>) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const span = document.createElement("span");
      const size = Math.max(rect.width, rect.height);
      span.className = "ripple-layer";
      span.style.width = span.style.height = `${size}px`;
      span.style.left = `${e.clientX - rect.left - size / 2}px`;
      span.style.top = `${e.clientY - rect.top - size / 2}px`;
      el.appendChild(span);
      window.setTimeout(() => span.remove(), 700);
      rest.onClick?.(e);
    },
    [rest],
  );

  return (
    <a
      {...rest}
      onClick={onClick}
      className={`btn-base ${variant === "primary" ? "btn-primary" : "btn-outline"} ${className}`}
    >
      {children}
    </a>
  );
}
