import { BRAND } from "@/lib/data";
import { Whatsapp } from "./icons";

export default function StickyWhats() {
  return (
    <a
      href={BRAND.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-30 h-14 w-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-2xl pulse-ring hover:scale-105 transition"
    >
      <Whatsapp className="text-2xl" />
      <span className="sr-only">Falar pelo WhatsApp</span>
    </a>
  );
}
