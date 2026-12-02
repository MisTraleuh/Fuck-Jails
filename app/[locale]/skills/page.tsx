import "@/components/skills/skills.css"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SkillsPage } from "@/components/skills/skills-page"

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }]
}

export function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Metadata {
  const fr = params.locale === "fr"
  return {
    title: fr
      ? "Skill Fuck Jails — Claude Code & Codex"
      : "Fuck Jails Skill — Claude Code & Codex",
    description: fr
      ? "Télécharge le corpus Python, C et Bash dans un skill portable. Installation Claude Code et Codex, commandes CLI et comparatif des capacités."
      : "Download the Python, C and Bash research corpus as a portable skill for Claude Code and Codex.",
    alternates: {
      canonical: `/${params.locale}/skills`,
      languages: { en: "/en/skills", fr: "/fr/skills" },
    },
  }
}

export default function Page({ params }: { params: { locale: string } }) {
  if (params.locale !== "en" && params.locale !== "fr") notFound()
  return <SkillsPage locale={params.locale} />
}
