// ALL content for the Education section lives in this file.
// Edit the copy, dates, results and technology chips here.

export const educationSection = {
  label: "Education",
  title: "Where I learned",
  subtitle: "Formal studies and hands-on training that shaped how I build.",

  // Left column: newest first.
  education: {
    icon: "graduation",
    title: "Education",
    subtitle: "Academic background",
    items: [
      {
        id: "bsc-computer-science",
        degree: "BSc in Computer Science",
        institution: "Uttara University",
        period: "Currently studying",
        status: "Ongoing",
        isCurrent: true,
      },
      {
        id: "diploma-cse",
        degree: "Diploma in Computer Science & Engineering",
        institution: "Bogura Polytechnic Institute",
        period: "Completed 2023",
        status: "Diploma",
        result: "CGPA 3.44 / 4.00",
      },
    ],
  },

  // Right column: newest first.
  courses: {
    icon: "code",
    title: "Courses",
    subtitle: "Professional training",
    items: [
      {
        id: "mern-course",
        course: "Full Stack (MERN) Course",
        provider: "Programming Hero",
        period: "2025–26",
        status: "Course",
        tech: ["MongoDB", "Express.js", "React", "Node.js"],
      },
      {
        id: "full-stack-web",
        course: "Full Stack Web Development",
        provider: "Interactive Cares",
        period: "2024–25",
        status: "Course",
        tech: ["JavaScript", "React"],
      },
    ],
  },
};
