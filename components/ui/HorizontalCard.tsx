import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface Data {
  heading: string;
  subheading?: string;
  cover: string;
  description?: string;
  additional?: {
    link?: string;
    button?: string;
    externalLink: boolean;
  };
}

const HorizontalCard = ({ data, index }: { data: Data; index: number }) => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 p-4 rounded-xl shadow-md gap-8 bg-white">
      <div className="w-full">
        <Image
          src={data?.cover}
          alt={data.heading}
          width={300}
          height={300}
          className="w-full object-cover aspect-square rounded-lg shadow-md"
        />
      </div>
      <div className="w-full flex flex-col justify-center gap-4">
        <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-gray-950">
          {data.heading}
        </h3>
        <p className="text-base md:text-lg lg:text-xl font-medium text-gray-800">
          {data?.subheading}
        </p>
        {data?.description && (
          <div
            className="w-full text-sm sm:text-base text-left flex text-gray-500 flex-col gap-2 md:gap-4"
            dangerouslySetInnerHTML={{ __html: data?.description }}
          />
        )}
        {data?.additional?.button && (
          <Link
            className="w-fit flex items-center justify-center gap-4 text-sm md:text-base group text-blue-800 transition-all hover:scale-105 duration-300"
            href={data?.additional?.link || "#"}
            target={data?.additional?.externalLink ? "_blank" : undefined}
            rel={
              data?.additional?.externalLink ? "noopener noreferrer" : undefined
            }
          >
            {data?.additional?.button}
            <span className="w-fit h-fit aspect-square p-1 rounded-full text-white bg-blue-800 group-hover:scale-105 transition-all duration-300">
              <ChevronRight />
            </span>
          </Link>
        )}
      </div>
    </div>
  );
};

export default HorizontalCard;
