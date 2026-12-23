import type { ReactNode } from "react";

// Pages outside the app, where the chosen language is not available: both are shown.
export function MessagePage({ lead, title, text, english, children }: { lead?: string; title: string; text: string; english: string; children: ReactNode }) {
  return (
    <main className="md-message">
      <title>{`${title} - MasteryDojo`}</title>
      <h1>
        {lead ? <code>{lead} </code> : null}
        {title}
      </h1>
      <p>{text}</p>
      <p lang="en">{english}</p>
      {children}
    </main>
  );
}
