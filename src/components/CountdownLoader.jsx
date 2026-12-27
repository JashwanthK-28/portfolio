import { useEffect, useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import Counter from "./Counter";
import SplitFlapText from "./SplitFlapText";

const TOTAL_SECONDS = 5;

const FLAP_PHRASES = [
  "LOADING...  ",
  "ALMOST THERE",
  "LAUNCHING!! ",
];

const STATUS_MESSAGES = {
  5: "Initializing portfolio workspace...",
  4: "Waking up React components...",
  3: "Loading Neo-Brutalist grid...",
  2: "Polishing FoldText hero...",
  1: "Ready for takeoff...",
  0: "Welcome in!",
};

const TICK_INDICES = Array.from({ length: 12 }, (_, i) => i);

export default function CountdownLoader({ onComplete }) {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [exiting, setExiting] = useState(false);

  const finish = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      onComplete?.();
    }, 650);
  };

  useEffect(() => {
    if (exiting) return;
    if (secondsLeft <= 0) {
      const hold = window.setTimeout(() => {
        setExiting(true);
        window.setTimeout(() => {
          onComplete?.();
        }, 650);
      }, 450);
      return () => window.clearTimeout(hold);
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [secondsLeft, exiting, onComplete]);

  const progress = (TOTAL_SECONDS - secondsLeft) / TOTAL_SECONDS;
  const radius = 118;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);
  const handAngle = progress * 360;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio, ${secondsLeft} seconds remaining`}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden nb-grid-bg px-6 py-8 transition-all duration-700 ease-in-out ${
        exiting
          ? "-translate-y-8 opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100"
      }`}
    >
     

      {/* Center Clock + SplitFlap Board */}
      <div className="flex w-full max-w-xl flex-col items-center gap-7">
        {/* Neo-Brutalist Clock Card */}
        <div className="relative flex flex-col items-center border-[3px] border-black bg-white p-6 shadow-nb-lg sm:p-8">
          {/* Offset corner sticker */}
          <span className="absolute -right-3 -top-3 rotate-6 border-2 border-black bg-nb-coral px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-black shadow-nb-sm">
            T-MINUS
          </span>

          {/* Circular Analog Clock Ring + Odometer Counter */}
          <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
            <svg
              viewBox="0 0 280 280"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* Outer black ring */}
              <circle
                cx="140"
                cy="140"
                r={radius + 10}
                fill="#FFFDF5"
                stroke="#000000"
                strokeWidth="4"
              />

              {/* Track circle */}
              <circle
                cx="140"
                cy="140"
                r={radius}
                fill="none"
                stroke="#E5E1D8"
                strokeWidth="12"
              />

              {/* Animated progress arc */}
              <circle
                cx="140"
                cy="140"
                r={radius}
                fill="none"
                stroke="#FFDE00"
                strokeWidth="12"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 140 140)"
                style={{
                  transition: "stroke-dashoffset 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />

              {/* Inner black hairline */}
              <circle
                cx="140"
                cy="140"
                r={radius - 10}
                fill="#FFFFFF"
                stroke="#000000"
                strokeWidth="3"
              />

              {/* 12 clock ticks */}
              {TICK_INDICES.map((i) => {
                const angle = (i / 12) * 360;
                const isMajor = i % 3 === 0;
                return (
                  <line
                    key={i}
                    x1="140"
                    y1={isMajor ? 34 : 38}
                    x2="140"
                    y2={isMajor ? 48 : 45}
                    stroke="#000000"
                    strokeWidth={isMajor ? 4 : 2}
                    transform={`rotate(${angle} 140 140)`}
                  />
                );
              })}

              {/* Sweeping clock hand indicator */}
              <g
                transform={`rotate(${handAngle} 140 140)`}
                style={{
                  transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <rect
                  x="137"
                  y="24"
                  width="6"
                  height="22"
                  fill="#FF5E5B"
                  stroke="#000000"
                  strokeWidth="2"
                />
              </g>
            </svg>

            {/* Center Rolling Odometer Countdown (React Bits Counter) */}
            <div className="relative z-10 flex flex-col items-center justify-center">
              <div className="font-display text-black">
                <Counter
                  value={secondsLeft}
                  minDigits={2}
                  direction="down"
                  duration={0.65}
                  bounce={0.25}
                  fontSize={72}
                  fontWeight={900}
                  textColor="#000000"
                  gap={2}
                  fade={0.22}
                />
              </div>
              <span className="mt-1 border-2 border-black bg-nb-cyan px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-black">
                SECONDS
              </span>
            </div>
          </div>

          {/* SplitFlap Departure Board (React Bits SplitFlapText) */}
          <div className="mt-6 w-full max-w-full overflow-x-auto border-[3px] border-black bg-black px-3 py-3 shadow-nb-sm">
            <div className="flex justify-center">
              <SplitFlapText
                words={FLAP_PHRASES}
                padTo={12}
                align="center"
                fontSize={18}
                gap={4}
                tileRadius={3}
                tileColor="#111111"
                textColor="#FFDE00"
                flipDuration={0.09}
                stagger={0.04}
                cycleDelay={1500}
                flipsPerChar={5}
                charset="alpha"
                loop={true}
              />
            </div>
          </div>

          {/* Status Message */}
          <p className="mt-4 text-center font-mono text-xs font-bold uppercase tracking-wider text-neutral-800">
            {STATUS_MESSAGES[secondsLeft] || "Preparing experience..."}
          </p>
        </div>

        {/* Chunky Linear Progress Bar */}
        <div className="w-full max-w-md border-[3px] border-black bg-white p-1.5 shadow-nb">
          <div className="h-4 w-full bg-surface">
            <div
              className="h-full bg-accent border-r-[3px] border-black transition-all duration-700 ease-out"
              style={{ width: `${Math.max(4, progress * 100)}%` }}
            />
          </div>
          <div className="mt-1.5 flex items-center justify-between px-1 font-mono text-[10px] font-bold uppercase text-black">
            <span>{Math.round(progress * 100)}% LOADED</span>
            <span>{secondsLeft}S LEFT</span>
          </div>
        </div>
      </div>

      
    </div>
  );
}

