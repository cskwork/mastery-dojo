import type { Language } from "@/lib/i18n";

// Static UI chrome strings. Content (drills, domain copy) is localized separately
// through the Korean overlays in data/i18n/ko. Keep keys descriptive and stable.
export type UiStringKey = keyof typeof uiStrings;

export const uiStrings = {
  // generic actions / labels
  home: { ko: "홈", en: "Home" },
  progress: { ko: "진행", en: "Progress" },
  sound: { ko: "사운드", en: "Sound" },
  settings: { ko: "설정", en: "Settings" },
  hint: { ko: "힌트", en: "Hint" },
  checkAnswer: { ko: "정답 확인", en: "Check answer" },
  nextDrill: { ko: "다음 문제", en: "Next question" },
  reset: { ko: "초기화", en: "Reset" },

  // language toggle
  languageName: { ko: "한국어", en: "English" },
  toggleLanguage: { ko: "언어 전환", en: "Toggle language" },

  // header controls (aria)
  displayControls: { ko: "표시 설정", en: "Display controls" },
  toggleTheme: { ko: "테마 전환", en: "Toggle theme" },
  toggleSound: { ko: "사운드 전환", en: "Toggle sound" },
  openSettings: { ko: "설정 열기", en: "Open settings" },
  closeSettings: { ko: "설정 닫기", en: "Close settings" },

  // aria regions
  learningDomains: { ko: "학습 도메인", en: "Learning domains" },
  answerChoices: { ko: "보기", en: "Answer choices" },
  trainingDojos: { ko: "훈련 도장", en: "training dojos" },
  progressViews: { ko: "진행 화면", en: "Progress views" },
  overallStatistics: { ko: "전체 통계", en: "Overall statistics" },
  currentStreakAria: { ko: "현재 연속 정답", en: "Current streak" },
  streakStatistics: { ko: "연속 정답 통계", en: "Streak statistics" },
  achievementsAria: { ko: "업적", en: "Achievements" },

  // drill card
  level: { ko: "레벨", en: "Level" },
  drillsUnit: { ko: "문제", en: "drills" }, // used as "{level} · 드릴 {n}개" / "{level} · {n} drills"
  typeAnswer: { ko: "정답을 입력하세요", en: "type the answer" },

  // metrics
  xp: { ko: "XP", en: "XP" },
  streak: { ko: "연속", en: "Streak" },
  accuracy: { ko: "정확도", en: "Accuracy" },
  complete: { ko: "완료", en: "Complete" },
  attempts: { ko: "시도", en: "Attempts" },
  correct: { ko: "정답", en: "Correct" },
  cleared: { ko: "해결", en: "Cleared" },
  current: { ko: "현재", en: "Current" },
  best: { ko: "최고", en: "Best" },
  currentStreakLabel: { ko: "현재 연속 정답", en: "current streak" },

  // modes
  modePick: { ko: "선택", en: "Pick" },
  modeReverse: { ko: "역방향", en: "Reverse" },
  modeInput: { ko: "입력", en: "Input" },
  modeDebug: { ko: "디버그", en: "Debug" },

  // progress tabs
  tabStats: { ko: "통계", en: "Stats" },
  tabStreak: { ko: "연속", en: "Streak" },
  tabAchievements: { ko: "업적", en: "Achievements" },
  tracksHeading: { ko: "트랙", en: "Tracks" },

  // settings overlay
  themeTitle: { ko: "테마", en: "Theme" },
  themeDesc: { ko: "라이트 또는 다크 모드", en: "Light or dark appearance" },
  soundTitle: { ko: "사운드", en: "Sound" },
  soundDesc: { ko: "정답과 오답을 알리는 효과음", en: "Drill feedback audio" },
  languageTitle: { ko: "언어", en: "Language" },
  languageDesc: { ko: "한국어 또는 영어", en: "Korean or English" },
  resetProgressTitle: { ko: "진행 초기화", en: "Reset progress" },
  // {brand} placeholder filled at call site
  resetProgressDesc: { ko: "{brand} XP, 연속 정답, 해결 기록 삭제", en: "Clear {brand} XP, streak, and clears" },
  dark: { ko: "다크", en: "Dark" },
  light: { ko: "라이트", en: "Light" },
  on: { ko: "켜짐", en: "On" },
  off: { ko: "꺼짐", en: "Off" },

  // achievement states
  unlocked: { ko: "달성", en: "Unlocked" },
  locked: { ko: "미달성", en: "Locked" },

  // achievement display names
  achFirstClear: { ko: "첫 클리어", en: "First clear" },
  achEightClears: { ko: "연습벌레", en: "Eight clears" },
  achAllTracksStarted: { ko: "전 트랙 입문", en: "All tracks started" },
  achStreakFive: { ko: "몰입 상태", en: "Five streak" },
  achHighAccuracy: { ko: "예리한 눈", en: "Sharp eye" },
  achFullMastery: { ko: "완전 정복", en: "Full mastery" },

  // achievement descriptions
  achFirstClearDesc: { ko: "첫 문제를 클리어하세요.", en: "Clear your first drill." },
  achEightClearsDesc: { ko: "문제 8개를 클리어하세요.", en: "Clear eight drills." },
  achAllTracksStartedDesc: { ko: "모든 트랙에서 최소 1개 클리어하세요.", en: "Land at least one clear in every track." },
  achStreakFiveDesc: { ko: "5연속 정답을 달성하세요.", en: "Reach a five-answer streak." },
  achHighAccuracyDesc: { ko: "10회 이상에서 85%+ 정확도를 유지하세요.", en: "Hold 85%+ accuracy across 10+ attempts." },
  achFullMasteryDesc: { ko: "도메인의 모든 문제를 완료하세요.", en: "Complete every drill in the domain." },

  // practice: reviews and tests
  sectionPractice: { ko: "연습", en: "Practice" },
  review: { ko: "복습", en: "Review" },
  test: { ko: "모의 시험", en: "Mock test" },
  reviewDue: { ko: "틀렸던 문제 {count}개를 다시 풀 차례입니다.", en: "{count} missed questions are ready to try again." },
  reviewNone: { ko: "틀린 문제가 여기에 모이고, 간격을 두고 다시 나옵니다.", en: "Questions you miss collect here and come back after a growing gap." },
  reviewLater: { ko: "지금 풀 문제는 없습니다. 다음 복습은 {when}입니다.", en: "Nothing is due now. Next review: {when}." },
  reviewIntro: {
    ko: "문제마다 바로 채점합니다. 맞히면 1일, 3일, 7일, 14일 뒤에 다시 나오고, 틀리면 처음부터 반복합니다.",
    en: "Each answer is graded at once. A correct one returns after 1, 3, 7, then 14 days; a miss starts over."
  },
  testDesc: { ko: "여러 트랙에서 고르게 뽑아 끝까지 푼 뒤 한꺼번에 채점합니다.", en: "Questions from across the tracks, graded together at the end." },
  testIntro: {
    ko: "힌트 없이 풉니다. 결과는 마지막 문제를 제출한 뒤에 나오고, 틀린 문제는 복습에 들어갑니다. 중간에 나가도 이어서 풀 수 있습니다.",
    en: "No hints. Results appear after the last question, and misses go to your review. You can leave and pick up where you stopped."
  },
  testScope: { ko: "범위", en: "Scope" },
  testSize: { ko: "문항 수", en: "Questions" },
  allTracks: { ko: "전체 트랙", en: "All tracks" },
  startTest: { ko: "시험 시작", en: "Start test" },
  startReview: { ko: "복습 시작", en: "Start review" },
  resumeAt: { ko: "{done}/{total}까지 풀었습니다. 이어서 풀 수 있습니다.", en: "{done} of {total} answered. Pick up where you stopped." },
  lastResult: { ko: "지난 결과: {total}문제 중 {correct}문제 정답", en: "Last result: {correct} of {total} correct" },
  question: { ko: "문제", en: "Question" },
  kind: { ko: "유형", en: "Type" },
  dontKnow: { ko: "모르겠습니다", en: "I don't know" },
  submitNext: { ko: "제출하고 다음", en: "Submit and next" },
  submitLast: { ko: "제출하고 채점", en: "Submit and grade" },
  seeResults: { ko: "결과 보기", en: "See results" },
  restart: { ko: "새로 시작", en: "Start over" },
  restartConfirm: { ko: "지금 세트를 버리고 새로 시작", en: "Discard this set and start over" },
  resultScore: { ko: "{total}문제 중 {correct}문제를 맞혔습니다", en: "{correct} of {total} correct" },
  resultByTrack: { ko: "트랙별 결과", en: "By track" },
  resultMissed: { ko: "틀린 문제", en: "Missed questions" },
  resultPerfect: { ko: "틀린 문제가 없습니다.", en: "Nothing missed." },
  yourAnswer: { ko: "내 답", en: "Your answer" },
  rightAnswer: { ko: "정답", en: "Answer" },
  noAnswer: { ko: "답하지 않음", en: "Not answered" },
  retryMissed: { ko: "틀린 문제 {count}개 다시 풀기", en: "Retry {count} missed" },
  newTest: { ko: "새 시험", en: "New test" },
  nextReview: { ko: "남은 복습 {count}개 풀기", en: "Review {count} more" },
  reviewEmptyTitle: { ko: "지금 복습할 문제가 없습니다", en: "Nothing to review right now" },
  dueNow: { ko: "지금", en: "now" },
  missCount: { ko: "틀린 횟수 {count}", en: "missed {count}" },
  keyHintsTest: { ko: "1–4 선택 · Enter 제출", en: "1–4 choose · Enter submit" },

  // answering
  revealAnswer: { ko: "정답 보기", en: "Show answer" },
  feedbackRevealed: { ko: "정답 공개", en: "Answer" },
  feedbackRepeat: { ko: "같은 답", en: "Same answer" },
  repeatAnswer: { ko: "이미 확인한 답입니다. 기록에는 남지 않았습니다.", en: "You already tried that. Nothing was recorded." },
  afterMiss: { ko: "다시 고르거나 다음 문제로 넘어가십시오. 이 문제는 복습에서 다시 나옵니다.", en: "Choose again or move on. This question comes back in Review." },
  afterMissTyped: { ko: "다시 입력하거나 ‘정답 보기’를 누르십시오. 이 문제는 복습에서 다시 나옵니다.", en: "Type again or press “Show answer”. This question comes back in Review." },
  caseMiss: { ko: "철자는 맞지만 대문자와 소문자가 다릅니다. 이 답은 대소문자까지 같아야 합니다.", en: "The letters are right, but not the capitals. This answer must match upper and lower case." },
  quotesMiss: { ko: "낱말은 맞지만 따옴표는 답에 들어가지 않습니다. 따옴표 없이 입력하십시오.", en: "The word is right, but the quotation marks are not part of the answer. Type it without them." },
  missingMiss: { ko: "입력한 답에 빠진 낱말이 없습니다. ‘{first}’로 시작하는 {count}글자입니다.", en: "The missing word is not in your answer. It starts with “{first}” and has {count} letters." },
  shapeMiss: { ko: "답이 다릅니다. ‘답의 모양’에 보이는 첫 글자와 글자 수에 맞춰 입력하십시오.", en: "That is different. Match the first letters and lengths in “Answer shape”." },
  missingWord: { ko: "빈칸", en: "Fill the gap" },
  fullPhrase: { ko: "전체: {answer}", en: "In full: {answer}" },
  usualForm: { ko: "보통 `{answer}`처럼 씁니다.", en: "It is usually written `{answer}`." },
  keyHintsMissed: { ko: "1–4 다시 · Enter 다음", en: "1–4 again · Enter next" },
  answerShape: { ko: "답의 모양", en: "Answer shape" },
  initialsShown: { ko: "답의 모양에 첫 글자를 표시했습니다.", en: "The answer shape now shows first letters." },
  eitherLanguage: { ko: "한국어나 영어로 입력하세요.", en: "Type the answer." },
  modeCleared: { ko: "이 모드의 {count}문제를 모두 풀었습니다. 여기서는 같은 문제가 반복됩니다.", en: "All {count} drills in this mode are cleared. They repeat from here." },
  domainCleared: { ko: "이 과목의 모든 문제를 풀었습니다.", en: "Every drill in this subject is cleared." },
  goToNext: { ko: "다음: {what}", en: "Next: {what}" },
  changeSubject: { ko: "과목 바꾸기 ({count})", en: "Change subject ({count})" },

  // saved data
  backupTitle: { ko: "기록 백업", en: "Back up progress" },
  backupDesc: { ko: "모든 과목의 기록을 파일로 옮깁니다. 가져온 기록은 지금 기록과 합칩니다.", en: "Move every subject's progress as a file. Imported progress is merged with yours." },
  exportProgress: { ko: "내보내기", en: "Export" },
  importProgress: { ko: "가져오기", en: "Import" },
  exportEmpty: { ko: "아직 내보낼 기록이 없습니다.", en: "There is no progress to export yet." },
  exportDone: { ko: "{count}개 과목의 기록을 파일로 저장했습니다.", en: "Saved a file with {count} subjects." },
  importDone: { ko: "{count}개 과목의 기록을 합쳤습니다.", en: "Merged progress for {count} subjects." },
  importInvalid: { ko: "MasteryDojo 백업 파일이 아닙니다. 내보내기로 만든 JSON 파일을 고르세요.", en: "That is not a MasteryDojo backup. Choose a JSON file made with Export." },
  storageBlocked: {
    ko: "브라우저가 저장을 막고 있어 이 탭을 닫으면 기록이 사라집니다. 설정에서 기록을 내보내 두세요.",
    en: "This browser is blocking storage, so progress is lost when the tab closes. Export it in Settings."
  },
  damagedProgress: {
    ko: "저장된 기록이 손상되어 읽을 수 없습니다. 새로 풀면 기록이 다시 시작되고, 손상된 원본은 브라우저에 따로 남깁니다.",
    en: "Your saved progress is damaged and cannot be read. New answers start a fresh record; the damaged copy is kept in this browser."
  },

  // manual shell (2026-09 redesign)
  manualTitle: { ko: "MasteryDojo 매뉴얼", en: "MasteryDojo Manual" },
  index: { ko: "목차", en: "Index" },
  openIndex: { ko: "목차 열기", en: "Open index" },
  closeIndex: { ko: "목차 닫기", en: "Close index" },
  sectionDescription: { ko: "설명", en: "Description" },
  sectionTracks: { ko: "트랙", en: "Tracks" },
  sectionManuals: { ko: "과목", en: "Subjects" },
  sectionSeeAlso: { ko: "참고", en: "See also" },
  continueLabel: { ko: "이어하기", en: "Continue" },
  startLabel: { ko: "시작하기", en: "Start" },
  modeSuffix: { ko: "모드", en: "mode" },
  drill: { ko: "문제", en: "Question" },
  keyHints: { ko: "1–4 선택 · H 힌트", en: "1–4 choose · H hint" },
  keyHintsReview: { ko: "1–4 선택", en: "1–4 choose" },
  keyHintsTyped: { ko: "입력 후 Enter 제출", en: "Type, then Enter to submit" },
  keyHintsInput: { ko: "입력 후 Enter 확인", en: "Type, then Enter to check" },
  keyHintsSolved: { ko: "Enter 다음 문제", en: "Enter next question" },
  emptyAnswer: {
    ko: "먼저 답을 고르거나 입력하세요. 기록에는 남지 않았습니다.",
    en: "Pick or type an answer first. Nothing was recorded."
  },
  feedbackCorrect: { ko: "정답", en: "Correct" },
  feedbackMiss: { ko: "오답", en: "Not yet" },
  feedbackEmpty: { ko: "빈 답", en: "Empty" },
  sourceCode: { ko: "소스 코드 (GitHub)", en: "Source code (GitHub)" },
  kanaCredit: { ko: "KanaDojo (영감 · 효과음 출처)", en: "KanaDojo (inspiration and click sounds)" },
  emptyProgressTitle: { ko: "아직 기록이 없습니다", en: "No attempts yet" },
  emptyProgressBody: {
    ko: "첫 문제를 풀면 XP, 정확도, 트랙별 진도가 여기에 쌓입니다.",
    en: "Answer your first drill and XP, accuracy, and per-track progress collect here."
  },
  startTraining: { ko: "훈련 시작", en: "Start training" },
  resetConfirm: {
    ko: "이 도메인의 진행 기록을 모두 지울까요? 되돌릴 수 없습니다.",
    en: "Clear all progress for this domain? This cannot be undone."
  },
  cancel: { ko: "취소", en: "Cancel" },
  confirmReset: { ko: "모두 지우기", en: "Clear everything" },
  drillsDone: { ko: "완료", en: "done" },
  figureAlt: {
    ko: "펼쳐진 기술 매뉴얼 위로 네 단계 계단이 이어지는 잉크 선화",
    en: "Ink line drawing of an open technical manual with a four-step staircase rising from its pages"
  },
  emptyFigureAlt: {
    ko: "빈 연습장과 연필이 놓인 잉크 선화",
    en: "Ink line drawing of an empty practice notebook with a pencil"
  }
} as const satisfies Record<string, { ko: string; en: string }>;

export function fillText(text: string, values: Record<string, string | number>): string {
  return Object.entries(values).reduce((result, [key, value]) => result.replaceAll(`{${key}}`, String(value)), text);
}

export function t(key: UiStringKey, lang: Language): string {
  return uiStrings[key][lang];
}
