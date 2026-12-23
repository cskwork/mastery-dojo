import type { LearningDomain } from "@/data/dojoTypes";

// The app is one static page, so screens live in the URL hash: #/kafka, #/kafka/drill.
// That makes the back button, reload, and shared links land on the right screen.
export const VIEWS = ["home", "drill", "progress", "review", "test"] as const;
export type View = (typeof VIEWS)[number];

export type Route = {
  // Null when the URL names no known domain; the last used one is opened then.
  domainId: string | null;
  view: View;
};

export function parseRoute(hash: string, domains: readonly LearningDomain[]): Route {
  const [domainId, view = "home"] = hash.replace(/^#\/?/, "").split("/");
  if (!domains.some((domain) => domain.id === domainId)) return { domainId: null, view: "home" };
  return { domainId, view: VIEWS.find((item) => item === view) ?? "home" };
}

export function formatRoute(domainId: string, view: View): string {
  return view === "home" ? `#/${domainId}` : `#/${domainId}/${view}`;
}
