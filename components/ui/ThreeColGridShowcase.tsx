import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CSSProperties } from "react";

interface Style extends CSSProperties {
  alignText?: "left" | "center" | "right" | "justify";
}

interface Data {
  heading?: string;
  subheading?: string;
  description?: string;
  additional?: {
    button?: string;
    link?: string;
    buttonStyle?: CSSProperties;
    style?: Style;
  };
  cover?: string;
}

interface ThreeColGridShowcaseProps {
  style?: CSSProperties;
  data: Data[];
}

const ThreeColGridShowcase = ({ style, data }: ThreeColGridShowcaseProps) => {
  return (
    <section
      className="w-full grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:gap-4 sm:p-4 lg:grid-cols-3"
      style={style || {}}
    >
      {data?.map((elem, index) => (
        <div
          className="w-full hover:shadow transition-all duration-300 overflow-hidden group relative aspect-square"
          key={index}
        >
          {elem.cover && (
            <Image
              src={elem.cover}
              alt={elem.heading || elem.subheading || "Showcase image"}
              className="absolute w-full h-full inset-0 z-0 transition-all object-cover object-bottom duration-300 group-hover:scale-105"
              width={400}
              height={400}
            />
          )}

          <div
            className="w-full relative h-full backdrop-blur-xs group-hover:backdrop-blur-none gap-3 lg:gap-4 inset-0 flex flex-col p-6 sm:p-8"
            style={elem.additional?.style}
          >
            {elem.heading && (
              <h2 className="text-3xl w-full sm:text-3xl lg:text-4xl xl:text-5xl font-bold">
                {elem.heading}
              </h2>
            )}

            {elem.subheading && (
              <h3 className="text-xl mx-auto sm:text-xl lg:text-2xl xl:text-3xl font-semibold">
                {elem.subheading}
              </h3>
            )}

            {elem.description && (
              <div
                className="w-full text-sm sm:text-base lg:text-lg text-left flex flex-col gap-2 md:gap-4"
                dangerouslySetInnerHTML={{ __html: elem.description }}
              />
            )}

            {elem.additional?.button && (
              <Link
                href={elem.additional.link || "#"}
                style={elem.additional.buttonStyle}
                className="w-fit text-base mx-auto flex transition-all duration-300 hover:scale-101 hover:shadow-lg items-center gap-2 lg:text-base xl:text-lg border-2 bg-white text-gray-800 rounded-full px-5 py-2 sm:px-4 sm:py-1.5"
              >
                {elem.additional.button}
                <ArrowRight className="w-5 h-5" />
              </Link>
            )}
          </div>
        </div>
      ))}
    </section>
  );
};

export default ThreeColGridShowcase;
