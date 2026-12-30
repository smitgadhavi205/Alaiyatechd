import { useRef, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Film,
  Flame,
  Globe2,
  Layers,
  Megaphone,
  MousePointerClick,
  Pause,
  Play,
  Sparkles,
  Target,
  TrendingUp,
  Video,
  Volume2,
  VolumeX,
  Wand2,
  Zap,
} from "lucide-react";

type ReelFormat = {
  id: string;
  category: string;
  title: string;
  hook: string;
  duration: string;
  avgRetention: string;
  bestFor: string;
  deliverables: string[];
  gradient: string;
  image?: string;
};

const REEL_FORMATS: ReelFormat[] = [
  {
    id: "ai-ugc",
    category: "UGC & Avatars",
    title: "AI Spokesperson & UGC Reels",
    hook: "\"Stop scrolling if your ad spend is burning cash...\"",
    duration: "25–40s",
    avgRetention: "68% 3-sec hold",
    bestFor: "Meta Ads, D2C & SaaS Demos",
    deliverables: ["Custom AI presenter", "B-roll overlays", "Dynamic captions"],
    gradient: "from-indigo-600 via-violet-600 to-fuchsia-600",
    image: "/reels/ugc-spokesperson.jpg",
  },
  {
    id: "product-3d",
    category: "Product Motion",
    title: "3D Product & CGI Showcase Reels",
    hook: "Hyper-clean studio lighting + kinetic text callouts",
    duration: "15–30s",
    avgRetention: "74% 3-sec hold",
    bestFor: "E-Commerce, Cosmetics & Tech",
    deliverables: ["AI scene generation", "Beat-synced cuts", "4K vertical export"],
    gradient: "from-orange-500 via-rose-500 to-pink-600",
    image: "/reels/product-3d.jpg",
  },
  {
    id: "faceless-viral",
    category: "Faceless Hooks",
    title: "Faceless Storytelling & Authority Reels",
    hook: "\"3 things top agencies never tell you about ROAS\"",
    duration: "30–55s",
    avgRetention: "71% 3-sec hold",
    bestFor: "Founders, B2B & Personal Brands",
    deliverables: ["Scriptwriting", "AI voiceover", "Motion graphics"],
    gradient: "from-emerald-500 via-teal-600 to-cyan-600",
    image: "/reels/faceless-story.jpg",
  },
  {
    id: "multilingual",
    category: "Localization",
    title: "Multilingual Lip-Sync Dubbed Reels",
    hook: "Scale one winning ad into Hindi, English, Spanish & Arabic",
    duration: "20–45s",
    avgRetention: "65% 3-sec hold",
    bestFor: "Regional & Global Campaigns",
    deliverables: ["Voice cloning", "Lip-sync matching", "Localized subtitles"],
    gradient: "from-amber-500 via-orange-600 to-red-600",
    image: "/reels/multilingual-dub.jpg",
  },
  {
    id: "ad-variations",
    category: "Performance",
    title: "High-Velocity Ad Hook Variations",
    hook: "10 different 3-second opening hooks per winning body",
    duration: "15–25s",
    avgRetention: "3.4x CTR lift",
    bestFor: "Meta Advantage+ & TikTok Ads",
    deliverables: ["10x hook variants", "A/B thumb-stoppers", "ROAS tracking"],
    gradient: "from-blue-600 via-indigo-600 to-cyan-500",
    image: "/reels/ad-hooks.jpg",
  },
  {
    id: "founder-clone",
    category: "AI Twin",
    title: "Founder AI Twin Content Engine",
    hook: "Publish 30 reels/month without stepping in front of a camera",
    duration: "30–60s",
    avgRetention: "72% 3-sec hold",
    bestFor: "Coaches, Agencies & Executives",
    deliverables: ["Digital twin training", "Weekly batching", "Auto-scheduling"],
    gradient: "from-slate-800 via-indigo-900 to-violet-800",
    image: "/reels/founder-twin.jpg",
  },
];

const MARKETING_CHANNELS = [
  {
    id: "meta",
    badge: "Meta Ads",
    title: "Facebook & Instagram Performance",
    description:
      "Full-funnel Meta campaigns engineered for profitable scale—combining thumb-stopping AI creatives with Advantage+ shopping and precision retargeting.",
    metrics: [
      { label: "Avg. ROAS", value: "4.2x" },
      { label: "CPA Reduction", value: "-38%" },
    ],
    features: [
      "Creative testing matrices (3–5 new hooks weekly)",
      "Meta Pixel & Conversions API (CAPI) server-side tracking",
      "Dynamic product catalogs & Advantage+ scaling",
      "Lookalike & high-intent retargeting sequences",
    ],
    accentClass: "border-indigo-500/30 bg-indigo-500/5 text-indigo-600",
    iconBg: "bg-indigo-600 text-white",
    icon: Megaphone,
  },
  {
    id: "google",
    badge: "Google Ads",
    title: "Search, Performance Max & YouTube",
    description:
      "Capture high-intent buyers at the exact moment they search. We structure granular search campaigns, Google Shopping feeds, and YouTube video funnels.",
    metrics: [
      { label: "Search CTR", value: "8.6%" },
      { label: "Lead Quality", value: "+62%" },
    ],
    features: [
      "High-intent Search & exact-match keyword architecture",
      "Performance Max (PMax) with negative keyword sculpting",
      "Google Merchant Center & Shopping feed optimization",
      "YouTube Shorts & In-Stream conversion campaigns",
    ],
    accentClass: "border-emerald-500/30 bg-emerald-500/5 text-emerald-600",
    iconBg: "bg-emerald-600 text-white",
    icon: Target,
  },
  {
    id: "campaigns",
    badge: "Omnichannel Campaigns",
    title: "End-to-End Campaign Architecture",
    description:
      "From offer positioning and dedicated landing pages to automated WhatsApp/CRM follow-ups—every click lands on a system built to convert.",
    metrics: [
      { label: "Landing CVR", value: "5.8%" },
      { label: "Attribution", value: "100%" },
    ],
    features: [
      "Custom high-converting campaign landing pages",
      "UTM, GA4 & CRM pipeline attribution",
      "WhatsApp & email automated lead nurturing",
      "Weekly live reporting & budget reallocation",
    ],
    accentClass: "border-orange-500/30 bg-orange-500/5 text-orange-600",
    iconBg: "bg-orange-500 text-white",
    icon: TrendingUp,
  },
];

export function DigitalMarketingSection() {
  return (
    <section id="marketing" className="relative overflow-hidden border-y border-border/70 bg-slate-950 py-24 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.18),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(249,115,22,0.14),transparent_45%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">
              <BarChart3 className="h-3.5 w-3.5" />
              Performance Marketing & Paid Media
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Meta Ads, Google Ads &amp; Full-Funnel Campaigns That Scale
            </h2>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              We don&apos;t just boost posts. We engineer data-backed ad systems across Meta, Google, and YouTube—paired with custom landing pages and server-side tracking.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-indigo-50"
          >
            Book a Free Ad Audit
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {MARKETING_CHANNELS.map((channel) => {
            const Icon = channel.icon;
            return (
              <div
                key={channel.id}
                className="group flex flex-col justify-between rounded-2xl border border-amber-400/50 bg-[#0b101b] p-7 shadow-xl transition duration-300 hover:border-amber-300/80"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-amber-400/15 text-amber-300 ring-2 ring-amber-400/60">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-amber-400/40 bg-amber-400/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
                      {channel.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-white">
                    {channel.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {channel.description}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-amber-400/35 bg-[#0f1626] p-4">
                    {channel.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-display text-2xl font-bold text-amber-300">{m.value}</div>
                        <div className="text-[11px] uppercase tracking-wider text-slate-400">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-6 space-y-2.5">
                    {channel.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-amber-400/25 pt-4">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300 transition group-hover:text-amber-200"
                  >
                    Launch {channel.badge}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const SAMPLE_REELS = [
  {
    id: "insurance-property",
    category: "Insurance & Property",
    title: "Insurance & property protection reel",
    src: "/secrut-reel-insurance-property.mp4",
  },
  {
    id: "invitation-printing",
    category: "Invitation Printing",
    title: "Invitation printing promo reel",
    src: "/secrut_invitation_printing_promo.mp4",
  },
  {
    id: "ai-video-showcase",
    category: "AI Video",
    title: "AI generated brand promo reel",
    src: "/gemini_generated_video_f1409120.mp4",
  },
  {
    id: "bakes-potato-gta-vi",
    category: "Viral & Gaming",
    title: "Bakes potato at GTA VI reel",
    src: "/Bakes_potato_at_GTA_VI.mp4",
  },
  {
    id: "gta-6-dj-food-truck",
    category: "Food & Viral Ad",
    title: "GTA 6 DJ Food Truck ad reel",
    src: "/gta_6_dj_food_truck_ad.mp4",
  },
];

export function AiReelsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [playingReelId, setPlayingReelId] = useState<string | null>(null);
  const [unmutedId, setUnmutedId] = useState<string | null>(null);
  const [hoveredSampleId, setHoveredSampleId] = useState<string | null>(null);
  const [pausedSamples, setPausedSamples] = useState<Record<string, boolean>>({});
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const categories = ["All", ...Array.from(new Set(REEL_FORMATS.map((r) => r.category)))];

  const visibleReels =
    selectedCategory === "All"
      ? REEL_FORMATS
      : REEL_FORMATS.filter((r) => r.category === selectedCategory);

  return (
    <section id="ai-reels" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600">
              <Wand2 className="h-3.5 w-3.5" />
              AI Reels &amp; Short-Form Video Studio
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              High-Retention AI Reels Built for Virality &amp; Paid Ads
            </h2>
            <p className="mt-4 text-base text-muted-foreground sm:text-lg">
              From AI UGC spokespersons and 3D product motion to multilingual lip-sync dubbing—we produce scroll-stopping vertical videos at agency speed.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleReels.map((reel) => {
            const isPlaying = playingReelId === reel.id;
            return (
              <div
                key={reel.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
              >
                <div>
                  <div className={`relative flex h-44 flex-col justify-end overflow-hidden bg-gradient-to-br ${reel.gradient} p-5 text-white`}>
                    {reel.image && (
                      <img
                        src={reel.image}
                        alt={reel.title}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="relative z-10 flex items-center justify-between">
                      {isPlaying ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                          Playing
                        </span>
                      ) : (
                        <span />
                      )}
                      <button
                        type="button"
                        onClick={() => setPlayingReelId(isPlaying ? null : reel.id)}
                        aria-label={isPlaying ? `Stop ${reel.title}` : `Start ${reel.title}`}
                        aria-pressed={isPlaying}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-slate-950 shadow-md transition-transform hover:scale-110 active:scale-95"
                      >
                        {isPlaying ? (
                          <Pause className="h-4 w-4 fill-current" />
                        ) : (
                          <Play className="h-4 w-4 fill-current ml-0.5" />
                        )}
                      </button>
                    </div>
                  </div>

                <div className="p-6">
                  <div className="flex items-center justify-between text-xs font-semibold text-primary">
                    <span className="inline-flex items-center gap-1">
                      <Flame className="h-3.5 w-3.5 text-orange-500" />
                      {reel.avgRetention}
                    </span>
                    <span className="text-muted-foreground">{reel.bestFor}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-bold text-foreground">
                    {reel.title}
                  </h3>

                  <ul className="mt-4 space-y-2">
                    {reel.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-border/70 px-6 py-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition hover:text-primary"
                >
                  Order this Reel style
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            );
          })}
        </div>

        <div className="mt-12">
          <div className="mb-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Film className="h-3.5 w-3.5" />
              Sample Reels
            </span>
          </div>
          <div className="sample-reels-grid">
            {SAMPLE_REELS.map((sample) => {
              const isUnmuted = unmutedId === sample.id;
              const isPaused = !!pausedSamples[sample.id];
              const isHovered = hoveredSampleId === sample.id;
              const togglePlay = () => {
                const video = videoRefs.current[sample.id];
                if (!video) return;
                if (video.paused) {
                  video.play();
                  setPausedSamples((prev) => ({ ...prev, [sample.id]: false }));
                } else {
                  video.pause();
                  setPausedSamples((prev) => ({ ...prev, [sample.id]: true }));
                }
              };
              return (
                <div
                  key={sample.id}
                  onMouseEnter={() => setHoveredSampleId(sample.id)}
                  onMouseLeave={() => setHoveredSampleId(null)}
                  className="sample-reel-card group relative overflow-hidden rounded-2xl bg-black shadow-md"
                >
                  <video
                    ref={(el) => {
                      videoRefs.current[sample.id] = el;
                    }}
                    src={sample.src}
                    autoPlay
                    loop
                    playsInline
                    muted={!isUnmuted}
                    preload="metadata"
                    onClick={togglePlay}
                    className="h-full w-full cursor-pointer object-cover"
                  />
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPaused ? `Play ${sample.title}` : `Pause ${sample.title}`}
                    className={`absolute top-1/2 left-1/2 z-20 inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-opacity duration-200 hover:bg-black/65 focus-visible:opacity-100 ${
                      isPaused || isHovered ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  >
                    {isPaused ? (
                      <Play className="h-6 w-6 fill-current ml-0.5" />
                    ) : (
                      <Pause className="h-6 w-6 fill-current" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnmutedId(isUnmuted ? null : sample.id)}
                    aria-label={isUnmuted ? "Mute sound" : "Unmute sound"}
                    className={`absolute top-3 right-3 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-opacity duration-200 hover:bg-black/75 focus-visible:opacity-100 ${
                      isHovered ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  >
                    {isUnmuted ? (
                      <Volume2 className="h-4 w-4" />
                    ) : (
                      <VolumeX className="h-4 w-4" />
                    )}
                  </button>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-3 pt-10">
                    <p className="text-[11px] font-semibold text-amber-400">
                      {sample.category}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs font-bold leading-snug text-white">
                      {sample.title}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-4 rounded-2xl border border-border bg-muted/50 p-6 sm:grid-cols-3 sm:p-8">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-foreground">48-Hour Turnaround</h4>
              <p className="mt-1 text-xs text-muted-foreground">
                Scripted, voiced, edited, and delivered ready for Instagram, YouTube Shorts, and Meta Ads.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-600">
              <MousePointerClick className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-foreground">Hook-First Scripting</h4>
              <p className="mt-1 text-xs text-muted-foreground">
                Every reel is engineered around a 3-second visual &amp; audio pattern interrupt.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
              <Globe2 className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-foreground">Multi-Platform Ready</h4>
              <p className="mt-1 text-xs text-muted-foreground">
                Delivered in 9:16 vertical with safe-zone captions for Reels, Shorts &amp; TikTok.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
