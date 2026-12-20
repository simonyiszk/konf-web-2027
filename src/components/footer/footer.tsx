import Image from "next/image";
import Link from "next/link";

import { SocialButtons } from "./social-buttons";
import { SponsorSection } from "@/components/sponsors/sponsor-section";
import { Company } from "@/models/models";
import { getIndexData } from "@/models/get-index-data";

export function Footer() {
  // const sponsors = getIndexData()?.sponsors || { sectionTitle: "", companies: [] as Company[] };

  return (
    <>
      {/*
      <SponsorSection
        companies={sponsors.companies}
        sectionTitle={sponsors.sectionTitle}
      />
      */}
      <footer className="relative z-10 flex w-full flex-col gap-12 overflow-hidden bg-[#243031] px-6 sm:px-10 py-14 sm:py-16 text-[#C3E3E1]">
      {/* Top Section */}
      <section className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-10 md:flex-row">
        <div className="flex w-full flex-col items-start gap-4 md:max-w-lg">
          <Link
            href="/"
            aria-label="Simonyi Konferencia főoldal"
            className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C3E3E1] focus-visible:rounded-sm"
          >
            <Image
              src="/img/konf-logo-2027-footer.png"
              alt="Simonyi Konferencia"
              width={783}
              height={258}
              className="h-14 sm:h-16 w-auto object-contain"
            />
          </Link>

          <p className="text-left font-redaction text-[18px] sm:text-[20px] leading-[1.35] text-[#C3E3E1]">
            Magyarország legnagyobb egyetemi hallgatók által szervezett{" "}
            <br className="hidden sm:inline" />
            éves technológiai konferenciája.
          </p>

          <div className="mt-1 flex justify-start">
            <SocialButtons />
          </div>
        </div>

        <nav
          aria-label="Lábléc navigáció"
          className="flex flex-col items-end justify-start gap-3 text-right"
        >
          <Link
            href="/contact"
            className="font-redaction text-[20px] sm:text-[22px] leading-none text-[#243031] [paint-order:stroke_fill] [-webkit-text-stroke:7px_#FFFFFF] transition-colors duration-150 hover:[-webkit-text-stroke-color:#C3E3E1] active:[-webkit-text-stroke-color:#C3E3E1] focus-visible:outline-none focus-visible:[-webkit-text-stroke-color:#C3E3E1]"
          >
            Kapcsolat
          </Link>
          {/*<a
            href="https://simonyi.bme.hu"
            target="_blank"
            rel="noopener noreferrer"
            className="font-redaction text-[20px] sm:text-[22px] leading-none text-[#243031] [paint-order:stroke_fill] [-webkit-text-stroke:7px_#FFFFFF] transition-colors duration-150 hover:[-webkit-text-stroke-color:#C3E3E1] active:[-webkit-text-stroke-color:#C3E3E1] focus-visible:outline-none focus-visible:[-webkit-text-stroke-color:#C3E3E1]"
          >
            Simonyi Károly Szakkollégium
          </a>*/}
        </nav>
      </section>

      {/* Bottom Partner Logos */}
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 place-items-center gap-8 sm:gap-10 md:flex md:flex-row md:items-center md:justify-around">
        <a
          href="https://kir-dev.hu"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-opacity duration-150 hover:opacity-80"
        >
          <Image
            src="/img/kirdev-inline.svg"
            alt="Kir-Dev"
            width={180}
            height={38}
            className="h-7 sm:h-8 w-auto"
          />
        </a>
        <a
          href="https://schdesign.hu"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-opacity duration-150 hover:opacity-80"
        >
          <Image
            src="/img/schdesign.svg"
            alt="schdesign"
            width={180}
            height={54}
            className="h-9 sm:h-10 w-auto"
          />
        </a>
        <a
          href="https://vik.bme.hu"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-opacity duration-150 hover:opacity-80"
        >
          <Image
            src="/img/vik.svg"
            alt="BME VIK"
            width={160}
            height={48}
            className="h-10 sm:h-11 w-auto"
          />
        </a>
        <a
          href="https://simonyi.bme.hu"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-opacity duration-150 hover:opacity-80"
        >
          <Image
            src="/img/simonyi.svg"
            alt="Simonyi Károly Szakkollégium"
            width={160}
            height={34}
            className="h-7 sm:h-8 w-auto"
          />
        </a>
      </div>
      </footer>
    </>
  );
}
