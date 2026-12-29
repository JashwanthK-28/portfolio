import { useState, useEffect } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const navLinks = [
  { name: "Home", path: "#home" },
  { name: "Projects", path: "#projects" },
  { name: "Contact", path: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const elements = navLinks
      .map((link) => ({
        path: link.path,
        el: document.getElementById(link.path.substring(1)),
      }))
      .filter((item) => item.el);

    if (!elements.length) return undefined;

    const visibleMap = new Map();

    const pickActive = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (atBottom) {
        setActiveSection(navLinks[navLinks.length - 1].path);
        return;
      }

      // Pick the last section that is currently intersecting or above the midpoint
      let current = navLinks[0].path;
      for (const item of elements) {
        const top = item.el.getBoundingClientRect().top;
        if (visibleMap.get(item.path) || top <= window.innerHeight * 0.45) {
          current = item.path;
        }
      }
      setActiveSection(current);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(`#${entry.target.id}`, entry.isIntersecting);
        }
        pickActive();
      },
      {
        rootMargin: "-15% 0px -35% 0px",
        threshold: [0, 0.1, 0.25],
      }
    );

    for (const item of elements) observer.observe(item.el);
    pickActive();
    window.addEventListener("scroll", pickActive, { passive: true });
    window.addEventListener("resize", pickActive, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", pickActive);
      window.removeEventListener("resize", pickActive);
    };
  }, []);

  return (
    <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="relative flex items-center justify-between md:grid md:grid-cols-3 w-full max-w-4xl border-[3px] border-black bg-white px-4 py-2.5 shadow-nb-md text-black">
        {/* Logo */}
        <a
          href="#home"
          className="flex-shrink-0 flex items-center gap-2.5 group md:justify-self-start"
        >
          <div className="w-9 h-9 bg-accent border-2 border-black shadow-nb-sm flex items-center justify-center group-hover:bg-nb-cyan transition-colors duration-150">
            <span className="font-logo font-black text-black text-lg leading-none">
              J
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex md:justify-self-center items-center gap-1.5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.path;
            return (
              <a
                key={link.name}
                href={link.path}
                onClick={() => setActiveSection(link.path)}
                className={`px-3.5 py-1.5 border-2 font-nav font-bold uppercase tracking-wider text-xs transition-all duration-150 whitespace-nowrap ${
                  isActive
                    ? "bg-accent border-black text-black shadow-nb-sm"
                    : "border-transparent text-black hover:border-black hover:bg-surface"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Desktop right spacer to keep links mathematically centered */}
        <div className="hidden md:block" aria-hidden="true" />

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
          className="md:hidden w-9 h-9 flex items-center justify-center border-2 border-black bg-accent text-black shadow-nb-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
        >
          {isOpen ? <HiX size={20} /> : <HiMenu size={20} />}
        </button>

        {/* Mobile Menu */}
        <div
          className={`absolute top-16 left-0 right-0 bg-paper border-[3px] border-black shadow-nb-lg flex-col items-stretch gap-3 p-6 transition-all duration-200 md:hidden ${
            isOpen ? "flex opacity-100" : "hidden opacity-0 pointer-events-none"
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              onClick={() => setIsOpen(false)}
              className={`font-mono font-bold text-base uppercase tracking-widest px-4 py-2.5 border-2 border-black transition-all ${
                activeSection === link.path
                  ? "bg-accent text-black shadow-nb-sm"
                  : "bg-white text-black hover:bg-surface"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}
