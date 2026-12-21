export type GalleryPiece = {
  slug: string;
  title: string;
  cause: string;
  description: string;
  color: string;
};

// Add one entry per REAL piece. Leave the list empty to show the "coming soon" message.
export const galleryPieces: GalleryPiece[] = [];

export type EventItem = {
  slug: string;
  title: string;
  date: string;
  location: string;
  description: string;
  category: "Fundraiser" | "Workshop" | "Advocacy" | "Art showing";
};

// Add one entry per REAL upcoming event (date as "YYYY-MM-DD").
// Past events are hidden (checked each time the site is rebuilt).
export const events: EventItem[] = [];

export type BlogCategory =
  | "Our Story"
  | "Impact"
  | "Community"
  | "Advocacy"
  | "Behind the Art";

export const blogCategories: BlogCategory[] = [
  "Our Story",
  "Impact",
  "Community",
  "Advocacy",
  "Behind the Art",
];

export function isBlogCategory(value: string): value is BlogCategory {
  return (blogCategories as string[]).includes(value);
}

/** A published story, as shown on the Stories pages. Posts are written in the dashboard. */
export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  /** Sanitized HTML. */
  content: string;
  category: BlogCategory;
  authorName: string;
  coverImage: string | null;
};

/** Events dated today or later, soonest first. */
export function getUpcomingEvents(today: Date = new Date()): EventItem[] {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return events
    .filter((e) => new Date(`${e.date}T00:00:00`) >= start)
    .sort((a, b) => a.date.localeCompare(b.date));
}
