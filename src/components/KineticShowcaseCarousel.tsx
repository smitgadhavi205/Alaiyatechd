import { useRef, useState, type CSSProperties } from "react";
import {
  Activity,
  ArrowLeftRight,
  ArrowUpRight,
  FileCheck2,
  Layers3,
  MessageCircle,
  Pause,
  Play,
  QrCode,
  Scissors,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

import { BespokeMiniUi } from "@/components/BespokeMiniUi";
import { useInViewport } from "@/hooks/useInViewport";
import {
  formatDomain,
  getMockupKind,
  type MockupKind,
  type ShowcaseProject,
} from "@/lib/project-previews";

export type { ShowcaseProject };

type SpeedPreset = "calm" | "flow" | "brisk";

type ShowcaseCardItem = {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  badge: string;
  tags: [string, string];
  projectId?: string | undefined;
  href?: string | undefined;
  image?: string | undefined;
  domain?: string | undefined;
  mockupKind?: MockupKind | undefined;
};

type TelemetryCardItem = {
  id: string;
  code: string;
  title: string;
  detail: string;
  tone: "mint" | "electric" | "glass";
  href: string;
  icon: typeof Workflow;
};

const speedDurations: Record<SpeedPreset, { primary: string; secondary: string; label: string }> = {
  calm: { primary: "58s", secondary: "46s", label: "Calm" },
  flow: { primary: "36s", secondary: "28s", label: "Flow" },
  brisk: { primary: "20s", secondary: "16s", label: "Brisk" },
};

const suiteSpotlights: ShowcaseCardItem[] = [
  {
    id: "alaiya-whatsapp-crm",
    indexLabel: "04",
    title: "Alaiya WhatsApp CRM",
    subtitle: "Official Meta Cloud API inbox & automated lead routing",
    badge: "AUTOMATION",
    tags: ["Shared Inbox", "Reply Flows"],
    href: "/products",
    mockupKind: "whatsapp-crm",
  },
  {
    id: "alaiya-ca-firm",
    indexLabel: "09",
    title: "Alaiya CA-Firm",
    subtitle: "Practice portal for GST filings, ITR vaults & deadlines",
    badge: "COMPLIANCE",
    tags: ["Client Vault", "Tax Radar"],
    href: "/products",
    mockupKind: "ca-firm",
  },
];

const telemetryItems: TelemetryCardItem[] = [
  {
    id: "t-crm",
    code: "01",
    title: "AlaiyaHub CRM",
    detail: "Bookings, staff & revenue in one hub",
    tone: "mint",
    href: "/products",
    icon: Layers3,
  },
  {
    id: "t-salon",
    code: "02",
    title: "Book4Me Engine",
    detail: "Real-time chair & stylist scheduling",
    tone: "electric",
    href: "/products",
    icon: Scissors,
  },
  {
    id: "t-qr",
    code: "03",
    title: "QR Guest Delivery",
    detail: "Instant event & studio photo galleries",
    tone: "glass",
    href: "#work",
    icon: QrCode,
  },
  {
    id: "t-auth",
    code: "04",
    title: "Zero-Knowledge 2FA",
    detail: "RFC 6238 TOTP & encrypted vaults",
    tone: "mint",
    href: "/products",
    icon: ShieldCheck,
  },
  {
    id: "t-whatsapp",
    code: "05",
    title: "WhatsApp Cloud API",
    detail: "Multi-agent conversations & broadcasts",
    tone: "electric",
    href: "/products",
    icon: MessageCircle,
  },
  {
    id: "t-ca",
    code: "06",
    title: "CA Statutory Portal",
    detail: "GST compliance & encrypted docs",
    tone: "glass",
    href: "/products",
    icon: FileCheck2,
  },
  {
    id: "t-uptime",
    code: "07",
    title: "KeepAlive Monitor",
    detail: "Instant pulse checks & uptime clarity",
    tone: "mint",
    href: "#work",
    icon: Activity,
  },
  {
    id: "t-msme",
    code: "08",
    title: "UDYAM Certified",
    detail: "Built for reliability & long-term scale",
    tone: "electric",
    href: "#contact",
    icon: Sparkles,
  },
];

function getProjectTags(project: ShowcaseProject): [string, string] {
  switch (project.id) {
    case "sai-computers":
      return ["Hardware Catalog", "Service Hub"];
    case "alaiyahub":
      return ["CRM Suite", "Analytics"];
    case "keepalive":
      return ["Pulse Checks", "DevOps"];
    case "mypic":
      return ["Guest Access", "Photo Delivery"];
    case "auth-vault":
      return ["RFC 6238 TOTP", "Client Vault"];
    case "iconic-unisex-salon":
      return ["Service Rituals", "Slot Booking"];
    case "life-fitness":
      return ["Training Floor", "Trial Flow"];
    case "maxx-fine-jewellery":
      return ["22K Gold", "Diamond Showcase"];
    default:
      return [project.category, "Custom Build"];
  }
}

function buildShowcaseDeck(projects: ShowcaseProject[]): ShowcaseCardItem[] {
  const mappedProjects: ShowcaseCardItem[] = projects.map((project, idx) => ({
    id: project.id,
    indexLabel: String(idx + 1).padStart(2, "0"),
    title: project.name,
    subtitle: project.product,
    badge: project.category.toUpperCase(),
    tags: getProjectTags(project),
    projectId: project.id,
    image: project.image,
    domain: formatDomain(project.url),
    mockupKind: getMockupKind(project.id),
  }));

  // Interleave image-based project frames with bespoke UI showcase cards
  const ordered: ShowcaseCardItem[] = [];
  const remainingProjects = [...mappedProjects];
  const extras = [...suiteSpotlights];

  let step = 0;
  while (remainingProjects.length > 0 || extras.length > 0) {
    if (step === 3 && extras.length > 0) {
      ordered.push(extras.shift()!);
    } else if (step === 8 && extras.length > 0) {
      ordered.push(extras.shift()!);
    } else if (remainingProjects.length > 0) {
      ordered.push(remainingProjects.shift()!);
    } else if (extras.length > 0) {
      ordered.push(extras.shift()!);
    }
    step += 1;
  }

  return ordered.map((item, index) => ({
    ...item,
    indexLabel: String(index + 1).padStart(2, "0"),
  }));
}

export function KineticShowcaseCarousel({
  projects,
  onSelectProject,
}: {
  projects: ShowcaseProject[];
  onSelectProject: (project: ShowcaseProject) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInViewport(sectionRef);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isReversed, setIsReversed] = useState(false);
  const [speed, setSpeed] = useState<SpeedPreset>("flow");

  const deck = buildShowcaseDeck(projects);
  const projectMap = new Map(projects.map((p) => [p.id, p]));
  const durations = speedDurations[speed];

  const stageStyle = {
    "--kinetic-duration-primary": durations.primary,
    "--kinetic-duration-secondary": durations.secondary,
    "--kinetic-play-state": isPlaying ? "running" : "paused",
    "--kinetic-dir-primary": isReversed ? "reverse" : "normal",
    "--kinetic-dir-secondary": isReversed ? "normal" : "reverse",
  } as CSSProperties;

  return (
    <section
      ref={sectionRef}
      className={`showcase-section${isInView ? "" : " is-offscreen"}`}
      id="showcase"
      aria-label="Continuous digital craft showcase"
      style={stageStyle}
    >
      <div className="showcase-grid-backdrop" aria-hidden="true" />
      <div className="showcase-aurora showcase-aurora-mint" aria-hidden="true" />
      <div className="showcase-aurora showcase-aurora-electric" aria-hidden="true" />

      <div className="page-width showcase-header-shell">
        <div className="showcase-heading-copy">
          <p className="eyebrow eyebrow-light">
            <span className="status-dot" />
            <span>KINETIC SHOWCASE</span>
            <span>·</span>
            <span>LIVE ECOSYSTEM</span>
          </p>
          <h2>
            Interfaces designed to <span>stay in motion.</span>
          </h2>
          <p className="showcase-subtitle">
            A continuous orbital deck of live web builds, custom software interfaces, and industry
            products. Hover any frame to pause and inspect, or click to preview.
          </p>
        </div>

        <div className="showcase-control-dock" role="toolbar" aria-label="Carousel motion controls">
          <div className="dock-speed-group" role="group" aria-label="Scroll speed">
            {(Object.keys(speedDurations) as SpeedPreset[]).map((preset) => (
              <button
                key={preset}
                type="button"
                className={speed === preset ? "dock-speed-btn is-active" : "dock-speed-btn"}
                aria-pressed={speed === preset}
                onClick={() => setSpeed(preset)}
              >
                {speedDurations[preset].label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={isReversed ? "dock-action-btn is-toggled" : "dock-action-btn"}
            aria-pressed={isReversed}
            onClick={() => setIsReversed((prev) => !prev)}
            title="Flip flow direction"
          >
            <ArrowLeftRight aria-hidden="true" />
            <span>Flip flow</span>
          </button>

          <button
            type="button"
            className="dock-action-btn dock-play-btn"
            aria-pressed={!isPlaying}
            onClick={() => setIsPlaying((prev) => !prev)}
          >
            {isPlaying ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            <span>{isPlaying ? "Pause" : "Play"}</span>
          </button>
        </div>
      </div>

      {/* Primary Lane: 3D Tilted Floating Glass Deck */}
      <div className="kinetic-viewport kinetic-viewport-primary">
        <div className="kinetic-track kinetic-track-primary">
          {[0, 1].map((groupIndex) => {
            const isDuplicate = groupIndex === 1;
            return (
              <div className="kinetic-group" key={groupIndex} aria-hidden={isDuplicate}>
                {deck.map((item, cardIdx) => {
                  const matchedProject = item.projectId
                    ? projectMap.get(item.projectId)
                    : undefined;
                  const staggerSlot = cardIdx % 4;
                  const cardContent = (
                    <>
                      <div className="showcase-card-chrome">
                        <div className="showcase-card-meta-left">
                          <span className="showcase-card-index">{item.indexLabel}</span>
                          <span className="showcase-skew-mark" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                          </span>
                        </div>
                        <span className="showcase-card-badge">{item.badge}</span>
                      </div>

                      <div className="showcase-visual-frame">
                        {item.image ? (
                          <div className="showcase-browser-window">
                            <div className="showcase-browser-bar">
                              <span className="browser-dots" aria-hidden="true">
                                <i />
                                <i />
                                <i />
                              </span>
                              <span className="browser-url">{item.domain ?? "alaiya.studio"}</span>
                            </div>
                            <img
                              src={item.image}
                              alt={`${item.title} preview`}
                              width={800}
                              height={415}
                              loading="lazy"
                              decoding="async"
                              className="showcase-browser-img"
                            />
                          </div>
                        ) : item.mockupKind ? (
                          <BespokeMiniUi kind={item.mockupKind} />
                        ) : null}
                      </div>

                      <div className="showcase-card-body">
                        <h3>{item.title}</h3>
                        <p>{item.subtitle}</p>
                        <div className="showcase-card-tags">
                          {item.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                      </div>

                      <div className="showcase-card-footer">
                        <span>
                          {matchedProject ? "Inspect live preview" : "Explore product suite"}
                        </span>
                        <ArrowUpRight aria-hidden="true" />
                      </div>
                    </>
                  );

                  if (matchedProject) {
                    return (
                      <button
                        key={`${groupIndex}-${item.id}`}
                        type="button"
                        tabIndex={isDuplicate ? -1 : undefined}
                        className={`showcase-card showcase-stagger-${staggerSlot}`}
                        onClick={() => onSelectProject(matchedProject)}
                        aria-label={`Inspect ${item.title} — ${item.subtitle}`}
                      >
                        {cardContent}
                      </button>
                    );
                  }

                  return (
                    <a
                      key={`${groupIndex}-${item.id}`}
                      href={item.href ?? "/products"}
                      tabIndex={isDuplicate ? -1 : undefined}
                      className={`showcase-card showcase-stagger-${staggerSlot}`}
                    >
                      {cardContent}
                    </a>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Secondary Counter-Flowing Lane: Architectural Telemetry Ribbon */}
      <div className="kinetic-viewport kinetic-viewport-secondary">
        <div className="kinetic-track kinetic-track-secondary">
          {[0, 1].map((groupIndex) => {
            const isDuplicate = groupIndex === 1;
            return (
              <div
                className="kinetic-group kinetic-group-secondary"
                key={groupIndex}
                aria-hidden={isDuplicate}
              >
                {telemetryItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={`${groupIndex}-${item.id}`}
                      href={item.href}
                      tabIndex={isDuplicate ? -1 : undefined}
                      className={`telemetry-pill telemetry-tone-${item.tone}`}
                    >
                      <span className="telemetry-icon-shell">
                        <Icon aria-hidden="true" />
                      </span>
                      <span className="telemetry-copy">
                        <span className="telemetry-title-row">
                          <span className="telemetry-code">{item.code}</span>
                          <strong>{item.title}</strong>
                        </span>
                        <span className="telemetry-detail">{item.detail}</span>
                      </span>
                      <ArrowUpRight className="telemetry-arrow" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
