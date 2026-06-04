"use client"

import { useEffect, useState } from "react"

export function MoroccoTime() {
  const [time, setTime] = useState("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()

      const date = now.toLocaleDateString("fr-FR", {
        timeZone: "Africa/Casablanca",
      })

      const hour = now.toLocaleTimeString("fr-FR", {
        timeZone: "Africa/Casablanca",
        hour: "2-digit",
        minute: "2-digit",
      })

      setTime(`${date} - ${hour}`)
    }

    updateTime()

    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval)
  }, [])

  return <div className="text-sm font-medium text-muted-foreground mx-4">{time}</div>
}
