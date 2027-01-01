import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Camera,
  Check,
  Headphones,
  Landmark,
  Layers,
  LayoutGrid,
  Menu,
  MessageSquareCode,
  Scissors,
  Shield,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { AlaiyaLogo } from "@/components/AlaiyaLogo";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Product Suite — Alaiya Technologies" },
      {
        name: "description",
        content:
          "Specialized software products built for your industry by Alaiya Technologies. Discover AlaiyaHub, Alaiya Photographer, Book4Me Salon, Alaiya Auth, Alaiya CA-Firm, and WhatsApp CRM.",
      },
      { property: "og:title", content: "Product Suite — Alaiya Technologies" },
      {
        property: "og:description",
        content:
          "Pre-built, customizable digital platforms engineered by Alaiya Technologies to solve everyday operations, client communication, and growth.",
      },
    ],
  }),
  component: ProductsPage,
});

const navigation = [
  { label: "Meta & Google Ads", href: "/#marketing" },
  { label: "AI Reels", href: "/#ai-reels" },
  { label: "Services", href: "/#services" },
  { label: "Products", href: "/products" },
  { label: "Internships", href: "/internships" },
  { label: "Work", href: "/#work" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQ", href: "/#faq" },
];

const productCategories = [
  "All Products",
  "Operations & CRM",
  "Industry Suites",
  "Security",
] as const;
type ProductCategory = (typeof productCategories)[number];

interface ProductItem {
  id: string;
  name: string;
  category: "Operations & CRM" | "Industry Suites" | "Security";
  badge: string;
  icon: typeof LayoutGrid;
  subtitle: string;
  description: string;
  checklist: string[];
  buttonText: string;
  href?: string;
  isPrimary?: boolean;
}

const productsData: ProductItem[] = [
  {
    id: "alaiyahub",
    name: "AlaiyaHub",
    category: "Operations & CRM",
    badge: "OPERATIONS & CRM",
    icon: LayoutGrid,
    subtitle: "Central business operations & CRM platform",
    description:
      "All-in-one CRM solutions designed for different types of businesses. Brings customer records, lead pipelines, staff schedules, and revenue metrics together in one unified hub.",
    checklist: [
      "Unified CRM for multi-industry businesses",
      "360° customer records & booking history",
      "Revenue analytics & operational KPIs",
      "Staff shift, commissions & multi-branch sync",
    ],
    buttonText: "Explore AlaiyaHub",
    href: "https://alaiyahub.vercel.app/",
    isPrimary: true,
  },
  {
    id: "alaiya-photographer",
    name: "Alaiya Photographer",
    category: "Industry Suites",
    badge: "PHOTOGRAPHY SUITE",
    icon: Camera,
    subtitle: "Client galleries, AI selection & studio workflows",
    description:
      "Built for wedding, portrait, and commercial photographers. Deliver branded high-res galleries, streamline photo selection, and automate client approvals.",
    checklist: [
      "Branded client proofing & download galleries",
      "Smart face-matching & favorite selection",
      "Automated print & album order workflows",
      "Integrated contract & milestone invoicing",
    ],
    buttonText: "Request Demo",
    href: "https://happycap.vercel.app/",
  },
  {
    id: "book4me-salon",
    name: "Book4Me Salon",
    category: "Industry Suites",
    badge: "SALON & SPA SUITE",
    icon: Scissors,
    subtitle: "Appointments, POS & loyalty for salons",
    description:
      "A complete salon and spa management platform with online booking, stylist calendars, GST-ready billing, and automated WhatsApp appointment reminders.",
    checklist: [
      "24/7 online booking & stylist calendar sync",
      "Fast POS billing, packages & memberships",
      "Automated WhatsApp reminders & no-show control",
      "Inventory tracking & staff commission reports",
    ],
    buttonText: "Request Demo",
    href: "https://book4me.bond",
  },
  {
    id: "alaiya-auth",
    name: "Alaiya Auth",
    category: "Security",
    badge: "IDENTITY & SECURITY",
    icon: Shield,
    subtitle: "Enterprise authentication & role-based access",
    description:
      "Drop-in authentication, SSO, and granular role-based access control (RBAC) engineered for modern web and mobile applications.",
    checklist: [
      "Multi-tenant SSO, OTP & magic-link login",
      "Granular role & permission management",
      "Audit logs & session security controls",
      "Developer-friendly SDKs & REST APIs",
    ],
    buttonText: "Request Demo",
    href: "https://cauthvault.vercel.app/",
  },
  {
    id: "alaiya-ca-firm",
    name: "Alaiya CA-Firm",
    category: "Industry Suites",
    badge: "CA & TAX PRACTICE",
    icon: Landmark,
    subtitle: "Client document vault, GST & compliance tracker",
    description:
      "Purpose-built for Chartered Accountants and tax advisory firms to manage client filings, recurring compliance deadlines, and secure document collection.",
    checklist: [
      "Automated GST, ITR & ROC deadline tracking",
      "Encrypted client document upload portal",
      "Task assignment & partner review workflows",
      "Client billing & retainer management",
    ],
    buttonText: "Request Demo",
    href: "https://cafastapi.vercel.app/",
  },
  {
    id: "whatsapp-crm",
    name: "WhatsApp CRM",
    category: "Operations & CRM",
    badge: "CONVERSATIONAL CRM",
    icon: MessageSquareCode,
    subtitle: "Official WhatsApp automation & lead pipelines",
    description:
      "Turn WhatsApp conversations into tracked sales pipelines with automated replies, broadcast campaigns, and shared team inboxes.",
    checklist: [
      "Shared multi-agent WhatsApp team inbox",
      "Automated lead capture & drip follow-ups",
      "Template broadcasts & order notifications",
      "CRM sync with Meta & Google Ads attribution",
    ],
    buttonText: "Request Demo",
  },
];

function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All Products");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useScrollProgress<HTMLElement>(140);

  useEffect(() => {
    document.documentElement.classList.remove("dark");
  }, []);

  const filteredProducts = productsData.filter((item) => {
    if (activeCategory === "All Products") return true;
    return item.category === activeCategory;
  });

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
          <Link to="/" className="flex items-center gap-2.5 text-foreground" aria-label="Alaiya Technologies">
            <AlaiyaLogo animateOnHover />
          </Link>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
            {navigation.map((item) => {
              const isActive = item.href === "/products";
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`text-sm font-medium transition ${
                    isActive ? "text-primary font-semibold" : "text-foreground/80 hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button asChild size="sm" className="rounded-full px-5">
              <a href="/#contact">
                Start a Project
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </a>
            </Button>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border md:hidden"
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-border bg-background/95 px-4 py-4 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-3">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-medium ${
                    item.href === "/products" ? "text-primary font-semibold" : "text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <Button asChild size="sm" className="mt-1 rounded-full">
                <a href="/#contact" onClick={() => setMobileMenuOpen(false)}>
                  Start a Project
                </a>
              </Button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-14 sm:pt-24 sm:pb-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,oklch(0.52_0.24_272/0.12),transparent_45%),radial-gradient(circle_at_bottom_right,oklch(0.68_0.19_35/0.10),transparent_45%)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Alaiya Product Suite
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Specialized software products{" "}
                <span className="bg-gradient-to-r from-primary via-violet-600 to-orange-500 bg-clip-text text-transparent">
                  built for your industry.
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
                Pre-built, customizable digital platforms engineered by Alaiya Technologies to solve
                everyday operations, client communication, and growth.
              </p>
            </div>
          </div>
        </section>

        {/* Products Filter + Grid Section */}
        <section className="pb-20 sm:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Filter Bar */}
            <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
                  Our Products
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {String(filteredProducts.length).padStart(2, "0")} specialized solutions for
                  operations, client management, and industry workflows.
                </p>
              </div>

              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Filter products by category"
              >
                {productCategories.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                        isActive
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Product Cards Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((prod) => {
                const IconComponent = prod.icon;
                return (
                  <article
                    key={prod.id}
                    className={`flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                      prod.isPrimary
                        ? "border-primary/40 ring-1 ring-primary/15"
                        : "border-border"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <IconComponent className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="rounded-full border border-border bg-muted/60 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-muted-foreground">
                          {prod.badge}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                        {prod.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-primary">{prod.subtitle}</p>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                        {prod.description}
                      </p>

                      <ul className="mt-5 space-y-2.5" aria-label={`${prod.name} capabilities`}>
                        {prod.checklist.map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-sm text-foreground/90">
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-border/60 flex items-center gap-3">
                      <Button
                        asChild
                        variant="outline"
                        className="flex-1 rounded-full"
                      >
                        <a href="/#contact">
                          Request
                        </a>
                      </Button>
                      <Button
                        asChild
                        variant={prod.isPrimary ? "default" : "secondary"}
                        className="flex-1 rounded-full"
                      >
                        <a
                          href={prod.href ?? "/#contact"}
                          {...(prod.href ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          Demo
                          <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                        </a>
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom Custom Product Banner */}
            <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-gradient-to-br from-slate-950 via-slate-900 to-primary/90 p-8 text-white shadow-xl sm:flex-row sm:items-center sm:p-10">
              <div className="flex items-start gap-4">
                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white sm:flex">
                  <Layers className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-display text-xl font-bold sm:text-2xl">
                    Need a custom product or a tailored workflow?
                  </h4>
                  <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
                    We can customize any Alaiya product for your exact business process or build a
                    completely bespoke platform from discovery to launch.
                  </p>
                </div>
              </div>

              <Button
                asChild
                size="lg"
                className="shrink-0 rounded-full bg-white text-slate-950 hover:bg-slate-100"
              >
                <a href="/#contact">
                  Discuss Your Requirement
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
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
            <a href="/#marketing" className="hover:text-white">Meta &amp; Google Ads</a>
            <a href="/#ai-reels" className="hover:text-white">AI Reels</a>
            <a href="/#services" className="hover:text-white">Services</a>
            <a href="/products" className="hover:text-white">Products</a>
            <a href="/terms" className="hover:text-white">Terms &amp; Conditions</a>
            <a href="/privacy" className="hover:text-white">Privacy Policy</a>
            <a href="mailto:support@gadhavi.me" className="inline-flex items-center gap-1 hover:text-white">
              <Headphones className="h-3.5 w-3.5" />
              support@gadhavi.me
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
    </div>
  );
}
