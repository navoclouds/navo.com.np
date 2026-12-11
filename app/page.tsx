import InfoSection from "@/components/ui/InfoSection";
import Hero from "@/components/Home/Hero";
import { info, projects, services, solutions } from "@/data/home/home";
import ThreeColGridShowcase from "@/components/ui/ThreeColGridShowcase";
import ShowcaseCard from "@/components/ui/ShowcaseCard";
import HorizontalScroll from "@/components/ui/HorizontalScroll";
import Projects from "@/components/Home/Projects";
import ContactRef from "@/components/reusables/ContactRef";

const page = () => {
  const serviceTitle = {
    heading: "Services",
    description:
      "We build websites, software, mobile apps, and AI solutions to help businesses grow and work smarter.",
    additional: {
      button: "Start Now",
      link: "/contact",
      buttonStyle: {
        margin: "0",
      },
    },
  };

  return (
    <main className="overflow-x-clip">
      <Hero />
      <section className="w-full bg-gray-100">
        <InfoSection data={info} />
      </section>
      <ThreeColGridShowcase
        data={[serviceTitle, ...services]}
        style={{ backgroundColor: "#f7f7f7" }}
      />
      <HorizontalScroll contentWidth={`${solutions.length * 100}vw`} top={0}>
        {solutions?.map((elem, index) => (
          <ShowcaseCard data={elem} key={index} index={index} />
        ))}
      </HorizontalScroll>

      <Projects top={53} data={projects} />

      <ContactRef />
    </main>
  );
};

export default page;
