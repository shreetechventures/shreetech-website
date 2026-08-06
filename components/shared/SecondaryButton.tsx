import Link from "next/link";

interface SecondaryButtonProps {
  href: string;
  children: React.ReactNode;
}

export default function SecondaryButton({
  href,
  children,
}: SecondaryButtonProps) {
  return (
    <Link
      href={href}
      className="
        inline-flex
        items-center
        justify-center
        rounded-2xl
        border
        border-slate-300
        bg-white
        px-8
        py-4
        text-base
        font-semibold
        text-slate-700
        transition-all
        duration-300
        hover:border-[var(--primary)]
        hover:text-[var(--primary)]
      "
    >
      {children}
    </Link>
  );
}