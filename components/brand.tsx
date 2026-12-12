import Link from "next/link";

type BrandProps = {
  variant?: "default" | "light";
};

export function Brand({ variant = "default" }: BrandProps) {
  return (
    <Link
      className={`brand${variant === "light" ? " brand-light" : ""}`}
      href="/"
      aria-label="Fortran Engineering home"
    >
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none">
          <rect x="2" y="2" width="44" height="44" rx="12" fill="#1A2725" />
          <path d="M17 34V14h19M17 23h15" stroke="#F8F6F0" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="36" cy="14" r="3" fill="#F0AD37" />
          <path d="M31 34h5" stroke="#F0AD37" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </span>
      <span className="brand-copy">
        <strong>fortran</strong>
        <small>ENGINEERING · ENERGY · SECURITY</small>
      </span>
    </Link>
  );
}
