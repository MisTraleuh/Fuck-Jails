"use client"

import { useEffect, useId, useRef, useState } from "react"
import { skillsCopy, type Locale } from "./copy"

export function Sandbox({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLButtonElement>(null)
  const inView = useRef(false)
  const [entered, setEntered] = useState(false)
  const [playing, setPlaying] = useState(true)
  const [turns, setTurns] = useState(0)
  const id = useId().replace(/:/g, "")
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting
        if (entry.isIntersecting) setEntered(true)
        setPlaying(entry.isIntersecting && !document.hidden)
      },
      { threshold: 0.1 },
    )
    observer.observe(node)
    const visibility = () => setPlaying(!document.hidden && inView.current)
    document.addEventListener("visibilitychange", visibility)
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", visibility)
    }
  }, [])
  return (
    <button
      type="button"
      className="fj-sandbox"
      ref={ref}
      data-entered={entered}
      data-playing={playing}
      aria-label={skillsCopy[locale].rotateCube}
      title={skillsCopy[locale].rotateCube}
      onClick={() => setTurns((value) => value + 1)}
    >
      <svg
        className="fj-sandbox-svg"
        viewBox="0 0 540 450"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={`${id}face`}
            x1="340"
            y1="70"
            x2="270"
            y2="220"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#e879f9" />
            <stop offset="1" stopColor="#c026d3" />
          </linearGradient>
          <linearGradient
            id={`${id}side`}
            x1="310"
            y1="100"
            x2="400"
            y2="200"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#a21caf" />
            <stop offset="1" stopColor="#701a75" />
          </linearGradient>
          <linearGradient
            id={`${id}path`}
            x1="270"
            y1="270"
            x2="420"
            y2="80"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#d946ef" stopOpacity="0" />
            <stop offset="1" stopColor="#d946ef" />
          </linearGradient>
        </defs>
        <g className="fj-sandbox-floor" stroke="currentColor" strokeWidth="1">
          {Array.from({ length: 11 }, (_, i) => (
            <path key={`x${i}`} d={`M${30 + i * 27} ${294 - i * 15}l270 150`} />
          ))}
          {Array.from({ length: 11 }, (_, i) => (
            <path
              key={`z${i}`}
              d={`M${30 + i * 27} ${294 + i * 15}l270 -150`}
            />
          ))}
        </g>
        <path
          d="M148 245L270 313L392 245M270 313v32"
          className="fj-sandbox-shadow"
          stroke="currentColor"
          strokeWidth="2"
        />
        <g className="fj-cage-back" stroke="currentColor" strokeWidth="1.3">
          <path d="M132 190L270 113L408 190M270 113V268M132 190v145l138 77 138-77V190" />
          {[0.25, 0.5, 0.75].map((n) => (
            <path
              key={n}
              d={`M${132 + 138 * n} ${190 - 77 * n}v145M${270 + 138 * n} ${113 + 77 * n}v145`}
            />
          ))}
          <path d="M132 238l138-77 138 77M132 286l138-77 138 77" />
        </g>
        <g className="fj-sandbox-base" stroke="currentColor" strokeWidth="1.3">
          <path
            d="M132 335l138-77 138 77-138 77-138-77Z"
            className="fj-sandbox-base-fill"
          />
          {[1, 2, 3].map((n) => (
            <g key={n}>
              <path d={`M${132 + 34.5 * n} ${335 - 19.25 * n}l138 77`} />
              <path d={`M${132 + 34.5 * n} ${335 + 19.25 * n}l138-77`} />
            </g>
          ))}
        </g>
        <path
          className="fj-escape-trail"
          d="M264 286C265 220 315 143 390 99"
          stroke={`url(#${id}path)`}
          strokeWidth="2"
          strokeDasharray="5 8"
        />
        <g className="fj-sandbox-lid" stroke="currentColor" strokeWidth="1.3">
          <path
            d="M132 190l138-77 138 77-138 77-138-77Z"
            className="fj-lid-fill"
          />
          {[1, 2, 3].map((n) => (
            <g key={n}>
              <path d={`M${132 + 34.5 * n} ${190 - 19.25 * n}l138 77`} />
              <path d={`M${132 + 34.5 * n} ${190 + 19.25 * n}l138-77`} />
            </g>
          ))}
        </g>
        <g className="fj-escaped-cube">
          <g
            className="fj-cube-rotation"
            style={{ transform: `rotate(${turns * 360}deg)` }}
          >
            <path d="M244 230l55-31 55 31-55 31-55-31Z" fill="#f0abfc" />
            <path d="M244 230l55 31v64l-55-31v-64Z" fill={`url(#${id}face)`} />
            <path d="M299 261l55-31v64l-55 31v-64Z" fill={`url(#${id}side)`} />
            <path
              d="M259 254l11 15-11 3M277 281l12 7"
              stroke="#fae8ff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
        <g className="fj-cage-front" stroke="currentColor" strokeWidth="1.3">
          <path d="M132 190l138 77 138-77M132 335l138 77 138-77M270 267v145" />
          {[0.25, 0.5, 0.75].map((n) => (
            <path
              key={n}
              d={`M${132 + 138 * n} ${190 + 77 * n}v145M${270 + 138 * n} ${267 - 77 * n}v145`}
            />
          ))}
          <path d="M132 238l138 77 138-77M132 286l138 77 138-77" />
        </g>
        <g className="fj-escape-particles" fill="#d946ef">
          <rect x="413" y="114" width="5" height="5" />
          <rect x="375" y="48" width="4" height="4" />
          <rect x="431" y="76" width="3" height="3" />
        </g>
      </svg>
    </button>
  )
}
