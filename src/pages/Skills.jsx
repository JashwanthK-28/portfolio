import {
  SiClerk,
  SiCss,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiStripe,
} from "react-icons/si";
import InfiniteSpiral from "../components/InfiniteSpiral";

const TECH_LOGOS = [
  { node: <SiJavascript className="text-[#CA8A04]" />, title: "JavaScript" },
  { node: <SiPython className="text-[#2563EB]" />, title: "Python" },
  { node: <SiReact className="text-[#0284C7]" />, title: "React" },
  { node: <SiHtml5 className="text-[#EA580C]" />, title: "HTML" },
  { node: <SiCss className="text-[#2563EB]" />, title: "CSS" },
  { node: <SiNodedotjs className="text-[#16A34A]" />, title: "Node.js" },
  { node: <SiExpress className="text-black" />, title: "Express" },
  { node: <SiMongodb className="text-[#15803D]" />, title: "MongoDB" },
  { node: <SiStripe className="text-[#635BFF]" />, title: "Stripe" },
  { node: <SiClerk className="text-[#6C47FF]" />, title: "Clerk" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-paper border-b-[3px] border-black py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <div className="section-tag">Tools &amp; Stack</div>
          <h2 className="text-5xl md:text-7xl font-display tracking-tight uppercase text-black mb-4">
            SKILLS
          </h2>
          <div className="w-full h-[3px] bg-black" />
        </div>

        {/* React Bits InfiniteSpiral Tech Stack Showcase */}
        <div className="h-[520px] sm:h-[580px] w-full border-[3px] border-black bg-surface nb-dots-bg shadow-nb-lg overflow-hidden relative flex items-center justify-center">
          <InfiniteSpiral
            items={TECH_LOGOS.map((tech, idx) => {
              const cardBgs = [
                "bg-white",
                "bg-accent",
                "bg-white",
                "bg-nb-cyan",
                "bg-white",
                "bg-nb-lime",
              ];
              const bg = cardBgs[idx % cardBgs.length];
              return {
                id: tech.title,
                alt: tech.title,
                label: tech.title,
                content: (
                  <div
                    className={`w-full h-full ${bg} flex flex-col items-center justify-center gap-2 p-3 select-none text-center`}
                  >
                    <span className="text-4xl">{tech.node}</span>
                    <span className="font-mono font-bold text-[10px] uppercase tracking-wider text-black leading-tight">
                      {tech.title}
                    </span>
                  </div>
                ),
              };
            })}
            speed={0.45}
            direction="up"
            animationMode="all"
            radius={220}
            cardWidth={124}
            cardHeight={124}
            verticalSpacing={54}
            perspective={1100}
            cardsPerTurn={7}
            cardRadius={0}
            centerScale={1.22}
            edgeFade={0.28}
            edgeBlur={2}
            pauseOnHover={true}
            className="w-full h-full"
          />
        </div>
      </div>
    </section>
  );
}
