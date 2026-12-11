"use client";

import React, { useEffect, useRef } from "react";

interface ScrollZoom {
  children: React.ReactNode;
  bgUrl: string;
  speed?: number;
  position?: string;
  initialZoom?: number;
}

const OnScrollZoomOut = ({
  children,
  bgUrl,
  speed = 1,
  position = "center",
  initialZoom = 1.5,
}: ScrollZoom) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const container = containerRef.current;
      const bg = bgRef.current;
      if (!container || !bg) return;

      const distance = window.innerHeight * speed;
      const scrolled = -container.getBoundingClientRect().top;
      const progress = Math.min(Math.max(scrolled / distance, 0), 1);
      const scale = initialZoom - (initialZoom - 1) * progress;

      bg.style.transform = `scale(${scale})`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [speed, initialZoom]);

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div
          ref={bgRef}
          className="h-full w-full bg-cover bg-no-repeat will-change-transform"
          style={{
            backgroundImage: `url(${bgUrl})`,
            backgroundPosition: position,
            transform: `scale(${initialZoom})`,
          }}
        />
      </div>
      <div
        className="relative z-10 mt-[-100vh] w-full"
        style={{ minHeight: `${100 * (1 + speed)}vh` }}
      >
        {children}
      </div>
    </div>
  );
};

export default OnScrollZoomOut;
