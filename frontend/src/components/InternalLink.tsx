import Link from "next/link";

interface InternalLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export default function InternalLink({ href, children, className = "" }: InternalLinkProps) {
  return (
    <Link
      href={href}
      className={`font-semibold text-(--brand-accent-text) underline decoration-[#0175ED]/35 underline-offset-[3px] transition-colors hover:text-[#0175ED] hover:decoration-[#0175ED] ${className}`}
    >
      {children}
    </Link>
  );
}
