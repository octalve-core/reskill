export const programmes = [
  {
    slug: "digital-literacy",
    title: "Digital Literacy",
    category: "Foundations",
    icon: "monitor",
    description:
      "Build confidence using digital tools for everyday work, learning and business.",
    topics: [
      "Computer and internet essentials",
      "Digital collaboration",
      "Safe online practices",
    ],
  },
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    category: "Technology",
    icon: "brain",
    description:
      "Explore AI tools and how they can solve real-world problems responsibly.",
    topics: [
      "AI fundamentals",
      "Practical AI tools",
      "Responsible application",
    ],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    category: "Technology",
    icon: "shield",
    description:
      "Understand digital threats and develop foundational security skills.",
    topics: [
      "Security fundamentals",
      "Online risk awareness",
      "Protecting information",
    ],
  },
  {
    slug: "data-analytics",
    title: "Data Analytics",
    category: "Technology",
    icon: "chart",
    description: "Turn information into useful insights for smarter decisions.",
    topics: [
      "Data fundamentals",
      "Analysis and visualisation",
      "Communicating insights",
    ],
  },
  {
    slug: "software-development",
    title: "Software Development",
    category: "Technology",
    icon: "code",
    description: "Explore the foundations of building useful digital products.",
    topics: ["Programming foundations", "Web development", "Problem solving"],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    category: "Creative",
    icon: "design",
    description:
      "Learn how to design accessible, meaningful digital experiences.",
    topics: ["User research", "Interface design", "Prototyping"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    category: "Business",
    icon: "megaphone",
    description:
      "Discover how businesses reach audiences and create value online.",
    topics: [
      "Digital marketing fundamentals",
      "Content and campaigns",
      "Performance measurement",
    ],
  },
  {
    slug: "digital-economy",
    title: "Digital Economy",
    category: "Business",
    icon: "globe",
    description:
      "Understand the opportunities shaping work and enterprise in a connected economy.",
    topics: [
      "Digital business models",
      "Online opportunities",
      "Enterprise readiness",
    ],
  },
] as const;
export type Programme = (typeof programmes)[number];
export const categories = [
  "All programmes",
  "Foundations",
  "Technology",
  "Creative",
  "Business",
] as const;
export function getProgramme(slug: string): Programme | undefined {
  return programmes.find((p) => p.slug === slug);
}
export const states = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "FCT",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
] as const;
export const beneficiaryTypes = [
  "Youth / student",
  "Graduate",
  "Job seeker",
  "Entrepreneur",
  "Small business owner",
  "Other",
] as const;
export const partnershipAreas = [
  "Funding and sponsorship",
  "Skills training and curriculum",
  "Technology and equipment",
  "Internships and employment",
  "Mentorship",
  "Innovation hubs",
  "Scholarships and grants",
  "Policy and institutional support",
  "Monitoring and evaluation",
  "Other",
] as const;
export const phases = [
  {
    name: "Programme foundation",
    description:
      "Programme design, strategic partnerships, curriculum development and digital platform setup.",
    label: "Phase one",
  },
  {
    name: "Pilot implementation",
    description:
      "Training selected beneficiaries and evaluating outcomes to improve programme delivery.",
    label: "Phase two",
  },
  {
    name: "Regional expansion",
    description:
      "Expand across six geopolitical zones through state implementation partners.",
    label: "Phase three",
  },
  {
    name: "Nationwide scale-up",
    description:
      "Strengthen institutional partnerships and sustainable workforce development.",
    label: "Phase four",
  },
] as const;
