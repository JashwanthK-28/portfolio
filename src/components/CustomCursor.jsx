import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const arrowRef = useRef(null);
  const arrowPathRef = useRef(null);

  useEffect(() => {
    const arrow = arrowRef.current;
    const arrowPath = arrowPathRef.current;
    if (!arrow) return undefined;

    let mouseX = -100;
    let mouseY = -100;
    let isHovering = false;
    let isPressed = false;
    let visible = false;

    const enableCustomCursor = () => {
      document.documentElement.classList.add("has-custom-cursor");
    };

    const updateArrowTransform = () => {
      const scale = isPressed ? 0.85 : isHovering ? 1.15 : 1;
      const pressOffset = isPressed ? 2 : 0;
      arrow.style.transform = `translate3d(${mouseX + pressOffset}px, ${mouseY + pressOffset}px, 0) scale(${scale})`;
      arrow.style.opacity = visible ? "1" : "0";
      if (arrowPath) {
        arrowPath.setAttribute("fill", isHovering ? "#00E5FF" : "#FFDE00");
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType === "touch") return;
      enableCustomCursor();
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;
      updateArrowTransform();
    };

    const onMouseMove = (e) => {
      enableCustomCursor();
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;
      updateArrowTransform();
    };

    const onPointerOver = (e) => {
      if (e.pointerType === "touch") return;
      isHovering = Boolean(e.target?.closest?.('a, button, [role="button"]'));
      updateArrowTransform();
    };

    const onPointerDown = (e) => {
      if (e.pointerType === "touch") return;
      isPressed = true;
      updateArrowTransform();
    };

    const onPointerUp = () => {
      isPressed = false;
      updateArrowTransform();
    };

    const onMouseLeave = () => {
      visible = false;
      updateArrowTransform();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("pointerover", onPointerOver, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <svg
      ref={arrowRef}
      aria-hidden="true"
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      className="fixed left-0 top-0 z-[2147483647] pointer-events-none origin-top-left"
      style={{
        opacity: 0,
        willChange: "transform",
        transform: "translate3d(-100px, -100px, 0)",
        filter: "drop-shadow(2.5px 2.5px 0px #000000)",
      }}
    >
      <path
        ref={arrowPathRef}
        d="M3 2L24 12.5L13.5 15L10.5 25L3 2Z"
        fill="#FFDE00"
        stroke="#000000"
        strokeWidth="2.5"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
