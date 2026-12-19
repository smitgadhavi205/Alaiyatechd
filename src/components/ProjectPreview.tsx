import { useState, type ReactNode } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";

import { BespokeMiniUi } from "@/components/BespokeMiniUi";
import { Button } from "@/components/ui/button";
import {
  canEmbedLivePreview,
  formatDomain,
  getMockupKind,
  type ShowcaseProject,
} from "@/lib/project-previews";

export type DeviceView = "laptop" | "mobile";

/** Project portfolio card that keeps previews static until the user clicks for a live iframe. */
export function ProjectCard({
  project,
  device,
  isLive,
  onLoadLive,
  onStopLive,
  onOpen,
}: {
  project: ShowcaseProject;
  device: DeviceView;
  isLive: boolean;
  onLoadLive: () => void;
  onStopLive: () => void;
  onOpen: () => void;
}) {
  const canEmbed = canEmbedLivePreview(project);
  const showLiveIframe = isLive && canEmbed;

  return (
    <article className="project-card">
      {showLiveIframe ? (
        <ProjectPreview project={project} device={device} showLiveIframe />
      ) : (
        <button
          className={`project-preview-button${device === "mobile" ? " is-mobile" : ""}`}
          type="button"
          onClick={canEmbed ? onLoadLive : onOpen}
          aria-label={
            canEmbed
              ? `Load live preview for ${project.name}`
              : `View ${project.name} — ${project.product}`
          }
        >
          <ProjectPreview project={project} device={device} />
          <span className="preview-badge-pill" aria-hidden="true">
            {canEmbed ? <Play /> : <ArrowUpRight />}
            <span>{canEmbed ? "Click for live preview" : "Preview details"}</span>
          </span>
          <span className="preview-overlay">
            <span>{canEmbed ? "LOAD LIVE PREVIEW" : "VIEW PROJECT"}</span>
            {canEmbed ? <Play aria-hidden="true" /> : <ArrowUpRight aria-hidden="true" />}
          </span>
        </button>
      )}
      <div className="project-info">
        <div>
          <span className="project-category">
            {project.category} <span>·</span> SELECTED WORK
          </span>
          <h3>{project.name}</h3>
          <p>{project.product}</p>
        </div>
        <div className="project-info-actions">
          {showLiveIframe && (
            <button
              type="button"
              className="project-reset-btn"
              onClick={onStopLive}
              aria-label={`Close live preview for ${project.name}`}
            >
              <X aria-hidden="true" />
              <span>Static</span>
            </button>
          )}
          {project.url ? (
            <a
              className="project-external-link"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} website`}
            >
              <ArrowUpRight />
            </a>
          ) : (
            <Button
              size="icon"
              variant="ghost"
              className="project-details-btn"
              onClick={onOpen}
              aria-label={`View ${project.name} project details`}
            >
              <ArrowUpRight />
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

/** Device-framed preview showing a lightweight static/UI frame and fading in live iframes on load. */
export function ProjectPreview({
  project,
  device = "laptop",
  showLiveIframe = false,
}: {
  project: ShowcaseProject;
  device?: DeviceView;
  showLiveIframe?: boolean;
}) {
  const canEmbed = canEmbedLivePreview(project);
  const shouldRenderIframe = showLiveIframe && canEmbed && Boolean(project.url);
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const iframeLoaded = Boolean(project.url && loadedUrl === project.url);

  const mockupKind = getMockupKind(project.id);
  const domain = formatDomain(project.url);

  const staticContent: ReactNode = project.image ? (
    <img
      className="project-preview-image"
      src={project.image}
      alt={`${project.name} ${device === "mobile" ? "mobile " : ""}preview`}
      width={800}
      height={415}
      loading="lazy"
      decoding="async"
    />
  ) : (
    <div className={`project-mockup-stage${device === "mobile" ? " is-mobile" : ""}`}>
      <div className="project-mockup-browser-bar">
        <span className="browser-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-url">{domain ?? "alaiya.studio"}</span>
      </div>
      <div className="project-mockup-body">
        {mockupKind ? (
          <BespokeMiniUi kind={mockupKind} />
        ) : (
          <div className="project-mockup-fallback">
            <strong>{project.name}</strong>
            <span>{project.product}</span>
          </div>
        )}
      </div>
    </div>
  );

  const viewportContent: ReactNode = shouldRenderIframe ? (
    <>
      {!iframeLoaded && staticContent}
      <iframe
        className={`project-iframe-layer${iframeLoaded ? " is-loaded" : ""}`}
        src={project.url}
        title={`${project.name} ${device === "mobile" ? "mobile " : ""}website preview`}
        loading="lazy"
        onLoad={() => setLoadedUrl(project.url ?? null)}
      />
    </>
  ) : (
    staticContent
  );

  if (device === "mobile") {
    return (
      <div className="device-stage device-stage-mobile">
        <div className="phone">
          <div className="phone-island" aria-hidden="true" />
          <div className="phone-viewport">{viewportContent}</div>
          <div className="phone-home-bar" aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <div className="device-stage">
      <div className="laptop">
        <div className="laptop-lid">
          <div className="laptop-screen">
            <div className="laptop-notch-top" aria-hidden="true">
              <span className="laptop-camera" />
            </div>
            <div className="laptop-viewport">{viewportContent}</div>
          </div>
        </div>
        <div className="laptop-base" aria-hidden="true">
          <div className="laptop-hinge" />
        </div>
      </div>
    </div>
  );
}
