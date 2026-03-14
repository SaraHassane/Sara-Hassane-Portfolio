'use client';
import FadeInView from './FadeInView';
import { PinContainer } from './ui/3d-pin';
import Image from 'next/image';
import { MagicButton } from './ui/MagicButton';

const Projects = () => {
  const projectItems = [
    {
      title: "Miss Laverne Extreme Collection - Landing Pgae",
      description: "The Miss Laverne Extreme landing page blends luxury branding with user-centered design to create an immersive fragrance experience. It tells a compelling brand story while driving engagement and conversions.",
      link: "https://www.behance.net/gallery/244122653/Miss-Laverne-Extreme-Collection",
      imageSrc: "/MLEC.png",
    },
    {
      title: "Plantiesta Website",
      description: "A modern plant website designed with a calm, minimal style that creates a natural and lifestyle-focused feel. Soft green tones, subtle blur effects, and clean typography make browsing plant collections and occasion-based categories feel simple, intuitive, and visually engaging.",
      link: "https://www.figma.com/community/file/1589770187858448976/plantiesta-website",
      imageSrc: "/PLANTIESTA.png",
    },
    {
      title: "Modern Dessert Editorial Poster Series",
      description: "A visual poster series exploring desserts through modern editorial composition and bold typography. The project highlights skills in layout systems, color harmony, and image masking while maintaining a consistent, brand-ready design suitable for digital and print.",
      link: "https://www.figma.com/community/file/1582150870463316434/modern-dessert-editorial-poster-series",
      imageSrc: "/THUMBNAIL.png",
    },

    

  ];

  return (
    <FadeInView direction="up" delay={180} className="pointer-events-none">
      <section id="projects" className="relative py-10 w-full scroll-mt-20">
        <div className="h-[1px] w-[95%]  mt-3 mb-10 bg-[linear-gradient(to_right,transparent,_#c084fc,_#22d3ee,_transparent)]" />

        <div className="xl:w-1/2 px-6 relative text-white mb-8 text-5xl font-stretch-ultra-expanded flex justify-baseline pointer-events-none">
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
                <div className="w-[15rem] sm:w-[21rem] h-[15rem] rounded-2xl bg-gradient-to-br from-purple-800 to-black p-5 flex flex-col justify-between border border-white/10 hover:border-white/20 transition duration-300 pointer-events-auto">
                  <div>
                    <Image
                      src={project.imageSrc}
                      alt={project.title}
                      width={400}
                      height={180}
                      className="rounded-lg w-full h-[11rem] object-cover"
                    />
                  </div>
                </div>
              </PinContainer>
            </div>
          ))}
        </div>
        <div className='flex justify-center mt-15 mb-[-17] pointer-events-auto'>
          <a href="/Projects">
            <MagicButton
              title="More Projects"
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
