"use client";
import { FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import { contact } from "@/src/lib/site";
import { countInterest } from "@/src/lib/interest";

const channels = [
  { label: "تلگرام", event: "telegram_click", icon: FaTelegramPlane, href: contact.telegram },
  { label: "واتساپ", event: "whatsapp_click", icon: FaWhatsapp, href: contact.whatsapp },
];

export default function ContactLinks({ message, slug }) {
  return (
    <div className="grid grid-cols-2 gap-2 font-vazirmatn">
      {channels.map(({ label, event, icon: Icon, href }) => (
        <a
          key={event}
          href={href(message)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => countInterest(event, slug)}
          className="flex h-11 items-center justify-center gap-2 rounded-md border border-white/15 bg-white/5 text-sm text-white transition-colors hover:bg-white/10"
        >
          <Icon aria-hidden /> {label}
        </a>
      ))}
    </div>
  );
}
