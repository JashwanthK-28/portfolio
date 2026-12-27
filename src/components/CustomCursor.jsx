import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const arrowRef = useRef(null);
  const arrowPathRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia?.(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    if (!isFinePointer) return;

    const arrow = arrowRef.current;
    const arrowPath = arrowPathRef.current;
    if (!arrow) return;

    let mouseX = -100;
    let mouseY = -100;
    let isHovering = false;
    let isPressed = false;
    let visible = false;

    const updateArrowTransform = () => {
      const scale = isPressed ? 0.85 : isHovering ? 1.15 : 1;
      const pressOffset = isPressed ? 2 : 0;
      arrow.style.transform = `translate3d(${mouseX + pressOffset}px, ${mouseY + pressOffset}px, 0) scale(${scale})`;
      arrow.style.opacity = visible ? "1" : "0";
      if (arrowPath) {
        arrowPath.setAttribute("fill", isHovering ? "#00E5FF" : "#FFDE00");
      }
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;
      updateArrowTransform();
    };

    const onMouseOver = (e) => {
      isHovering = Boolean(e.target.closest('a, button, [role="button"]'));
      updateArrowTransform();
    };

    const onMouseDown = () => {
      isPressed = true;
      updateArrowTransform();
    };

    const onMouseUp = () => {
      isPressed = false;
      updateArrowTransform();
    };

    const onMouseLeave = () => {
      visible = false;
      updateArrowTransform();
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseup", onMouseUp);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div className="hidden md:block pointer-events-none">
      {/* Chunky Neo-Brutalist Arrow Pointer */}
      <svg
        ref={arrowRef}
        aria-hidden="true"
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        className="fixed left-0 top-0 z-[9999] pointer-events-none origin-top-left transition-opacity duration-150"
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
    </div>
  );
}
