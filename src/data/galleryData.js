// Enhanced gallery data with categories and metadata
import img from "../assets/img/gallery/gallery.js";

export const galleryData = {
  featured: [
    { id: "lady-ada-1", img: img.lady_ada_1, alt: "Lady Ada - Empowering Women in Tech", event: "Lady Ada", category: "Events", tags: ["featured", "lady-ada", "women-in-tech"] },
    { id: "lady-ada-2", img: img.lady_ada_2, alt: "Lady Ada - Innovation & Leadership", event: "Lady Ada", category: "Events", tags: ["featured", "lady-ada", "leadership"] },
    { id: "lady-ada-3", img: img.lady_ada_3, alt: "Lady Ada - Celebrating Achievements", event: "Lady Ada", category: "Events", tags: ["featured", "lady-ada", "celebration"] },
    { id: "lady-ada-4", img: img.lady_ada_4, alt: "Lady Ada - Inspiring the Next Generation", event: "Lady Ada", category: "Events", tags: ["featured", "lady-ada", "inspiration"] },
    { id: "lady-ada-5", img: img.lady_ada_5, alt: "Lady Ada - Collaborative Learning", event: "Lady Ada", category: "Events", tags: ["featured", "lady-ada", "collaboration"] },
    { id: "lady-ada-6", img: img.lady_ada_6, alt: "Lady Ada - Breaking Barriers", event: "Lady Ada", category: "Events", tags: ["featured", "lady-ada", "innovation"] },
    { id: "lady-ada-7", img: img.lady_ada_7, alt: "Lady Ada - Tech Excellence", event: "Lady Ada", category: "Events", tags: ["featured", "lady-ada", "excellence"] },
    { id: "lady-ada-8", img: img.lady_ada_8, alt: "Lady Ada - Community Building", event: "Lady Ada", category: "Events", tags: ["featured", "lady-ada", "community"] },
    { id: "lady-ada-9", img: img.lady_ada_9, alt: "Lady Ada - Future Leaders", event: "Lady Ada", category: "Events", tags: ["featured", "lady-ada", "leadership"] },
  ],
  events: [
    { id: "prodigy-1", img: img.prodigy1, alt: "Prodigy 24 - Opening Ceremony", event: "Prodigy 24", category: "Events", tags: ["prodigy", "ceremony", "opening"] },
    { id: "prodigy-2", img: img.prodigy2, alt: "Prodigy 24 - Technical Competitions", event: "Prodigy 24", category: "Events", tags: ["prodigy", "competition", "technical"] },
    { id: "prodigy-3", img: img.prodigy3, alt: "Prodigy 24 - Team Collaborations", event: "Prodigy 24", category: "Events", tags: ["prodigy", "teamwork", "collaboration"] },
    { id: "prodigy-4", img: img.prodigy4, alt: "Prodigy 24 - Innovation Showcase", event: "Prodigy 24", category: "Events", tags: ["prodigy", "innovation", "showcase"] },
    { id: "prodigy-5", img: img.prodigy5, alt: "Prodigy 24 - Networking Session", event: "Prodigy 24", category: "Events", tags: ["prodigy", "networking", "collaboration"] },
    { id: "prodigy-6", img: img.prodigy6, alt: "Prodigy 24 - Awards Ceremony", event: "Prodigy 24", category: "Events", tags: ["prodigy", "awards", "achievement"] },
    { id: "prodigy-7", img: img.prodigy7, alt: "Prodigy 24 - Workshop Sessions", event: "Prodigy 24", category: "Events", tags: ["prodigy", "workshop", "learning"] },
    { id: "prodigy-8", img: img.prodigy8, alt: "Prodigy 24 - Tech Talks", event: "Prodigy 24", category: "Events", tags: ["prodigy", "talks", "technology"] },
    { id: "prodigy-9", img: img.prodigy9, alt: "Prodigy 24 - Group Activities", event: "Prodigy 24", category: "Events", tags: ["prodigy", "activities", "group"] },
    { id: "prodigy-10", img: img.prodigy10, alt: "Prodigy 24 - Closing Moments", event: "Prodigy 24", category: "Events", tags: ["prodigy", "closing", "celebration"] },
    { id: "ttr-1", img: img.tech_titan_relay1, alt: "Tech Titan Relay - Competition Day", event: "Tech Titan Relay", category: "Events", tags: ["relay", "competition", "challenge"] },
    { id: "ttr-2", img: img.tech_titan_relay2, alt: "Tech Titan Relay - Team Challenges", event: "Tech Titan Relay", category: "Events", tags: ["relay", "teamwork", "technical"] },
    { id: "ttr-3", img: img.tech_titan_relay3, alt: "Tech Titan Relay - Final Showdown", event: "Tech Titan Relay", category: "Events", tags: ["relay", "finale", "victory"] },
  ],
  workshops: [
    { id: "hoc-1", img: img.hour_of_code1, alt: "Hour of Code - Learning Session", event: "Hour of Code", category: "Workshops", tags: ["coding", "education", "learning"] },
    { id: "hoc-2", img: img.hour_of_code2, alt: "Hour of Code - Coding Workshop", event: "Hour of Code", category: "Workshops", tags: ["coding", "workshop", "hands-on"] },
    { id: "hoc-3", img: img.hour_of_code3, alt: "Hour of Code - Student Engagement", event: "Hour of Code", category: "Workshops", tags: ["coding", "students", "engagement"] },
    { id: "hoc-4", img: img.hour_of_code4, alt: "Hour of Code - Mentorship Program", event: "Hour of Code", category: "Workshops", tags: ["coding", "mentorship", "guidance"] },
    { id: "hoc-5", img: img.hour_of_code5, alt: "Hour of Code - Collaborative Coding", event: "Hour of Code", category: "Workshops", tags: ["coding", "collaboration", "teamwork"] },
    { id: "hoc-6", img: img.hour_of_code6, alt: "Hour of Code - Achievement Celebration", event: "Hour of Code", category: "Workshops", tags: ["coding", "achievement", "success"] },
    { id: "cat-1", img: img.code_any_time1, alt: "Code Anytime - 24/7 Learning", event: "Code Anytime", category: "Workshops", tags: ["coding", "flexible", "continuous"] },
    { id: "cat-2", img: img.code_any_time2, alt: "Code Anytime - Flexible Sessions", event: "Code Anytime", category: "Workshops", tags: ["coding", "flexible", "sessions"] },
    { id: "cat-3", img: img.code_any_time3, alt: "Code Anytime - Community Support", event: "Code Anytime", category: "Workshops", tags: ["coding", "community", "support"] },
  ],
  competitions: [
    { id: "shr-1", img: img.sherlocked1, alt: "Sherlocked - Mystery Challenge", event: "Sherlocked", category: "Competitions", tags: ["mystery", "challenge", "detective"] },
    { id: "shr-2", img: img.sherlocked2, alt: "Sherlocked - Problem Solving", event: "Sherlocked", category: "Competitions", tags: ["mystery", "problems", "analytical"] },
    { id: "shr-3", img: img.sherlocked3, alt: "Sherlocked - Team Strategy", event: "Sherlocked", category: "Competitions", tags: ["mystery", "strategy", "teamwork"] },
    { id: "shr-4", img: img.sherlocked4, alt: "Sherlocked - Investigation Mode", event: "Sherlocked", category: "Competitions", tags: ["mystery", "investigation", "detective"] },
    { id: "shr-5", img: img.sherlocked5, alt: "Sherlocked - Clue Discovery", event: "Sherlocked", category: "Competitions", tags: ["mystery", "clues", "discovery"] },
    { id: "shr-6", img: img.sherlocked6, alt: "Sherlocked - Victory Moments", event: "Sherlocked", category: "Competitions", tags: ["mystery", "victory", "achievement"] },
  ]
};

// Utility function to get all images
export const getAllImages = () => [
  ...galleryData.featured,
  ...galleryData.events,
  ...galleryData.workshops,
  ...galleryData.competitions
];

// Utility function to get images by category
export const getImagesByCategory = (category) => {
  if (category === 'all') return getAllImages();
  return galleryData[category] || [];
};
