import { ImageCarouselSection } from "@/components/image-carousel/image-carousel-section";
import { getIndexData } from "@/models/get-index-data";
import { redirect } from "next/navigation";
import Hero from "@/components/hero/Hero";

export default function Landing() {
  const data = getIndexData();
  if (!data) {
    redirect("/error");
  }

  return (
    <div className="flex-grow relative flex flex-col justify-center items-center w-full bg-[#243031]">
      <Hero />
      {data.previousConferences.conferences.length > 0 && (
        <ImageCarouselSection data={data.previousConferences} />
      )}
    </div>
  );
}
