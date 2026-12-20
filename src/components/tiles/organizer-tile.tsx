import { Organiser } from "@/models/models";

import Image from "next/image";

type Props = Organiser;

export function OrganiserTile({ name, emailAddress, pictureUrl, rank }: Props) {
  return (
    <div className="rounded-[30px] overflow-hidden mx-8 lg:mx-20">
      <div className="flex flex-col h-full">
        <div className="size-full relative aspect-square">
          <Image
            src={pictureUrl}
            className="w-full aspect-square object-cover object-center"
            alt={name}
            fill
          />
        </div>
        <div className="pt-4 px-4 pb-8 flex flex-col h-full items-center gap-1 text-[#243031]">
          <h2 className="text-center font-redaction italic text-3xl sm:text-4xl font-normal text-[#243031] [paint-order:stroke_fill] [-webkit-text-stroke:8px_#FFFFFF] leading-tight">
            {name}
          </h2>
          <p className="text-center font-redaction text-xl sm:text-2xl text-[#243031] leading-snug">
            {rank}
          </p>
          <a
            href={`mailto:${emailAddress}`}
            className="text-center font-redaction text-sm sm:text-base text-[#243031] break-all mt-1 hover:underline"
          >
            {emailAddress}
          </a>
        </div>
      </div>
    </div>
  );
}
