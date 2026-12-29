export interface ChatMessage {
  id: number;
  sender: "bot" | "user";
  text: string;
}

export interface ChatContext {
  userName?: string;
  businessType?: string;
  primaryInterest?: IntentId;
  askedTopics: IntentId[];
}

export type IntentId =
  | "pricing"
  | "web_app"
  | "crm_automation"
  | "ai_reels_ads"
  | "process_timeline"
  | "portfolio"
  | "start_project"
  | "greeting"
  | "thanks";

interface IntentRule {
  id: IntentId;
  label: string;
  keywords: string[];
  phrases: string[];
  followUps: string[];
}

export const INITIAL_QUICK_REPLIES = [
  "Pricing & Packages",
  "Web & App Development",
  "Custom CRM & Automation",
  "AI Reels & Ads",
  "Start a Project",
];

const INTENT_RULES: IntentRule[] = [
  {
    id: "pricing",
    label: "Pricing & Packages",
    keywords: ["price", "pricing", "cost", "package", "packages", "quote", "budget", "rate", "rates", "fee", "fees", "how much"],
    phrases: ["how much", "pricing & packages", "get a quote"],
    followUps: ["Start a Project", "Web & App Development", "AI Reels & Ads"],
  },
  {
    id: "web_app",
    label: "Web & App Development",
    keywords: ["web", "website", "websites", "app", "apps", "mobile", "ecommerce", "e-commerce", "store", "landing", "site", "frontend", "fullstack"],
    phrases: ["web & app", "web development", "mobile app", "landing page"],
    followUps: ["Pricing & Packages", "Custom CRM & Automation", "Start a Project"],
  },
  {
    id: "crm_automation",
    label: "Custom CRM & Automation",
    keywords: ["crm", "automation", "automate", "workflow", "workflows", "pipeline", "whatsapp", "booking", "inventory", "dashboard", "software"],
    phrases: ["custom crm", "lead pipeline", "business automation"],
    followUps: ["Pricing & Packages", "Web & App Development", "Start a Project"],
  },
  {
    id: "ai_reels_ads",
    label: "AI Reels & Ads",
    keywords: ["reel", "reels", "ad", "ads", "marketing", "meta", "facebook", "instagram", "google", "ai", "video", "campaign", "roas", "leads"],
    phrases: ["ai reels", "performance ads", "paid media", "social media"],
    followUps: ["Pricing & Packages", "See Our Process", "Start a Project"],
  },
  {
    id: "process_timeline",
    label: "See Our Process",
    keywords: ["process", "timeline", "long", "duration", "weeks", "days", "steps", "deliver", "delivery", "turnaround"],
    phrases: ["how long", "how it works", "our process"],
    followUps: ["Pricing & Packages", "Start a Project", "Portfolio & Work"],
  },
  {
    id: "portfolio",
    label: "Portfolio & Work",
    keywords: ["portfolio", "work", "examples", "case", "clients", "projects", "built", "showcase", "demo"],
    phrases: ["past work", "case study", "case studies", "examples"],
    followUps: ["Web & App Development", "Custom CRM & Automation", "Start a Project"],
  },
  {
    id: "start_project",
    label: "Start a Project",
    keywords: ["start", "project", "contact", "book", "call", "hire", "schedule", "consult", "consultation", "talk", "reach"],
    phrases: ["start a project", "book a call", "get started", "contact us"],
    followUps: ["Pricing & Packages", "See Our Process"],
  },
  {
    id: "greeting",
    label: "Greeting",
    keywords: ["hi", "hello", "hey", "hiya", "morning", "afternoon", "evening", "namaste"],
    phrases: ["good morning", "good afternoon", "good evening"],
    followUps: INITIAL_QUICK_REPLIES,
  },
  {
    id: "thanks",
    label: "Thanks",
    keywords: ["thanks", "thank", "ty", "appreciate", "helpful", "awesome", "great", "cool"],
    phrases: ["thank you", "thanks a lot", "sounds good"],
    followUps: ["Start a Project", "Pricing & Packages"],
  },
];

const BUSINESS_TYPES: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /\b(salon|spa|beauty|barber|grooming)\b/i, label: "salon & beauty" },
  { pattern: /\b(ecommerce|e-commerce|store|shop|retail|boutique|cosmetics|furniture)\b/i, label: "retail & e-commerce" },
  { pattern: /\b(clinic|dental|doctor|healthcare|medical|hospital|pharmacy)\b/i, label: "healthcare" },
  { pattern: /\b(real estate|property|realtor|builder|construction)\b/i, label: "real estate" },
  { pattern: /\b(restaurant|cafe|food|bakery|catering|hotel)\b/i, label: "hospitality" },
  { pattern: /\b(agency|consulting|consultant|b2b|saas|startup|tech)\b/i, label: "B2B / tech" },
  { pattern: /\b(education|coaching|school|academy|institute|course)\b/i, label: "education" },
  { pattern: /\b(fitness|gym|yoga|trainer)\b/i, label: "fitness" },
];

export function createInitialContext(): ChatContext {
  return { askedTopics: [] };
}

export function extractPersonalization(input: string, prev: ChatContext): ChatContext {
  const next: ChatContext = {
    ...prev,
    askedTopics: [...prev.askedTopics],
  };

  const nameMatch = input.match(
    /(?:^|\b)(?:i[' ]?m|i am|my name is|this is|call me)\s+([A-Z][a-z]{1,20}|[a-z]{2,20})(?:\b|[.,!]|$)/i
  );
  if (nameMatch?.[1]) {
    const candidate = nameMatch[1].trim();
    const blocked = new Set(["looking", "interested", "from", "trying", "asking", "here", "building", "running"]);
    if (!blocked.has(candidate.toLowerCase())) {
      next.userName = candidate.charAt(0).toUpperCase() + candidate.slice(1).toLowerCase();
    }
  }

  for (const biz of BUSINESS_TYPES) {
    if (biz.pattern.test(input)) {
      next.businessType = biz.label;
      break;
    }
  }

  return next;
}

export function getMatchingSuggestions(query: string): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return INTENT_RULES.filter(
    (rule) =>
      rule.id !== "greeting" &&
      rule.id !== "thanks" &&
      (rule.label.toLowerCase().includes(q) ||
        rule.keywords.some((kw) => kw.includes(q) || q.includes(kw)))
  )
    .slice(0, 4)
    .map((rule) => rule.label);
}

function scoreIntents(input: string): IntentRule[] {
  const lower = input.toLowerCase();
  const words = lower.split(/[^a-z0-9-]+/).filter(Boolean);

  const scored = INTENT_RULES.map((rule) => {
    let score = 0;
    for (const phrase of rule.phrases) {
      if (lower.includes(phrase)) score += 4;
    }
    for (const kw of rule.keywords) {
      if (words.includes(kw)) {
        score += 3;
      } else if (kw.length >= 4 && lower.includes(kw)) {
        score += 1;
      }
    }
    return { rule, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.map((item) => item.rule);
}

function formatIntentReply(id: IntentId, ctx: ChatContext): string {
  const namePrefix = ctx.userName ? `${ctx.userName}, ` : "";
  const bizTail = ctx.businessType
    ? ` For a ${ctx.businessType} business, we tailor this directly to your customer journey.`
    : "";

  switch (id) {
    case "pricing":
      return `${namePrefix}our packages are scoped to your goals—whether you need a high-converting website, a custom CRM, or a full-stack growth bundle (Web + Ads + AI Reels).${bizTail} Share your requirements in the Contact section and we'll send a transparent quote within 24 hours.`;
    case "web_app":
      return `${namePrefix}we build fast, responsive websites, mobile apps, and e-commerce storefronts engineered for conversion.${bizTail} Want to see how we structure timelines or get a quote?`;
    case "crm_automation":
      return `${namePrefix}our custom CRM & automation systems streamline lead capture, WhatsApp/email follow-ups, bookings, and reporting—built around your exact workflow.${bizTail}`;
    case "ai_reels_ads":
      return `${namePrefix}our AI Reels & performance ads combine 3-second visual hooks, direct-response scripts, and Meta/Google campaign management to drive qualified leads.${bizTail}`;
    case "process_timeline":
      return `${namePrefix}our process runs in 4 clear stages: Discovery & Strategy, UI/UX Prototype, Build & Automation, and Launch & Growth. Most websites launch in 2–4 weeks, while custom CRMs depend on integrations.`;
    case "portfolio":
      return `${namePrefix}we've delivered projects across retail, salons, B2B, and SaaS—including Harshil Salon CRM, Khusbu Cosmetics, Best Furniture, Sai Computers, and Xnote Recall. You can explore them in the Work section on this page!`;
    case "start_project":
      return `${namePrefix}let's get your project moving! Scroll to the Contact form below (or click "Start a Project" in the menu) with your goals${ctx.businessType ? ` for your ${ctx.businessType} business` : ""}, and our team will reply within 24 hours.`;
    case "greeting":
      return ctx.userName
        ? `Hi ${ctx.userName}! Great to chat with you. What can Alaiya Technologies help you build or grow today?`
        : "Hi there! I'm Rani from Alaiya Technologies. Tell me a bit about your business or what you're looking to build—websites, custom CRM, or AI Reels & Ads.";
    case "thanks":
      return ctx.userName
        ? `You're very welcome, ${ctx.userName}! Let me know if you'd like to start a project or explore pricing.`
        : "You're welcome! Feel free to ask anything else or head to the Contact section whenever you're ready.";
  }
}

export function generateBotResponse(
  input: string,
  prevContext: ChatContext
): { reply: string; nextContext: ChatContext; followUps: string[] } {
  const nextContext = extractPersonalization(input, prevContext);
  const matched = scoreIntents(input);

  // Filter out greeting/thanks if a substantive intent also matched
  const substantive = matched.filter((r) => r.id !== "greeting" && r.id !== "thanks");
  const primary = substantive[0] ?? matched[0];

  if (!primary) {
    const namePart = nextContext.userName ? `${nextContext.userName}, ` : "";
    const interestHint = nextContext.primaryInterest
      ? ` Since you were interested in ${INTENT_RULES.find((r) => r.id === nextContext.primaryInterest)?.label ?? "our services"}, we can also dive deeper there or`
      : " You can";
    return {
      reply: `Thanks for reaching out${namePart ? `, ${nextContext.userName}` : ""}!${interestHint} ask me about Web & App Development, Custom CRM & Automation, AI Reels & Ads, or Pricing.`,
      nextContext,
      followUps: INITIAL_QUICK_REPLIES,
    };
  }

  if (substantive.length > 0) {
    nextContext.primaryInterest = substantive[0].id;
    for (const item of substantive.slice(0, 2)) {
      if (!nextContext.askedTopics.includes(item.id)) {
        nextContext.askedTopics.push(item.id);
      }
    }
  }

  // Combine up to 2 substantive intents when user asks a multi-part question
  let reply = formatIntentReply(primary.id, nextContext);
  if (substantive.length >= 2) {
    const secondary = substantive[1];
    const secondaryText = formatIntentReply(secondary.id, {
      ...nextContext,
      userName: undefined,
      businessType: undefined,
    });
    reply = `${reply}\n\nAlso regarding ${secondary.label}: ${secondaryText}`;
  }

  return {
    reply,
    nextContext,
    followUps: primary.followUps,
  };
}
