import { FiGithub, FiLinkedin, FiArrowUpRight } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t-[3px] border-black">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo / Brand */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <a href="#home" className="flex items-center gap-3 group">
              
              <span className="font-display text-xl tracking-wider uppercase text-white">
                JASHWANTH KUMAR BOLLA
              </span>
            </a>
            <p className="text-neutral-300 font-mono text-xs text-center md:text-left">
              Designing the extraordinary, one pixel at a time.
            </p>
          </div>

         </div>
        <div className="mt-10 pt-6 border-t-2 border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-neutral-400 font-mono text-xs">
            © {new Date().getFullYear()} Jashwanth Kumar Bolla. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
