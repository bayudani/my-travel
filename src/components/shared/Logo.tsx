import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="14" cy="14" r="14" className="fill-navy" />
        <path d="M8 20L14 7L20 20H8Z" className="file-navy" />
        <path d="M14 9L19 19H9L14 9Z" className="fill-cream" />
      </svg>
      <span className="font-display text-xl font-semibold text-navy">MyTravel</span>
    </Link>
  );
}
