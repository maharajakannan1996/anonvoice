import { Post, Reply, Category } from "@/types/anonvoice";

const ADJECTIVES = [
  "Sleepy", "Grumpy", "Snappy", "Fuzzy", "Bouncy", "Sneaky", "Zippy",
  "Clumsy", "Dizzy", "Fluffy", "Goofy", "Hungry", "Jumpy", "Lazy",
  "Moody", "Nerdy", "Peppy", "Quirky", "Rusty", "Sassy", "Tiny",
  "Wacky", "Zany", "Brave", "Cheeky", "Daring", "Epic", "Fierce"
];

const ANIMALS = [
  "Raccoon", "Otter", "Panda", "Sloth", "Ferret", "Capybara", "Axolotl",
  "Quokka", "Narwhal", "Platypus", "Wombat", "Hedgehog", "Meerkat",
  "Llama", "Alpaca", "Pangolin", "Tapir", "Manatee", "Okapi", "Binturong"
];

export function generateAlias(): string {
  const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  const num = Math.floor(Math.random() * 99) + 1;
  return `${adj} ${animal} #${num}`;
}

export function formatTimestamp(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);

  if (diffSec < 60) return "just now";
  if (diffMin < 60) return `${diffMin} min ago`;
  if (diffHour < 24) return `${diffHour}h ago`;
  return `${Math.floor(diffHour / 24)}d ago`;
}

export const SAMPLE_POSTS: Post[] = [
  {
    id: "1",
    text: "The dining hall pasta has been the same exact recipe since 2019. I timed it — they serve it every 4.2 days. I have a spreadsheet.",
    category: "Dining",
    alias: "Fuzzy Capybara #13",
    timestamp: new Date(Date.now() - 3 * 60 * 1000),
    fireCount: 47,
    sameCount: 31,
    replies: [
      {
        id: "r1",
        text: "The spreadsheet is real, I've seen it posted in the CS discord",
        alias: "Bouncy Narwhal #7",
        timestamp: new Date(Date.now() - 2 * 60 * 1000),
      },
    ],
    userFired: false,
    userSamed: false,
  },
  {
    id: "2",
    text: "Prof Miller genuinely made our midterm open-note AND open-internet and still failed 60% of the class. King behavior honestly.",
    category: "Professors",
    alias: "Sneaky Hedgehog #88",
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    fireCount: 112,
    sameCount: 89,
    replies: [],
    userFired: false,
    userSamed: false,
  },
  {
    id: "3",
    text: "The AC in Westwood Hall broke during finals week for the third year in a row. I think it's haunted.",
    category: "Housing",
    alias: "Grumpy Platypus #42",
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    fireCount: 78,
    sameCount: 55,
    replies: [
      {
        id: "r2",
        text: "It's absolutely haunted. The ghost only appears when you need to study.",
        alias: "Clumsy Meerkat #19",
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
      },
      {
        id: "r3",
        text: "Maintenance told me the part is 'on order' since November. It's June.",
        alias: "Sassy Quokka #3",
        timestamp: new Date(Date.now() - 20 * 60 * 1000),
      },
    ],
    userFired: false,
    userSamed: false,
  },
  {
    id: "4",
    text: "The Spring Fest lineup dropped and somehow they booked a DJ that peaked in 2011. Admin is absolutely cooked.",
    category: "Events",
    alias: "Peppy Axolotl #66",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    fireCount: 203,
    sameCount: 144,
    replies: [],
    userFired: false,
    userSamed: false,
  },
  {
    id: "5",
    text: "Financial aid emailed me about my 'missing documents' that I submitted 6 weeks ago. The attachment they sent was literally empty.",
    category: "Admin",
    alias: "Moody Sloth #27",
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    fireCount: 156,
    sameCount: 201,
    replies: [],
    userFired: false,
    userSamed: false,
  },
  {
    id: "6",
    text: "The library's 'quiet floor' has somehow become where everyone goes to have full phone calls. We need a new social contract.",
    category: "Other",
    alias: "Nerdy Wombat #51",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    fireCount: 94,
    sameCount: 67,
    replies: [],
    userFired: false,
    userSamed: false,
  },
  {
    id: "7",
    text: "Shoutout to the mystery person who leaves motivational sticky notes on the bathroom mirrors in the science building. You're keeping us alive.",
    category: "Other",
    alias: "Zippy Llama #8",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    fireCount: 312,
    sameCount: 178,
    replies: [],
    userFired: false,
    userSamed: false,
  },
  {
    id: "8",
    text: "My professor just posted the syllabus for next semester's course. It has a 'no AI' policy AND a 'no calculators' policy. We're regressing.",
    category: "Professors",
    alias: "Cheeky Pangolin #34",
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
    fireCount: 88,
    sameCount: 43,
    replies: [],
    userFired: false,
    userSamed: false,
  },
];

export const CATEGORIES: Category[] = [
  "All", "Professors", "Dining", "Housing", "Events", "Admin", "Other"
];

export const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  Professors: { bg: "#FFE600", text: "#1A1A1A", border: "#1A1A1A" },
  Dining: { bg: "#FF3D2E", text: "#FFFFFF", border: "#1A1A1A" },
  Housing: { bg: "#4ECDC4", text: "#1A1A1A", border: "#1A1A1A" },
  Events: { bg: "#FF6B35", text: "#FFFFFF", border: "#1A1A1A" },
  Admin: { bg: "#A855F7", text: "#FFFFFF", border: "#1A1A1A" },
  Other: { bg: "#1A1A1A", text: "#FFFFFF", border: "#1A1A1A" },
};
