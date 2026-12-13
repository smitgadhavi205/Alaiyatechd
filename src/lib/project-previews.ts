export type MockupKind =
  | "auth-vault"
  | "whatsapp-crm"
  | "iconic-salon"
  | "life-fitness"
  | "ca-firm"
  | "maxx-fine-jewellery";

export type ShowcaseProject = {
  id: string;
  name: string;
  product: string;
  category: string;
  description: string;
  image?: string | undefined;
  url?: string | undefined;
  /** True when the remote host blocks framing (X-Frame-Options / CSP frame-ancestors). */
  frameBlocked?: boolean | undefined;
};

export function formatDomain(url?: string): string | undefined {
  if (!url) return undefined;
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function getMockupKind(projectId: string): MockupKind | undefined {
  switch (projectId) {
    case "auth-vault":
      return "auth-vault";
    case "iconic-unisex-salon":
      return "iconic-salon";
    case "life-fitness":
      return "life-fitness";
    case "maxx-fine-jewellery":
      return "maxx-fine-jewellery";
    default:
      return undefined;
  }
}

export function canEmbedLivePreview(
  project: Pick<ShowcaseProject, "url" | "frameBlocked">,
): boolean {
  return Boolean(project.url && !project.frameBlocked);
}
