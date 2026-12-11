"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function DropDown({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOutside = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <div
      ref={root}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex items-center gap-1 px-3 py-2 text-sm text-slate-700 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        {name}
        <span aria-hidden="true" className="text-xs">
          ⌄
        </span>
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 min-w-55 rounded-md border border-slate-200 bg-white p-2 shadow-md">
          {children}
        </div>
      )}
    </div>
  );
}
