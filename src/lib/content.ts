/**
 * SITE CONTENT
 * ============
 * This is the one file to edit for almost all the words and numbers on the
 * website. Everything else (gallery pieces, events, blog posts) lives in
 * `src/lib/data.ts` — this file is for the shorter bits of copy: hero text,
 * stats, footer info, etc.
 *
 * How to edit:
 * - Only change the text INSIDE the quote marks " ".
 * - Keep every comma, colon, and bracket ({ } [ ]) exactly where it is.
 * - After saving, refresh the site in your browser to see the change
 *   (if `npm run dev` is running).
 *
 * If you break the formatting by accident, the site will show an error in
 * the terminal telling you which line has the problem — undo your last
 * change and try again.
 */

export const siteContent = {
  // Organization name, shown in the nav bar, footer and browser tabs.
  orgName: "Bedazzled Youth",

  // Contact details, shown in the footer.
  // Leave email as "" to hide it until the new Gmail address is ready.
  contact: {
    email: "bedazzledyouth.org@gmail.com",
    instagramHandle: "@shop.bedazzled.co",
    instagramUrl: "https://www.instagram.com/shop.bedazzled.co",
    location: "South Riding, Virginia",
  },

  // The big section at the top of the homepage.
  // "headline" is the tagline. Swap in any option you like.
  hero: {
    eyebrow: "South Riding, Virginia",
    headline: "Political art that sparkles on purpose.",
    body: "Bedazzled Youth is a youth-led project raising visibility for humanitarian and civil rights causes through handcrafted art donations and community advocacy.",
  },

  // The three numbers shown in the blue band on the homepage.
  // Only use numbers you can back up.
  stats: [
    { label: "Original pieces donated", value: "3" },
    { label: "People following the work", value: "500+" },
    { label: "Year founded", value: "2024" },
  ],

  // The three "Art with a purpose" cards on the homepage.
  // "icon" must be one of: sparkles, heartHandshake, users
  pillars: [
    {
      icon: "sparkles",
      title: "Art that says something",
      body: "Each piece is political art, embellished by hand with rhinestones, made to draw people toward an issue they might otherwise scroll past.",
    },
    {
      icon: "heartHandshake",
      title: "Awareness first",
      body: "The goal is to start conversations about humanitarian and civil rights causes, in our community and beyond.",
    },
    {
      icon: "users",
      title: "Built to grow",
      body: "Bedazzled Youth is working toward official nonprofit status so it can support causes directly.",
    },
  ],

  // Quote cards in the "Voices behind the work" section.
  // The section stays hidden until at least one REAL quote is added here,
  // used with that person's written permission.
  testimonials: [] as {
    name: string;
    role: string;
    quote: string;
    initials: string;
  }[],

  // The scrolling text strip at the very top of every page.
  tickerMessages: [
    "Youth-led political art",
    "Based in South Riding, Virginia",
    "Volunteer sign-ups open",
    "Follow along on Instagram",
  ],

  // Text on the Donate page.
  // Keep donationsOpen false until Bedazzled Youth is a registered nonprofit
  // with its own bank account. When it is true, the donation form shows.
  donatePage: {
    donationsOpen: false,
    headline: "Donations open soon",
    body: "Bedazzled Youth is not yet a registered nonprofit, so we aren't accepting donations right now. Once we are, you'll be able to give here.",
    legalNote: "",
  },

  // Text on the Volunteer page.
  volunteerPage: {
    headline: "Join us",
    body: "Bedazzled Youth is rebuilding, and we're looking for students who care about art and humanitarian causes. No experience needed.",
    minorsNote:
      "Volunteers under 18 need a parent or guardian's permission. We'll email them a short form after you sign up.",
    // The Google Form volunteers fill out. Answers go to the Bedazzled Youth Google account.
    googleFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSePQ3DL1vipCywizpOo2LXvYdhgLFOvm6ndDiuqSVswc2DoOQ/viewform",
  },

  // Text on the About page.
  aboutPage: {
    headline: "About Bedazzled Youth",
    paragraphs: [
      "Bedazzled Youth makes political art, embellished by hand with rhinestones, to raise awareness of humanitarian and civil rights causes. Some pieces are donated to support the causes they're about.",
      "Bedazzled Youth was founded in 2024 by Rawan, a 16-year-old junior at Freedom High School in South Riding, Virginia. So far, three original pieces have been donated.",
      "Today, Bedazzled Youth is working toward becoming a registered nonprofit.",
    ],
  },

  // Text in the site footer.
  footer: {
    tagline:
      "Youth-led political art raising awareness for humanitarian and civil rights causes.",
    copyrightNote: "",
  },
};
