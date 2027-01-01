import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export interface InternshipApplicationInput {
  domain: string;
  name: string;
  email: string;
  phone: string;
  college: string;
  duration: string;
  mode: string;
  portfolio: string;
}

type ApplicationResult = { ok: true } | { ok: false; message: string };

export const submitInternshipApplication = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => input as InternshipApplicationInput)
  .handler(async ({ data }): Promise<ApplicationResult> => {
    if (!data?.name?.trim() || !data?.email?.trim() || !data?.phone?.trim()) {
      return { ok: false, message: "Please fill in your name, email, and phone number." };
    }

    const notifyEmail = process.env["NOTIFICATION_EMAIL"] || "hello@alaiyatech.com";
    const resendKey = process.env["RESEND_API_KEY"];

    const summaryText = [
      `New Internship Application`,
      `Domain: ${data.domain}`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone / WhatsApp: ${data.phone}`,
      `College / Background: ${data.college || "N/A"}`,
      `Duration: ${data.duration}`,
      `Preferred Mode: ${data.mode}`,
      `GitHub / Portfolio / LinkedIn: ${data.portfolio || "N/A"}`,
    ].join("\n");

    // 1. Send email notification via Resend if configured
    if (resendKey) {
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env["RESEND_FROM_EMAIL"] || "Alaiya Internships <onboarding@resend.dev>",
            to: [notifyEmail],
            subject: `New Internship Application: ${data.domain} — ${data.name}`,
            text: summaryText,
          }),
        });
        if (!res.ok) {
          console.error("Resend email failed:", await res.text());
        }
      } catch (err) {
        console.error("Resend email error:", err);
      }
    }

    // 2. Also persist to Supabase contact_submissions if configured
    const supabaseUrl = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (supabaseUrl && key) {
      try {
        const supabasePublic = createClient<Database>(supabaseUrl, key, {
          auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
          global: {
            fetch: (input, init) => {
              const headers = new Headers(init?.headers);
              if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
                headers.delete("Authorization");
              }
              headers.set("apikey", key);
              return fetch(input, { ...init, headers });
            },
          },
        });

        const { error } = await supabasePublic.from("contact_submissions").insert({
          name: data.name,
          email: data.email,
          business: `Internship: ${data.domain}`,
          service: "Something else",
          description: summaryText,
        });
        if (error) {
          console.error("Supabase internship insert error:", error.message);
          return { ok: false, message: "Could not save your application. Please try again." };
        }
      } catch (err) {
        console.error("Supabase internship insert error:", err);
      }
    }

    return { ok: true };
  });
