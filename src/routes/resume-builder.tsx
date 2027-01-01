import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Sparkles } from "lucide-react";
import { AlaiyaLogo } from "@/components/AlaiyaLogo";
import { ResumeBuilder } from "@/components/ResumeBuilder";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/resume-builder")({
  head: () => ({
    meta: [
      { title: "Internship Resume Builder — Alaiya Technologies" },
      {
        name: "description",
        content:
          "Build a clean, ATS-friendly, professional resume using simple cards and download it in PDF or Word format.",
      },
    ],
  }),
  component: ResumeBuilderPage,
});

function ResumeBuilderPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-2.5">
            <AlaiyaLogo showTechnologies />
          </a>
          <Button asChild variant="outline" size="sm" className="rounded-full">
            <a href="/internships">
              <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
              Back to Internships
            </a>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Free Student Tool
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Internship Resume Builder
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Fill in simple cards on the left to generate a clean, ATS-friendly, professional resume on the right. Download anytime in PDF or Word (.doc) format.
          </p>
        </div>

        <ResumeBuilder />
      </main>
    </div>
  );
}
