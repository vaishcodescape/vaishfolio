"use client"

import { useEffect, useState } from "react"
import { MapPin } from "lucide-react"

type LocalTimeProps = {
  location: string
  timeZone: string
}

export function LocalTime({ location, timeZone }: LocalTimeProps) {
  // Rendered only after mount: the server's clock would not match the visitor's.
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    })
    const tick = () => setTime(formatter.format(new Date()))

    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [timeZone])

  return (
    <p className="flex items-center gap-1.5 text-sm text-zinc-500">
      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{location}</span>
      {time && (
        <>
          <span aria-hidden="true">•</span>
          <time className="tabular-nums">{time}</time>
        </>
      )}
    </p>
  )
}
