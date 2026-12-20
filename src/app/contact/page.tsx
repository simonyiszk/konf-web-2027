import { redirect } from "next/navigation";

import { LocationTile } from "@/components/tiles/location-tile";
import { OrganiserTile } from "@/components/tiles/organizer-tile";
import { getIndexData } from "@/models/get-index-data";

export default function Contact() {
  const data = getIndexData();
  if (!data) {
    redirect("/error");
  }
  const sortedOrganizers = [...data.organisers].sort(
    (a, b) => a.priority - b.priority
  );

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#C3E3E1] -mt-[112px] pt-[124px] md:-mt-[116px] md:pt-[140px]">
      {/* Grid pattern overlay fading out downwards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[url('/img/grid-pattern.png')] bg-repeat bg-[length:520px_auto] md:bg-[length:960px_auto] opacity-90 [mask-image:linear-gradient(to_bottom,black_0%,transparent_100%)]"
      />

      <div className="relative z-10 flex flex-col px-4 sm:px-6 xl:px-0 container mx-auto text-[#243031] items-center">
        <h1 className="mb-12 sm:mb-16 mt-6 font-redaction20 italic text-5xl sm:text-6xl font-normal text-[#243031]">
          Kapcsolat
        </h1>

        <div className="flex flex-col w-full pb-16">
          <div className="flex flex-col md:grid md:grid-cols-2 gap-6 sm:gap-10">
            {sortedOrganizers.map((organiser) => (
              <OrganiserTile key={organiser.emailAddress} {...organiser} />
            ))}
            <LocationTile />
          </div>
        </div>
      </div>
    </div>
  );
}
