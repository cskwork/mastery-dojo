import type { DojoCardConfig, LearningDomain, LearningDrill, LearningTrack } from "@/data/dojoTypes";

type DomainFactoryInput = {
  id: string;
  title: string;
  description: string;
  primaryName: string;
  secondaryName: string;
  displayName?: string;
  subjectName: string;
  subjectAdjective?: string;
  storageKey: string;
  tokenPool: string[];
  trackMarks: Record<string, string>;
  cards: DojoCardConfig[];
  tracks: LearningTrack[];
  drills: LearningDrill[];
  footerMeta: string;
  floatingActionLabel?: string;
  welcomeTitle?: string;
};

export function createLearningDomain(input: DomainFactoryInput): LearningDomain {
  return {
    id: input.id,
    metadata: {
      title: input.title,
      description: input.description,
      iconPath: "/dojo-mark.svg"
    },
    brand: {
      primaryName: input.primaryName,
      secondaryName: input.secondaryName,
      displayName: input.displayName ?? input.primaryName
    },
    subject: {
      name: input.subjectName,
      adjective: input.subjectAdjective ?? input.subjectName
    },
    storageKey: input.storageKey,
    tokenPool: input.tokenPool,
    trackMarks: input.trackMarks,
    home: {
      ariaLabel: `${input.primaryName} home`,
      floatingActionLabel: input.floatingActionLabel ?? `Start ${input.subjectName} training`,
      welcomeTitle: input.welcomeTitle ?? `Learn ${input.subjectName} in short questions.`,
      welcomeBody: "Pick an answer and see at once why it is right or wrong. Questions you miss collect in Review and come back later.",
      cards: input.cards
    },
    training: {
      sidebarLabel: `${input.primaryName} navigation`,
      modeLabel: "Training mode",
      progressLabel: "Progress summary",
      actions: {
        home: "Home",
        hint: "Hint",
        check: "Check answer",
        next: "Next question"
      }
    },
    footer: {
      links: [
        { href: "#terms", label: "terms" },
        { href: "#privacy", label: "privacy" },
        { href: "#credits", label: "credits" },
        { href: "#about", label: "about" }
      ],
      communityAria: "Community",
      sourceAria: "Source",
      meta: input.footerMeta
    },
    achievements: {
      firstClear: `${input.id}-first-clear`,
      eightClears: `${input.id}-runner`,
      allTracksStarted: `${input.id}-path`,
      streakFive: `${input.id}-flow`,
      highAccuracy: `${input.id}-sharp-eye`,
      fullMastery: `${input.id}-mastery`
    },
    tracks: input.tracks,
    drills: input.drills
  };
}
