import profileImg from "../assets/profile.jpeg";
import { FiArrowRight, FiTerminal } from "react-icons/fi";
import TiltCard from "../components/TiltCard";
import FoldText from "../components/FoldText";
import DitherVeil from "../components/DitherVeil";

export default function Home() {
  return (
    <div className="min-h-screen bg-paper">
      {/* HERO */}
      <section className="min-h-screen relative flex flex-col justify-center overflow-hidden nb-grid-bg">
        {/* Geometric Neo-Brutalist Background Accents */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hidden lg:block absolute top-28 right-12 w-24 h-24 bg-nb-coral border-[3px] border-black shadow-nb rotate-12 opacity-90" />
          <div className="hidden lg:block absolute bottom-28 left-10 w-16 h-16 bg-nb-cyan border-[3px] border-black shadow-nb -rotate-6" />
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 grid lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
          {/* Left Content */}
          <div className="flex flex-col gap-6 items-start">
            <div className="inline-flex items-center gap-2 bg-nb-lime text-black font-mono font-bold text-xs uppercase tracking-widest px-3.5 py-1.5 border-[3px] border-black shadow-nb-sm -rotate-1">
              <span className="w-2.5 h-2.5 bg-black inline-block animate-pulse" />
              MERN Stack Developer // Open to Work
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-display tracking-tight leading-[0.95] text-black uppercase">
              <FoldText
                text="HEY THERE,"
                splitBy="char"
                hinge="top"
                foldStyle="paper"
                trigger="mount"
                duration={0.65}
                stagger={0.04}
                hoverRefold={true}
                fontSize="inherit"
                fontWeight="inherit"
              />
              <br />
              <FoldText
                text="I'M "
                splitBy="char"
                hinge="top"
                foldStyle="paper"
                trigger="mount"
                duration={0.6}
                stagger={0.04}
                hoverRefold={true}
                fontSize="inherit"
                fontWeight="inherit"
              />
              <span className="inline-block bg-accent px-3 py-1 mt-2 border-[3px] border-black shadow-nb">
                <FoldText
                  text="JASHWANTH KUMAR"
                  splitBy="char"
                  hinge="top"
                  foldStyle="paper"
                  trigger="mount"
                  duration={0.7}
                  stagger={0.035}
                  staggerFrom="center"
                  hoverRefold={true}
                  fontSize="inherit"
                  fontWeight="inherit"
                />
              </span>
            </h1>

            <div className="bg-white border-[3px] border-black shadow-nb p-5 max-w-lg">
              <p className="text-black font-medium text-base leading-relaxed">
                I craft bold, high-performance web experiences that blend
                design excellence with cutting-edge technology. Turning ideas
                into unforgettable digital products.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-1">
              <a href="#projects" className="btn-primary">
                View Projects <FiArrowRight size={18} />
              </a>
              
            </div>
          </div>

          {/* Right - Profile Visual */}
          <div
            className="flex justify-center lg:justify-end relative w-full z-20"
            style={{ perspective: 1000 }}
          >
            <TiltCard className="w-72 sm:w-80 md:w-96">
              {/* Offset brutalist backing block */}
              <div
                className="absolute inset-0 bg-nb-cyan border-[3px] border-black"
                style={{ transform: "translate(14px, 14px)" }}
              />

              {/* Window Frame */}
              <div className="relative w-full bg-white border-[3px] border-black overflow-hidden group">
                {/* Window Title Bar */}
                <div className="flex items-center justify-between px-3 py-2 bg-accent border-b-[3px] border-black">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 bg-nb-coral border-2 border-black inline-block" />
                    <span className="w-3 h-3 bg-white border-2 border-black inline-block" />
                    <span className="w-3 h-3 bg-nb-lime border-2 border-black inline-block" />
                  </div>
                  <span className="font-mono font-bold text-[11px] uppercase tracking-wider flex items-center gap-1 text-black">
                    <FiTerminal size={12} /> PROFILE.JPEG
                  </span>
                </div>

                {/* Image */}
                <div className="aspect-square w-full overflow-hidden bg-surface relative">
                  <DitherVeil
                    src={profileImg}
                    fit="cover"
                    pattern="floyd"
                    pixelSize={2}
                    levels={2}
                    palette="duotone"
                    inkColor="#000000"
                    paperColor="#FFFDF5"
                    contrast={1.15}
                    revealRadius={140}
                    softness={0.55}
                    linger={1.1}
                    rimColor="#FFDE00"
                    rim={0.45}
                    clickBurst={true}
                    className="w-full h-full"
                  />
                </div>

                
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Section Divider: Home → Projects */}
      <div className="relative border-y-[3px] border-black bg-accent py-4 overflow-hidden">
        {/* Subtle diagonal Neo-Brutalist stripe overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.14] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, #000000 0px, #000000 10px, transparent 10px, transparent 22px)",
          }}
        />
        
      </div>
    </div>
  );
}
