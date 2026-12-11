import { MoveRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-white px-4 sm:px-8 ">
      <div className="w-full relative md:min-h-screen max-w-7xl mx-auto pt-24 md:pt-25 pb-8 md:pb-12 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-center content-start md:content-normal">
        <div className="w-full flex flex-col justify-center gap-4 md:gap-6">
          <h1 className="flex flex-col w-fit max-w-full gap-1 md:gap-2">
            <span className="text-3xl md:text-4xl lg:text-5xl font-semibold text-left">
              <span className="text-blue-700 font-extrabold">YOUR</span>
            </span>
            <span className="flex flex-col text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-black font-black leading-[1.05]">
              <span>PRODUCT</span>
              <span>ENGINEERING</span>
            </span>
            <span className="text-3xl md:text-4xl lg:text-5xl font-semibold text-right">
              Partner from{" "}
              <span className="text-blue-700 font-extrabold">NEPAL</span>
            </span>
          </h1>
          <p className="max-w-xl md:max-w-2xl text-gray-800 text-base md:text-lg xl:text-xl">
            We turn ideas into impactful digital experiences through modern
            websites, custom software, mobile applications, and AI solutions.
          </p>
          <Link
            href="/contact"
            className="w-fit flex items-center gap-3 text-sm md:text-base lg:text-lg font-medium text-blue-700 transition-all duration-300 hover:text-blue-800 hover:scale-105"
          >
            <span>Start Now</span>
            <MoveRight />
          </Link>
        </div>

        <div className="w-full flex items-center justify-center relative overflow-visible">
          <div className="w-72 h-72 sm:w-96 sm:h-96 lg:w-md lg:h-md xl:w-130 xl:h-130 bg-linear-to-tr from-blue-700 to-blue-800 absolute rounded-full shadow-lg animate-spin transform -translate-y-2 translate-x-4 sm:-translate-y-6 sm:translate-x-10 xl:-translate-y-10 xl:translate-x-16 scale-110 sm:scale-100" />

          <Image
            src="/assets/everest.avif"
            width={500}
            height={500}
            loading="eager"
            className="w-full h-auto object-contain relative z-1 scale-120 sm:scale-110 md:scale-100"
            alt="Mount everest in Website"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
