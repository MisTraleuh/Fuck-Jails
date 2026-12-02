import Link from "next/link"
import { BookOpen } from "lucide-react"
import { Demo } from "@/app/landing/demo"
import { SkillHero } from "./skills/hero"
import { Benchmark } from "./skills/benchmark"
import { skillsCopy, type Locale } from "./skills/copy"
import "./skills/skills.css"

export function HomePage({ locale }: { locale: Locale }) {
  const docsHref = locale === "fr" ? "/fr/docs" : "/docs"
  return (
    <main className="fj-home fj-content" lang={locale}>
      <SkillHero locale={locale} />
      <Benchmark locale={locale} />
      <section className="fj-existing-preview">
        <h2 className="fj-preview-heading">
          <span>{skillsCopy[locale].previewLead}</span>
          <span>{skillsCopy[locale].previewAccent}</span>
        </h2>
        <Demo locale={locale} />
        <Link href={docsHref} className="fj-docs-link">
          <BookOpen size={16} />
          {skillsCopy[locale].docs}
        </Link>
      </section>
    </main>
  )
}
