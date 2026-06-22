import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { PROJECTS } from "../data/content";

function VideoModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-void/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl aspect-video"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            aria-label="Close video"
            className="absolute -top-12 right-0 text-ivory/80 hover:text-wine-light transition-colors flex items-center gap-2 text-[12px] uppercase tracking-[0.2em]"
          >
            Close <X size={18} />
          </button>
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1`}
            title={project.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ProjectCard({ project, index, onPlay }) {
  const thumbnail = `https://img.youtube.com/vi/${project.youtubeId}/maxresdefault.jpg`;
  const fallback = `https://img.youtube.com/vi/${project.youtubeId}/hqdefault.jpg`;

  return (
    <Reveal delay={index * 0.12} className="group">
      <button
        onClick={() => onPlay(project)}
        className="relative block w-full text-left overflow-hidden bg-charcoal-raised"
        aria-label={`Play ${project.title}`}
      >
        <div className="relative aspect-video overflow-hidden">
          <img
            src={thumbnail}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = fallback;
            }}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-ivory/40 bg-void/30 backdrop-blur-sm group-hover:bg-wine-light group-hover:border-wine-light group-hover:scale-110 transition-all duration-300">
              <Play
                size={24}
                className="text-ivory ml-1 group-hover:text-void transition-colors duration-300"
                fill="currentColor"
              />
            </div>
          </div>

          {/* Frame number */}
          <span className="absolute top-5 left-5 font-display italic text-3xl text-ivory/80">
            {project.number}
          </span>

          <span className="absolute top-5 right-5 text-[10px] uppercase tracking-[0.2em] text-ivory/70 border border-ivory/20 px-3 py-1.5 backdrop-blur-sm">
            {project.category}
          </span>
        </div>

        <div className="p-6 sm:p-7">
          <h3 className="font-display text-2xl sm:text-3xl text-ivory leading-tight group-hover:text-wine-light transition-colors duration-300">
            {project.title}
          </h3>
          <p className="mt-3 text-sm sm:text-base text-smoke leading-relaxed max-w-md">
            {project.description}
          </p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.2em] text-ivory/60 group-hover:text-wine-light transition-colors duration-300">
            Watch on YouTube
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </button>
    </Reveal>
  );
}

export default function FeaturedProjects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="work" className="relative py-24 sm:py-36">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <Reveal className="max-w-2xl mb-14 sm:mb-20">
          <p className="text-[12px] uppercase tracking-[0.3em] text-wine-light mb-4">
            Featured Work
          </p>
          <h2 className="font-display font-medium text-4xl sm:text-6xl leading-[0.98] tracking-tight">
            Stories told <span className="italic">through the lens.</span>
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onPlay={setActiveProject}
            />
          ))}
        </div>
      </div>

      <VideoModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
