# MasteryDojo

MasteryDojo is a KanaDojo-style learning app family for Python, PostgreSQL, Redis Streams, Spring Boot, Java, SQLD, Information Processing Practical, Linux, Apache Kafka, Apache Spark, Apache Flink, and Data Structures and Algorithms. It keeps the same dojo shell, short drills, typing practice, progress tracking, and click-sound feedback while swapping the learning material by domain.

The UI ships in Korean and English. The first visit follows the browser language (Korean for Korean browsers, English for all others); the header button and the settings switch it, and the choice is kept. English data stays canonical and Korean is merged in as an overlay at render time (`lib/localize.ts`, `data/i18n/`).

## Live demo

- GitHub Pages: https://cskwork.github.io/mastery-dojo/
- Vercel: https://python-tutorial-pi.vercel.app/

Both are built from the same static export (`output: "export"`). `NEXT_PUBLIC_BASE_PATH` sets the sub-directory base path for the GitHub Pages project site; it is empty for root hosts.

## Practising

- **Drills**: pick a subject and a track, then work through Pick, Reverse, Input, and Debug. Options are shuffled for every showing, and hints never name the answer. A miss explains why that option is wrong and lets you choose again or move on; "Show answer" reveals the answer. A reload returns to the question that was open.
- **Typed answers**: program output and identifiers such as `Ready` or `pathlib.Path` must match in case. Other answers are accepted in any case, and the usual form is shown.
- **Review**: every missed drill returns until you answer it on the first try, after 1, 3, 7, and 14 days.
- **Mock test**: 10, 20, or 40 questions from one track or all of them, graded at the end with a per-track result.
- **Saved progress** stays in the browser (`localStorage`). Settings can export every subject to a JSON file and merge such a file back in.
- Each screen has its own address (`#/kafka`, `#/kafka/drill`, `#/kafka/review`, `#/kafka/test`, `#/kafka/progress`), so the back button and links work.

## Repo Shape

This is one lightweight repo with two clear layers:

- Base template shell: `app/`, `components/dojo/`, shared styles, and shared sound assets. Rules live in `lib/` without React and are unit tested: `training.ts` (grading, progress, review schedule), `question.ts` (what a learner may see before answering), `practice.ts` (reviews and tests), `progress.ts` (reading, migrating, and merging saved data), `route.ts`. `lib/browserStore.ts` is the only file that touches `localStorage`.
- Domain conversions:
  - Python: `domains/python.ts` and `data/pythonCurriculum.ts`.
  - PostgreSQL: `domains/postgresql.ts` and `data/postgresqlCurriculum.ts`.
  - Redis Streams: `domains/redisStreams.ts` and `data/redisStreamsCurriculum.ts`.
  - Spring Boot: `domains/springBoot.ts` and `data/springBootCurriculum.ts`.
  - Java: `domains/java.ts` and `data/javaCurriculum.ts`.
  - SQLD: `domains/sqld.ts` and `data/sqldCurriculum.ts`.
  - Information Processing Practical: `domains/informationProcessingPractical.ts` and `data/informationProcessingPracticalCurriculum.ts`.
  - Linux: `domains/linux.ts` and `data/linuxCurriculum.ts`.
  - Apache Kafka: `domains/kafka.ts` and `data/kafkaCurriculum.ts`.
  - Apache Spark: `domains/spark.ts` and `data/sparkCurriculum.ts`.
  - Apache Flink: `domains/flink.ts` and `data/flinkCurriculum.ts`.
  - Data Structures and Algorithms: `domains/dsa.ts` and `data/dsaCurriculum.ts`.

`data/dojoDomain.ts` registers the available domains and picks the default. `data/curriculumRequirements.ts` records the required beginner-to-expertise concept map that tests enforce for every domain. To make another domain, add a new `data/<name>Curriculum.ts` topic bank with four tracks, then wire a small `domains/<name>.ts` module through `createLearningDomain`.

## Curriculum Depth

Python is the reference full-content conversion. It currently spans Foundations, Data Fluency, Program Design, and Mastery Lab with 300 drills across Pick, Reverse, Input, and Debug modes. The content moves from syntax, values, loops, files, and virtual environments through testing, packaging, concurrency, advanced typing, descriptors, security, deployment, architecture, and production observability.

PostgreSQL follows the same full-content rule with 296 drills: SQL Foundations, Query Fluency, Schema Design, and Production Lab move from SELECT basics through joins, constraints, indexes, transactions, CTEs, windows, JSONB, partitioning, RLS, EXPLAIN, VACUUM, replication, backup recovery, HA, upgrades, incidents, and least-privilege roles.

Redis Streams follows the same full-content rule with 296 drills: Stream Basics, Producer Flow, Consumer Groups, and Reliability Lab move from XADD and IDs through trimming, event contracts, outbox patterns, consumer groups, pending entries, recovery, dead-letter streams, monitoring, Redis Cluster concerns, replay, capacity planning, and at-least-once processing.

Each newly added domain has 288 drills: four tracks, eighteen official-source-backed concepts per track, and four drill modes per concept. The Spring Boot, Java, SQLD, Information Processing Practical, Linux, Kafka, Spark, Flink, and DSA banks start at beginner recognition and move into production or exam expertise.

Every one of the 829 topics has a hand-written question in `data/questions/` (first tracks) or `data/questions/later/`, with an explanation and a reason for every wrong option in both languages. Pick asks it. Debug shows somebody's answer to it, right in one case out of four, and asks what the answer should be. Input shows the key idea with one word missing. Reverse describes a concept and asks for its name. Reasons for the older hand-written drills are in `data/choiceNotes.ts`.

The full-curriculum floor is enforced in tests: every registered domain must keep at least 280 drills, every track must keep at least 70 drills, and every required concept must exist in Pick, Reverse, Input, and Debug modes. See `docs/curriculum-audit.md` for the completion criteria and source references.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verify

```bash
npm run test
npm run build
```

## Source Note

The product direction references `https://github.com/lingdojo/kana-dojo`. This implementation changes the learning material to technical domains and uses KanaDojo's AGPL-3.0 `nk-creams` click samples. See `THIRD_PARTY_NOTICES.md`.
