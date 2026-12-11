import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const ContactRef = () => {
  return (
    <section className="w-full p-8 bg-white">
      <div className="w-full grid py-16 grid-cols-1 gap-4 max-w-7xl mx-auto sm:grid-cols-2 md:grid-cols-3 items-center">
        <div className="w-full col-span-1 flex flex-col gap-4 justify-center md:col-span-1">
          <h2 className="text-3xl w-full sm:text-3xl lg:text-4xl xl:text-5xl font-bold">
            Have an <span className="text-blue-800">Idea?</span>
          </h2>
          <h3 className="text-xl w-full md:text-2xl lg:text-3xl font-medium text-gray-900">
            Let&apos;s make it work
          </h3>
        </div>
        <div className="w-full flex pt-16 md:pt-0 items-center justify-end col-span-1 md:col-span-2">
          <Link
            href={"/contact"}
            className="w-fit transition-all duration-300 text-3xl group hover:scale-105 text-gray-700 hover:text-gray-900 sm:text-3xl lg:text-4xl xl:text-5xl font-bold flex items-center gap-8"
          >
            Start Now
            <span className="w-fit rounded-full transition-all duration-300 bg-blue-800 text-white group-hover:scale-105 aspect-square flex items-center justify-center p-4 md:p-8">
              <ArrowRight size={28} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ContactRef;
