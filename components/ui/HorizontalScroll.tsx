"use client";

import { useEffect, useRef } from "react";

interface HorizontalScrollProps {
  children: React.ReactNode;
  contentWidth?: string;
  className?: string;
  top?: number;
  speed?: number;
}

export default function HorizontalScroll({
  children,
  contentWidth = "200vw",
  className = "",
  top = 0,
  speed = 1,
}: HorizontalScrollProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const track = trackRef.current;
    if (!section || !sticky || !track) return;

    let raf = 0;

    const getMaxX = () => Math.max(track.scrollWidth - sticky.clientWidth, 0);

    const update = () => {
      raf = 0;
      const maxX = getMaxX();
      const scrollRange = section.offsetHeight - sticky.offsetHeight;

      if (scrollRange <= 0 || maxX <= 0) {
        track.style.transform = "translate3d(0, 0, 0)";
        return;
      }

      const scrolled = Math.min(
        Math.max(top - section.getBoundingClientRect().top, 0),
        scrollRange,
      );
      const progress = scrolled / scrollRange;
      track.style.transform = `translate3d(${-progress * maxX}px, 0, 0)`;
    };

    const measure = () => {
      const maxX = getMaxX();
      const scrollRange = maxX / Math.max(speed, 0.1);
      section.style.height = `${sticky.offsetHeight + scrollRange}px`;
      update();
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(sticky);
    resizeObserver.observe(track);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [top, speed, contentWidth]);

  return (
    <section
      ref={sectionRef}
      className={`relative w-full ${className}`}
      style={{ minHeight: `calc(100vh - ${top}px)` }}
    >
      <div
        ref={stickyRef}
        className="sticky w-full overflow-hidden"
        style={{ top: `${top}px`, height: `calc(100vh - ${top}px)` }}
      >
        <div
          ref={trackRef}
          className="flex h-full will-change-transform"
          style={{ width: contentWidth }}
        >
          {children}
        </div>
      </div>
    </section>
  );
}