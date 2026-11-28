// All Framer Motion variants for the Contact section live here.
// The "reduced" versions keep a simple fade: no movement, no pulse, no stagger.

// Animate only once, when 20% of the element is visible.
export const viewportOnce = { once: true, amount: 0.2 };

export const animations = {
  // Stagger makes the header items appear one after another.
  header: {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  },
  item: {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  },
  card: {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  },
  cardHover: { y: -3 },
  cardTap: { scale: 0.97 },
  // The availability dot pulses in a loop.
  pulse: {
    animate: { scale: [1, 1.5, 1], opacity: [1, 0.55, 1] },
    transition: { duration: 1.8, ease: "easeOut", repeat: Infinity },
  },
};

export const reducedAnimations = {
  header: { hidden: {}, visible: {} },
  item: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.2 } },
  },
  card: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.2 } },
  },
  cardHover: undefined,
  cardTap: undefined,
  pulse: null,
};
