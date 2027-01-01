import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Search, UserCheck, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/verify-intern")({
  head: () => ({
    meta: [
      { title: "Verify Intern Enrollment — Alaiya Technologies" },
      {
        name: "description",
        content:
          "Verify whether a student is actively doing or has completed an internship at Alaiya Technologies.",
      },
    ],
  }),
  component: VerifyInternPage,
});

interface VerifiedInternRecord {
  enrollmentId: string;
  name: string;
  domain: string;
  duration: string;
  batch: string;
  status: "Active Intern" | "Completed";
  mentor: string;
}

const VERIFIED_INTERNS: VerifiedInternRecord[] = [
  {
    enrollmentId: "ALAIYA-2027-0142",
    name: "Abhi",
    domain: "Full Stack & AI Engineering",
    duration: "3 Months",
    batch: "Winter 2027",
    status: "Active Intern",
    mentor: "Rohan Patel",
  },
  {
    enrollmentId: "ALAIYA-2027-0108",
    name: "Neha Sharma",
    domain: "AI / ML",
    duration: "6 Months",
    batch: "Winter 2027",
    status: "Active Intern",
    mentor: "Priya Desai",
  },
  {
    enrollmentId: "ALAIYA-2026-0891",
    name: "Karan Mehta",
    domain: "MERN Stack",
    duration: "3 Months",
    batch: "Autumn 2026",
    status: "Completed",
    mentor: "Rohan Patel",
  },
];

function VerifyInternPage() {
  const [enrollmentInput, setEnrollmentInput] = useState("");
  const [verificationResult, setVerificationResult] = useState<
    | { state: "idle" }
    | { state: "verified"; record: VerifiedInternRecord }
    | { state: "not_found"; query: string }
  >({ state: "idle" });

  function handleVerifyEnrollment(e: FormEvent) {
    e.preventDefault();
    const query = enrollmentInput.trim().toUpperCase();
    if (!query) return;

    const match = VERIFIED_INTERNS.find(
      (intern) => intern.enrollmentId.toUpperCase() === query
    );
    if (match) {
      setVerificationResult({ state: "verified", record: match });
    } else {
      setVerificationResult({ state: "not_found", query });
    }
  }

  return (
    <div className="min-h-screen bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <Link
          to="/internships"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Internships
        </Link>

        <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between gap-4 border-b border-border/70 pb-5">
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Verify Intern Enrollment
              </h1>
              <p className="mt-1 text-xs text-muted-foreground">
                Enter a student enrollment number to confirm if they are doing an internship at
                Alaiya Technologies.
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <UserCheck className="h-5 w-5" />
            </div>
          </div>

          <form onSubmit={handleVerifyEnrollment} className="mt-6 space-y-3">
            <label className="block text-xs font-semibold text-foreground">
              Student Enrollment Number
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                required
                value={enrollmentInput}
                onChange={(e) => setEnrollmentInput(e.target.value)}
                placeholder="e.g. ALAIYA-2027-0142"
                className="h-11 flex-1 rounded-xl border border-border bg-background px-3.5 text-sm uppercase text-foreground outline-none transition focus:border-primary"
              />
              <Button type="submit" className="h-11 rounded-xl px-5">
                <Search className="mr-1.5 h-4 w-4" />
                Verify
              </Button>
            </div>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
            <span>Try sample IDs:</span>
            {VERIFIED_INTERNS.map((item) => (
              <button
                key={item.enrollmentId}
                type="button"
                onClick={() => {
                  setEnrollmentInput(item.enrollmentId);
                  setVerificationResult({ state: "verified", record: item });
                }}
                className="rounded-full border border-border bg-muted/50 px-2.5 py-1 font-mono text-[11px] text-foreground transition hover:border-primary"
              >
                {item.enrollmentId}
              </button>
            ))}
          </div>

          <div className="mt-6">
            {verificationResult.state === "verified" && (
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="text-sm font-bold">
                    Verified: {verificationResult.record.status}
                  </span>
                </div>
                <dl className="mt-4 space-y-2 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">Student Name</dt>
                    <dd className="font-semibold text-foreground">
                      {verificationResult.record.name}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">Enrollment ID</dt>
                    <dd className="font-mono font-semibold text-foreground">
                      {verificationResult.record.enrollmentId}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">Domain</dt>
                    <dd className="font-semibold text-foreground">
                      {verificationResult.record.domain}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">Duration & Batch</dt>
                    <dd className="font-semibold text-foreground">
                      {verificationResult.record.duration} ({verificationResult.record.batch})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">Assigned Mentor</dt>
                    <dd className="font-semibold text-foreground">
                      {verificationResult.record.mentor}
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            {verificationResult.state === "not_found" && (
              <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-5">
                <div className="flex items-center gap-2 text-destructive">
                  <XCircle className="h-5 w-5" />
                  <span className="text-sm font-bold">Not Verified</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  No active or completed internship record was found for enrollment number{" "}
                  <span className="font-mono font-semibold text-foreground">
                    {verificationResult.query}
                  </span>
                  . Please double-check the ID or contact Alaiya Technologies.
                </p>
              </div>
            )}

            {verificationResult.state === "idle" && (
              <div className="rounded-2xl border border-dashed border-border bg-muted/20 p-5 text-center text-xs text-muted-foreground">
                Enter an enrollment number above to check internship authenticity and current
                status.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
