export type Agent = "claude-code" | "codex"

export function AgentLogo({
  agent,
  size = 18,
}: {
  agent: Agent
  size?: number
}) {
  return (
    <img
      className={`fj-agent-logo fj-agent-logo-${agent}`}
      src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/brands/${agent === "claude-code" ? "claude" : "codex"}.svg`}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
    />
  )
}

export function LanguageIcon({
  language,
  size = 24,
}: {
  language: "python" | "c" | "bash"
  size?: number
}) {
  return (
    <img
      className="fj-language-icon"
      src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/languages/${language}.svg`}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
    />
  )
}
