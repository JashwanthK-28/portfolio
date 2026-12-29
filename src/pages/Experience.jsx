import { useEffect, useRef } from "react";
import { animate, createScope, onScroll, svg } from "animejs";
import { EXPERIENCE } from "../data/experienceAndSkills";

export default function Experience() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!rootRef.current) return undefined;

    const scope = createScope({
      root: rootRef.current,
      mediaQueries: {
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
    }).add((self) => {
      if (self.matches.reduceMotion) return;

      const track = rootRef.current?.querySelector("[data-exp-track]");
      const line = rootRef.current?.querySelector(".exp-line");
      const dots = rootRef.current?.querySelectorAll(".exp-dot");
      const cards = rootRef.current?.querySelectorAll(".exp-card");

      if (line && track) {
        animate(svg.createDrawable(line), {
          draw: ["0 0", "0 1"],
          ease: "linear",
          autoplay: onScroll({
            target: track,
            enter: "bottom-=80 top",
            leave: "top+=120 bottom",
            sync: 0.2,
          }),
        });
      }

      if (dots?.length) {
        dots.forEach((dot) => {
          animate(dot, {
            scale: [0.2, 1],
            duration: 380,
            ease: "outBack(2)",
            autoplay: onScroll({
              target: dot,
              enter: "bottom top+=60",
            }),
          });
        });
      }

      if (cards?.length) {
        cards.forEach((card) => {
          animate(card, {
            x: [24, 0],
            opacity: [0.35, 1],
            duration: 480,
            ease: "out(3)",
            autoplay: onScroll({
              target: card,
              enter: "bottom top+=80",
            }),
          });
        });
      }
    });

    return () => scope.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={rootRef}
      className="bg-paper border-b-[3px] border-black py-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <div className="section-tag">My Journey</div>
          <h2 className="text-5xl md:text-7xl font-display tracking-tight uppercase text-black mb-4">
            EXPERIENCE
          </h2>
          <div className="w-full h-[3px] bg-black" />
        </div>

        {/* Vertical Timeline (left-aligned on mobile, alternating on md+) */}
        <div data-exp-track className="relative max-w-4xl mx-auto">
          {/* SVG Timeline Spine — Mobile (left edge) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-[11px] md:left-1/2 md:-translate-x-1/2 top-2 h-[calc(100%-16px)] w-2"
            viewBox="0 0 8 100"
            preserveAspectRatio="none"
          >
            <line
              x1="4"
              y1="0"
              x2="4"
              y2="100"
              stroke="#000000"
              strokeOpacity="0.18"
              strokeWidth="3"
            />
            <line
              className="exp-line"
              x1="4"
              y1="0"
              x2="4"
              y2="100"
              stroke="#000000"
              strokeWidth="3.5"
              strokeLinecap="square"
            />
          </svg>

          <ol className="space-y-10">
            {EXPERIENCE.map((item, i) => (
              <li
                key={item.id}
                className={`relative flex flex-col md:flex-row items-start ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Diamond Checkpoint */}
                <span
                  aria-hidden="true"
                  className="absolute left-[15px] md:left-1/2 top-6 -translate-x-1/2 z-10"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    className="exp-dot block"
                  >
                    <polygon
                      points="12,1.5 22.5,12 12,22.5 1.5,12"
                      fill={"#FFDE00"}
                      stroke="#000000"
                      strokeWidth="3"
                    />
                  </svg>
                </span>

                {/* Card */}
                <div
                  className={`w-full pl-10 md:pl-0 md:w-1/2 ${
                    i % 2 === 0 ? "md:pr-10" : "md:pl-10"
                  }`}
                >
                  <article className="exp-card nb-card nb-card-hover p-6 bg-white">
                    <span
                      className={`inline-block border-2 border-black ${item.badgeBg} px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-black shadow-nb-sm mb-3 ${
                        item.isPlaceholder ? "border-dashed" : ""
                      }`}
                    >
                      {item.period}
                    </span>

                    <h3 className="font-display text-xl sm:text-2xl uppercase tracking-tight text-black">
                      {item.role}
                    </h3>
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-700 mt-0.5 mb-4">
                      {item.company}
                    </p>

                    <ul className="space-y-2 mb-5">
                      {item.highlights.map((point, idx) => (
                        <li
                          key={idx}
                          className={`flex items-start gap-2 text-sm font-medium leading-relaxed ${
                            item.isPlaceholder
                              ? "italic text-neutral-600"
                              : "text-neutral-800"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-2 w-2 shrink-0 bg-black"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {item.tech?.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 border-t-2 border-black pt-3">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-600 mr-1">
                          Tech:
                        </span>
                        {item.tech.map((t) => (
                          <span
                            key={t}
                            className={`border-2 border-black bg-paper px-2.5 py-0.5 font-mono text-xs font-bold text-black ${
                              item.isPlaceholder ? "border-dashed text-neutral-600" : ""
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                </div>

                <div className="hidden md:block md:w-1/2" />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

