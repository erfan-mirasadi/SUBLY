"use client";
import { FaTelegramPlane } from "react-icons/fa";
import { contact } from "@/src/lib/site";
import { countInterest } from "@/src/lib/interest";

export default function TelegramLink({ message, slug }) {
  return (
    <a
      href={contact.telegram(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => countInterest("telegram_click", slug)}
      className="flex h-11 items-center justify-center gap-2 rounded-md border border-white/15 bg-white/5 font-vazirmatn text-sm text-white transition-colors hover:bg-white/10"
    >
      <FaTelegramPlane aria-hidden /> پیام در تلگرام
    </a>
  );
}
