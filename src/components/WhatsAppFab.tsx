import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/data";

export default function WhatsAppFab() {
  return (
    <a
      href={whatsappLink(
        "Hello! This is a demo inquiry for custom tags, labels, or stickers."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Us"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1FB959] sm:h-auto sm:w-auto sm:px-5 sm:py-3"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden text-sm font-semibold tracking-wide sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
