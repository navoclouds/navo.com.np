import ShowcaseCard from "@/components/ui/ShowcaseCard";

const page = () => {
  return (
    <main className="w-full">
      <ShowcaseCard
        data={{
          heading: "Navo Services",
          subheading: "Craft Behind Every Solution.",
          description:
            "Design, engineering, software, and AI - built with purpose.",
          cover: "/assets/services.avif",
        }}
        index={0}
      />
    </main>
  );
};

export default page;
