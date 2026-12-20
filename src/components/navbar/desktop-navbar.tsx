"use client";

import Link from "next/link";
import Image from "next/image";
import { NavbarItems } from "@/components/navbar/navbar-items";

export function DesktopNavbar() {
  return (
    <nav
      aria-label="Fő navigáció"
      className="w-full hidden md:block sticky top-0 z-50"
    >
      <div
        id="desktop-nav-container"
        className="w-full grid grid-cols-[1fr_auto_1fr] items-center px-6 lg:px-10 pt-3 pb-7 bg-[linear-gradient(to_bottom,#C3E3E1_0%,#C3E3E1_58%,rgba(195,227,225,0)_100%)]"
      >
        {/* Left: Logo Link */}
        <div className="flex items-center justify-start">
          <Link
            href="/"
            aria-label="Simonyi Konferencia főoldal"
            className="group inline-flex items-center relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#243031] focus-visible:rounded-sm"
          >
            <Image
              src="/img/konf-logo-2027.png"
              alt="Simonyi Konferencia"
              width={1024}
              height={356}
              priority
              className="h-12 lg:h-14 w-auto object-contain transition-opacity duration-150 group-hover:opacity-0 group-active:opacity-0 group-focus-visible:opacity-0"
              style={{ filter: "url(#konf-sticker-white)" }}
            />
            <Image
              src="/img/konf-logo-2027-dark.png"
              alt=""
              aria-hidden="true"
              width={783}
              height={258}
              priority
              className="h-12 lg:h-14 w-auto object-contain absolute inset-0 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-active:opacity-100 group-focus-visible:opacity-100 pointer-events-none"
            />
          </Link>
        </div>

        {/* Center: Date */}
        <div className="flex items-center justify-center">
          <Image
            src="/img/konf-date-2027.png"
            alt="2027 Április 06"
            width={1024}
            height={703}
            priority
            className="h-14 lg:h-16 w-auto object-contain select-none"
            style={{ filter: "url(#konf-sticker-white-sm)" }}
          />
        </div>

        {/* Right: Navigation Links */}
        <div className="flex items-center justify-end">
          <NavbarItems />
        </div>
      </div>
    </nav>
  );
}
