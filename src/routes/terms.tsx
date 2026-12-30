import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Headphones } from "lucide-react";
import { AlaiyaLogo } from "@/components/AlaiyaLogo";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Alaiya Technologies" },
      {
        name: "description",
        content: "Terms and Conditions governing the use of Alaiya Technologies websites, software products, and agency services.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  useEffect(() => {
    document.documentElement.classList.remove("dark");
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <header className="border-b border-border/60 bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5 text-foreground" aria-label="Alaiya Technologies">
            <AlaiyaLogo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated: December 30, 2026
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">1. Acceptance of Terms</h2>
            <p className="mt-2">
              By accessing or using the Alaiya Technologies website, software products (including AlaiyaHub, Alaiya Photographer, Book4Me Salon, Alaiya Auth, Alaiya CA-Firm, and WhatsApp CRM), or agency services, you agree to be bound by these Terms &amp; Conditions.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">2. Services &amp; Software</h2>
            <p className="mt-2">
              Alaiya Technologies provides digital marketing, AI Reels production, custom software development, and SaaS platforms. Specific deliverables, timelines, and pricing for custom engagements are governed by separate project proposals or service agreements.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">3. User Responsibilities</h2>
            <p className="mt-2">
              You agree to provide accurate information when contacting us or using our platforms, to maintain the confidentiality of any account credentials, and not to misuse, reverse-engineer, or disrupt our services.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">4. Intellectual Property</h2>
            <p className="mt-2">
              All content, branding, code, and designs on this website are the intellectual property of Alaiya Technologies unless otherwise stated. Client-specific deliverables are transferred or licensed as specified in the applicable agreement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">5. Limitation of Liability</h2>
            <p className="mt-2">
              To the maximum extent permitted by law, Alaiya Technologies shall not be liable for any indirect, incidental, or consequential damages arising from your use of our website or services.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">6. Contact</h2>
            <p className="mt-2">
              For questions about these Terms, contact us at{" "}
              <a href="mailto:support@gadhavi.me" className="font-medium text-primary hover:underline">
                support@gadhavi.me
              </a>.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-border bg-slate-950 py-10 text-slate-300">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Alaiya Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs">
            <Link to="/terms" className="text-white">Terms &amp; Conditions</Link>
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <a href="mailto:support@gadhavi.me" className="inline-flex items-center gap-1 hover:text-white">
              <Headphones className="h-3.5 w-3.5" />
              support@gadhavi.me
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
