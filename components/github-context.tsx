"use client"

import { createContext, useContext, useState } from "react"

interface GitHubContextType {
  selectedRepo: string
  setSelectedRepo: (repo: string) => void
  selectedBranch: string
  setSelectedBranch: (branch: string) => void
  commits: any[]
  setCommits: (commits: any[]) => void
}

const GitHubContext = createContext<GitHubContextType | undefined>(undefined)

export function GitHubProvider({ children }: { children: React.ReactNode }) {
  const [selectedRepo, setSelectedRepo] = useState("")
  const [selectedBranch, setSelectedBranch] = useState("")
  const [commits, setCommits] = useState<any[]>([])

  return (
    <GitHubContext.Provider value={{
      selectedRepo,
      setSelectedRepo,
      selectedBranch,
      setSelectedBranch,
      commits,
      setCommits,
    }}>
      {children}
    </GitHubContext.Provider>
  )
}

export function useGitHub() {
  const context = useContext(GitHubContext)
  if (!context) {
    throw new Error("useGitHub must be used within GitHubProvider")
  }
  return context
}