import { useEffect, useRef, useState } from "react";
import carouselSlides from "../data/carouselSlides";

const HeroCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const timeoutRef = useRef(null);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % carouselSlides.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? carouselSlides.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    timeoutRef.current = setTimeout(nextSlide, 6000);
    return () => clearTimeout(timeoutRef.current);
  }, [activeIndex]);

  return (
    <section
      id="home"
      className="relative h-[80vh] overflow-hidden rounded-3xl bg-slate-900/80 shadow-soft"
    >
      {/* Slides */}
      <div className="relative h-full w-full">
        {carouselSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              loading="eager"
              className="h-full w-full object-cover"
            />

            {/* Dark overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/60 to-transparent" />

            {/* Text overlay */}
            <div className="absolute inset-0 flex flex-col items-start justify-center px-5 py-10 sm:px-10 lg:px-16">
              <span className="mb-4 inline-flex items-center rounded-full bg-primary/20 px-3 py-1 text-slate-50 text-xs font-semibold uppercase tracking-wide text-primary">
                Skyline Builders
              </span>

              <h1 className="max-w-[42rem] pr-4 text-2xl font-extrabold leading-tight text-slate-50 sm:text-4xl lg:text-5xl">
                {slide.title}
              </h1>

              <p className="mt-4 max-w-[42rem] pr-4 text-sm text-slate-200 sm:text-base">
                {slide.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-primary-dark"
                >
                  View Our Projects
                </a>

                <a
                  href="#contact"
                  className="rounded-full border border-slate-300/70 bg-slate-950/40 px-5 py-2.5 text-sm font-semibold text-slate-50 transition hover:border-primary hover:text-primary"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-3 sm:px-6">
        <button
          onClick={prevSlide}
          className="pointer-events-auto rounded-full bg-slate-950/70 p-2 text-slate-100 shadow-soft transition hover:bg-primary hover:text-white"
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          className="pointer-events-auto rounded-full bg-slate-950/70 p-2 text-slate-100 shadow-soft transition hover:bg-primary hover:text-white"
          aria-label="Next slide"
        >
          ›
        </button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {carouselSlides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setActiveIndex(index)}
            className={`h-2.5 rounded-full transition-all ${
              index === activeIndex
                ? "w-6 bg-primary"
                : "w-2 bg-slate-400/70 hover:bg-slate-200"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
