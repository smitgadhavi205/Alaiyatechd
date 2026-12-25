import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  Braces,
  Briefcase,
  Camera,
  Check,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  Headphones,
  Home,
  Info,
  Layers,
  Layers3,
  LayoutGrid,
  Leaf,
  Mail,
  Menu,
  MessageSquareCode,
  Monitor,
  MousePointer2,
  Pause,
  Play,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard, ProjectPreview, type DeviceView } from "@/components/ProjectPreview";
import { ServiceCardDiagram, ServicesHeroDiagram, SolutionCardDiagram } from "@/components/ServicesEditorialDiagrams";
import { StudioTickerBand } from "@/components/StudioTickerBand";
import { canEmbedLivePreview, type ShowcaseProject } from "@/lib/project-previews";
import { submitInquiry } from "@/lib/contact.functions";
import workArtwork from "@/assets/alaiya-digital-work.webp";
import saiReviewImage from "@/assets/sai-computers.webp";
import alaiyaHubReviewImage from "@/assets/alaiyahub.webp";
import keepaliveImage from "@/assets/keepalive.webp";
import mypicImage from "@/assets/mypic.webp";
import udyamBadgeImage from "@/assets/udyam-badge-2x.webp";
import xnoteRecallImage from "@/assets/xnote-recall.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alaiya Technologies — Digital Products That Move Business Forward" },
      {
        name: "description",
        content:
          "Alaiya Technologies designs and builds business websites, custom software, CRM systems, and digital products for growing businesses.",
      },
      {
        property: "og:title",
        content: "Alaiya Technologies — Digital Products That Move Business Forward",
      },
      {
        property: "og:description",
        content:
          "Thoughtful websites, useful business software, and digital products built around the way your business works.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const navigation = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Products", href: "/products" },
  { label: "Our work", href: "#work" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
  { label: "FAQs", href: "#faq" },
];

const footerExplore = [
  { label: "Services", href: "#services", icon: Home },
  { label: "Products", href: "/products", icon: Box },
  { label: "Our Work", href: "#work", icon: Layers },
  { label: "Reviews", href: "#reviews", icon: Users },
  { label: "About", href: "#about", icon: Info },
  { label: "FAQs", href: "#faq", icon: FileText },
  { label: "Help & Support", href: "mailto:support@gadhavi.me", icon: Headphones },
];

const footerServices = [
  { label: "AlaiyaHub & Custom CRM", href: "/products", icon: LayoutGrid },
  { label: "Industry Portals (Salon, CA, Photo)", href: "/products", icon: Sparkles },
  { label: "Alaiya Auth & Security", href: "/products", icon: ShieldCheck },
  { label: "WhatsApp CRM & Automation", href: "/products", icon: MessageSquareCode },
];

const services = [
  {
    number: "01",
    title: "Websites that work harder.",
    description:
      "Modern, responsive websites that make a strong first impression and make it easier for customers to take the next step.",
    icon: Monitor,
    detail: "Website design & development",
  },
  {
    number: "02",
    title: "Software made for your business.",
    description:
      "Purpose-built business applications that turn complicated everyday processes into clear, manageable workflows.",
    icon: Braces,
    detail: "Custom software development",
  },
  {
    number: "03",
    title: "Less busywork. More momentum.",
    description:
      "Bring customers, appointments, sales, and day-to-day operations into a system that works together.",
    icon: Workflow,
    detail: "CRM & business automation",
  },
  {
    number: "04",
    title: "Your idea, ready for the real world.",
    description:
      "Turn a promising product idea into a thoughtful, useful web application built to grow with you.",
    icon: Layers3,
    detail: "Digital product development",
  },
];

type ProjectItem = ShowcaseProject;

const projects: ProjectItem[] = [
  {
    id: "xhom",
    name: "Xhom",
    product: "Modern web application",
    category: "Website",
    description:
      "A sleek digital platform and interactive web experience built for modern performance and clarity.",
    image: workArtwork,
    url: "https://xhom.vercel.app/",
  },
  {
    id: "sai-computers",
    name: "Sai Computers Bardoli",
    product: "Technology business website",
    category: "Website",
    description:
      "A professional online presence for technology products, services, and essential business information.",
    image: saiReviewImage,
    url: "https://saicomputer.vercel.app/",
  },
  {
    id: "alaiyahub",
    name: "AlaiyaHub",
    product: "CRM software",
    category: "Software",
    description:
      "A CRM product that brings bookings, revenue, customers, and staff information into one place for growing businesses.",
    image: alaiyaHubReviewImage,
    url: "https://alaiyahub.vercel.app/",
  },
  {
    id: "keepalive",
    name: "KeepAlive",
    product: "Connection testing & uptime platform",
    category: "Website",
    description:
      "A developer-focused connection monitoring and keep-alive platform featuring instant pulse checks, public-key testing, and zero-drama setup.",
    image: keepaliveImage,
    url: "https://supaactive.vercel.app/",
  },
  {
    id: "mypic",
    name: "Mypic",
    product: "Event photo sharing & guest access platform",
    category: "Website",
    description:
      "An event photo discovery and sharing platform where guests can find their moments in one place with quick guest access.",
    image: mypicImage,
    url: "https://ngpp.vercel.app/",
  },
  {
    id: "auth-vault",
    name: "Auth Vault",
    product: "2FA web authenticator & security dashboard",
    category: "Software",
    description:
      "Secure, client-side 2FA web authenticator dashboard with a standard RFC 6238 TOTP engine, cross-device sync, and credentials authentication.",
    url: "https://cauthvault.vercel.app/",
  },
  {
    id: "xnote-recall",
    name: "xNote (Recall)",
    product: "Chrome Extension & Personal Knowledge Library",
    category: "Software",
    description:
      "A lightweight Manifest V3 Chrome Extension and searchable Next.js + FastAPI Personal Knowledge Library for smart text capture, dual-mode screenshots, and exact Web Annotation & multi-step SPA location restoration.",
    image: xnoteRecallImage,
  },
  {
    id: "iconic-unisex-salon",
    name: "Iconic Unisex Salon",
    product: "Salon & beauty services website",
    category: "Website",
    description:
      "A modern salon website showcasing haircuts, styling, colour, hair care, and beauty rituals so clients can explore services and book a look that feels like them.",
    url: "https://iconicunisexsalon.vercel.app/",
  },
  {
    id: "life-fitness",
    name: "Life Fitness",
    product: "Gym & fitness studio website",
    category: "Website",
    description:
      "An interactive gym and fitness website where visitors can explore the training floor, choose their fitness focus, and plan their first visit.",
    url: "https://lifefitnesss.vercel.app/",
  },
  {
    id: "maxx-fine-jewellery",
    name: "Maxx Fine Jewellery",
    product: "Heritage gold & diamond jewellery website",
    category: "Website",
    description:
      "A luxury jewellery storefront showcasing handcrafted 22K gold and certified diamond collections for weddings, festivals, and everyday elegance.",
    url: "https://khodiyarjewels.vercel.app/",
    frameBlocked: true,
  },
  {
    id: "book4me",
    name: "Book4Me",
    product: "Booking & appointment platform",
    category: "Website",
    description:
      "An online booking and appointment scheduling platform built for seamless reservations and customer management.",
    url: "https://book4me.bond/",
  },
  {
    id: "trackthings",
    name: "TrackThings",
    product: "Tracking & organization platform",
    category: "Website",
    description:
      "A tracking and organization platform designed to help users monitor items, tasks, and activities in one place.",
    url: "https://trackthings.vercel.app/",
  },
];

const reviews = [
  {
    id: "khusbu-cosmetics",
    name: "Khusbu Cosmetics",
    product: "Cosmetics & Skincare E-Commerce Platform",
    quote:
      "Our online customer engagement and direct orders surged after launching our new skincare storefront. Alaiya Technologies delivered a sleek, fast, and visually stunning digital shopping experience that showcases our formulas perfectly.",
  },
  {
    id: "sai-computers",
    name: "Sai Computers Bardoli",
    product: "Technology Business Website & Inventory",
    quote:
      "We needed a professional digital presence to showcase our computer products and services. Alaiya Technologies created a clean, user-friendly platform that represents our business well and makes customer discovery effortless.",
  },
  {
    id: "harshil-salon",
    name: "Harshil Salon",
    product: "AlaiyaHub Salon CRM Platform",
    quote:
      "The CRM software has made managing our salon much easier. We can keep track of customers, appointments, and daily activities in one place. Alaiya Technologies understood what our business needed and built a solution that is simple and practical to use.",
  },
  {
    id: "sunils-studio",
    name: "Sunil's Studio",
    product: "Alaiya Photographer Suite",
    quote:
      "Delivering proof galleries to wedding clients used to take hours of manual uploads and watermarking. With Alaiya Photographer, clients pick their favorites directly online, and downloads are instant.",
  },
];

const process = [
  { number: "01", title: "Discover", text: "Understand your business, challenges, and goals." },
  { number: "02", title: "Design", text: "Plan a clear, considered experience around your needs." },
  { number: "03", title: "Develop", text: "Build and test a reliable solution, together." },
  {
    number: "04",
    title: "Launch & support",
    text: "Get your product out there and help it keep growing.",
  },
];

const filters = ["All projects", "Products", "Websites", "Software"] as const;
const solutions = [
  {
    icon: Monitor,
    title: "Turn browsing into an inquiry.",
    audience: "FOR SHOPS & SERVICE BUSINESSES",
    text: "Give customers a clear place to explore your products, understand your services, and get in touch.",
    tags: ["Product catalogs", "Service pages", "Inquiry flows"],
  },
  {
    icon: Workflow,
    title: "Bring the daily details together.",
    audience: "FOR TEAMS & GROWING OPERATIONS",
    text: "Replace scattered spreadsheets with connected customer records, bookings, and workflows built around your team.",
    tags: ["Customer management", "Appointments", "Business dashboards"],
  },
  {
    icon: Layers3,
    title: "Make your next idea tangible.",
    audience: "FOR FOUNDERS & PRODUCT TEAMS",
    text: "Start with the essential user journey, shape a focused first release, and build a foundation you can develop further.",
    tags: ["Product discovery", "Interactive design", "Web applications"],
  },
];

const faqs = [
  {
    question: "What should I have ready before we talk?",
    answer:
      "A short description of your business, the problem you want to solve, and any websites or tools you like is a useful starting point. If you already have a logo, content, or an existing system, tell us about those too. You do not need a finished technical brief.",
  },
  {
    question: "How are the scope and cost decided?",
    answer:
      "The scope depends on the pages, features, integrations, and content your project needs. We start by discussing those requirements so the proposed work, priorities, and costs can be agreed before development begins.",
  },
  {
    question: "Can you improve an existing website or workflow?",
    answer:
      "Yes. Share what you currently use and where it falls short. We can review the experience and discuss whether targeted improvements or a new build would better address your goals.",
  },
  {
    question: "How long will my project take?",
    answer:
      "Timing depends on the size of the project, the readiness of your content, and the complexity of the features. We discuss milestones after discovery, including time for your feedback and testing before launch.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We can discuss ongoing support, fixes, and future improvements as part of the project scope. Share your maintenance needs early so responsibilities and the level of support are clear before handover.",
  },
];
type ProjectFilter = (typeof filters)[number];

const pricingPlans = [
  {
    id: "starter",
    name: "Starter Plan",
    price: "₹3,999",
    period: "/ month",
    badge: "Best Value",
    goal: "Look active and trusted on Google and Instagram.",
    featured: false,
    features: [
      "Google Business Profile (Setup + weekly posts)",
      "Google Reviews system (QR code & review replies)",
      "Social Media Posts (8 posts / month with captions)",
      "Reels editing / AI videos",
      "Instagram & Facebook Ads management (ad budget separate)",
      "Google Ads management (ad budget separate)",
      "Website care (updates & fixes)",
      "Monthly performance report",
    ],
  },
  {
    id: "growth",
    name: "Growth Plan",
    price: "₹7,999",
    period: "/ month",
    badge: "Most Popular",
    goal: "Get found, get noticed, and bring in new customer enquiries using targeted ads.",
    featured: true,
    features: [
      "Everything in Starter Plan, upgraded",
      "12 Social Media Posts / month with captions",
      "2+ Reels / month (short-form video editing & AI tools)",
      "Comprehensive Google Business Profile & local SEO",
      "Active Meta (Instagram & Facebook) Ads management",
      "Active Google Ads campaign management",
      "Continuous website maintenance & security care",
      "Detailed monthly growth & enquiry report",
    ],
  },
];

const aLaCarteModules = [
  {
    category: "Google Services",
    items: [
      { id: "gbp-setup", label: "Google Business Profile Setup", type: "One-time", price: 1499, note: "Create or fix your Google Maps listing" },
      { id: "gbp-posts", label: "Google Business Profile Posts", type: "Monthly", price: 999, note: "Weekly posts and photo updates" },
      { id: "google-reviews", label: "Google Reviews System", type: "Monthly", price: 999, note: "Custom review QR code & systematic replies" },
      { id: "seo-geo", label: "SEO & AI Search (GEO / AEO)", type: "Monthly", price: 2499, note: "Rank on Google, ChatGPT, Gemini & Perplexity" },
    ],
  },
  {
    category: "Social Media",
    items: [
      { id: "social-setup", label: "Instagram & Facebook Profile Setup", type: "One-time", price: 1499, note: "Bio optimization, highlights & brand alignment" },
      { id: "social-posts", label: "Social Media Posts (8–16 / mo)", type: "Monthly", price: 1999, note: "Professionally designed posts with captions" },
      { id: "reels", label: "Reels (2–4 / mo)", type: "Monthly", price: 1999, note: "Short-form video editing or AI video tools" },
    ],
  },
  {
    category: "Paid Ads",
    items: [
      { id: "meta-ads", label: "Instagram & Facebook Ads Management", type: "Monthly", price: 2499, note: "AI ad concepts, creatives & copy (ad spend separate)" },
      { id: "google-ads", label: "Google Ads Management", type: "Monthly", price: 2499, note: "Campaign setup & active management (ad spend separate)" },
    ],
  },
  {
    category: "Website & Landing Pages",
    items: [
      { id: "new-website", label: "New Website / Landing Page", type: "One-time", price: 4999, note: "Fast, mobile-friendly with WhatsApp booking" },
      { id: "website-care", label: "Website Care", type: "Monthly", price: 999, note: "Security updates, bug fixes & backups" },
    ],
  },
];

function HomePage() {
  const [filter, setFilter] = useState<ProjectFilter>("All projects");
  const [deviceView, setDeviceView] = useState<DeviceView>("laptop");
  const [livePreviewIds, setLivePreviewIds] = useState<Record<string, boolean>>({});
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [isMobileReviews, setIsMobileReviews] = useState(false);
  const [autoPlayReviews, setAutoPlayReviews] = useState(true);
  const [reviewsPausedByHover, setReviewsPausedByHover] = useState(false);
  const sendInquiry = useServerFn(submitInquiry);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobileReviews(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const maxReviewIndex = isMobileReviews ? reviews.length - 1 : Math.max(0, reviews.length - 2);

  useEffect(() => {
    if (!autoPlayReviews || reviewsPausedByHover) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setReviewIndex((prev) => (prev >= maxReviewIndex ? 0 : prev + 1));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlayReviews, reviewsPausedByHover, maxReviewIndex]);

  const handlePrevReview = () => {
    setReviewIndex((prev) => (prev <= 0 ? maxReviewIndex : prev - 1));
  };

  const handleNextReview = () => {
    setReviewIndex((prev) => (prev >= maxReviewIndex ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!selectedProject) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [selectedProject]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" },
    );

    const elements = document.querySelectorAll(".reveal-on-scroll");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  function enableLivePreview(projectId: string) {
    setLivePreviewIds((prev) => (prev[projectId] ? prev : { ...prev, [projectId]: true }));
  }

  function disableLivePreview(projectId: string) {
    setLivePreviewIds((prev) => {
      if (!prev[projectId]) return prev;
      const next = { ...prev };
      delete next[projectId];
      return next;
    });
  }

  const filteredProjects = projects.filter((project) => {
    if (filter === "All projects") return true;
    if (filter === "Products") return project.category === "Software" || project.id === "alaiyahub";
    if (filter === "Websites") return project.category === "Website";
    return project.category === filter;
  });

  async function handleInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setIsSending(true);
    const result = await sendInquiry({ data: values });
    setIsSending(false);
    if (result.ok) {
      form.reset();
      setFormMessage("Thanks — your inquiry has been sent and saved.");
    } else {
      setFormMessage(result.message);
    }
  }

  const [selectedModules, setSelectedModules] = useState<string[]>(["gbp-posts", "social-posts"]);

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const allModules = aLaCarteModules.flatMap((group) => group.items);
  const customMonthlyTotal = allModules
    .filter((m) => m.type === "Monthly" && selectedModules.includes(m.id))
    .reduce((sum, m) => sum + m.price, 0);
  const customOneTimeTotal = allModules
    .filter((m) => m.type === "One-time" && selectedModules.includes(m.id))
    .reduce((sum, m) => sum + m.price, 0);

  return (
    <main>
      <header className="site-header">
        <div className="nav-shell">
          <a className="brand" href="#home" aria-label="Alaiya Technologies home">
            <span className="brand-symbol" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="brand-name">
              ALAIYA <span>TECHNOLOGIES</span>
            </span>
          </a>

          <nav
            className={`main-navigation${mobileMenuOpen ? " is-open" : ""}`}
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <Button asChild className="nav-mobile-cta" size="sm">
              <a href="#contact">
                Let’s talk <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </nav>

          <Button asChild className="nav-cta" size="sm">
            <a href="#contact">
              Let’s talk <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <Button
            className="menu-toggle"
            size="icon"
            variant="ghost"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </header>

      <section className="hero-section" id="home">
        <img
          className="hero-artwork"
          src={workArtwork}
          alt="Conceptual software, booking, and product website interface studies"
          width={1440}
          height={960}
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-wash" />
        <div className="hero-inner page-width">
          <div className="hero-copy">
            <div className="eyebrow eyebrow-light">
              <span className="status-dot" /> DESIGN <span>·</span> DEVELOP <span>·</span> INNOVATE
            </div>
            <h1>
              Digital experiences that <span>move business forward.</span>
            </h1>
            <p>
              From memorable websites to intelligent business software, we turn ideas into useful
              digital products.
            </p>
            <div className="hero-actions">
              <Button asChild size="lg" className="button-electric">
                <a href="#work">
                  Explore our work <ArrowDownRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="button-quiet">
                <a href="#contact">
                  Start a project <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
          <div className="hero-art-caption">
            <span className="caption-line" />
            <span>Ideas, shaped into useful things.</span>
          </div>
          <a className="hero-scroll" href="#services" aria-label="Scroll to services">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDownRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <StudioTickerBand />

      <section className="services-section section-padding reveal-on-scroll" id="services">
        <div className="page-width">
          <div className="section-heading services-heading services-heading--editorial">
            <div className="services-hero-grid">
              <div>
                <p className="eyebrow">
                  <span>01</span> WHAT WE DO
                </p>
                <h2>
                  Everything your business needs <br />
                  <span>to go digital.</span>
                </h2>
                <div className="services-divider" aria-hidden="true" />
              </div>
              <ServicesHeroDiagram />
            </div>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article className="service-item" key={service.number}>
                <div className="service-card-glow" aria-hidden="true" />
                <div className="service-topline">
                  <span className="service-num">{service.number}</span>
                  <span className="service-num-line" aria-hidden="true" />
                </div>
                <div className="service-card-body">
                  <div className="service-card-copy">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <ServiceCardDiagram index={service.number} />
                </div>
                <a className="service-footer" href="#contact">
                  <span className="service-detail">{service.detail}</span>
                  <span className="service-arrow-circle" aria-hidden="true">
                    <ArrowRight />
                  </span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="solutions-section section-padding reveal-on-scroll" id="solutions">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A BETTER EVERYDAY</p>
              <h2>
                Start with a challenge.
                <br />
                <span>Build toward a possibility.</span>
              </h2>
            </div>
            <p className="heading-aside">
              A beautiful interface is only the beginning. The real value is in what it helps your
              customers and your team do next.
            </p>
          </div>
          <div className="solutions-grid">
            {solutions.map((solution, idx) => {
              const Icon = solution.icon;
              return (
                <article className="solution-card" key={solution.title}>
                  <div className="solution-icon">
                    <Icon aria-hidden="true" />
                  </div>
                  <p className="solution-audience">{solution.audience}</p>
                  <h3>{solution.title}</h3>
                  <p>{solution.text}</p>
                  <SolutionCardDiagram index={idx} />
                  <ul>
                    {solution.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <a href="#contact">
                    Talk through your idea <ArrowUpRight aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>


      <section className="work-section section-padding reveal-on-scroll" id="work">
        <div className="page-width">
          <div className="section-heading work-heading">
            <div>
              <p className="eyebrow">
                <span>02</span> SELECTED WORK
              </p>
              <h2>
                Real projects. <span>Real business solutions.</span>
              </h2>
            </div>
            <p className="heading-aside">
              Real websites and software, built around the day-to-day needs of the businesses behind
              them.
            </p>
          </div>
          <div className="work-toolbar">
            <div className="project-count" aria-live="polite">
              {String(filteredProjects.length).padStart(2, "0")} PROJECTS
            </div>
            <div className="work-controls">
              <div className="device-toggle" role="group" aria-label="Preview device">
                <button
                  type="button"
                  className={
                    deviceView === "laptop" ? "device-toggle-btn is-active" : "device-toggle-btn"
                  }
                  aria-pressed={deviceView === "laptop"}
                  onClick={() => setDeviceView("laptop")}
                >
                  <Monitor aria-hidden="true" />
                  <span>Laptop</span>
                </button>
                <button
                  type="button"
                  className={
                    deviceView === "mobile" ? "device-toggle-btn is-active" : "device-toggle-btn"
                  }
                  aria-pressed={deviceView === "mobile"}
                  onClick={() => setDeviceView("mobile")}
                >
                  <Smartphone aria-hidden="true" />
                  <span>Mobile</span>
                </button>
              </div>
              <div className="filter-list" aria-label="Filter projects">
                {filters.map((choice) => (
                  <Button
                    key={choice}
                    size="sm"
                    variant={filter === choice ? "default" : "ghost"}
                    className={filter === choice ? "filter-active" : "filter-button"}
                    aria-pressed={filter === choice}
                    onClick={() => setFilter(choice)}
                  >
                    {choice}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          <div className="project-grid" aria-live="polite">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                device={deviceView}
                isLive={Boolean(livePreviewIds[project.id])}
                onLoadLive={() => enableLivePreview(project.id)}
                onStopLive={() => disableLivePreview(project.id)}
                onOpen={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="reviews-section section-padding reveal-on-scroll" id="reviews">
        <div className="page-width">
          <div className="section-heading reviews-heading">
            <div>
              <p className="eyebrow">
                <span>03</span> CLIENT RELATIONSHIPS
              </p>
              <h2>
                Built with trust. <span>Backed by relationships.</span>
              </h2>
            </div>
            <div className="carousel-controls">
              <button
                type="button"
                className={autoPlayReviews ? "carousel-auto-btn is-active" : "carousel-auto-btn"}
                aria-pressed={autoPlayReviews}
                aria-label={
                  autoPlayReviews ? "Pause automatic review glide" : "Play automatic review glide"
                }
                onClick={() => setAutoPlayReviews((prev) => !prev)}
              >
                {autoPlayReviews ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
                <span>{autoPlayReviews ? "Auto" : "Paused"}</span>
              </button>
              <span className="carousel-counter">
                {String(reviewIndex + 1).padStart(2, "0")} /{" "}
                {String(maxReviewIndex + 1).padStart(2, "0")}
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={handlePrevReview}
                aria-label="Previous review"
                className="carousel-btn"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleNextReview}
                aria-label="Next review"
                className="carousel-btn"
              >
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div
            className="review-carousel-container"
            aria-live="polite"
            onMouseEnter={() => setReviewsPausedByHover(true)}
            onMouseLeave={() => setReviewsPausedByHover(false)}
            onFocusCapture={() => setReviewsPausedByHover(true)}
            onBlurCapture={() => setReviewsPausedByHover(false)}
          >
            <div
              className="review-carousel-track"
              style={{
                transform: `translateX(-${reviewIndex * (isMobileReviews ? 100 : 50)}%)`,
              }}
            >
              {reviews.map((review, index) => (
                <div className="review-slide" key={review.id}>
                  <article className="review-item no-image-review">
                    <div className="review-card-header">
                      <div className="review-monogram">{review.name.slice(0, 1)}</div>
                      <div className="review-stars" aria-label="5 out of 5 stars">
                        <Star className="star-icon" fill="currentColor" stroke="none" />
                        <Star className="star-icon" fill="currentColor" stroke="none" />
                        <Star className="star-icon" fill="currentColor" stroke="none" />
                        <Star className="star-icon" fill="currentColor" stroke="none" />
                        <Star className="star-icon" fill="currentColor" stroke="none" />
                      </div>
                    </div>
                    <span className="review-project-number">
                      CLIENT REVIEW&nbsp; / &nbsp;{String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{review.name}</h3>
                    <span className="review-product-badge">{review.product}</span>
                    <p className="review-quote">“{review.quote}”</p>
                    <span className="review-divider" />
                    <div className="review-kind">
                      <span>ALAIYA TECHNOLOGIES</span>
                      <span className="review-verified-badge">VERIFIED CLIENT</span>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-progress" aria-hidden="true">
            <span
              style={{
                width: `${100 / (maxReviewIndex + 1)}%`,
                transform: `translateX(${reviewIndex * 100}%)`,
              }}
            />
          </div>
        </div>
      </section>

      <section className="about-section section-padding reveal-on-scroll" id="about">
        <div className="page-width about-layout">
          <div className="about-copy">
            <p className="eyebrow">
              <span>04</span> A LITTLE ABOUT US
            </p>
            <h2>
              Technology should make <span>business simpler.</span>
            </h2>
            <p className="about-description">
              At Alaiya Technologies, we believe every business deserves technology that works for
              them. We combine thoughtful design, practical development, and a deep understanding of
              business needs to create solutions that are useful, intuitive, and built for growth.
            </p>
            <div className="expertise-list">
              {[
                "Modern web development",
                "Business software",
                "UI/UX design",
                "Workflow automation",
                "UDYAM / MSME Certified",
              ].map((item) => (
                <span key={item}>
                  <Check aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="about-visual">
            <img
              src={workArtwork}
              alt="Conceptual digital product screens composed for Alaiya Technologies"
              width={1440}
              height={960}
              loading="lazy"
              decoding="async"
            />
            <div className="visual-index">
              <span>ALAIYA / STUDIO</span>
              <span>DESIGN × TECHNOLOGY</span>
            </div>
            <div className="visual-stamp">
              <MousePointer2 aria-hidden="true" />
              <span>
                MADE TO
                <br />
                MAKE SENSE
              </span>
            </div>
            <div className="visual-footer">
              <span>THOUGHTFUL BY DESIGN</span>
              <ArrowDownRight aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section className="process-section section-padding reveal-on-scroll" id="process">
        <div className="page-width">
          <div className="section-heading process-heading">
            <div>
              <p className="eyebrow">
                <span>05</span> HOW WE WORK
              </p>
              <h2>
                From your idea <span>to a working product.</span>
              </h2>
            </div>
            <p className="heading-aside">
              Good work happens when everyone knows what comes next. Here’s how we get there,
              together.
            </p>
          </div>
          <div className="process-modern-grid">
            {process.map((step, idx) => {
              const tags = ["Discovery", "Architecture", "Engineering", "Launch & Care"];
              return (
                <article className="process-modern-card" key={step.number}>
                  <div className="process-modern-top">
                    <span className="process-modern-num">{step.number}</span>
                    <span className="process-modern-tag">{tags[idx] ?? "Phase"}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <div className="process-modern-bar" aria-hidden="true">
                    <span />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>



      <section className="pricing-section section-padding reveal-on-scroll" id="pricing">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                <span>06</span> TRANSPARENT PRICING
              </p>
              <h2>
                Simple plans, <span>or build your own.</span>
              </h2>
            </div>
            <p className="heading-aside">
              Founding-client pricing with no GST and no hidden fees. Ad budgets are paid directly
              to Google or Meta.
            </p>
          </div>

          <div className="pricing-plans-grid">
            {pricingPlans.map((plan) => (
              <article
                key={plan.id}
                className={`pricing-plan-card ${plan.featured ? "is-featured" : ""}`}
              >
                <div className="pricing-plan-top">
                  <span className="pricing-plan-badge">{plan.badge}</span>
                  <h3>{plan.name}</h3>
                  <div className="pricing-plan-price">
                    <strong>{plan.price}</strong>
                    <span>{plan.period}</span>
                  </div>
                  <p className="pricing-plan-goal">{plan.goal}</p>
                </div>
                <ul className="pricing-plan-features">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <CheckCircle2 aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <a className="pricing-plan-cta" href="#contact">
                  Choose {plan.name} <ArrowUpRight aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>

          <div className="pricing-builder">
            <div className="pricing-builder-head">
              <div>
                <p className="eyebrow">A LA CARTE</p>
                <h3>Build Your Own Plan</h3>
                <p>Pick only the services you need to fit your exact budget.</p>
              </div>
              <div className="pricing-builder-summary">
                <div>
                  <span>Monthly</span>
                  <strong>₹{customMonthlyTotal.toLocaleString("en-IN")}</strong>
                </div>
                <div>
                  <span>One-time</span>
                  <strong>₹{customOneTimeTotal.toLocaleString("en-IN")}</strong>
                </div>
                <a className="pricing-builder-cta" href="#contact">
                  Get Custom Quote <ArrowRight aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="pricing-builder-groups">
              {aLaCarteModules.map((group) => (
                <div className="pricing-builder-group" key={group.category}>
                  <h4>{group.category}</h4>
                  <div className="pricing-module-list">
                    {group.items.map((item) => {
                      const active = selectedModules.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          className={`pricing-module-item ${active ? "is-selected" : ""}`}
                          onClick={() => toggleModule(item.id)}
                        >
                          <div className="pricing-module-check" aria-hidden="true">
                            {active && <Check />}
                          </div>
                          <div className="pricing-module-info">
                            <strong>{item.label}</strong>
                            <span>{item.note}</span>
                          </div>
                          <div className="pricing-module-price">
                            <strong>₹{item.price.toLocaleString("en-IN")}</strong>
                            <small>{item.type}</small>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="faq-section section-padding reveal-on-scroll" id="faq">
        <div className="page-width faq-layout">
          <div>
            <p className="eyebrow">BEFORE WE BEGIN</p>
            <h2>
              Good questions.
              <br />
              <span>Clear answers.</span>
            </h2>
            <p className="heading-aside">
              Every project starts with a conversation. Here are a few things you might be wondering
              about.
            </p>
            <a className="faq-contact" href="#contact">
              Have a different question? <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.question}>
                <summary>
                  <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
                  <span>{faq.question}</span>
                  <span className="faq-toggle" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section reveal-on-scroll" id="contact">
        <div className="page-width contact-layout">
          <div className="contact-copy">
            <p className="eyebrow eyebrow-light">
              <span>06</span> YOUR NEXT CHAPTER
            </p>
            <h2>
              Have an idea?
              <br />
              <span>Let’s build something great.</span>
            </h2>
            <p>
              Whether you need a business website, a custom CRM, or a completely new software
              product, we’re ready to hear what you have in mind.
            </p>

            <div
              className="contact-channels"
              style={{
                marginTop: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                padding: "16px",
                borderRadius: "6px",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                fontSize: "12px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <span style={{ color: "rgba(255, 255, 255, 0.65)" }}>Customer Support:</span>
                <a
                  href="mailto:support@gadhavi.me"
                  style={{
                    color: "#34d399",
                    fontWeight: 600,
                    textDecoration: "underline",
                    textUnderlineOffset: "4px",
                  }}
                >
                  support@gadhavi.me
                </a>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <span style={{ color: "rgba(255, 255, 255, 0.65)" }}>Direct Inquiries:</span>
                <a
                  href="mailto:smit44787@gmail.com"
                  style={{
                    color: "#34d399",
                    fontWeight: 600,
                    textDecoration: "underline",
                    textUnderlineOffset: "4px",
                  }}
                >
                  smit44787@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-signoff">
              <span className="status-dot" /> GOOD THINGS START WITH A CONVERSATION
            </div>
          </div>
          <form
            className="inquiry-form"
            onSubmit={handleInquiry}
            onChange={() => setFormMessage("")}
          >
            <div className="form-heading">
              <span>PROJECT INQUIRY</span>
              <span>TAKES A FEW MINUTES</span>
            </div>
            <div className="form-fields">
              <label>
                Full name
                <input autoComplete="name" name="name" placeholder="Your name" required />
              </label>
              <label>
                Email address
                <input
                  autoComplete="email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  required
                />
              </label>
              <label>
                Business name
                <input
                  autoComplete="organization"
                  name="business"
                  placeholder="Your business"
                  required
                />
              </label>
              <label>
                What can we help with?
                <select name="service" defaultValue="" required>
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Website design & development</option>
                  <option>Custom software development</option>
                  <option>CRM & business automation</option>
                  <option>Digital product development</option>
                  <option>Something else</option>
                </select>
              </label>
              <label className="form-description">
                Tell us a little about your project
                <textarea
                  name="description"
                  placeholder="What are you hoping to build?"
                  rows={3}
                  required
                />
              </label>
            </div>
            <div className="form-submit-row">
              <Button type="submit" className="button-electric" size="lg" disabled={isSending}>
                {isSending ? "Sending" : "Send inquiry"} <ArrowUpRight aria-hidden="true" />
              </Button>
              <span>YOUR PROJECT STARTS HERE</span>
            </div>
            {formMessage && (
              <p className="form-status" role="status">
                {formMessage}
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-width footer-container">
          <div className="footer-main-grid">
            {/* Left Column: Brand & Tagline + Contact Pills */}
            <div className="footer-left-col">
              <div className="footer-brand-lockup">
                <a
                  className="brand footer-brand"
                  href="#home"
                  aria-label="Alaiya Technologies home"
                >
                  <span className="brand-symbol" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="brand-name">
                    ALAIYA <span>TECHNOLOGIES</span>
                  </span>
                </a>
                <div className="footer-tagline-block">
                  <span>Building digital solutions</span>
                  <span>
                    for <strong className="glow-emerald">tomorrow.</strong>
                  </span>
                </div>
              </div>

              <div className="footer-contact-pills">
                <div className="contact-pill-item">
                  <span className="contact-pill-label">Customer Support</span>
                  <a className="contact-pill-box" href="mailto:support@gadhavi.me">
                    <Mail className="pill-icon" aria-hidden="true" />
                    <span className="pill-text">support@gadhavi.me</span>
                    <ArrowUpRight className="pill-arrow" aria-hidden="true" />
                  </a>
                </div>
                <div className="contact-pill-item">
                  <span className="contact-pill-label">Direct Inquiries</span>
                  <a className="contact-pill-box" href="mailto:smit44787@gmail.com">
                    <Mail className="pill-icon" aria-hidden="true" />
                    <span className="pill-text">smit44787@gmail.com</span>
                    <ArrowUpRight className="pill-arrow" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Center Column: UDYAM / MSME Micro Enterprise Medallion */}
            <div className="footer-center-col">
              <div className="udyam-seal-wrapper">
                <img
                  src={udyamBadgeImage}
                  alt="UDYAM MSME Micro Enterprise"
                  className="udyam-seal-img"
                  width="180"
                  height="180"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Right Column: Explore + Our Services */}
            <div className="footer-right-col">
              <div className="footer-nav-column">
                <span className="footer-column-heading">EXPLORE</span>
                <nav className="footer-nav-menu" aria-label="Explore navigation">
                  {footerExplore.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a key={item.label} href={item.href} className="footer-menu-link">
                        <Icon className="menu-icon" aria-hidden="true" />
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="footer-vertical-rule" aria-hidden="true" />

              <div className="footer-nav-column">
                <span className="footer-column-heading">OUR SERVICES</span>
                <nav className="footer-nav-menu" aria-label="Services navigation">
                  {footerServices.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a key={item.label} href={item.href} className="footer-menu-link">
                        <Icon className="menu-icon" aria-hidden="true" />
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </nav>
              </div>
            </div>
          </div>

          {/* Bottom Bar: 4 sections with vertical dividers */}
          <div className="footer-bottom-bar">
            <div className="bottom-bar-segment">
              <span>© {new Date().getFullYear()} ALAIYA TECHNOLOGIES</span>
            </div>

            <div className="bottom-bar-sep" aria-hidden="true" />

            <div className="bottom-bar-segment cert-segment">
              <span className="cert-badge-icon" aria-hidden="true">
                <Check className="cert-check-svg" strokeWidth={3} />
              </span>
              <span className="cert-text">UDYAM / MSME MICRO ENTERPRISE</span>
            </div>

            <div className="bottom-bar-sep" aria-hidden="true" />

            <div className="bottom-bar-segment purpose-segment">
              <Leaf className="purpose-leaf-icon" aria-hidden="true" />
              <span>MADE WITH PURPOSE.</span>
            </div>

            <div className="bottom-bar-sep" aria-hidden="true" />

            <div className="bottom-bar-segment backtop-segment">
              <a href="#home" className="back-to-top-btn">
                <span>BACK TO TOP</span>
                <span className="arrow-sym">↑</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {selectedProject && (
        <div
          className="project-dialog-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
        >
          <section
            className="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
          >
            <Button
              className="dialog-close"
              size="icon"
              variant="ghost"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X />
            </Button>
            <ProjectPreview
              project={selectedProject}
              device={deviceView}
              showLiveIframe={canEmbedLivePreview(selectedProject)}
            />
            <div className="dialog-copy">
              <p className="eyebrow">
                {selectedProject.category} <span>·</span> REAL PROJECT
              </p>
              <h2 id="project-dialog-title">{selectedProject.name}</h2>
              <h3>{selectedProject.product}</h3>
              <p>{selectedProject.description}</p>
              <div className="dialog-actions">
                {selectedProject.url && (
                  <a
                    className="button-link"
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open full website <ArrowUpRight aria-hidden="true" />
                  </a>
                )}
                <Button variant="outline" onClick={() => setSelectedProject(null)}>
                  Close preview <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
