import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Headphones } from "lucide-react";
import { AlaiyaLogo } from "@/components/AlaiyaLogo";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Alaiya Technologies" },
      {
        name: "description",
        content: "Privacy Policy explaining how Alaiya Technologies collects, uses, and protects your information.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated: December 30, 2026
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">1. Information We Collect</h2>
            <p className="mt-2">
              We collect information you voluntarily provide when you submit a contact form, request a product demo, or chat with our assistant—such as your name, email address, phone number, and project details.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">2. How We Use Information</h2>
            <p className="mt-2">
              We use your information to respond to inquiries, schedule demos, deliver requested services, and improve our products and website experience. We do not sell your personal data to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">3. Data Security</h2>
            <p className="mt-2">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, or disclosure.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">4. Third-Party Services</h2>
            <p className="mt-2">
              Our website may link to external product demos or third-party tools. Those external sites operate under their own privacy policies, and we encourage you to review them.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">5. Your Rights &amp; Contact</h2>
            <p className="mt-2">
              You may request access to, correction of, or deletion of your personal data at any time by emailing{" "}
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
            <Link to="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
            <Link to="/privacy" className="text-white">Privacy Policy</Link>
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
