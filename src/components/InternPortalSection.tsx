import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function InternPortalSection() {
  return (
    <section
      id="intern-portal"
      className="border-t border-border/60 bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <ShieldCheck className="h-3.5 w-3.5" />
            Enrollment Verification
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Verify Intern Enrollment
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Confirm whether a student is actively doing or has completed an internship at Alaiya
            Technologies.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-xl">
          <div className="flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-sm transition hover:border-primary/40 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <UserCheck className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-muted-foreground">
                  Enrollment ID Check
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                Verify Intern Enrollment
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Enter a student&apos;s enrollment number to confirm whether they are actively doing
                or have completed an internship.
              </p>
            </div>

            <div className="mt-6">
              <Button asChild variant="outline" className="w-full rounded-full">
                <Link to="/verify-intern">
                  Verify Enrollment
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
