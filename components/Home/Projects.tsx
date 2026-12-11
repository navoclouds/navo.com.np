import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";
import HorizontalCard from "../ui/HorizontalCard";

interface Data {
  heading: string;
  subheading?: string;
  cover: string;
  additional?: {
    link?: string;
    button?: string;
    externalLink: boolean;
  };
}

const Projects = ({ data, top }: { data: Data[]; top: number }) => {
  const height = `calc(${data.length * 100}vh - ${data.length * top}px)`;

  return (
    <section className="px-8 w-full bg-gray-100">
      <div
        className="w-full grid relative max-w-7xl gap-8 mx-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        style={{ minHeight: height }}
      >
        {/* Sticky sidebar */}
        <div
          className="w-full md:sticky md:self-start col-span-1"
          style={{ top: `${top}px` }}
        >
          <div className="w-full h-fit pt-16 md:py-12 md:min-h-[calc(100vh-53px)] flex flex-col justify-center gap-6">
            <h2 className="text-3xl w-full sm:text-3xl lg:text-4xl xl:text-5xl font-bold">
              <span className="text-blue-800">Our</span> Projects
            </h2>

            <p className="w-full text-sm sm:text-base lg:text-lg text-gray-600">
              Explore the digital experiences we&apos;ve designed and developed
              to help businesses and individuals establish their online
              presence.
            </p>
            {/* 
            <Link
              href="/projects"
              className="w-fit text-base flex transition-all duration-300 hover:scale-101 hover:shadow-lg items-center gap-2 lg:text-base xl:text-lg border-2 bg-white text-gray-800 rounded-full px-5 py-2 sm:px-4 sm:py-1.5"
            >
              All Projects <ArrowRight className="w-5 h-5" />
            </Link> */}
          </div>
        </div>

        {/* Project cards go here */}
        <div className="w-full col-span-1 lg:col-span-2">
          {data?.map((elem: Data, idx: number) => (
            <div
              className="w-full min-h-[calc(100vh-53px)] flex items-center justify-center sticky"
              style={{ top: `${top}px` }}
              key={idx}
            >
              <HorizontalCard data={elem} index={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
