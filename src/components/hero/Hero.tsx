import CountdownTileImplementation from "@/components/tiles/countdown-tile/countdown-implementation";

export default function Hero() {
  return (
    <section className="relative w-full overflow-x-clip bg-[#C3E3E1] -mt-[112px] pt-[136px] md:-mt-[116px] md:pt-[156px] pb-10 md:pb-16">
      {/* Grid pattern overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('/img/grid-pattern.png')] bg-repeat bg-[length:520px_auto] md:bg-[length:960px_auto] opacity-95"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-3 sm:px-6 lg:px-10 gap-8 md:gap-12 lg:gap-14">
        <CountdownTileImplementation />

        {/* Tagline: Tapasztalat & innováció */}
        <div className="w-full max-w-5xl select-none pt-1 md:pt-2 translate-y-10 md:translate-y-4">
          <div className="flex flex-col items-start w-full">
            <h1 className="font-redaction font-normal text-[#243031] text-[52px] sm:text-[68px] md:text-[84px] lg:text-[104px] leading-[0.92] tracking-tight">
              Tapasztalat
            </h1>
            <div className="flex items-baseline self-end sm:self-center md:self-end md:mr-2 lg:mr-6 mt-3 sm:mt-1 md:-mt-8 gap-3 sm:gap-4">
              <span
                className="font-redaction italic font-bold text-[#243031] text-[52px] sm:text-[66px] md:text-[84px] lg:text-[104px] leading-none px-1"
                style={{ filter: "url(#konf-sticker-white-lg)" }}
              >
                &amp;
              </span>
              <span className="font-redaction35 italic font-normal text-[#243031] text-[52px] sm:text-[66px] md:text-[84px] lg:text-[104px] leading-none [paint-order:stroke_fill] [-webkit-text-stroke:16px_#FFFFFF] md:[-webkit-text-stroke:22px_#FFFFFF] px-1">
                innováció
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
