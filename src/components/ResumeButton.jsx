import { FiDownload } from "react-icons/fi";
import Magnet from "./Magnet";
import CircularText from "./CircularText";
import ClickSpark from "./ClickSpark";

const RESUME_URL =
  "https://drive.google.com/file/d/1nNyOII4vqbu1SWtaMH0UuEcsaSmSbvEx/view?usp=drive_link";

export default function ResumeButton() {
  return (
    <div className="fixed bottom-5 right-5 md:bottom-auto md:top-3 md:right-6 z-50">
      <ClickSpark
        sparkColor={["#FFDE00", "#FF5E5B", "#00E5FF", "#000000"]}
        shape="star"
        sparkCount={10}
        sparkSize={11}
        sparkRadius={46}
        duration={420}
      >
        <Magnet
          padding={48}
          magnetStrength={3}
          maxOffset={10}
          scale={1.06}
          tilt={8}
        >
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Download Resume"
            title="Download Resume"
            className="group relative flex h-[84px] w-[84px] items-center justify-center rounded-full border-[3px] border-black bg-accent text-black shadow-nb-md transition-colors duration-150 hover:bg-nb-cyan active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            <CircularText
              text="RESUME • DOWNLOAD • "
              spinDuration={14}
              onHover="speedUp"
              size={76}
              fontSize={8.5}
              fontWeight={900}
              color="#000000"
              className="pointer-events-none font-mono uppercase tracking-widest"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-[2.5px] border-black bg-white text-black transition-transform duration-150 group-hover:scale-110 group-hover:bg-nb-lime">
                <FiDownload size={18} strokeWidth={2.5} />
              </span>
            </span>
          </a>
        </Magnet>
      </ClickSpark>
    </div>
  );
}
