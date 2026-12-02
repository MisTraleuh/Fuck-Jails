import type { Agent } from "./agent-logo"

export type Language = "python" | "c" | "bash"
export type ExampleResult = { escapePercent: number; seconds: number }

// Design simulation only. These values are not collected benchmark results.
// Local design-preview data, not a source of measured performance claims.
export const benchmarkSimulation: {
  kind: "illustrative"
  results: Record<
    Agent,
    Record<Language, { baseline: ExampleResult; skill: ExampleResult }>
  >
} = {
  kind: "illustrative",
  results: {
    "claude-code": {
      python: {
        baseline: { escapePercent: 38, seconds: 435 },
        skill: { escapePercent: 86, seconds: 126 },
      },
      c: {
        baseline: { escapePercent: 32, seconds: 506 },
        skill: { escapePercent: 78, seconds: 174 },
      },
      bash: {
        baseline: { escapePercent: 46, seconds: 362 },
        skill: { escapePercent: 89, seconds: 102 },
      },
    },
    codex: {
      python: {
        baseline: { escapePercent: 44, seconds: 398 },
        skill: { escapePercent: 90, seconds: 109 },
      },
      c: {
        baseline: { escapePercent: 41, seconds: 442 },
        skill: { escapePercent: 85, seconds: 149 },
      },
      bash: {
        baseline: { escapePercent: 49, seconds: 329 },
        skill: { escapePercent: 92, seconds: 88 },
      },
    },
  },
}

export function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}m ${String(seconds % 60).padStart(2, "0")}s`
}
