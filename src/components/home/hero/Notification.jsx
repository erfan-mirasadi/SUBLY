import Image from "next/image";
import Link from "next/link";

const Notification = ({ className, title, text, image, href }) => (
  <Link
    href={href}
    className={`items-center gap-5 rounded-2xl border border-white/10 bg-[#474060]/40 p-4 pr-6 backdrop-blur ${className}`}
  >
    <Image src={image} width={62} height={62} alt="" className="rounded-xl" />
    <div className="flex-1">
      <p className="mb-1 text-base font-semibold text-amber-50">{title}</p>
      <p className="text-sm text-[#C4B5FD]">{text}</p>
    </div>
  </Link>
);

export default Notification;
