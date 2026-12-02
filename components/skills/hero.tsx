import { Installation } from "./installation"
import { Sandbox } from "./sandbox"
import { skillsCopy, type Locale } from "./copy"
import { headers } from "next/headers"

function installSource() {
  // Production remains statically exportable; development resolves the URL
  // on the server so hydration never replaces a shorter placeholder command.
  if (process.env.NODE_ENV !== "development") return "MisTraleuh/Fuck-Jails"

  const request = headers()
  const host = request.get("x-forwarded-host") || request.get("host")
  if (!host) return "MisTraleuh/Fuck-Jails"
  const protocol =
    request.get("x-forwarded-proto") === "https" ? "https" : "http"
  const origin = new URL(`${protocol}://${host}`)
  if (!["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname)) {
    return "MisTraleuh/Fuck-Jails"
  }
  return new URL(
    `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/downloads/fuck-jails.zip`,
    origin,
  ).href
}

export function SkillHero({ locale }: { locale: Locale }) {
  return (
    <section className="fj-hero" aria-labelledby="fj-hero-title">
      <div className="fj-hero-composition">
        <div className="fj-hero-copy">
          <h1 id="fj-hero-title">
            Think{" "}
            <span className="fj-title-break">
              outside
              <span className="fj-title-echo" aria-hidden="true">
                outside
              </span>
            </span>
            <br />
            <span className="fj-title-last">the sandbox</span>
          </h1>
          <p>{skillsCopy[locale].intro}</p>
        </div>
        <Sandbox locale={locale} />
      </div>
      <Installation locale={locale} source={installSource()} />
    </section>
  )
}
