# 2026-12-25: questions that ask something, reasons for every miss

## Fixed
- `ready` was graded as correct for `print("Ready")`. Program output and identifiers must now match in case; a miss that differs only in case says so. Other typed answers are still accepted in any case and show the usual form.
- The result and the explanation appeared behind the status bar. The drill header is one line, phones drop the totals from the bar, and the page moves only when the feedback would still not fit.
- "Choose the best answer for X" did not say what to choose. All 829 topics of the 12 domains now have a hand-written question (`data/questions/`). Pick asks it, and Debug asks whether a given answer to it is right.
- Typed questions rejected answers with the same meaning. They now show the key idea with one word missing and accept that word alone or in the learner's own phrase; a miss names its first letter and length.
- After a miss in a choice question the topic description stands under the reason.
- For 24 questions the topic description pointed to a wrong option or did not fit the question (`python -m` for running `app.py`, `statement_timeout` for idle transactions). They have their own hint in Pick and Debug.
- A reload went back to an earlier skipped question with the options in another order. The open question is now kept per track and mode (`dojo-place-v1:<domain>`).
- English screens showed Korean subject names and a Korean page title. The two Korean exams say that they are Korean exams.

## Added
- A reason for every wrong option of every choice question, in Korean and English, during drills, reviews, and in results.
- After a miss in a choice question, "Next question" works at once. The missed question is already in the review.

## Changed
- A first visit follows the browser language. The header button names the language it switches to.
- Drills carry `choiceNotes` and `exactCase`. Drill ids and storage keys are unchanged, so saved progress stays valid.
