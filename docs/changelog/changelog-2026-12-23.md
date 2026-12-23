# 2026-12-23: fair questions, spaced review, mock test

## Fixed
- The right answer was option 1 in every generated choice drill of all 12 domains. Options are now shuffled for every showing.
- From the second track on, a track offered the same few wrong options for every question. Wrong options now come from neighbouring topics.
- Reverse drills printed their answer in the hint, the concept tag, and often the question itself. That text, in singular and plural, inside longer words, and for each half of a paired concept such as "tar and gzip", is hidden until the drill is answered.
- `42` was graded as correct where only `"42"` is. A typed answer needs the full phrase or its first three words, in Korean or English.
- Pressing Enter again on a missed answer counted as another attempt.
- Korean screens showed English options and English scenario text in the generated drills. Many hand-written Python, PostgreSQL, and Redis Streams drills still have English options.
- The footer claimed a community and a version that do not exist.

## Added
- Review: missed drills return after 1, 3, 7, and 14 days. Misses saved by earlier releases are due at once.
- Mock test: 10, 20, or 40 questions, one track or all, result by track, list of missed questions. Answers count toward progress when the test is finished, so nothing on screen grades them earlier. Reviews and tests continue after a reload.
- "Show answer" after a hint or a miss, the shape of a typed answer, and a pointer to the next open mode when one is cleared.
- Export and import of progress. Import merges and never removes a clear.
- An address for every screen, so the browser's back button works. Sound on/off is remembered.
- Notices for blocked storage and for damaged saved progress (the damaged text is kept under `<storage key>-damaged`). Own 404 and error pages.

## Code
- `PythonDojoApp.tsx` (1437 lines) is split by screen; rules moved to `lib/` with unit tests. All browser storage goes through `lib/browserStore.ts`.
- Storage keys and drill ids are unchanged. Progress gained one field, `reviews`.
- Next.js 16.2.6 to 16.2.12 and `npm audit fix`. `npm audit` still reports 5 packages: vitest 3 with `@vitest/mocker` and `tinypool` (test tools, need a major upgrade), `next` itself up to 16.4.4 (critical), and `sharp`. By their titles the `next` and `sharp` advisories concern the Next.js server and image optimizer, which this static export does not ship, and the development server. Upgrading `next` to a version above 16.4.4 clears them and is still open.
