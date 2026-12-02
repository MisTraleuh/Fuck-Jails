import "@/components/skills/skills.css"
import type { Metadata } from "next"
import { SkillsPage } from "@/components/skills/skills-page"

export const metadata: Metadata = {
  title: "Fuck Jails Skill — Claude Code & Codex",
  description:
    "Download the complete Python, C and Bash jail research skill. Installation instructions for Claude Code and Codex, with a transparent capability comparison.",
  alternates: {
    canonical: "/skills",
    languages: { en: "/en/skills", fr: "/fr/skills" },
  },
}

export default function Page() {
  return <SkillsPage locale="en" />
}
