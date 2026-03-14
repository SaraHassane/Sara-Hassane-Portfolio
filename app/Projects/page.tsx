'use client';

import FadeInView from '@/components/FadeInView';
import { PinContainer } from '@/components/ui/3d-pin';
import Image from 'next/image';
import { MagicButton } from '@/components/ui/MagicButton';

const Projects = () => {
  const projectItems = [
    {
      title: "RNÉ JEWELS - Email Marketing Design",
      description: "A single email design created for RNE Jewels, a modern jewelry brand. The design focuses on elegance, balance, and visual clarity, highlighting the brand’s luxurious aesthetic through refined typography, soft color tones, and a clean layout.",
      link: "https://www.figma.com/community/file/1564560705530970780",
      imageSrc: "/RNÉ JEWELS.png",
    },
    {
      title: "Almasy Couture – Landing Page",
      description: "An elegant, high-fidelity Figma design blending fashion photography with a clean, modern layout. Features a striking hero, curated men’s and women’s collections, a brand story section, and a cohesive style guide for a polished, consistent look.",
      link: "https://www.figma.com/design/vjLSZJrUP3P1cpfH4Ac1BD/ALMASY-COUTURE-LANDING-PAGE?node-id=1-59&t=2jWbsWDClwZCINmd-1",
      imageSrc: "/ALMASY COUTURE.png",
    },
    {
      title: "Almasy Cookies",
      description: "An interactive design concept for Almasy Cookies, showcasing a smooth smart prototype animation that brings the brand to life. The project also includes a thumbnail cover and a style guide with consistent colors and typography, making it easy to build upon.",
      link: "https://www.figma.com/community/file/1540018431585518550",
      imageSrc: "/ALMASY COOKIES.png",
    },
    {
      title: "Almasy Bakes",
      description: "This bakery recipes website, built with Django and styled using HTML, CSS, and JavaScript, allows users to explore recipes and share feedback, while admins manage content through the Django admin panel.",
      link: "https://github.com/SaraHassane/Almasy-Bakes",
      imageSrc: "/project1.png",
    },
  


  ];

  return (
    <FadeInView direction="up" delay={180} className="pointer-events-none">
      <section id="projects" className="relative py-10 w-full">

        <div className="xl:w-1/2 px-6 relative text-white mb-8 text-5xl font-stretch-ultra-expanded pl-29 flex justify-baseline pointer-events-none">
          <h1>Projects</h1>
        </div>


        <div className="flex flex-col items-center mx-[10px] px-4  ">
          {projectItems.map((project, index) => (
            <div
              key={index}
              className="flex flex-col-reverse lg:flex-row gap-12 items-center justify-center w-full max-w-5xl flex-wrap md:flex-nowrap"
            >
              {/* LEFT: Title + Description */}
              <div className="text-white w-full md:w-1/2 text-center md:text-left px-2 flex flex-col justify-center items-center md:items-start pointer-events-none">
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="text-base text-white/70 mb-8">{project.description}</p>
              </div>

              {/* RIGHT: Project Card */}
              <PinContainer
                title={project.title}
                href={project.link}
                containerClassName="custom-container"
              >
                <div className="w-[15rem] sm:w-[21rem]  h-[15rem] rounded-2xl bg-gradient-to-br from-purple-800 to-black p-5 flex flex-col justify-between border border-white/10 hover:border-white/20 transition duration-300 pointer-events-auto">
                  <div>
                    <Image
                      src={project.imageSrc}
                      alt={project.title}
                      width={400}
                      height={180}
                      className="rounded-lg w-full h-[11rem] object-cover mb-4"
                    />
                  </div>
                </div>
              </PinContainer>
            </div>
          ))}
        </div>
        <div className='flex justify-center mt-15 mb-[-17] pointer-events-auto'>
          <a href="/#projects">
            <MagicButton
              title="Go Back"
              icon={""}
              position={""}
            />
          </a>
        </div>

      </section>
    </FadeInView>

    
  );
};

export default Projects;
