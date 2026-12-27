/**
 * Central image references for the International Focus corporate website.
 *
 * These are temporary stock-photo assets. Replace the files with approved
 * International Focus photography when it becomes available.
 *
 * Keep alt text descriptive of the image itself. Do not imply that stock
 * photography depicts actual International Focus projects or personnel.
 */
export const SITE_IMAGES = {
  homeHero: {
    src: "/images/home/engineering-hero.jpg",
    alt: "Close-up view of an electronics circuit board and engineering components.",
    temporary: true,
  },

  peopleDevelopment: {
    handsOnEngineering: {
      src: "/images/people/hands-on-engineering.jpg",
      alt: "Hands carrying out practical electronics and engineering work.",
      temporary: true,
    },
    electronicsPractice: {
      src: "/images/people/electronics-practice.jpg",
      alt: "Electronics components arranged for practical engineering work.",
      temporary: true,
    },
  },

  oblivion: {
    src: "/images/oblivion/circuit-board.jpg",
    alt: "Detailed view of an electronic circuit board.",
    temporary: true,
  },

  altair: {
    src: "/images/altair/drone-operations.jpg",
    alt: "Unmanned aerial vehicle photographed during outdoor operations.",
    temporary: true,
  },
} as const;
