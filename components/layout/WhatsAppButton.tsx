import { FaWhatsapp } from "react-icons/fa";

import { siteConfig } from "@/config/site";

/** Floating WhatsApp shortcut: one tap from any page to start a conversation. */
export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello Shree Tech, I'd like to discuss a project.",
  );

  return (
    <a
      href={`https://wa.me/${siteConfig.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Shree Tech on WhatsApp"
      className="fixed bottom-5 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-900/20 transition-transform hover:scale-105 focus-visible:scale-105 sm:bottom-6 sm:right-6"
    >
      <FaWhatsapp className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}
