import { AboutMe } from "../components/AboutMe";
import { Certificate } from "../components/Certificate";
import { Contact } from "../components/Contact";
import { Experience } from "../components/Experience";
import { Nav } from "../components/Nav";
import { Project } from "../components/Project";

export const HomePage = () => {
  return (
    <>
      <div className="mx-auto lg:min-h-screen md:min-h-auto  pl-6 md:pr-6 lg:pr-0 py-12 md:pl-12 md:py-0 lg:pl-24 lg:py-0 bg-gradient-to-b from-[#0f172a] to-[#1e293b]">
        <div className=" lg:flex lg:justify-between lg:gap-4  ">
          <Nav />
          <div className="lg:w-2/3 lg:h-screen lg:overflow-y-scroll pr-4">
            <section id="ABOUT" >
              <AboutMe />
            </section>

            <section id="EXPERIENCE" >
              <Experience />
            </section>

            <section id="PROJECTS" >
              <Project />
            </section>

            <section id="CERTIFICATES" >
              <Certificate />
            </section>

            <section id="CONTACT" >
              <Contact />
            </section>
          </div>
        </div>
      </div>
    </>
  );
};
