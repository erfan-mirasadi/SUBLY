"use client";
import { FaTelegramPlane } from "react-icons/fa";
import Button from "./Button";
import { countInterest } from "@/src/lib/interest";
import { contact } from "@/src/lib/site";

export default function TelegramButton({ message, slug, children }) {
  return (
    <Button
      href={contact.telegram(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => countInterest("order_start", slug)}
    >
      <FaTelegramPlane aria-hidden /> {children}
    </Button>
  );
}
