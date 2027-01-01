import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Film,
  Globe,
  Headphones,
  Instagram,
  Layers,
  LayoutGrid,
  Linkedin,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  Palette,
  Phone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Workflow,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard, ProjectPreview, type DeviceView } from "@/components/ProjectPreview";
import { StudioTickerBand } from "@/components/StudioTickerBand";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { AlaiyaLogo } from "@/components/AlaiyaLogo";
import { AiReelsSection, DigitalMarketingSection } from "@/components/AgencyGrowthSections";
import { type ShowcaseProject } from "@/lib/project-previews";
import { submitInquiry } from "@/lib/contact.functions";
import saiReviewImage from "@/assets/sai-computers.webp";
import alaiyaHubReviewImage from "@/assets/alaiyahub.webp";
import keepaliveImage from "@/assets/keepalive.webp";
import mypicImage from "@/assets/mypic.webp";
import udyamBadgeImage from "@/assets/udyam-badge-2x.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alaiya Technologies — Full-Spectrum Digital, Marketing & AI Agency" },
      {
        name: "description",
        content:
          "Websites, custom software, Meta & Google Ads, and high-retention AI Reels. Full-spectrum digital agency built to scale modern businesses.",
      },
      {
        property: "og:title",
        content: "Alaiya Technologies — Full-Spectrum Digital, Marketing & AI Agency",
      },
      {
        property: "og:description",
        content:
          "Websites, custom software, Meta & Google Ads, and high-retention AI Reels. Full-spectrum digital agency built to scale modern businesses.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const navigation = [
  { label: "Services", href: "#services" },
  { label: "Marketing", href: "#marketing" },
  { label: "AI Reels", href: "#ai-reels" },
  { label: "Our Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "FAQs", href: "#faq" },
];

const agencyServices = [
  {
    title: "Websites & High-Converting Funnels",
    description:
      "Fast, mobile-first business websites, SaaS landing pages, and e-commerce storefronts engineered to turn ad clicks into booked calls and sales.",
    icon: Globe,
    tag: "Web & CRO",
  },
  {
    title: "Custom Software & AlaiyaHub CRM",
    description:
      "Tailored internal tools, client portals, billing dashboards, and CRM pipelines built around how your team actually operates.",
    icon: LayoutGrid,
    tag: "Software",
  },
  {
    title: "Meta & Google Ads Management",
    description:
      "Full-funnel paid acquisition across Facebook, Instagram, Google Search, Performance Max, and YouTube with server-side CAPI tracking.",
    icon: Megaphone,
    tag: "Paid Media",
  },
  {
    title: "AI Reels & Short-Form Video",
    description:
      "AI UGC spokespersons, 3D product motion, faceless authority hooks, and multilingual lip-sync reels produced in 48-hour sprints.",
    icon: Film,
    tag: "AI Video",
  },
  {
    title: "Brand Identity & UI/UX Design",
    description:
      "Cohesive visual systems, design tokens, pitch decks, and product interfaces that make your brand look unmistakable.",
    icon: Palette,
    tag: "Design",
  },
  {
    title: "AI Workflows & Automation",
    description:
      "Automated WhatsApp lead follow-ups, CRM syncing, AI customer support agents, and reporting pipelines that save hours every week.",
    icon: Bot,
    tag: "Automation",
  },
];

const showcaseProjects: ShowcaseProject[] = [
  {
    id: "sai-computers",
    name: "Sai Computers",
    product: "Storefront & Service Catalog",
    category: "E-Commerce",
    description: "Modern storefront and service catalog for a leading computer hardware & repair hub.",
    url: "https://saicomputers.in",
    image: saiReviewImage,
    frameBlocked: false,
  },
  {
    id: "alaiyahub",
    name: "AlaiyaHub CRM",
    product: "Client Operations & CRM",
    category: "SaaS & CRM",
    description: "All-in-one client operations, invoicing, and lead pipeline platform.",
    url: "https://alaiyahub.com",
    image: alaiyaHubReviewImage,
    frameBlocked: true,
  },
  {
    id: "keepalive",
    name: "KeepAlive",
    product: "Uptime Monitoring",
    category: "Cloud Tool",
    description: "Lightweight uptime monitoring and automated health-check alerts for web services.",
    url: "https://supaactive.vercel.app/",
    image: keepaliveImage,
    frameBlocked: false,
  },
  {
    id: "maxx-fine-jewellery",
    name: "Maxx Fine Jewellery",
    product: "Heritage gold & diamond jewellery website",
    category: "Luxury Retail",
    description: "Heritage gold & diamond jewellery website",
    url: "https://khodiyarjewels.vercel.app/",
    image: saiReviewImage,
    frameBlocked: true,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Audit & Strategy",
    description: "We dissect your offer, ad accounts, website conversion leaks, and competitor creatives.",
  },
  {
    step: "02",
    title: "Build & Produce",
    description: "We design & ship your landing pages, software, and batches of AI Reels & ad creatives.",
  },
  {
    step: "03",
    title: "Launch & Track",
    description: "Meta CAPI, Google Tag Manager, and CRM attribution go live so every rupee is tracked.",
  },
  {
    step: "04",
    title: "Scale & Optimize",
    description: "Weekly creative refreshes, A/B hook testing, and budget scaling into winning campaigns.",
  },
];

const pricingPlans = [
  {
    name: "AI Reels & Creative Pack",
    price: "₹24,999",
    period: "/month",
    description: "For brands that need high-retention vertical video & ad creatives every week.",
    features: [
      "12 Custom AI Reels / month (UGC, 3D, or Faceless)",
      "Hook-first scriptwriting & AI voiceovers",
      "Dynamic captions & 4K 9:16 exports",
      "3x A/B opening hook variations for ads",
      "48-hour turnaround per batch",
    ],
    cta: "Start Reels Pack",
    highlighted: false,
  },
  {
    name: "Growth Marketing Retainer",
    price: "₹44,999",
    period: "/month",
    description: "Full-funnel Meta Ads + Google Ads management paired with conversion landing pages.",
    features: [
      "Meta Ads (FB/IG) + Google Ads (Search/PMax)",
      "8 Performance AI Reels / month included",
      "1 High-converting campaign landing page",
      "Pixel, CAPI & GA4 server-side tracking",
      "Weekly ROAS & lead-quality reporting",
    ],
    cta: "Scale With Paid Ads",
    highlighted: true,
  },
  {
    name: "Full-Stack Agency Partner",
    price: "Custom",
    period: "project / retainer",
    description: "End-to-end website, custom software/CRM, paid media, and AI automation.",
    features: [
      "Custom website or web app + AlaiyaHub CRM",
      "Omnichannel Meta, Google & YouTube Ads",
      "20+ AI Reels & multilingual dubbing",
      "WhatsApp & CRM lead automation",
      "Dedicated strategist & priority Slack/WhatsApp",
    ],
    cta: "Book Strategy Call",
    highlighted: false,
  },
];

const morePricingPlans = [
  {
    name: "Starter Plan",
    price: "₹3,999",
    period: "/ month",
    description: "Look active and trusted on Google and Instagram.",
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
    cta: "Choose Starter Plan",
    highlighted: false,
  },
  {
    name: "Growth Plan",
    badge: "Most Popular",
    price: "₹7,999",
    period: "/ month",
    description: "Get found, get noticed, and bring in new customer enquiries using targeted ads.",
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
    cta: "Choose Growth Plan",
    highlighted: true,
  },
];

const alaCarteGroups = [
  {
    category: "Google Services",
    items: [
      {
        id: "gbp-setup",
        name: "Google Business Profile Setup",
        description: "Create or fix your Google Maps listing",
        price: 1499,
        billing: "One-time" as const,
      },
      {
        id: "gbp-posts",
        name: "Google Business Profile Posts",
        description: "Weekly posts and photo updates",
        price: 999,
        billing: "Monthly" as const,
      },
      {
        id: "google-reviews",
        name: "Google Reviews System",
        description: "Custom review QR code & systematic replies",
        price: 999,
        billing: "Monthly" as const,
      },
      {
        id: "seo-geo-aeo",
        name: "SEO & AI Search (GEO / AEO)",
        description: "Rank on Google, ChatGPT, Gemini & Perplexity",
        price: 2499,
        billing: "Monthly" as const,
      },
    ],
  },
  {
    category: "Social Media",
    items: [
      {
        id: "social-setup",
        name: "Instagram & Facebook Profile Setup",
        description: "Bio optimization, highlights & brand alignment",
        price: 1499,
        billing: "One-time" as const,
      },
      {
        id: "social-posts",
        name: "Social Media Posts (8–16 / mo)",
        description: "Professionally designed posts with captions",
        price: 1999,
        billing: "Monthly" as const,
      },
      {
        id: "reels",
        name: "Reels (2–4 / mo)",
        description: "Short-form video editing or AI video tools",
        price: 1999,
        billing: "Monthly" as const,
      },
    ],
  },
  {
    category: "Paid Ads",
    items: [
      {
        id: "meta-ads",
        name: "Instagram & Facebook Ads Management",
        description: "AI ad concepts, creatives & copy (ad spend separate)",
        price: 2499,
        billing: "Monthly" as const,
      },
      {
        id: "google-ads",
        name: "Google Ads Management",
        description: "Campaign setup & active management (ad spend separate)",
        price: 2499,
        billing: "Monthly" as const,
      },
    ],
  },
  {
    category: "Website & Landing Pages",
    items: [
      {
        id: "new-website",
        name: "New Website / Landing Page",
        description: "Fast, mobile-friendly with WhatsApp booking",
        price: 4999,
        billing: "One-time" as const,
      },
      {
        id: "website-care",
        name: "Website Care",
        description: "Security updates, bug fixes & backups",
        price: 999,
        billing: "Monthly" as const,
      },
    ],
  },
];

const testimonials = [
  {
    quote:
      "Alaiya Technologies rebuilt our entire digital presence and launched our Meta & Google campaigns. Our inbound leads tripled within 60 days.",
    author: "Ramesh Patel",
    role: "Founder, Sai Computers",
  },
  {
    quote:
      "Their AI Reels format saved us weeks of studio shoots. We tested 10 hooks in one week and cut our cost per lead by 40%.",
    author: "Priya Sharma",
    role: "Marketing Lead, D2C Beauty",
  },
  {
    quote:
      "From custom CRM workflows to high-converting landing pages, they operate like an in-house product and growth team.",
    author: "Vikram Desai",
    role: "Director, B2B Services",
  },
  {
    quote:
      "Our new e-commerce storefront loads in under a second and checkout conversions jumped 35% in the very first month.",
    author: "Ananya Mehta",
    role: "Co-Founder, Aura Lifestyle",
  },
  {
    quote:
      "Alaiya's Google Ads & SEO overhaul put us in the top 3 local pack results. Phone inquiries haven't stopped since.",
    author: "Karan Joshi",
    role: "Owner, Joshi Dental Studio",
  },
  {
    quote:
      "The automated WhatsApp + CRM pipeline they built eliminated manual follow-ups and doubled our demo show-up rate.",
    author: "Neha Kulkarni",
    role: "Head of Sales, FinEdge",
  },
  {
    quote:
      "Super responsive team. They turned our rough product idea into a polished SaaS MVP in 3 weeks flat.",
    author: "Arjun Nair",
    role: "Founder, TrackFlow",
  },
  {
    quote:
      "Their scroll-stopping AI Reels outperformed our traditional agency videos by 3x ROAS on Instagram.",
    author: "Sneha Verma",
    role: "Brand Manager, GlowLab",
  },
];

const faqs = [
  {
    q: "Can we hire you only for Meta/Google Ads or only for AI Reels?",
    a: "Yes. You can start with a standalone AI Reels pack, a Paid Ads retainer, or a website/software build—and bundle services whenever you're ready.",
  },
  {
    q: "How fast can you launch our first ad campaign or AI Reels batch?",
    a: "AI Reels batches are delivered within 48–72 hours after onboarding. Full Meta & Google Ads setups with tracking and landing pages go live within 7–10 days.",
  },
  {
    q: "Do you handle ad spend billing?",
    a: "Ad spend is paid directly by you to Meta and Google from your own ad account, so you retain 100% ownership of your data, pixel, and creative assets.",
  },
  {
    q: "What makes your AI Reels different from generic AI videos?",
    a: "We combine direct-response copywriting, 3-second visual pattern interrupts, custom brand typography, and human-paced editing—so they look like native, high-converting studio content.",
  },
];

function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useScrollProgress<HTMLElement>(120);
  const [activePreview, setActivePreview] = useState<ShowcaseProject | null>(null);
  const [livePreviewIds, setLivePreviewIds] = useState<Record<string, boolean>>({});
  const [deviceView, setDeviceView] = useState<DeviceView>("desktop");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState("Full-Stack Agency (Web + Ads + AI Reels)");
  const [showMorePlans, setShowMorePlans] = useState(false);
  const [selectedAlaCarte, setSelectedAlaCarte] = useState<string[]>([]);

  const toggleAlaCarteItem = (id: string) => {
    setSelectedAlaCarte((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const alaCarteMonthlyTotal = alaCarteGroups
    .flatMap((g) => g.items)
    .filter((item) => selectedAlaCarte.includes(item.id) && item.billing === "Monthly")
    .reduce((sum, item) => sum + item.price, 0);

  const alaCarteOneTimeTotal = alaCarteGroups
    .flatMap((g) => g.items)
    .filter((item) => selectedAlaCarte.includes(item.id) && item.billing === "One-time")
    .reduce((sum, item) => sum + item.price, 0);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const runSubmitInquiry = useServerFn(submitInquiry);

  const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbzBEh3ImVJC8mFTEfwEMaoTlWo79ae7IsMxpo2kk0h1mqdVv7sBiuv31Y2moHACEAHSiA/exec";

  async function handleContactSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus(null);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("company", company || "");
      formData.append("service", service);
      formData.append("message", message);

      await Promise.all([
        runSubmitInquiry({
          data: {
            name,
            email,
            company: company || undefined,
            service,
            message,
          },
        }),
        fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          body: formData,
        }),
      ]);
      setSubmitStatus({
        type: "success",
        text: "Thanks! Your inquiry has been received. We'll reply within 24 hours.",
      });
      setTimeout(() => setSubmitStatus(null), 2000);
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch (err) {
      setSubmitStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Something went wrong. Please email support@gadhavi.me.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Header */}
      <div className="h-16" aria-hidden="true" />
      <header
        ref={headerRef}
        style={{
          top: "calc(var(--scroll-p, 0) * 12px)",
          height: "calc(64px - var(--scroll-p, 0) * 8px)",
          width: "calc(100vw - var(--scroll-p, 0) * (100vw - min(94vw, 76rem)))",
          borderRadius: "calc(var(--scroll-p, 0) * 28px)",
          backgroundColor:
            "color-mix(in oklab, var(--background) calc(88% - var(--scroll-p, 0) * 24%), transparent)",
          backdropFilter:
            "blur(calc(12px + var(--scroll-p, 0) * 8px)) saturate(calc(100% + var(--scroll-p, 0) * 50%))",
          WebkitBackdropFilter:
            "blur(calc(12px + var(--scroll-p, 0) * 8px)) saturate(calc(100% + var(--scroll-p, 0) * 50%))",
          boxShadow:
            "inset 0 1px 0 0 rgba(255, 255, 255, calc(var(--scroll-p, 0) * 0.25)), 0 20px 25px -5px rgba(0, 0, 0, 0.1)",
        }}
        className="fixed left-1/2 z-50 -translate-x-1/2 border border-border/50 will-change-[top,width,height,border-radius,background-color,backdrop-filter]"
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5 text-foreground" aria-label="Alaiya Technologies">
            <AlaiyaLogo />
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="/products"
              className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              Products
            </a>
            <a
              href="/internships"
              className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              Internships
            </a>
            <Button asChild size="sm" className="rounded-full px-5">
              <a href="#contact">
                Start a Project
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </a>
            </Button>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-border bg-background px-4 py-4 md:hidden">
            <div className="flex flex-col space-y-3">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <a href="/products" className="text-sm font-medium text-foreground">
                Products
              </a>
              <a href="/internships" className="text-sm font-medium text-foreground">
                Internships
              </a>
              <Button asChild className="w-full rounded-full">
                <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                  Start a Project
                </a>
              </Button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,oklch(0.52_0.24_272/0.12),transparent_45%),radial-gradient(circle_at_bottom_right,oklch(0.68_0.19_35/0.10),transparent_45%)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
                <Rocket className="h-3.5 w-3.5" />
                Full-Spectrum Digital, Marketing &amp; AI Agency
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                We Build{" "}
                <span className="bg-gradient-to-r from-primary via-violet-600 to-orange-500 bg-clip-text text-transparent">
                  Websites, Paid Ads &amp; AI Reels
                </span>{" "}
                That Scale Revenue
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-xl">
                One agency for everything modern brands need: high-converting websites, custom CRM software, Meta &amp; Google Ads, and scroll-stopping AI Reels.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Button asChild size="lg" className="h-12 rounded-full px-7 text-base shadow-lg shadow-primary/25">
                  <a href="#contact">
                    Book a Free Strategy Call
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 rounded-full px-7 text-base">
                  <a href="#marketing">Explore Growth Services</a>
                </Button>
              </div>

              <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-card/80 p-5 shadow-sm backdrop-blur-sm sm:grid-cols-4">
                <div>
                  <div className="font-display text-2xl font-bold text-foreground sm:text-3xl">4.2x</div>
                  <div className="text-xs text-muted-foreground">Avg. Meta &amp; Google ROAS</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-foreground sm:text-3xl">48h</div>
                  <div className="text-xs text-muted-foreground">AI Reels Turnaround</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-foreground sm:text-3xl">50+</div>
                  <div className="text-xs text-muted-foreground">Websites &amp; Apps Shipped</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-foreground sm:text-3xl">100%</div>
                  <div className="text-xs text-muted-foreground">Pixel &amp; CAPI Attribution</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ticker */}
        <StudioTickerBand />

        {/* Digital Marketing Section (Meta, Google Ads, Campaigns) */}
        <DigitalMarketingSection />

        {/* AI Reels Studio Section */}
        <AiReelsSection />

        {/* Full Agency Services */}
        <section id="services" className="border-t border-border/70 bg-muted/35 py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                <Layers className="h-3.5 w-3.5" />
                Everything an Agency Can Have
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                End-to-End Capabilities Under One Roof
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                No more juggling freelancers for code, design, ads, and video. Our teams ship together.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {agencyServices.map((srv) => {
                const Icon = srv.icon;
                return (
                  <div
                    key={srv.title}
                    className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
                  >
                    {/* Top Visual UI Banner */}
                    <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-slate-100 p-4 dark:from-indigo-950/50 dark:via-slate-900 dark:to-slate-950">
                      {srv.tag === "Web & CRO" && (
                        <div className="relative flex w-full max-w-[230px] items-end gap-2">
                          <div className="flex-1 rounded-lg border border-slate-200/80 bg-white p-2.5 shadow-sm">
                            <div className="flex items-center gap-1">
                              <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            </div>
                            <div className="mt-2 h-2 w-20 rounded bg-slate-800" />
                            <div className="mt-1 h-1.5 w-24 rounded bg-slate-300" />
                            <div className="mt-2.5 flex gap-1.5">
                              <span className="h-4 w-12 rounded bg-indigo-600" />
                              <span className="h-4 w-10 rounded border border-slate-200 bg-slate-50" />
                            </div>
                          </div>
                          <div className="w-12 rounded-lg border border-slate-200/80 bg-white p-1.5 shadow-sm">
                            <div className="h-1.5 w-6 rounded bg-indigo-500" />
                            <div className="mt-1.5 h-8 rounded bg-indigo-50" />
                          </div>
                        </div>
                      )}

                      {srv.tag === "Software" && (
                        <div className="w-full max-w-[240px] rounded-lg border border-slate-200/80 bg-white p-2.5 shadow-sm">
                          <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                            <span className="text-[9px] font-bold text-slate-700">AlaiyaHub CRM</span>
                            <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-600">Live</span>
                          </div>
                          <div className="mt-2 grid grid-cols-3 gap-1.5">
                            <div className="rounded bg-slate-50 p-1.5">
                              <div className="h-1.5 w-8 rounded bg-slate-300" />
                              <div className="mt-1.5 h-4 rounded bg-white shadow-2xs" />
                            </div>
                            <div className="rounded bg-indigo-50/70 p-1.5">
                              <div className="h-1.5 w-8 rounded bg-indigo-300" />
                              <div className="mt-1.5 h-4 rounded bg-white shadow-2xs" />
                            </div>
                            <div className="rounded bg-emerald-50/70 p-1.5">
                              <div className="h-1.5 w-8 rounded bg-emerald-300" />
                              <div className="mt-1.5 h-4 rounded bg-white shadow-2xs" />
                            </div>
                          </div>
                        </div>
                      )}

                      {srv.tag === "Paid Media" && (
                        <img
                          src="/capabilities/paid-media.jpg"
                          alt={srv.title}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}

                      {srv.tag === "AI Video" && (
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-28 w-16 flex-col justify-between rounded-xl border-2 border-slate-800 bg-gradient-to-b from-indigo-600 to-violet-800 p-1.5 text-white shadow-md">
                            <span className="self-end rounded bg-black/40 px-1 text-[7px]">9:16</span>
                            <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-white text-[9px] text-slate-900">▶</span>
                            <div className="h-1 w-full rounded bg-white/40" />
                          </div>
                          <div className="space-y-1.5">
                            <div className="rounded-md bg-white px-2.5 py-1 text-[9px] font-semibold text-slate-800 shadow-xs">Dynamic Captions</div>
                            <div className="rounded-md bg-white px-2.5 py-1 text-[9px] font-semibold text-slate-800 shadow-xs">3s Viral Hook</div>
                          </div>
                        </div>
                      )}

                      {srv.tag === "Design" && (
                        <img
                          src="/capabilities/design.jpg"
                          alt={srv.title}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}

                      {srv.tag === "Automation" && (
                        <div className="flex items-center gap-2">
                          <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[9px] font-semibold text-slate-700 shadow-xs">
                            Lead In
                          </div>
                          <span className="text-indigo-500">→</span>
                          <div className="rounded-lg border border-indigo-200 bg-indigo-600 px-2.5 py-1.5 text-[9px] font-semibold text-white shadow-xs">
                            AI Bot
                          </div>
                          <span className="text-indigo-500">→</span>
                          <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[9px] font-semibold text-emerald-700 shadow-xs">
                            CRM Sync
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="p-7">
                      <div className="flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                          {srv.tag}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-bold text-foreground">{srv.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{srv.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Work / Portfolio */}
        <section id="work" className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-foreground">
                  <Code2 className="h-3.5 w-3.5 text-primary" />
                  Selected Work
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Websites &amp; Software Built to Perform
                </h2>
              </div>
              <a
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                View all products
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {showcaseProjects.map((project) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  device="desktop"
                  isLive={Boolean(livePreviewIds[project.name])}
                  onLoadLive={() =>
                    setLivePreviewIds((prev) => ({ ...prev, [project.name]: true }))
                  }
                  onStopLive={() =>
                    setLivePreviewIds((prev) => ({ ...prev, [project.name]: false }))
                  }
                  onOpen={() => setActivePreview(project)}
                />
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <a
                href="/products"
                className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-sm transition hover:border-primary/40 hover:bg-muted"
              >
                See more work
                <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </section>

        {/* 4-Step Process */}
        <section className="border-y border-border/70 bg-slate-950 py-20 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                How We Work
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
                From Audit to Scale in 4 Clear Steps
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((item) => (
                <div
                  key={item.step}
                  className="flex flex-col justify-between rounded-2xl border border-indigo-500/30 bg-white/[0.04] p-6 transition-colors hover:border-indigo-400/50"
                >
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-xl font-bold text-indigo-400">{item.step}</span>
                      <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.description}</p>
                  </div>

                  {/* Mini Dashboard Mockup */}
                  <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#0b0f1a] shadow-lg">
                    <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-1.5">
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-500/80" />
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
                      </div>
                      <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                        {item.step === "01" && "Audit Report"}
                        {item.step === "02" && "Build & Produce"}
                        {item.step === "03" && "Analytics"}
                        {item.step === "04" && "Scale & Optimize"}
                      </span>
                    </div>

                    {item.step === "01" && (
                      <div className="grid grid-cols-2 gap-2 p-3 text-[10px]">
                        <div className="rounded-lg border border-white/5 bg-white/[0.03] p-2">
                          <div className="text-[9px] font-medium text-slate-400">Conversion Funnel</div>
                          <div className="mt-2 space-y-1">
                            <div className="h-2 w-full rounded bg-indigo-500/70" />
                            <div className="mx-auto h-2 w-4/5 rounded bg-violet-500/70" />
                            <div className="mx-auto h-2 w-3/5 rounded bg-rose-500/70" />
                          </div>
                        </div>
                        <div className="rounded-lg border border-white/5 bg-white/[0.03] p-2">
                          <div className="text-[9px] font-medium text-slate-400">Ad Health</div>
                          <div className="mt-2 space-y-1.5">
                            <div className="flex items-center justify-between text-[8px] text-slate-300">
                              <span>CTR</span>
                              <span className="text-emerald-400">+190%</span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-white/10">
                              <div className="h-1.5 w-4/5 rounded-full bg-emerald-400" />
                            </div>
                            <div className="flex items-center justify-between text-[8px] text-slate-300">
                              <span>CVR</span>
                              <span className="text-indigo-400">3.8%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {item.step === "02" && (
                      <div className="grid grid-cols-3 gap-2 p-3 text-[10px]">
                        <div className="col-span-2 rounded-lg border border-white/10 bg-white p-2 text-slate-900">
                          <div className="h-1.5 w-10 rounded bg-indigo-600" />
                          <div className="mt-1.5 h-2 w-full rounded bg-slate-200" />
                          <div className="mt-1 h-6 w-full rounded border border-dashed border-slate-300 bg-slate-50" />
                        </div>
                        <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-gradient-to-b from-indigo-950 to-slate-900 p-2">
                          <div className="text-[8px] font-semibold text-indigo-300">AI Reel</div>
                          <div className="my-1 flex h-8 items-center justify-center rounded bg-white/10 text-[9px] text-white">
                            ▶
                          </div>
                          <div className="h-1 w-full rounded bg-indigo-400/70" />
                        </div>
                      </div>
                    )}

                    {item.step === "03" && (
                      <div className="space-y-2 p-3 text-[10px]">
                        <div className="flex flex-wrap gap-1">
                          <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[8px] font-medium text-emerald-300">
                            Meta CAPI Active
                          </span>
                          <span className="rounded bg-indigo-500/15 px-1.5 py-0.5 text-[8px] font-medium text-indigo-300">
                            GTM Live
                          </span>
                        </div>
                        <div className="flex items-end gap-1 pt-1">
                          {[35, 55, 45, 70, 60, 85, 95].map((h, idx) => (
                            <div
                              key={idx}
                              className="flex-1 rounded-t bg-gradient-to-t from-indigo-600 to-cyan-400"
                              style={{ height: `${Math.round(h * 0.36)}px` }}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {item.step === "04" && (
                      <div className="grid grid-cols-2 gap-2 p-3 text-[10px]">
                        <div className="rounded-lg border border-white/5 bg-white/[0.03] p-2">
                          <div className="text-[9px] text-slate-400">Hook A vs B</div>
                          <div className="mt-1.5 flex items-center justify-between text-[9px] font-semibold text-emerald-400">
                            <span>Winner</span>
                            <span>4.2x ROAS</span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/10">
                            <div className="h-1.5 w-5/6 rounded-full bg-emerald-400" />
                          </div>
                        </div>
                        <div className="rounded-lg border border-white/5 bg-white/[0.03] p-2">
                          <div className="text-[9px] text-slate-400">Budget Scale</div>
                          <div className="mt-2 flex items-end gap-1">
                            {[25, 40, 60, 85].map((h, idx) => (
                              <div
                                key={idx}
                                className="flex-1 rounded-t bg-emerald-500/80"
                                style={{ height: `${Math.round(h * 0.32)}px` }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                Transparent Plans
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Flexible Retainers &amp; Project Packages
              </h2>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {pricingPlans.map((plan) => (
                <div
                  key={plan.name}
                  className={`flex flex-col justify-between rounded-2xl border p-8 ${
                    plan.highlighted
                      ? "border-primary bg-slate-950 text-white shadow-xl shadow-primary/15"
                      : "border-border bg-card text-foreground shadow-sm"
                  }`}
                >
                  <div>
                    <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="font-display text-4xl font-bold">{plan.price}</span>
                      <span className={`text-sm ${plan.highlighted ? "text-slate-300" : "text-muted-foreground"}`}>
                        {plan.period}
                      </span>
                    </div>
                    <p className={`mt-3 text-sm ${plan.highlighted ? "text-slate-300" : "text-muted-foreground"}`}>
                      {plan.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm">
                          <Check className={`mt-0.5 h-4 w-4 shrink-0 ${plan.highlighted ? "text-emerald-400" : "text-primary"}`} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    asChild
                    className={`mt-8 w-full rounded-full ${
                      plan.highlighted ? "bg-white text-slate-950 hover:bg-indigo-50" : ""
                    }`}
                    variant={plan.highlighted ? "secondary" : "default"}
                  >
                    <a href="#contact">{plan.cta}</a>
                  </Button>
                </div>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowMorePlans((prev) => !prev)}
                className="rounded-full px-6"
              >
                {showMorePlans ? "Show Less" : "More"}
                <ChevronDown
                  className={`ml-2 h-4 w-4 transition-transform duration-200 ${
                    showMorePlans ? "rotate-180" : ""
                  }`}
                />
              </Button>
            </div>

            {showMorePlans && (
              <div className="mt-12 space-y-12">
                {/* Starter (₹3,999) & Growth (₹7,999) in a single row */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {morePricingPlans.map((plan) => (
                    <div
                      key={plan.name}
                      className={`relative flex flex-col justify-between rounded-2xl border p-8 ${
                        plan.highlighted
                          ? "border-primary bg-slate-950 text-white shadow-xl shadow-primary/15"
                          : "border-border bg-card text-foreground shadow-sm"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                          {"badge" in plan && plan.badge && (
                            <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                              {plan.badge}
                            </span>
                          )}
                        </div>
                        <div className="mt-4 flex items-baseline gap-1.5">
                          <span className="font-display text-4xl font-bold">{plan.price}</span>
                          <span className={`text-sm ${plan.highlighted ? "text-slate-300" : "text-muted-foreground"}`}>
                            {plan.period}
                          </span>
                        </div>
                        <p className={`mt-3 text-sm ${plan.highlighted ? "text-slate-300" : "text-muted-foreground"}`}>
                          {plan.description}
                        </p>
                        <ul className="mt-6 space-y-3">
                          {plan.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2.5 text-sm">
                              <Check className={`mt-0.5 h-4 w-4 shrink-0 ${plan.highlighted ? "text-emerald-400" : "text-primary"}`} />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button
                        asChild
                        className={`mt-8 w-full rounded-full ${
                          plan.highlighted ? "bg-white text-slate-950 hover:bg-indigo-50" : ""
                        }`}
                        variant={plan.highlighted ? "secondary" : "default"}
                      >
                        <a href="#contact">{plan.cta}</a>
                      </Button>
                    </div>
                  ))}
                </div>

                {/* A La Carte: Build Your Own Plan */}
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
                  <div className="flex flex-col gap-6 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                        A La Carte
                      </span>
                      <h3 className="mt-3 font-display text-2xl font-bold text-foreground">
                        Build Your Own Plan
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Pick only the services you need to fit your exact budget.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-6">
                      <div>
                        <span className="block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          Monthly
                        </span>
                        <strong className="font-display text-2xl font-bold text-foreground">
                          ₹{alaCarteMonthlyTotal.toLocaleString("en-IN")}
                        </strong>
                      </div>
                      <div>
                        <span className="block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          One-time
                        </span>
                        <strong className="font-display text-2xl font-bold text-foreground">
                          ₹{alaCarteOneTimeTotal.toLocaleString("en-IN")}
                        </strong>
                      </div>
                      <Button asChild className="rounded-full">
                        <a href="#contact">Get Custom Quote</a>
                      </Button>
                    </div>
                  </div>

                  <div className="mt-8 grid gap-8 md:grid-cols-2">
                    {alaCarteGroups.map((group) => (
                      <div key={group.category} className="space-y-3">
                        <h4 className="font-display text-base font-semibold text-foreground">
                          {group.category}
                        </h4>
                        <div className="space-y-2.5">
                          {group.items.map((item) => {
                            const isSelected = selectedAlaCarte.includes(item.id);
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => toggleAlaCarteItem(item.id)}
                                className={`flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-colors ${
                                  isSelected
                                    ? "border-primary bg-primary/5"
                                    : "border-border bg-background hover:border-primary/40"
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <span
                                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                                      isSelected
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "border-muted-foreground/40"
                                    }`}
                                  >
                                    {isSelected && <Check className="h-3.5 w-3.5" />}
                                  </span>
                                  <div>
                                    <div className="text-sm font-semibold text-foreground">
                                      {item.name}
                                    </div>
                                    <div className="mt-0.5 text-xs text-muted-foreground">
                                      {item.description}
                                    </div>
                                  </div>
                                </div>
                                <div className="shrink-0 text-right">
                                  <div className="text-sm font-bold text-foreground">
                                    ₹{item.price.toLocaleString("en-IN")}
                                  </div>
                                  <div className="text-[11px] text-muted-foreground">
                                    {item.billing}
                                  </div>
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
            )}
          </div>
        </section>

        {/* Reviews Carousel (4 cards per row, continuous marquee) */}
        <section id="reviews" className="border-t border-border/70 bg-muted/35 py-24">
          <style>{`
            @keyframes reviews-marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .animate-reviews-marquee {
              animation: reviews-marquee 28s linear infinite;
            }
            .animate-reviews-marquee:hover {
              animation-play-state: paused;
            }
          `}</style>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Trusted by Growing Businesses
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">Verified Google Reviews from our clients</p>
            </div>

            <div className="mt-10 overflow-hidden">
              <div className="animate-reviews-marquee flex w-max">
                {[...testimonials, ...testimonials].map((t, idx) => (
                  <div
                    key={`${t.author}-${idx}`}
                    className="w-[85vw] shrink-0 px-3 sm:w-[46vw] lg:w-[24vw]"
                  >
                    <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm">
                      <div>
                        <div className="flex gap-1 text-orange-500">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current" />
                          ))}
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-foreground">&ldquo;{t.quote}&rdquo;</p>
                      </div>
                      <div className="mt-5 border-t border-border/60 pt-4">
                        <div className="font-display text-sm font-bold text-foreground">{t.author}</div>
                        <div className="text-xs text-muted-foreground">{t.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* About & Udyam */}
        <section id="about" className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 rounded-3xl border border-border bg-card p-8 shadow-sm md:grid-cols-2 md:p-12">
              <div className="flex items-center gap-6">
                <img
                  src={mypicImage}
                  alt="Founder at Alaiya Technologies"
                  className="h-24 w-24 rounded-2xl object-cover shadow-md sm:h-28 sm:w-28"
                />
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    MSME / Udyam Registered
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
                    Built for Real Business Growth
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Alaiya Technologies combines software engineering, performance marketing, and AI video production into one accountable partner.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-10">
                <img src={udyamBadgeImage} alt="Udyam Registration Badge" className="h-14 w-auto object-contain" />
                <Button asChild variant="outline" className="rounded-full">
                  <a href="#contact">Partner With Us</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="border-t border-border/70 bg-muted/35 py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-display text-3xl font-bold text-foreground">
              Frequently Asked Questions
            </h2>
            <div className="mt-10 space-y-3">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="rounded-2xl border border-border bg-card">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between px-6 py-4 text-left font-display text-base font-semibold text-foreground"
                    >
                      <span>{item.q}</span>
                      <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && (
                      <div className="border-t border-border/60 px-6 py-4 text-sm text-muted-foreground">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact" className="py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-lg sm:p-12">
              <div className="text-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
                  <Mail className="h-3.5 w-3.5" />
                  Start a Project
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold text-foreground">
                  Tell Us What You Want to Scale
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Need a website, Meta/Google Ads, AI Reels, or custom software? Drop your details below.
                </p>
              </div>

              <form onSubmit={handleContactSubmit} className="mt-8 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Your Name</label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Email Address</label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Company / Brand (Optional)</label>
                    <input
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your Brand"
                      className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Service Interested In</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
                    >
                      <option>Full-Stack Agency (Web + Ads + AI Reels)</option>
                      <option>Meta &amp; Google Ads Management</option>
                      <option>AI Reels &amp; Short-Form Video</option>
                      <option>Website / E-Commerce Build</option>
                      <option>Custom Software / CRM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-foreground">Project Details</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, timeline, or current ad spend..."
                    className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </div>

                {submitStatus && (
                  <div
                    className={`rounded-xl px-4 py-3 text-sm ${
                      submitStatus.type === "success"
                        ? "bg-emerald-500/10 text-emerald-700"
                        : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    {submitStatus.text}
                  </div>
                )}

                <Button type="submit" disabled={submitting} size="lg" className="w-full rounded-full">
                  {submitting ? "Sending..." : "Send Inquiry"}
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-slate-950 py-12 text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 text-white">
            <AlaiyaLogo showTechnologies />
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs">
            <a href="#marketing" className="hover:text-white">Meta &amp; Google Ads</a>
            <a href="#ai-reels" className="hover:text-white">AI Reels</a>
            <a href="#services" className="hover:text-white">Services</a>
            <a href="/products" className="hover:text-white">Products</a>
            <a href="/internships" className="hover:text-white">Internships</a>
            <a href="/terms" className="hover:text-white">Terms &amp; Conditions</a>
            <a href="/privacy" className="hover:text-white">Privacy Policy</a>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <MapPin className="h-3.5 w-3.5" />
              Bardoli, Surat, India
            </span>
            <a href="mailto:support@gadhavi.me" className="inline-flex items-center gap-1 hover:text-white">
              <Headphones className="h-3.5 w-3.5" />
              support@gadhavi.me
            </a>
            <a href="tel:+919426805244" className="inline-flex items-center gap-1 hover:text-white">
              <Phone className="h-3.5 w-3.5" />
              9426805244
            </a>
            <a
              href="https://www.instagram.com/alaiyatech"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              <Instagram className="h-3.5 w-3.5" />
              @alaiyatech
            </a>
            <a
              href="https://www.linkedin.com/company/alaiya-technologies"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-xs text-slate-500">
              © 2026–2027 Alaiya Technologies. All Rights Reserved.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
          <div aria-hidden="true" className="select-none text-white/15">
            <AlaiyaLogo showTechnologies logoClassName="h-8 sm:h-12 md:h-16" />
          </div>
        </div>
      </footer>

      {activePreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePreview.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
              <div>
                <h3 className="font-display text-base font-bold text-foreground">{activePreview.name}</h3>
                <p className="text-xs text-muted-foreground">{activePreview.product}</p>
              </div>
              <div className="flex items-center gap-3">
                {activePreview.url && (
                  <a
                    href={activePreview.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground"
                  >
                    Open full website
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  aria-label="Close preview"
                  onClick={() => setActivePreview(null)}
                  className="rounded-lg border border-border p-1.5 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="p-4">
              <ProjectPreview project={activePreview} device={deviceView} showLiveIframe />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
