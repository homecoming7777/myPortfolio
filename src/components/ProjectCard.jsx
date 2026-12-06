import { ArrowUpRight } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

// "https://www.example.com/x" -> "example.com" (shown in the browser bar)
const hostOf = (url) => {
   try {
      return new URL(url).hostname.replace(/^www\./, "");
   } catch {
      return "";
   }
};

export default function ProjectCard({ projects, reverse = false }) {
   const host = projects.link ? hostOf(projects.link) : "";

   // feeds the cursor position to the glow in index.css
   const handleMove = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
   };

   const screenshot = (
      <div
         onMouseMove={handleMove}
         className="spotlight group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] shadow-2xl transition-colors duration-300 hover:border-[#D7263D]"
      >
         <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden="true">
               <span className="h-2.5 w-2.5 rounded-full bg-white/20"></span>
               <span className="h-2.5 w-2.5 rounded-full bg-white/20"></span>
               <span className="h-2.5 w-2.5 rounded-full bg-white/20"></span>
            </span>
            <span className="mx-auto max-w-[60%] truncate rounded-md bg-white/5 px-3 py-0.5 text-xs text-gray-400">
               {host || projects.title}
            </span>
            <span className="w-[42px]" aria-hidden="true"></span>
         </div>

         <div className="aspect-video overflow-hidden">
            {projects.Project_image ? (
               <img
                  src={projects.Project_image}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  alt={`${projects.title} preview`}
                  loading="lazy"
                  decoding="async"
               />
            ) : (
               // no screenshot: show the app's role dashboards as a small diagram
               <div className="hero-grid-soft flex h-full w-full flex-col items-center justify-center gap-5 p-6">
                  <p className="bbh-sans-bogle-regular text-2xl text-white sm:text-3xl">{projects.title}</p>
                  <ul className="flex flex-wrap justify-center gap-3">
                     {(projects.roles || []).map((role) => (
                        <li
                           key={role}
                           className="rounded-lg border border-[#D7263D]/60 bg-[#D7263D]/10 px-4 py-2 text-sm font-semibold text-white"
                        >
                           {role} dashboard
                        </li>
                     ))}
                  </ul>
                  <p className="text-xs text-gray-400">React + TypeScript front end · Laravel REST API</p>
               </div>
            )}
         </div>
      </div>
   );

   return (
      <article
         data-aos="fade-up"
         className={`flex flex-col gap-6 lg:items-center lg:gap-12 ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"}`}
      >
         <div className="lg:w-3/5">
            {projects.link ? (
               // the button below is the accessible link; this one is a bigger click target
               <a
                  href={projects.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="block cursor-none"
               >
                  {screenshot}
               </a>
            ) : (
               screenshot
            )}
         </div>

         <div className="lg:w-2/5">
            <h3 className="bbh-sans-bogle-regular text-3xl text-white sm:text-4xl">
               {projects.title}
            </h3>

            <ul className="mt-4 flex flex-wrap gap-2">
               {projects.stack.map((tech, index) => (
                  <li
                     key={index}
                     className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5"
                  >
                     <img src={tech.img} className="h-5 w-5 object-contain" alt={tech.name} title={tech.name} loading="lazy" />
                  </li>
               ))}
            </ul>

            <p className="mt-5 max-w-md leading-relaxed text-gray-300">
               {projects.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
               {projects.link ? (
                  <a
                     href={projects.link}
                     target="_blank"
                     rel="noopener noreferrer"
                     aria-label={`Live demo: ${projects.title}`}
                     className="inline-flex cursor-none items-center gap-2 rounded-full bg-[#D7263D] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-black"
                  >
                     Live demo
                     <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
               ) : null}
               {projects.repo ? (
                  <a
                     href={projects.repo}
                     target="_blank"
                     rel="noopener noreferrer"
                     aria-label={`Source code: ${projects.title}`}
                     className="inline-flex cursor-none items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
                  >
                     <FontAwesomeIcon icon={faGithub} aria-hidden="true" />
                     Code
                  </a>
               ) : null}
            </div>
         </div>
      </article>
   );
}