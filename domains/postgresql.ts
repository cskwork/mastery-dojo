import { drills, tracks } from "@/data/postgresqlCurriculum";
import type { LearningDomain } from "@/data/dojoTypes";

export const postgresqlDomain = {
  id: "postgresql",
  metadata: {
    title: "PostgresDojo - Learn PostgreSQL from Beginner to Expertise",
    description: "A KanaDojo-inspired PostgreSQL learning app from SQL foundations to production expertise.",
    iconPath: "/postgresql-dojo-mark.svg"
  },
  brand: {
    primaryName: "PostgresDojo",
    secondaryName: "PostgreSQL",
    displayName: "PostgresDojo"
  },
  subject: {
    name: "PostgreSQL",
    adjective: "PostgreSQL"
  },
  storageKey: "postgres-dojo-progress-v1",
  tokenPool: [
    "SELECT",
    "FROM",
    "WHERE",
    "JOIN",
    "GROUP",
    "ORDER",
    "LIMIT",
    "INDEX",
    "VACUUM",
    "EXPLAIN",
    "BEGIN",
    "COMMIT",
    "JSONB",
    "WITH",
    "COUNT",
    "UNIQUE"
  ],
  trackMarks: {
    "pg-foundations": "sql",
    "pg-querying": "join",
    "pg-schema": "ddl",
    "pg-production": "ops"
  },
  home: {
    ariaLabel: "PostgresDojo home",
    floatingActionLabel: "Start PostgreSQL training",
    welcomeTitle: "Learn PostgreSQL in short questions.",
    welcomeBody:
      "Pick an answer and see at once why it is right or wrong. Questions you miss collect in Review and come back later.",
    cards: [
      { id: "pg-foundations", mark: "sql", label: "Basics", summary: "tables, rows, filters" },
      { id: "pg-querying", mark: "join", label: "Queries", summary: "joins, groups, limits" },
      { id: "pg-schema", mark: "ddl", label: "Schema", summary: "keys, indexes, constraints" },
      { id: "pg-production", mark: "ops", label: "Production", summary: "plans, vacuum, replication" }
    ]
  },
  training: {
    sidebarLabel: "PostgresDojo navigation",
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
    meta: "open source learning project"
  },
  achievements: {
    firstClear: "first-query",
    eightClears: "join-runner",
    allTracksStarted: "database-path",
    streakFive: "sql-flow",
    highAccuracy: "query-planner",
    fullMastery: "postgres-mastery"
  },
  tracks,
  drills
} satisfies LearningDomain;
