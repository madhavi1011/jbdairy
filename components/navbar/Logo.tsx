import Link from "next/link";
import Image from "next/image";

export function Logo({ scrolled, compact = false }: { scrolled: boolean; compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group flex shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
      aria-label="Jay Bhavani Dairy — Home"
    >
      <span
        className={`relative flex items-center justify-center overflow-hidden rounded-full shadow-md shadow-accent-primary/30 transition-transform duration-300 group-hover:scale-105 ${
          compact ? "h-8 w-8" : "h-10 w-10"
        }`}
      >
        <Image
          src="/logo.png"
          alt="Jay Bhavani Dairy Logo"
          width={40}
          height={40}
          className="h-full w-full rounded-full object-cover"
        />
      </span>
      <span
        className={`font-heading font-semibold tracking-tight text-text-primary transition-colors duration-300 whitespace-nowrap ${
          compact ? "text-base sm:text-lg" : "text-lg sm:text-2xl"
        }`}
      >
        Jay Bhavani Dairy
      </span>
    </Link>
  );
}
