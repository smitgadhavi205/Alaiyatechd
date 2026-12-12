import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import {
  KineticShowcaseCarousel,
  type ShowcaseProject,
} from "@/components/KineticShowcaseCarousel";
import { StudioTickerBand } from "@/components/StudioTickerBand";

const sampleProjects: ShowcaseProject[] = [
  {
    id: "alaiyahub",
    name: "AlaiyaHub",
    product: "CRM software",
    category: "Software",
    description: "Unified CRM workspace.",
    image: "/alaiyahub.png",
    url: "https://alaiyahub.vercel.app/",
  },
  {
    id: "auth-vault",
    name: "Auth Vault",
    product: "2FA web authenticator & security dashboard",
    category: "Software",
    description: "Client-side 2FA authenticator.",
    url: "https://cauthvault.vercel.app/",
  },
  {
    id: "maxx-fine-jewellery",
    name: "Maxx Fine Jewellery",
    product: "Heritage gold & diamond jewellery website",
    category: "Website",
    description: "Luxury jewellery storefront.",
    url: "https://khodiyarjewels.vercel.app/",
  },
];

describe("StudioTickerBand", () => {
  it("renders seamless duplicated ticker tracks with aria-hidden duplicate group", () => {
    const { container } = render(<StudioTickerBand />);
    const groups = container.querySelectorAll(".studio-ticker-group");

    expect(groups).toHaveLength(2);
    expect(groups[0]).not.toHaveAttribute("aria-hidden", "true");
    expect(groups[1]).toHaveAttribute("aria-hidden", "true");
    expect(screen.getAllByText("BUILT AROUND YOUR BUSINESS").length).toBeGreaterThanOrEqual(1);
  });
});

describe("KineticShowcaseCarousel", () => {
  it("renders dual counter-flowing tracks and updates motion controls", () => {
    const onSelectProject = vi.fn();
    const { container } = render(
      <KineticShowcaseCarousel projects={sampleProjects} onSelectProject={onSelectProject} />,
    );

    const section = container.querySelector("#showcase") as HTMLElement;
    expect(section).toBeTruthy();
    expect(section.style.getPropertyValue("--kinetic-play-state")).toBe("running");
    expect(section.style.getPropertyValue("--kinetic-dir-primary")).toBe("normal");
    expect(section.style.getPropertyValue("--kinetic-dir-secondary")).toBe("reverse");

    // Toggle Play/Pause
    const pauseButton = screen.getByRole("button", { name: "Pause" });
    fireEvent.click(pauseButton);
    expect(section.style.getPropertyValue("--kinetic-play-state")).toBe("paused");
    expect(screen.getByRole("button", { name: "Play" })).toHaveAttribute("aria-pressed", "true");

    // Flip direction
    const flipButton = screen.getByRole("button", { name: "Flip flow" });
    fireEvent.click(flipButton);
    expect(section.style.getPropertyValue("--kinetic-dir-primary")).toBe("reverse");
    expect(section.style.getPropertyValue("--kinetic-dir-secondary")).toBe("normal");

    // Change speed preset
    fireEvent.click(screen.getByRole("button", { name: "Brisk" }));
    expect(section.style.getPropertyValue("--kinetic-duration-primary")).toBe("20s");
    expect(section.style.getPropertyValue("--kinetic-duration-secondary")).toBe("16s");
  });

  it("opens the selected project when clicking a project showcase card", () => {
    const onSelectProject = vi.fn();
    render(<KineticShowcaseCarousel projects={sampleProjects} onSelectProject={onSelectProject} />);

    const authCard = screen.getByRole("button", {
      name: "Inspect Auth Vault — 2FA web authenticator & security dashboard",
    });
    fireEvent.click(authCard);

    expect(onSelectProject).toHaveBeenCalledTimes(1);
    expect(onSelectProject).toHaveBeenCalledWith(sampleProjects[1]);

    const jewelleryCard = screen.getByRole("button", {
      name: "Inspect Maxx Fine Jewellery — Heritage gold & diamond jewellery website",
    });
    expect(jewelleryCard).toBeInTheDocument();
  });
});
