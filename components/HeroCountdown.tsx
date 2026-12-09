'use client'

import { useEffect, useState } from 'react'

type Props = { startsAt: string }

const pad = (n: number) => String(n).padStart(2, '0')

// Live countdown to the featured event. Renders nothing until mounted so the
// server and client markup always match.
export default function HeroCountdown({ startsAt }: Props) {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  if (now === null) return <div className="h-[76px]" aria-hidden="true" />

  const diff = new Date(startsAt).getTime() - now
  if (diff <= 0) {
    return (
      <p className="text-sm font-bold uppercase tracking-[0.24em] text-amber-300">
        Happening now
      </p>
    )
  }

  const units = [
    { label: 'Days', value: Math.floor(diff / 86_400_000) },
    { label: 'Hrs', value: Math.floor(diff / 3_600_000) % 24 },
    { label: 'Min', value: Math.floor(diff / 60_000) % 60 },
    { label: 'Sec', value: Math.floor(diff / 1000) % 60 },
  ]

  return (
    <div className="flex items-end gap-2 sm:gap-3" aria-label="Countdown to event">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="min-w-[64px] rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-2.5 text-center backdrop-blur-md sm:min-w-[72px]"
        >
          <p className="font-mono text-2xl font-black tabular-nums text-white sm:text-3xl">
            {unit.label === 'Days' ? unit.value : pad(unit.value)}
          </p>
          <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.22em] text-amber-300/90">
            {unit.label}
          </p>
        </div>
      ))}
    </div>
  )
}
