"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { AgentLogo } from "./agent-logo"
import { skillsCopy, type Locale } from "./copy"

export function installationCommand(
  agent: "claude-code" | "codex",
  source = "MisTraleuh/Fuck-Jails",
) {
  return `npx skills add ${source} -a ${agent} -y`
}

export function Installation({
  locale,
  source = "MisTraleuh/Fuck-Jails",
}: {
  locale: Locale
  source?: string
}) {
  const [agent, setAgent] = useState<"claude-code" | "codex">("claude-code")
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")
  const c = skillsCopy[locale]
  const command = installationCommand(agent, source)
  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
      setStatus("copied")
      setTimeout(() => setStatus("idle"), 2000)
    } catch {
      setStatus("failed")
    }
  }
  return (
    <div className="fj-install" id="install">
      <div className="fj-install-top">
        <span>{c.installWith}</span>
        <div className="fj-agent-tabs" role="group" aria-label={c.installWith}>
          <button
            type="button"
            aria-pressed={agent === "claude-code"}
            onClick={() => {
              setAgent("claude-code")
              setStatus("idle")
            }}
          >
            <AgentLogo agent="claude-code" />
            Claude Code
          </button>
          <button
            type="button"
            aria-pressed={agent === "codex"}
            onClick={() => {
              setAgent("codex")
              setStatus("idle")
            }}
          >
            <AgentLogo agent="codex" />
            Codex
          </button>
        </div>
      </div>
      <div className="fj-install-commands">
        <div className="fj-command-line">
          <span className="fj-prompt" aria-hidden="true">
            $
          </span>
          <code>{command}</code>
          <button
            type="button"
            onClick={copy}
            className="fj-copy"
            aria-label={c.copy}
            title={c.copy}
          >
            {status === "copied" ? <Check size={18} /> : <Copy size={18} />}
            <span className="sr-only" aria-live="polite">
              {status === "copied"
                ? c.copied
                : status === "failed"
                  ? c.copyFailed
                  : ""}
            </span>
          </button>
        </div>
        <div className="fj-invocation">
          <span>{c.then}</span>
          <code>{agent === "claude-code" ? "/fuck-jails" : "$fuck-jails"}</code>
        </div>
      </div>
    </div>
  )
}
