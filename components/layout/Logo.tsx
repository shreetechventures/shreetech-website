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
        alt="Shree Tech Softwares Pvt. Ltd."
        width={96}
        height={60}
        priority
        className="h-14 w-auto object-contain lg:h-16"
      />
    </Link>
  );
}