import Link from "next/link";
import { FaRegEnvelope, FaInstagram, FaFacebookF } from "react-icons/fa";

export function SocialButtons() {
  return (
    <div className="flex items-center justify-start gap-5 sm:gap-6">
      <Link
        href="mailto:konferencia@simonyi.bme.hu"
        aria-label="E-mail küldése"
        className="flex h-12 w-12 items-center justify-center text-[32px] text-[#243031] transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C3E3E1] focus-visible:rounded-sm"
        style={{ filter: "url(#konf-social-outline)" }}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaRegEnvelope />
      </Link>
      <Link
        href="https://www.instagram.com/simonyikonf"
        aria-label="Instagram"
        className="flex h-12 w-12 items-center justify-center text-[32px] text-[#243031] transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C3E3E1] focus-visible:rounded-sm"
        style={{ filter: "url(#konf-social-outline)" }}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaInstagram />
      </Link>
      <Link
        href="https://www.facebook.com/events/1148183997211576"
        aria-label="Facebook"
        className="flex h-12 w-12 items-center justify-center text-[30px] text-[#243031] transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C3E3E1] focus-visible:rounded-sm"
        style={{ filter: "url(#konf-social-outline)" }}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaFacebookF />
      </Link>
    </div>
  );
}
