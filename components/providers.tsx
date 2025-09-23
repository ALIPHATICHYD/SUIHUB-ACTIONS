"use client"

import { SessionProvider } from "next-auth/react"
import { GitHubProvider } from "./github-context"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <GitHubProvider>
        {children}
      </GitHubProvider>
    </SessionProvider>
  )
}