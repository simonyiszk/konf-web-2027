"use client";

import {differenceInSeconds}from "date-fns";
import { useEffect, useMemo, useState } from "react";
import {SlArrowRight} from "react-icons/sl";
import Link from "next/link";
import clsx from "clsx";

export default function CountdownTileImplementation() {
  const target = useMemo(() => new Date("2027-04-06T10:00:00+02:00"), []);
  const [duration, setDuration] = useState<number>(0);

  useEffect(() => {
    const update = () => {
      const diff = differenceInSeconds(target, new Date());
      setDuration(diff > 0 ? diff : 0);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [target]);

  const days = Math.floor(duration / (60 * 60 * 24));
  const hours = Math.floor(duration / (60 * 60)) % 24;
  const minutes = Math.floor(duration / 60) % 60;
  const seconds = duration % 60;

  const items = [
    {
      value: String(days).padStart(2, "0"),
      label: "nap",
      fontClass: "font-redaction font-normal",
      strokeClass: "[paint-order:stroke_fill] [-webkit-text-stroke:24px_#FFFFFF] md:[-webkit-text-stroke:28px_#FFFFFF]",
      useRoundFilter: false,
    },
    {
      value: String(hours).padStart(2, "0"),
      label: "óra",
      fontClass: "font-redaction font-normal",
      strokeClass: "",
      useRoundFilter: true,
    },
    {
      value: String(minutes).padStart(2, "0"),
      label: "perc",
      fontClass: "font-redaction35 italic font-normal",
      strokeClass: "[paint-order:stroke_fill] [-webkit-text-stroke:24px_#FFFFFF] md:[-webkit-text-stroke:28px_#FFFFFF]",
      useRoundFilter: false,
    },
    {
      value: String(seconds).padStart(2, "0"),
      label: "másodperc",
      fontClass: "font-redaction35 font-normal",
      strokeClass: "[paint-order:stroke_fill] [-webkit-text-stroke:24px_#FFFFFF] md:[-webkit-text-stroke:28px_#FFFFFF]",
      useRoundFilter: false,
    },
  ];

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-5 sm:gap-7 md:gap-8 lg:gap-12 w-full">
      {items.map(({ value, label, fontClass, strokeClass, useRoundFilter }) => (
        <div
          key={label}
          className="flex flex-col items-center justify-center select-none"
        >
          <span
            className={clsx(
              "text-[#243031] leading-[0.9] tabular-nums tracking-tight text-[82px] sm:text-[96px] md:text-[84px] lg:text-[112px] xl:text-[128px] px-2",
              fontClass,
              strokeClass
            )}
            style={
              useRoundFilter
                ? { filter: "url(#konf-sticker-white-lg)" }
                : undefined
            }
          >
            {value}
          </span>
          <span className="mt-3 font-redaction font-normal text-[#243031] text-lg sm:text-xl lg:text-2xl leading-tight">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
