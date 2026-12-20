"use client";

import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";

import Image from "next/image";
import clsx from "clsx";
import { useMemo, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";

import { PrevConfData } from "@/models/models";

import NextJsImage from "../next-js-image";
import { Carousel, CarouselItem } from "./carousel";

type Props = {
  data: PrevConfData;
};

export function ImageCarouselSection({
  data: { conferences, sectionTitle },
}: Props) {
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const sortedConferences = useMemo(
    () => [...conferences].sort((a, b) => b.priority - a.priority),
    [conferences]
  );

  const handleCardClick = (i: number) => {
    setSelectedIndex(i);
    setLightboxIndex(i);
  };

  return (
    <section className="w-full bg-[#243031] py-14 sm:py-20 text-[#C3E3E1]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-3 sm:px-6 lg:px-8">
        <h2 className="mb-8 px-4 text-center font-redaction20 italic text-3xl sm:text-4xl lg:text-[44px] font-normal text-[#C3E3E1]">
          {sectionTitle}
        </h2>

        <div className="w-full">
          <Carousel
            items={sortedConferences}
            renderItem={({ item, isSnapPoint, index: i }) => {
              const isSelected = selectedIndex === i;
              const isItalicYear = i % 2 === 1;

              return (
                <CarouselItem
                  key={item.priority}
                  isSnapPoint={isSnapPoint}
                  className="w-full sm:w-[calc((100%-0.75rem)/2)] md:w-[calc((100%-2*1.25rem)/3)] lg:w-[calc((100%-3*1.25rem)/4)]"
                >
                  <button
                    type="button"
                    onClick={() => handleCardClick(i)}
                    className="group flex w-full flex-col items-center justify-center text-center focus-visible:outline-none cursor-pointer"
                  >
                    <div
                      className={clsx(
                        "relative overflow-hidden rounded-[24px] transition-all duration-150",
                        "w-full aspect-[16/10]",
                        isSelected
                          ? "ring-[8px] ring-[#C3E3E1]"
                          : "ring-0 group-hover:ring-[6px] group-hover:ring-[#C3E3E1]/80 group-active:ring-[8px] group-active:ring-[#C3E3E1] group-focus-visible:ring-[6px] group-focus-visible:ring-[#C3E3E1]"
                      )}
                    >
                      <Image
                        src={item.imageUrls[0] || "/img/nintendo.png"}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 768px) 46vw, (max-width: 1024px) 31vw, 23vw"
                        className="object-cover"
                      />
                    </div>

                    <span
                      className={clsx(
                        "mt-5 inline-block px-2 font-redaction20 text-2xl sm:text-[32px] font-bold leading-tight text-[#243031] transition-colors duration-150 [paint-order:stroke_fill]",
                        isItalicYear && "italic",
                        isSelected
                          ? "[-webkit-text-stroke:12px_#C3E3E1]"
                          : "[-webkit-text-stroke:12px_#FFFFFF] group-hover:[-webkit-text-stroke-color:#C3E3E1] group-active:[-webkit-text-stroke-color:#C3E3E1]"
                      )}
                    >
                      {item.priority}
                    </span>

                    <span
                      className={clsx(
                        "mt-2 font-redaction text-sm sm:text-base transition-colors duration-150",
                        isSelected
                          ? "text-[#C3E3E1]"
                          : "text-white group-hover:text-[#C3E3E1]"
                      )}
                    >
                      {item.title}
                    </span>
                  </button>
                </CarouselItem>
              );
            }}
          />
        </div>
      </div>

      <Lightbox
        open={lightboxIndex > -1}
        plugins={[Captions]}
        close={() => setLightboxIndex(-1)}
        slides={
          lightboxIndex > -1 && sortedConferences[lightboxIndex]
            ? sortedConferences[lightboxIndex].imageUrls.map((src) => ({
                src,
                title: sortedConferences[lightboxIndex].title,
              }))
            : []
        }
        render={{ slide: NextJsImage }}
      />
    </section>
  );
}
