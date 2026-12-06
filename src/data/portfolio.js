// All the text and links on the site live here, so updating the
// portfolio usually means editing only this file.

export const profile = {
  name: "Shafiul Islam Shatak",
  shortName: "Shatak",
  role: "HubSpot React CMS Developer",
  company: "HubXpert",
  partnerTier: "HubSpot Platinum Solutions Partner",
  photo: "https://i.ibb.co.com/dP9B1QF/pp.jpg",
  email: "shafiulislamshatak@gmail.com",
  resume:
    "https://drive.usercontent.google.com/download?id=1jQDo0bx5gB9F0bYxQft9E0BVRpdcGvVH&export=download&authuser=0&confirm=t&uuid=54685520-ef27-43d1-99df-7d4d974d51af&at=AENtkXaCgOEGExMNnJWxGFo6Oka7:1732016401211",
  socials: {
    github: "https://github.com/Shafiul-Islam-Shatak",
    linkedin: "https://www.linkedin.com/in/shafiul-islam-shatak/",
    facebook: "https://www.facebook.com/shafiulislamshatak.sk/",
  },
  marketplace:
    "https://ecosystem.hubspot.com/marketplace/website?eco_providers=Hubxpert",
  bio: [
    "I'm a HubSpot React CMS Developer at HubXpert, a HubSpot Platinum Solutions Partner. I build HubSpot websites, themes, email and quote templates, and CMS React modules that marketing and sales teams can edit without writing a line of code.",
    "I started at HubXpert as an intern, and within three months I was building for real clients. Today I work across the whole HubSpot platform, from the website to the CRM.",
  ],
  // "What I do for clients" points in the About section
  clientWork: [
    {
      title: "Client websites on HubSpot",
      text: "Built complete websites on HubSpot CMS for multiple HubXpert clients, from design hand-off to launch.",
    },
    {
      title: "CRM dashboards",
      text: "Set up HubSpot CRM dashboards and reports so client teams can track deals, leads and performance.",
    },
    {
      title: "Custom email templates",
      text: "Coded custom and modular (drag-and-drop) email templates that look right in every inbox.",
    },
    {
      title: "Custom quote templates",
      text: "Designed and built branded HubSpot quote templates for clients' sales teams.",
    },
    {
      title: "Marketplace themes",
      text: "Built nine themes for the HubSpot Template Marketplace, used by businesses worldwide.",
    },
    {
      title: "Custom modules & HubDB",
      text: "Created custom HubL and CMS React modules, plus HubDB-powered catalogs and listings.",
    },
  ],
};

export const stats = [
  { value: 9, suffix: "", label: "Themes on the HubSpot Marketplace" },
  { value: 2, suffix: "+", label: "Years building for the web" },
  { value: 170, suffix: "+", label: "Free theme installs" },
];

const img = (file) =>
  `https://26291308.fs1.hubspotusercontent-eu1.net/hub/26291308/hubfs/__hs-marketplace__/${file}?width=900`;
const listing = (slug) =>
  `https://ecosystem.hubspot.com/marketplace/website/${slug}-theme-by-hubxpert`;

export const themes = [
  {
    name: "Agencia",
    category: "Agency",
    price: "Free",
    installs: "100+ installs",
    image: img("Thumbnail%20image-2-1.png"),
    url: listing("agencia"),
    summary:
      "A go-to-market theme for agencies and startups, built to scale with HubSpot Content Hub standards.",
    features: ["14 page templates", "40 custom modules", "Theme & module settings"],
  },
  {
    name: "Agencia Plus",
    category: "Agency",
    price: "$299",
    installs: "Premium",
    image: img("Main-Cover22.jpeg"),
    url: listing("agencia-plus"),
    summary:
      "The premium edition of Agencia, with more layouts and drag-and-drop pages that launch in minutes.",
    features: ["27+ page templates", "Drag-and-drop", "No coding needed"],
  },
  {
    name: "FitMax",
    category: "Fitness",
    price: "Free",
    installs: "40+ installs",
    image: img("Fitmax%20free%20MockupArtboard%201-1.jpeg"),
    url: listing("fitmax"),
    summary:
      "A bold, high-energy theme for gyms and personal trainers, with a complete design system.",
    features: ["Modular design", "Theme design system", "Online docs"],
  },
  {
    name: "FitMax Pro",
    category: "Fitness",
    price: "$250",
    installs: "Premium",
    image: img("Fitmax%20Mockup2Artboard%201%20(1).jpeg"),
    url: listing("fitmax-pro"),
    summary:
      "Conversion-focused layouts for fitness brands, with deep theme settings and fast landing pages.",
    features: ["Lead-gen layouts", "100% drag-and-drop", "Robust theme options"],
  },
  {
    name: "PureForm",
    category: "Healthcare",
    price: "Free",
    installs: "20+ installs",
    image: img("pureForm-1.jpeg"),
    url: listing("pureform"),
    summary:
      "A clean, trustworthy theme for healthcare and medical aesthetics clinics.",
    features: ["Service showcase", "Clean design", "Mobile-ready"],
  },
  {
    name: "PureForm Pro",
    category: "Healthcare",
    price: "$499",
    installs: "Premium",
    image: img("Purefrom-mockupsArtboard-1-2-1.png"),
    url: listing("pureform-pro"),
    summary:
      "A multi-purpose medical theme that shows real patient outcomes and turns visitors into bookings.",
    features: ["Before/after results", "Service pages", "Conversion-optimized"],
  },
  {
    name: "Serenity",
    category: "Travel",
    price: "Free",
    installs: "10+ installs",
    image: img("serenity-lite-thumbnail-2.jpeg"),
    url: listing("serenity"),
    summary:
      "A travel theme that's dark by default with one-click light mode, plus a Travel Journal blog.",
    features: ["Dark / light mode", "Mega-menu", "Travel templates"],
  },
  {
    name: "Serenity Pro",
    category: "Wellness",
    price: "$99",
    installs: "Premium",
    image: img("Serenity%20mockupsArtboard%201.jpeg"),
    url: listing("serenity-pro"),
    summary:
      "Built for mental wellness and therapy brands, with calm design and interactive modules.",
    features: ["Animated testimonials", "Interactive FAQ", "Pricing comparison"],
  },
  {
    name: "Resolute",
    category: "Manufacturing",
    price: "$79",
    installs: "Newest",
    image: img("resolute-thumbnail.jpeg"),
    url: listing("resolute"),
    summary:
      "An industrial theme with a HubDB product catalog and a built-in request-for-quote flow.",
    features: ["3 homepage layouts", "HubDB catalog", "RFQ flow"],
  },
];

export const skillGroups = [
  {
    title: "HubSpot CMS",
    blurb: "Themes and modules that marketers can edit without a developer.",
    featured: true,
    skills: [
      "HubL",
      "Theme development",
      "Custom modules",
      "fields.json & theme settings",
      "Drag-and-drop areas",
      "HubDB",
      "Blog & system templates",
      "Memberships",
      "Smart content",
      "HubSpot forms & CTAs",
    ],
  },
  {
    title: "Email & Sales Hub",
    blurb: "Templates for marketing and sales teams.",
    skills: [
      "Custom email templates",
      "Modular email templates",
      "Drag-and-drop email modules",
      "Custom quote templates",
      "CRM dashboards & reports",
      "Sales & marketing workflows",
    ],
  },
  {
    title: "CMS React",
    blurb: "React components rendered by HubSpot.",
    skills: [
      "CMS React modules",
      "JS Building Blocks",
      "Islands",
      "HubSpot Developer Projects",
      "CRM UI extensions",
      "Serverless functions",
    ],
  },
  {
    title: "Marketplace",
    blurb: "Getting themes approved and installed.",
    skills: [
      "Template Marketplace guidelines",
      "Listing assets & docs",
      "Theme QA & accessibility",
      "Lighthouse performance",
      "SEO best practices",
    ],
  },
  {
    title: "Frontend",
    blurb: "Pixel-perfect, responsive builds.",
    skills: [
      "JavaScript (ES6+)",
      "React",
      "Next.js",
      "HTML5",
      "CSS3 / SCSS",
      "Tailwind CSS",
      "GSAP",
      "Figma to HubSpot",
    ],
  },
  {
    title: "Tools & workflow",
    blurb: "How I ship.",
    skills: [
      "HubSpot CLI",
      "Git & GitHub",
      "VS Code",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
    ],
  },
];

export const experience = [
  {
    role: "HubSpot React CMS Developer",
    company: "HubXpert",
    period: "Mar 2025 – Present",
    current: true,
    points: [
      "Build HubSpot websites and CRM dashboards for multiple HubXpert clients.",
      "Build and ship premium HubSpot Marketplace themes: Agencia Plus, FitMax Pro, PureForm Pro, Serenity Pro and Resolute.",
      "Code custom and modular email templates, and custom quote templates for clients' sales teams.",
      "Develop custom HubL and CMS React modules with flexible fields, so marketers can build pages with drag-and-drop.",
      "Create HubDB-powered features such as product catalogs, plus client case-study and industry pages.",
      "Prepare themes for Marketplace review: QA, performance, documentation and listing assets.",
    ],
  },
  {
    role: "HubSpot CMS Developer Intern",
    company: "HubXpert",
    period: "Dec 2024 – Feb 2025",
    points: [
      "Learned HubSpot CMS, HubL and theme architecture on real client and Marketplace work.",
      "Built modules and page templates for HubXpert themes under senior developers' guidance.",
      "Moved into a full-time developer role after three months.",
    ],
  },
];

export const projects = [
  {
    title: "Custom HubSpot Quote Template",
    description:
      "A branded, custom-coded quote template for HubSpot, so sales teams can send polished quotes straight from the CRM.",
    tags: ["HubL", "HubSpot Quotes", "HTML", "CSS"],
    github: "https://github.com/Shafiul-Islam-Shatak/custom-quote-template",
  },
  {
    title: "React + HubL App for HubSpot",
    description:
      "A HubSpot developer project with a React CRM card, a serverless function it calls, and a React + Tailwind starter for CMS modules.",
    tags: ["React", "HubSpot CLI", "Serverless", "Tailwind"],
    github: "https://github.com/Shafiul-Islam-Shatak/React-hubl-app",
  },
  {
    title: "Multi-Vendor eCommerce",
    description:
      "A MERN marketplace where many vendors manage their own products and buyers shop from all of them.",
    tags: ["React", "Node.js", "MongoDB", "JWT"],
    github: "https://github.com/Shafiul-Islam-Shatak/Best-Deals",
    demo: "https://best-deal-909.web.app",
  },
  {
    title: "Employee Management Platform",
    description:
      "A company dashboard with Employee, HR and Admin roles, task tracking and payroll history.",
    tags: ["React", "Express", "MongoDB", "Firebase"],
    github: "https://github.com/Shafiul-Islam-Shatak/Associate-Pulse",
    demo: "https://associate-pulse.web.app",
  },
];

export const education = [
  {
    title: "B.Sc in Computer Science & Engineering",
    place: "University of Scholars",
    period: "2019 – 2024",
    note: "CGPA 3.56",
  },
  {
    title: "Complete Web Development (MERN)",
    place: "Programming Hero",
    period: "2024",
    note: "Certificate",
    link: "https://drive.google.com/file/d/1jNFBfmd_7H2Nc-yw_SfkaGGqMa6WF6ix/view?usp=sharing",
  },
  {
    title: "Higher Secondary Certificate (Science)",
    place: "Kurmitola High School & College",
    period: "2018",
    note: "GPA 4.33",
  },
];
