/**
 * Every position people can apply for. Add a new one here (and to the
 * "position" check in supabase/schema.sql) to give it its own tab in the
 * admin dashboard.
 */
export const POSITIONS = {
  volunteer: {
    label: "Volunteer",
    plural: "Volunteers",
    /** Volunteers can apply without making an account. */
    requiresAccount: false,
  },
  blog_writer: {
    label: "Blog writer",
    plural: "Blog writers",
    /** Approved writers get a dashboard to write posts, so they need an account. */
    requiresAccount: true,
  },
} as const;

export type PositionId = keyof typeof POSITIONS;

export const POSITION_IDS = Object.keys(POSITIONS) as PositionId[];

export function isPositionId(value: string): value is PositionId {
  return value in POSITIONS;
}

export const VOLUNTEER_INTERESTS = [
  "Art making",
  "Event help",
  "Social media and photos",
  "Outreach to partner organizations",
];
