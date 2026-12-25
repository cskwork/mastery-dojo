# MasteryDojo Agent Notes

## Product Direction

- Build a KanaDojo-style learning app family in one lightweight repo.
- Keep every registered dojo as a real domain conversion, not a throwaway demo.
- Keep the base shell reusable so later domains can become their own repos if needed.
- Content must be full-curriculum quality from beginner to expertise/mastery, not a thin sample set. Each domain should feel complete enough to study through.
- Research current official sources before adding or changing domain-specific curriculum. Prefer official documentation and Context7 where available; use canonical education references only when a domain has no single official owner.

## Domain Variant Boundary

- Shared shell: `components/dojo/`, `lib/` (rules, no React except `browserStore.ts` and `i18n.ts`), `app/`, shared styles, and shared sounds.
- Domain registry and default selector: `data/dojoDomain.ts`.
- Domain contracts: `data/dojoTypes.ts`.
- Domain shell factory for new variants: `domains/domainFactory.ts`.
- Generated topic-bank helper: `data/topicBank.ts`.
- Hand-written questions: `data/questions/<domain>.ts` (first track) and `data/questions/later/<domain>.ts` (the other tracks), one row per topic, `한국어 ¦ English`. Pick asks the row, Debug shows one of its answers to check. A topic without a row stops the build. Verify the answer against the official source (run code when possible) before adding a row; tests require a reason for every wrong option. Pick and Debug use the topic description as the hint; when it would point to a wrong option, give the row its own hint as the last item.
- Python variant: `domains/python.ts` plus `data/pythonCurriculum.ts`.
- PostgreSQL variant: `domains/postgresql.ts` plus `data/postgresqlCurriculum.ts`.
- Redis Streams variant: `domains/redisStreams.ts` plus `data/redisStreamsCurriculum.ts`.
- Do not hardcode a subject name, track mark, storage key, footer text, or metadata in shared UI. Put those values in a domain module.

## Adding Another Domain

1. Research current source material first and record the important source URLs in `data/curriculumRequirements.ts` and `docs/curriculum-audit.md`.
2. Add a curriculum file under `data/<domain>Curriculum.ts` with four ordered tracks ending at `Expertise`.
3. Use `defineTopics` so each track has at least eighteen concepts. Four generated modes per concept produce 72 drills per track and 288 drills per domain.
4. Add a domain module under `domains/<domain>.ts` using `createLearningDomain`.
5. Add the new domain to `learningDomains` in `data/dojoDomain.ts`.
6. Add or derive the required concepts in `data/curriculumRequirements.ts`; tests must fail if any required concept is missing from Pick, Reverse, Input, or Debug.
7. Keep the KanaDojo interaction shell intact unless the task explicitly changes the template.
8. Update README, `docs/curriculum-audit.md`, and `docs/changelog/changelog-YYYY-MM-DD.md`.

## Saved Data

- Read and write browser storage only through `lib/browserStore.ts`. Parse stored text with the functions in `lib/progress.ts`, `lib/practice.ts`, and `lib/session.ts`; they accept older formats.
- Never rename a domain `storageKey` or a drill id: learners' progress points to them.
- `dojo-place-v1:<domain>` keeps the open question per track and mode (`lib/place.ts`).
- Typed key ideas leave out one word (`data/blanks.ts`) and accept it alone or in any short phrase, in either language.
- `choices[0]` is the right answer in generated data. Always render options through `presentDrill` in `lib/question.ts`, which shuffles them and hides text that names the answer.

## Verification

- Run `npm run test`.
- Run `npm run build`.
- Open the local app in the browser and verify the home screen, domain switching, a dojo screen, and sound asset requests.
- After successful verification, initialize git if needed and make a checkpoint commit periodically.
