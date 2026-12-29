import { FiGithub, FiExternalLink } from "react-icons/fi";
import AccordionGallery from "../components/AccordionGallery";

const allProjects = [
  {
    id: 1,
    title: "Portfolio Website",
    category: "Frontend",
    description:
      "A modern, animated portfolio built with React and Tailwind CSS showcasing design proficiency in technologies such as React and Tailwind.",
    tech: ["React", "Tailwind CSS", "JavaScript", "Anime.js"],
    accent: "#00E5FF",
    github: "https://github.com/JashwanthK-28/portfolio",
    live: "#",
  },
  {
    id: 2,
    title: "Gesture Controlled Mouse",
    category: "ML Project",
    description:
      "A web application that controls the mouse cursor using hand gestures captured through a webcam. Leveraging MediaPipe for real-time hand tracking and OpenCV for image processing.",
    tech: ["HTML", "CSS", "JavaScript", "MediaPipe", "OpenCV"],
    accent: "#FFDE00",
    github: "https://github.com/JashwanthK-28/GestureControlledMouse",
    live: "#",
  },
  {
    id: 3,
    title: "Full Stack Music Player",
    category: "Full Stack",
    description:
      "A feature-rich music player web application built with MERN stack (MongoDB, Express.js, React, Node.js). Users can stream music, create playlists, and manage their music library.",
    tech: ["React", "CSS3", "Node.js", "Express", "MongoDB"],
    accent: "#C490FF",
    github: "https://github.com/JashwanthK-28/fullstack-music-player",
    live: "#",
  },
  {
    id: 4,
    title: "ShowMax",
    category: "Full Stack",
    description:
      "A full-stack movie ticket booking web application with real-time seat selection, Stripe payments, automated email notifications, and a role-protected admin dashboard.",
    tech: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Inngest",
      "Stripe",
      "Clerk",
    ],
    accent: "#FF5E5B",
    github: "https://github.com/JashwanthK-28/ShowMax",
    live: "https://showmax-sigma.vercel.app/",
  },
];

export default function Projects() {
  const galleryItems = allProjects.map((project) => ({
    label: project.title,
    style: { backgroundColor: project.accent },
    content: (isActive) => (
      <div
        className="flex h-full w-full flex-col justify-between p-5 sm:p-7 overflow-hidden"
        style={{ backgroundColor: isActive ? "#FFFFFF" : project.accent }}
      >
        {isActive ? (
          <>
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span
                  className="text-xs font-mono font-bold px-3 py-1 text-black border-2 border-black shadow-nb-sm uppercase whitespace-nowrap"
                  style={{ backgroundColor: project.accent }}
                >
                  {project.category}
                </span>
                <span className="font-display text-3xl text-black/25 select-none">
                  {String(project.id).padStart(2, "0")}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display tracking-tight uppercase text-black mb-3">
                {project.title}
              </h3>
              <p className="text-neutral-800 font-medium text-sm leading-relaxed mb-5 line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] text-black bg-paper border-2 border-black px-2 py-0.5 font-mono font-bold whitespace-nowrap"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t-2 border-black pt-4">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 bg-white border-[3px] border-black shadow-nb-sm text-black font-mono font-bold px-4 py-2 text-xs uppercase hover:bg-accent hover:-translate-y-0.5 transition-all"
              >
                <FiGithub size={15} /> Code
              </a>
              {project.live && project.live !== "#" && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 bg-black text-accent border-[3px] border-black shadow-nb-sm font-mono font-bold px-4 py-2 text-xs uppercase hover:bg-nb-cyan hover:text-black hover:-translate-y-0.5 transition-all"
                >
                  Live Demo <FiExternalLink size={14} />
                </a>
              )}
            </div>
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-between py-2 text-black">
            <span className="font-display text-2xl">
              {String(project.id).padStart(2, "0")}
            </span>
            <span className="font-display text-base sm:text-lg uppercase tracking-wider whitespace-nowrap max-[520px]:whitespace-normal max-[520px]:text-center min-[521px]:[writing-mode:vertical-rl] min-[521px]:rotate-180">
              {project.title}
            </span>
            <span className="font-mono text-[10px] font-bold uppercase opacity-75">
              +
            </span>
          </div>
        )}
      </div>
    ),
  }));

  return (
    <div className="bg-paper">
      {/* Header */}
      <section className="pt-28 pb-10 max-w-7xl mx-auto px-6">
        <div className="section-tag">My Work</div>
        <h1 className="text-6xl md:text-8xl font-display tracking-tight uppercase text-black mb-6">
          PROJECTS
        </h1>
        <div className="w-full h-[3px] bg-black" />
      </section>

      {/* React Bits AccordionGallery */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <AccordionGallery
          items={galleryItems}
          defaultIndex={3}
          accentColor="#FFDE00"
          height={440}
          gap={12}
          radius={0}
          expandRatio={0.58}
          tilt={4}
          trigger="hover"
          showLabels={false}
          grayscale={false}
        />
      </section>
    </div>
  );
}
