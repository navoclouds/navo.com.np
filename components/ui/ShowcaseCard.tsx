import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface Product {
  heading: string;
  subheading: string;
  description: string;
  cover: string;
  additional?: {
    button?: string;
    link?: string;
    externalLink?: boolean;
  };
}

const ShowcaseCard = ({ data, index }: { data: Product; index: number }) => {
  return (
    <section
      className={`w-full h-screen overflow-hidden flex items-center justify-center ${index % 2 === 0 ? "bg-radial from-gray-100 to-white" : "bg-radial from-gray-300 to-gray-100"}`}
    >
      <div className="w-full p-8 py-16 pt-32 ">
        <div className="w-full text-center flex flex-col gap-6 sm:gap-4 lg:gap-2 items-center justify-center mx-auto max-w-7xl">
          <div className="w-full max-w-4xl mx-auto flex flex-col">
            <h2 className="text-3xl w-full md:text-4xl xl:text-5xl font-bold text-black">
              {data.heading}
            </h2>
            <h3 className="text-xl w-full md:text-2xl lg:text-3xl font-medium text-gray-900">
              <span className="text-blue-700">
                {data.subheading.split(" ")[0]}
              </span>{" "}
              {data.subheading.split(" ").slice(1).join(" ")}
            </h3>
          </div>
          <div className="w-full max-w-3xl mx-auto flex flex-col gap-4">
            <p className="text-base lg:text-lg text-gray-800">
              {data.description}
            </p>
            {data.additional?.button && (
              <Link
                href={data.additional.link || "#"}
                className="w-fit text-base mx-auto flex transition-all duration-300 hover:scale-101 hover:bg-blue-900 hover:shadow-lg items-center gap-2 lg:text-lg bg-gray-900 text-white rounded-full px-5 py-2 "
                target={data?.additional?.externalLink ? "_blank" : undefined}
                rel={
                  data?.additional?.externalLink
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                {data.additional.button}
                <ArrowRight className="w-5 h-5" />
              </Link>
            )}
          </div>
          <Image
            src={data?.cover}
            width={700}
            height={300}
            alt={`${data.heading} | ${data.subheading}`}
            className="w-fit max-h-100 mt-4 object-center object-contain drop-shadow-sm transition-all duration-300 scale-125 sm:scale-110 md:scale-100 md:hover:scale-102"
          />
        </div>
      </div>
    </section>
  );
};

export default ShowcaseCard;
