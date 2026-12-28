import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
import ResumeButton from "./components/ResumeButton";
import Home from "./pages/Home";
import Experience from "./pages/Experience";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import OffTheClock from "./pages/OffTheClock";
import Contact from "./pages/Contact";
import CustomCursor from "./components/CustomCursor";
import Footer from "./components/Footer";
import CountdownLoader from "./components/CountdownLoader";
import FadeContent from "./components/FadeContent";
import "lenis/dist/lenis.css";
import "./index.css";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loadingDone, setLoadingDone] = useState(false);

  const handleComplete = useCallback(() => {
    setLoadingDone(true);
  }, []);

  useEffect(() => {
    if (!loadingDone) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      anchors: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Ensure Lenis measures full page height after FadeContent mounts
    const resizeTimer = window.setTimeout(() => lenis.resize(), 150);

    return () => {
      window.clearTimeout(resizeTimer);
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [loadingDone]);

  return (
    <>
      <CustomCursor />
      {!loadingDone && <CountdownLoader onComplete={handleComplete} />}

      {loadingDone && (
        <>
          <Navbar />
          <ResumeButton />
          <FadeContent
            trigger="mount"
            effect="fade"
            blur={true}
            duration={0.85}
            ease="power3.out"
          >
            <div id="home">
              <Home />
            </div>
            <Experience />
            <Skills />
            <div id="projects">
              <Projects />
            </div>
            <OffTheClock />
            <div id="contact">
              <Contact />
            </div>
            <Footer />
          </FadeContent>
        </>
      )}
    </>
  );
}

export default App;
