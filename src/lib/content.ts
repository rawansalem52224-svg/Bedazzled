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
  // Organization name, shown in the nav bar and footer.
  orgName: "Bedazzled",

  // Contact details, shown in the footer.
  contact: {
    email: "hello@bedazzledforchange.org",
    instagramHandle: "@shop.bedazzled.co",
    instagramUrl: "https://www.instagram.com/shop.bedazzled.co",
    location: "South Riding, Virginia",
  },

  // The big section at the top of the homepage.
  hero: {
    eyebrow: "South Riding, Virginia",
    headline: "Stitching awareness, one rhinestone at a time",
    body: "Bedazzled is a nonprofit raising visibility for humanitarian and civil rights causes through handcrafted art donations and community advocacy.",
  },

  // The three numbers shown in the blue band on the homepage.
  stats: [
    { label: "Art pieces donated", value: "120+" },
    { label: "Raised for partner nonprofits", value: "$85k" },
    { label: "Active volunteer artists", value: "40" },
  ],

  // The three "Art with a purpose" cards on the homepage.
  // "icon" must be one of: sparkles, heartHandshake, users
  pillars: [
    {
      icon: "sparkles",
      title: "Handcrafted advocacy",
      body: "Every rhinestone is placed by hand. Each finished piece is auctioned or sold, with proceeds funding partner organizations.",
    },
    {
      icon: "heartHandshake",
      title: "Community-first",
      body: "We work directly with grassroots organizations addressing civil rights and humanitarian needs in our region and beyond.",
    },
    {
      icon: "users",
      title: "Open to everyone",
      body: "No experience required. Our volunteer program teaches the craft while building a community around shared causes.",
    },
  ],

  // The quote cards in the "Voices behind the work" section.
  testimonials: [
    {
      name: "Maria G.",
      role: "Volunteer artist",
      quote:
        "I joined with zero experience and left my first workshop with a piece I was proud of. This community made me feel like an artist.",
      initials: "MG",
    },
    {
      name: "Jordan R.",
      role: "Monthly donor",
      quote:
        "Knowing exactly which organizations my donation supports, every month, is what keeps me giving. Transparent and genuinely impactful.",
      initials: "JR",
    },
    {
      name: "Aisha K.",
      role: "Gala attendee",
      quote:
        "The Sparkle for Solidarity Gala was unlike any fundraiser I've been to. The art auction alone told a story words couldn't.",
      initials: "AK",
    },
  ],

  // The scrolling text strip at the very top of every page.
  tickerMessages: [
    "120+ art pieces donated",
    "Volunteer applications open",
    "Sparkle for Solidarity Gala — September 12",
    "Every rhinestone funds real change",
  ],

  // Text on the Donate page.
  donatePage: {
    headline: "Support the mission",
    body: "Every donation funds partner organizations working on humanitarian and civil rights causes.",
    legalNote:
      "Bedazzled is a 501(c)(3) nonprofit. Donations are tax-deductible to the extent allowed by law.",
  },

  // Text on the Volunteer page.
  volunteerPage: {
    headline: "Join us",
    body: "No experience required. We'll teach you the craft, and you'll join a community building awareness for causes that matter.",
  },

  // Text in the site footer.
  footer: {
    tagline:
      "Raising awareness for humanitarian and civil rights causes through handcrafted rhinestone art and community advocacy.",
    copyrightNote: "A 501(c)(3) nonprofit organization.",
  },
};
