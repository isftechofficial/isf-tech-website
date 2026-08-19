import {
  Code2,
  Globe,
  Smartphone,
  Cloud,
  Cpu,
  Compass,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Handshake,
  Lightbulb,
  GraduationCap,
  Target,
  type LucideIcon,
} from "lucide-react";

import blogAi from "@/assets/blog-ai.jpg";
import blogCloud from "@/assets/blog-cloud.jpg";
import blogSecurity from "@/assets/blog-security.jpg";
import blogWeb from "@/assets/blog-web.jpg";

export const company = {
  name: "ISF Tech",
  email: "isftechofficial@gmail.com",
  phone: "+92371-5499898",
  phoneHref: "tel:+923715499898",
  address:
    "Office # 2 B11/1 B Block Satellite Town, Chandi Chowk, Asghar Mall Scheme, Rawalpindi, 46000",
  description:
    "ISF Tech builds reliable, scalable and innovative digital solutions for businesses that want technology to work harder for them.",
};

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  short: string;
  description: string;
  capabilities: string[];
};

export const services: Service[] = [
  {
    slug: "software-development",
    icon: Code2,
    title: "Software Development",
    short: "Custom software solutions designed around business requirements.",
    description:
      "We design and engineer custom software that fits the way your business actually operates — from internal tools to enterprise platforms built to last.",
    capabilities: [
      "Custom software",
      "Enterprise applications",
      "Business systems",
      "API development",
      "Software integration",
    ],
  },
  {
    slug: "web-development",
    icon: Globe,
    title: "Web Development",
    short: "Fast, responsive, scalable websites and web applications.",
    description:
      "Modern web experiences engineered for speed, accessibility and growth, with clean architecture that your team can extend confidently.",
    capabilities: [
      "Corporate websites",
      "Web applications",
      "E-commerce",
      "CMS solutions",
      "Responsive design",
    ],
  },
  {
    slug: "mobile-app-development",
    icon: Smartphone,
    title: "Mobile App Development",
    short: "Modern mobile applications designed for exceptional experiences.",
    description:
      "Native and cross-platform mobile products built around real user behaviour, with performance and maintainability treated as features.",
    capabilities: [
      "iOS applications",
      "Android applications",
      "Cross-platform applications",
      "UI/UX design",
      "App maintenance",
    ],
  },
  {
    slug: "cloud-solutions",
    icon: Cloud,
    title: "Cloud Solutions",
    short: "Secure and scalable cloud infrastructure and solutions.",
    description:
      "Cloud foundations that reduce cost and risk — designed, migrated and optimised for resilience, observability and predictable scaling.",
    capabilities: [
      "Cloud migration",
      "Cloud architecture",
      "Infrastructure as code",
      "Deployment pipelines",
      "Cost optimisation",
    ],
  },
  {
    slug: "ai-automation",
    icon: Cpu,
    title: "AI & Automation",
    short: "Practical AI and automation that removes manual work.",
    description:
      "We identify the workflows where automation and applied AI create measurable value, then implement them responsibly and transparently.",
    capabilities: [
      "AI solutions",
      "Business automation",
      "Intelligent workflows",
      "Data-driven systems",
      "AI integrations",
    ],
  },
  {
    slug: "it-consulting",
    icon: Compass,
    title: "IT Consulting",
    short: "Strategic technology guidance for better decisions.",
    description:
      "Independent technical advisory that helps leadership teams choose the right architecture, platform and roadmap with confidence.",
    capabilities: [
      "Technology strategy",
      "Digital transformation",
      "Architecture consulting",
      "IT optimisation",
      "Technical advisory",
    ],
  },
];

export const homeServices = services;

export const whyChooseUs = [
  {
    number: "01",
    title: "Expertise",
    text: "Experienced professionals with deep, hands-on technical knowledge across the modern stack.",
  },
  {
    number: "02",
    title: "Innovation",
    text: "Modern technologies and forward-thinking solutions, chosen for fit rather than hype.",
  },
  {
    number: "03",
    title: "Quality",
    text: "Reliable solutions built with attention to detail, testing and long-term maintainability.",
  },
  {
    number: "04",
    title: "Partnership",
    text: "We work closely with clients from first idea through implementation and beyond.",
  },
];

export const capabilities = [
  { group: "Web Technologies", items: ["React", "Next.js", "TypeScript", "Node.js", "Laravel"] },
  { group: "Mobile", items: ["React Native", "Flutter", "Swift", "Kotlin"] },
  { group: "Cloud & DevOps", items: ["AWS", "Azure", "Docker", "Kubernetes", "CI/CD"] },
  { group: "AI & Data", items: ["LLM integration", "Automation", "Analytics", "Data pipelines"] },
  { group: "Security", items: ["Secure SDLC", "Access control", "Audits", "Monitoring"] },
  { group: "Enterprise", items: ["ERP integration", "CRM", "Workflow systems"] },
];

export const values = [
  { icon: Lightbulb, title: "Innovation", text: "We look for better ways to solve the problem, not just familiar ones." },
  { icon: ShieldCheck, title: "Integrity", text: "Honest scoping, honest timelines and honest technical advice." },
  { icon: Sparkles, title: "Excellence", text: "Craft matters — in architecture, code quality and user experience." },
  { icon: Handshake, title: "Collaboration", text: "We operate as an extension of your team, not a distant vendor." },
  { icon: Target, title: "Customer Focus", text: "Every decision is measured against your business outcome." },
  { icon: GraduationCap, title: "Continuous Learning", text: "We invest in skills so our clients benefit from current thinking." },
];

export const approach = [
  { number: "01", title: "Discover", text: "Understand the client's business, goals, constraints and challenges." },
  { number: "02", title: "Strategize", text: "Develop a clear technology strategy and a solution worth building." },
  { number: "03", title: "Build", text: "Design and develop a reliable, well-tested and documented solution." },
  { number: "04", title: "Grow", text: "Continuously improve, optimise and scale as the business evolves." },
];

export const benefits = [
  { icon: Lightbulb, title: "Innovation", text: "Fresh thinking applied to real business problems." },
  { icon: ShieldCheck, title: "Reliability", text: "Solutions engineered to stay stable under pressure." },
  { icon: TrendingUp, title: "Scalability", text: "Architecture that grows with your users and data." },
  { icon: Target, title: "Business-focused", text: "Technology tied directly to measurable outcomes." },
];

export const serviceOptions = [
  "Software Development",
  "Web Development",
  "Mobile App Development",
  "Cloud Solutions",
  "AI & Automation",
  "IT Consulting",
  "Digital Transformation",
  "Other",
];

export const budgetOptions = [
  "Under $5,000",
  "$5,000–$10,000",
  "$10,000–$25,000",
  "$25,000+",
  "Not sure yet",
];

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  displayDate: string;
  readTime: string;
  author: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  content: Array<
    | { type: "p"; text: string }
    | { type: "h2"; text: string }
    | { type: "ul"; items: string[] }
  >;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "ai-in-business-practical-adoption",
    title: "AI in Business: Moving From Experiments to Practical Adoption",
    category: "AI",
    excerpt:
      "Most organisations have tried AI. Far fewer have embedded it into daily operations. Here is how to close that gap.",
    date: "2026-07-28",
    displayDate: "28 July 2026",
    readTime: "7 min read",
    author: "ISF Tech Team",
    image: blogAi,
    imageAlt: "Abstract illustration of a connected neural network",
    featured: true,
    content: [
      { type: "p", text: "Artificial intelligence has moved past the proof-of-concept stage for most industries. The organisations seeing real returns are not necessarily the ones with the largest budgets — they are the ones that picked narrow, high-friction workflows and automated them properly." },
      { type: "h2", text: "Start with the workflow, not the model" },
      { type: "p", text: "A successful AI initiative begins with a process that is measurable, repetitive and expensive in human hours. Support triage, document extraction, quality review and internal knowledge search are consistently strong candidates because the cost of the current process is already visible." },
      { type: "h2", text: "What separates pilots from production" },
      { type: "ul", items: ["Clear success metrics agreed before development starts", "Human review built into the workflow rather than bolted on", "Data governance and access control treated as first-class requirements", "Monitoring for accuracy drift once the system is live"] },
      { type: "p", text: "Production AI is ultimately a software engineering problem. The model is one component inside a system that needs testing, logging, fallbacks and clear ownership." },
      { type: "h2", text: "A realistic first project" },
      { type: "p", text: "Choose one workflow, ship it in weeks rather than quarters, and measure the difference against your baseline. Once a single automation earns trust internally, the next ones face far less resistance." },
    ],
  },
  {
    slug: "digital-transformation-without-disruption",
    title: "Digital Transformation Without Disrupting Your Operations",
    category: "Digital Transformation",
    excerpt:
      "Modernisation fails when it tries to replace everything at once. A staged approach protects revenue while you rebuild.",
    date: "2026-07-14",
    displayDate: "14 July 2026",
    readTime: "6 min read",
    author: "ISF Tech Team",
    image: blogWeb,
    imageAlt: "Abstract illustration of browser windows and code",
    content: [
      { type: "p", text: "Transformation programmes rarely fail for technical reasons. They fail because the business cannot absorb the change fast enough, and confidence erodes before value arrives." },
      { type: "h2", text: "Replace in slices" },
      { type: "p", text: "Rather than a single cutover, identify bounded capabilities that can be rebuilt behind a stable interface. Each slice ships independently, and the legacy system keeps running until the replacement has proven itself." },
      { type: "ul", items: ["Map the highest-friction processes first", "Keep a compatibility layer between old and new", "Ship to a small internal group before a full rollout", "Retire legacy components only after usage reaches zero"] },
      { type: "h2", text: "People are part of the architecture" },
      { type: "p", text: "Training, documentation and internal champions matter as much as the code. A technically excellent system that nobody adopts is still a failed project." },
    ],
  },
  {
    slug: "modern-web-development-performance",
    title: "Modern Web Development: Building for Speed and Longevity",
    category: "Software Development",
    excerpt:
      "Performance is a product feature. These are the engineering decisions that keep web applications fast for years.",
    date: "2026-06-30",
    displayDate: "30 June 2026",
    readTime: "5 min read",
    author: "ISF Tech Team",
    image: blogWeb,
    imageAlt: "Abstract illustration of a code editor window",
    content: [
      { type: "p", text: "Users judge a web product in the first two seconds. Search engines do something similar. Speed is therefore both an experience concern and a commercial one." },
      { type: "h2", text: "Decisions that compound" },
      { type: "ul", items: ["Server-render the first view instead of shipping a blank shell", "Keep the JavaScript bundle honest — audit every dependency", "Serve responsive, modern image formats and lazy-load below the fold", "Cache aggressively at the edge for anything that is not user-specific"] },
      { type: "h2", text: "Longevity comes from boundaries" },
      { type: "p", text: "Clean module boundaries, typed interfaces and a consistent design system are what allow a codebase to still be pleasant to work in three years later." },
    ],
  },
  {
    slug: "cloud-computing-cost-and-control",
    title: "Cloud Computing: Balancing Cost, Control and Scale",
    category: "Cloud",
    excerpt:
      "Cloud bills grow quietly. A deliberate architecture keeps spend proportional to the value you are getting.",
    date: "2026-06-12",
    displayDate: "12 June 2026",
    readTime: "6 min read",
    author: "ISF Tech Team",
    image: blogCloud,
    imageAlt: "Abstract illustration of servers beneath a cloud",
    content: [
      { type: "p", text: "Cloud platforms remove hardware constraints, but they also remove the natural friction that used to keep infrastructure decisions deliberate." },
      { type: "h2", text: "Where spend usually escapes" },
      { type: "ul", items: ["Over-provisioned compute kept for peaks that rarely happen", "Data transfer between regions and services", "Forgotten environments and orphaned storage", "Managed services chosen for convenience without a cost model"] },
      { type: "h2", text: "Design for elasticity" },
      { type: "p", text: "Autoscaling, right-sized instances, lifecycle policies on storage and clear tagging give you a system that costs what it should — and a bill you can explain." },
    ],
  },
  {
    slug: "cybersecurity-fundamentals-for-growing-teams",
    title: "Cybersecurity Fundamentals Every Growing Team Should Cover",
    category: "Technology",
    excerpt:
      "Security maturity does not start with expensive tooling. It starts with a small number of disciplines applied consistently.",
    date: "2026-05-27",
    displayDate: "27 May 2026",
    readTime: "5 min read",
    author: "ISF Tech Team",
    image: blogSecurity,
    imageAlt: "Abstract illustration of a shield with a padlock",
    content: [
      { type: "p", text: "Most incidents affecting small and mid-sized organisations exploit ordinary gaps: reused credentials, unpatched dependencies and over-broad access." },
      { type: "h2", text: "The baseline" },
      { type: "ul", items: ["Multi-factor authentication everywhere, without exceptions", "Least-privilege access reviewed on a schedule", "Automated dependency and vulnerability scanning in CI", "Encrypted, tested backups with a documented restore process", "An incident response plan people have actually read"] },
      { type: "h2", text: "Make it part of delivery" },
      { type: "p", text: "Security embedded in the development process costs a fraction of security retrofitted after an audit — or after an incident." },
    ],
  },
  {
    slug: "software-development-trends-2026",
    title: "Software Development Trends Shaping 2026",
    category: "Business",
    excerpt:
      "Platform engineering, typed end-to-end stacks and AI-assisted delivery are changing how teams ship software.",
    date: "2026-05-08",
    displayDate: "8 May 2026",
    readTime: "6 min read",
    author: "ISF Tech Team",
    image: blogAi,
    imageAlt: "Abstract illustration of connected technology nodes",
    content: [
      { type: "p", text: "The tooling around software delivery has matured faster than most teams have adapted their processes. A few shifts are worth planning around." },
      { type: "h2", text: "Platform engineering as a product" },
      { type: "p", text: "Internal platforms are increasingly treated as products with users, roadmaps and support — reducing the cognitive load on delivery teams." },
      { type: "h2", text: "End-to-end type safety" },
      { type: "p", text: "Typed contracts from database to interface catch entire categories of defects before code review, and make large refactors survivable." },
      { type: "h2", text: "AI-assisted, human-reviewed delivery" },
      { type: "ul", items: ["Faster scaffolding and test generation", "Stronger emphasis on code review and architecture skills", "New governance requirements around generated code"] },
    ],
  },
];

export const blogCategories = ["All", ...Array.from(new Set(blogPosts.map((p) => p.category)))];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}