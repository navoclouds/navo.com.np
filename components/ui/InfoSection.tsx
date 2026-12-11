import React from "react";

interface Info {
  heading: string;
  description: string;
}

const InfoSection = ({ data }: { data: Info[] }) => {
  return (
    <section className="w-full min-h-screen flex items-center px-8 py-16">
      <div className="w-full max-w-7xl mx-auto flex justify-end  ">
        <div className="w-full max-w-4xl flex flex-col gap-4 md:gap-6">
          {data.map((elem: Info, index: number) => (
            <div
              className={`w-full flex ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
              key={index}
            >
              <div className="w-full max-w-sm text-left flex flex-col gap-2 md:gap-4">
                <h2 className="text-3xl w-full md:text-4xl xl:text-5xl font-bold">
                  {elem.heading}
                </h2>
                <p className="text-base lg:text-lg text-gray-800">
                  {elem.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InfoSection;
