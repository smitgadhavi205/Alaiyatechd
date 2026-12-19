import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { KineticShowcaseCarousel } from "@/components/KineticShowcaseCarousel";
import { ProjectCard, ProjectPreview } from "@/components/ProjectPreview";
import { StudioTickerBand } from "@/components/StudioTickerBand";
import type { ShowcaseProject } from "@/lib/project-previews";
import { Route } from "@/routes/index";

const imageProject: ShowcaseProject = {
  id: "sai-computers",
  name: "Sai Computers Bardoli",
  product: "Technology business website",
  category: "Website",
  description: "Hardware and service showcase.",
  image: "/sai-computers.webp",
  url: "https://saicomputer.vercel.app/",
};

const mockupProject: ShowcaseProject = {
  id: "iconic-unisex-salon",
  name: "Iconic Unisex Salon",
  product: "Salon & beauty services website",
  category: "Website",
  description: "Salon services and booking.",
  url: "https://iconicunisexsalon.vercel.app/",
};

const blockedProject: ShowcaseProject = {
  id: "maxx-fine-jewellery",
  name: "Maxx Fine Jewellery",
  product: "Heritage gold & diamond jewellery website",
  category: "Website",
  description: "Luxury jewellery storefront.",
  url: "https://khodiyarjewels.vercel.app/",
  frameBlocked: true,
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ProjectPreview and ProjectCard", () => {
  it("renders static image preview by default and loads iframe only on click", () => {
    const onLoadLive = vi.fn();
    const onStopLive = vi.fn();
    const onOpen = vi.fn();

    const { container, rerender } = render(
      <ProjectCard
        project={imageProject}
        device="laptop"
        isLive={false}
        onLoadLive={onLoadLive}
        onStopLive={onStopLive}
        onOpen={onOpen}
      />,
    );

    expect(container.querySelector("iframe")).toBeNull();
    expect(screen.getByAltText("Sai Computers Bardoli preview")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Load live preview for Sai Computers Bardoli" }),
    );
    expect(onLoadLive).toHaveBeenCalledTimes(1);

    rerender(
      <ProjectCard
        project={imageProject}
        device="laptop"
        isLive={true}
        onLoadLive={onLoadLive}
        onStopLive={onStopLive}
        onOpen={onOpen}
      />,
    );

    const iframe = container.querySelector("iframe");
    expect(iframe).not.toBeNull();
    expect(iframe).toHaveAttribute("src", "https://saicomputer.vercel.app/");

    fireEvent.click(
      screen.getByRole("button", { name: "Close live preview for Sai Computers Bardoli" }),
    );
    expect(onStopLive).toHaveBeenCalledTimes(1);
  });

  it("renders framed UI mockup before click for projects without a static image", () => {
    const { container } = render(
      <ProjectCard
        project={mockupProject}
        device="mobile"
        isLive={false}
        onLoadLive={vi.fn()}
        onStopLive={vi.fn()}
        onOpen={vi.fn()}
      />,
    );

    expect(container.querySelector("iframe")).toBeNull();
    expect(screen.getByText("iconicunisexsalon.vercel.app")).toBeInTheDocument();
  });

  it("never mounts an iframe for frameBlocked projects even when showLiveIframe is true", () => {
    const onOpen = vi.fn();
    const onLoadLive = vi.fn();

    const { container: cardContainer } = render(
      <ProjectCard
        project={blockedProject}
        device="laptop"
        isLive={true}
        onLoadLive={onLoadLive}
        onStopLive={vi.fn()}
        onOpen={onOpen}
      />,
    );

    expect(cardContainer.querySelector("iframe")).toBeNull();
    fireEvent.click(
      screen.getByRole("button", {
        name: "View Maxx Fine Jewellery — Heritage gold & diamond jewellery website",
      }),
    );
    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(onLoadLive).not.toHaveBeenCalled();

    const { container: previewContainer } = render(
      <ProjectPreview project={blockedProject} device="laptop" showLiveIframe={true} />,
    );
    expect(previewContainer.querySelector("iframe")).toBeNull();
    expect(previewContainer.querySelector(".mini-ui-jewels")).not.toBeNull();
  });
});

describe("Off-screen marquee pausing", () => {
  it("toggles is-offscreen when IntersectionObserver reports out of view", () => {
    let observerCallback: ((entries: Array<{ isIntersecting: boolean }>) => void) | undefined;

    class MockIntersectionObserver {
      constructor(cb: (entries: Array<{ isIntersecting: boolean }>) => void) {
        observerCallback = cb;
      }
      observe() {}
      disconnect() {}
      unobserve() {}
    }

    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);

    const { container: tickerContainer } = render(<StudioTickerBand />);
    const band = tickerContainer.querySelector(".studio-ticker-band")!;
    expect(band).not.toHaveClass("is-offscreen");

    act(() => {
      observerCallback?.([{ isIntersecting: false }]);
    });
    expect(band).toHaveClass("is-offscreen");

    const { container: showcaseContainer } = render(
      <KineticShowcaseCarousel projects={[imageProject]} onSelectProject={vi.fn()} />,
    );
    const section = showcaseContainer.querySelector(".showcase-section")!;
    act(() => {
      observerCallback?.([{ isIntersecting: false }]);
    });
    expect(section).toHaveClass("is-offscreen");
  });
});

describe("HomePage initial work previews", () => {
  it("mounts zero iframes on initial render and loads only clicked embeddable previews", () => {
    const HomePage = Route.options.component!;
    const { container } = render(<HomePage />);

    expect(container.querySelectorAll("iframe")).toHaveLength(0);

    fireEvent.click(screen.getByRole("button", { name: "Load live preview for KeepAlive" }));
    const iframes = container.querySelectorAll("iframe");
    expect(iframes).toHaveLength(1);
    expect(iframes[0]).toHaveAttribute("src", "https://supaactive.vercel.app/");

    fireEvent.click(
      screen.getByRole("button", {
        name: "View Maxx Fine Jewellery — Heritage gold & diamond jewellery website",
      }),
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(container.querySelectorAll("iframe")).toHaveLength(1);
    expect(screen.getByRole("link", { name: /Open full website/i })).toHaveAttribute(
      "href",
      "https://khodiyarjewels.vercel.app/",
    );
  });
});
