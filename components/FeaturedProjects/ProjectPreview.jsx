import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { floatLoop } from "./animations";

export default function ProjectPreview({ project }) {
  const [failed, setFailed] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Hover lift is desktop-only.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const update = () => setIsDesktop(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);

    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return (
    <motion.div
      variants={floatLoop}
      initial={false}
      animate="float"
    >
      <motion.div
        whileHover={isDesktop ? { y: -6 } : undefined}
        className="rounded-2xl bg-gradient-to-br from-accent/70 via-line to-line/40 p-px shadow-[var(--shadow)]"
      >
        <div className="overflow-hidden rounded-2xl bg-surface">
          {/* Browser chrome */}
          <div className="flex items-center gap-2 border-b border-line bg-surface-soft px-4 py-3">
            <span className="size-2.5 rounded-full bg-muted/40" />
            <span className="size-2.5 rounded-full bg-muted/40" />
            <span className="size-2.5 rounded-full bg-muted/40" />

            <span className="ml-2 truncate font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {project.title}
            </span>
          </div>

          {/* Project screenshot */}
          <div className="relative aspect-video bg-surface-soft">
            {failed ? (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-surface-soft via-surface to-accent-soft p-6 text-center">
                <span className="font-heading text-lg font-bold text-muted sm:text-xl">
                  {project.title}
                </span>
              </div>
            ) : (
              <Image
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover object-top"
                onError={() => setFailed(true)}
              />
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}