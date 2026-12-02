import Link from "next/link"
import { FileCode2, Download } from "lucide-react"
import { LanguageIcon } from "./agent-logo"
import { skillsCopy, type Locale } from "./copy"
import { SkillHero } from "./hero"
import { Benchmark } from "./benchmark"

export function SkillsPage({ locale }: { locale: Locale }) {
  const c = skillsCopy[locale]
  return (
    <div className="fj-skill-page" lang={locale}>
      <main className="fj-content">
        <SkillHero locale={locale} />
        <Benchmark locale={locale} />
        <section className="fj-knowledge">
          <div>
            <h2>{c.contents}</h2>
            <p>{c.contentsIntro}</p>
          </div>
          <div className="fj-language-list">
            {c.languages.map((language, index) => (
              <Link
                key={language.name}
                href={`${locale === "fr" ? "/fr" : ""}/docs/${language.href}`}
              >
                <span className="fj-language-name">
                  <LanguageIcon
                    language={(["python", "c", "bash"] as const)[index]}
                    size={27}
                  />
                  {language.name}
                </span>
                <p>{language.detail}</p>
                <span className="fj-language-link">{c.docs}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <footer className="fj-skill-footer">
        <p>{c.footer}</p>
        <div>
          <a
            href="https://github.com/MisTraleuh/Fuck-Jails/blob/main/skills/fuck-jails/SKILL.md"
            target="_blank"
            rel="noreferrer"
          >
            <FileCode2 size={14} />
            {c.source}
          </a>
          <a
            href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/downloads/fuck-jails.zip`}
            download="fuck-jails.zip"
          >
            <Download size={14} />
            {c.archive}
          </a>
          <a
            href="https://github.com/vercel-labs/skills#readme"
            target="_blank"
            rel="noreferrer"
          >
            Skills CLI
          </a>
        </div>
      </footer>
    </div>
  )
}
