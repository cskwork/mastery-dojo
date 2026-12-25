// Korean overlay shapes. The English data in domains/*.ts and data/*Curriculum.ts
// stays canonical; these provide the Korean prose merged in by lib/localize.ts.
// Values (answer, choices, acceptedAnswers) are language-neutral and are never
// replaced. `labels` only changes how an answer or option is displayed.

export type DrillTextKo = {
  concept?: string;
  prompt: string;
  hint: string;
  explanation: string;
  scenario?: string;
  // Only for sketches whose words differ by language. Program code is the same in both.
  code?: string;
  // The word that is left out of the Korean phrase.
  missing?: string;
  labels?: Readonly<Record<string, string>>;
  choiceNotes?: Readonly<Record<string, string>>;
};

export type TrackTextKo = {
  title: string;
  focus: string;
  level?: string; // optional override; otherwise mapped from the English level
};

export type CardTextKo = {
  label: string;
  summary: string;
};

export type DomainTextKo = {
  metadata?: { title?: string; description?: string };
  welcomeTitle?: string;
  welcomeBody?: string;
  subjectName?: string; // Korean subject label used in welcome templates
  footerMeta?: string;
  floatingActionLabel?: string;
  cards: Record<string, CardTextKo>; // keyed by card/track id
  tracks: Record<string, TrackTextKo>; // keyed by track id
  drills: Record<string, DrillTextKo>; // keyed by drill id
};
