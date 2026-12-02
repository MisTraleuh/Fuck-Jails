import { Installation } from "./installation"
import { Sandbox } from "./sandbox"
import { MagneticWord } from "./magnetic-word"
import { skillsCopy, type Locale } from "./copy"
import { headers } from "next/headers"
import { Space_Grotesk } from "next/font/google"

const heroFont = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
})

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
        <div className="fj-hero-copy fj-magnetic-copy">
          <h1
            id="fj-hero-title"
            className={`${heroFont.className} fj-magnetic-title`}
            aria-label="Think outside the sandbox"
            lang="en"
          >
            <span className="fj-magnetic-title-line">
              <span className="fj-magnetic-think">Think</span> <MagneticWord />
            </span>{" "}
            <span className="fj-magnetic-last">the sandbox</span>
          </h1>
          <p>{skillsCopy[locale].intro}</p>
        </div>
        <Sandbox locale={locale} />
      </div>
      <Installation locale={locale} source={installSource()} />
    </section>
  )
}
