import { useEffect, useRef, useState } from "react";
import { animate, createScope, onScroll, splitText, stagger } from "animejs";
import { MOVIES, OFF_THE_CLOCK } from "../data/offTheClock";
import VinylPlayer from "../components/VinylPlayer";
import ScrollStack, { ScrollStackItem } from "../components/ScrollStack";

function getPrefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false)
  );
}

export default function OffTheClock() {
  const rootRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(getPrefersReducedMotion);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return undefined;
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!rootRef.current) return undefined;

    const scope = createScope({
      root: rootRef.current,
      mediaQueries: {
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
    }).add((self) => {
      const titleEl = rootRef.current?.querySelector("[data-otc-title]");
      const subtitleEl = rootRef.current?.querySelector("[data-otc-subtitle]");

      if (self.matches.reduceMotion) {
        if (titleEl) {
          animate(titleEl, {
            opacity: [0, 1],
            duration: 350,
            ease: "out(2)",
            autoplay: onScroll({
              target: rootRef.current,
              enter: "bottom top+=120",
            }),
          });
        }
        return;
      }

      if (titleEl) {
        const split = splitText(titleEl, {
          words: { wrap: "clip" },
          chars: true,
        });
        animate(split.chars, {
          y: ["100%", "0%"],
          opacity: [0, 1],
          duration: 500,
          delay: stagger(28),
          ease: "out(4)",
          autoplay: onScroll({
            target: rootRef.current,
            enter: "bottom top+=120",
          }),
        });
      }

      if (subtitleEl) {
        animate(subtitleEl, {
          y: [16, 0],
          opacity: [0, 1],
          duration: 450,
          delay: 180,
          ease: "out(3)",
          autoplay: onScroll({
            target: rootRef.current,
            enter: "bottom top+=120",
          }),
        });
      }
    });

    return () => scope.revert();
  }, []);

  return (
    <section
      id="off-the-clock"
      ref={rootRef}
      className="bg-surface border-t-[3px] border-black nb-dots-bg py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <div className="section-tag">{OFF_THE_CLOCK.eyebrow}</div>
          <h2
            data-otc-title
            className="text-4xl sm:text-5xl md:text-6xl font-display tracking-tight uppercase text-black mb-2"
          >
            {OFF_THE_CLOCK.title}
          </h2>
          <p
            data-otc-subtitle
            className="text-sm sm:text-base font-medium text-neutral-800 max-w-xl"
          >
            {OFF_THE_CLOCK.subtitle}
          </p>
          <div className="w-full h-[3px] bg-black mt-4" />
        </div>

        {/* 1. MOVIES: React Bits ScrollStack */}
        <div className="max-w-3xl mx-auto mb-10">
          <ScrollStack
            useWindowScroll={true}
            smoothScroll={false}
            itemDistance={56}
            itemStackDistance={22}
            stackPosition="16%"
            itemScale={0.04}
            baseScale={0.86}
            dimAmount={0.12}
            holdDistance={120}
            className="w-full"
          >
            {MOVIES.map((movie) => (
              <ScrollStackItem
                key={movie.id}
                itemClassName="p-0 bg-transparent shadow-none"
              >
                <div
                  className="grid sm:grid-cols-12 overflow-hidden rounded-2xl border-[3px] border-black bg-white shadow-nb-lg"
                >
                  <div className="sm:col-span-5 h-56 sm:h-64 overflow-hidden border-b-[3px] sm:border-b-0 sm:border-r-[3px] border-black bg-black">
                    <img
                      src={movie.image}
                      alt={movie.title}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div
                    className="sm:col-span-7 flex flex-col justify-center p-6 sm:p-8"
                    style={{ backgroundColor: movie.backBg, color: movie.backText }}
                  >
                    <h3 className="font-display text-2xl sm:text-3xl uppercase leading-tight tracking-tight">
                      {movie.title}
                    </h3>
                    <p className="mt-3 font-sans text-base sm:text-lg font-bold leading-snug">
                      &ldquo;{movie.take}&rdquo;
                    </p>
                  </div>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>

        {/* 2. MUSIC: Long Horizontal Rounded Player */}
        <div>
          <VinylPlayer reducedMotion={reducedMotion} />
        </div>
      </div>
    </section>
  );
}
