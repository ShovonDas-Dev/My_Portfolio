import About from "@/components/About/About";
import Contact from "@/components/Contact/Contact";
import DevelopmentJourney from "@/components/DevelopmentJourney/DevelopmentJourney";
import Education from "@/components/Education/Education";
import Expertise from "@/components/Expertise/Expertise";
import FeaturedProjects from "@/components/FeaturedProjects/FeaturedProjects";
import Hero from "@/components/Hero/Hero";
// import Projects from "@/components/Projects/Projects";

export default function Page() {
  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <Education />
      {/* <Projects /> */}
      <FeaturedProjects />
      <DevelopmentJourney />
      <Contact />
    </>
  );
}
