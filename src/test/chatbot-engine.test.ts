import { describe, expect, it } from "vitest";
import {
  createInitialContext,
  generateBotResponse,
  getMatchingSuggestions,
} from "@/lib/chatbot-engine";

describe("chatbot-engine", () => {
  it("extracts user name and business type for personalized replies", () => {
    const ctx = createInitialContext();
    const { reply, nextContext } = generateBotResponse(
      "Hi, I'm Priya and I run a salon. Can you build a CRM?",
      ctx
    );

    expect(nextContext.userName).toBe("Priya");
    expect(nextContext.businessType).toBe("salon & beauty");
    expect(reply).toContain("Priya");
    expect(reply).toContain("salon & beauty");
    expect(reply.toLowerCase()).toContain("crm");
  });

  it("handles multi-intent queries accurately", () => {
    const ctx = createInitialContext();
    const { reply, nextContext } = generateBotResponse(
      "How much does a website and AI reels cost?",
      ctx
    );

    expect(nextContext.askedTopics.length).toBeGreaterThanOrEqual(2);
    expect(reply.toLowerCase()).toContain("package");
    expect(reply.toLowerCase()).toContain("also regarding");
  });

  it("remembers primary interest in follow-up fallback", () => {
    const first = generateBotResponse("Tell me about AI Reels & Ads", createInitialContext());
    expect(first.nextContext.primaryInterest).toBe("ai_reels_ads");

    const second = generateBotResponse("xyzzy unknown query", first.nextContext);
    expect(second.reply).toContain("AI Reels & Ads");
  });

  it("returns relevant keyword suggestions while typing", () => {
    const suggestions = getMatchingSuggestions("pric");
    expect(suggestions).toContain("Pricing & Packages");
  });
});
