export type Page = { label: string; src: string; url: string };

export type Project = {
  slug: string;
  name: string;
  shortName: string;
  logo: string;
  href: string;
  chip: string;
  tag: string;
  summary: string;
  stack: string[];
  built: string[];
  stats: { value: string; label: string }[];
  pages: Page[];
  mobile: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "friendly-realtors",
    name: "Friendly Realtors",
    shortName: "Friendly Realtors",
    logo: "/logos/friendly-realtors.png",
    href: "https://friendlyrealtors.in",
    chip: "Real estate · Bengaluru",
    tag: "Real estate brokerage · Since 2003",
    summary:
      "A 23-year-old Bengaluru brokerage was running on a WordPress site where every listing was typed by hand into page-builder blocks. I replaced it with a property site the team runs themselves: they publish their own inventory, and buyers and tenants can search and compare it before picking up the phone.",
    stack: ["Next.js", "React", "Tailwind", "Hono", "Drizzle", "Postgres", "AWS"],
    built: [
      "Searchable sale and rent listings with photo galleries, brochures and filters by offer, type and budget",
      "Home loan EMI calculator with a full amortisation chart, plus a loan eligibility tool",
      "Staff admin panel: properties, listings, blog, job openings, team invites and roles",
      "Every enquiry, consultant application and resume lands in one place for the team",
      "Hosted on AWS with photo storage and staff email, plus a written handover guide",
    ],
    stats: [
      { value: "3 apps", label: "Website, admin panel, API" },
      { value: "2 tools", label: "EMI and eligibility calculators" },
      { value: "0", label: "Listings typed into page builders" },
    ],
    pages: [
      { label: "Home", src: "/work/fr-home.webp", url: "friendlyrealtors.in" },
      { label: "Listings", src: "/work/fr-listings.webp", url: "friendlyrealtors.in/listings" },
      { label: "EMI calculator", src: "/work/fr-emi.webp", url: "friendlyrealtors.in/tools/home-loan-emi-calculator" },
      { label: "Blog", src: "/work/fr-blog.webp", url: "friendlyrealtors.in/blog" },
    ],
    mobile: "/work/fr-mobile.webp",
  },
  {
    slug: "aqualam",
    name: "Aqualam Engineering Solutions",
    shortName: "Aqualam",
    logo: "/logos/aqualam.png",
    href: "https://www.aqualam.in",
    chip: "Water engineering · Bengaluru",
    tag: "Industrial water engineering · Since 2017",
    summary:
      "Aqualam designs, builds and maintains water, sewage, effluent and zero liquid discharge plants for industry across India. Their work is impressive but hard to show, so the site leads with proof: plants they built, photographed on site by their own engineers, sorted by the sector a buyer works in.",
    stack: ["Next.js 16", "React 19", "Tailwind 4", "Framer Motion", "TypeScript"],
    built: [
      "Project gallery filterable by industry, campus, healthcare and residential",
      "Product catalogue, solutions and sector pages so each buyer finds their own case",
      "Services from installation and commissioning through to O&M and annual maintenance",
      "Client logos, certifications and an FAQ that answer procurement questions up front",
      "One source for every headline figure, so the numbers never disagree across pages",
    ],
    stats: [
      { value: "17", label: "Plants showcased" },
      { value: "68", label: "Site photos, sorted by sector" },
      { value: "10", label: "Page types, one design system" },
    ],
    pages: [
      { label: "Projects", src: "/work/aq-projects.webp", url: "aqualam.in/projects" },
      { label: "Home", src: "/work/aq-home.webp", url: "aqualam.in" },
      { label: "Services", src: "/work/aq-services.webp", url: "aqualam.in/services" },
      { label: "Products", src: "/work/aq-products.webp", url: "aqualam.in/products" },
    ],
    mobile: "/work/aq-mobile.webp",
  },
];
