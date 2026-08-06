import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="Shree Tech Home"
      className="flex items-center"
    >
      <Image
        src="/images/logo.png"
        alt="Shree Tech Pvt. Ltd."
        width={180}
        height={60}
        priority
        className="h-12 w-auto object-contain lg:h-14"
      />
    </Link>
  );
}