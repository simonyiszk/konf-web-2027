"use client";

import clsx from "clsx";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

import { NavbarItems } from "@/components/navbar/navbar-items";

export function NavbarMobile() {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen((prev) => !prev);
  const close = () => setIsOpen(false);

  return (
    <nav
      aria-label="Mobil navigáció"
      className="w-full md:hidden sticky top-0 z-50"
    >
      <div
        id="mobile-nav-container"
        className={clsx(
          "w-full transition-colors duration-200",
          isOpen
            ? "px-4 pt-3 pb-14 bg-[linear-gradient(to_bottom,#C3E3E1_0%,#C3E3E1_84%,rgba(195,227,225,0)_100%)]"
            : "px-4 pt-3 pb-7 bg-[linear-gradient(to_bottom,#C3E3E1_0%,#C3E3E1_56%,rgba(195,227,225,0)_100%)]"
        )}
      >
        {/* Top Row: Logo & Menu/Close Button */}
        <div className="w-full flex items-center justify-between gap-4">
          <Link
            href="/"
            onClick={close}
            aria-label="Simonyi Konferencia főoldal"
            className="group inline-flex items-center relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#243031] focus-visible:rounded-sm"
          >
            <Image
              src="/img/konf-logo-2027.png"
              alt="Simonyi Konferencia"
              width={1024}
              height={356}
              priority
              className="h-14 w-auto object-contain transition-opacity duration-150 group-hover:opacity-0 group-active:opacity-0 group-focus-visible:opacity-0"
              style={{ filter: "url(#konf-sticker-white)" }}
            />
            <Image
              src="/img/konf-logo-2027-dark.png"
              alt=""
              aria-hidden="true"
              width={783}
              height={258}
              priority
              className="h-14 w-auto object-contain absolute inset-0 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-active:opacity-100 group-focus-visible:opacity-100 pointer-events-none"
            />
          </Link>

          <button
            type="button"
            onClick={toggle}
            aria-label={isOpen ? "Menü bezárása" : "Menü megnyitása"}
            aria-expanded={isOpen}
            className="p-1 shrink-0 text-[#243031] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#243031] focus-visible:rounded-sm"
            style={{ filter: "url(#konf-sticker-white-sm)" }}
          >
            {isOpen ? (
              <X className="w-10 h-10" strokeWidth={3} />
            ) : (
              <Menu className="w-10 h-10" strokeWidth={3} />
            )}
          </button>
        </div>

        {/* Opened Menu Content */}
        {isOpen && (
          <div className="mt-4 px-1">
            <p className="font-redaction text-[20px] leading-none text-[#243031] [paint-order:stroke_fill] [-webkit-text-stroke:5px_#FFFFFF] select-none">
              <span className="italic">2027</span>{" "}
              <span className="font-bold">Április</span> <span>06</span>
            </p>
            <NavbarItems mobile onLinkClick={close} />
          </div>
        )}
      </div>

      {/* Closed State Date Below Bar */}
      {!isOpen && (
        <div className="px-4 -mt-3 pointer-events-none select-none">
          <p className="font-redaction text-[20px] leading-none text-[#243031] [paint-order:stroke_fill] [-webkit-text-stroke:4px_#FFFFFF]">
            <span className="italic">2027</span>{" "}
            <span className="font-bold">Április</span> <span>06</span>
          </p>
        </div>
      )}
    </nav>
  );
}
