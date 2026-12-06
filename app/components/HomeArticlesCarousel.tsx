"use client";

import { Children, useRef, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

type HomeArticlesCarouselProps = {
  children: ReactNode;
  direction?: "rtl" | "ltr";
};

export default function HomeArticlesCarousel({
  children,
  direction = "rtl",
}: HomeArticlesCarouselProps) {

  const isArabic = direction === "rtl";

  const slides = Children.toArray(children);

  const autoplay = useRef(
    Autoplay({
      delay: 5000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,
      breakpoints: {
        "(prefers-reduced-motion: reduce)": {
          active: false,
        },
      },
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      direction,
      loop: slides.length > 3,
      slidesToScroll: 1,
      duration: 30,
      breakpoints: {
        "(max-width: 639px)": {
          active: false,
        },
        "(prefers-reduced-motion: reduce)": {
          duration: 0,
        },
      },
    },
    slides.length > 3 ? [autoplay.current] : []
  );

  const scrollPrev = () => {
    emblaApi?.scrollPrev();
  };

  const scrollNext = () => {
    emblaApi?.scrollNext();
  };

  const PrevIcon = isArabic
    ? ChevronRight
    : ChevronLeft;

  const NextIcon = isArabic
    ? ChevronLeft
    : ChevronRight;

  return (
    <div
      dir={direction}
      className="relative hidden min-w-0 sm:block"
    >

      {/* CAROUSEL VIEWPORT */}

      <div
        ref={emblaRef}
        className="overflow-hidden"
      >

        <div className="-ms-3 flex touch-pan-y lg:-ms-4 xl:-ms-5">

          {slides.map((slide, index) => (

            <div
              key={index}
              className="min-w-0 flex-[0_0_33.333333%] ps-3 lg:ps-4 xl:ps-5"
            >
              {slide}
            </div>

          ))}

        </div>

      </div>

      {/* CAROUSEL NAVIGATION */}

      {slides.length > 3 && (

        <div className="absolute -top-[54px] end-0 flex items-center gap-2">

          <button
            type="button"
            onClick={scrollPrev}
            aria-label={
              isArabic
                ? "المقال السابق"
                : "Previous article"
            }
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-[#10233f] transition hover:border-blue-300 hover:bg-blue-50"
          >
            <PrevIcon size={17} />
          </button>

          <button
            type="button"
            onClick={scrollNext}
            aria-label={
              isArabic
                ? "المقال التالي"
                : "Next article"
            }
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-[#10233f] transition hover:border-blue-300 hover:bg-blue-50"
          >
            <NextIcon size={17} />
          </button>

        </div>

      )}

    </div>
  );
}