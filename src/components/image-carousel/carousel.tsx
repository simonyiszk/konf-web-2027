import React, { CSSProperties } from "react";
import { useSnapCarousel } from "react-snap-carousel";

const styles = {
  item: {
    flexShrink: 0,
  },
  itemSnapPoint: {
    scrollSnapAlign: "center",
  },
} satisfies Record<string, CSSProperties>;

interface CarouselProps<T> {
  readonly items: T[];
  readonly renderItem: (
    props: CarouselRenderItemProps<T>
  ) => React.ReactElement<CarouselItemProps>;
}

interface CarouselRenderItemProps<T> {
  readonly item: T;
  readonly isSnapPoint: boolean;
  readonly index: number;
}

export const Carousel = <T,>({ items, renderItem }: CarouselProps<T>) => {
  const { scrollRef, snapPointIndexes } = useSnapCarousel();

  return (
    <div className="w-full">
      <ul
        className="flex w-full gap-3 md:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth px-4 md:px-2 py-4 pb-6 [scrollbar-width:thin] [scrollbar-color:#C3E3E1_transparent]"
        ref={scrollRef}
      >
        {items.map((item, i) =>
          renderItem({
            item,
            isSnapPoint: snapPointIndexes.has(i),
            index: i,
          })
        )}
      </ul>
    </div>
  );
};

interface CarouselItemProps {
  readonly isSnapPoint: boolean;
  readonly className?: string;
  readonly children?: React.ReactNode;
}

export const CarouselItem = ({
  isSnapPoint,
  className = "",
  children,
}: CarouselItemProps) => (
  <li
    className={className}
    style={{
      ...styles.item,
      ...(isSnapPoint ? styles.itemSnapPoint : {}),
    }}
  >
    {children}
  </li>
);
