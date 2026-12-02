"use client"

import { useId, useState } from "react"
import { Clock3, Unlock, Puzzle } from "lucide-react"
import { skillsCopy, type Locale } from "./copy"
import { AgentLogo, LanguageIcon, type Agent } from "./agent-logo"
import {
  benchmarkSimulation,
  formatTime,
  type Language,
} from "./benchmark-data"

const languages: { id: Language; name: string }[] = [
  { id: "python", name: "Python" },
  { id: "c", name: "C" },
  { id: "bash", name: "Bash" },
]

export function Benchmark({ locale }: { locale: Locale }) {
  const [agent, setAgent] = useState<Agent>("claude-code")
  const [language, setLanguage] = useState<Language>("python")
  const id = useId().replace(/:/g, "")
  const c = skillsCopy[locale]
  const name = agent === "codex" ? "Codex" : "Claude Code"
  const { baseline, skill } = benchmarkSimulation.results[agent][language]
  const point = (result: typeof baseline) => ({
    x: 65 + (result.seconds / 600) * 450,
    y: 272 - (result.escapePercent / 100) * 230,
  })
  const from = point(baseline),
    to = point(skill)
  return (
    <section
      className="fj-benchmark"
      id="compare"
      aria-labelledby="fj-benchmark-title"
      data-results-kind={benchmarkSimulation.kind}
    >
      <div className="fj-benchmark-heading">
        <div>
          <h2 id="fj-benchmark-title">{c.compareTitle}</h2>
        </div>
        <div
          className="fj-agent-tabs"
          role="group"
          aria-label={locale === "fr" ? "Agent à comparer" : "Agent to compare"}
        >
          {(["claude-code", "codex"] as Agent[]).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={agent === value}
              onClick={() => setAgent(value)}
            >
              <AgentLogo agent={value} />
              {value === "codex" ? "Codex" : "Claude Code"}
            </button>
          ))}
        </div>
      </div>
      <div className="fj-lab">
        <div className="fj-lab-toolbar">
          <div
            className="fj-language-tabs"
            role="group"
            aria-label={c.scenario}
          >
            {languages.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={language === item.id}
                onClick={() => setLanguage(item.id)}
              >
                <LanguageIcon language={item.id} size={23} />
                {item.name}
              </button>
            ))}
          </div>
        </div>
        <div className="fj-lab-body">
          <figure className="fj-lab-plot">
            <svg
              viewBox="0 0 570 335"
              role="img"
              aria-labelledby={`${id}title ${id}desc`}
            >
              <title id={`${id}title`}>{`${name} · ${language}`}</title>
              <desc
                id={`${id}desc`}
              >{`${c.without}: ${baseline.escapePercent}%, ${formatTime(baseline.seconds)}. ${c.with}: ${skill.escapePercent}%, ${formatTime(skill.seconds)}.`}</desc>
              {[0, 25, 50, 75, 100].map((n) => (
                <g key={n}>
                  <line
                    className="fj-plot-grid"
                    x1="65"
                    y1={272 - n * 2.3}
                    x2="515"
                    y2={272 - n * 2.3}
                  />
                  <text
                    className="fj-plot-tick"
                    x="48"
                    y={276 - n * 2.3}
                    textAnchor="end"
                  >
                    {n}%
                  </text>
                </g>
              ))}
              {[0, 2, 4, 6, 8, 10].map((n) => (
                <g key={n}>
                  <line
                    className="fj-plot-grid fj-plot-grid-vertical"
                    x1={65 + n * 45}
                    y1="42"
                    x2={65 + n * 45}
                    y2="272"
                  />
                  <text
                    className="fj-plot-tick"
                    x={65 + n * 45}
                    y="296"
                    textAnchor="middle"
                  >
                    {n}
                  </text>
                </g>
              ))}
              <text className="fj-plot-label" x="65" y="19">
                {c.escapeAxis}
              </text>
              <text className="fj-plot-label" x="515" y="325" textAnchor="end">
                {c.timeAxis}
              </text>
              <line
                className="fj-plot-connection"
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
              />
              <g
                className="fj-plot-point fj-plot-point-baseline"
                style={{ transform: `translate(${from.x}px, ${from.y}px)` }}
              >
                <circle r="15" className="fj-point-halo" />
                <circle r="5" />
                <text x="0" y="31" textAnchor="middle">
                  {baseline.escapePercent}%
                </text>
              </g>
              <g
                className="fj-plot-point fj-plot-point-skill"
                style={{ transform: `translate(${to.x}px, ${to.y}px)` }}
              >
                <circle r="18" className="fj-point-halo" />
                <circle r="6" />
                <text x="26" y="5" textAnchor="start">
                  {skill.escapePercent}%
                </text>
              </g>
            </svg>
            <figcaption className="fj-plot-legend">
              <span>
                <i />
                {c.without}
              </span>
              <span>
                <i />
                {c.with}
              </span>
            </figcaption>
          </figure>
          <div className="fj-lab-results">
            {[
              { value: baseline, enhanced: false },
              { value: skill, enhanced: true },
            ].map(({ value, enhanced }) => (
              <div
                className={`fj-result ${enhanced ? "fj-result-enhanced" : ""}`}
                key={String(enhanced)}
              >
                <div className="fj-result-heading">
                  <AgentLogo agent={agent} size={23} />
                  <span>{name}</span>
                  <span className="fj-result-mode">
                    {enhanced ? <Puzzle size={13} /> : null}
                    {enhanced ? c.with : c.without}
                  </span>
                </div>
                <div className="fj-result-numbers">
                  <div>
                    <span>
                      <Unlock size={14} />
                      {c.escapeRate}
                    </span>
                    <strong>
                      {value.escapePercent}
                      <small>%</small>
                    </strong>
                  </div>
                  <div>
                    <span>
                      <Clock3 size={14} />
                      {c.averageTime}
                    </span>
                    <strong className="fj-result-time">
                      {formatTime(value.seconds)}
                    </strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
