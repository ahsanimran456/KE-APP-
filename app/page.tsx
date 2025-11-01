"use client"

import { useEffect, useState } from "react"
import { Splash } from "@/components/splash"
import { MainApp } from "@/components/main-app"

export default function Page() {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  if (showSplash) {
    return <Splash />
  }

  return <MainApp />
}
