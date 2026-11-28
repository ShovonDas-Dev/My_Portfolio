"use client";

import { motion, useReducedMotion } from "framer-motion";
import { educationSection } from "@/data/educationData";
import { animations, reducedAnimations, viewportOnce } from "./animations";
import EducationHeader from "./EducationHeader";
import ColumnHeader from "./ColumnHeader";
import EducationCard from "./EducationCard";
import CourseCard from "./CourseCard";

// Two equal columns on desktop; stacked Education then Courses on mobile.
export default function Education() {
  const prefersReducedMotion = useReducedMotion();
  const motionStyles = prefersReducedMotion ? reducedAnimations : animations;

  // Columns are described here only to keep the JSX short and readable.
  const columns = [
    { key: "education", data: educationSection.education, theme: "education", Card: EducationCard },
    { key: "courses", data: educationSection.courses, theme: "courses", Card: CourseCard },
  ];

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="section-anchor relative overflow-hidden bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />

      <div className="container-page">
        <EducationHeader
          content={educationSection}
          variants={motionStyles.header}
          viewport={viewportOnce}
        />

        <div className="education-grid">
          {columns.map(({ key, data, theme, Card }) => (
            <motion.div
              key={key}
              variants={motionStyles.column}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className={`education-column education-column--${theme}`}
            >
              <ColumnHeader column={data} variants={motionStyles.header} />

              <motion.ol
                variants={motionStyles.timeline}
                className="education-timeline"
              >
                {data.items.map((item) => (
                  <Card
                    key={item.id}
                    item={item}
                    variants={motionStyles.card}
                    hoverVariants={motionStyles.cardHover}
                    pulseAnimation={item.isCurrent ? motionStyles.pulse : null}
                  />
                ))}
              </motion.ol>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
