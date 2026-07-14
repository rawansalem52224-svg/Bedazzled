export type GalleryPiece = {
  slug: string;
  title: string;
  cause: string;
  description: string;
  color: string;
};

export const galleryPieces: GalleryPiece[] = [
  {
    slug: "voices-unbound",
    title: "Voices Unbound",
    cause: "Civil rights",
    description:
      "A rhinestone-bedazzled denim jacket honoring the marchers of the civil rights movement, auctioned to fund legal aid for voting rights cases.",
    color: "#e8583f",
  },
  {
    slug: "safe-harbor",
    title: "Safe Harbor",
    cause: "Refugee support",
    description:
      "A hand-embellished canvas piece raising funds for family reunification services for displaced families.",
    color: "#3e6fa8",
  },
  {
    slug: "her-name-is",
    title: "Her Name Is",
    cause: "Gender-based violence awareness",
    description:
      "A bedazzled portrait series donated to support survivor advocacy programs and emergency shelter funding.",
    color: "#d6537e",
  },
  {
    slug: "unshackled",
    title: "Unshackled",
    cause: "Criminal justice reform",
    description:
      "A rhinestoned sculpture piece created with formerly incarcerated artists to support reentry programs.",
    color: "#a8432e",
  },
  {
    slug: "first-generation",
    title: "First Generation",
    cause: "Education equity",
    description:
      "A commissioned graduation cap series celebrating first-generation students, funding scholarship grants.",
    color: "#f5c451",
  },
  {
    slug: "quiet-storm",
    title: "Quiet Storm",
    cause: "Disability rights",
    description:
      "A tactile, rhinestone-textured piece designed with disabled artists to fund accessibility advocacy work.",
    color: "#2a4f78",
  },
];

export type EventItem = {
  slug: string;
  title: string;
  date: string;
  location: string;
  description: string;
  category: "Fundraiser" | "Workshop" | "Advocacy";
};

export const events: EventItem[] = [
  {
    slug: "sparkle-for-solidarity-gala",
    title: "Sparkle for Solidarity Gala",
    date: "2026-09-12",
    location: "South Riding Community Center, South Riding, VA",
    description:
      "Our annual gala featuring a live art auction of bedazzled pieces, guest speakers from partner civil rights organizations, and dinner.",
    category: "Fundraiser",
  },
  {
    slug: "rhinestone-workshop",
    title: "Community Rhinestone Workshop",
    date: "2026-08-02",
    location: "South Riding Library Meeting Room",
    description:
      "A hands-on workshop teaching the bedazzling technique used in our donated art pieces. Open to volunteers of all skill levels.",
    category: "Workshop",
  },
  {
    slug: "voter-rights-forum",
    title: "Voter Rights Awareness Forum",
    date: "2026-10-03",
    location: "Virtual + South Riding Town Hall",
    description:
      "A community forum on current civil rights legislation, featuring local advocates and a Q&A session.",
    category: "Advocacy",
  },
  {
    slug: "winter-market",
    title: "Winter Art & Advocacy Market",
    date: "2026-12-06",
    location: "South Riding Town Square",
    description:
      "A pop-up market featuring our art pieces alongside partner nonprofits, with proceeds supporting our year-end grant cycle.",
    category: "Fundraiser",
  },
];

export type BlogCategory =
  | "Our Story"
  | "Impact"
  | "Community"
  | "Advocacy"
  | "Behind the Craft";

export const blogCategories: BlogCategory[] = [
  "Our Story",
  "Impact",
  "Community",
  "Advocacy",
  "Behind the Craft",
];

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string[];
  category: BlogCategory;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "why-we-bedazzle",
    title: "Why we bedazzle: turning craft into advocacy",
    date: "2026-06-18",
    category: "Our Story",
    excerpt:
      "Every rhinestone we place by hand is a small act of attention to a cause that deserves more of it. Here's how our art donation model works.",
    content: [
      "It started with a single jacket and a question: what if the time and care that goes into handcrafted art could be redirected toward the causes we can't stop thinking about?",
      "Each piece we create is bedazzled by hand, often over dozens of hours, and auctioned or sold with proceeds going directly to partner organizations working on civil rights and humanitarian issues.",
      "We believe awareness doesn't have to be loud to be effective. Sometimes it's a single, carefully placed piece of glass catching the light in a room, prompting a conversation that leads somewhere important.",
    ],
  },
  {
    slug: "how-bedazzled-started",
    title: "How Bedazzled started in a South Riding living room",
    date: "2026-02-10",
    category: "Our Story",
    excerpt:
      "Before the gala, before the gallery, there was one founder, a hot-glue gun, and a stack of thrifted denim jackets.",
    content: [
      "Bedazzled began quietly, without a business plan or a launch event — just a founder trying to do something tangible with her frustration over the pace of change on issues she cared about.",
      "The first jacket sold at a neighborhood yard sale for $40. That money went to a local legal aid fund the same week.",
      "Today the model is the same, just bigger: handcrafted art, sold or auctioned, funding real organizations doing real work.",
    ],
  },
  {
    slug: "2026-grant-recipients",
    title: "Announcing our 2026 grant recipients",
    date: "2026-05-02",
    category: "Impact",
    excerpt:
      "This spring, proceeds from our art auctions funded four community organizations working on housing, legal aid, and education equity.",
    content: [
      "Thanks to the generosity of our donors and the hours our volunteer artists put into this year's collection, we're able to direct meaningful funding to four organizations doing critical work in our region.",
      "Recipients were selected based on direct community impact, transparency in fund usage, and alignment with our mission of humanitarian and civil rights advocacy.",
      "We'll be sharing updates from each partner organization throughout the year.",
    ],
  },
  {
    slug: "85k-milestone",
    title: "Crossing $85,000 raised for partner organizations",
    date: "2026-01-20",
    category: "Impact",
    excerpt:
      "A milestone made possible by volunteers, donors, and buyers who saw the value in art with a purpose behind it.",
    content: [
      "When we started tracking total funds raised, $85,000 felt like a distant number. Reaching it this quarter is a reflection of steady, patient work rather than any single big event.",
      "Every dollar traces back to a specific piece, a specific buyer, and a specific organization that received it.",
      "Thank you to everyone who has been part of getting us here.",
    ],
  },
  {
    slug: "volunteer-spotlight-maria",
    title: "Volunteer spotlight: Maria's first bedazzled jacket",
    date: "2026-04-14",
    category: "Community",
    excerpt:
      "Maria joined our volunteer program six months ago with no rhinestoning experience. Here's what she learned along the way.",
    content: [
      "\"I didn't think of myself as an artist,\" Maria says. \"I just wanted to do something with my hands that felt connected to what I care about.\"",
      "Six months and one completed denim jacket later, Maria now leads our monthly beginner workshops.",
      "Her piece will be featured in this year's Sparkle for Solidarity Gala auction.",
    ],
  },
  {
    slug: "gala-recap-2025",
    title: "2025 gala recap: what your tickets funded",
    date: "2025-11-15",
    category: "Community",
    excerpt:
      "Last year's Sparkle for Solidarity Gala brought together 140 guests, 18 auction pieces, and one very full room.",
    content: [
      "Every seat at last year's gala was filled by someone who chose to spend an evening supporting this work in person.",
      "The live auction alone raised $22,000, split across three partner organizations chosen by our board that quarter.",
      "We're already planning this year's gala with even more volunteer-made pieces on the block.",
    ],
  },
  {
    slug: "voting-rights-update",
    title: "A legislative update on voting rights access",
    date: "2026-03-22",
    category: "Advocacy",
    excerpt:
      "What's changed this session, and why our partner legal aid organizations say the details matter more than ever.",
    content: [
      "Civil rights legislation rarely makes headlines outside of election years, but the procedural changes happening right now will shape access for years to come.",
      "We asked our partner legal aid organization to break down what's actually changed and who it affects most.",
      "Awareness is the first step. Their casework is the second.",
    ],
  },
  {
    slug: "why-awareness-work-matters",
    title: "Why awareness work matters as much as direct aid",
    date: "2025-12-08",
    category: "Advocacy",
    excerpt:
      "Funding is only half the equation. Here's how we think about the visibility side of our mission.",
    content: [
      "It's tempting to measure impact only in dollars raised, but a lot of the organizations we support tell us the visibility matters just as much as the check.",
      "Social conversations shift slowly, and consistent, honest awareness work is part of what makes room for policy change later.",
      "That's why every piece we make carries the story of the cause it supports, not just its price tag.",
    ],
  },
  {
    slug: "anatomy-of-a-bedazzled-jacket",
    title: "The anatomy of a bedazzled jacket, start to finish",
    date: "2026-07-01",
    category: "Behind the Craft",
    excerpt:
      "From thrifted denim to finished auction piece: a look at the roughly 30-hour process behind each jacket.",
    content: [
      "Every jacket starts secondhand. We never bedazzle new garments — part of the ethos here is giving worn things a second purpose.",
      "Design comes next: a rough sketch, a color plan tied to the cause the piece will support, then hours of hand-placed rhinestones.",
      "The last step is always the same: a small embroidered tag naming the cause the piece funds, sewn in before it ever reaches an auction table.",
    ],
  },
  {
    slug: "choosing-a-palette",
    title: "How we choose a color palette for each piece",
    date: "2025-10-30",
    category: "Behind the Craft",
    excerpt:
      "Color isn't decoration here — it's shorthand. Here's how our volunteer artists connect a palette to a cause.",
    content: [
      "Before anyone picks up a rhinestone, we talk through what the piece is raising money for and what that cause feels like.",
      "A piece funding refugee resettlement might lean toward calm blues; one supporting a youth program might take on warmer, brighter tones.",
      "It's a small detail most buyers never ask about, but it shapes every piece we make.",
    ],
  },
];
