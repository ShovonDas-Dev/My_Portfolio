// All Framer Motion variants for the Education section live here.
// The "reduced" versions keep a simple fade: no movement, no pulse, no stagger.

// Animate only once, when 20% of the header or column is visible.
export const viewportOnce = { once: true, amount: 0.2 };

export const animations = {
  // Section header: fade in while sliding up.
  header: {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  },
  // Stagger makes the column header and timeline appear one after another.
  column: {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.05 },
    },
  },
  // Stagger makes the cards inside a column appear one after another.
  timeline: {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  },
  card: {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  },
  cardHover: { y: -4 },
  // The "Ongoing" node pulses in a loop.
  pulse: {
    animate: { scale: [1, 1.55, 1], opacity: [1, 0.6, 1] },
    transition: { duration: 1.8, ease: "easeOut", repeat: Infinity },
  },
};

export const reducedAnimations = {
  header: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.2 } },
  },
  column: { hidden: {}, visible: {} },
  timeline: { hidden: {}, visible: {} },
  card: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.2 } },
  },
  cardHover: undefined,
  pulse: null,
};
