import OnScrollZoomOut from "@/components/ui/OnScrollZoomOut";
import React from "react";

const page = () => {
  return (
    <main className="w-full">
      <OnScrollZoomOut
        bgUrl="/assets/blackhole.avif"
        initialZoom={1.6}
        position="top"
        speed={1}
      >
        <div className="w-full min-h-[200vh] bg-black/40 backdrop-blur-xs"></div>
      </OnScrollZoomOut>
    </main>
  );
};

export default page;
